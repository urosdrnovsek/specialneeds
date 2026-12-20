// Long words: every language's real translation at phone width. The entrance, a friend's card, the
// grown-ups area, All games and every game offered outside English are opened (games are played for a
// few turns with the help glow), and each screen is checked for text that does not fit:
//   - a word, where the page draws it, running over the border of its box or of the card it is on, or
//     split over two lines in the middle of the word,
//   - text cut off by its box (a box narrower or shorter than its text, with overflow hidden),
//   - anything wider than the screen (sideways scrolling).
// The same check runs in English, so problems that are not about translation are reported separately.
// A long word in a box that hyphenates (CSS hyphens: auto) is listed apart and does not fail the check:
// headless Chromium here has no hyphenation dictionaries, so how it breaks on a device is not checked.
// Widths are measured in a pinned font, DejaVu Sans (see i18n-font.cjs), and each game shows the same
// content on every run (the clock is pinned while it starts). For the small boxes listed in
// i18n-pool-fit-browser.cjs, every word a game can choose is measured there.
//   node tests/i18n-fit-browser.cjs                 (all languages at 320 and 390 px)
//   LANGS=sl,de WIDTHS=360 node tests/i18n-fit-browser.cjs
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { pinFont } = require('./i18n-font.cjs');
const root = path.resolve(__dirname, '..');
const KEY = 'spotmatch-next-v1';
const LANGS = (process.env.LANGS || 'en,sl,de,fr,es,ro,sk,hr').split(',');
const WIDTHS = (process.env.WIDTHS || '320,390').split(',').map(Number);
const STEPS = Number(process.env.STEPS || 14);
const only = process.env.ONLY ? process.env.ONLY.split(',') : null;
const types = {
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.json': 'application/json'
};

function state(lang, child = {}, goals = ['know-things']) {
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
      lang,
      ...child
    },
    goals: goals.map(id => ({ id, on: true, targets: null, learned: [] })),
    trials: [],
    sessions: [],
    real: {}
  };
}

