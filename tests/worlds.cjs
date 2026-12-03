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

  await page.clock.install();
  await page.clock.pauseAt(new Date());
  async function settle() {
    await page.clock.runFor(50);
  }
  const modes = new Set();
  assert.equal(
    await page.evaluate(() => worldModes.every((m, i) => i === 0 || m !== worldModes[i - 1])),
    true,
    'adjacent missions use different mechanics'
  );
  for (let i = 0; i < 24; i++) {
    await page.evaluate(i => skillLaunch('picture-adventures', i), i);
    await settle();
    const mode = await page.evaluate(() => worldState.mode);
    modes.add(mode);
    if (mode === 'sequence' || mode === 'puzzle') {
      // Wrong arrangements stay editable, with the actual dropped picture still in its space.
      await drag('[data-world-piece="1"]', '[data-world-slot="0"]');
      assert.equal(await page.evaluate(() => worldState.slots[0]), 1);
      assert.ok(await page.locator('[data-world-slot="0"]>svg').count());
      await drag('[data-world-slot="0"]', '[data-world-slot="1"]', { mouse: true });
      assert.equal(await page.evaluate(() => worldState.slots[1]), 1);
      for (const piece of [0, 2, 3]) {
        await drag(`[data-world-piece="${piece}"]`, `[data-world-slot="${piece}"]`, { mouse: piece === 2 });
        assert.equal(await page.evaluate(i => worldState.slots[i], piece), piece);
        assert.equal(await page.locator(`[data-world-slot="${piece}"]>svg`).count(), 1);
      }
    } else if (mode === 'pack') {
      const items = await page.evaluate(() => worldStories[worldState.index].objects.slice(0, 3));
      const wrong = await page
        .locator('[data-world-object]')
        .evaluateAll(
          (buttons, items) => buttons.map(b => b.dataset.worldObject).find(id => !items.includes(id)),
          items
        );
      await page.locator(`[data-world-object="${wrong}"]`).tap();
      assert.equal(await page.evaluate(() => worldState.packed.length), 0);
      for (const id of items) {
        await drag(`[data-world-object="${id}"]`, '#worldBag');
        assert.equal(await page.locator(`[data-packed-item="${id}"]>svg`).count(), 1);
      }
    } else if (mode === 'compare') {
      await page.locator('[data-world-compare="1"]').tap();
      await page.clock.runFor(1500);
      assert.equal(await page.evaluate(() => worldState.finished), false);
      await page.locator('[data-world-compare="2"]').tap();
    } else {
      await page.locator('[data-world-character="3"]').tap();
      assert.equal(await page.evaluate(() => worldState.character), 3);
      await page.locator('#worldChangeSetting').tap();
      assert.equal(await page.locator('#worldFinishStory').count(), 0, 'the story must be told first');
      const wrongFirst = await page.evaluate(() => (worldState.step % 2 ? 0 : 1));
      await page.locator(`[data-world-next="${wrongFirst}"]`).tap();
      assert.equal(await page.evaluate(() => worldState.step), 0, 'a scene from another story does not fit');
      for (let n = 0; n < 3; n++) {
        const right = await page.evaluate(() => (worldState.step % 2 ? 1 : 0));
        await page.locator(`[data-world-next="${right}"]`).tap();
      }
      assert.equal(await page.evaluate(() => worldState.step), 3);
      const download = page.waitForEvent('download');
      await page.locator('#worldFinishStory').tap();
      await page.locator('#worldDownload').tap();
      assert.match((await download).suggestedFilename(), /picture-story-.*svg/);
    }
    await settle();
    await page.clock.runFor(1200);
    assert.equal(await page.locator('.world-completion').count(), 1, `story ${i}/${mode}`);
    assert.equal(await page.locator('.world-finished-strip figure').count(), 4);
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      true,
      'completion fits phone'
    );
    assert.equal(await page.locator('#skillNextActivity').count(), i < 23 ? 1 : 0);
    await page.locator('#worldReturn').tap();
    assert.equal(await page.locator('#skillBegin').count(), 1);
  }
  assert.deepEqual([...modes].sort(), ['compare', 'director', 'pack', 'puzzle', 'sequence']);
  await page.goto('https://spot-match.test/#pictures');
  await settle();
  assert.equal(await page.locator('[data-world-book]').count(), 24);
  assert.equal(await page.locator('#worldPickCharacter option').count(), 12);
  await page.locator('#worldPickStory').selectOption('23');
  await page.locator('#worldPickCharacter').selectOption('7');
  await page.locator('#worldGalleryScene').tap();
  assert.equal(await page.locator('.world-gallery-feature figure').count(), 4);
  for (const width of [360, 390, 768]) {
    await page.setViewportSize({ width, height: 844 });
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      true,
      `gallery width ${width}`
    );
  }
  await page.screenshot({
    path: path.join(root, 'test-results', 'picture-library-mobile.png'),
    fullPage: true
  });
  await page.setViewportSize({ width: 390, height: 844 });
  // Touch tap, keyboard placement, cancelled drag, clearing and leaving mid-feedback.
  await page.evaluate(() => skillLaunch('picture-adventures', 1));
  await settle();
  await drag('[data-world-piece="0"]', '[data-world-slot="0"]', { cancel: true });
  assert.equal(await page.evaluate(() => worldState.slots[0]), null);
  await page.locator('[data-world-piece="0"]').focus();
  await page.keyboard.press('Enter');
  await page.locator('[data-world-slot="0"]').focus();
  await page.keyboard.press('Enter');
  assert.equal(await page.evaluate(() => worldState.slots[0]), 0);
  await page.locator('#worldReset').tap();
  assert.deepEqual(await page.evaluate(() => worldState.slots), [null, null, null, null]);
  for (const p of [0, 1, 2, 3]) {
    await page.locator(`[data-world-piece="${p}"]`).tap();
    await page.locator(`[data-world-slot="${p}"]`).tap();
  }
  // The main navigation replaced the legacy header buttons.
  await page.locator('#brand').tap();
  await page.clock.runFor(2000);
  assert.equal(await page.locator('[data-support]').count(), 8);
  assert.deepEqual(errors, []);
  console.log(
    JSON.stringify({
      stories: 24,
      mechanics: [...modes],
      inputs: ['real touch drag', 'mouse drag', 'tap', 'keyboard'],
      retainedPictures: 'checked after every placement',
      wrongChoices: 'retry without check buttons',
      completion: 'all24 stories',
      gallery: '24 stories,12 characters,8 variants',
      pageErrors: errors
    })
  );
  await browser.close();
})().catch(e => {
  console.error(e);
  process.exit(1);
});
