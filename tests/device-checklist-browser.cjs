// Automated parts of docs/device-testing.md, run in emulated Chromium. They check what a script can
// check (layout at phone and tablet sizes, text sizes, first-tap selection, the home-screen icons,
// pinch zoom, one-switch scanning, picture cards in dark and high-contrast themes). They do not
// replace the checklist on real devices: touch feel, Safari, real text scaling and screen readers
// still need a person.
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const dist = path.join(root, 'dist');
const types = {
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.json': 'application/json',
  '.webmanifest': 'application/manifest+json'
};

// The six games the checklist names: Find my twin, Hear It Find It, Here Around Me, Labels for a
// mixed-up shop, Duck's Canal Rescue and The Anywhere Adventure Bus.
const GAMES = [
  ['matching', 0, 'Find my twin'],
  ['communicate', 1, 'Hear It, Find It'],
  ['comfort', 1, 'Here Around Me'],
  ['reading-path-blend', 7, 'Labels for a mixed-up shop'],
  ['controls', 0, 'Duck’s Canal Rescue'],
  ['everyday-words-v2', 1, 'The Anywhere Adventure Bus']
];
const CHOICES =
  '[data-choice],[data-learning-choice],[data-sen-choice],[data-focus-choice],[data-calm-open],[data-calm-spot],' +
  '.reading-tile,.pr-tool,[data-pp-trip],[data-pp-canal],[data-pp-trip-object],[data-pp-tool],[data-pp-part]';

