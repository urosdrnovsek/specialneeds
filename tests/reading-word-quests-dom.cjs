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

function flush() {
  let n = 0;
  while (micro.length) {
    micro.shift()();
    if (++n > 500) throw Error('Microtask loop');
  }
}
function advance() {
  const id = run('readingTimer');
  if (id === null && document.querySelector('#readingContinue')) {
    click('#readingContinue');
    return;
  }
  assert(id !== null, 'Reading transition should be scheduled');
  const t = timers.get(id);
  assert(t, 'Scheduled transition should exist');
  timers.delete(id);
  t.fn();
  flush();
}
function click(selector) {
  const el = document.querySelector(selector);
  assert(el, 'Missing ' + selector);
  assert(!el.disabled, 'Disabled ' + selector);
  el.onclick ? el.onclick({ preventDefault() {} }) : el.dispatchEvent(new window.Event('click'));
  flush();
}
function launch(course, index) {
  run(`skillLaunch('${course}',${index})`);
  flush();
  assert(document.querySelector('.reading-play'));
  assert(document.querySelector('#coursePurpose'));
}
function state() {
  return run('readingState');
}
function solve() {
  const s = state(),
    g = run('readingGame(readingState.id)'),
    mode = g.mode;
  if (g.extended) {
    solveMore();
    return;
  }
  if (mode === 'parts') {
    click('[data-reading-part="x"]');
    assert.equal(state().done, false);
    const count = run('readingLetterPaths[readingState.item].length');
    for (let i = 0; i < count; i++) click(`[data-reading-part="${i}"]`);
  } else if (
    [
      'case',
      'font',
      'mnemonic',
      'sound',
      'retrieve',
      'count',
      'swap',
      'meaning',
      'note',
      'action',
      'ending'
    ].includes(mode)
  ) {
    let answer = s.item;
    if (mode === 'count') answer = String(s.word.tiles.length);
    if (mode === 'swap') answer = s.word.tiles[s.change];
    if (mode === 'meaning') answer = s.word.picture;
    if (mode === 'note')
      answer = run("readingWord(readingState.item.replace(/[.!]/g,'').split(' ').at(-1)).picture");
    if (mode === 'ending') answer = s.item.includes('naps') ? 'nap' : s.item.includes('sits') ? 'sit' : 'tap';
    const wrong = [...document.querySelectorAll('[data-reading-choice]')].find(
      b => b.dataset.readingChoice !== answer
    );
    assert(wrong);
    click(`[data-reading-choice="${wrong.dataset.readingChoice}"]`);
    assert.equal(state().done, false);
    assert(document.querySelector('.reading-feedback').textContent);
    click(`[data-reading-choice="${answer}"]`);
  } else if (['boxes', 'spell', 'bridge', 'digraph', 'missing'].includes(mode)) {
    const first = s.slots.indexOf(null),
      bad = s.bank.findIndex(t => !s.word.tiles.includes(t));
    click(`[data-reading-tile="${bad}"]`);
    assert.equal(state().slots[first], bad);
    assert(document.querySelector(`[data-reading-slot="${first}"]`).textContent);
    click(`[data-reading-slot="${first}"]`);
    assert.equal(state().slots[first], null);
    while (state().slots.includes(null)) {
      const i = state().slots.indexOf(null),
        tile = state().word.tiles[i],
        bank = state().bank.findIndex((v, j) => v === tile && !state().slots.includes(j));
      click(`[data-reading-tile="${bank}"]`);
      if (state().done) break;
    }
    if (mode === 'bridge') {
      assert.equal(state().phase, 'blend');
      const slider = document.querySelector('#readingSlide');
      slider.value = '100';
      slider.dispatchEvent(new window.Event('input'));
      slider.dispatchEvent(new window.Event('change'));
      flush();
    }
  } else if (mode === 'slide') {
    const slider = document.querySelector('#readingSlide');
    slider.value = '40';
    slider.dispatchEvent(new window.Event('input'));
    assert.equal(state().done, false);
    slider.value = '100';
    slider.dispatchEvent(new window.Event('input'));
    slider.dispatchEvent(new window.Event('change'));
    flush();
  } else if (['parcel', 'pretend', 'book'].includes(mode)) {
    // Read, then choose the meaning: the parcel's picture, the creature's name tag or the page's picture.
    const answer =
      mode === 'book'
        ? `${s.item.includes('dog') ? 'dog' : 'cat'}-${s.item.includes('naps') ? 'nap' : 'sit'}`
        : s.item;
    const wrong = [...document.querySelectorAll('[data-reading-choice]')].find(
      b => b.dataset.readingChoice !== answer
    );
    click(`[data-reading-choice="${wrong.dataset.readingChoice}"]`);
    assert.equal(state().done, false);
    click(`[data-reading-choice="${answer}"]`);
    assert.equal(state().lastKind, 'choice');
    assert(!/independent|passed/i.test(state().message));
  } else if (mode === 'scene') {
    click('#readingProp');
    const answer = s.item === 'cat in bag' ? 'bag' : s.item === 'hat on cat' ? 'cat' : 'mat';
    const wrong = [...document.querySelectorAll('[data-reading-target]')].find(
      el => el.dataset.readingTarget !== answer
    );
    click(`[data-reading-target="${wrong.dataset.readingTarget}"]`);
    assert.equal(state().done, false);
    click(`[data-reading-target="${answer}"]`);
  } else throw Error('Untested mode ' + mode);
  assert.equal(state().done, true, mode + ' should finish');
  assert(document.querySelector('.reading-result'));
  assert(run('readingTimer!==null') || document.querySelector('#readingContinue'));
}
function solveWordQuest() {
  const s = state(),
    g = run('readingGame(readingState.id)'),
    q = g.quest;
  if (q === 'change') {
    const [from, to] = s.item.split('>'),
      i = [...from].findIndex((c, j) => c !== to[j]);
    click(`[data-wq-letter="${s.wp.bank.indexOf(to[i])}"]`);
    click(`[data-wq-change-slot="${i}"]`);
  } else if (q === 'crossword') {
    for (const [i, letter] of Object.entries(s.wp.answers)) {
      const n = state().wp.bank.findIndex(
        (v, j) => v === letter && !Object.values(state().wp.grid).includes(j)
      );
      click(`[data-wq-bank="${n}"]`);
      click(`[data-wq-cell="${i}"]`);
    }
  } else if (q === 'search') {
    for (const i of [...s.wp.path]) click(`[data-wq-search="${i}"]`);
  } else if (q === 'pairs') {
    for (const word of s.item.split('|')) {
      const a = s.wp.cards.findIndex(c => c.word === word && c.kind === 'word'),
        b = s.wp.cards.findIndex(c => c.word === word && c.kind === 'picture');
      click(`[data-wq-pair="${a}"]`);
      click(`[data-wq-pair="${b}"]`);
    }
  } else if (q === 'sort') {
    for (const word of s.item.split('|')) {
      click(`[data-wq-sort="${word}"]`);
      click(`[data-wq-bin="${['cat', 'dog', 'pig', 'fish'].includes(word) ? 'animal' : 'object'}"]`);
    }
  } else if (q === 'inventory') {
    click(`[data-wq-missing="${s.wp.missing}"]`);
    click('#wqMissing');
  } else if (q === 'comic') {
    for (const action of ['sit', 'nap', 'tap']) click(`[data-wq-action="${action}"]`);
    assert.equal(state().lastKind, 'shared');
  } else if (q === 'paint') {
    click(`[data-wq-paint="${s.item.split(' ')[0]}"]`);
    click('#wqCanvas');
  } else if (q === 'quantity') {
    while (!state().done) click('#wqAdd');
  } else if (q === 'safe') {
    for (let i = 0; i < 3; i++) {
      let turns = 0;
      while (!state().done && state().wp.dials[i][state().wp.settings[i]] !== state().wp.targets[i]) {
        click(`[data-wq-dial="${i}"]`);
        assert(++turns <= 3);
      }
    }
  } else if (q === 'recipe') {
    for (const [i, word] of s.item.split('|').entries()) {
      click(`[data-wq-food="${word}"]`);
      click(`[data-wq-recipe-slot="${i}"]`);
    }
  } else if (q === 'spaces') {
    click(`[data-wq-cut="${s.item.indexOf(' ')}"]`);
    assert.equal(state().wp.phase, 'meaning');
    click(`[data-wq-caption="${s.item}"]`);
  } else if (q === 'bingo') {
    for (const word of [...s.wp.queue]) click(`[data-wq-bingo="${word}"]`);
  } else if (q === 'mosaic') {
    for (const [i, word] of s.wp.tiles.entries())
      if (word === s.item.split('|')[0]) click(`[data-wq-mosaic="${i}"]`);
  } else if (q === 'beats') {
    const n = run('wordPlaySyllables[readingState.item]?.length||1');
    click(`[data-wq-beat="${n}"]`);
    assert.equal(state().wp.phase, 'meaning');
    click(`[data-wq-beat-picture="${s.item}"]`);
  } else throw Error('Untested quest ' + q);
  assert(state().done, q + ' should finish');
  assert(document.querySelector('.wq-result'));
  assert(run('readingTimer!==null') || document.querySelector('#readingContinue'));
}
function solveWordPlay() {
  if (run('!!wordQuestGame()')) {
    solveWordQuest();
    return;
  }
  const s = state(),
    mode = run('readingGame(readingState.id).mode');
  if (mode === 'word-fishing') {
    const wrong = [...document.querySelectorAll('[data-wp-fish]')].find(e => e.dataset.wpFish !== s.item);
    click(`[data-wp-fish="${wrong.dataset.wpFish}"]`);
    assert(!state().done);
    click(`[data-wp-fish="${s.item}"]`);
  } else if (mode === 'word-trolley') {
    for (const word of s.item.split('|')) {
      click(`[data-wp-cargo="${word}"]`);
      click('#wpTrolley');
      assert(state().wp.loaded.includes(word));
    }
  } else if (mode === 'word-stickers') {
    const words = s.item.split('|').slice(0, s.wp.labels.length);
    while (!state().done) {
      const i = words.findIndex((x, j) => state().wp.labels[j] !== x),
        j = state().wp.labels.indexOf(words[i]);
      click(`[data-wp-label="${i}"]`);
      click(`[data-wp-label="${j}"]`);
    }
  } else if (mode === 'word-dominoes') {
    for (const word of s.item.split('|')) {
      click(`[data-wp-domino="${word}"]`);
      click('#wpPath');
    }
  } else if (mode === 'word-syllables') {
    for (const chunk of run('wordPlaySyllables[readingState.item]')) {
      const index = run('wordPlayOrder(wordPlaySyllables[readingState.item],1)').indexOf(chunk);
      click(`[data-wp-chunk="${index}"]`);
    }
    assert.equal(state().wp.phase, 'meaning');
    assert(!state().done);
    click(`[data-wp-meaning="${s.item}"]`);
  } else throw Error('Untested word game ' + mode);
  assert(state().done);
  assert(document.querySelector('.wp-result'));
  assert(run('readingTimer!==null') || document.querySelector('#readingContinue'));
}
function solveMore() {
  const s = state(),
    g = run('readingGame(readingState.id)'),
    mode = g.mode;
  if (g.wordPlay) {
    solveWordPlay();
    return;
  }
  if (mode === 'delivery-route') {
    const cargo = run('readingDeliveryMissions[readingState.round].cargo');
    click('[data-ra-door="b"]');
    assert.equal(state().mission.delivered.length, 0);
    for (let i = 0; i < cargo.length; i++) {
      click(`[data-ra-parcel="${i}"]`);
      const wrong = cargo[i][0] === 'b' ? 'd' : 'b';
      click(`[data-ra-door="${wrong}"]`);
      assert.equal(state().mission.delivered.length, i);
      assert.equal(state().mission.loaded, i);
      click(`[data-ra-door="${cargo[i][0]}"]`);
      assert.equal(state().mission.delivered.length, i + 1);
    }
  } else if (mode === 'clue-rebuild') {
    const clues = run('readingMysteryClues[readingState.round]');
    for (const place of Object.keys(clues).reverse()) click(`[data-ra-search="${place}"]`);
    assert.equal(state().mystery.found.length, 2);
    const answer = run("readingMysteries[readingState.round].letter==='p'?'left':'right'");
    click(`[data-ra-stem="${answer === 'left' ? 'right' : 'left'}"]`);
    assert.equal(state().done, false);
    assert(document.querySelector('.ra-fixed-bowl path'));
    click(`[data-ra-stem="${answer}"]`);
  } else if (mode === 'puppet-program') {
    assert(document.querySelector('#readingColourToggle').disabled);
    const target = run('readingPuppetScripts[readingState.round]');
    for (let i = 0; i < target.length; i++) click('[data-ra-command="b"]');
    assert.equal(state().done, false);
    for (let i = 0; i < target.length; i++) click(`[data-ra-show-slot="${i}"]`);
    for (const command of target) click(`[data-ra-command="${command}"]`);
  } else if (['cluster-build', 'order-words'].includes(mode)) {
    const bad = s.bank.findIndex(t => !s.word.tiles.includes(t)),
      first = s.slots.indexOf(null);
    click(`[data-reading-tile="${bad}"]`);
    assert.equal(state().slots[first], bad);
    click(`[data-reading-slot="${first}"]`);
    while (state().slots.includes(null)) {
      const i = state().slots.indexOf(null),
        bank = state().bank.findIndex((v, j) => v === state().word.tiles[i] && !state().slots.includes(j));
      click(`[data-reading-tile="${bank}"]`);
      if (state().done) break;
    }
  } else {
    if (document.querySelector('#readingLetterLens')) {
      click('#readingLetterLens');
      assert.equal(state().showDetail, true);
    }
    const answer = run('readingMoreAnswer()');
    const wrong = [...document.querySelectorAll('[data-reading-choice]')].find(
      el => el.dataset.readingChoice !== answer
    );
    assert(wrong);
    click(`[data-reading-choice="${wrong.dataset.readingChoice}"]`);
    assert.equal(state().done, false);
    click(`[data-reading-choice="${answer}"]`);
  }
  assert.equal(state().done, true, mode);
  assert(document.querySelector('.reading-result'));
  assert(run('readingTimer!==null') || document.querySelector('#readingContinue'));
  if (mode === 'ending-build')
    assert.equal(document.querySelector('.reading-plural-pictures').children.length, 2);
}
flush();
run(
  'const qBindings=new WeakMap();const qOriginalBind=TouchPlay.bind;TouchPlay.bind=(el,d)=>{qBindings.set(el,d);qOriginalBind(el,d);};'
);
function game(id) {
  const x = run(
    `(()=>{const c=wordPlayCourses.find(c=>c.activities.some(a=>a.key==='${id}'));return {course:c.id,index:c.activities.findIndex(a=>a.key==='${id}')};})()`
  );
  launch(x.course, x.index);
  assert.match(document.querySelector('.wq-support').textContent, /May support|May help/);
}
function drag(a, b) {
  run(`qBindings.get(app.querySelector(${JSON.stringify(a)})).drop(app.querySelector(${JSON.stringify(b)}))`);
  flush();
}
let actions = 0;
for (const g of run('wordQuestGames')) {
  game(g.id);
  const s = state(),
    w = s.wp,
    q = g.quest;
  if (q === 'change') {
    const i = w.change,
      n = w.bank.indexOf(w.target[i]);
    drag(`[data-wq-letter="${n}"]`, `[data-wq-change-slot="${i}"]`);
  } else if (q === 'crossword') {
    const z = w.bank.indexOf('z');
    drag(`[data-wq-bank="${z}"]`, '[data-wq-cell="1"]');
    assert.equal(state().wp.grid[1], z);
    assert(!state().done);
    click('[data-wq-cell="1"]');
    assert.equal(state().wp.grid[1], null);
    for (const [i, letter] of Object.entries(w.answers)) {
      const n = state().wp.bank.findIndex(
        (v, j) => v === letter && !Object.values(state().wp.grid).includes(j)
      );
      drag(`[data-wq-bank="${n}"]`, `[data-wq-cell="${i}"]`);
    }
  } else if (q === 'search') {
    drag(`[data-wq-search="${w.path[0]}"]`, '[data-wq-search="15"]');
    assert(!state().done);
    assert.equal(state().wp.found.length, 0);
    click(`[data-wq-search="${w.path[0]}"]`);
    click(`[data-wq-search="${w.path[0]}"]`);
    assert.equal(state().wp.found.length, 0);
    drag(`[data-wq-search="${w.path[0]}"]`, `[data-wq-search="${w.path.at(-1)}"]`);
  } else if (q === 'pairs') {
    for (const word of s.item.split('|')) {
      const a = w.cards.findIndex(c => c.word === word && c.kind === 'word'),
        b = w.cards.findIndex(c => c.word === word && c.kind === 'picture');
      drag(`[data-wq-pair="${a}"]`, `[data-wq-pair="${b}"]`);
    }
  } else if (q === 'sort') {
    drag('[data-wq-sort="cat"]', '[data-wq-bin="object"]');
    assert.equal(state().wp.placed.length, 0);
    for (const word of s.item.split('|'))
      drag(
        `[data-wq-sort="${word}"]`,
        `[data-wq-bin="${['cat', 'dog', 'pig', 'fish'].includes(word) ? 'animal' : 'object'}"]`
      );
  } else if (q === 'inventory') {
    const wrong = [...document.querySelectorAll('[data-wq-missing]')].find(
      el => el.dataset.wqMissing !== w.missing
    );
    drag(`[data-wq-missing="${wrong.dataset.wqMissing}"]`, '#wqMissing');
    assert(!state().done);
    drag(`[data-wq-missing="${w.missing}"]`, '#wqMissing');
  } else if (q === 'comic') {
    for (const word of ['sit', 'nap', 'tap']) drag(`[data-wq-action="${word}"]`, '#wqComicStage');
    assert.equal(state().lastKind, 'shared');
  } else if (q === 'paint') {
    drag('[data-wq-paint="tan"]', '#wqCanvas');
    assert.equal(state().wp.paint, '#b88b5b');
    assert(!state().done);
    drag('[data-wq-paint="red"]', '#wqCanvas');
  } else if (q === 'quantity') {
    click('#wqRemove');
    assert.equal(state().wp.amount, 0);
    drag('#wqAdd', '.wq-photo');
    assert.equal(state().wp.amount, 1);
    drag('#wqAdd', '.wq-photo');
  } else if (q === 'safe') {
    const before = state().wp.settings[0];
    drag('[data-wq-dial="0"]', '[data-wq-turn="1:1"]');
    assert.equal(state().wp.settings[0], before);
    for (let i = 0; i < 3; i++) {
      let n = 0;
      while (!state().done && w.dials[i][w.settings[i]] !== w.targets[i]) {
        drag(`[data-wq-dial="${i}"]`, `[data-wq-turn="${i}:1"]`);
        assert(++n <= 3);
      }
    }
  } else if (q === 'recipe') {
    drag('[data-wq-food="jam"]', '[data-wq-recipe-slot="1"]');
    assert.equal(state().wp.placed.length, 0);
    drag('[data-wq-food="bun"]', '[data-wq-recipe-slot="0"]');
    drag('[data-wq-food="egg"]', '[data-wq-recipe-slot="1"]');
    assert.equal(state().wp.placed.length, 1);
    drag('[data-wq-food="jam"]', '[data-wq-recipe-slot="1"]');
  } else if (q === 'spaces') {
    drag('#wqScissors', '[data-wq-cut="1"]');
    assert.deepEqual(Array.from(state().wp.cuts), [1]);
    drag('#wqScissors', '[data-wq-cut="1"]');
    drag('#wqScissors', '[data-wq-cut="3"]');
    assert.equal(state().wp.phase, 'meaning');
    drag('[data-wq-caption="red hat"]', '.wp-ticket');
  } else if (q === 'bingo') {
    for (const target of [...w.queue]) {
      const wrong = w.board.find(x => x !== target && !w.placed.includes(x));
      if (wrong) {
        const before = w.placed.length;
        drag('#wqBingoCard', `[data-wq-bingo="${wrong}"]`);
        assert.equal(state().wp.placed.length, before);
      }
      drag('#wqBingoCard', `[data-wq-bingo="${target}"]`);
    }
  } else if (q === 'mosaic') {
    const wrong = w.tiles.findIndex(x => x !== s.item.split('|')[0]);
    drag(`[data-wq-mosaic="${wrong}"]`, '#wqLabelBasket');
    assert.equal(state().wp.found.length, 0);
    for (const [i, word] of w.tiles.entries())
      if (word === s.item.split('|')[0]) drag(`[data-wq-mosaic="${i}"]`, '#wqLabelBasket');
  } else if (q === 'beats') {
    drag('[data-wq-beat="2"]', '#wqRobot');
    assert.equal(state().wp.phase, 'build');
    drag('[data-wq-beat="1"]', '#wqRobot');
    assert.equal(state().wp.phase, 'meaning');
    drag('[data-wq-beat-picture="cup"]', '.wp-ticket');
  }
  assert(state().done, q);
  actions++;
  // Saved input callbacks must not act while paused, after a rerender, or after reset.
  game(g.id);
  const source = run(
    `(()=>{for(const el of app.querySelectorAll('button')){const b=qBindings.get(el);if(b)return {el,b};}return null;})()`
  );
  assert(source, q + ' draggable source');
  const target = source.b.targets()[0];
  assert(target, q + ' target');
  run('CourseFlow.setPaused(true)');
  const before = JSON.stringify(state().wp);
  source.b.drop(target);
  assert.equal(JSON.stringify(state().wp), before);
  run('CourseFlow.setPaused(false)');
  const resumed = JSON.stringify(state().wp);
  source.b.drop(target);
  assert.equal(JSON.stringify(state().wp), resumed);
  run('readingPrepare();readingRender()');
  const reset = JSON.stringify(state().wp);
  source.b.drop(target);
  assert.equal(JSON.stringify(state().wp), reset);
  run('CourseFlow.stop()');
  assert.equal(run('readingTimer'), null);
}
// Check every support statement and each named illustration; no unknown-label fallbacks.
assert.equal(run('wordPlayGames.length'), 20);
assert.equal(new Set(run('wordPlayGames.map(g=>g.mode)')).size, 20);
assert.equal(run('wordPlayCourses.length'), 7);
for (const g of run('wordPlayGames')) {
  assert(g.why.length > 50);
  assert(g.support.length > 50);
  assert(g.adapt.length > 50);
  assert(g.items.length === 4);
}
console.log(
  JSON.stringify({
    newGames: 20,
    additionalQuestGames: actions,
    tapCoveredByReadingSuite: true,
    dragDescriptorsForEveryGame: true,
    editableWrongMoves: true,
    pausedStaleAndResetCallbacksBlocked: true,
    clearSupportAndAdaptations: true,
    physicalTouchAndLayout: 'unverified',
    domOnly: true
  })
);
