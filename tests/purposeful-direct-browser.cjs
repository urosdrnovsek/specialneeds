// Browser/device QA fixture. Run only when the session's browser workflow is available.
const { chromium } = require('playwright'),
  fs = require('fs'),
  path = require('path'),
  assert = require('node:assert/strict');
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    headless: true
  });
  const context = await b.newContext({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
      reducedMotion: 'reduce'
    }),
    p = await context.newPage(),
    root = path.resolve(__dirname, '../dist'),
    errors = [];
  p.on('pageerror', e => errors.push(e.message));
  await p.route('https://reading.test/**', r => {
    const n = new URL(r.request().url()).pathname.slice(1) || 'classic.html';
    return r.fulfill({
      body: fs.readFileSync(path.join(root, n)),
      contentType: n.endsWith('.js')
        ? 'application/javascript'
        : n.endsWith('.css')
          ? 'text/css'
          : n.endsWith('.svg')
            ? 'image/svg+xml'
            : n.endsWith('.json')
              ? 'application/json'
              : 'text/html'
    });
  });
  await p.goto('https://reading.test/');
  await p.clock.install();
  await p.clock.pauseAt(new Date());
  const cdp = await context.newCDPSession(p);
  async function launch(id, index) {
    await p.evaluate(([c, i]) => skillLaunch(c, i), [id, index]);
    await p.clock.runFor(40);
    await p.locator('.purposeful-play').waitFor();
  }
  async function drag(a, b, mouse = false) {
    await p.evaluate(
      ([a, b]) => {
        const x = document.querySelector(a).getBoundingClientRect(),
          y = document.querySelector(b).getBoundingClientRect();
        scrollTo(0, Math.max(0, Math.min(x.top, y.top) + scrollY - 110));
      },
      [a, b]
    );
    const x = await p.locator(a).boundingBox(),
      y = await p.locator(b).boundingBox(),
      start = { x: x.x + x.width / 2, y: x.y + x.height / 2 },
      end = { x: y.x + y.width / 2, y: y.y + y.height / 2 };
    if (mouse) {
      await p.mouse.move(start.x, start.y);
      await p.mouse.down();
      await p.mouse.move(end.x, end.y, { steps: 12 });
      await p.mouse.up();
    } else {
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ ...start, id: 1 }] });
      for (let i = 1; i <= 12; i++)
        await cdp.send('Input.dispatchTouchEvent', {
          type: 'touchMove',
          touchPoints: [
            { x: start.x + ((end.x - start.x) * i) / 12, y: start.y + ((end.y - start.y) * i) / 12, id: 1 }
          ]
        });
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    }
    await p.clock.runFor(40);
    assert.equal(await p.locator('.tp-ghost').count(), 0);
  }

  for (const width of [320, 390, 768]) {
    await p.setViewportSize({ width, height: 844 });
    await launch('controls', 0);
    for (const selector of ['[data-pp-canal="duck"]', '[data-pp-canal="parcel"]', '[data-pp-canal="boat"]']) {
      const r = await p.locator(selector).boundingBox();
      assert(r.width >= 44 && r.height >= 44);
    }
    await drag('[data-pp-canal="duck"]', '[data-pp-canal="boat"]');
    assert.equal(await p.evaluate(() => senState.play.canal.duck), 'boat');
    await p.locator('[data-pp-canal="parcel"]').tap();
    await p.locator('[data-pp-canal="boat"]').tap();
    assert.equal(await p.evaluate(() => senState.play.canal.parcel), 'boat');
    await drag('[data-pp-canal="pump"]', '[data-pp-water="up"]');
    await p.locator('[data-pp-canal="pump"]').tap();
    await drag('[data-pp-canal="gate"]', '[data-pp-gate-position="open"]');
    await p.locator('[data-pp-canal="boat"]').tap();
    assert.equal(await p.evaluate(() => senState.play.selected), 'boat');
    await p.locator('[data-pp-canal="dock"]').tap();
    assert.equal(await p.evaluate(() => senState.play.canal.boat), 'dock');
    await drag('[data-pp-canal="duck"]', '[data-pp-canal="dock"]');
    assert.equal(await p.evaluate(() => senState.done), false);
    // At the landing the parcel is drawn on top of the landing itself, so a drag "to the landing" barely
    // moves and counts as a tap. Unload it the way a child would: tap the parcel, then tap the landing.
    // (This needs the landing to stay tappable while cargo is selected; see purposeful-play.css.)
    await p.locator('[data-pp-canal="parcel"]').tap();
    assert.equal(await p.evaluate(() => senState.play.selected), 'parcel');
    await p.locator('[data-pp-canal="dock"]').tap();
    assert.equal(await p.evaluate(() => senState.done), true);
    await launch('controls', 1);
    await p.locator('[data-pp-trip="beach"]').tap();
    await drag('[data-pp-trip-object="bucket"]', '[data-pp-trip-place="sand"]');
    await drag('[data-pp-trip-object="flag"]', '[data-pp-trip-place="castle"]');
    assert.equal(await p.evaluate(() => senState.done), true);
    await launch('controls', 2);
    await drag('[data-pp-pipe="1"]', '[data-pp-pipe="4"]');
    await p.locator('[data-pp-pipe="5"]').focus();
    await p.keyboard.press('Enter');
    assert.equal(await p.evaluate(() => senState.done), true);
    assert.equal(
      await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      true,
      'Overflow at ' + width
    );
  }
  assert.deepEqual(errors, []);
  console.log(
    JSON.stringify({
      physicalTouchBoatAndCargo: true,
      tapBoatThroughPassengerCorners: true,
      tapUnloadAtLanding: true,
      keyboardTubeTurn: true,
      sceneObjectDrag: true,
      responsiveWidths: [320, 390, 768],
      pageErrors: errors
    })
  );
  await b.close();
})().catch(e => {
  console.error(e);
  process.exit(1);
});
