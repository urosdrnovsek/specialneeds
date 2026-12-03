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
  await page.goto('https://spot-match.test/?library=full&flow=manual', { waitUntil: 'load' });
  const audit = await page.evaluate(() => {
    let drawings = 0,
      tasks = 0;
    const parser = new DOMParser(),
      nounTargets = new Set();
    const syllables = {
      apple: 2,
      basket: 2,
      umbrella: 3,
      cup: 1,
      hat: 1,
      ball: 1,
      carrot: 2,
      banana: 3,
      tomato: 3,
      pencil: 2,
      rabbit: 2,
      elephant: 3,
      fish: 1,
      button: 2,
      dinosaur: 3,
      duck: 1,
      star: 1,
      sock: 1,
      leaf: 1,
      cake: 1,
      turtle: 2,
      cherry: 2,
      rocket: 2,
      butterfly: 3,
      potato: 3
    };
    const phonemes = {
      shoe: 2,
      key: 2,
      bee: 2,
      cup: 3,
      sun: 3,
      dog: 3,
      hat: 3,
      fish: 3,
      duck: 3,
      cake: 3,
      sock: 3,
      leaf: 3,
      bed: 3
    };
    const rhymes = {
      cat: 'at',
      hat: 'at',
      boat: 'oat',
      goat: 'oat',
      dog: 'og',
      log: 'og',
      fish: 'ish',
      dish: 'ish',
      mouse: 'ouse',
      house: 'ouse',
      fox: 'ox',
      box: 'ox',
      star: 'ar',
      car: 'ar',
      cup: 'up',
      sun: 'un',
      shoe: 'oo',
      leaf: 'eef',
      duck: 'uck',
      sock: 'ock',
      ball: 'all',
      bed: 'ed'
    };
    const first = {
      sun: 's',
      sock: 's',
      car: 'k',
      moon: 'm',
      ball: 'b',
      bed: 'b',
      goat: 'g',
      cup: 'k',
      coat: 'k',
      dog: 'd',
      shoe: 'sh',
      fish: 'f',
      fox: 'f',
      duck: 'd',
      cake: 'k',
      pencil: 'p',
      potato: 'p',
      leaf: 'l',
      turtle: 't',
      tree: 't',
      bee: 'b',
      log: 'l'
    };
    const last = {
      hat: 't',
      boat: 't',
      sun: 'n',
      shoe: 'oo',
      dog: 'g',
      log: 'g',
      cup: 'p',
      moon: 'n',
      bed: 'd',
      fish: 'sh',
      brush: 'sh',
      duck: 'k',
      book: 'k',
      leaf: 'f',
      scarf: 'f',
      cake: 'k',
      sock: 'k',
      bird: 'd',
      coat: 't'
    };
    function check(svg) {
      if (parser.parseFromString(svg, 'image/svg+xml').querySelector('parsererror'))
        throw new Error('Invalid SVG');
      drawings++;
    }
    for (const id of Object.keys(objectPictures)) for (const v of [0, 1, 2, 3]) check(pictureIcon(id, v));
    for (let seed = 0; seed < 3; seed++)
      for (const key of ['words', 'sentences', 'sounds'])
        for (let i = 0; i < 20; i++)
          for (let r = 0; r < 3; r++) {
            const t = makeAdultTask(key, i, r, seed),
              svgs = t.options.map(o => adultPicture(o.picture, r));
            if (new Set(svgs).size !== svgs.length) throw new Error(`Duplicate ${key}/${i}/${r}/${seed}`);
            svgs.forEach(check);
            t.reference.forEach(p => check(adultPicture(p, r)));
            if (key === 'words' && i < 5) nounTargets.add(t.options.find(o => o.id === 'answer').picture);
            if (key === 'sounds') {
              const d = soundCourseGames[i],
                mode = d.mode === 'review' ? ['phonemeblend', 'phonemes', 'final'][r] : d.mode,
                a = t.soundItem;
              if (mode === 'syllables' && syllables[a[0]] !== t.answer[0])
                throw new Error('Syllable mismatch');
              if (mode === 'phonemes' && phonemes[a[0]] !== t.answer[0]) throw new Error('Phoneme mismatch');
              if (mode === 'syllablechoice' && syllables[a[0]] !== 1) throw new Error('One-beat mismatch');
              if (mode === 'phonemeblend' && phonemes[a[0]] !== a[1].split('·').length)
                throw new Error('Blending mismatch: ' + a[0]);
              if (mode === 'initialmatch' && first[a[0]] !== first[a[1]])
                throw new Error('Initial match mismatch');
              if (mode === 'initialodd' && (first[a[0]] !== first[a[1]] || first[a[0]] === first[a[2]]))
                throw new Error('Initial outsider mismatch');
              if (mode === 'finalmatch' && last[a[0]] !== last[a[1]]) throw new Error('Final match mismatch');
              if (mode === 'rhyme' && rhymes[a[0]] !== rhymes[a[1]]) throw new Error('Rhyme mismatch');
              if (mode === 'rhymeodd' && (rhymes[a[0]] !== rhymes[a[1]] || rhymes[a[0]] === rhymes[a[2]]))
                throw new Error('Rhyme outsider mismatch');
              if (mode === 'rhymeyes' && (rhymes[a[0]] === rhymes[a[1]]) !== a[2])
                throw new Error('Rhyme judgment mismatch');
            }
            tasks++;
          }
    const shapeSet = new Set();
    const prior = sessionSeed;
    for (let s = 0; s < 8; s++) {
      sessionSeed = s;
      shapeSet.add(lessonData(0, 0).target.shape);
      check(art(lessonData(0, 0).target));
    }
    sessionSeed = prior;
    if (learnPicture({ scene: 0, stage: 0 }) === learnPicture({ scene: 0, stage: 2 }))
      throw new Error('First sequence placeholder');
    if (learnPicture({ story: 0, stage: 0 }) === learnPicture({ story: 0, stage: 3 }))
      throw new Error('First story placeholder');
    return {
      drawings,
      tasks,
      nounTargets: nounTargets.size,
      visualShapes: shapeSet.size,
      objectDrawings: Object.keys(objectPictures).length
    };
  });
  assert.equal(audit.nounTargets, 45);
  assert.equal(audit.visualShapes, 8);
  // Replay each naming activity: the target set changes, not just its color or position.
  await page.locator('[data-course="words"]').click();
  const seen = new Set();
  for (let g = 0; g < 5; g++)
    for (let replay = 0; replay < 3; replay++) {
      await page.locator(`[data-learning-game="${g}"]`).click();
      await page.locator('#adultBegin').click();
      for (let r = 0; r < 3; r++) {
        const target = await page.evaluate(() => adultState.options.find(o => o.id === 'answer').picture);
        seen.add(target);
        const i = await page.evaluate(() => adultState.options.findIndex(o => o.id === 'answer'));
        await page.locator(`[data-adult-choice="${i}"]`).click();
        await page.locator('#adultNext').click();
      }
      await page.locator('#learningBack').click();
    }
  assert.equal(seen.size, 45);
  await page.locator('#toLibrary').click();
  await page.locator('[data-course="sounds"]').click();
  await page.evaluate(() => {
    pictureVisits['sounds:0'] = 1;
  });
  await page.locator('[data-learning-game="0"]').click();
  await page.locator('#adultBegin').click();
  assert.match(await page.locator('.play-invitation').innerText(), /pencil/);
  for (let r = 0; r < 3; r++) {
    const count = await page.evaluate(() => adultState.answer[0]);
    for (let n = 0; n < count; n++) await page.locator('#adultAdd').click();
    await page.locator('#adultCheck').click();
    await page.locator('#adultNext').click();
  }
  await page.locator('#learningBack').click();
  await page.reload();
  await page.locator('[data-course="sounds"]').click();
  await page.locator('[data-learning-game="0"]').click();
  await page.locator('#adultBegin').click();
  assert.match(await page.locator('.play-invitation').innerText(), /fish/);
  assert.equal(await page.evaluate(() => adultState.answer[0]), 1);
  await page.locator('#libraryNav').click();
  // A recognizable spoon is used in the actual mobile activity.
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('[data-course="words"]').click();
  await page.evaluate(() => {
    pictureVisits['words:0'] = 0;
  });
  await page.locator('[data-learning-game="0"]').click();
  await page.locator('#adultBegin').click();
  let target = await page.evaluate(() => adultState.options.findIndex(o => o.id === 'answer'));
  await page.locator(`[data-adult-choice="${target}"]`).click();
  await page.locator('#adultNext').click();
  assert.equal((await page.locator('svg[data-picture="spoon"]').count()) > 0, true);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  await page.screenshot({ path: path.join(results, 'clear-spoon-mobile.png'), fullPage: true });
  assert.deepEqual(errors, []);
  console.log(
    JSON.stringify(
      {
        ...audit,
        replayNounTargets: seen.size,
        persistentVariety: 'passed',
        soundExamples: 'checked',
        firstStoryAndSequence: 'distinct pictures',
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
