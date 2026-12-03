const { chromium } = require('playwright');
const fs = require('fs'),
  path = require('path'),
  assert = require('assert/strict');
(async () => {
  const browser = await chromium.launch({
    ...(process.env.CHROMIUM_PATH
      ? { executablePath: process.env.CHROMIUM_PATH }
      : require('node:fs').existsSync('/usr/bin/chromium')
        ? { executablePath: '/usr/bin/chromium' }
        : {}),
    headless: true
  });
  const page = await browser.newPage();
  const root = process.env.STARTUP_ASSETS || path.resolve(__dirname, '../dist');
  const errors = [],
    external = [];
  page.on('pageerror', e => errors.push(e.message));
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
      body: fs.readFileSync(path.join(root, n))
    });
  });
  await page.route(/https:\/\/(fonts\.googleapis|fonts\.gstatic)\.com\/.*/, r => {
    external.push(r.request().url()); /* Deliberately leave the external service stalled. */
  });
  await page.goto('https://spot-match.test/#skills', { waitUntil: 'commit' });
  await page.waitForTimeout(2000);
  console.log(
    JSON.stringify({
      supportAreas: await page.locator('[data-support]').count(),
      externalRequests: external,
      errors
    })
  );
  assert.equal(
    await page.locator('[data-support]').count(),
    8,
    'Home must work while external font servers are unreachable'
  );
  // The home toggle was replaced by the Courses page: open the course from its card.
  await page.locator('#studioNav a[href="#courses"]').click();
  await page.locator('#studioResults a[href="#course/matching"]').first().click();
  await page.locator('#skillBegin').click();
  assert.ok((await page.locator('[data-choice]').count()) > 0);
  const i = await page.evaluate(() => current.choices.findIndex(c => c.match));
  await page.locator(`[data-choice="${i}"]`).click();
  await page.waitForTimeout(1200);
  assert.equal(await page.evaluate(() => skillContext.index), 1);
  assert.deepEqual(errors, []);
  console.log('Home, course, game and automatic next work without external services');
  await browser.close();
})().catch(e => {
  console.error(e.message);
  process.exit(1);
});
