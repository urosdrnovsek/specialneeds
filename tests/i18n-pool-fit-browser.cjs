// Long words, every possible one: the games pick their content at random, so a screen shows only some of
// the words a box can hold. For the small fixed boxes on a phone (a school-day card, an afternoon event,
// a toy on the talking board, a calming thing, a tell-my-day card or story slot, a thing to sort, a café
// guest's words, a paint pot, a puppet or market-stall word, a story-map slot) this opens the game, takes the box's real width and font,
// and measures every text the game can put in it, in every language, at 320 and 390 px. A word must stay
// inside the border of its box with 2px to spare. Fonts are pinned as in i18n-fit-browser.cjs (DejaVu
// Sans, wider than the phones' own fonts).
//   node tests/i18n-pool-fit-browser.cjs
//   LANGS=sl,de WIDTHS=320 ONLY=ask-want node tests/i18n-pool-fit-browser.cjs
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { pinFont } = require('./i18n-font.cjs');
const root = path.resolve(__dirname, '..');
const KEY = 'spotmatch-next-v1';
const LANGS = (process.env.LANGS || 'en,sl,de,fr,es,ro,sk,hr').split(',');
const WIDTHS = (process.env.WIDTHS || '320,390').split(',').map(Number);
const types = {
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.json': 'application/json'
};
const src = f => fs.readFileSync(path.join(root, 'src', f), 'utf8');
// The keys of an object literal `const NAME = { key: …, 'key-2': … };` (one level deep).
const keys = (text, name) => {
  const body = text.slice(text.indexOf(`const ${name} = {`)).split('\n};')[0];
  return [...body.matchAll(/^  '?([\w-]+)'?: /gm)].map(m => m[1]);
};
const quoted = (text, re) => [...text.matchAll(re)].map(m => m[1].replace(/\\'/g, "'"));

async function pools() {
  const { GRAMMAR } = await import(pathToFileURL(path.join(root, 'src/data/grammar.js')).href);
  const { GOALS } = await import(pathToFileURL(path.join(root, 'src/data/goals.js')).href);
  const vocab = await import(pathToFileURL(path.join(root, 'src/data/vocab.js')).href);
  const sortGoal = GOALS.find(g => g.id === 'sort-groups');
  const members = [...new Set(Object.values(sortGoal.groups).flatMap(g => g.members))];
  const cafe = src('templates/fun/kindcafe.js');
  const myday = src('templates/myday.js');
  const all = [
    {
      what: 'school-day card',
      game: 'change-of-plan',
      band: '5-8',
      sel: '.cp-card .cp-words > b',
      texts: [...quoted(src('templates/changeplan.js'), /words: '([^']+)'/g), 'Choose instead']
    },
    {
      what: 'afternoon event',
      game: 'day-planner',
      band: '8-12',
      sel: '.plan-block.fixed',
      texts: quoted(src('templates/lab/planner.js'), /name: '([^']+)'/g)
    },
    {
      what: 'afternoon task card',
      game: 'day-planner',
      band: '8-12',
      sel: '.plan-card > b',
      texts: quoted(src('templates/lab/planner.js'), /name: '([^']+)'/g)
    },
    {
      what: 'toy on the talking board',
      game: 'ask-want',
      band: '5-8',
      sel: '.ask .board .aac:not(.core) > b',
      // vocabulary names: translated by id (the keys of PLAY in ask.js)
      texts: keys(src('templates/ask.js'), 'PLAY').map(id => ({ id, en: vocab.label(id) }))
    },
    {
      what: 'calming thing',
      game: 'calm-choose',
      band: '5-8',
      sel: '.calm-card > b',
      texts: keys(src('templates/calm.js'), 'CALM_THINGS').map(id => ({ id, en: vocab.label(id) }))
    },
    {
      what: 'tell-my-day card',
      game: 'tell-my-day',
      band: '5-8',
      sel: '.md-card .md-words',
      cap: true, // the game writes each card with a capital letter
      texts: [...quoted(myday, /\['[^']*', '([^']+)'\]/g), ...quoted(myday, /name: '([^']+)'/g)]
    },
    {
      what: 'tell-my-day story slot',
      game: 'tell-my-day',
      band: '5-8',
      sel: '.md-slot .md-words',
      cap: true,
      texts: quoted(myday, /\['[^']*', '([^']+)'\]/g)
    },
    {
      what: 'thing to sort',
      game: 'sort-groups',
      band: '3-5',
      sel: '.thing-name',
      // vocabulary names: translated by id
      texts: members.map(id => ({ id, en: vocab.label(id) }))
    },
    {
      what: 'café guest',
      game: 'kind-cafe',
      band: '5-8',
      sel: '.cafe-bubble > span:last-child',
      texts: [
        ...quoted(cafe, /thanks: '([^']+)'/g),
        ...[...cafe.matchAll(/says: \[([^\]]+)\]/g)].flatMap(m => quoted(m[1], /'([^']+)'/g))
      ]
    },
    {
      what: 'café counter item',
      game: 'kind-cafe',
      band: '5-8',
      sel: '.cafe-item > span:last-child',
      texts: quoted(cafe, /name: '([^']+)'/g)
    },
    {
      what: 'toy in the light game',
      game: 'light-toys',
      band: '3-5',
      sel: '.lt-toy > span:last-child',
      texts: quoted(src('templates/more/lights.js'), /name: '([^']+)'/g)
    },
    {
      what: 'place in the light game',
      game: 'light-toys',
      band: '3-5',
      sel: '.lt-spot > small',
      texts: quoted(src('templates/more/lights.js'), /name: '([^']+)'/g)
    },
    {
      what: 'paint pot',
      game: 'window-mosaic',
      band: '3-5',
      sel: '.mos-pot > span:last-child',
      texts: [
        'red',
        'blue',
        'green',
        'yellow',
        'purple',
        'orange',
        'pink',
        'teal',
        'amber',
        'grey',
        'white',
        'brown',
        'black'
      ]
    },
    // The sentences of the puppet show and the market stall are not in the word lists: each language has
    // its own words and endings (src/data/grammar.js).
    {
      what: 'puppet word card',
      game: 'puppet-show',
      band: '8-12',
      sel: '.pup-card > span:last-of-type',
      grammar: g => [...Object.values(g.puppets.animals), ...Object.values(g.puppets.verbs)].flat()
    },
    {
      what: 'word in the puppets’ sentence',
      game: 'puppet-show',
      band: '8-12',
      before: ['.pup-card', '.pup-slot'], // a card in a place
      sel: '.pup-slot.has > span:last-child',
      grammar: g => [...Object.values(g.puppets.animals), ...Object.values(g.puppets.verbs)].flat()
    },
    {
      what: 'market stall word',
      game: 'market-stall',
      band: '5-8',
      sel: '.stall-tile > span:not(.tok)',
      grammar: g => Object.values(g.stall).flatMap(x => (Array.isArray(x) ? x : Object.values(x).flat()))
    },
    {
      what: 'story-map slot',
      game: 'story-retell',
      band: '3-5',
      sel: '.retell-slot',
      steps: 6,
      texts: quoted(src('templates/retell.js'), /\['\w+', '[^']+', '([^']+)'/g).map(n => ({
        en: n,
        prefix: '❗ '
      }))
    }
  ];
  return all.map(p => ({
    ...p,
    grammar: p.grammar && (lang => p.grammar({ stall: GRAMMAR.stall[lang], puppets: GRAMMAR.puppets[lang] }))
  }));
}

