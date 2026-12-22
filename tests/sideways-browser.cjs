// A phone held sideways (some children's devices sit in a stand and cannot be turned). Every game, played for
// several steps at two phone sizes: the game keeps most of the height, nothing is cut off at the side, the
// child's buttons are all on screen, and scrolling stays short. Then the start page and the break card.
// A simulated screen, not a real phone: see docs/device-testing.md. Measured in DejaVu Sans, wider than the
// phones' own fonts (see i18n-font.cjs), with the same rounds on every run.
//   LANGS=de,sl   other languages   GAMES=pairs,letters   only these games   SEED=11   other rounds
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pinFont } = require('./i18n-font.cjs');
const root = path.join(__dirname, '..');
const langs = (process.env.LANGS || 'en').split(',');
const only = process.env.GAMES?.split(',');
const SIZES = [
  [667, 375],
  [844, 390]
];
const STEPS = 9;
const types = {
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
  '.html': 'text/html'
};

(async () => {
  const { GOALS, englishOnly } = await import(path.join(root, 'src/data/goals.js'));
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || undefined,
    env: { ...process.env, FONTCONFIG_FILE: pinFont() }
  });
  const open = async ([width, height], lang, id, band, hash) => {
    const context = await browser.newContext({
      viewport: { width, height },
      reducedMotion: 'reduce',
      hasTouch: true
    });
    const page = await context.newPage();
    await page.route('https://spot-match.test/**', route => {
      const name = decodeURIComponent(new URL(route.request().url()).pathname.slice(1)) || 'index.html';
      const file = path.join(root, 'dist', name);
      return fs.existsSync(file)
        ? route.fulfill({
            contentType: types[path.extname(file)] || 'application/octet-stream',
            body: fs.readFileSync(file)
          })
        : route.fulfill({ status: 404, body: '' });
    });
    await page.addInitScript(
      ([lang, band, id, SEED]) => {
        window.__pace = 0.1;
        // The same rounds on every run: a game seeds its random choices from the clock when it starts, so
        // the clock reads one fixed time for a page's first five seconds and then runs on from there.
        const real = Date.now.bind(Date);
        const start = real();
        Date.now = () => 1767225600000 + 60000 * SEED + Math.max(0, real() - start - 5000);
        localStorage.setItem(
          'spotmatch-next-v1',
          JSON.stringify({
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
            goals: [{ id, on: true, targets: null, learned: [] }],
            trials: [],
            sessions: [],
            real: {}
          })
        );
      },
      [lang, band, id, +(process.env.SEED || 0)]
    );
    await page.goto('https://spot-match.test/' + hash);
    return { context, page };
  };

  const problems = [];
  const queue = langs.flatMap(lang =>
    SIZES.flatMap(size =>
      GOALS.filter(
        g => g.template && (!only || only.includes(g.id)) && (lang === 'en' || !englishOnly(g))
      ).map(g => ({ g, lang, size }))
    )
  );
  const total = queue.length;
  assert(total > 0, 'no games to check');

  const measure = () => {
    const stage = document.querySelector('.play.task > .stage');
    if (!stage) return null;
    // Scrolling never reaches what sticks out on the left, so look for words and controls there.
    const edge = stage.getBoundingClientRect().left;
    const left = [...stage.querySelectorAll('*')].filter(
      e =>
        (e.tagName === 'BUTTON' || [...e.childNodes].some(n => n.nodeType === 3 && n.data.trim())) &&
        !e.closest('.visually-hidden, svg') &&
        e.getBoundingClientRect().width > 1 &&
        e.getBoundingClientRect().left < edge - 2
    );
    const tools = [...document.querySelectorAll('.play-tools button')].filter(b => b.offsetParent);
    return {
      height: stage.clientHeight / innerHeight,
      down: (stage.scrollHeight - stage.clientHeight) / stage.clientHeight,
      left: left.map(e => e.textContent.trim().slice(0, 20)),
      side: stage.scrollWidth - stage.clientWidth,
      page: document.documentElement.scrollWidth - innerWidth,
      hidden: tools
        .filter(b => {
          const r = b.getBoundingClientRect();
          return r.top < -1 || r.bottom > innerHeight + 1 || r.right > innerWidth + 1;
        })
        .map(b => b.textContent.trim()),
      small: tools.filter(b => b.getBoundingClientRect().height < 43).length
    };
  };

  const check = async ({ g, lang, size }) => {
    const tag = `${g.id} ${lang} ${size.join('x')}`;
    const { context, page } = await open(size, lang, g.id, g.band || '5-8', '#/game/' + g.id);
    try {
      await page.waitForSelector('.play.task > .stage');
      const found = new Set();
      let measured = 0;
      for (let k = 0; k < STEPS; k++) {
        await page.waitForTimeout(150);
        const m = await page.evaluate(measure);
        if (m) {
          measured++;
          if (m.height < 0.7) found.add(`game gets only ${Math.round(m.height * 100)}% of the height`);
          if (m.down > 0.5) found.add(`scrolls down ${Math.round(m.down * 100)}% of its height`);
          if (m.side > 2) found.add(`cut off ${m.side}px at the side`);
          if (m.left.length) found.add('cut off on the left: ' + m.left.slice(0, 2).join(', '));
          if (m.page > 1) found.add('page scrolls sideways');
          if (m.hidden.length) found.add('button off the screen: ' + m.hidden.join(', '));
          if (m.small) found.add('button under 44px high');
        }
        const glow = page.locator('.stage .help-glow');
        const help = page.locator('[data-act="help"]:not([disabled])');
        const next = (await glow.count()) ? glow : (await help.count()) ? help : null;
        if (next)
          await next
            .first()
            .click({ force: true, timeout: 800 })
            .catch(() => {});
      }
      if (!measured) found.add('never showed a game');
      for (const f of found) problems.push(`${tag}: ${f}`);
    } catch (e) {
      problems.push(`${tag}: ${e.message.split('\n')[0]}`);
    }
    await context.close();
  };
  await Promise.all(
    [1, 2, 3, 4].map(async () => {
      while (queue.length) await check(queue.shift());
    })
  );

  for (const lang of langs)
    for (const size of SIZES) {
      const tag = `${lang} ${size.join('x')}`;
      const fits = (page, selector) =>
        page.evaluate(s => {
          const all = [...document.querySelectorAll(s)];
          return (
            all.length > 0 &&
            all.every(e => {
              const r = e.getBoundingClientRect();
              return r.top >= -1 && r.left >= -1 && r.bottom <= innerHeight + 1 && r.right <= innerWidth + 1;
            })
          );
        }, selector);
      const start = await open(size, lang, 'pairs', '5-8', '#/');
      await start.page.waitForSelector('.ring-kid');
      if (!(await fits(start.page, '.ring-kid, .play-btn, .entrance-top button')))
        problems.push(`start page ${tag}: a friend or button is off the screen`);
      const play = await start.page.locator('.play-btn').boundingBox();
      if (play.height < 80) problems.push(`start page ${tag}: Play is only ${play.height}px`);
      await start.context.close();
      const rest = await open(size, lang, 'pairs', '5-8', '#/game/pairs');
      await rest.page.locator('[data-act="pause"]').click();
      await rest.page.waitForSelector('.break-card');
      if (!(await fits(rest.page, '.break-card button')))
        problems.push(`break card ${tag}: a button is off the screen`);
      await rest.context.close();
    }

  await browser.close();
  assert.deepEqual(problems, [], problems.join('\n'));
  console.log(`Sideways phone: ${total} game views fit, plus the start page and break card (${langs}).`);
})().catch(e => {
  console.error(e);
  process.exit(1);
});
