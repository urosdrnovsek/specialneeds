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

run(
  'let artRandomState=123456789;Math.random=()=>{artRandomState=(1664525*artRandomState+1013904223)>>>0;return artRandomState/4294967296;};'
);
const crypto = require('node:crypto');
const requestedIcons = new Map();
const fallbackIcons = new Set(run("[0,1,2,3,4].map(v=>pictureIcon('__missing_art_sentinel__',v))"));
sandbox.recordArtIcon = (id, svg) => {
  if (typeof id === 'string')
    requestedIcons.set(id, requestedIcons.get(id) || false || fallbackIcons.has(svg));
};
run(
  'const beforeArtIcon=pictureIcon;pictureIcon=function(id,...args){const svg=beforeArtIcon(id,...args);recordArtIcon(id,svg);return svg;};'
);
const renderings = new Map(),
  failures = [],
  counts = {};
let attempts = 0;
const out = process.env.ART_AUDIT_DIR;
if (out) fs.mkdirSync(out, { recursive: true });
function add(label, markup) {
  attempts++;
  if (typeof markup !== 'string' || !markup.trim()) {
    failures.push(label + ': empty image');
    return;
  }
  if (/NaN|undefined/.test(markup)) {
    failures.push(label + ': invalid image values');
    return;
  }
  const fragment = parseHTML('<div>' + markup + '</div>').document;
  let found = 0;
  for (const el of fragment.querySelectorAll('svg')) {
    if (el.parentElement?.closest('svg')) continue;
    for (const image of el.querySelectorAll('image')) {
      const ref = (image.getAttribute('href') || image.getAttribute('xlink:href') || '').split('?')[0];
      if (!ref || !fs.existsSync(path.join(root, ref))) failures.push(label + ': missing SVG image ' + ref);
    }
    let svg = el.outerHTML;
    const hash = crypto.createHash('sha256').update(svg).digest('hex');
    if (!renderings.has(hash)) renderings.set(hash, { label, svg });
    found++;
  }
  for (const img of fragment.querySelectorAll('img')) {
    const name = img.getAttribute('src')?.split('?')[0];
    if (!name || !fs.existsSync(path.join(root, name))) failures.push(label + ': missing ' + name);
    found++;
  }
  if (!found && !/^reading-(task|result)-/.test(label)) failures.push(label + ': no drawable image');
}
sandbox.artAdd = add;
function batch(name, code) {
  const before = attempts;
  try {
    run(code);
  } catch (e) {
    failures.push(name + ': ' + e.stack);
  }
  counts[name] = attempts - before;
}
batch(
  'visual-tasks',
  `for(let g=0;g<25;g++)for(let seed=0;seed<8;seed++)for(let r=0;r<5;r++){sessionSeed=seed;if(g<20){const d=lessonData(g,r);artAdd('visual-'+g+'-'+seed+'-'+r,art(d.target));for(const [i,c] of d.choices.entries())artAdd('visual-choice-'+g+'-'+seed+'-'+r+'-'+i,art(c.o));}else{const d=makeInteractiveRound(g,r,seed);const pics=[...(d.tokens||[]),...(d.cards||[]).map(c=>c.o),...(d.before||[]),...(d.after||[]),...['target','built'].flatMap(k=>d[k]?[d[k]]:[])];pics.forEach((p,i)=>artAdd('interactive-'+g+'-'+seed+'-'+r+'-'+i,art(p)));}}`
);
batch(
  'legacy-icons',
  `for(const id of Object.keys(objectPictures))for(const v of [0,1,2,3,4])artAdd('icon-'+id+'-'+v,pictureIcon(id,v));`
);
const taskPictures = `[...(t.reference||[]),...(t.options||[]).map(o=>o.picture),...(t.pages||[]),...(t.banks||[]).flat()].filter(Boolean)`;
batch(
  'adult-task-pictures',
  `for(const key of Object.keys(adultCourseInfo))for(let i=0;i<adultCourseInfo[key].games.length;i++)for(let seed=0;seed<9;seed++)for(let r=0;r<3;r++){const t=makeAdultTask(key,i,r,seed);${taskPictures}.forEach((p,n)=>artAdd('adult-'+key+'-'+i+'-'+seed+'-'+r+'-'+n,adultPicture(p,t.referenceVariant??(r+seed)%3)));}`
);
batch(
  'learning-task-pictures',
  `for(const key of ['events','stories','meaning'])for(let i=0;i<newCourseInfo[key].games.length;i++)for(let seed=0;seed<9;seed++)for(let r=0;r<3;r++){const t=learningData(key,i,r,seed);${taskPictures}.forEach((p,n)=>artAdd('learning-'+key+'-'+i+'-'+seed+'-'+r+'-'+n,learnPicture(p,(r+seed)%3)));}`
);
batch(
  'support-task-pictures',
  `for(const key of Object.keys(supportPathways))for(let i=0;i<10;i++)for(let seed=0;seed<9;seed++)for(let r=0;r<3;r++){const t=senTask(key,i,r,seed);${taskPictures}.forEach((p,n)=>artAdd('support-'+key+'-'+i+'-'+seed+'-'+r+'-'+n,senPicture(p)));}`
);
batch(
  'focus-task-pictures',
  `for(let i=0;i<focusGames.length;i++)for(let seed=0;seed<9;seed++)for(let r=0;r<3;r++){const t=focusMakeTask(i,r,seed);[...${taskPictures},...(t.inventory||[]).map(o=>o.picture||o)].forEach((p,n)=>artAdd('focus-'+i+'-'+seed+'-'+r+'-'+n,focusPicture(p)));}`
);
batch(
  'calm-and-movement',
  `for(const pose of ['mountain','reach','shoulders','wings','cat','sunshine','tree','star'])for(const seated of [true,false])artAdd('calm-'+pose+'-'+seated,calmPose(pose,seated));for(let i=0;i<calmActivities.length;i++){calmOpen(i);artAdd('calm-cover-'+i,calmArt(calmActivities[i]));for(let step=0;step<3;step++){calmState.step=step;calmRender();for(const [n,svg]of [...app.querySelectorAll('svg')].filter(e=>!e.parentElement.closest('svg')).entries())artAdd('calm-board-'+i+'-'+step+'-'+n,svg.outerHTML);}}`
);
batch(
  'world-combinations',
  `for(let story=0;story<worldStories.length;story++)for(let stage=0;stage<4;stage++)for(let character=0;character<worldCharacters.length;character++)for(let variant=0;variant<8;variant++)artAdd('world-'+story+'-'+stage+'-'+character+'-'+variant,worldScene(story,stage,character,variant));`
);
batch(
  'playroom-boards',
  `skillContext=null;for(const g of playroomGames){prStart(g.id);for(let step=0;step<4;step++){prState.step=step;prState.built=[step>0,step>1,step>2];prState.crossed=step===3;prState.position=step%3;prState.light=step%2?'green':'red';prState.story=step;prRender();for(const [n,svg]of [...app.querySelectorAll('svg')].filter(e=>!e.parentElement.closest('svg')).entries())artAdd('playroom-'+g.id+'-'+step+'-'+n,svg.outerHTML);}}`
);
batch(
  'reading-activities',
  `for(const course of readingCourses)for(let i=0;i<course.activities.length;i++){skillLaunch(course.id,i);const game=readingGame(readingState.id);for(let seed=0;seed<2;seed++)for(let r=0;r<game.items.length;r++){readingState.seed=seed;readingState.round=r;readingPrepare();artAdd('reading-setting-'+game.id+'-'+r+'-'+seed,readingScene(game.theme,{done:false,variant:r+seed}));artAdd('reading-setting-done-'+game.id+'-'+r+'-'+seed,readingScene(game.theme,{done:true,variant:r+seed}));artAdd('reading-task-'+game.id+'-'+r+'-'+seed,readingChallenge());const result=readingResultArt();if(result)artAdd('reading-result-'+game.id+'-'+r+'-'+seed,result);}}`
);
batch(
  'studio-missions',
  `for(const mode of ['tools','space'])for(let round=0;round<4;round++)for(const done of [false,true]){const s=StudioMissionCore.create(mode,round);s.done=done;artAdd('studio-mission-'+mode+'-'+round+'-'+done,mode==='tools'?StudioMissions.toolArt(s):StudioMissions.spaceArt(s));}artAdd('studio-mission-van',StudioMissions.cover('route'));`
);
batch(
  'studio-extra-missions',
  `for(let round=0;round<4;round++)for(const opened of [[],[0],[0,1]]){const s=StudioMissionCore.create('rooms',round);s.opened=opened;artAdd('room-'+round+'-'+opened.join(''),StudioExtraMissions.body(s));}for(let round=0;round<4;round++){const s=StudioMissionCore.create('claims',round);artAdd('claims-'+round,StudioExtraMissions.body(s));}`
);
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'vocabulary/catalog.json')));
for (const item of catalog.objects)
  add('vocabulary-' + item.id, fs.readFileSync(path.join(root, item.image), 'utf8'));
