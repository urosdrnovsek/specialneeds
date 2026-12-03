const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
(async () => {
  const browser = await chromium.launch({
    ...(process.env.CHROMIUM_PATH
      ? { executablePath: process.env.CHROMIUM_PATH }
      : fs.existsSync('/usr/bin/chromium')
        ? { executablePath: '/usr/bin/chromium' }
        : {}),
    headless: true
  });
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    reducedMotion: 'reduce'
  });
  const page = await context.newPage();
  page.setDefaultTimeout(12000);
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(() => localStorage.setItem('spotmatch-course-flow', 'manual'));
  await page.route('https://spot-match.test/**', r => {
    const n = new URL(r.request().url()).pathname.slice(1) || 'classic.html';
    return r.fulfill({
      contentType: n.endsWith('.js')
        ? 'application/javascript'
        : n.endsWith('.css')
          ? 'text/css'
          : n.endsWith('.svg')
            ? 'image/svg+xml'
            : n.endsWith('.json')
              ? 'application/json'
              : 'text/html',
      body: fs.readFileSync(path.join(root, 'dist', n))
    });
  });
  await page.goto('https://spot-match.test/');
  const cdp = await context.newCDPSession(page);
  async function launch(course, index) {
    await page.evaluate(([c, i]) => skillLaunch(c, i), [course, index]);
    await page.waitForTimeout(30);
  }
  async function drag(source, target, { mouse = false, cancel = false, point } = {}) {
    const src = page.locator(source),
      dst = page.locator(target);
    await src.waitFor();
    await dst.waitFor({ state: 'attached' });
    await page.evaluate(
      ([a, b]) => {
        const s = document.querySelector(a).getBoundingClientRect(),
          t = document.querySelector(b).getBoundingClientRect(),
          top = Math.min(s.top, t.top) + scrollY,
          bottom = Math.max(s.bottom, t.bottom) + scrollY;
        window.scrollTo(0, Math.max(0, Math.min(top - 65, bottom - innerHeight + 35)));
      },
      [source, target]
    );
    await page.waitForTimeout(35);
    const a = await src.boundingBox(),
      b = await dst.boundingBox(),
      start = { x: a.x + a.width / 2, y: a.y + a.height / 2 },
      end = point
        ? { x: b.x + b.width * point.x, y: b.y + b.height * point.y }
        : { x: b.x + b.width / 2, y: b.y + b.height / 2 };
    if (mouse) {
      await page.mouse.move(start.x, start.y);
      await page.mouse.down();
      await page.mouse.move(end.x, end.y, { steps: 12 });
      if (cancel) await page.keyboard.press('Escape');
      await page.mouse.up();
    } else {
      await cdp.send('Input.dispatchTouchEvent', {
        type: 'touchStart',
        touchPoints: [{ x: start.x, y: start.y, id: 1 }]
      });
      for (let i = 1; i <= 12; i++)
        await cdp.send('Input.dispatchTouchEvent', {
          type: 'touchMove',
          touchPoints: [
            { x: start.x + ((end.x - start.x) * i) / 12, y: start.y + ((end.y - start.y) * i) / 12, id: 1 }
          ]
        });
      await cdp.send('Input.dispatchTouchEvent', {
        type: cancel ? 'touchCancel' : 'touchEnd',
        touchPoints: []
      });
    }
    await page.waitForTimeout(50);
    assert.equal(await page.locator('.tp-ghost').count(), 0);
    assert.equal(await page.locator('.tp-lifted').count(), 0);
  }

  async function help() {
    await page.evaluate(() => {
      focusIntro(17);
      document.querySelector('#focusOne').click();
    });
    await page.locator('[data-focus-choice="0"]').waitFor();
  }
  await help();
  assert.match(await page.locator('.play-invitation').innerText(), /What kind of help/);
  // A one-tap choice: the labelled picture itself shows the choice (no separate "Your choice" box).
  assert.equal(await page.locator('.focus-choice-home, .tp-answer-pad').count(), 0);
  const labels = [/Show another example/, /Fewer things/, /Play with a grown-up/];
  for (const i of [0, 1, 2]) {
    if (i === 1) await page.locator(`[data-focus-choice="${i}"]`).click();
    else await page.locator(`[data-focus-choice="${i}"]`).tap();
    assert.deepEqual(await page.evaluate(() => focusState.selected), [String(i)]);
    const pressed = page.locator('[data-focus-choice][aria-pressed="true"]');
    assert.equal(await pressed.count(), 1);
    assert.match(await pressed.innerText(), labels[i]);
  }
  await drag('[data-focus-choice="0"]', '.play-invitation');
  assert.deepEqual(await page.evaluate(() => focusState.selected), ['2']);
  await page.locator('#focusClear').tap();
  assert.equal(await page.locator('[data-focus-choice][aria-pressed="true"]').count(), 0);
  for (const i of [0, 1, 2]) {
    await help();
    await page.locator(`[data-focus-choice="${i}"]`).tap();
    await page.locator('#focusCheck').tap();
    assert.equal(await page.evaluate(() => worldState.help), i);
    assert.equal(await page.evaluate(() => worldState.mode), 'puzzle');
    if (i === 0) assert.equal(await page.locator('.world-example>svg').count(), 1);
    if (i === 1) assert.equal(await page.locator('.world-puzzle-slot>svg').count(), 2);
    if (i === 2) assert.equal(await page.locator('.world-together-banner').count(), 1);
    const missing = await page.evaluate(() => worldState.slots.flatMap((v, i) => (v === null ? [i] : [])));
    for (const piece of missing) {
      await drag(`[data-world-piece="${piece}"]`, `[data-world-slot="${piece}"]`);
      assert.equal(await page.locator(`[data-world-slot="${piece}"]>svg`).count(), 1);
    }
    assert.equal(await page.evaluate(() => worldState.finished), true);
    await page.locator('.world-completion').waitFor();
    assert.equal(await page.locator('.world-finished-strip figure').count(), 4);
  }
  await help();
  await page.locator('[data-focus-choice="1"]').focus();
  await page.keyboard.press('Enter');
  assert.match(await page.locator('[data-focus-choice][aria-pressed="true"]').innerText(), /Fewer things/);
  await page.screenshot({ path: path.join(root, 'test-results', 'helping-hand-mobile.png'), fullPage: true });
  assert.deepEqual(errors, []);
  console.log(
    JSON.stringify({
      exactActivity: 'A Helping Hand',
      touch: 'tap shows pressed labelled picture',
      mouse: 'click shows pressed labelled picture',
      keyboard: 'same choice',
      cancellation: 'previous choice retained',
      supports: 'model, fewer pieces, shared play all applied to real puzzle',
      completion: 'all pieces visible; four-picture story',
      pageErrors: errors
    })
  );
  await browser.close();
})().catch(e => {
  console.error(e);
  process.exit(1);
});
