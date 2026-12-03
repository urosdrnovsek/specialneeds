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
  location = {
    pathname: '/',
    search: process.argv.includes('--manual') ? '?flow=manual' : '',
    hash: process.env.STUDIO_ROUTE || ''
  };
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
if (!process.env.STUDIO_ROUTE) run('skillHome()');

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
run("Studio.go('#review')");
assert(document.querySelector('#reviewRecords'));
assert.equal(run('StudioReview.records().length'), 93);
assert.equal(document.querySelectorAll('[data-review-id]').length, 8);
const first = run('StudioReview.records()[0]');
assert(document.querySelector('a[target="_blank"]').getAttribute('href').startsWith('#activity/'));
run("StudioReview.save(StudioReview.records()[0],'changes','Use a clearer model')");
assert.equal(run('StudioReview.decision(StudioReview.records()[0]).status'), 'changes');
assert.equal(
  run("StudioReview.decision({...StudioReview.records()[0],fingerprint:'different'}).status"),
  'pending'
);
assert(run("StudioReview.decision({...StudioReview.records()[0],fingerprint:'different'}).stale"));
run("StudioReview.save(StudioReview.records()[1],'ready','Keep AAC available')");
assert.equal(run('StudioReview.pack().reviews.length'), 2);
assert.equal(
  run(
    "StudioReview.merge({schemaVersion:1,reviews:[{id:'__proto__',status:'ready',notes:'x',fingerprint:'ab',reviewedAt:new Date().toISOString()}]}).skipped"
  ),
  1
);
assert.throws(() => run('StudioReview.merge({schemaVersion:2,reviews:[]})'));
run("Studio.go('#review?kind=article')");
assert.equal(document.querySelectorAll('[data-review-id]').length, 8);
assert(document.querySelector('#reviewCount').textContent.startsWith('30 records'));
click('#reviewMore');
assert.equal(document.querySelectorAll('[data-review-id]').length, 16);
run("Studio.go('#review?kind=journal')");
assert(document.querySelector('#reviewCount').textContent.startsWith('15 records'));
run("Studio.go('#review?course=short-words-v2')");
assert(document.querySelector('#reviewCount').textContent.startsWith('16 records'));
click('#reviewMore');
assert.equal(document.querySelectorAll('[data-review-id]').length, 16);
const card = document.querySelector('[data-review-id]');
card.querySelector('[data-review-notes]').value = '<img src=x onerror=alert(1)>';
card.querySelector('[data-review-notes]').oninput();
run("Studio.go('#review?course=short-words-v2')");
assert(!document.querySelector('textarea img'));
assert.equal(document.querySelector('textarea').value, '<img src=x onerror=alert(1)>');
run("Studio.go('#review?course=short-words-v2')");
const control = document.querySelector('[data-review-status]');
control
  .querySelectorAll('option')
  .forEach(o => (o.value === 'changes' ? o.setAttribute('selected', '') : o.removeAttribute('selected')));
control.onchange();
assert(document.querySelector('#reviewCount').textContent.includes('1 need changes'));
assert.equal(
  run(
    "StudioReview.merge({schemaVersion:1,reviews:[{...StudioReview.pack().reviews[0],notes:'older note',reviewedAt:'2000-01-01T00:00:00Z'}]}).skipped"
  ),
  1
);
run("Studio.go('#practice')");
assert(document.querySelector('[href="#review"]'));
// Every visit variant must contain known words, render choices and be completable.
let rounds = 0;
for (const index of [0, 1, 2, 4, 11, 15]) {
  const seen = [];
  for (let visit = 0; visit < 4; visit++) {
    launch('short-words-v2', index);
    const items = JSON.stringify(run('readingGame(readingState.id).items'));
    if (visit) assert.notEqual(items, seen.at(-1));
    seen.push(items);
    assert.equal(state().total, 4);
    for (let n = 0; n < 4; n++) {
      assert.equal(state().round, n);
      if (index === 4 || index === 15) assert.equal(document.querySelectorAll('[data-wp-cargo]').length, 4);
      solve();
      rounds++;
      if (n < 3) advance();
    }
  }
}
run("skillLaunch('short-words-v2',0)");
flush();
const initial = JSON.stringify(run('readingGame(readingState.id).items'));
click('#readingReset');
assert.equal(JSON.stringify(run('readingGame(readingState.id).items')), initial);
assert.equal(run("studioPilots.find(c=>c.id==='short-words-v2').version"), 3);
assert(
  run(
    "studioPilots.every(c=>c.activities.every(a=>a.entryKnowledge&&a.mechanic&&a.completion&&a.researchPopulations.length&&a.contentReviewStatus==='Awaiting expert review'))"
  )
);
if (process.env.REVIEW_PACK_OUT)
  fs.writeFileSync(
    process.env.REVIEW_PACK_OUT,
    run('JSON.stringify({notice:studioResearch.editorialNotice,records:StudioReview.records()},null,2)')
  );
console.log(
  'Expert workspace: 93 records, course/topic filters, local notes, safe imports, stale-review detection; ' +
    rounds +
    ' rotating reading rounds passed (DOM only).'
);
