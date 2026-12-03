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
  await page.goto('https://spot-match.test/?flow=manual');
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
  await launch('purpose', 0);
  await page.locator('#mealFriend').waitFor();
  for (const [i, id] of ['cup', 'bowl', 'spoon'].entries())
    await drag(`[data-pr-picnic="${id}"]`, `[data-pr-place="${i}"]`);
  assert.deepEqual(await page.evaluate(() => prState.slots), ['cup', 'bowl', 'spoon']);
  await drag('[data-pr-picnic="pitcher"]', '[data-pr-place="0"]');
  assert.equal(await page.evaluate(() => prState.meal.filled), true);
  await drag('[data-pr-picnic="apple"]', '[data-pr-place="1"]');
  assert.equal(await page.evaluate(() => prState.meal.food), true);
  await drag('[data-pr-place="2"]', '[data-pr-place="1"]');
  assert.equal(await page.evaluate(() => prState.meal.loaded), true);
  await drag('[data-pr-place="2"]', '#mealFriend');
  await drag('[data-pr-place="0"]', '#mealFriend');
  assert.equal(await page.evaluate(() => prState.meal.ate && prState.meal.drank), true);
  assert.equal(await page.locator('.pr-meal-goals .done').count(), 2);
  await page.locator('#mealNewFriend').click();
  assert.equal(await page.evaluate(() => prState.guest), 'bear');
  const before = await page.evaluate(() => JSON.stringify(prState.slots));
  await drag('[data-pr-place="1"]', '[data-pr-place="0"]', { cancel: true });
  assert.equal(await page.evaluate(() => JSON.stringify(prState.slots)), before);
  await drag('[data-pr-place="0"]', '[data-pr-place="2"]', { mouse: true });
  assert.deepEqual(await page.evaluate(() => prState.slots), [null, 'bowl', 'cup']);
  // A real touch tap remains an alternative to dragging, including the meal interactions.
  await page.locator('#prAgain').click();
  await page.locator('#mealFriend').waitFor();
  for (const [i, id] of ['cup', 'bowl', 'spoon'].entries()) {
    await page.locator(`[data-pr-picnic="${id}"]`).tap();
    await page.locator(`[data-pr-place="${i}"]`).tap();
  }
  await page.locator('[data-pr-picnic="pitcher"]').tap();
  await page.locator('[data-pr-place="0"]').tap();
  await page.locator('[data-pr-place="0"]').tap();
  await page.locator('#mealFriend').tap();
  assert.equal(await page.evaluate(() => prState.meal.drank), true);
  await launch('build', 0);
  await page.locator('#prTurn').tap();
  for (let i = 0; i < 3; i++) await drag('#prTurn', `[data-pr-plank="${i}"]`);
  await page.locator('#prCross').tap();
  assert.equal(await page.evaluate(() => prState.crossed), true);
  await launch('build', 1);
  await drag('[data-pr-bead="0"]', '#beadString');
  await drag('[data-pr-bead="1"]', '#beadString');
  assert.deepEqual(await page.evaluate(() => prState.beads), [0, 1]);
  await drag('[data-bead-piece="0"]', '[data-bead-piece="1"]');
  assert.deepEqual(await page.evaluate(() => prState.beads), [1, 0]);
  await launch('routines', 0);
  await drag('#prPlant', '#gardenDrop');
  await drag('#prWater', '#gardenDrop');
  await drag('#prDays', '#gardenDrop');
  assert.equal(await page.evaluate(() => prState.step), 3);
  await page.locator('#gardenPick').tap();
  assert.equal(await page.evaluate(() => prState.harvested), true);
  await launch('routines', 1);
  await drag('[data-pr-carriage="0"]', '[data-pr-carriage="1"]');
  assert.deepEqual(await page.evaluate(() => prState.order), [0, 1, 2]);
  assert.equal(await page.evaluate(() => prState.selected), null);
  await page.locator('#prTrainGo').tap();
  assert.equal(await page.locator('.pr-trip-banner').count(), 1);
  await launch('retelling', 0);
  await drag('[data-pr-actor="cat"]', '#storyStage');
  await drag('[data-pr-action="hold"]', '#storyStage');
  assert.equal(await page.evaluate(() => prState.actor), 'cat');
  assert.equal(await page.evaluate(() => prState.action), 'hold');
  await launch('planning', 0);
  const packId = await page.evaluate(() => focusState.task.answer[0]);
  await drag(`[data-focus-choice="${packId}"]`, '.focus-packed');
  assert.equal(await page.locator('.focus-packed-items svg').count(), 1);
  assert.deepEqual(await page.evaluate(() => focusState.selected), [packId]);
  await launch('planning', 6);
  await drag('[data-pr-step="8"]', '[data-pr-step="4"]');
  assert.deepEqual(await page.evaluate(() => prState.path), [8, 4]);
  await launch('goal', 4);
  await drag('#roadCar', '#roadDrop', { point: { x: 0.8, y: 0.5 } });
  assert.equal(await page.evaluate(() => prState.position), 1);
  await drag('#roadCar', '#roadDrop', { point: { x: 0.8, y: 0.5 } });
  assert.equal(await page.evaluate(() => prState.position), 1);
  await launch('comfort', 5);
  await drag('[data-pr-cloud="0"]', '.pr-board', { point: { x: 0.6, y: 0.7 } });
  assert.ok(await page.evaluate(() => Math.abs(prState.cloudMoves[0].x) > 10));
  // The original activity engines share the same touch interaction layer.
  await launch('matching', 0);
  let answer = await page.evaluate(() => current.choices.findIndex(c => c.match));
  await drag(`[data-choice="${answer}"]`, '.target');
  assert.equal(await page.evaluate(() => answered), true);
  await launch('matching', 4);
  let home = await page.evaluate(() => current.homes.indexOf(current.tokens[current.position].shape));
  await drag('.target', `[data-home="${home}"]`);
  assert.equal(await page.evaluate(() => current.position), 1);
  await launch('routines', 2);
  for (let pos = 0; pos < 2; pos++) {
    const i = await page.evaluate(
      pos => learningState.options.findIndex(o => o.id === learningState.answer[pos]),
      pos
    );
    await drag(`[data-learning-choice="${i}"]`, `[data-slot="${pos}"]`);
  }
  assert.deepEqual(
    await page.evaluate(() => learningState.selected),
    await page.evaluate(() => learningState.answer)
  );
  await launch('directions', 0);
  for (let pos = 0; pos < 2; pos++) {
    const i = await page.evaluate(
      pos => adultState.options.findIndex(o => o.id === adultState.answer[pos]),
      pos
    );
    await drag(
      `[data-adult-choice="${i}"]`,
      `.adult-order-slots .story-frame:nth-child(${pos === 0 ? 1 : 3})`
    );
  }
  assert.deepEqual(
    await page.evaluate(() => adultState.selected),
    await page.evaluate(() => adultState.answer)
  );
  await launch('syllables', 0);
  const count = await page.evaluate(() => adultState.answer[0]);
  for (let n = 0; n < count; n++) await drag('#adultAdd', '.sound-counters');
  assert.equal(await page.evaluate(() => adultState.count), count);
  // Activity 0 became the shared Anywhere Adventure Bus; activity 1 is the one-tap picture choice.
  await launch('communicate', 1);
  // One-tap picture choices no longer get an invented 'Your choice' drop box; tapping selects.
  assert.equal(await page.locator('.sen-stage .tp-answer-pad').count(), 0);
  await page.locator('[data-sen-choice="0"]').tap();
  assert.equal(await page.evaluate(() => senState.selection), 0);
  assert.equal(await page.locator('[data-sen-choice="0"]').getAttribute('aria-pressed'), 'true');
  // Invalid drops leave an object in place; keyboard selection still works.
  await launch('purpose', 0);
  await drag('[data-pr-picnic="cup"]', '.pr-play h1');
  assert.deepEqual(await page.evaluate(() => prState.slots), [null, null, null]);
  await page.locator('[data-pr-picnic="cup"]').focus();
  await page.keyboard.press('Enter');
  await page.locator('[data-pr-place="0"]').focus();
  await page.keyboard.press('Enter');
  assert.equal(await page.evaluate(() => prState.slots[0]), 'cup');
  assert.deepEqual(errors, []);
  fs.mkdirSync(path.join(root, 'test-results'), { recursive: true });
  await page.screenshot({
    path: path.join(root, 'test-results', 'purposeful-picnic-mobile.png'),
    fullPage: true
  });
  console.log(
    JSON.stringify(
      {
        input: ['real Chromium touch events', 'mouse', 'touch tap', 'keyboard'],
        picnic: 'arrange, pour, prepare, serve, drink, invite friend',
        dragFamilies: [
          'picnic',
          'bridge',
          'beads',
          'garden',
          'train',
          'scene',
          'map',
          'road',
          'clouds',
          'matching',
          'sorting',
          'sequence',
          'adult order',
          'counters',
          'supported choices'
        ],
        cancellation: 'no lost items',
        invalidDrop: 'no lost items',
        pageErrors: errors
      },
      null,
      2
    )
  );
  await browser.close();
})().catch(e => {
  console.error(e);
  process.exit(1);
});
