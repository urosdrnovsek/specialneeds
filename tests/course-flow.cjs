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

  await page.clock.install();
  await page.clock.pauseAt(new Date());
  // The Up next card between automatic activities is modal; an adult starts the next one at once.
  async function startNext() {
    if (await page.locator('#upNextGo').count()) await page.locator('#upNextGo').tap();
  }
  async function settle() {
    await page.clock.runFor(40);
    await startNext();
  }
  async function right() {
    await startNext();
    const i = await page.evaluate(() => current.choices.findIndex(c => c.match));
    await page.locator(`[data-choice="${i}"]`).tap();
  }
  assert.equal(await page.locator('[data-support]').count(), 8);
  // The home toggle was replaced by the Courses page: open the course from its card.
  await page.locator('#studioNav a[href="#courses"]').tap();
  await page.locator('#studioResults a[href="#course/matching"]').first().tap();
  await page.locator('#skillBegin').tap();
  assert.equal(await page.evaluate(() => skillContext.courseId), 'matching');
  await settle();
  // Play mode: teaching notes and navigation wait behind the labelled grown-up control.
  assert.equal(await page.locator('#coursePurpose').isVisible(), false);
  assert.equal(await page.locator('#studioNav').isVisible(), false);
  await page.locator('#dsAdultToggle').tap();
  await settle();
  assert.equal(await page.locator('#dsAdultToggle').getAttribute('aria-expanded'), 'true');
  assert.equal(await page.locator('#coursePurpose').isVisible(), true);
  assert.match(await page.locator('#coursePurpose').innerText(), /Why we’re playing/);
  await page.locator('#dsAdultToggle').tap();
  await settle();
  // Exact reported exercise: wrong stays, correct celebrates then opens a different exercise.
  await page.evaluate(() => skillLaunch('matching', 1));
  await settle();
  assert.equal(await page.locator('h1').innerText(), 'Shape spotter');
  const wrong = await page.evaluate(() => current.choices.findIndex(c => !c.match));
  await page.locator(`[data-choice="${wrong}"]`).tap();
  await page.clock.runFor(1500);
  assert.equal(await page.evaluate(() => skillContext.index), 1);
  await right();
  await settle();
  assert.match(await page.locator('.feedback').innerText(), /Well done/);
  await page.clock.runFor(750);
  assert.equal(await page.evaluate(() => skillContext.index), 2);
  assert.equal(await page.locator('h1').innerText(), 'Color collector');
  assert.equal(await page.locator('#again,#continue,#skillNextActivity,.completion-stat').count(), 0);
  assert.match(await page.locator('#coursePurpose').innerText(), /color/);
  // Opening the same original game directly still joins its guided path and explains the goal.
  await page.evaluate(() => {
    skillContext = null;
    prLibraryMode = true;
    intro(1);
    document.querySelector('#begin').click();
  });
  await settle();
  assert.equal(
    await page.locator('#coursePurpose').count(),
    1,
    'the goal is kept behind the grown-up control'
  );
  assert.equal(await page.evaluate(() => skillContext.courseId), 'matching');
  await right();
  await page.clock.runFor(750);
  assert.equal(await page.evaluate(() => skillContext.index), 2);
  // An automatic move shows the Up next card first: what was finished, what comes next, Start now and Wait.
  assert.equal(await page.locator('#upNext[role=dialog]').count(), 1);
  assert.match(await page.locator('#upNext').innerText(), /finished[\s\S]*Next: /);
  await page.locator('#upNextGo').tap();
  assert.equal(await page.locator('#upNext').count(), 0);
  // Pausing holds a correct answer; resuming advances exactly once.
  await page.locator('#coursePause').tap();
  await right();
  await page.clock.runFor(2000);
  assert.equal(await page.evaluate(() => skillContext.index), 2);
  await page.locator('#coursePause').tap();
  await page.clock.runFor(750);
  assert.equal(await page.evaluate(() => skillContext.index), 3);
  await page.clock.runFor(2000);
  assert.equal(await page.evaluate(() => skillContext.index), 3);
  // A full six-activity course, including sorting and face-up pairs, has no completion gate.
  await page.evaluate(() => skillLaunch('matching', 0));
  await settle();
  for (let step = 0; step < 6; step++) {
    assert.equal(await page.evaluate(() => skillContext.index), step);
    await startNext();
    const g = await page.evaluate(() => game);
    if (g < 20) await right();
    else if (g === 20) {
      for (let n = 0; n < 4; n++) {
        const i = await page.evaluate(() => current.homes.indexOf(current.tokens[current.position].shape));
        await page.locator(`[data-home="${i}"]`).tap();
      }
    } else {
      const pairs = await page.evaluate(() =>
        [0, 1, 2].map(p => current.cards.flatMap((c, i) => (c.pair === p ? [i] : [])))
      );
      for (const pair of pairs) for (const i of pair) await page.locator(`[data-pair="${i}"]`).tap();
    }
    await page.clock.runFor(800);
    if (step < 5) {
      assert.equal(await page.evaluate(() => skillContext.index), step + 1);
      assert.equal(await page.locator('#again,#continue,.completion-stat').count(), 0);
    } else assert.equal(await page.locator('.course-finished').count(), 1);
  }
  assert.equal(await page.evaluate(() => Object.keys(skillNotes.matching.activities).length), 6);
  await page.locator('#courseFinishedHome').tap();
  assert.equal(await page.locator('[data-support]').count(), 8);
  assert.equal(
    await page.locator('#homeStartCourse').count(),
    0,
    'completed course is not offered as unfinished'
  );
  // Keyboard focus is restored to the next activity heading, and browser Back returns to the course.
  await page.evaluate(() => skillCourse('matching'));
  await page.locator('#skillBegin').tap();
  await settle();
  const i = await page.evaluate(() => current.choices.findIndex(c => c.match));
  await page.locator(`[data-choice="${i}"]`).focus();
  await page.keyboard.press('Enter');
  await page.clock.runFor(750);
  // Keyboard focus goes to the Up next card's Start button, then to the new activity's heading.
  assert.equal(await page.evaluate(() => document.activeElement.id), 'upNextGo');
  await page.keyboard.press('Enter');
  assert.equal(await page.evaluate(() => document.activeElement.tagName), 'H1');
  await page.goBack();
  assert.equal(await page.locator('#skillBegin').count(), 1);
  // World puzzles, vocabulary choices, and support exercises continue through the same course flow.
  await page.evaluate(() => skillLaunch('picture-adventures', 1));
  await settle();
  for (const p of [0, 1, 2, 3]) await drag(`[data-world-piece="${p}"]`, `[data-world-slot="${p}"]`);
  await page.clock.runFor(1300);
  assert.equal(await page.evaluate(() => skillContext.index), 2);
  assert.equal(await page.evaluate(() => worldState.mode), 'pack');
  assert.equal(await page.locator('.world-completion').count(), 0);
  await page.evaluate(() => skillLaunch('everyday-word-pictures', 1));
  await settle();
  const target = await page.evaluate(() => vocabularyState.target);
  await page.locator(`[data-vocab-choice="${target}"]`).tap();
  await page.clock.runFor(1200);
  assert.equal(await page.evaluate(() => skillContext.index), 2);
  assert.equal(await page.evaluate(() => vocabularyState.mode), 'collect');
  assert.equal(await page.locator('.vocabulary-completion').count(), 0);
  // Activity 0 became the shared Anywhere Adventure Bus; activity 1 ("Hear It, Find It") is a picture
  // choice with an answer. Answer each round by tapping until the course moves on by itself.
  await page.evaluate(() => skillLaunch('communicate', 1));
  await settle();
  for (let round = 0; round < 6 && (await page.evaluate(() => skillContext.index)) === 1; round++) {
    const right = await page.evaluate(() =>
      senState.task.options.findIndex(o => senState.task.answer.includes(o.id))
    );
    await page.locator(`[data-sen-choice="${right}"]`).tap();
    await page.clock.runFor(1500);
    await settle();
  }
  assert.equal(await page.evaluate(() => skillContext.index), 2);
  assert.equal(
    await page.locator('#quickChosenTopic').count(),
    0,
    'old preference picture must not appear in new game'
  );
  // Remaining engines: noun recognition, event order, focus, construction, and self-paced relaxation.
  await page.evaluate(() => skillLaunch('vocabulary', 0));
  await settle();
  const noun = await page.evaluate(() => adultState.options.findIndex(o => adultState.answer.includes(o.id)));
  await page.locator(`[data-adult-choice="${noun}"]`).tap();
  await page.clock.runFor(800);
  assert.equal(await page.evaluate(() => skillContext.index), 1);
  assert.equal(await page.locator('#adultAgain').count(), 0);
  await page.evaluate(() => skillLaunch('routines', 2));
  await settle();
  const answers = await page.evaluate(() =>
    learningState.answer.map(id => learningState.options.findIndex(o => o.id === id))
  );
  for (const i of answers) await page.locator(`[data-learning-choice="${i}"]`).tap();
  await page.clock.runFor(800);
  assert.equal(await page.evaluate(() => skillContext.index), 3);
  assert.equal(await page.locator('#learningAgain').count(), 0);
  await page.evaluate(() => skillLaunch('goal', 0));
  await settle();
  const focus = await page.evaluate(() => focusState.task.answer[0]);
  await page.locator(`[data-focus-choice="${focus}"]`).tap();
  await page.clock.runFor(800);
  assert.equal(await page.evaluate(() => skillContext.index), 1);
  await page.evaluate(() => skillLaunch('build', 0));
  await settle();
  await page.locator('#prTurn').tap();
  for (let i = 0; i < 3; i++) await page.locator(`[data-pr-plank="${i}"]`).tap();
  await page.clock.runFor(1700);
  assert.equal(await page.evaluate(() => skillContext.index), 1);
  assert.equal(await page.locator('#prReplay').count(), 0);
  await page.evaluate(() => skillLaunch('comfort', 0));
  await settle();
  await page.clock.runFor(2000);
  assert.equal(await page.evaluate(() => skillContext.index), 0, 'rest stays self-paced');
  await page.locator('#calmFinish').tap();
  await settle();
  assert.equal(await page.evaluate(() => skillContext.index), 1);
  await page.evaluate(() => skillLaunch('everyday-word-pictures', 1));
  await settle();
  await page.locator('#coursePause').tap();
  const pausedWord = await page.evaluate(() => vocabularyState.target);
  await page.locator(`[data-vocab-choice="${pausedWord}"]`).tap();
  await page.clock.runFor(1800);
  assert.equal(await page.evaluate(() => skillContext.index), 1);
  await page.locator('#coursePause').tap();
  await settle();
  assert.equal(await page.evaluate(() => skillContext.index), 2);
  // Stop during success feedback cancels future navigation.
  await page.evaluate(() => skillLaunch('matching', 1));
  await settle();
  await right();
  await page.locator('#courseStop').tap();
  await page.clock.runFor(2000);
  assert.equal(await page.locator('#skillBegin').count(), 1);
  assert.equal(await page.evaluate(() => skillContext.index), null);
  // Paused completion in a picture puzzle resumes without becoming stuck.
  await page.evaluate(() => skillLaunch('picture-adventures', 1));
  await settle();
  await page.locator('#coursePause').tap();
  for (const p of [0, 1, 2, 3]) {
    await page.locator(`[data-world-piece="${p}"]`).tap();
    await page.locator(`[data-world-slot="${p}"]`).tap();
  }
  await page.clock.runFor(2000);
  assert.equal(await page.evaluate(() => skillContext.index), 1);
  await page.locator('#coursePause').tap();
  await settle();
  assert.equal(await page.evaluate(() => skillContext.index), 2);
  await page.locator('#courseStop').tap();
  // The legacy header button was replaced by the main navigation.
  await page.locator('#studioNav a[href="#support"]').tap();
  for (const width of [360, 390, 768]) {
    await page.setViewportSize({ width, height: 844 });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: path.join(root, 'test-results', 'guided-home-mobile.png'), fullPage: true });
  await page.evaluate(() => skillLaunch('matching', 1));
  await settle();
  await page.screenshot({
    path: path.join(root, 'test-results', 'shape-spotter-flow-mobile.png'),
    fullPage: true
  });
  assert.deepEqual(errors, []);
  console.log(
    JSON.stringify({
      shapeSpotter: 'correct -> encouragement -> next exercise without menu',
      fullCourse: 'six activities including sorting and pairs',
      crossEngine: [
        'visual',
        'adult nouns',
        'event order',
        'support',
        'focus',
        'calm',
        'construction',
        'pictures',
        'vocabulary'
      ],
      whyVisible: true,
      pauseResume: 'holds and continues once',
      stop: 'cancels navigation',
      keyboard: 'focus restored',
      browserBack: 'course overview',
      pageErrors: errors
    })
  );
  await browser.close();
})().catch(e => {
  console.error(e);
  process.exit(1);
});
