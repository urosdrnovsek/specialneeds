// Translations in the play app (index.html). Every text is replaced by a test translation written in
// accented letters (“Ţĥé ćúṕ”, placeholders kept), then the entrance, the grown-ups area and every game offered outside English are opened and
// played; any words still in English on screen (or in a label) are reported. Also checks that the
// reading games stay hidden, that a language is kept through AppStorage and that English comes back.
//   node tests/i18n-browser.cjs            (all games; --quick plays fewer turns)
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
const { collect } = require('../scripts/i18n.cjs');
const root = path.resolve(__dirname, '..');
const KEY = 'spotmatch-next-v1';
const quick = process.argv.includes('--quick');
// ONLY=feelings,patterns node tests/i18n-browser.cjs: just those games (and not the grown-ups area)
// BAND=8-12: at that age instead of each game's own
const BAND = process.env.BAND;
const only = process.env.ONLY ? process.env.ONLY.split(',') : null;
const types = {
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.json': 'application/json'
};

// A test translation of every text: the English in accented letters, so any plain letters left on screen
// are English, including an English word inserted into a translated sentence (a count keeps its forms).
const ACCENT = Object.fromEntries(
  [...'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'].map((c, i) => [
    c,
    [...'áƀçđéƒĝĥíĵķĺṁñóṕʠŕśţúṽŵẋýźÁƁÇĐÉƑĜĤÍĴĶĹṀÑÓṔɊŔŚŢÚṼŴẊÝŹ'][i]
  ])
);
const mark = s => String(s).replace(/\{\w+\}|[A-Za-z]/g, m => (m.length > 1 ? m : ACCENT[m]));
const texts = {},
  words = {};
for (const k of collect()) {
  if (k.id.startsWith('w:')) words[k.id.slice(2)] = mark(k.text);
  else
    texts[k.text] = k.one
      ? { one: mark(k.one), few: mark(k.text), many: mark(k.text), two: mark(k.text), other: mark(k.text) }
      : mark(k.text);
}
const pseudo = JSON.stringify({ lang: 'sl', texts, words });

function state(child = {}, goals = ['know-things']) {
  return {
    version: 1,
    child: {
      name: 'Maja',
      access: 'touch',
      voice: false,
      sounds: false,
      rate: 0.9,
      calm: false,
      help: 'least',
      rewards: ['bubbles'],
      activities: 1,
      taught: 'satpinmdgockeurhbfl'.split(''),
      lock: false,
      setUp: true,
      lang: process.env.EN ? 'en' : 'sl',
      ...child
    },
    goals: goals.map(id => ({ id, on: true, targets: null, learned: [] })),
    trials: [],
    sessions: [],
    real: {}
  };
}

/** Words on screen (text and labels) that are still English: plain letters, outside names. */
function leftovers() {
  const out = new Set();
  // Names stay as they are: the friends, the child, the app, and each language's own name.
  const KEEP =
    /\b(Maja|Leo|Mia|Sam|Ava|Noah|Zara|Ben|Lily)\b|Spot & Match|Language|Slovenščina|English|Deutsch|Français|Español|Română|Slovenčina|Hrvatski/g;
  const bad = s => /[A-Za-z]{2,}/.test(String(s).replace(KEEP, ' '));
  const look = (s, where) => {
    if (s && bad(s)) out.add(where + ': ' + s.replace(/\s+/g, ' ').trim().slice(0, 140));
  };
  const rootEl = document.getElementById('root');
  const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const p = n.parentElement;
    if (!p || p.closest('svg, style, script, [hidden]')) continue;
    if (bad(n.nodeValue))
      look(
        p.textContent.length < 200 ? p.textContent : n.nodeValue,
        'text in ' + p.tagName.toLowerCase() + (p.className ? '.' + String(p.className).split(' ')[0] : '')
      );
  }
  for (const el of rootEl.querySelectorAll('[aria-label],[title],[alt],[placeholder]'))
    for (const a of ['aria-label', 'title', 'alt', 'placeholder']) look(el.getAttribute(a), a);
  look(document.title, 'title');
  return [...out];
}

