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
  await page.goto('https://spot-match.test/?library=playroom&flow=manual');
  assert.equal(await page.locator('[data-pr-game]').count(), 4);
  assert.equal(await page.locator('[data-course]').count(), 0);
  assert.equal(await page.locator('[data-pr-category]').count(), 3);
  assert.match(await page.locator('h1').innerText(), /What shall we play/);
  assert.equal(await page.locator('#guideNav').isVisible(), false);
  await page.evaluate(() => {
    localStorage.setItem('spotmatch-v1', '{"0":{"complete":true}}');
    localStorage.setItem('spotmatch-focus-v1', '{"0":{"explored":true}}');
    localStorage.setItem('spotmatch-support-v1', '{"language":{"0":{"complete":true}}}');
  });
  const svgAudit = await page.evaluate(() => {
    const parser = new DOMParser();
    let svg = 0;
    for (const d of playroomGames) {
      const cover = prCover(d.id);
      if (parser.parseFromString(cover, 'image/svg+xml').querySelector('parsererror'))
        throw Error('Bad cover ' + d.id);
      svg++;
    }
    for (const action of ['jump', 'sit', 'sleep', 'hold'])
      for (const actor of ['rabbit', 'bear', 'cat'])
        for (const place of ['garden', 'house', 'bedroom']) {
          if (
            parser
              .parseFromString(prStudioArt({ action, actor, place }), 'image/svg+xml')
              .querySelector('parsererror')
          )
            throw Error('Bad scene');
          svg++;
        }
    return svg;
  });
  assert.equal(svgAudit, 48);
  fs.mkdirSync(path.join(root, 'test-results'), { recursive: true });
  await page.screenshot({
    path: path.join(root, 'test-results', 'simple-playroom-desktop.png'),
    fullPage: true
  });
  const enter = async (id, group) => {
    if (group !== undefined) await page.locator(`[data-pr-category="${group}"]`).click();
    await page.locator(`[data-pr-game="${id}"]`).click();
    assert.equal(await page.locator('#begin,#learningBegin,#adultBegin,#senBegin,#focusOne').count(), 0);
    assert.equal(await page.locator('.pr-board').count(), 1);
  };
  const finish = async () => {
    await page.locator('#prDone').click();
    await page.locator('#prChoose').click();
  };
  await enter('garden', 0);
  // A game cannot be finished before its goal: All done starts disabled.
  assert.equal(await page.locator('#prDone').isDisabled(), true);
  await page.locator('#prWater').click();
  assert.equal(await page.evaluate(() => prState.step), 0);
  await page.locator('#prPlant').click();
  await page.locator('#prWater').click();
  await page.locator('#prDays').click();
  assert.equal(await page.evaluate(() => prState.step), 3);
  await finish();
  await enter('bridge');
  await page.locator('[data-pr-plank="0"]').click();
  assert.equal(await page.evaluate(() => prState.built[0]), false);
  await page.locator('#prTurn').click();
  for (let i = 0; i < 3; i++) await page.locator(`[data-pr-plank="${i}"]`).click();
  await page.locator('#prCross').click();
  assert.equal(await page.evaluate(() => prState.crossed), true);
  await finish();
  await enter('picnic');
  for (const [i, id] of ['cup', 'bowl', 'spoon'].entries()) {
    await page.locator(`[data-pr-picnic="${id}"]`).click();
    await page.locator(`[data-pr-place="${i}"]`).click();
  }
  assert.deepEqual(await page.evaluate(() => prState.slots), ['cup', 'bowl', 'spoon']);
  await page.locator('[data-pr-place="2"]').click();
  await page.locator('[data-pr-place="0"]').click();
  assert.deepEqual(await page.evaluate(() => prState.slots), ['spoon', 'bowl', null]);
  assert.equal(await page.locator('[data-pr-picnic="cup"]').count(), 1);
  // All done stays locked until the table is set.
  assert.equal(await page.locator('#prDone').isDisabled(), true);
  await page.locator('[data-pr-picnic="cup"]').click();
  await page.locator('[data-pr-place="2"]').click();
  // Table order is now spoon, bowl, cup: pour a drink and serve a snack for the friend.
  for (const [from, to] of [
    ['[data-pr-picnic="pitcher"]', '[data-pr-place="2"]'],
    ['[data-pr-place="2"]', '#mealFriend'],
    ['[data-pr-picnic="apple"]', '[data-pr-place="1"]'],
    ['[data-pr-place="0"]', '[data-pr-place="1"]'],
    ['[data-pr-place="0"]', '#mealFriend']
  ]) {
    await page.locator(from).click();
    await page.locator(to).click();
  }
  assert.equal(await page.evaluate(() => prState.meal.ate && prState.meal.drank), true);
  await finish();
  await enter('beads');
  await page.locator('[data-pr-bead="1"]').click();
  assert.equal(await page.evaluate(() => prState.beads.length), 0);
  for (const c of [0, 1, 0, 1, 0, 1]) await page.locator(`[data-pr-bead="${c}"]`).click();
  assert.equal(await page.evaluate(() => prState.beads.length), 6);
  await page.locator('#prBeadUndo').click();
  assert.equal(await page.evaluate(() => prState.beads.length), 5);
  await page.locator('#prFree').click();
  await page.locator('[data-pr-bead="2"]').click();
  assert.deepEqual(await page.evaluate(() => prState.beads), [2]);
  for (const c of [0, 1]) await page.locator(`[data-pr-bead="${c}"]`).click();
  await finish();
  await enter('train', 1);
  await page.locator('[data-pr-carriage="0"]').click();
  await page.locator('[data-pr-carriage="1"]').click();
  await page.locator('#prTrainGo').click();
  assert.equal(await page.evaluate(() => prState.complete), true);
  await page.locator('#prTrainNew').click();
  assert.equal(await page.evaluate(() => prState.story), 1);
  await page.locator('[data-pr-carriage="0"]').click();
  await page.locator('[data-pr-carriage="1"]').click();
  await page.locator('#prTrainGo').click();
  await finish();
  await enter('studio');
  await page.locator('[data-pr-action="hold"]').click();
  await page.locator('[data-pr-actor="cat"]').click();
  await page.locator('[data-pr-place-setting="house"]').click();
  assert.deepEqual(await page.evaluate(() => [prState.action, prState.actor, prState.place]), [
    'hold',
    'cat',
    'house'
  ]);
  await finish();
  await enter('drums');
  for (const c of [0, 1, 0]) await page.locator(`[data-pr-drum="${c}"]`).click();
  assert.deepEqual(await page.evaluate(() => prState.beats), [0, 1, 0]);
  await page.locator('#prDrumFree').click();
  for (const c of [1, 0, 1, 1]) await page.locator(`[data-pr-drum="${c}"]`).click();
  assert.equal(await page.locator('.pr-rhythm .played').count(), 4);
  await finish();
  await enter('puppet');
  await page.locator('[data-pr-action="sleep"]').focus();
  await page.keyboard.press('Enter');
  assert.equal(await page.evaluate(() => prState.action), 'sleep');
  assert.equal(await page.evaluate(() => document.activeElement.dataset.prAction), 'sleep');
  await finish();
  await enter('map', 2);
  await page.locator('[data-pr-step="4"]').click();
  const before = await page.evaluate(() => JSON.stringify(prState));
  await page.locator('#prPause').click();
  assert.match(await page.locator('h1').innerText(), /pause/);
  await page.locator('#prResume').click();
  assert.equal(await page.evaluate(() => JSON.stringify(prState)), before);
  await page.locator('#prMapUndo').click();
  assert.deepEqual(await page.evaluate(() => prState.path), [8]);
  for (const n of [4, 0, 1, 2, 3]) await page.locator(`[data-pr-step="${n}"]`).click();
  assert.equal(await page.evaluate(() => prState.path.at(-1)), 3);
  await finish();
  await enter('traffic');
  await page.locator('#prRoadGo').click();
  assert.equal(await page.evaluate(() => prState.light), 'red');
  await page.locator('#prRoadGo').click();
  assert.equal(await page.evaluate(() => prState.position), 1);
  await page.locator('#prRoadWait').click();
  await page.locator('#prRoadGo').click();
  assert.equal(await page.evaluate(() => prState.position), 2);
  await finish();
  await enter('clouds');
  for (let i = 0; i < 3; i++) await page.locator(`[data-pr-cloud="${i}"]`).click();
  assert.equal(await page.locator('[data-pr-cloud]').count(), 0);
  await page.locator('#prCloudReset').click();
  assert.equal(await page.locator('[data-pr-cloud]').count(), 3);
  for (let i = 0; i < 3; i++) await page.locator('[data-pr-cloud]').first().click();
  await finish();
  await enter('stretch');
  await page.locator('#prStretchWatch').click();
  assert.equal(await page.evaluate(() => prState.watch), true);
  await page.locator('#prStretchNext').click();
  assert.equal(await page.evaluate(() => prState.pose), 1);
  await finish();
  await page.reload();
  assert.equal(await page.evaluate(() => Object.keys(prProgress).length), 12);
  assert.equal(await page.locator('[data-pr-game]').count(), 4);
  await page.locator('#prHelpHome').click();
  await page.locator('[data-pr-parent="research"]').click();
  // The early-reading section was added first; open the ADHD section by name.
  await page.locator('.pr-research-section summary', { hasText: 'ADHD / ADD' }).click();
  assert.match(await page.locator('.pr-parent-content').innerText(), /predominantly inattentive/);
  assert.equal(await page.locator('.pr-research-section').count(), 10);
  assert.ok((await page.locator('.pr-parent-content a').count()) > 20);
  // Optional original activities start without their intro screen.
  await page.locator('[data-pr-parent="courses"]').click();
  await page.locator('[data-pr-legacy="words:0"]').locator('..').locator('..').locator('summary').click();
  await page.locator('[data-pr-legacy="words:0"]').click();
  assert.equal(await page.locator('[data-adult-choice]').count(), 3);
  assert.equal(await page.locator('#adultBegin').count(), 0);
  const answerIndex = await page.evaluate(() =>
    adultState.options.findIndex(o => adultState.answer.includes(o.id))
  );
  await page.locator(`[data-adult-choice="${answerIndex}"]`).click();
  await page.locator('#adultNext').click();
  // Free play uses the main header; during a game it waits behind the grown-up control.
  assert.equal(await page.locator('#studioNav').count(), 1);
  assert.equal(await page.locator('#dsAdultToggle').isVisible(), true);
  await page.evaluate(() => prParents());
  assert.match(await page.locator('h1').innerText(), /parents & teachers/);
  await page.evaluate(() => {
    skillFreePlay = true;
    skillContext = null;
    prHome();
  });
  assert.equal(await page.locator('[data-pr-game]').count(), 4);
  for (const width of [360, 390, 768]) {
    await page.setViewportSize({ width, height: 844 });
    for (let group = 0; group < 3; group++) {
      await page.locator(`[data-pr-category="${group}"]`).click();
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
      const ids = await page.locator('[data-pr-game]').evaluateAll(bs => bs.map(b => b.dataset.prGame));
      for (const id of ids) {
        await page.locator(`[data-pr-game="${id}"]`).click();
        assert.equal(
          await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
          true,
          `${id}/${width}`
        );
        if (width === 390 && ['bridge', 'train', 'studio'].includes(id))
          await page.screenshot({
            path: path.join(root, 'test-results', `simple-${id}-mobile.png`),
            fullPage: true
          });
        await page.locator('#prBack').click();
      }
    }
    await page.locator('#prHelpHome').click();
    for (const tab of ['help', 'research', 'courses']) {
      await page.locator(`[data-pr-parent="${tab}"]`).click();
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        true,
        `parents ${tab}/${width}`
      );
    }
    await page.locator('#prParentBack').click();
  }
  await page.locator('#prHelpHome').click();
  await page.locator('[data-pr-parent="help"]').click();
  await page.locator('#prReset').locator('..').locator('summary').click();
  await page.locator('#prReset').click();
  assert.equal(await page.evaluate(() => Object.keys(prProgress).length), 0);
  assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem('spotmatch-v1'))[0].complete), true);
  assert.equal(
    await page.evaluate(() => JSON.parse(localStorage.getItem('spotmatch-focus-v1'))[0].explored),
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
        activities: 12,
        groups: 3,
        homeChoices: 4,
        clicksFromCardToPlay: 1,
        distinctMechanics:
          'construction, cause/effect, placement, pattern making, sequencing, scene making, rhythm, puppet control, routing, visible rules, calm choice, adapted movement',
        svgAudit,
        mobile: [360, 390, 768],
        keyboard: 'passed',
        pause: 'preserved',
        originalProgress: 'preserved',
        originalGames: 'direct start from adult catalogue',
        research: 'preserved',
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
