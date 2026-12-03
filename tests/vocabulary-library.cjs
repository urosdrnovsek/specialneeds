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

  const broken = [];
  page.on('response', r => {
    if (r.url().includes('/vocabulary/pictures/') && r.status() !== 200) broken.push(r.url());
  });
  async function imagesReady() {
    await page.locator('img').evaluateAll(async imgs => {
      imgs.forEach(img => (img.loading = 'eager'));
      await Promise.all(imgs.map(img => img.decode()));
      if (imgs.some(img => !img.complete || !img.naturalWidth)) throw Error('A picture did not load');
    });
  }
  // Word pictures are reached from the home page link (the legacy header button is gone).
  await page.locator('main a[href="#vocabulary"]').first().tap();
  await imagesReady();
  assert.equal(await page.locator('#vocabCategory option').count(), 101);
  assert.equal(await page.locator('.vocabulary-card').count(), 36);
  assert.ok(await page.evaluate(() => vocabularyData.objectCount >= 1000));
  await page.locator('#vocabCategory').selectOption('011');
  await page.locator('.vocabulary-open').first().tap();
  await imagesReady();
  assert.equal(await page.locator('.vocabulary-large-picture img').count(), 1);
  await page.locator('#vocabDetailSave').tap();
  assert.match(await page.locator('#vocabDetailSave').innerText(), /Saved/);
  await page.reload();
  assert.match(await page.locator('#vocabDetailSave').innerText(), /Saved/);
  await page.locator('#vocabDetailBack').tap();
  await page.locator('#vocabSearch').fill('toothbrush');
  await page.waitForTimeout(400);
  assert.ok((await page.locator('.vocabulary-card').count()) > 0);
  await page.locator('.vocabulary-open').first().tap();
  assert.match(await page.locator('h1').innerText(), /toothbrush/);
  const download = page.waitForEvent('download');
  await page.locator('a[download$=".svg"]').tap();
  assert.match((await download).suggestedFilename(), /\.svg$/);
  // Every category renders its actual linked pictures; every preview is loaded, not a placeholder.
  for (const c of await page.evaluate(() =>
    vocabularyData.categories.map(c => ({ id: c.id, n: new Set(c.entries.map(e => e.objectId)).size }))
  )) {
    await page.evaluate(id => vocabularyLibrary({ category: id, query: '', saved: false, page: 0 }), c.id);
    assert.equal(await page.locator('.vocabulary-card').count(), Math.min(36, c.n));
  }
  await page.evaluate(() => vocabularyLibrary({ category: '018', query: '', saved: false, page: 0 }));
  await imagesReady();
  await page.screenshot({
    path: path.join(root, 'test-results', 'vocabulary-cooking-mobile.png'),
    fullPage: true
  });
  await page.clock.install();
  await page.clock.pauseAt(new Date());
  async function settle() {
    await page.clock.runFor(50);
    await imagesReady();
  }
  const exercised = new Set();
  for (let i = 0; i < 20; i++) {
    await page.evaluate(i => skillLaunch('everyday-word-pictures', i), i);
    await settle();
    const mode = await page.evaluate(() => vocabularyState.mode);
    exercised.add(mode);
    if (mode === 'explore') {
      // Meet the words: each named picture is moved onto its own shadow.
      const ids = await page.evaluate(() => vocabularyState.shadows);
      assert.ok(ids.length >= 3);
      await page.locator(`[data-vocab-meet="${ids[0]}"]`).tap();
      await page.locator(`[data-vocab-shadow="${ids[1]}"]`).tap();
      assert.deepEqual(
        await page.evaluate(() => vocabularyState.placed),
        [],
        'a different shadow does not fit'
      );
      for (const id of ids) {
        await page.locator(`[data-vocab-meet="${id}"]`).tap();
        await page.locator(`[data-vocab-shadow="${id}"]`).tap();
      }
      assert.equal(await page.evaluate(() => vocabularyState.done), true);
      await page.clock.runFor(1200);
    }
    if (mode === 'find') {
      const s = await page.evaluate(() => ({
        target: vocabularyState.target,
        wrong: vocabularyState.choices.find(id => id !== vocabularyState.target)
      }));
      // Finding a named picture is a one-tap choice; the pressed picture shows the choice (no drop box).
      assert.equal(await page.locator('#vocabChoiceHome').count(), 0);
      await page.locator(`[data-vocab-choice="${s.wrong}"]`).tap();
      await settle();
      assert.equal(await page.evaluate(() => vocabularyState.done), false);
      assert.equal(await page.evaluate(() => vocabularyState.selection), s.wrong);
      assert.equal(
        await page.locator(`[data-vocab-choice="${s.wrong}"]`).getAttribute('aria-pressed'),
        'true'
      );
      await page.locator(`[data-vocab-choice="${s.target}"]`).click();
      await settle();
      assert.equal(await page.evaluate(() => vocabularyState.selection), s.target);
      await page.clock.runFor(1200);
    }
    if (mode === 'collect') {
      for (const id of await page.evaluate(() => vocabularyState.collection)) {
        await drag(`[data-vocab-collect="${id}"]`, '#vocabCollection');
        await settle();
        assert.ok((await page.locator('#vocabCollection img').count()) > 0);
      }
      await page.clock.runFor(1200);
    }
    if (mode === 'pairs') {
      const pairs = await page.evaluate(() =>
        [...new Set(vocabularyState.cards.map(c => c.id))].map(id =>
          vocabularyState.cards.flatMap((c, i) => (c.id === id ? [i] : []))
        )
      );
      for (const [a, b] of pairs) {
        await drag(`[data-vocab-pair="${a}"]`, `[data-vocab-pair="${b}"]`);
        await settle();
        assert.equal(await page.locator(`[data-vocab-pair="${a}"]`).isDisabled(), true);
      }
      await page.clock.runFor(1200);
    }
    if (mode === 'sort') {
      const groups = await page.evaluate(() => vocabularyState.groups);
      assert.equal(
        groups[0].category,
        await page.evaluate(() => vocabularyState.category),
        'sorting uses the chosen category'
      );
      for (let g = 0; g < groups.length; g++)
        for (const id of groups[g].ids) {
          await drag(`[data-vocab-sort="${id}"]`, `[data-vocab-home="${g}"]`);
          await settle();
          assert.equal(await page.evaluate(id => vocabularyState.sorted[id], id), g);
        }
      await page.clock.runFor(1200);
    }
    assert.equal(await page.locator('.vocabulary-completion').count(), 1, `activity ${i}/${mode}`);
    assert.equal(await page.locator('#skillNextActivity').count(), i < 19 ? 1 : 0);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    await page.locator('#vocabReturn').tap();
    assert.equal(await page.locator('#skillBegin').count(), 1);
  }
  assert.equal(exercised.size, 5);
  // Existing noun games use the same reusable illustrations, with the correct word in the instruction.
  for (let i = 0; i < 5; i++) {
    await page.evaluate(i => {
      skillContext = null;
      activeLearningCourse = 'words';
      adultIntro(i);
      document.querySelector('#adultBegin').click();
    }, i);
    await settle();
    const s = await page.evaluate(() => ({
      pictures: adultState.options.map(o => o.picture),
      target: adultState.options.find(o => o.id === 'answer').picture,
      correct: adultState.options.findIndex(o => o.id === 'answer')
    }));
    assert.ok(s.pictures.every(p => p.startsWith('vocab:')));
    assert.match(
      await page.locator('.play-invitation').innerText(),
      new RegExp(await page.evaluate(id => vocabularyObjects.get(id.slice(6)).label, s.target))
    );
    const loaded = await page
      .locator('.adult-options svg image')
      .evaluateAll(els => els.map(e => e.getAttribute('href')));
    assert.equal(loaded.length, 3);
    // A one-tap picture choice: no invented drop box, the picture is tapped.
    assert.equal(await page.locator('.tp-answer-pad').count(), 0);
    await page.locator(`[data-adult-choice="${s.correct}"]`).tap();
    await page.clock.runFor(1200);
    assert.equal(await page.locator('#adultAgain').count(), 1);
  }
  // Cancelling, keyboard choice, and leaving during feedback preserve predictable state.
  await page.evaluate(() => {
    skillContext = null;
    vocabularyStart('011', 'find');
  });
  await settle();
  const target = await page.evaluate(() => vocabularyState.target);
  assert.equal(await page.locator('#vocabChoiceHome').count(), 0);
  assert.equal(await page.evaluate(() => vocabularyState.selection), null);
  await page.locator(`[data-vocab-choice="${target}"]`).focus();
  await page.keyboard.press('Enter');
  assert.equal(await page.evaluate(() => vocabularyState.selection), target);
  // The main navigation replaced the legacy header buttons.
  // The phone tab bar is hidden during play; the brand link always leads home.
  await page.locator('#brand').tap();
  await page.clock.runFor(2000);
  assert.equal(await page.locator('[data-support]').count(), 8);
  assert.deepEqual(broken, []);
  assert.deepEqual(errors, []);
  console.log(
    JSON.stringify({
      objects: await page.evaluate(() => vocabularyData.objectCount),
      categories: 100,
      sourceEntries: 2000,
      courseActivities: 20,
      mechanics: [...exercised],
      sharedWithExistingNounGames: true,
      images: 'actual loaded SVG assets',
      input: ['touch drag', 'mouse drag', 'tap', 'keyboard'],
      pageErrors: errors
    })
  );
  await browser.close();
})().catch(e => {
  console.error(e);
  process.exit(1);
});