(async () => {
  const { GOALS, englishOnly } = await import(pathToFileURL(path.join(root, 'src/data/goals.js')).href);
  const browser = await chromium.launch({
    ...(fs.existsSync('/opt/pw-browsers/chromium') ? { executablePath: '/opt/pw-browsers/chromium' } : {}),
    headless: true
  });
  async function open(hash, seed) {
    const context = await browser.newContext({
      viewport: { width: 1100, height: 820 },
      reducedMotion: 'reduce'
    });
    await context.addInitScript(() => {
      window.__pace = 0.25;
      window.__testLocales = { sl: 'test' };
    });
    // The words of src/data/grammar.js (market stall, puppet show) get the same test translation.
    await context.addInitScript(accent => {
      window.__testWords = w => String(w).replace(/[A-Za-z]/g, c => accent[c]);
    }, ACCENT);
    const page = await context.newPage();
    page.setDefaultTimeout(8000);
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.route('https://spot-match.test/**', r => {
      const url = new URL(r.request().url()),
        n = url.pathname.slice(1) || 'index.html';
      if (n === 'locales/sl.json') return r.fulfill({ contentType: 'application/json', body: pseudo });
      const file = path.join(root, 'dist', n);
      if (!fs.existsSync(file)) return r.fulfill({ status: 404, body: '' });
      return r.fulfill({ contentType: types[path.extname(n)] || 'text/html', body: fs.readFileSync(file) });
    });
    await page.addInitScript(
      ([key, value]) => {
        if (sessionStorage.getItem('seeded')) return;
        sessionStorage.setItem('seeded', '1');
        localStorage.setItem(key, JSON.stringify(value));
      },
      [KEY, seed]
    );
    await page.goto('https://spot-match.test/' + hash);
    if (!process.env.EN) await page.waitForFunction(() => document.documentElement.lang === 'sl');
    else await page.waitForTimeout(500);
    return { context, page, errors };
  }
  const report = new Map();
  const note = (where, list) => list.forEach(s => report.set(s, where));
  async function tap(loc) {
    try {
      await loc.click({ timeout: 1500, force: true });
    } catch (e) {
      if (e.name !== 'TimeoutError') throw e;
    }
  }
  async function play(page, where, steps) {
    for (let step = 0; step < steps; step++) {
      note(where, await page.evaluate(leftovers));
      if (await page.locator('.end').count()) return true;
      if (await page.locator('[data-act="startNext"]').count()) {
        await tap(page.locator('[data-act="startNext"]'));
        continue;
      }
      if (await page.locator('.choose-reward').count()) {
        await tap(page.locator('[data-act="reward"]').first());
        continue;
      }
      if (await page.locator('.reward-screen').count()) {
        await tap(page.locator('[data-act="allDone"]'));
        continue;
      }
      const glow = page.locator('.stage .help-glow');
      if (await glow.count()) {
        await tap(glow.first());
        await page.waitForTimeout(60);
        continue;
      }
      const help = page.locator('[data-act="help"]:not([disabled])');
      if (await help.count()) await tap(help.first());
      else await page.waitForTimeout(200);
    }
    return false;
  }

  // 1. The entrance, a friend's card and the grown-ups area in the test language.
  if (!only) {
    const { context, page, errors } = await open('#/', state());
    note('entrance', await page.evaluate(leftovers));
    await page.locator('.ring-kid').first().click();
    note('friend card', await page.evaluate(leftovers));
    for (const tab of ['today', 'child', 'goals', 'progress', 'library', 'help']) {
      await page.goto('https://spot-match.test/#/grown/' + tab);
      await page.waitForTimeout(150);
      note('grown ' + tab, await page.evaluate(leftovers));
      for (const d of await page.locator('details:not([open]) > summary').all()) await tap(d);
      note('grown ' + tab, await page.evaluate(leftovers));
    }
    // The reading games are not offered; the grown-up is told why.
    await page.goto('https://spot-match.test/#/grown/goals');
    assert.match(await page.locator('#root').innerText(), new RegExp(mark('English only')));
    await page.goto('https://spot-match.test/#/games');
    await page.waitForTimeout(150);
    note('games', await page.evaluate(leftovers));
    const html = await page.locator('#root').innerHTML();
    for (const g of GOALS.filter(g => g.template && englishOnly(g)))
      assert(!html.includes(`"${g.id}"`), g.id + ' hidden');
    // The language is kept through AppStorage; English comes back when chosen.
    const s = await page.evaluate(k => JSON.parse(AppStorage.getItem(k)), KEY);
    assert.equal(s.child.lang, 'sl');
    await page.goto('https://spot-match.test/#/grown/child');
    await page.locator('[data-act="setLanguage"][data-arg="en"]').click();
    await page.waitForFunction(() => document.documentElement.lang === 'en');
    assert(!/[áƀçđéƒĝĥíĵķĺṁñóṕŕśţúṽŵẋýź]{3}/.test(await page.locator('#root').innerText()), 'English again');
    assert.equal((await page.evaluate(k => JSON.parse(AppStorage.getItem(k)), KEY)).child.lang, 'en');
    assert.deepEqual(errors, []);
    await context.close();
  }

  // The goals list of the older ages (each age practises its own words).
  if (!only)
    for (const band of ['3-5', '8-12']) {
      const { context, page, errors } = await open('#/grown/goals', state({ band }));
      for (const d of await page.locator('details:not([open]) > summary').all()) await tap(d);
      note('goals, ages ' + band, await page.evaluate(leftovers));
      assert.deepEqual(errors, []);
      await context.close();
    }
  // A language's own page (sl.html) opens the app in that language on a first visit, whatever the
  // browser's language; its description and install file follow the language in use.
  if (!only) {
    const seed = state();
    delete seed.child.lang;
    const { context, page, errors } = await open('sl.html', seed);
    const link = () => page.locator('link[rel="manifest"]').getAttribute('href');
    const about = () => page.locator('meta[name="description"]').getAttribute('content');
    await page.waitForSelector('.ring-kid');
    assert.equal(await link(), 'manifest.sl.webmanifest');
    assert.match(await about(), /[áƀçđéƒĝĥíĵķĺṁñóṕŕśţúṽŵẋýź]{3}/, 'the description in the language in use');
    await page.goto('https://spot-match.test/sl.html#/grown/child');
    await page.locator('[data-act="setLanguage"][data-arg="en"]').click();
    await page.waitForFunction(() => document.documentElement.lang === 'en');
    assert.equal(await link(), 'manifest.webmanifest');
    assert.match(await about(), /playful practice/);
    await page.reload();
    await page.waitForFunction(() => document.documentElement.lang === 'en');
    await context.close();
    assert.deepEqual(errors, []);
  }

  // 2. Every game offered outside English, played with the help glow.
  const games = GOALS.filter(g => g.template && !englishOnly(g) && (!only || only.includes(g.id)));
  const queue = [...games];
  const failures = [];
  async function worker() {
    for (let g = queue.shift(); g; g = queue.shift()) {
      const band = BAND || g.band || '5-8';
      const { context, page, errors } = await open('#/try/' + g.id, state({ band }, [g.id]));
      try {
        await page.waitForSelector('.play', { timeout: 8000 });
        const done = await play(page, g.id, quick ? 25 : 400);
        if (!quick && !done)
          failures.push(
            `${g.id}: the session did not finish: ` +
              (await page.locator('#root').innerText()).replace(/\s+/g, ' ').slice(0, 400) +
              ' | glow: ' +
              (await page.evaluate(() => document.querySelector('.help-glow')?.outerHTML.slice(0, 200)))
          );
      } catch (e) {
        failures.push(`${g.id}: ${e.message.split('\n')[0]}`);
      }
      if (errors.length) failures.push(`${g.id}: ${errors.join(' | ')}`);
      await context.close();
    }
  }
  await Promise.all([worker(), worker(), worker(), worker()]);
  await browser.close();
  const byWhere = {};
  for (const [s, where] of report) (byWhere[where] ||= []).push(s);
  for (const [where, list] of Object.entries(byWhere)) {
    console.log(`\n${where}:`);
    for (const s of list) console.log('  ' + s);
  }
  console.log(`\n${games.length} games; ${report.size} untranslated texts; ${failures.length} failures`);
  for (const f of failures) console.log('FAIL ' + f);
  if (report.size || failures.length) process.exit(1);
  console.log('Every text on screen is translated.');
})().catch(e => {
  console.error(e);
  process.exit(1);
});
