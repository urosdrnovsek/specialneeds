const { chromium } = require('playwright'),
  fs = require('fs'),
  path = require('path'),
  assert = require('node:assert/strict');
(async () => {
  const b = await chromium.launch({
    ...(process.env.CHROMIUM_PATH
      ? { executablePath: process.env.CHROMIUM_PATH }
      : require('node:fs').existsSync('/usr/bin/chromium')
        ? { executablePath: '/usr/bin/chromium' }
        : {}),
    headless: true
  });
  const p = await b.newPage();
  const root = path.resolve(__dirname, '../dist'),
    errors = [];
  p.on('pageerror', e => errors.push(e.message));
  await p.route('https://natural.test/**', r => {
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
  await p.goto('https://natural.test/');
  const result = await p.evaluate(() => {
    const parser = new DOMParser(),
      failures = [];
    let count = 0;
    function check(ok, label) {
      if (!ok) failures.push(label);
    }
    function draw(svg) {
      document.body.innerHTML = svg;
      document.querySelector('svg').style.cssText = 'width:800px;height:auto';
      return document.querySelector('svg');
    }
    function box(selector) {
      const r = document.querySelector(selector).getBoundingClientRect();
      return { x: r.x, y: r.y, right: r.right, bottom: r.bottom, width: r.width, height: r.height };
    }
    function overlap(a, b) {
      return a.x < b.right && a.right > b.x && a.y < b.bottom && a.bottom > b.y;
    }
    for (const id of ['bear', 'rabbit', 'cat', 'dog']) {
      draw(adultPicture({ type: 'actor', actor: id, action: 'sleep' }));
      check(
        overlap(box('[data-scene-part="sleeping-head"]'), box('[data-scene-part="pillow"]')),
        id + ' head misses pillow'
      );
      check(
        overlap(box('[data-scene-part="blanket"]'), box('[data-scene-part="mattress"]')),
        id + ' blanket misses mattress'
      );
      check(
        !document.querySelector('[data-scene-part="sleeping-head"] ellipse[cy="158"]'),
        id + ' standing shadow in bed'
      );
      draw(adultPicture({ type: 'actor', actor: id, action: 'sit' }));
      check(
        overlap(box('[data-scene-part="seated-character"]'), box('[data-scene-part="seat"]')),
        id + ' misses seat'
      );
      for (const action of [
        'sleep',
        'sit',
        'hold',
        'nothold',
        'carry',
        'push',
        'pull',
        'jump',
        'wash',
        'brush',
        'pour'
      ]) {
        const s = adultPicture({ type: 'actor', actor: id, action });
        check(
          !parser.parseFromString(s, 'image/svg+xml').querySelector('parsererror'),
          id + action + ' invalid'
        );
        if (action === 'jump') {
          const root = draw(s),
            bb = root.getBBox();
          check(
            bb.x >= 0 && bb.y >= 0 && bb.x + bb.width <= 240 && bb.y + bb.height <= 180,
            id + ' clipped jumping pose'
          );
        }
        count++;
      }
    }
    for (let c = 0; c < 12; c++) {
      draw(worldScene(4, 3, c, 0));
      check(
        overlap(box('[data-world-resting-head]'), box('[data-world-pillow]')),
        'world head misses pillow ' + c
      );
      check(overlap(box('[data-world-duvet]'), box('[data-world-pillow]')), 'world shoulder gap ' + c);
      count++;
    }
    return { scenes: count, failures };
  });
  assert.deepEqual(result.failures, []);
  assert.deepEqual(errors, []);
  console.log(JSON.stringify({ ...result, pageErrors: errors }));
  await b.close();
})().catch(e => {
  console.error(e);
  process.exit(1);
});
