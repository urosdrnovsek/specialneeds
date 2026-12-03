const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..'),
  results = path.join(root, 'test-results');
fs.mkdirSync(results, { recursive: true });
(async () => {
  const browser = await chromium.launch({
    ...(process.env.CHROMIUM_PATH
      ? { executablePath: process.env.CHROMIUM_PATH }
      : fs.existsSync('/usr/bin/chromium')
        ? { executablePath: '/usr/bin/chromium' }
        : {}),
    headless: true
  });
  const page = await browser.newPage({ viewport: { width: 1280, height: 950 }, reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(() => localStorage.setItem('spotmatch-course-flow', 'manual'));
  await page.route('https://spot-match.test/**', route => {
    const n = new URL(route.request().url()).pathname.slice(1) || 'classic.html';
    if (
      !/^(?:[a-z-]+\.(?:html|css|js)|vocabulary\/pictures\/[a-z0-9-]+\.svg|vocabulary\/catalog\.json)$/.test(
        n
      )
    )
      return route.fulfill({ status: 404, body: '' });
    return route.fulfill({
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
  await page.goto('https://spot-match.test/?library=full&flow=manual', { waitUntil: 'load' });
  assert.equal(await page.locator('[data-course]').count(), 7);
  assert.match(await page.locator('h1').innerText(), /little discovery/);
  await page.screenshot({ path: path.join(results, 'friendly-library.png'), fullPage: true });
  await page.evaluate(() => {
    localStorage.setItem('spotmatch-v1', JSON.stringify({ 0: { complete: true } }));
    localStorage.setItem('spotmatch-learning-v1', JSON.stringify({ events: { 0: { complete: true } } }));
  });
  await page.reload();
  await page.locator('[data-course="visual"]').click();
  assert.match(await page.locator('.progress-label').innerText(), /1 of 25/);
  assert.equal(await page.locator('.course-about').getAttribute('open'), null);
  await page.locator('#libraryNav').click();
  await page.locator('[data-course="events"]').click();
  assert.match(await page.locator('.progress-label').innerText(), /1 of 20/);
  await page.locator('#libraryNav').click();
  // Optional comfort controls work without changing lesson progress.
  await page.locator('#guideNav').click();
  await page.locator('#largerPictures').check();
  assert.equal(await page.locator('body').evaluate(e => e.classList.contains('larger-pictures')), true);
  await page.locator('dialog[open] .close').click();
  await page.reload();
  assert.equal(await page.locator('body').evaluate(e => e.classList.contains('larger-pictures')), true);
  await page.locator('#guideNav').click();
  await page.locator('#largerPictures').uncheck();
  await page.locator('dialog[open] .close').click();
  for (const width of [360, 390, 768]) {
    await page.setViewportSize({ width, height: 900 });
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      true,
      `library ${width}`
    );
    for (const key of ['visual', 'events', 'stories', 'meaning', 'words', 'sentences', 'sounds']) {
      await page.locator(`[data-course="${key}"]`).click();
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        true,
        `course ${key}/${width}`
      );
      await page
        .locator(
          key === 'visual'
            ? '[data-game="0"]'
            : key === 'sentences'
              ? '[data-learning-game="3"]'
              : key === 'sounds'
                ? '[data-learning-game="16"]'
                : '[data-learning-game="0"]'
        )
        .click();
      await page
        .locator(
          key === 'visual'
            ? '#begin'
            : ['events', 'stories', 'meaning'].includes(key)
              ? '#learningBegin'
              : '#adultBegin'
        )
        .click();
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        true,
        `game ${key}/${width}`
      );
      assert.equal(await page.locator('#adultReady').count(), 0);
      if (width === 390)
        await page.screenshot({ path: path.join(results, `friendly-${key}-play.png`), fullPage: true });
      await page.locator('#libraryNav').click();
    }
  }
  // Completion stays gentle; practice statistics remain available only on request.
  await page.locator('[data-course="words"]').click();
  await page.locator('[data-learning-game="0"]').click();
  await page.locator('#adultBegin').click();
  for (let r = 0; r < 3; r++) {
    const i = await page.evaluate(() => adultState.options.findIndex(o => adultState.answer.includes(o.id)));
    await page.locator(`[data-adult-choice="${i}"]`).click();
    await page.locator('#adultNext').click();
  }
  assert.match(await page.locator('h1').innerText(), /Lovely exploring/);
  assert.equal(await page.locator('.completion-stat').isVisible(), false);
  await page.locator('.quiet-notes > summary').first().click();
  assert.equal(await page.locator('.completion-stat').isVisible(), true);
  await page.locator('#learningBack').click();
  if (!(await page.locator('#learningGuide').isVisible()))
    await page.locator('.course-about>summary').click();
  await page.locator('#learningGuide').click();
  await page.locator('#largerPictures').check();
  await page.locator('dialog[open] .close').click();
  await page.locator('[data-learning-game="0"]').click();
  await page.locator('#adultBegin').click();
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  await page.screenshot({ path: path.join(results, 'friendly-larger-pictures.png'), fullPage: true });
  assert.equal(
    await page.evaluate(() => JSON.parse(localStorage.getItem('spotmatch-v1'))['0'].complete),
    true
  );
  assert.equal(
    await page.evaluate(() => JSON.parse(localStorage.getItem('spotmatch-learning-v1')).events['0'].complete),
    true
  );
  const drawingAudit = await page.evaluate(() => {
    let count = 0;
    const parser = new DOMParser();
    for (const key of ['words', 'sentences', 'sounds'])
      for (let i = 0; i < 20; i++)
        for (let r = 0; r < 3; r++) {
          const t = makeAdultTask(key, i, r),
            svgs = t.options.map(o => adultPicture(o.picture, r));
          if (new Set(svgs).size !== svgs.length) throw new Error(`Duplicate illustrations ${key}/${i}/${r}`);
          for (const svg of [...svgs, ...t.reference.map(p => adultPicture(p, r))]) {
            if (parser.parseFromString(svg, 'image/svg+xml').querySelector('parsererror'))
              throw new Error('Invalid illustration');
            count++;
          }
        }
    return count;
  });
  assert(drawingAudit > 400);
  assert.deepEqual(errors, []);
  console.log(
    JSON.stringify(
      {
        friendlyExperience: 'passed',
        widths: [360, 390, 768],
        immediatePlay: true,
        comfortPreference: 'passed',
        existingProgress: 'preserved',
        quietPracticeNotes: true,
        drawingAudit,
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