function state(lang, band, goal) {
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
      band
    },
    goals: [{ id: goal, on: true, targets: null, learned: [] }],
    trials: [],
    sessions: [],
    real: {}
  };
}

(async () => {
  const locales = Object.fromEntries(
    LANGS.filter(l => l !== 'en').map(l => [
      l,
      JSON.parse(fs.readFileSync(path.join(root, 'dist/locales', l + '.json'), 'utf8'))
    ])
  );
  const say = (lang, t) => {
    const en = typeof t === 'string' ? t : t.en;
    const pre = typeof t === 'string' ? '' : t.prefix || '';
    if (lang === 'en') return pre + en;
    const L = locales[lang];
    if (typeof t === 'object' && t.id) return pre + (L.words[t.id] || en);
    return pre + (typeof L.texts[en] === 'string' ? L.texts[en] : en);
  };
  const browser = await chromium.launch({
    ...(fs.existsSync('/opt/pw-browsers/chromium') ? { executablePath: '/opt/pw-browsers/chromium' } : {}),
    env: { ...process.env, FONTCONFIG_FILE: pinFont() }
  });
  const bad = [];
  const failures = [];
  const only = process.env.ONLY ? process.env.ONLY.split(',') : null; // game ids
  for (const pool of (await pools()).filter(p => !only || only.includes(p.game))) {
    for (const lang of LANGS) {
      for (const width of WIDTHS) {
        const context = await browser.newContext({
          viewport: { width, height: Math.round(width * 1.9) },
          reducedMotion: 'reduce'
        });
        await context.addInitScript(() => (window.__pace = 0.25));
        const page = await context.newPage();
        page.setDefaultTimeout(8000);
        await page.route('https://spot-match.test/**', r => {
          const n = new URL(r.request().url()).pathname.slice(1) || 'index.html';
          const file = path.join(root, 'dist', n);
          if (!fs.existsSync(file)) return r.fulfill({ status: 404, body: '' });
          return r.fulfill({
            contentType: types[path.extname(n)] || 'text/html',
            body: fs.readFileSync(file)
          });
        });
        await page.addInitScript(
          ([key, value]) => {
            if (sessionStorage.getItem('seeded')) return;
            sessionStorage.setItem('seeded', '1');
            localStorage.setItem(key, JSON.stringify(value));
          },
          [KEY, state(lang, pool.band, pool.game)]
        );
        try {
          await page.goto('https://spot-match.test/#/game/' + pool.game);
          await page.waitForSelector('.stage');
          for (const b of pool.before || []) await page.locator(b).first().click();
          for (let i = 0; i < 12 && !(await page.locator(pool.sel).count()); i++) {
            const glow = page.locator('.stage .help-glow');
            if (await glow.count())
              await glow
                .first()
                .click({ force: true, timeout: 2000 })
                .catch(() => {});
            else
              await page
                .locator('.stage button:not([disabled])')
                .first()
                .click({ timeout: 2000 })
                .catch(() => {});
            await page.waitForTimeout(700);
          }
          if (!(await page.locator(pool.sel).count())) throw Error(`no ${pool.sel}`);
          const texts = (pool.grammar ? pool.grammar(lang) : pool.texts.map(t => say(lang, t))).map(t =>
            pool.cap ? t[0].toUpperCase() + t.slice(1) : t
          );
          const found = await page.evaluate(
            ([sel, texts]) => {
              const SPARE = 2;
              // Words are measured where the page draws them (a range over the label's own text), in its
              // font, case and letter spacing.
              const range = document.createRange();
              const drawn = node => {
                range.selectNodeContents(node);
                return [...range.getClientRects()].reduce((n, r) => n + r.width, 0);
              };
              // The element's own text: its last text node (a slot or event also holds a picture).
              const textNode = el => {
                const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
                let last = null;
                for (let n = walk.nextNode(); n; n = walk.nextNode()) if (n.data.trim()) last = n;
                return last;
              };
              // How far a label (or a box it has pushed wider) sticks out of the box around it, walking out
              // to the stage; 0 when everything stays inside. Inside means inside the border: a word may
              // use a card's padding (the same rule as i18n-fit-browser.cjs).
              const overshoot = el => {
                let most = 0;
                for (let x = el; x && !x.classList.contains('stage'); x = x.parentElement) {
                  const p = x.parentElement;
                  if (!p) break;
                  const pc = getComputedStyle(p);
                  if (/auto|scroll/.test(pc.overflowX)) break;
                  if (/absolute|fixed/.test(getComputedStyle(x).position)) continue;
                  const r = x.getBoundingClientRect(),
                    q = p.getBoundingClientRect();
                  const left = q.left + parseFloat(pc.borderLeftWidth);
                  const right = q.right - parseFloat(pc.borderRightWidth);
                  // Both sides: a centred label sticks out on the left and on the right.
                  most = Math.max(most, Math.max(0, left - r.left) + Math.max(0, r.right - right));
                }
                return most;
              };
              const inner = (el, cs) =>
                el.getBoundingClientRect().width -
                parseFloat(cs.borderLeftWidth) -
                parseFloat(cs.borderRightWidth) -
                parseFloat(cs.paddingLeft) -
                parseFloat(cs.paddingRight);
              const out = [];
              for (const el of document.querySelectorAll(sel)) {
                const node = textNode(el);
                if (!node) continue;
                const was = node.data;
                const cs = getComputedStyle(el);
                // The label's room: give it a word far too long and see how wide it may be before it, or a
                // box it pushes, sticks out. A label that shrinks to its word is measured the same way.
                node.data = 'M'.repeat(80);
                const room = Math.min(inner(el, cs), inner(el, cs) - overshoot(el));
                const width = {};
                for (const w of new Set(
                  texts.flatMap(t => t.split(/[\s\u00a0\u00ad/–—-]+/).filter(Boolean))
                )) {
                  node.data = w;
                  width[w] = drawn(node);
                }
                node.data = was;
                for (const text of texts) {
                  let widest = 0,
                    longest = '';
                  for (const w of text.split(/[\s\u00a0\u00ad/–—-]+/).filter(Boolean))
                    if (width[w] > widest) ((widest = width[w]), (longest = w));
                  // A word must fit with a little to spare: a held or chosen box has a thicker border.
                  if (widest > room - SPARE)
                    out.push({ text, word: longest, px: Math.round(widest), box: Math.round(room) });
                }
              }
              return out;
            },
            [pool.sel, texts]
          );
          for (const f of found) bad.push({ what: pool.what, lang, width, ...f });
        } catch (e) {
          failures.push(`${pool.what} ${lang} ${width}: ${e.message.split('\n')[0]}`);
        }
        await context.close();
      }
    }
  }
  await browser.close();
  const seen = new Set();
  console.log(`Words that do not fit with 2px to spare (${bad.length}):`);
  for (const b of bad) {
    const k = [b.what, b.lang, b.width, b.word].join('|');
    if (seen.has(k)) continue;
    seen.add(k);
    console.log(`  [${b.lang} ${b.width}] ${b.what}: “${b.word}” ${b.px}px in ${b.box}px — “${b.text}”`);
  }
  if (failures.length) console.log('\nFailures:\n  ' + failures.join('\n  '));
  if (process.env.JSON) fs.writeFileSync(process.env.JSON, JSON.stringify({ bad, failures }, null, 1));
  if (bad.length || failures.length) process.exit(1);
  console.log('Every possible word fits.');
})();
