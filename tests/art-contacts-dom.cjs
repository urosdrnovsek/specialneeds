const { parseHTML } = require('linkedom'),
  fs = require('fs'),
  vm = require('vm'),
  path = require('path'),
  assert = require('node:assert/strict');
const root = process.env.APP_DIST || path.resolve(__dirname, '../dist'),
  html = fs.readFileSync(path.join(root, 'classic.html'), 'utf8'),
  { window } = parseHTML(html),
  document = window.document;
const values = new Map(),
  location = { pathname: '/', search: process.argv.includes('--manual') ? '?flow=manual' : '', hash: '' };
const storage = {
  getItem: k => values.get(k) || null,
  setItem: (k, v) => values.set(k, String(v)),
  removeItem: k => values.delete(k)
};
const history = {
  replaceState(s, t, u) {
    if (u) {
      const n = new URL(u, 'https://app.test');
      Object.assign(location, { pathname: n.pathname, search: n.search, hash: n.hash });
    }
  },
  pushState(s, t, u) {
    this.replaceState(s, t, u);
  }
};
window.Element.prototype.scrollIntoView = function () {};
window.Element.prototype.focus = function () {};
let timerId = 0;
const timers = new Map(),
  micro = [];
const sandbox = {
  document,
  console,
  localStorage: storage,
  location,
  history,
  URL,
  URLSearchParams,
  Map,
  Set,
  Blob,
  TextEncoder,
  structuredClone,
  performance,
  window: null,
  navigator: {},
  MutationObserver: class {
    observe() {}
    disconnect() {}
  },
  setTimeout: (fn, ms) => {
    const id = ++timerId;
    timers.set(id, { fn, ms });
    return id;
  },
  clearTimeout: id => timers.delete(id),
  requestAnimationFrame: () => ++timerId,
  cancelAnimationFrame() {},
  queueMicrotask: fn => micro.push(fn),
  matchMedia: () => ({ matches: true, addEventListener() {} }),
  addEventListener() {},
  scrollTo() {},
  getComputedStyle: () => ({})
};
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
const c = vm.createContext(sandbox);
for (const tag of document.querySelectorAll('script[src]')) {
  const file = tag.getAttribute('src').split('?')[0];
  try {
    vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), c, { filename: file });
  } catch (e) {
    console.error(file + ': ' + e.message);
    throw e;
  }
}
const run = s => vm.runInContext(s, c);
run('skillHome()');

const cases = [];
const capture = (name, svg, type) => {
  assert.doesNotMatch(svg, /NaN|undefined/);
  cases.push({ name, svg, type });
  return parseHTML(svg).document;
};
const objects = ['ball', 'apple', 'teddy', 'rabbit', 'train', 'basket', 'rocket'];
for (const object of objects)
  for (const [reference, positions] of [
    ['chair', ['on', 'under', 'beside']],
    ['box', ['in', 'on', 'under']],
    ['tree', ['beside', 'behind', 'front']]
  ])
    for (const position of positions) {
      const doc = capture(
        `${object}-${reference}-${position}`,
        run(`adultPicture(${JSON.stringify({ type: 'position', object, reference, position })})`),
        'position'
      );
      const item = doc.querySelector('[data-scene-part="position-object"]');
      assert(item);
      if (position === 'on') {
        const top = doc.querySelector(
          reference === 'chair' ? '[data-scene-part="reference-seat"]' : '[data-scene-part="reference-top"]'
        );
        assert(top);
        assert.equal(item.getAttribute('data-contact-y'), top.getAttribute('data-contact-y'));
      }
      if (position === 'behind') {
        const nodes = [...doc.querySelectorAll('[data-scene-part]')];
        assert(
          nodes.indexOf(item) < nodes.indexOf(doc.querySelector('[data-scene-part="reference-body"]')),
          'Behind object must be occluded by reference'
        );
      }
      if (position === 'in') assert(doc.querySelector('[data-scene-part="box-front"]'));
    }
for (const actor of ['bear', 'rabbit', 'cat', 'dog'])
  for (const action of [
    'sleep',
    'sit',
    'hold',
    'nothold',
    'carry',
    'push',
    'pull',
    'jump',
    'wash',
    'brush',
    'pour'
  ])
    capture(
      actor + '-' + action,
      run(
        `adultPicture(${JSON.stringify({ type: 'actor', actor, action, object: action === 'push' ? 'train' : 'cup' })})`
      ),
      'actor'
    );
const lengths = [];
for (const pose of ['mountain', 'reach', 'shoulders', 'wings', 'cat', 'sunshine', 'tree', 'star'])
  for (const seated of [true, false]) {
    const doc = capture('calm-' + pose + '-' + seated, run(`calmPose('${pose}',${seated})`), 'calm');
    const arms = doc.querySelector('[data-calm-arms]');
    assert(arms);
    for (const part of arms.getAttribute('d').split('M').filter(Boolean)) {
      const nums = part.match(/-?\d+(?:\.\d+)?/g).map(Number);
      assert.equal(nums.length, 6);
      const length =
        Math.hypot(nums[2] - nums[0], nums[3] - nums[1]) + Math.hypot(nums[4] - nums[2], nums[5] - nums[3]);
      assert(length >= 38 && length <= 56, pose + ' changes limb length');
      lengths.push(length);
    }
  }
assert(Math.max(...lengths) - Math.min(...lengths) < 8);
for (let character = 0; character < 12; character++)
  for (let variant = 0; variant < 8; variant++)
    capture(
      'sleep-' + character + '-' + variant,
      run(`worldScene(4,3,${character},${variant})`),
      'world-sleep'
    );
for (const actor of ['bear', 'rabbit', 'cat', 'dog']) {
  const view = run(`pictureIcon('${actor}')`).match(/viewBox="([^"]+)"/)[1];
  for (const helper of ['adultIcon', 'iconGroup', 'prObject', 'worldObj']) {
    const doc = parseHTML(run(`${helper}('${actor}',0,0,120)`)).document;
    assert.equal(
      doc.querySelector('svg').getAttribute('viewBox'),
      view,
      helper + ' must preserve native viewBox for tall animals'
    );
  }
}
if (process.env.ART_CONTACT_DIR) {
  fs.mkdirSync(process.env.ART_CONTACT_DIR, { recursive: true });
  fs.writeFileSync(path.join(process.env.ART_CONTACT_DIR, 'contacts.json'), JSON.stringify(cases));
}
console.log(
  JSON.stringify({
    contactAndPoseCases: cases.length,
    positionCases: 63,
    actorCases: 44,
    calmPoses: 16,
    worldSleepVariants: 96,
    consistentArmLengths: true,
    nativeAnimalViewBoxes: true,
    domOnly: true
  })
);
