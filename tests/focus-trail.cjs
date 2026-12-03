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
  const page = await browser.newPage({ viewport: { width: 1200, height: 900 }, reducedMotion: 'reduce' });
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
  await page.goto('https://spot-match.test/?library=full&flow=manual');
  assert.equal(await page.locator('[data-course]').count(), 7);
  assert.equal(await page.locator('[data-pathway]').count(), 6);
  await page.evaluate(() => {
    localStorage.setItem('spotmatch-v1', '{"0":{"complete":true}}');
    localStorage.setItem('spotmatch-calm-v1', '{"0":{"explored":true}}');
    localStorage.setItem('spotmatch-support-v1', '{"language":{"0":{"complete":true}}}');
  });
  await page.locator('#focusOpen').click();
  assert.equal(await page.locator('[data-focus-game]').count(), 20);
  await page.locator('#focusGuide summary').click();
  assert.equal(await page.locator('#focusGuide .sen-sources a').count(), 7);
  assert.match(await page.locator('#focusGuide').innerText(), /predominantly inattentive/);
  assert.match(await page.locator('#focusGuide').innerText(), /probably blinded/);
  assert.ok((await page.locator('#focusGuide').innerText()).split(/\s+/).length > 900);
  await page.locator('#focusGuide summary').click();
  const audit = await page.evaluate(() => {
    const parser = new DOMParser();
    let tasks = 0,
      svg = 0;
    const names = new Set();
    for (let seed = 0; seed < 3; seed++)
      for (let i = 0; i < 20; i++)
        for (let round = 0; round < 3; round++) {
          const t = focusMakeTask(i, round, seed);
          if (!t.instruction || /undefined|null/.test(t.instruction)) throw Error('Bad instruction');
          if (!['open', 'plan'].includes(t.mode) && !t.answer.length) throw Error('Missing answer');
          const drawings = t.options.map(o => focusPicture(o.picture));
          if (new Set(drawings).size !== drawings.length) throw Error('Duplicate choices ' + i);
          for (const p of [
            ...t.reference,
            ...t.inventory,
            ...t.options.map(o => o.picture),
            ...(t.banks || []).flat()
          ]) {
            if (parser.parseFromString(focusPicture(p), 'image/svg+xml').querySelector('parsererror'))
              throw Error('Bad SVG');
            svg++;
          }
          // Game 1 is Teddy's request: its varied target is the picture clue.
          if (i === 0) names.add(t.clue ?? t.reference[0]);
          if (i === 13) {
            const a = t.options.find(o => t.answer.includes(o.id)).picture;
            const model = t.reference[0];
            if (round % 2 === 1 ? a.color !== model.color : a.calmLeaf !== model.calmLeaf)
              throw Error('Wrong rule answer');
          }
          tasks++;
        }
    return { tasks, svg, namingVariety: names.size };
  });
  assert.equal(audit.tasks, 180);
  assert.equal(audit.namingVariety, 5);
  for (let i = 0; i < 20; i++) {
    await page.locator(`[data-focus-game="${i}"]`).click();
    await page.locator('#focusThree').click();
    for (let r = 0; r < 3; r++) {
      let t = await page.evaluate(() => focusState.task);
      if (t.mode === 'plan') {
        for (let row = 0; row < 3; row++) await page.locator(`[data-focus-plan="${row}:2"]`).click();
      } else if (t.mode === 'open') {
        await page.locator('[data-focus-choice="1"]').click();
      } else {
        if (['select', 'shape', 'switch', 'two', 'missing'].includes(t.mode)) {
          if (r > 0) assert.equal(await page.locator('[data-focus-choice]').count(), 3);
          if ((await page.locator('[data-focus-choice]').count()) === 3)
            await page.locator('#focusFewer').click();
          assert.equal(await page.locator('[data-focus-choice]').count(), 2);
          await page.locator('#focusFewer').click();
          assert.equal(await page.locator('[data-focus-choice]').count(), 3);
        }
        for (const id of t.answer) await page.locator(`[data-focus-choice="${id}"]`).click();
      }
      if (i === 16 && r === 0) {
        const prior = await page.evaluate(() =>
          JSON.stringify({ task: focusState.task, selected: focusState.selected, round: focusState.round })
        );
        await page.locator('#focusBreak').click();
        assert.match(await page.locator('h1').innerText(), /pause/);
        await page.locator('#focusResume').click();
        assert.equal(
          await page.evaluate(() =>
            JSON.stringify({ task: focusState.task, selected: focusState.selected, round: focusState.round })
          ),
          prior
        );
      }
      await page.locator('#focusCheck').click();
      assert.equal(await page.locator('#focusNext').count(), 1, `${i}/${r}`);
      await page.locator('#focusNext').click();
    }
    assert.match(await page.locator('h1').innerText(), /little step/);
    await page.locator('#focusReturn').click();
  }
  await page.locator('#focusLibrary').click();
  await page.reload();
  await page.locator('#focusOpen').click();
  assert.equal(await page.evaluate(() => Object.keys(focusProgress).length), 20);
  // Revision, help and one-exploration mode, operated through the real UI.
  await page.locator('[data-focus-game="0"]').click();
  await page.locator('#focusOne').click();
  assert.equal(await page.evaluate(() => focusState.total), 1);
  let wrong = await page.evaluate(
    () => focusVisibleOptions(focusState).find(o => !focusState.task.answer.includes(o.id)).id
  );
  await page.locator(`[data-focus-choice="${wrong}"]`).click();
  await page.locator('#focusCheck').click();
  assert.equal(await page.locator('#focusNext').count(), 0);
  await page.locator('#focusHelp').click();
  assert.equal(await page.locator('.hinted').count(), 1);
  await page.locator('[data-focus-choice="yes"]').focus();
  await page.keyboard.press('Enter');
  assert.equal(await page.evaluate(() => document.activeElement.dataset.focusChoice), 'yes');
  await page.locator('#focusCheck').click();
  await page.locator('#focusNext').click();
  assert.match(await page.locator('h1').innerText(), /little step/);
  await page.locator('#focusReturn').click();
  // Partial route + break: a saved step remains selected and the correct next step enabled.
  await page.locator('[data-focus-game="16"]').click();
  await page.locator('#focusThree').click();
  await page.locator('[data-focus-choice="0"]').click();
  await page.locator('#focusBreak').click();
  await page.locator('#focusResume').click();
  assert.deepEqual(await page.evaluate(() => focusState.selected), ['0']);
  assert.equal(await page.locator('[data-focus-choice="1"]').isEnabled(), true);
  await page.locator('#focusStop').click();
  for (const width of [360, 390, 768]) {
    await page.setViewportSize({ width, height: 844 });
    await page.locator('#focusGuide summary').click();
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    if (width === 390) {
      fs.mkdirSync(path.join(root, 'test-results'), { recursive: true });
      await page.screenshot({
        path: path.join(root, 'test-results', 'focus-parent-mobile.png'),
        fullPage: true
      });
    }
    await page.locator('#focusGuide summary').click();
    for (const i of [0, 3, 4, 7, 9, 11, 13, 15, 17, 19]) {
      await page.locator(`[data-focus-game="${i}"]`).click();
      await page.locator('#focusOne').click();
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        true,
        `${i}/${width}`
      );
      if (width === 390 && i === 7)
        await page.screenshot({
          path: path.join(root, 'test-results', 'focus-checklist-mobile.png'),
          fullPage: true
        });
      await page.locator('#focusStop').click();
    }
  }
  await page.locator('#focusLibrary').click();
  await page.locator('#calmOpen').click();
  await page.locator('#calmGuide summary').click();
  await page.locator('#focusFromCalm').click();
  assert.equal(await page.locator('#focusGuide').evaluate(e => e.open), true);
  await page.locator('#focusReset').locator('..').locator('summary').click();
  await page.locator('#focusReset').click();
  assert.equal(await page.evaluate(() => Object.keys(focusProgress).length), 0);
  assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem('spotmatch-v1'))[0].complete), true);
  assert.equal(
    await page.evaluate(() => JSON.parse(localStorage.getItem('spotmatch-calm-v1'))[0].explored),
    true
  );
  assert.equal(
    await page.evaluate(() => JSON.parse(localStorage.getItem('spotmatch-support-v1')).language[0].complete),
    true
  );
  assert.deepEqual(errors, []);
  console.log(
    JSON.stringify(
      {
        games: 20,
        explorations: 60,
        ...audit,
        mobile: [360, 390, 768],
        keyboard: 'passed',
        pausePreservesPlace: 'passed',
        oneExploration: 'passed',
        parentGuide: 'expanded; 7 references; linked from Calm Garden',
        progress: 'separate and persistent',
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
