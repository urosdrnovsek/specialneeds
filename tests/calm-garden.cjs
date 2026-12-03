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
    localStorage.setItem('spotmatch-support-v1', '{"language":{"0":{"complete":true}}}');
  });
  await page.locator('#calmOpen').click();
  assert.equal(await page.locator('[data-calm-game]').count(), 20);
  await page.locator('#calmGuide summary').click();
  assert.equal(await page.locator('#calmGuide .sen-sources a').count(), 4);
  await page.locator('#calmGuide summary').click();
  const audit = await page.evaluate(() => {
    const parser = new DOMParser();
    let svg = 0;
    for (const d of calmActivities) {
      const art = calmArt(d);
      if (parser.parseFromString(art, 'image/svg+xml').querySelector('parsererror')) throw Error(d.title);
      svg++;
      if (d.mode === 'pose')
        for (const seated of [true, false]) {
          if (parser.parseFromString(calmPose(d.pose, seated), 'image/svg+xml').querySelector('parsererror'))
            throw Error(d.pose);
          svg++;
        }
    }
    for (let i = 0; i < 4; i++)
      for (let step = 0; step < 6; step++)
        for (const fewer of [false, true]) {
          const t = calmModel({ index: i, step, fewer });
          if (new Set(t.options.map(calmPicture)).size !== t.options.length)
            throw Error('Duplicate focus choice');
          const answer = t.options[t.answer],
            target = t.target;
          if (i === 0 && answer !== target) throw Error('Wrong match');
          if (i === 1 && answer.calmLeaf !== target.calmLeaf) throw Error('Wrong shape');
          if (
            i >= 2 &&
            (step % 2 === 0 ? answer.color !== target.color : answer.calmLeaf !== target.calmLeaf)
          )
            throw Error('Wrong rule');
        }
    return {
      activities: calmActivities.length,
      poses: calmActivities.filter(d => d.mode === 'pose').length,
      svg
    };
  });
  for (let i = 0; i < 20; i++) {
    await page.locator(`[data-calm-game="${i}"]`).click();
    const mode = await page.evaluate(() => calmActivities[calmState.index].mode);
    if (['find', 'match', 'clue', 'rule'].includes(mode)) {
      await page.locator('#calmFewer').click();
      assert.equal(await page.locator('[data-calm-choice]').count(), 2);
      await page.locator('#calmFewer').click();
      let answer = await page.evaluate(() => calmModel(calmState).answer);
      await page.locator(`[data-calm-choice="${(answer + 1) % 3}"]`).click();
      await page.locator('#calmCheck').click();
      assert.equal(await page.locator('#calmTry').count(), 0);
      await page.locator('#calmHelp').click();
      assert.equal(await page.locator('.hinted').count(), 1);
      for (let n = 0; n < 3; n++) {
        answer = await page.evaluate(() => calmModel(calmState).answer);
        await page.locator(`[data-calm-choice="${answer}"]`).click();
        await page.locator('#calmCheck').click();
        await page.locator('#calmTry').click();
      }
    } else if (mode === 'path') {
      for (let n = 0; n < 3; n++) await page.locator(`[data-calm-home="${n}"]`).click();
      await page.locator('#calmPathAgain').click();
      assert.equal(await page.evaluate(() => calmState.path), 0);
    } else if (mode === 'ground') {
      const want = await page.evaluate(() => calmSeeRoom.indexOf(calmSeeWant(calmState)));
      await page.locator(`[data-calm-spot="${want}"]`).click();
      assert.equal(await page.evaluate(() => calmState.spotted.length), 1);
    } else if (['notice', 'comfort'].includes(mode)) {
      await page.locator('[data-calm-open="1"]').click();
      assert.equal(await page.locator('[data-calm-open="1"]').getAttribute('aria-pressed'), 'true');
    } else if (mode === 'breath') {
      assert.equal(
        await page.locator('.calm-flower').evaluate(e => getComputedStyle(e).transitionDuration),
        '0s'
      );
      await page.locator('#calmFlower').click();
      assert.equal(await page.evaluate(() => calmState.breath), true);
      await page.locator('#calmPause').click();
      assert.equal(await page.locator('#calmFlower').isDisabled(), true);
      await page.locator('#calmPause').click();
      await page.locator('#calmWatchBreath').click();
      assert.equal(await page.locator('#calmFlower').isDisabled(), true);
      await page.locator('#calmWatchBreath').click();
    } else if (mode === 'hands') {
      await page.locator('#calmWatch').click();
      await page.locator('#calmHands').click();
    } else if (mode === 'pose') {
      assert.equal(await page.evaluate(() => calmState.seated), true);
      if (i === 14) assert.equal(await page.locator('#calmStand').isDisabled(), true);
      else {
        await page.locator('#calmStand').click();
        assert.equal(await page.evaluate(() => calmState.seated), false);
        await page.locator('#calmSeat').click();
      }
      await page.locator('#calmWatch').click();
      assert.match(await page.locator('.game-stage').innerText(), /no need to move/);
    } else if (mode === 'routine') {
      for (let row = 0; row < 3; row++) await page.locator(`[data-calm-routine="${row}:2"]`).click();
      assert.deepEqual(await page.evaluate(() => calmState.routine), [2, 2, 2]);
    }
    await page.locator('#calmFinish').click();
    assert.match(await page.locator('h1').innerText(), /little moment/);
    await page.locator('#calmReturn').click();
  }
  assert.equal(await page.evaluate(() => Object.keys(calmProgress).length), 20);
  await page.locator('#calmLibrary').click();
  await page.reload();
  await page.locator('#calmOpen').click();
  assert.equal(await page.evaluate(() => Object.keys(calmProgress).length), 20);
  await page.locator('[data-calm-filter="Move"]').click();
  assert.equal(await page.locator('[data-calm-game]').count(), 8);
  await page.locator('[data-calm-filter="All"]').click();
  // Early stopping is always available, and isn't falsely recorded as an activity completed.
  await page.evaluate(() => {
    delete calmProgress[0];
    calmSave();
  });
  await page.locator('[data-calm-game="0"]').click();
  await page.locator('#calmStop').click();
  assert.equal(await page.evaluate(() => !!calmProgress[0]), false);
  // Keyboard selection remains focused after re-render, with a separate check.
  await page.locator('[data-calm-game="0"]').click();
  await page.locator('[data-calm-choice="0"]').focus();
  await page.keyboard.press('Enter');
  assert.equal(await page.evaluate(() => document.activeElement.dataset.calmChoice), '0');
  await page.locator('#calmCheck').focus();
  await page.keyboard.press('Enter');
  assert.equal(await page.locator('#calmTry').count(), 1);
  await page.locator('#calmStop').click();
  for (const width of [360, 390, 768]) {
    await page.setViewportSize({ width, height: 844 });
    await page.locator('#calmGuide summary').click();
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    await page.locator('#calmGuide summary').click();
    for (let i = 0; i < 20; i++) {
      await page.locator(`[data-calm-game="${i}"]`).click();
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        true,
        `${i}/${width}`
      );
      if (width === 390 && i === 10) {
        fs.mkdirSync(path.join(root, 'test-results'), { recursive: true });
        await page.screenshot({
          path: path.join(root, 'test-results', 'calm-yoga-mobile.png'),
          fullPage: true
        });
      }
      await page.locator('#calmStop').click();
    }
  }
  await page.locator('#calmReset').locator('..').locator('summary').click();
  await page.locator('#calmReset').click();
  assert.equal(await page.evaluate(() => Object.keys(calmProgress).length), 0);
  assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem('spotmatch-v1'))[0].complete), true);
  assert.equal(
    await page.evaluate(() => JSON.parse(localStorage.getItem('spotmatch-support-v1')).language[0].complete),
    true
  );
  assert.deepEqual(errors, []);
  console.log(
    JSON.stringify(
      {
        ...audit,
        allActivities: 'passed',
        mobile: [360, 390, 768],
        keyboard: 'passed',
        reducedMotion: 'passed',
        earlyExit: 'passed',
        separateProgress: 'passed',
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
