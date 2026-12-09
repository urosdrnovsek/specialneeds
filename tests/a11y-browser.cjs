// Automated accessibility check (axe-core, WCAG 2.1 A/AA rules) on the main pages and on games from
// each engine family, every pilot-course activity, in the light and dark themes. Fails on any serious or
// critical violation, and on text over pictures or part-transparent fills that measures below WCAG AA.
// Also checks that keyboard navigation moves focus to the new page's heading, names it in the
// document title and announces it. This is automated coverage only: it does not replace testing with VoiceOver/TalkBack/NVDA.
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const types = {
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.json': 'application/json'
};
const axe = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const pages = [
  ['home', ''],
  ['courses', '#courses'],
  ['course', '#course/planning'],
  ['reading path', '#course/reading-path-letters'],
  ['support area', '#support/dyslexia'],
  ['settings', '#settings'],
  ['setup', '#setup'],
  ['spellings', '#spellings'],
  ['more', '#more'],
  ['practice', '#practice'],
  ['picture check', '#picture-check'],
  ['matching game', '#activity/matching/0'],
  ['picture choice', '#activity/communicate/1'],
  ['reading game', '#activity/short-words-v2/3'],
  ['I-spy game', '#activity/comfort/1'],
  ['adventure bus', '#activity/controls/1'],
  ['story choice', '#activity/story-meaning/2'],
  ['research', '#research'],
  ['device backup', '#device'],
  ['expert review', '#review'],
  // Every activity of the three pilot courses (games, missions and the away-from-screen cards).
  ...['everyday-words-v2', 'short-words-v2', 'messages-actions-v2'].flatMap(c =>
    Array.from({ length: 16 }, (_, i) => [`${c} ${i + 1}`, `#activity/${c}/${i}`])
  )
];
(async () => {
  const browser = await chromium.launch({
    ...(process.env.CHROMIUM_PATH
      ? { executablePath: process.env.CHROMIUM_PATH }
      : fs.existsSync('/usr/bin/chromium')
        ? { executablePath: '/usr/bin/chromium' }
        : {}),
    headless: true
  });
  const failures = [];
  let checked = 0;
  for (const theme of ['light', 'dark']) {
    const context = await browser.newContext({
      viewport: { width: 1200, height: 850 },
      reducedMotion: 'reduce'
    });
    const page = await context.newPage();
    await page.route('https://spot-match.test/**', r => {
      const n = new URL(r.request().url()).pathname.slice(1) || 'classic.html';
      return r.fulfill({
        contentType: types[path.extname(n)] || 'text/html',
        body: fs.readFileSync(path.join(root, 'dist', n))
      });
    });
    await page.addInitScript(t => {
      localStorage.setItem('spotmatch-course-flow', 'manual');
      localStorage.setItem('spotmatch-preferences-v1', JSON.stringify({ theme: t }));
    }, theme);
    for (const [name, hash] of pages) {
      await page.goto('https://spot-match.test/' + hash);
      await page.reload();
      await page.waitForTimeout(400);
      await page.addScriptTag({ content: axe });
      const violations = await page.evaluate(() =>
        axe
          .run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] } })
          .then(r => {
            const out = r.violations
              .filter(v => ['serious', 'critical'].includes(v.impact))
              .map(v => v.id + ' (' + v.nodes.length + '): ' + v.nodes[0].target.join(' '));
            // axe cannot measure text over a picture, a gradient or a part-transparent fill, and leaves it
            // "incomplete" (not a failure). Measure those against the nearest mostly opaque background.
            const rgb = c => (c.match(/[\d.]+/g) || []).map(Number);
            const lum = ([r, g, b]) =>
              [r, g, b]
                .map(v => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
                .reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
            for (const v of r.incomplete.filter(v => v.id === 'color-contrast'))
              for (const n of v.nodes) {
                if (n.any[0]?.data?.messageKey === 'nonBmp') continue; // emoji are pictures
                const el = document.querySelector(n.target[0]);
                if (!el || el.closest('svg') || !el.textContent.trim()) continue; // drawn illustrations
                const cs = getComputedStyle(el);
                let bg = null;
                for (let e = el; e && !bg; e = e.parentElement) {
                  const c = rgb(getComputedStyle(e).backgroundColor);
                  if (c.length >= 3 && (c[3] ?? 1) >= 0.85) bg = c;
                }
                if (!bg) continue;
                const [a, b] = [lum(rgb(cs.color)), lum(bg)].sort((x, y) => x - y),
                  ratio = (b + 0.05) / (a + 0.05),
                  size = parseFloat(cs.fontSize),
                  large = size >= 24 || (size >= 18.66 && +cs.fontWeight >= 700);
                if (ratio < (large ? 3 : 4.5))
                  out.push(
                    `measured contrast ${ratio.toFixed(2)}: ${n.target.join(' ')} “${el.textContent.trim().slice(0, 30)}”`
                  );
              }
            return out;
          })
      );
      checked++;
      for (const v of violations) failures.push(theme + ' / ' + name + ': ' + v);
    }
    await context.close();
  }
  // Keyboard navigation: after a route change, focus lands on the new page's heading (not <body>),
  // the document title names the page, and a polite live region announces it.
  const context = await browser.newContext({
    viewport: { width: 1200, height: 850 },
    reducedMotion: 'reduce'
  });
  const page = await context.newPage();
  await page.route('https://spot-match.test/**', r => {
    const n = new URL(r.request().url()).pathname.slice(1) || 'classic.html';
    return r.fulfill({
      contentType: types[path.extname(n)] || 'text/html',
      body: fs.readFileSync(path.join(root, 'dist', n))
    });
  });
  await page.addInitScript(() => localStorage.setItem('spotmatch-course-flow', 'manual'));
  await page.goto('https://spot-match.test/');
  await page.waitForTimeout(400);
  const state = () =>
    page.evaluate(() => ({
      focus: document.activeElement.tagName,
      inApp: document.getElementById('app').contains(document.activeElement),
      text: document.activeElement.innerText?.trim(),
      title: document.title,
      live: document.getElementById('routeAnnouncer')?.textContent
    }));
  const routes = [];
  await page.focus('#studioNav a[href="#courses"]');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(300);
  routes.push(['courses', await state()]);
  await page.focus('#app a[href^="#course/"]');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(300);
  routes.push(['course', await state()]);
  await page.goBack();
  await page.waitForTimeout(300);
  routes.push(['back', await state()]);
  for (const [name, s] of routes) {
    assert.equal(s.focus, 'H1', name + ': focus moves to the page heading, got ' + s.focus);
    assert.ok(s.inApp, name + ': focus is inside the page');
    assert.equal(s.title, s.text + ' · Spot & Match', name + ': document title names the page');
    assert.equal(s.live, s.text, name + ': the new page is announced');
  }
  await context.close();
  await browser.close();
  assert.deepEqual(failures, [], 'serious or critical accessibility violations');
  console.log(
    JSON.stringify({
      pagesChecked: checked,
      themes: ['light', 'dark'],
      seriousOrCritical: 0,
      keyboardRouteFocus: 'heading, title and announcement checked',
      engine: 'axe-core'
    })
  );
})().catch(e => {
  console.error(e.message);
  process.exit(1);
});
