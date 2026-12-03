const { chromium } = require('playwright');
const fs = require('fs'),
  path = require('path');
(async () => {
  const b = await chromium.launch({
    ...(process.env.CHROMIUM_PATH
      ? { executablePath: process.env.CHROMIUM_PATH }
      : require('node:fs').existsSync('/usr/bin/chromium')
        ? { executablePath: '/usr/bin/chromium' }
        : {}),
    headless: true
  });
  const p = await b.newPage({ viewport: { width: 1680, height: 1500 } });
  const root = path.resolve(__dirname, '../dist');
  await p.route('https://art.test/**', r => {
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
      body: fs.readFileSync(path.join(root, n))
    });
  });
  const errors = [];
  p.on('pageerror', e => errors.push(e.message));
  await p.goto('https://art.test/', { waitUntil: 'domcontentloaded' });
  const result = await p.evaluate(async () => {
    const seen = new Set(),
      parser = new DOMParser(),
      errors = [],
      ids = [],
      portable = [];
    for (let s = 0; s < worldStories.length; s++) {
      const d = worldStories[s];
      if (new Set(d.objects).size !== 3) portable.push(s);
      for (const id of d.objects) {
        const doc = parser.parseFromString(worldObjectArt(id), 'image/svg+xml');
        if (doc.querySelector('parsererror')) errors.push('object' + id);
      }
      for (let k = 0; k < 4; k++)
        for (let c = 0; c < 12; c++)
          for (let v = 0; v < 8; v++) {
            const svg = worldScene(s, k, c, v),
              doc = parser.parseFromString(svg, 'image/svg+xml');
            if (doc.querySelector('parsererror')) {
              errors.push([s, k, c, v]);
              continue;
            }
            doc.querySelectorAll('title').forEach(el => el.remove());
            doc.querySelectorAll('[aria-label]').forEach(el => el.removeAttribute('aria-label'));
            const body = new XMLSerializer().serializeToString(doc),
              hash = Array.from(
                new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(body)))
              )
                .map(x => x.toString(16).padStart(2, '0'))
                .join('');
            if (seen.has(hash)) ids.push([s, k, c, v]);
            seen.add(hash);
          }
    }
    return {
      count: worldSceneCount,
      uniqueBodies: seen.size,
      parseErrors: errors,
      duplicateBodies: ids,
      packingListErrors: portable
    };
  });
  console.log(JSON.stringify({ result, pageErrors: errors }));
  const assert = require('node:assert/strict');
  assert.equal(result.count, 9216);
  assert.equal(result.uniqueBodies, 9216);
  assert.deepEqual(result.parseErrors, []);
  assert.deepEqual(result.duplicateBodies, []);
  assert.deepEqual(result.packingListErrors, []);
  assert.deepEqual(errors, []);
  await b.close();
})().catch(e => {
  console.error(e);
  process.exit(1);
});
