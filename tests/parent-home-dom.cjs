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
  location = { pathname: '/', search: '', hash: '' };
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
  setTimeout: () => ++timerId,
  clearTimeout() {},
  requestAnimationFrame: () => ++timerId,
  cancelAnimationFrame() {},
  queueMicrotask: () => {},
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
assert.match(document.querySelector('main').textContent, /special educational needs/);
assert.match(document.querySelector('main').textContent, /PARENTS & TEACHERS/);
assert.equal(document.querySelectorAll('[data-support]').length, 8);
assert.equal(document.querySelectorAll('[data-skill]').length, 0);
assert.equal(document.querySelectorAll('[data-home-activity]').length, 0);
assert.equal(document.querySelectorAll('.parent-research').length, 0);
const copy = document.querySelector('main').cloneNode(true);
copy.querySelectorAll('svg').forEach(x => x.remove());
const homeWords = copy.textContent.split(/\s+/).filter(Boolean).length;
assert(homeWords < 330);
const ids = run('parentSupportSections.map(s=>s.id)');
let activities = 0,
  courses = 0,
  research = 0;
for (const id of ids) {
  run("parentHomeView='support';skillHome()");
  document.querySelector(`[data-support="${id}"]`).onclick({ preventDefault() {} });
  assert.equal(location.hash, '#support/' + id);
  assert.equal(document.querySelectorAll('[data-home-activity]').length, 2);
  assert.equal(
    document.querySelectorAll('.support-course-section [data-home-course]').length,
    run(`parentSupportSections.find(s=>s.id==='${id}').courses.length`)
  );
  assert(!document.querySelector('.parent-research[open]'));
  for (const a of document.querySelectorAll('a[target="_blank"]')) {
    assert.match(a.href, /^https:\/\//);
    assert.match(a.rel, /noopener/);
  }
  const courseLinks = [...document.querySelectorAll('[data-home-course]')].map(x => x.dataset.homeCourse),
    activityLinks = [...document.querySelectorAll('[data-home-activity]')].map(x => x.dataset.homeActivity);
  for (const course of courseLinks) {
    run(`parentSupportDetail('${id}')`);
    document.querySelector(`[data-home-course="${course}"]`).onclick({ preventDefault() {} });
    assert.equal(location.hash, '#course/' + course);
    assert(document.querySelector('#skillBegin'));
    assert(!document.querySelector('.skill-notes[open]'));
    assert(
      document
        .querySelector('.skill-course-activities')
        .compareDocumentPosition(document.querySelector('.skill-course-purpose')) & 4
    );
    courses++;
  }
  for (const activity of activityLinks) {
    run(`parentSupportDetail('${id}')`);
    document.querySelector(`[data-home-activity="${activity}"]`).onclick({ preventDefault() {} });
    assert.equal(location.hash, '#activity/' + activity.replace(':', '/'));
    assert(run('skillContext.index!==null'));
    assert(document.querySelector('.game-wrap,.pr-play,.studio-mission'));
    assert(!document.querySelector('#begin,#adultBegin,#senBegin,#focusOne'));
    activities++;
  }
  run(`parentSupportDetail('${id}')`);
  document.querySelector(`[data-home-research="${id}"]`).onclick();
  assert(document.querySelector('.pr-research-section[open]'));
  document.querySelector('#prParentBack').onclick();
  assert.equal(location.hash, '#support/' + id);
  run(`location.hash='#support/${id}';skillRestoreRoute()`);
  assert(document.querySelector('#supportBack'));
  document.querySelector('#supportBack').onclick();
  assert.equal(document.querySelectorAll('[data-support]').length, 8);
  research++;
}
for (const id of run('learningSkills.map(s=>s.id)')) {
  run(`skillDetail('${id}')`);
  assert.equal(location.hash, '#skill/' + id);
  assert(document.querySelector('[data-skill-course]'));
  run(`Studio.go('#courses?skill=${id}')`);
  assert.equal(
    document.querySelectorAll('.studio-course-card').length,
    // Short courses merged into reading paths stay routable but are not listed separately.
    run(`skillGet('${id}').courses.filter(c=>!c.mergedInto).length`)
  );
}
run('skillLaunch("planning",0);skillHome()');
assert.match(document.querySelector('#studioResume').textContent, /Resume|Next not yet finished/);
document.querySelector('#studioResume').onclick({ preventDefault() {} });
assert.equal(run('skillContext.courseId'), 'planning');
console.log(
  JSON.stringify({
    supportSections: ids.length,
    homeWords,
    courseLinks: courses,
    directActivities: activities,
    researchSections: research,
    backAndReload: true,
    resume: true,
    skillRoutes: 8,
    domOnly: true
  })
);