(async () => {
  // 1. Add to Home Screen: a manifest with a name, a start page, full-screen display and PNG icons
  // (Safari does not use SVG icons), and an apple-touch-icon on both pages. Pinch zoom stays allowed.
  {
    const manifest = JSON.parse(fs.readFileSync(path.join(dist, 'manifest.webmanifest'), 'utf8'));
    assert.ok(
      manifest.name && manifest.short_name && manifest.short_name.length <= 15,
      'the home-screen name'
    );
    assert.equal(manifest.display, 'standalone', 'it opens full screen');
    assert.ok(manifest.start_url, 'a start page');
    const png = name => {
      const b = fs.readFileSync(path.join(dist, name));
      assert.equal(b.subarray(1, 4).toString(), 'PNG', `${name} is a PNG`);
      return [b.readUInt32BE(16), b.readUInt32BE(20)];
    };
    for (const size of [192, 512]) {
      const icon = manifest.icons.find(i => i.sizes === `${size}x${size}` && i.type === 'image/png');
      assert.ok(icon, `a ${size}px PNG icon in the manifest`);
      assert.deepEqual(png(icon.src), [size, size], `${icon.src} is ${size}×${size}`);
    }
    assert.deepEqual(png('apple-touch-icon.png'), [180, 180]);
    for (const page of ['classic.html', 'index.html']) {
      const html = fs.readFileSync(path.join(dist, page), 'utf8');
      assert.match(
        html,
        /rel="apple-touch-icon" href="apple-touch-icon.png"/,
        `${page} links the touch icon`
      );
      assert.match(html, /rel="manifest"/, `${page} links the manifest`);
      const viewport = html.match(/<meta name="viewport" content="([^"]+)"/)[1];
      assert.doesNotMatch(viewport, /user-scalable\s*=\s*(no|0)/, `${page}: pinch zoom is allowed`);
      const max = viewport.match(/maximum-scale\s*=\s*([\d.]+)/);
      assert.ok(!max || +max[1] >= 2, `${page}: pinch zoom is not limited`);
    }
    const sw = fs.readFileSync(path.join(dist, 'sw.js'), 'utf8');
    for (const name of ['icon-192.png', 'icon-512.png', 'apple-touch-icon.png'])
      assert.ok(sw.includes(`"${name}"`), `the offline list keeps ${name}`);
  }

  const browser = await chromium.launch({
    ...(process.env.CHROMIUM_PATH
      ? { executablePath: process.env.CHROMIUM_PATH }
      : fs.existsSync('/usr/bin/chromium')
        ? { executablePath: '/usr/bin/chromium' }
        : {}),
    headless: true
  });
  async function open(options = {}, prefs = null) {
    const context = await browser.newContext({ reducedMotion: 'reduce', ...options });
    const page = await context.newPage();
    page.setDefaultTimeout(8000);
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.route('https://spot-match.test/**', r => {
      const n = new URL(r.request().url()).pathname.slice(1) || 'classic.html';
      const file = path.join(dist, n);
      if (!fs.existsSync(file)) return r.fulfill({ status: 404, body: '' });
      return r.fulfill({ contentType: types[path.extname(n)] || 'text/html', body: fs.readFileSync(file) });
    });
    await page.addInitScript(p => {
      if (sessionStorage.getItem('seeded')) return;
      sessionStorage.setItem('seeded', '1');
      localStorage.setItem('spotmatch-course-flow', 'manual');
      if (p) localStorage.setItem('spotmatch-preferences-v1', JSON.stringify(p));
    }, prefs);
    await page.goto('https://spot-match.test/');
    return { context, page, errors };
  }
  const launch = (page, c, i) => page.evaluate(([c, i]) => skillLaunch(c, i), [c, i]);

  // The checklist's games are the ones named there.
  {
    const { context, page } = await open();
    for (const [course, index, title] of GAMES)
      assert.equal(
        await page.evaluate(([c, i]) => skillTitle(skillCourseGet(c).course.activities[i]), [course, index]),
        title
      );
    await context.close();
  }

  // 2 and 3. Every named game, on a small phone, a phone in portrait and landscape and a tablet, at the
  // three text sizes: the pictures to choose from fit on one screen, nothing scrolls sideways, and no
  // button's words run out of it. The text sizes really change the text.
  const sizes = [
    [320, 568],
    [375, 667],
    [667, 375],
    [844, 390],
    [768, 1024],
    [1024, 768]
  ];
  const base = {};
  for (const text of ['normal', 'large', 'larger'])
    for (const [w, h] of sizes) {
      const { context, page, errors } = await open(
        { viewport: { width: w, height: h }, hasTouch: true, isMobile: w < 900 },
        { textSize: text }
      );
      // The classic library enlarges the whole page (text and pictures) with zoom.
      const scale = await page.evaluate(() => {
        const probe = document.createElement('span');
        probe.textContent = 'Mm';
        document.querySelector('main').append(probe);
        const size = probe.getBoundingClientRect().height;
        probe.remove();
        return size;
      });
      if (text === 'normal') base[w] = scale;
      else assert.ok(scale > base[w] * 1.1, `text size ${text} makes the text larger at ${w}×${h}`);
      for (const [course, index, title] of GAMES) {
        await launch(page, course, index);
        await page.waitForTimeout(300);
        const r = await page.evaluate(sel => {
          const choices = [...document.querySelectorAll(sel)].filter(e => e.offsetParent);
          const rects = choices.map(e => e.getBoundingClientRect());
          const buttons = [...document.querySelectorAll('main button, main [role="button"]')].filter(
            e => e.offsetParent && !e.closest('header')
          );
          const cut = [];
          for (const b of buttons) {
            const box = b.getBoundingClientRect();
            const walk = document.createTreeWalker(b, NodeFilter.SHOW_TEXT);
            for (let n = walk.nextNode(); n; n = walk.nextNode()) {
              if (!n.textContent.trim()) continue;
              const cs = getComputedStyle(n.parentElement);
              if (cs.position === 'absolute' || cs.visibility === 'hidden') continue;
              const range = document.createRange();
              range.selectNodeContents(n);
              const q = range.getBoundingClientRect();
              if (q.width && (q.left < box.left - 1 || q.right > box.right + 1)) {
                cut.push(b.textContent.trim().slice(0, 30));
                break;
              }
            }
          }
          return {
            n: choices.length,
            span: rects.length
              ? Math.max(...rects.map(q => q.bottom)) - Math.min(...rects.map(q => q.top))
              : 0,
            sideways: document.documentElement.scrollWidth - innerWidth,
            outside: buttons.filter(b => {
              const q = b.getBoundingClientRect();
              return q.right > innerWidth + 1 || q.left < -1;
            }).length,
            cut
          };
        }, CHOICES);
        const tag = `${title} at ${w}×${h}, text ${text}`;
        assert.ok(r.n > 0, `${tag}: the choices are shown`);
        assert.ok(r.span <= h, `${tag}: all the choices fit on one screen (${Math.round(r.span)}px)`);
        assert.ok(r.sideways <= 1, `${tag}: nothing scrolls sideways (${r.sideways}px)`);
        assert.equal(r.outside, 0, `${tag}: no button is off the side of the screen`);
        assert.deepEqual(r.cut, [], `${tag}: no button's words are cut off`);
      }
      assert.deepEqual(errors, []);
      await context.close();
    }

  // 2. Tapping a picture selects it on the first tap, once.
  {
    const { context, page, errors } = await open({
      viewport: { width: 375, height: 667 },
      hasTouch: true,
      isMobile: true
    });
    await page.evaluate(() => QuickPlay.pause());
    await launch(page, 'communicate', 1);
    await page.tap('[data-sen-choice="1"]');
    assert.equal(await page.evaluate(() => senState.selection), 1, 'the first tap selects the picture');
    assert.equal(
      await page.locator('[data-sen-choice][aria-pressed="true"]').count(),
      1,
      'exactly one picture is selected'
    );
    assert.deepEqual(errors, []);
    await context.close();
  }

  // 3. High contrast and Dark: picture cards stay light, so the pictures keep their colours.
  for (const prefs of [{ theme: 'dark' }, { contrast: 'high' }, { theme: 'dark', contrast: 'high' }]) {
    const { context, page, errors } = await open({ viewport: { width: 1024, height: 768 } }, prefs);
    await page.evaluate(() => QuickPlay.pause());
    await launch(page, 'communicate', 1);
    const light = await page.evaluate(() => {
      const lum = c => {
        const [r, g, b] = c.match(/[\d.]+/g).map(Number);
        return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
      };
      // The first ancestor (or the card itself) with a painted background.
      return [...document.querySelectorAll('[data-sen-choice]')].map(el => {
        for (let e = el; e; e = e.parentElement) {
          const bg = getComputedStyle(e).backgroundColor;
          if (!/rgba\(.*, 0\)$/.test(bg) && bg !== 'transparent') return lum(bg);
        }
        return 1;
      });
    });
    assert.ok(light.length > 0);
    for (const l of light)
      assert.ok(l > 0.7, `${JSON.stringify(prefs)}: the picture card stays light (${l})`);
    assert.deepEqual(errors, []);
    await context.close();
  }

  // 4. One switch (automatic scanning): the highlight moves on by itself, and the switch selects.
  {
    const { context, page, errors } = await open(
      { viewport: { width: 1024, height: 768 } },
      { access: 'scan1', scanSpeed: 1000 }
    );
    await page.evaluate(() => QuickPlay.pause());
    await launch(page, 'communicate', 1);
    const focused = () =>
      page.evaluate(() => {
        const el = document.querySelector('.ds-scan-focus');
        return el
          ? [...document.querySelectorAll('.ds-scan-focus, button, [data-sen-choice]')].indexOf(el)
          : -1;
      });
    await page.waitForFunction(() => !!document.querySelector('.ds-scan-focus'), null, { timeout: 6000 });
    const first = await focused();
    await page.waitForFunction(
      f => {
        const el = document.querySelector('.ds-scan-focus');
        return (
          el && [...document.querySelectorAll('.ds-scan-focus, button, [data-sen-choice]')].indexOf(el) !== f
        );
      },
      first,
      { timeout: 6000 }
    );
    let guard = 0;
    while (
      !(await page.evaluate(() => !!document.querySelector('.ds-scan-focus[data-sen-choice]'))) &&
      guard++ < 40
    )
      await page.waitForTimeout(250);
    assert.ok(guard < 40, 'the automatic highlight reaches a picture');
    await page.keyboard.press(' ');
    assert.notEqual(
      await page.evaluate(() => senState.selection),
      null,
      'the switch selects the highlighted picture'
    );
    assert.deepEqual(errors, []);
    await context.close();
  }

  await browser.close();
  console.log(
    'Device checklist checks passed: home-screen icons, pinch zoom, six games at six sizes and three text sizes, first-tap selection, light picture cards in dark and high contrast, one-switch scanning.'
  );
})().catch(e => {
  console.error(e);
  process.exit(1);
});
