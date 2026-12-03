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
  assert.equal(await page.locator('[data-pathway]').count(), 6);
  assert.equal(await page.locator('[data-course]').count(), 7);
  // Audit all curriculum and replay definitions, including SVG validity and unique choices.
  const audit = await page.evaluate(() => {
    const parser = new DOMParser();
    let tasks = 0,
      svg = 0;
    const kinds = new Set();
    for (const [k, c] of Object.entries(supportPathways)) {
      if (c.games.length !== 10 || c.sources.length < 2 || c.problem.length < 3)
        throw Error('Incomplete course ' + k);
      for (const source of c.sources) if (!source.url.startsWith('https://')) throw Error('Invalid source');
      for (let i = 0; i < 10; i++)
        for (let seed = 0; seed < 3; seed++)
          for (let r = 0; r < 3; r++) {
            const t = senTask(k, i, r, seed);
            if (!t.adult || /undefined|null/.test(t.adult)) throw Error('Bad prompt ' + k + i);
            kinds.add(t.mode);
            if (['choice', 'place', 'order', 'counter'].includes(t.mode) && !t.answer.length)
              throw Error('No answer ' + k + i);
            const pictures = [
              ...(t.reference || []),
              ...(t.options || []).map(o => o.picture),
              ...(t.pages || []),
              ...(t.banks || []).flat()
            ];
            for (const p of pictures) {
              const s = senPicture(p);
              if (parser.parseFromString(s, 'image/svg+xml').querySelector('parsererror'))
                throw Error('Invalid SVG ' + k + i);
              svg++;
            }
            const choices = (t.options || []).map(o => senPicture(o.picture));
            if (new Set(choices).size !== choices.length) throw Error('Duplicate choice ' + k + i);
            tasks++;
          }
    }
    return { tasks, svg, kinds: [...kinds] };
  });
  assert.equal(audit.tasks, 540);
  // Preserve existing progress and replay every new game through real controls.
  await page.evaluate(() => {
    localStorage.setItem('spotmatch-v1', '{"0":{"complete":true}}');
    localStorage.setItem('spotmatch-learning-v1', '{"words":{"0":{"complete":true}}}');
  });
  for (const key of ['language', 'dyslexia', 'autism', 'development', 'speech', 'motor']) {
    await page.locator(`[data-pathway="${key}"]`).click();
    await page.locator('#senAbout summary').click();
    assert.ok((await page.locator('.sen-sources a').count()) >= 2);
    await page.locator('#senAbout summary').click();
    for (let i = 0; i < 10; i++) {
      await page.locator(`[data-sen-game="${i}"]`).click();
      await page.locator('#senBegin').click();
      if (await page.evaluate(() => senState.task.mode === 'mission')) {
        await require('./purposeful-browser-helpers.cjs')(page);
        assert.match(await page.locator('h1').innerText(), /Lovely exploring/);
        await page.locator('#senBack').click();
        continue;
      }
      for (let r = 0; r < 3; r++) {
        const task = await page.evaluate(() => senState.task);
        if (task.mode === 'counter') {
          const n = task.answer[0];
          for (let x = 0; x < n; x++) await page.locator('#senAdd').click();
        } else if (task.mode === 'book') {
          for (let n = 1; n < task.pages.length; n++) {
            const at = await page.evaluate(() => senState.page);
            await page.locator(`[data-sen-next="${at % 2 ? 1 : 0}"]`).click();
          }
        } else if (task.mode === 'compose') {
          for (let n = 0; n < 3; n++) await page.locator(`[data-compose="${n}:0"]`).click();
        } else if (task.mode === 'order') {
          for (const id of task.answer) {
            const n = task.options.findIndex(o => o.id === id);
            await page.locator(`[data-sen-choice="${n}"]`).click();
          }
        } else {
          if (task.mode === 'place') await page.locator('#senPick').click();
          const n = task.mode === 'explore' ? 0 : task.options.findIndex(o => task.answer.includes(o.id));
          await page.locator(`[data-sen-choice="${n}"]`).click();
        }
        await page.locator('#senCheck').click();
        assert.equal(await page.locator('#senNext').count(), 1, `${key}/${i}/${r}`);
        if (i === 0 && r === 0) {
          await page.locator('#senObservation').locator('..').locator('summary').click();
          await page.locator('#senObservation').selectOption('supported');
        }
        await page.locator('#senNext').click();
      }
      assert.match(await page.locator('h1').innerText(), /Lovely exploring/);
      await page.locator('#senBack').click();
    }
    await page.locator('#senLibrary').click();
  }
  await page.reload();
  assert.equal(
    await page.evaluate(() =>
      Object.values(senProgress).reduce((n, c) => n + Object.values(c).filter(x => x.complete).length, 0)
    ),
    60
  );
  assert.equal(await page.evaluate(() => senProgress.language[0].records[0].observation), 'supported');
  assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem('spotmatch-v1'))[0].complete), true);
  assert.equal(
    await page.evaluate(() => JSON.parse(localStorage.getItem('spotmatch-learning-v1')).words[0].complete),
    true
  );
  // Retry and teaching help; wrong clicks are revisable and don't finish a task.
  await page.locator('[data-pathway="language"]').click();
  await page.locator('[data-sen-game="0"]').click();
  await page.locator('#senBegin').click();
  let wrong = await page.evaluate(() =>
    senState.task.options.findIndex(o => !senState.task.answer.includes(o.id))
  );
  await page.locator(`[data-sen-choice="${wrong}"]`).click();
  await page.locator('#senCheck').click();
  assert.equal(await page.locator('#senNext').count(), 0);
  assert.equal(await page.evaluate(() => senState.retries), 1);
  await page.locator('#senHelp').click();
  assert.equal(await page.locator('.hinted').count(), 1);
  await page.locator('#senBack').click();
  await page.locator('#senLibrary').click();
  // Mobile: every pathway page, real task layouts and larger-picture preference.
  for (const width of [360, 390, 768]) {
    await page.setViewportSize({ width, height: 844 });
    for (const key of ['language', 'dyslexia', 'autism', 'development', 'speech', 'motor']) {
      await page.locator(`[data-pathway="${key}"]`).click();
      await page.locator('#senAbout summary').click();
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        true,
        key + ' parent overflow'
      );
      if (key === 'motor') {
        await page.locator('#senLargerPictures').check();
      }
      await page.locator('#senAbout summary').click();
      for (const i of [0, 6, 9]) {
        await page.locator(`[data-sen-game="${i}"]`).click();
        await page.locator('#senBegin').click();
        assert.equal(
          await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
          true,
          `${key}/${i} overflow ${width}`
        );
        await page.locator('#senBack').click();
      }
      await page.locator('#senLibrary').click();
    }
  }
  // Keyboard controls: selected picture remains focused, then check and continue.
  await page.setViewportSize({ width: 1200, height: 900 });
  await page.locator('[data-pathway="motor"]').click();
  await page.locator('[data-sen-game="2"]').click();
  await page.locator('#senBegin').click();
  await page.locator('[data-pp-pipe="1"]').focus();
  const rotation = await page.evaluate(() => senState.play.pipes.find(p => p.cell === 1).r);
  await page.keyboard.press('Enter');
  assert.equal(await page.evaluate(() => senState.play.pipes.find(p => p.cell === 1).r), (rotation + 1) % 4);
  assert.equal(await page.evaluate(() => document.activeElement.dataset.ppPipe), '1');
  await page.locator('#senBack').click();
  await page.locator('#senLibrary').click();
  fs.mkdirSync(path.join(root, 'test-results'), { recursive: true });
  await page.setViewportSize({ width: 1200, height: 900 });
  await page
    .locator('#support-pathways')
    .screenshot({ path: path.join(root, 'test-results', 'support-pathways.png') });
  await page.locator('[data-pathway="autism"]').click();
  await page.locator('#senAbout summary').click();
  await page.screenshot({
    path: path.join(root, 'test-results', 'pathway-parent-guide.png'),
    fullPage: true
  });
  // Clearing new progress never clears the original courses.
  await page.locator('.sen-device summary').click();
  await page.locator('#senReset').click();
  assert.equal(await page.evaluate(() => Object.keys(senProgress).length), 0);
  assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem('spotmatch-v1'))[0].complete), true);
  assert.deepEqual(errors, []);
  console.log(
    JSON.stringify(
      {
        courses: 6,
        games: 60,
        rounds: 180,
        ...audit,
        mobileWidths: [360, 390, 768],
        keyboard: 'passed',
        progress: 'persisted; original preserved; separate reset',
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