/** Text on this screen that does not fit its box. Runs in the page. */
function misfits() {
  const out = [];
  const W = innerWidth;
  // Each word is measured where the page draws it (a range over its letters), so the font, the case
  // (CSS capitalize and uppercase), letter spacing and kerning are the page's own. A word is wrong when
  // it is split over two lines, or when it runs past its label or the boxes around the label.
  // (Measuring words apart from the page, in a canvas or a hidden copy, read up to a pixel wide.)
  const range = document.createRange();
  const lines = rects => new Set(rects.map(c => Math.round(c.top))).size;
  const name = el =>
    el.tagName.toLowerCase() +
    (el.className && typeof el.className === 'string'
      ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.')
      : '');
  // The boxes around a misfit (for whoever fixes it): name, width and side padding of five ancestors.
  const chain = el => {
    const out = [];
    for (let x = el, i = 0; x && i < 6; x = x.parentElement, i++) {
      const c = getComputedStyle(x);
      out.push(
        `${name(x)} ${Math.round(x.getBoundingClientRect().width)}w ${c.paddingLeft}/${c.paddingRight}`
      );
    }
    return out.join(' < ');
  };
  const visible = el => {
    if (el.closest('svg, [hidden], .visually-hidden, [aria-hidden="true"]')) return false;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return false;
    const cs = getComputedStyle(el);
    return cs.visibility !== 'hidden' && cs.display !== 'none' && Number(cs.opacity) > 0.05;
  };
  const rootEl = document.getElementById('root');
  if (document.documentElement.scrollWidth > W + 1)
    out.push({
      kind: 'page scrolls sideways',
      text: `${document.documentElement.scrollWidth}px > ${W}px`,
      where: 'page'
    });
  const seen = new Set();
  for (const el of rootEl.querySelectorAll('*')) {
    if (!visible(el)) continue;
    // Only elements that hold text themselves.
    const own = [...el.childNodes]
      .filter(n => n.nodeType === 3)
      .map(n => n.nodeValue)
      .join(' ')
      .trim();
    if (!own) continue;
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    const text = el.textContent.replace(/\s+/g, ' ').trim().slice(0, 90);
    const key = text + '|' + name(el);
    if (seen.has(key)) continue;
    // 1. Each word, as drawn, must stay inside the border of its label and of the nearest box around the
    //    label that can be seen (a background, border or shadow: the card or button the word is on), up
    //    to four levels out. It may use their padding. The climb ends at a scrolling row (words scroll
    //    inside it on purpose) and at a label placed on top of something (positioned absolutely, or
    //    turned or scaled): a badge on a picture's corner sticks out by design.
    const inline = cs.display === 'inline';
    const limits = [];
    if (!inline)
      limits.push({
        el,
        left: r.left + parseFloat(cs.borderLeftWidth),
        right: r.right - parseFloat(cs.borderRightWidth)
      });
    const placed = s =>
      /absolute|fixed/.test(s.position) ||
      (s.transform !== 'none' && !/^matrix\(1, 0, 0, 1,/.test(s.transform));
    const seenBox = s =>
      !/rgba\(0, 0, 0, 0\)|transparent/.test(s.backgroundColor) ||
      s.backgroundImage !== 'none' ||
      s.boxShadow !== 'none' ||
      ['Left', 'Right'].some(
        k => parseFloat(s[`border${k}Width`]) > 0 && !/rgba\(0, 0, 0, 0\)/.test(s[`border${k}Color`])
      );
    for (let x = el, i = 0; i < 4; i++) {
      if (placed(x === el ? cs : getComputedStyle(x))) break;
      x = x.parentElement;
      if (!x || x === rootEl) break;
      const xs = getComputedStyle(x);
      if (/(auto|scroll)/.test(xs.overflowX)) break;
      if (xs.display === 'inline' || xs.display === 'contents' || !seenBox(xs)) continue;
      const xr = x.getBoundingClientRect();
      limits.push({
        el: x,
        left: xr.left + parseFloat(xs.borderLeftWidth),
        right: xr.right - parseFloat(xs.borderRightWidth)
      });
      break; // the card the word is on; a card that overlaps its shelf or tray is placed on purpose
    }
    let bad = null;
    for (const t of el.childNodes) {
      if (t.nodeType !== 3) continue;
      for (const m of t.nodeValue.matchAll(/[^\s\u00a0\u00ad/–—-]+/g)) {
        range.setStart(t, m.index);
        range.setEnd(t, m.index + m[0].length);
        let rects = [...range.getClientRects()].filter(c => c.width > 0);
        if (!rects.length) continue;
        // On two lines? Look letter by letter: after a line break at a soft hyphen, the drawn hyphen
        // belongs to the word's first letter's range (it is that letter's first rect, not its last).
        if (lines(rects) > 1)
          rects = Array.from({ length: m[0].length }, (_, k) => k)
            .map(k => {
              range.setStart(t, m.index + k);
              range.setEnd(t, m.index + k + 1);
              return [...range.getClientRects()].filter(c => c.width > 0).pop();
            })
            .filter(Boolean);
        const left = Math.min(...rects.map(c => c.left));
        const right = Math.max(...rects.map(c => c.right));
        const width = rects.reduce((n, c) => n + c.width, 0);
        if (lines(rects) > 1) {
          bad = { word: m[0], detail: `split over ${lines(rects)} lines (${Math.round(width)}px word)` };
          break;
        }
        const over = limits.find(b => right > b.right + 0.5 || left < b.left - 0.5);
        if (over) {
          const by = Math.max(right - over.right, over.left - left);
          bad = {
            word: m[0],
            detail: `${Math.round(width)}px word ${by.toFixed(1)}px past ${over.el === el ? 'its box' : name(over.el)}`
          };
          break;
        }
      }
      if (bad) break;
    }
    if (bad && cs.whiteSpace !== 'nowrap') {
      seen.add(key);
      out.push({
        // A box that hyphenates (a tiny place name, say) breaks such a word at a syllable where the
        // browser knows the language; it is listed apart and does not fail the check.
        kind: cs.hyphens === 'auto' ? 'word breaks with a hyphen' : 'word wider than its box',
        text,
        word: bad.word,
        where: name(el),
        detail: bad.detail,
        chain: chain(el)
      });
      continue;
    }
    // 2. Text cut off by its own box.
    const clips = /(hidden|clip)/.test(cs.overflowX + cs.overflowY) || cs.textOverflow === 'ellipsis';
    if (clips && (el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 2)) {
      seen.add(key);
      out.push({
        kind: 'text cut off',
        text,
        where: name(el),
        detail: `${el.scrollWidth}x${el.scrollHeight} in ${el.clientWidth}x${el.clientHeight}`
      });
      continue;
    }
    // 3. Text that sticks out of the screen (unless it is in a strip that scrolls sideways on purpose).
    const scroller = (() => {
      for (let a = el.parentElement; a && a !== rootEl; a = a.parentElement)
        if (/(auto|scroll)/.test(getComputedStyle(a).overflowX)) return true;
      return false;
    })();
    if (!scroller && (r.right > W + 1 || r.left < -1)) {
      seen.add(key);
      out.push({
        kind: 'off the screen',
        text,
        where: name(el),
        detail: `${Math.round(r.left)}–${Math.round(r.right)}px`
      });
      continue;
    }
    // 4. Text that sticks out of an ancestor that clips it (a card or button with overflow hidden).
    for (let a = el.parentElement; a && a !== rootEl && !scroller; a = a.parentElement) {
      const acs = getComputedStyle(a);
      if (!/(hidden|clip)/.test(acs.overflowX + acs.overflowY)) continue;
      const ar = a.getBoundingClientRect();
      if (r.right > ar.right + 2 || r.left < ar.left - 2 || r.bottom > ar.bottom + 3) {
        seen.add(key);
        out.push({
          kind: 'cut off by ' + name(a),
          text,
          where: name(el),
          detail: `text ${Math.round(r.left)}–${Math.round(r.right)}×${Math.round(r.bottom)}, box ${Math.round(ar.left)}–${Math.round(ar.right)}×${Math.round(ar.bottom)}`
        });
      }
      break;
    }
  }
  return out;
}

(async () => {
  const { GOALS, englishOnly } = await import(pathToFileURL(path.join(root, 'src/data/goals.js')).href);
  const browser = await chromium.launch({
    ...(fs.existsSync('/opt/pw-browsers/chromium') ? { executablePath: '/opt/pw-browsers/chromium' } : {}),
    headless: true,
    env: { ...process.env, FONTCONFIG_FILE: pinFont() }
  });
  const found = []; // { lang, width, screen, kind, text, word, where, detail }
  const failures = [];
  async function open(lang, width, hash, seed) {
    const context = await browser.newContext({
      viewport: { width, height: Math.round(width * 1.9) },
      reducedMotion: 'reduce'
    });
    await context.addInitScript(() => {
      window.__pace = 0.25;
      // The same content on every run: a game seeds its random choices from the clock when it starts,
      // so the clock reads one fixed time for a page's first five seconds and then runs on from there.
      const real = Date.now.bind(Date);
      const start = real();
      Date.now = () => 1767225600000 + Math.max(0, real() - start - 5000);
    });
    const page = await context.newPage();
    page.setDefaultTimeout(8000);
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.route('https://spot-match.test/**', r => {
      const n = new URL(r.request().url()).pathname.slice(1) || 'index.html';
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
    await page.waitForFunction(l => document.documentElement.lang === l, lang);
    await page.waitForTimeout(200);
    return { context, page, errors };
  }
  const check = async (page, lang, width, screen) => {
    for (const m of await page.evaluate(misfits)) found.push({ lang, width, screen, ...m });
  };
  async function tap(loc) {
    try {
      await loc.click({ timeout: 1500, force: true });
    } catch (e) {
      if (e.name !== 'TimeoutError') throw e;
    }
  }

  const jobs = [];
  for (const lang of LANGS)
    for (const width of WIDTHS) {
      if (!only) jobs.push({ lang, width, kind: 'site' });
      for (const g of GOALS.filter(
        g => g.template && (lang === 'en' || !englishOnly(g)) && (!only || only.includes(g.id))
      ))
        jobs.push({ lang, width, kind: 'game', g });
    }

  async function site({ lang, width }) {
    const { context, page, errors } = await open(lang, width, '#/', state(lang));
    await check(page, lang, width, 'entrance');
    await tap(page.locator('.ring-kid').first());
    await page.waitForTimeout(150);
    await check(page, lang, width, 'friend card');
    for (const tab of ['today', 'child', 'goals', 'progress', 'library', 'help']) {
      await page.goto('https://spot-match.test/#/grown/' + tab);
      await page.waitForTimeout(150);
      for (const d of await page.locator('details:not([open]) > summary').all()) await tap(d);
      await check(page, lang, width, 'grown ' + tab);
    }
    await page.goto('https://spot-match.test/#/games');
    await page.waitForTimeout(150);
    await check(page, lang, width, 'all games');
    if (errors.length) failures.push(`${lang} ${width} site: ${errors.join(' | ')}`);
    await context.close();
  }
  async function game({ lang, width, g }) {
    const band = g.band || '5-8';
    const { context, page, errors } = await open(
      lang,
      width,
      '#/game/' + g.id,
      state(lang, { band }, [g.id])
    );
    try {
      await page.waitForSelector('.play', { timeout: 8000 });
      for (let step = 0; step < STEPS; step++) {
        await check(page, lang, width, g.id);
        if (await page.locator('.end').count()) break;
        if (await page.locator('[data-act="startNext"]').count()) {
          await tap(page.locator('[data-act="startNext"]'));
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
    } catch (e) {
      failures.push(`${lang} ${width} ${g.id}: ${e.message.split('\n')[0]}`);
    }
    if (errors.length) failures.push(`${lang} ${width} ${g.id}: ${errors.join(' | ')}`);
    await context.close();
  }
  const queue = [...jobs];
  async function worker() {
    for (let j = queue.shift(); j; j = queue.shift()) await (j.kind === 'site' ? site(j) : game(j));
  }
  await Promise.all([worker(), worker(), worker(), worker()]);
  await browser.close();

  // Problems in English at the same width and screen are layout problems, not translation ones.
  const englishKey = f => `${f.width}|${f.screen}|${f.kind}|${f.where}`;
  const inEnglish = new Set(found.filter(f => f.lang === 'en').map(englishKey));
  const uniq = new Map();
  for (const f of found) {
    const k = [f.lang, f.kind, f.where, f.text].join('|');
    const prev = uniq.get(k);
    if (!prev) uniq.set(k, { ...f, widths: [f.width], screens: new Set([f.screen]) });
    else {
      if (!prev.widths.includes(f.width)) prev.widths.push(f.width);
      prev.screens.add(f.screen);
    }
  }
  const all = [...uniq.values()];
  const hyphen = f => f.kind === 'word breaks with a hyphen';
  const hyphenated = all.filter(hyphen);
  const translation = all.filter(f => !hyphen(f) && f.lang !== 'en' && !inEnglish.has(englishKey(f)));
  const layout = all.filter(f => !hyphen(f) && f.lang === 'en');
  const out = { translation, layout, hyphenated, failures };
  if (process.env.JSON)
    fs.writeFileSync(
      process.env.JSON,
      JSON.stringify(out, (k, v) => (v instanceof Set ? [...v] : v), 1)
    );
  const show = f =>
    `  [${f.lang} ${f.widths.join('/')}] ${f.kind} — ${f.where}${f.word ? ` — “${f.word}”` : ''} — “${f.text}” (${f.detail || ''}; ${[...f.screens].slice(0, 3).join(', ')})`;
  console.log(`\nTranslated text that does not fit (${translation.length}):`);
  translation.forEach(f => console.log(show(f)));
  console.log(`\nAlso in English (layout, ${layout.length}):`);
  layout.forEach(f => console.log(show(f)));
  console.log(
    `\nLong words in boxes that hyphenate (not checked here: hyphenation depends on the device, ${hyphenated.length}):`
  );
  hyphenated.forEach(f => console.log(show(f)));
  console.log(`\n${jobs.length} screens/games checked; ${failures.length} failures`);
  failures.forEach(f => console.log('FAIL ' + f));
  if (translation.length || failures.length) process.exit(1);
  console.log('Every translated text fits.');
})().catch(e => {
  console.error(e);
  process.exit(1);
});