counts['vocabulary-objects'] = catalog.objects.length;
const geometry = new Map();
for (const item of catalog.objects) {
  const doc = parseHTML(fs.readFileSync(path.join(root, item.image), 'utf8')).document;
  doc.querySelectorAll('title,desc,text').forEach(n => n.remove());
  doc
    .querySelectorAll('*')
    .forEach(el =>
      [
        'fill',
        'stroke',
        'opacity',
        'fill-opacity',
        'stroke-opacity',
        'aria-label',
        'aria-labelledby',
        'role',
        'id'
      ].forEach(a => el.removeAttribute(a))
    );
  const key = doc.querySelector('svg').outerHTML;
  if (geometry.has(key)) failures.push('Duplicate object geometry: ' + geometry.get(key) + ' / ' + item.id);
  geometry.set(key, item.id);
}
counts['unique-vocabulary-geometry'] = geometry.size;
const unknownIcons = [...requestedIcons].filter(([id, bad]) => bad).map(([id]) => id);
if (unknownIcons.length) failures.push('Missing named illustrations: ' + unknownIcons.join(', '));
const summary = {
  unknownIcons,
  requestedIconCount: requestedIcons.size,
  attempts,
  distinctSvg: renderings.size,
  groups: counts,
  failures
};
if (out) {
  const fd = fs.openSync(path.join(out, 'activity-art.ndjson'), 'w');
  for (const [hash, item] of renderings) fs.writeSync(fd, JSON.stringify({ hash, ...item }) + '\n');
  fs.closeSync(fd);
  fs.writeFileSync(path.join(out, 'activity-art-summary.json'), JSON.stringify(summary, null, 2));
}
assert.deepEqual(failures, []);
assert.equal(counts['world-combinations'], 9216);
assert(catalog.objects.length >= 1000);
console.log(JSON.stringify(summary));
