// The new entrance app (dist/index.html, built from src/): the welcome circle, a planned session with
// every activity, the help ladder and its records, tap / drag / keyboard / switch play, the grown-ups
// area, the parent lock, legacy links, blocked and corrupt storage, and axe checks.
//   node tests/next-browser.cjs
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const axe = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const types = {
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
  '.webmanifest': 'application/manifest+json'
};
const KEY = 'spotmatch-next-v1';
const RETIRED = [
  'Make Something Happen',
  'Meet a New Word',
  'My Favourite Adventure',
  'Choose Our Activity',
  'Show Me Your Choice',
  'Describe Without Saying',
  'Choose Your Adventure',
  'Comfortable Controls',
  'Direct the Adventure'
];

function state(child = {}, goals = null) {
  return {
    version: 1,
    child: {
      name: 'Maja',
      access: 'touch',
      voice: false,
      sounds: false,
      rate: 0.9,
      calm: false,
      help: 'least',
      rewards: ['bubbles'],
      activities: 1,
      taught: 'satpinmdgockeurhbfl'.split(''),
      lock: false,
      setUp: true,
      ...child
    },
    goals: (goals || ['know-things']).map(id => ({ id, on: true, targets: null, learned: [] })),
    trials: [],
    sessions: [],
    real: {}
  };
}

(async () => {
  const browser = await chromium.launch({
    ...(process.env.CHROMIUM_PATH
      ? { executablePath: process.env.CHROMIUM_PATH }
      : fs.existsSync('/usr/bin/chromium')
        ? { executablePath: '/usr/bin/chromium' }
        : fs.existsSync('/opt/pw-browsers/chromium')
          ? { executablePath: '/opt/pw-browsers/chromium' }
          : {}),
    headless: true
  });
  async function open(
    hash = '#/',
    {
      seed = null,
      raw = null,
      blocked = false,
      viewport = { width: 1100, height: 820 },
      failPictures = {}
    } = {}
  ) {
    const context = await browser.newContext({ viewport, reducedMotion: 'reduce' });
    // Finished scenes stay up as long as a child needs to look (also with reduced motion); the suite
    // shortens those pauses to a quarter so it plays through quickly. Tests of the pause set it to 1.
    await context.addInitScript(() => (window.__pace = 0.25));
    const page = await context.newPage();
    page.setDefaultTimeout(8000);
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.route('https://spot-match.test/**', r => {
      const url = new URL(r.request().url()),
        n = url.pathname.slice(1) || 'index.html';
      const word = path.basename(n, '.svg');
      // A picture set to fail 'once' fails its first load and loads on the app's retry (?again=1);
      // 'always' fails every time. Decided per request, not by a shared count, so it does not depend on
      // how many images show the same picture or whether the browser merges identical requests.
      const fail = n.includes('vocabulary/pictures/') && failPictures[word];
      if (fail === 'always' || (fail === 'once' && !url.searchParams.has('again'))) return r.abort('failed');
      return r.fulfill({
        contentType: types[path.extname(n)] || 'text/html',
        body: fs.readFileSync(path.join(root, 'dist', n))
      });
    });
    await page.addInitScript(
      ([key, value, rawValue, block]) => {
        if (block) {
          const fail = () => {
            throw new DOMException('Blocked', 'SecurityError');
          };
          Storage.prototype.getItem = fail;
          Storage.prototype.setItem = fail;
          Storage.prototype.removeItem = fail;
          return;
        }
        if (sessionStorage.getItem('seeded')) return;
        sessionStorage.setItem('seeded', '1');
        if (rawValue !== null) localStorage.setItem(key, rawValue);
        else if (value) localStorage.setItem(key, JSON.stringify(value));
      },
      [KEY, seed, raw, blocked]
    );
    await page.goto('https://spot-match.test/' + hash);
    return { context, page, errors };
  }
  const saved = page => page.evaluate(k => JSON.parse(AppStorage.getItem(k)), KEY);
  async function axeCheck(page, label) {
    await page.addScriptTag({ content: axe });
    const result = await page.evaluate(() => axe.run(document, { runOnly: ['wcag2a', 'wcag2aa'] }));
    assert.deepEqual(
      result.violations.map(v => `${label}: ${v.id} ${v.nodes[0]?.target}`),
      [],
      label
    );
  }
  /** Clicks if the button is still there. Screens move on by themselves (the "Next" card after a
   * moment, a new round after praise), so a button can vanish mid-click: that is not a failure. */
  async function tap(locator, options = {}) {
    try {
      await locator.click({ timeout: 2000, ...options });
    } catch (error) {
      if (error.name !== 'TimeoutError') throw error;
    }
  }
  /** Plays until the end screen by following the help glow (each turn: Help, then the glowing choice). */
  async function playThrough(page) {
    for (let step = 0; step < 700; step++) {
      if (await page.locator('.end').count()) return;
      if (await page.locator('[data-act="startNext"]').count()) {
        await tap(page.locator('[data-act="startNext"]'));
        continue;
      }
      if (await page.locator('.choose-reward').count()) {
        await tap(page.locator('[data-act="reward"]').first());
        continue;
      }
      if (await page.locator('.reward-screen').count()) {
        await tap(page.locator('[data-act="allDone"]'));
        continue;
      }
      const glow = page.locator('.stage .help-glow');
      if (await glow.count()) {
        // What the help points at can be reached with Tab and used with Enter, not only tapped.
        const kb = await glow
          .first()
          .evaluate(
            e =>
              !e.closest('[inert],[aria-hidden="true"]') &&
              e.matches('button:not([disabled]), [tabindex]:not([tabindex="-1"]), a[href], input, select')
          );
        assert(
          kb,
          'keyboard can reach the help target: ' +
            (await glow.first().evaluate(e => e.outerHTML.slice(0, 160)))
        );
        await tap(glow.first(), { force: true });
        await page.waitForTimeout(80);
        continue;
      }
      const help = page.locator('[data-act="help"]:not([disabled])');
      if (await help.count()) await tap(help.first());
      else await page.waitForTimeout(250);
    }
    throw Error('The session did not finish: ' + (await page.locator('#root').innerHTML()).slice(0, 1500));
  }

  // 1. The welcome circle: eight friends, greetings, the party, Play.
  {
    const { context, page, errors } = await open('#/', { seed: state() });
    assert.equal(await page.locator('.ring-kid').count(), 8);
    assert.equal(await page.locator('h1').innerText(), 'Circle of friends');
    const kids = page.locator('.ring-kid');
    for (let i = 0; i < 8; i++) await kids.nth(i).click();
    assert.match(await page.locator('.kid-bubble').innerText(), /Everyone is here/);
    // The offer card never covers a friend in the circle, at any window size.
    for (const size of [
      { width: 1100, height: 820 },
      { width: 1280, height: 800 },
      { width: 1440, height: 900 },
      { width: 820, height: 1180 }
    ]) {
      await page.setViewportSize(size);
      await page.waitForTimeout(300); // let the layout settle after the resize
      const overlap = await page.evaluate(() => {
        const card = document.querySelector('.offer-card')?.getBoundingClientRect();
        if (!card) return [];
        return [...document.querySelectorAll('.ring-kid')]
          .filter(k => {
            const r = k.getBoundingClientRect();
            const gap = 12; // a clear gap, so slightly different fonts elsewhere cannot make them touch
            return (
              r.left < card.right + gap &&
              r.right > card.left - gap &&
              r.top < card.bottom + gap &&
              r.bottom > card.top - gap
            );
          })
          .map(k => k.dataset.arg);
      });
      assert.deepEqual(overlap, [], `offer card covers ${overlap} at ${size.width}x${size.height}`);
    }
    await page.setViewportSize({ width: 1100, height: 820 });
    await page.waitForSelector('.ring.party');
    await axeCheck(page, 'entrance');
    const body = await page.locator('body').innerText();
    for (const name of RETIRED) assert(!body.includes(name), name);
    await page.click('[data-act="play"]');
    await page.waitForSelector('.play.task');
    assert.equal(await page.locator('.schedule .sched').count(), 2, 'one activity and the treat');
    await axeCheck(page, 'play');
    assert.deepEqual(errors, []);
    await context.close();
  }

  // 1b. Each friend tells what is hard for them at school and offers games that help with it;
  // playing them counts as practice with that friend.
  {
    const { context, page, errors } = await open('#/', { seed: state() });
    await page.click('[data-act="kid"][data-arg="lily"]');
    assert.match(
      await page.locator('.offer-card').innerText(),
      /At school:.*looking around.*Star hunt.*Teddy says/s
    );
    await page.click('[data-act="kid"][data-arg="ava"]');
    assert.match(await page.locator('.offer-card').innerText(), /maths.*Ava’s games.*Ten-frame/s);
    await page.click('[data-act="kid"][data-arg="leo"]');
    const offer = page.locator('[data-act="withKid"]');
    assert.equal(await offer.getAttribute('data-arg'), 'leo');
    assert.match(await offer.innerText(), /Play all with Leo/);
    assert.deepEqual(await page.locator('.offer-game > span:not([aria-hidden])').allInnerTexts(), [
      'What could I say?',
      'The Kindness Café',
      'Where will Teddy look?',
      'My turn, your turn',
      'Catch!',
      'How do they feel?',
      'Catch the clue',
      'Body clues'
    ]);
    // The ball flies to the friend who was tapped and stays in their hands.
    await page.waitForTimeout(100);
    const ball = await page.locator('.ball').boundingBox(),
      leo = await page.locator('[data-act="kid"][data-arg="leo"]').boundingBox();
    assert(ball.x > leo.x - 5 && ball.x + ball.width < leo.x + leo.width + 5, 'the ball is with Leo');
    assert.match(await page.locator('.motto').innerText(), /We are all different/);
    await offer.click();
    await page.waitForSelector('.play.task[data-template="social"]');
    assert.match(await page.locator('.buddy').innerText(), /Leo/);
    await playThrough(page);
    const s = await saved(page);
    assert.deepEqual(
      [...new Set(s.trials.map(t => t.g))],
      [
        'social-words',
        'kind-cafe',
        'teddy-look',
        'take-turns',
        'catch-names',
        'feelings',
        'catch-clues',
        'body-clues'
      ]
    );
    assert.equal(s.sessions[0].k, 'leo');
    assert.deepEqual(errors, []);
    await context.close();
  }

  // 1e. Round 11: the friend's card starts any one game straight away; hovering a friend says what their
  // games practise; the voice can be switched off for a grown-up who reads aloud; age groups.
  {
    const { context, page, errors } = await open('#/', { seed: state({ voice: true, voiceChosen: true }) });
    // Every friend carries a short line about what their games practise (in the bubble and the label).
    const gains = await page.locator('.ring-kid .kid-gain').allInnerTexts();
    assert.equal(gains.length, 8);
    assert(
      gains.every(g => /Practise/.test(g)),
      'every friend says what the games practise'
    );
    assert.match(await page.locator('.ring-kid[data-arg="sam"]').getAttribute('aria-label'), /calming down/);
    await page.hover('.ring-kid[data-arg="sam"]');
    await page.waitForTimeout(400);
    assert.equal(
      await page.locator('.ring-kid[data-arg="sam"] .kid-gain').evaluate(e => getComputedStyle(e).opacity),
      '1',
      'the bubble shows on hover'
    );
    // Voice switch on the circle: off, and the setting is saved.
    await page.click('.entrance-top [data-act="voiceSwitch"]');
    assert.equal((await saved(page)).child.voice, false);
    assert.equal(
      await page.locator('.entrance-top [data-act="voiceSwitch"]').getAttribute('aria-pressed'),
      'false'
    );
    // Age groups: the choice is saved and the friend's card stays open.
    await page.click('[data-act="kid"][data-arg="lily"]');
    await page.click('.age-btn[data-arg="8-12"]');
    assert.equal((await saved(page)).child.band, '8-12');
    assert.equal(await page.locator('.offer-card').count(), 1);
    // A friend's single game (her own 8–12 game now): one tap starts just that game.
    await page.click('.offer-game[data-arg="lily/signal-scan"]');
    await page.waitForSelector('.play.task[data-template="scanner"]');
    assert.match(page.url(), /#\/with\/lily\/signal-scan$/);
    assert.equal(
      await page.locator('.schedule .sched:not(.reward-step)').count(),
      1,
      'only the chosen game is planned'
    );
    // Voice switch in the game: on again, then off with a note for the grown-up.
    await page.click('.play [data-act="voiceSwitch"]');
    assert.equal((await saved(page)).child.voice, true);
    await page.click('.play [data-act="voiceSwitch"]');
    assert.equal((await saved(page)).child.voice, false);
    assert.match(await page.locator('.say-caption').innerText(), /A grown-up can read the words aloud/);
    await playThrough(page);
    const s = await saved(page);
    assert.deepEqual([...new Set(s.trials.map(t => t.g))], ['signal-scan']);
    assert.deepEqual(errors, []);
    await context.close();
  }
  // 1f. Pictures for every choice: a comic under each thing to say, big picture cards on the thermometer.
  {
    const { context, page, errors } = await open('#/try/social-words', { seed: state() });
    await page.waitForSelector('.social-choice');
    assert.equal(await page.locator('.social-choice svg.choice-pic').count(), 3);
    await page.goto('https://spot-match.test/#/try/feelings-scale');
    await page.waitForSelector('[data-act="rate"]');
    await page.click('[data-act="rate"][data-arg="4"]');
    await page.waitForSelector('.thermo-card');
    assert.equal(await page.locator('.thermo-card svg.cope-pic').count(), 4);
    assert.deepEqual(errors, []);
    await context.close();
  }
  // 1g. Older age groups: their own stories and harder versions, and every game can still be finished.
  {
    const older = [
      'social-words',
      'feelings-scale',
      'count-5',
      'count-10',
      'patterns',
      'pairs',
      'catch-names'
    ];
    for (const band of ['5-8', '8-12']) {
      const { context, page, errors } = await open('#/', {
        seed: state({ activities: older.length, band }, older)
      });
      await page.click('[data-act="play"]');
      await page.waitForSelector('.play.task');
      const seen = new Set();
      for (let step = 0; step < 900 && !(await page.locator('.end').count()); step++) {
        const tpl = await page
          .locator('.play.task')
          .getAttribute('data-template')
          .catch(() => null);
        if (tpl === 'count' && (await page.locator('.count-bag').count())) seen.add('count-on');
        if (tpl === 'count' && (await page.locator('.count-sum').count())) seen.add('sum');
        if (tpl === 'social') {
          const story = await page
            .locator('.social-story')
            .first()
            .textContent()
            .catch(() => '');
          if (/board game|tag|new at school|class project/.test(story)) seen.add('older-story');
        }
        if (tpl === 'thermo') {
          const text = await page
            .locator('.thermo-text')
            .textContent()
            .catch(() => '');
          if (/whole class|not picked|spelling test|group chat|homework/.test(text)) seen.add('older-worry');
        }
        if (await page.locator('[data-act="startNext"]').count())
          await tap(page.locator('[data-act="startNext"]'));
        else if (await page.locator('.choose-reward').count())
          await tap(page.locator('[data-act="reward"]').first());
        else if (await page.locator('.reward-screen').count())
          await tap(page.locator('[data-act="allDone"]'));
        else if (await page.locator('.stage .help-glow').count()) {
          await tap(page.locator('.stage .help-glow').first(), { force: true });
          await page.waitForTimeout(80);
        } else if (await page.locator('[data-act="help"]:not([disabled])').count())
          await tap(page.locator('[data-act="help"]:not([disabled])').first());
        else await page.waitForTimeout(250);
      }
      assert(await page.locator('.end').count(), band + ': the session finished');
      const s = await saved(page);
      assert.deepEqual([...new Set(s.trials.map(t => t.g))].sort(), [...older].sort());
      assert(s.trials.every(t => t.ok));
      // Older children see counting on (5–8) or a missing number (8–12), and their own stories.
      assert(seen.has(band === '8-12' ? 'sum' : 'count-on'), band + ': counting on or adding');
      // Stories and worries come from the age group's own lists.
      const OLDER = {
        '5-8': {
          social: ['join', 'fall', 'bump', 'lose', 'rules', 'drawing'],
          worry: ['alarm', 'lose', 'left', 'test', 'spill', 'new']
        },
        '8-12': {
          social: ['lose', 'rules', 'newkid', 'group', 'fall', 'bump'],
          worry: ['lose', 'left', 'test', 'chat', 'mistake', 'alarm']
        }
      }[band];
      const xs = g => s.trials.filter(t => t.g === g).map(t => t.x);
      assert(
        xs('social-words').every(x => OLDER.social.includes(x)),
        band + ': social stories for the age'
      );
      assert(
        xs('feelings-scale').every(x => OLDER.worry.includes(x)),
        band + ': worries for the age'
      );
      if (band === '8-12')
        assert(seen.has('older-story') && seen.has('older-worry'), 'older stories were shown');
      const trialTargets = s.trials.filter(t => t.g === 'count-5').map(t => t.x);
      assert(
        trialTargets.every(x => x.includes('+')),
        band + ': count targets are counting-on sums'
      );
      assert.deepEqual(errors, []);
      await context.close();
    }
  }

  async function dragTo(page, from, to) {
    const a = await page.locator(from).first().boundingBox(),
      b = await page.locator(to).first().boundingBox();
    await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2);
    await page.mouse.down();
    await page.mouse.move(a.x + a.width / 2 + 20, a.y + a.height / 2 + 20, { steps: 4 });
    await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 8 });
    await page.mouse.up();
  }
  const caption = page => page.locator('.say-caption').innerText();

  {
    // The child can say "not this one" from the break card: that turn is left out (not counted as wrong
    // or as a break), the game goes on with a different one, and the grown-up sees it in the record.
    // Afterwards a grown-up can mark the turn just finished as done together.
    const seed = state({ band: '3-5', help: 'errorless' }, ['know-food', 'know-animals']);
    seed.child.activities = 2;
    const { context, page, errors } = await open('#/play', { seed });
    await page.evaluate(() => (window.__pace = 50));
    await page.waitForSelector('.stage .help-glow');
    const tokens = () => page.locator('.tokens').getAttribute('aria-label');
    const t0 = await tokens();
    const n0 = Number(t0.match(/of (\d+)/)[1]);
    await page.click('[data-act="pause"]');
    await page.waitForSelector('.break [data-act="decline"]');
    await page.click('.break [data-act="decline"]');
    await page.waitForSelector('.break', { state: 'detached' });
    assert.equal(await tokens(), t0.replace(`of ${n0}`, `of ${n0 - 1}`), 'one turn fewer');
    assert.match(await page.locator('.stage .say-caption').innerText(), /Not this one\. Here is another\./);
    // The next turn goes as usual; after it, the grown-up marks it as done together.
    await page.locator('.stage .help-glow').first().click();
    await page.waitForTimeout(400);
    await page.click('[data-act="why"]');
    await page.waitForSelector('[data-act="lastTogether"]');
    assert.equal(await page.locator('[data-act="lastTogether"]').getAttribute('aria-pressed'), 'false');
    await page.click('[data-act="lastTogether"]');
    assert.equal(await page.locator('[data-act="lastTogether"]').getAttribute('aria-pressed'), 'true');
    let s = await saved(page);
    assert.equal(s.trials.length, 1, 'the declined turn left no trial');
    assert.equal(s.trials[0].pa, 1, 'the last turn is saved as together');
    await page.click('[data-act="lastTogether"]');
    s = await saved(page);
    assert.equal(s.trials[0].pa, undefined, 'and can be put back');
    await page.click('[data-act="lastTogether"]');
    await page.click('[data-act="resume"]');
    await page.click('[data-act="stop"]');
    s = await saved(page);
    const rec = s.sessions.at(-1).a[0];
    assert.equal(rec.dn, 1);
    assert.deepEqual(rec.k, { together: 1 });
    await page.goto('https://spot-match.test/#/grown/progress');
    await page.waitForSelector('.recent-sessions');
    assert.match(await page.locator('.recent-sessions').innerText(), /said “not this one” once/);
    assert.match(await page.locator('.recent-sessions').innerText(), /together/);
    assert.deepEqual(errors, []);
    await context.close();
  }

  {
    // Save a copy holds the whole play app (profile, practice, photos and recordings); Restore a copy
    // brings it back on another device, and a classic device backup restores here too.
    const pic =
      'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
    const seed = state({ name: 'Ana' }, ['know-food']);
    seed.trials = [{ t: 1000, g: 'know-food', x: 'apple', ok: true, p: 0, w: 0 }];
    const { context, page, errors } = await open('#/grown/child', { seed });
    await page.evaluate(
      p => AppStorage.setItem('spotmatch-next-media-v1', JSON.stringify({ 'photo:apple': p })),
      pic
    );
    await page.reload();
    await page.waitForSelector('[data-act="exportFile"]');
    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page.click('[data-act="exportFile"]')
    ]);
    const copy = JSON.parse(fs.readFileSync(await download.path(), 'utf8'));
    assert.equal(copy.app, 'spot-and-match-next');
    assert.equal(copy.state.child.name, 'Ana');
    assert.equal(copy.state.trials.length, 1);
    assert.equal(copy.media['photo:apple'], pic, 'photos travel in the copy');
    assert.match(
      await page
        .locator('.notice, .message, [role="status"]')
        .allInnerTexts()
        .then(x => x.join(' ')),
      /photos and recordings/
    );
    // Another device: nothing there yet; the copy restores the practice and the photo.
    const p2 = page;
    await p2.evaluate(() => {
      for (const k of ['spotmatch-next-v1', 'spotmatch-next-media-v1']) AppStorage.removeItem(k);
    });
    await p2.reload();
    await p2.waitForSelector('[data-change="importFile"]');
    await p2.setInputFiles('[data-change="importFile"]', {
      name: 'copy.json',
      mimeType: 'application/json',
      buffer: Buffer.from(JSON.stringify(copy))
    });
    await p2.waitForFunction(() => /Practice file restored/.test(document.body.innerText));
    assert.match(await p2.locator('body').innerText(), /Practice file restored, with 1 photo or recording\./);
    const back = await p2.evaluate(() => [
      JSON.parse(AppStorage.getItem('spotmatch-next-v1')),
      JSON.parse(AppStorage.getItem('spotmatch-next-media-v1'))
    ]);
    assert.equal(back[0].child.name, 'Ana');
    assert.equal(back[0].trials.length, 1);
    assert.equal(back[1]['photo:apple'], pic);
    // A classic device backup carries this app's practice too and restores here.
    const device = {
      app: 'spot-and-match',
      schemaVersion: 1,
      data: {
        'spotmatch-next-v1': JSON.stringify({ ...copy.state, child: { ...copy.state.child, name: 'Bo' } })
      }
    };
    await p2.setInputFiles('[data-change="importFile"]', {
      name: 'device.json',
      mimeType: 'application/json',
      buffer: Buffer.from(JSON.stringify(device))
    });
    await p2.waitForFunction(() => /classic library: My practice/.test(document.body.innerText));
    assert.equal(
      await p2.evaluate(() => JSON.parse(AppStorage.getItem('spotmatch-next-v1')).child.name),
      'Bo'
    );
    // Something else is refused with a plain message and changes nothing.
    await p2.setInputFiles('[data-change="importFile"]', {
      name: 'x.json',
      mimeType: 'application/json',
      buffer: Buffer.from('{"hello":1}')
    });
    await p2.waitForFunction(() => /not a Spot & Match practice file/.test(document.body.innerText));
    assert.equal(
      await p2.evaluate(() => JSON.parse(AppStorage.getItem('spotmatch-next-v1')).child.name),
      'Bo'
    );
    assert.deepEqual(errors, []);
    await context.close();
  }

  // 1h. Round 12: separate games with their own look for 5–8 (Explorer) and 8–12 (Mission lab). Play
  // brings the age group's own games, each friend offers their own, and every one can be finished.
  {
    const OWN = {
      '5-8': [
        'backpack-hunt',
        'build-plan',
        'worry-jars',
        'comic-chat',
        'market-stall',
        'coin-shop',
        'treasure-map',
        'sound-bridge'
      ],
      '8-12': [
        'signal-scan',
        'day-planner',
        'thought-detective',
        'group-chat',
        'lost-desk',
        'party-budget',
        'word-files',
        'word-lab'
      ]
    };
    for (const band of ['5-8', '8-12']) {
      const look = band === '5-8' ? 'look-explorer' : 'look-lab';
      const { context, page, errors } = await open('#/', { seed: state({ activities: 8, band }) });
      await page.click('[data-act="play"]');
      await page.waitForSelector('.play');
      // The planned games are the age group's own (the starter goals are for little ones).
      const planned = await page.locator('.choose-games li, .sched').count();
      assert(planned >= 8, band + ': eight games planned');
      if (await page.locator('.choose-reward').count())
        await tap(page.locator('[data-act="reward"]').first());
      await page.waitForSelector('.play.task');
      assert(await page.locator(`.play.task.look.${look}`).count(), band + ': the game has its own look');
      await playThrough(page);
      const s = await saved(page);
      assert.deepEqual(
        [...new Set(s.trials.map(t => t.g))].sort(),
        [...OWN[band]].sort(),
        band + ': own games'
      );
      assert(s.trials.every(t => t.ok));
      assert.deepEqual(errors, []);
      await context.close();
    }
    // A friend offers their own games for the age group; changing the age updates an open card.
    {
      const { context, page, errors } = await open('#/', { seed: state({ band: '8-12' }) });
      await page.click('.ring-kid[data-arg="leo"]');
      await page.waitForSelector('.offer-card');
      const names = async () =>
        (await page.locator('.offer-game > span:not([aria-hidden])').allInnerTexts()).map(x => x.trim());
      assert.deepEqual(await names(), [
        'Group chat',
        'The Kindness Café',
        'Where will they look?',
        'Lost property desk',
        'Thought detective',
        'Body clues'
      ]);
      assert.match(await page.locator('.offer-band').innerText(), /Mission lab/);
      await page.click('.age-btn[data-arg="5-8"]');
      assert.deepEqual(await names(), [
        'Comic chat',
        'The Kindness Café',
        'Where will Teddy look?',
        'Market stall',
        'Worry jars',
        'Body clues'
      ]);
      await page.click('.age-btn[data-arg="3-5"]');
      assert.equal(await page.locator('.offer-band').count(), 0);
      assert((await names()).includes('What could I say?'));
      await page.click('.age-btn[data-arg="8-12"]');
      await page.click('[data-act="withKid"]');
      await page.waitForSelector('.play.task.look-lab[data-template="chat"]');
      // All games: the child's age group comes first, with its own look.
      await page.goto('https://spot-match.test/#/games');
      await page.waitForSelector('.games-group');
      assert.equal(
        await page.locator('.games-group').first().getAttribute('class'),
        'games-group group-8-12'
      );
      assert.equal(await page.locator('.group-8-12 .game-card').count(), 8);
      assert.equal(await page.locator('.group-5-8 .game-card').count(), 8);
      await axeCheck(page, 'all games with age groups');
      assert.deepEqual(errors, []);
      await context.close();
    }
    // Each game: a wrong try has a visible consequence, and drag works as well as tap.
    const game = async (id, band) => {
      const r = await open('#/try/' + id, { seed: state({ band }) });
      await r.page.waitForSelector('.play.task .stage');
      return r;
    };
    {
      // Market stall: asking with gaps empty makes Teddy ask back; a dragged tile fills its gap.
      const { context, page, errors } = await game('market-stall', '5-8');
      await page.click('[data-act="ask"]');
      assert.match(await caption(page), /Teddy asks/);
      const tile = (await page.locator('.stall-tile').first().getAttribute('data-arg')).split(':')[0];
      await dragTo(page, '.stall-tile', `[data-drop="slot-${tile}"]`);
      assert.equal(await page.locator('.stall-slot.full').count(), 1);
      await axeCheck(page, 'market stall');
      assert.deepEqual(errors, []);
      await context.close();
    }
    const line = page => page.locator('.say-text').innerText();
    {
      // My choice (default): any request is honoured; the child checks what Teddy brought, can change
      // their mind, and the finished turn has one message (with a matching picture) that asks nothing more.
      const { context, page, errors } = await game('market-stall', '5-8');
      assert.match(await line(page), /What would you like/);
      assert.equal(
        await page.locator('.stall-ask').count(),
        0,
        'Ask Teddy appears once the request is ready'
      );
      await page.click('.stall-tile[data-arg="size:big"]');
      await page.click('.stall-tile[data-arg^="colour:"]');
      await page.click('.stall-ask');
      assert.match(await line(page), /Teddy brought one big .*Is that the one you wanted\?/);
      // The drawing: things stand on the shelf line and on Teddy's tray; his paws hold the tray at its
      // lower front edge; what he holds is drawn exactly as big as the same thing on the shelf, and a
      // big thing is clearly bigger than a small one (visible with the words covered).
      const art = await page.evaluate(() => {
        const svg = document.querySelector('.stall-art');
        const box = el => {
          const b = el.getBBox();
          return { x: b.x, y: b.y, w: b.width, h: b.height, bottom: b.y + b.height };
        };
        const things = sel =>
          [...svg.querySelectorAll(sel + ' .stall-thing')].map(g => ({ ...g.dataset, ...box(g) }));
        return {
          board: +svg.querySelector('.stall-board').getAttribute('y'),
          counter: +svg.querySelector('.stall-counter').getAttribute('y'),
          tray: box(svg.querySelector('.stall-tray')),
          shelf: things('.stall-shelf'),
          held: things('.stall-held'),
          paws: [...svg.querySelectorAll('.stall-paw')].map(c => [
            +c.getAttribute('cx'),
            +c.getAttribute('cy')
          ]),
          tiles: document.querySelectorAll('.stall-tile').length
        };
      });
      assert.equal(art.shelf.length, 4, 'one shelf: each colour, big and small');
      for (const t of art.shelf)
        assert(Math.abs(t.bottom - art.board) < 2.5, `on the shelf: ${JSON.stringify(t)}`);
      assert.equal(art.held.length, 1);
      const held = art.held[0],
        same = art.shelf.find(t => t.size === held.size && t.colour === held.colour);
      assert(Math.abs(held.bottom - art.tray.y) < 2.5, 'the thing rests on the tray');
      assert(art.tray.bottom < art.counter - 6, 'the tray is held above the counter');
      assert(Math.abs(held.w - same.w) < 0.5 && Math.abs(held.h - same.h) < 0.5, 'drawn as on the shelf');
      for (const [x, y] of art.paws)
        assert(
          x > art.tray.x && x < art.tray.x + art.tray.w && Math.abs(y - art.tray.bottom) < 4,
          'paw on tray'
        );
      const big = art.shelf.find(t => t.size === 'big'),
        small = art.shelf.find(t => t.size === 'small');
      assert(big.w / small.w > 1.5 && big.h / small.h > 1.5, 'big and small differ clearly');
      assert.equal(art.tiles, 0, 'the word tiles step aside while the child checks what Teddy brought');
      await page.click('[data-act="change"]');
      await page.click('.stall-tile[data-arg="size:small"]');
      await page.click('.stall-ask');
      assert.match(await line(page), /Teddy brought one small/);
      await page.click('[data-act="keep"]');
      await page.waitForSelector('.stage.cheer');
      assert.match(await line(page), /^Teddy brought the small .* you asked for\.$/);
      assert.equal(await page.locator('.say-tag svg').count(), 1, 'a picture of what Teddy brought');
      assert.equal(await page.locator('[data-act="keep"]').count(), 0);
      assert.deepEqual(errors, []);
      await context.close();
    }
    {
      // Match the order: the friend's bubble shows the order; a different request is checked against it.
      const seed = state({ band: '5-8' }, ['market-stall']);
      seed.goals[0].mode = 'match';
      const { context, page, errors } = await open('#/with/mia/market-stall', { seed });
      await page.waitForSelector('.stall');
      assert.match(await line(page), /^Mia wants this one\. Can you ask Teddy\?$/);
      const want = await page.locator('.stall-want').getAttribute('aria-label');
      const [, size, colour] = want.match(/wants one (big|small) (\w+)/);
      // Mia's bubble is drawn at the same scale as the shelf below it: on screen, the thing she wants is
      // exactly as wide as the same thing on the shelf.
      const widths = await page.evaluate(
        ([size, colour]) =>
          ['.stall-want-art', '.stall-shelf'].map(
            sel =>
              document
                .querySelector(`${sel} .stall-thing[data-size="${size}"][data-colour="${colour}"]`)
                .getBoundingClientRect().width
          ),
        [size, colour]
      );
      assert(Math.abs(widths[0] - widths[1]) < 0.75, `same size in the bubble and on the shelf: ${widths}`);
      assert.equal(await page.locator('.stall-choice, .stall-match').count(), 1);
      await page.click(`.stall-tile[data-arg="size:${size === 'big' ? 'small' : 'big'}"]`);
      await page.click(`.stall-tile[data-arg="colour:${colour}"]`);
      await page.click('.stall-ask');
      assert.match(await line(page), /Is that what Mia wanted\?/);
      await page.click(`.stall-tile[data-arg="size:${size}"]`);
      await page.click('.stall-ask');
      await page.waitForSelector('.stage.cheer');
      assert.match(await line(page), new RegExp(`Teddy brought Mia’s ${size} ${colour}`));
      assert.doesNotMatch(await line(page), /Change|ask again/);
      // Grown-up controls: switch the way to play and hold the level for another turn.
      await page.waitForSelector('.stage:not(.cheer)', { timeout: 8000 });
      await page.click('[data-act="why"]');
      assert.match(
        await page.locator('.why-card').innerText(),
        /^[\s\S]*How to help[\s\S]*Offer two real objects/
      );
      // Holding the difficulty and adding a turn are separate decisions.
      const before = await page.locator('.token').count();
      await page.click('[data-act="hold"]');
      assert.equal(await page.locator('.token').count(), before, 'holding does not lengthen the game');
      assert.equal(await page.locator('[data-act="hold"]').getAttribute('aria-pressed'), 'true');
      await page.click('[data-act="addTurn"]');
      assert.equal(await page.locator('.token').count(), before + 1, 'one more turn');
      await page.click('.why-mode input[value="choice"]');
      assert.equal((await saved(page)).goals.find(g => g.id === 'market-stall').mode, 'choice');
      await page.click('[data-act="resume"]');
      assert.match(await line(page), /What would you like/);
      // Stopping mid-turn leaves one plain record on Progress, with a way to repeat the game.
      await page.click('[data-act="stop"]');
      await page.goto('https://spot-match.test/#/grown/progress');
      await page.waitForSelector('.recent-sessions');
      const rec = await page.locator('.recent-sessions').innerText();
      assert.match(rec, /Market stall · 1 turn: 1 [a-z -]+ · stopped during round 2/);
      assert.match(rec, /with Mia/);
      assert.equal(await page.locator('.recent-sessions a[href="#/with/mia/market-stall"]').count(), 1);
      assert.doesNotMatch(await page.locator('.grown').innerText(), /No practice yet/);
      assert.deepEqual(errors, []);
      await context.close();
    }
    {
      // Today honours the grown-up's chosen goal: with only Market stall chosen, the session is Market
      // stall; other games are offered as additions for today only.
      const seed = state({ band: '5-8', rewards: ['bubbles'] }, []);
      seed.goals = [{ id: 'market-stall', on: true, picked: 1, targets: null, learned: [] }];
      seed.child.activities = 3;
      const { context, page, errors } = await open('#/grown/today', { seed });
      await page.waitForSelector('.plan-list');
      assert.deepEqual(await page.locator('.plan-list li b').allInnerTexts(), ['Market stall']);
      await page.click('.today-add summary');
      const extra = await page.locator('.today-add [data-act="todayAdd"]').first().getAttribute('data-arg');
      await page.click(`.today-add [data-act="todayAdd"][data-arg="${extra}"]`);
      assert.equal(await page.locator('.plan-list li').count(), 2);
      assert.equal(await page.locator('.plan-list li b').first().innerText(), 'Market stall');
      assert.match(await page.locator('.plan-list').innerText(), /added for today/);
      await page.click(`.plan-list [data-act="todayAdd"][data-arg="${extra}"]`);
      assert.equal(await page.locator('.plan-list li').count(), 1, 'an added game can be taken out');
      await page.click('a[href="#/play"]');
      await page.waitForSelector('.stall');
      // Keyboard only: the focus follows the game from word to word, to Ask Teddy, to the check,
      // through a change of mind, and on to the next turn.
      const focused = () =>
        page.evaluate(() => {
          const e = document.activeElement;
          return e === document.body ? 'body' : `${e.dataset.act}:${e.dataset.arg || ''}`;
        });
      for (let i = 0; i < 40 && !(await focused()).startsWith('tile:colour'); i++)
        await page.keyboard.press('Tab');
      await page.keyboard.press('Enter');
      assert.match(await focused(), /^tile:size:/, 'after a colour, a size word');
      await page.keyboard.press('Enter');
      assert.equal(await focused(), 'ask:', 'a complete request: Ask Teddy');
      await page.keyboard.press('Enter');
      assert.equal(await focused(), 'keep:', 'after asking: Yes, that one');
      await page.keyboard.press('Tab');
      assert.equal(await focused(), 'change:');
      await page.keyboard.press('Enter');
      assert.match(await focused(), /^tile:/, 'changing one’s mind: back to the words');
      await page.keyboard.press('Enter');
      assert.equal(await focused(), 'ask:');
      await page.keyboard.press('Enter');
      await page.keyboard.press('Enter');
      await page.waitForSelector('.stage.cheer');
      await page.waitForSelector('.stage:not(.cheer) .stall', { timeout: 9000 });
      assert.match(await focused(), /^tile:/, 'the next turn starts on a word');
      assert.deepEqual(errors, []);
      await context.close();
    }
    {
      // Explorer's backpack: the finished turn says what happened, not "0 more to find".
      const { context, page, errors } = await game('backpack-hunt', '5-8');
      // The list is a tag tied to the backpack. Each shape is turned exactly as its thing lies in the
      // scene; a found slot keeps the shape and adds the thing in its colours, with a tick.
      const turns = await page.evaluate(() =>
        [...document.querySelectorAll('.scout-need')].map(n => {
          const name = n.querySelector('img').alt;
          const spot = document.querySelector(`.scout-thing[aria-label="${name}"]`)?.closest('.scout-spot');
          return [name, n.style.getPropertyValue('--tilt'), spot?.style.getPropertyValue('--tilt')];
        })
      );
      assert.equal(turns.length, 3);
      for (const [name, tag, scene] of turns) assert.equal(tag, scene, `${name}: turned as in the scene`);
      assert.equal(await page.locator('.scout-pack .scout-tag .scout-hole').count(), 1);
      assert.equal(await page.locator('.scout-need .shape-only').count(), 3);
      await page.click('[data-act="help"]');
      await page.locator('.stage .help-glow').first().click({ force: true });
      const got = page.locator('.scout-need.got');
      assert.equal(await got.count(), 1);
      assert.equal(await got.locator('.scout-shape .shape-only').count(), 1, 'the shape stays in its slot');
      assert.equal(await got.locator('.scout-fill img:not(.shape-only)').count(), 1, 'the thing in colour');
      assert.equal(await got.locator('i').innerText(), '✔');
      for (let i = 0; i < 20 && !(await page.locator('.stage.cheer').count()); i++) {
        if (await page.locator('.stage .help-glow').count())
          await page.locator('.stage .help-glow').first().click({ force: true });
        else await page.click('[data-act="help"]:not([disabled])');
      }
      await page.waitForSelector('.stage.cheer');
      assert.match(await line(page), /^All three are packed: /);
      assert.doesNotMatch(await line(page), /more to find/);
      assert.deepEqual(errors, []);
      await context.close();
    }
    {
      // Coin shop: paying too little is refused; coins go in by drag and back out with a tap.
      const { context, page, errors } = await game('coin-shop', '5-8');
      await page.click('[data-act="pay"]');
      assert.match(await caption(page), /not enough/);
      await dragTo(page, '[data-act="coin"][data-arg="10"]', '.coins-tray');
      assert.equal(await page.locator('.coins-in .coin-btn').count(), 1);
      await page.click('.coins-in .coin-btn');
      assert.equal(await page.locator('.coins-in .coin-btn').count(), 0);
      // Paying the exact amount: the coins go into the till's drawer and stay there to see, the tray
      // is empty, and the price tag says the toy is yours.
      const price = Number(await page.locator('.price-tag').innerText());
      let left = price;
      for (const c of [10, 5, 2, 1])
        while (left >= c) {
          await page.click(`[data-act="coin"][data-arg="${c}"]`);
          left -= c;
        }
      await page.click('[data-act="pay"]');
      await page.waitForSelector('.price-tag.yours');
      const paid = await page
        .locator('.till-drawer .coin text')
        .evaluateAll(ts => ts.reduce((a, t) => a + Number(t.textContent), 0));
      assert.equal(paid, price, 'the paid coins are in the till');
      assert.equal(await page.locator('.coins-in .coin-btn').count(), 0, 'the tray is empty');
      assert.match(await page.locator('.coins-tray').innerText(), /went into the till/);
      assert.deepEqual(errors, []);
      await context.close();
    }
    {
      // Build it: a part too early does not fit and says why; the right part dragged onto the build.
      const { context, page, errors } = await game('build-plan', '5-8');
      const first = await page.locator('.raft-plan li').first().locator('img').getAttribute('alt');
      const wrong = page.locator(`.raft-part:not([aria-label="${first}"])`).first();
      await wrong.click();
      assert.equal(await page.locator('.raft-plan li.done').count(), 0, 'nothing was added');
      await dragTo(page, `.raft-part[aria-label="${first}"]`, '.raft-build');
      assert.equal(await page.locator('.raft-plan li.done').count(), 1);
      assert.deepEqual(errors, []);
      await context.close();
    }
    {
      // Treasure map: the explorer is dragged to a square and digs; a wrong square leaves a hole.
      const { context, page, errors } = await game('treasure-map', '5-8');
      const target = await page.evaluate(() => {
        document.querySelector('[data-act="help"]').click();
        return document.querySelector('.stage .help-glow')?.dataset.arg;
      });
      await page.waitForTimeout(100);
      const other = await page
        .locator(`.map-cell[data-act="dig"]:not([data-arg="${target}"]):not(:has(.map-me))`)
        .first()
        .getAttribute('data-arg');
      await dragTo(page, '.map-me', `[data-drop="${other}"]`);
      assert.equal(await page.locator('.map-cell.dug').count(), 1);
      assert.match(await caption(page), /Just sand/);
      assert.deepEqual(errors, []);
      await context.close();
    }
    {
      // Afternoon planner: pick a card then a time (or drag); a clash says what it bumps into.
      const { context, page, errors } = await game('day-planner', '8-12');
      await page.locator('.plan-card').first().click();
      assert.equal(await page.locator('.plan-card.sel').count(), 1);
      // Every free time that does not fit gives a reason; one that fits places the card.
      let placed = false;
      for (const slot of await page.locator('.plan-slot').all()) {
        await slot.click();
        if (await page.locator('.plan-block.mine').count()) {
          placed = true;
          break;
        }
        assert.match(await caption(page), /has to be|bump into|past 7:00/);
        (await page.locator('.plan-card.sel').count()) || (await page.locator('.plan-card').first().click());
      }
      assert(placed, 'a card was planned');
      await page.click('.plan-block.mine');
      assert.equal(await page.locator('.plan-block.mine').count(), 0, 'a planned card goes back with a tap');
      assert.deepEqual(errors, []);
      await context.close();
    }
    {
      // Group chat: a mean reply is held back with a "think first" check; a kind one is sent.
      const { context, page, errors } = await game('group-chat', '8-12');
      for (const reply of await page.locator('.chat-reply').all()) {
        await reply.click();
        await page.click('[data-act="send"]');
        if (await page.locator('.msg.me').count()) break;
        assert.equal(await page.locator('.msg-check').count(), 1);
      }
      assert.equal(await page.locator('.msg.me').count(), 1, 'one kind message was sent');
      await axeCheck(page, 'group chat');
      assert.deepEqual(errors, []);
      await context.close();
    }
    {
      // Lost property: a report with one detail fits several things, so the wrong one comes back.
      const { context, page, errors } = await game('lost-desk', '8-12');
      await page.click('.lost-chip.k-type');
      await page.click('[data-act="ring"]');
      assert.match(await page.locator('.lost-note').innerText(), /desk/);
      assert.equal((await page.locator('.lost-item.out').count()) <= 1, true);
      await dragTo(page, '.lost-chip.k-colour', '[data-drop="gap-colour"]');
      assert.equal(await page.locator('.form-gap.full').count(), 2);
      // Found: the card says so, and the found thing leaves an empty dashed space on the shelf.
      for (let i = 0; i < 20 && !(await page.locator('.stage.cheer').count()); i++) {
        const glow = page.locator('.stage .help-glow');
        if (await glow.count()) await glow.first().click({ force: true });
        else await page.click('[data-act="help"]');
        await page.waitForTimeout(150);
      }
      assert.equal(await page.locator('.lost-mine.found').count(), 1);
      assert.match(await page.locator('.lost-mine .lab-chip').innerText(), /^found$/i);
      assert.equal(await page.locator('.lost-item.out').count(), 1);
      await page.waitForTimeout(500);
      assert.equal(
        await page
          .locator('.lost-item.out')
          .evaluate(e => [getComputedStyle(e.querySelector('svg')).opacity, getComputedStyle(e).outlineStyle])
          .then(v => v.join()),
        '0,dashed',
        'an empty space, not a dark shadow'
      );
      assert.deepEqual(errors, []);
      await context.close();
    }
    {
      // Thought detective: the clue is dragged into a column; a wrong column explains.
      const { context, page, errors } = await game('thought-detective', '8-12');
      await page.click('[data-act="help"]');
      const right = await page.locator('.stage .help-glow').getAttribute('data-arg');
      const wrongSide = right === 'yes' ? 'no' : 'yes';
      await page.click(`[data-act="side"][data-arg="${wrongSide}"]`);
      assert.match(await caption(page), /Look again/);
      await dragTo(page, '.case-clue.now', `.case-col.${right}`);
      assert.equal(await page.locator('.case-clue.placed').count(), 1);
      assert.deepEqual(errors, []);
      await context.close();
    }
    {
      // Word lab: the machine shows what a built word really means.
      const { context, page, errors } = await game('word-lab', '8-12');
      await page.locator('.lab-tile.k-r').first().click();
      await page.click('[data-act="run"]');
      assert.equal(await page.locator('.lab-out b').count(), 1, 'the machine shows the built word');
      await axeCheck(page, 'word lab');
      assert.deepEqual(errors, []);
      await context.close();
    }
    {
      // Backpack and sound bridge: a thing not on the list stays; a wrong stone splashes back.
      const { context, page, errors } = await game('sound-bridge', '5-8');
      await page.click('[data-act="help"]');
      const good = await page.locator('.stage .help-glow').getAttribute('data-arg');
      await page.locator(`.bridge-stone:not([data-arg="${good}"])`).first().click();
      assert.equal(await page.locator('.bridge-plank.full').count(), 0);
      await dragTo(page, `.bridge-stone[data-arg="${good}"]`, '[data-drop="gap-0"]');
      assert.equal(await page.locator('.bridge-plank.full').count(), 1);
      await axeCheck(page, 'sound bridge');
      assert.deepEqual(errors, []);
      await context.close();
    }
  }

  // 1i. Round 13: the voice is off unless someone turns it on; the age can be chosen in every friend's
  // card; the friends grow up or get younger with the age group; and no text in a friend's card or bubble
  // is ever cut off at the edge, for any friend, age group or common screen size.
  {
    // A first visit: voice off. An older save with the voice on that nobody chose: off too.
    // A voice someone switched on themselves stays on.
    for (const [seed, want] of [
      [null, false],
      [state({ voice: true }), false],
      [state({ voice: true, voiceChosen: true }), true]
    ]) {
      const { context, page, errors } = await open('#/', { seed });
      const sw = page.locator('.entrance-top [data-act="voiceSwitch"]');
      assert.equal(await sw.getAttribute('aria-pressed'), String(want), `voice ${want}`);
      if (!want) {
        await sw.click();
        const c = (await saved(page)).child;
        assert.equal(c.voice, true);
        assert.equal(c.voiceChosen, true);
      }
      assert.deepEqual(errors, []);
      await context.close();
    }

    const { context, page, errors } = await open('#/', { seed: state({ band: '3-5' }) });
    const height = sel =>
      page.locator(sel).evaluate(svg => {
        const b = svg.getBBox();
        return b.height;
      });
    const small = await height('.ring-kid[data-arg="lily"] .kid-art');
    await page.click('.ring-kid[data-arg="lily"]');
    await page.waitForSelector('.offer-card .offer-age');
    // The age row is in the friend's card, every time a friend is tapped.
    assert.equal(await page.locator('.offer-age .age-btn').count(), 3);
    assert.equal(await page.locator('.offer-age .age-btn[aria-pressed="true"]').innerText(), '3–5');
    await page.click('.offer-age .age-btn[data-arg="8-12"]');
    assert.equal((await saved(page)).child.band, '8-12');
    // The card stays open, shows Lily's own 8–12 games, and both age rows agree.
    assert.equal(await page.locator('.offer-card[data-kid="lily"]').count(), 1);
    assert.equal(await page.locator('.offer-game[data-arg="lily/signal-scan"]').count(), 1);
    // The ages are chosen only in a friend's card: there is no age row above the circle.
    assert.equal(await page.locator('.age-pick').count(), 0);
    assert.equal(await page.locator('.age-btn').count(), 3);
    // Every friend in the circle and in the card is drawn older.
    assert.equal(await page.locator('.ring-kid .kid-art.kid-age-8-12').count(), 8);
    assert.equal(await page.locator('.offer-kid .kid-art.kid-age-8-12').count(), 1);
    const tall = await height('.ring-kid[data-arg="lily"] .kid-art');
    assert(tall > small * 1.2, `older friends are taller (${small} → ${tall})`);
    // Younger again: the card and the circle follow.
    await page.click('.offer-age .age-btn[data-arg="5-8"]');
    assert.equal(
      await page.locator('.offer-card .offer-age .age-btn[aria-pressed="true"]').innerText(),
      '5–8'
    );
    assert.equal(await page.locator('.ring-kid .kid-art.kid-age-5-8').count(), 8);
    const mid = await height('.ring-kid[data-arg="lily"] .kid-art');
    assert(small < mid && mid < tall, 'each age group a little taller');
    // Hands still meet the walker and the cane, and feet stay on the ground, at every age.
    for (const band of ['3-5', '5-8', '8-12']) {
      await page.click(`.offer-age .age-btn[data-arg="${band}"]`);
      const art = await page.evaluate(() => {
        const at = (el, len) => {
          const p = el.getPointAtLength(len).matrixTransform(el.getScreenCTM());
          return { x: p.x, y: p.y };
        };
        const hand = id => {
          const arm = document.querySelector(`.ring-kid[data-arg="${id}"] .kid-arm-r`);
          return at(arm, arm.getTotalLength());
        };
        const zara = document.querySelector('.ring-kid[data-arg="zara"] .kid-art');
        const bar = [...zara.querySelectorAll('path')].find(p => p.getAttribute('stroke') === '#7a8a8f');
        const barTop = bar.getBoundingClientRect().top;
        const cane = document.querySelector('.ring-kid[data-arg="ben"] path.kid-cane');
        const scale = zara.getBoundingClientRect().width / 140;
        const feet = id => {
          const svg = document.querySelector(`.ring-kid[data-arg="${id}"] .kid-art`);
          const r = svg.getBoundingClientRect();
          // Feet for the standing friends; for Leo, the wheels of his chair.
          const parts =
            id === 'leo' ? svg.querySelectorAll('circle') : [...svg.querySelectorAll('ellipse')].slice(1);
          const ys = [...parts].map(e => e.getBoundingClientRect().bottom);
          return (Math.max(...ys) - r.top) / scale;
        };
        return {
          walker: Math.abs(hand('zara').y - barTop) / scale,
          cane: Math.hypot(hand('ben').x - at(cane, 0).x, hand('ben').y - at(cane, 0).y) / scale,
          feet: ['leo', 'mia', 'sam', 'ava', 'noah', 'zara', 'ben', 'lily'].map(feet)
        };
      });
      assert(art.walker < 8, `${band}: Zara's hands are on the walker (${art.walker})`);
      assert(art.cane < 8, `${band}: Ben's hand holds the cane (${art.cane})`);
      for (const f of art.feet) assert(f > 186 && f < 196, `${band}: feet on the ground (${f})`);
    }
    assert.deepEqual(errors, []);
    await context.close();

    // Text in the card and the hover bubbles: never past the edge of the screen or clipped by its box,
    // and every button in the card can be reached.
    const clipped = () => {
      const W = document.documentElement.clientWidth,
        out = [];
      if (document.documentElement.scrollWidth > W + 1) out.push('the page scrolls sideways');
      for (const el of document.querySelectorAll('.entrance *')) {
        if (el.closest('[hidden]') || el.closest('svg')) continue;
        let shown = true;
        for (let a = el; a; a = a.parentElement) {
          const c = getComputedStyle(a);
          if (c.display === 'none' || c.visibility === 'hidden' || +c.opacity < 0.05) shown = false;
        }
        if (!shown || ![...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) continue;
        const r = el.getBoundingClientRect();
        if (!r.width) continue;
        const text = el.textContent.trim().slice(0, 30);
        if (r.right > W + 1 || r.left < -1) out.push(`off screen: ${text}`);
        for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) {
          if (!/hidden|clip|auto|scroll/.test(getComputedStyle(a).overflowX)) continue;
          const ar = a.getBoundingClientRect();
          if (r.right > ar.right + 1 || r.left < ar.left - 1) out.push(`clipped: ${text}`);
          break;
        }
      }
      for (const btn of document.querySelectorAll('.offer-card button')) {
        btn.scrollIntoView({ block: 'nearest' });
        const r = btn.getBoundingClientRect();
        const top = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
        if (!top || !btn.contains(top)) out.push(`cannot reach: ${btn.textContent.trim()}`);
      }
      return out;
    };
    for (const viewport of [
      { width: 1366, height: 768 },
      { width: 1280, height: 720 },
      { width: 1280, height: 800 },
      { width: 1920, height: 1080 },
      { width: 820, height: 1180 },
      { width: 375, height: 667 }
    ]) {
      const { context, page, errors } = await open('#/', { seed: state(), viewport });
      for (const band of ['3-5', '5-8', '8-12']) {
        // Open a friend's card to choose the age there.
        await page.click('.ring-kid[data-arg="noah"]');
        await page.click(`.offer-age .age-btn[data-arg="${band}"]`);
        for (const k of ['leo', 'mia', 'sam', 'ava', 'noah', 'zara', 'ben', 'lily']) {
          await page.hover(`.ring-kid[data-arg="${k}"]`);
          await page.waitForTimeout(250);
          const bubble = await page.evaluate(clipped);
          await page.click(`.ring-kid[data-arg="${k}"]`);
          await page.waitForSelector(`.offer-card[data-kid="${k}"]`);
          const card = await page.evaluate(clipped);
          assert.deepEqual([...bubble, ...card], [], `${viewport.width}×${viewport.height} ${band} ${k}`);
          // On laptop screens and up, every friend's whole card fits beside the circle without scrolling.
          if (viewport.width >= 1240 && viewport.height >= 720) {
            await page.mouse.move(2, 2);
            await page.waitForTimeout(100);
            const extra = await page
              .locator('.entrance-offer')
              .evaluate(o =>
                getComputedStyle(o).overflowY === 'auto' ? o.scrollHeight - o.clientHeight : 0
              );
            assert(
              extra <= 1,
              `${viewport.width}×${viewport.height} ${band} ${k}: the card fits (${extra}px over)`
            );
          }
        }
      }
      await axeCheck(page, `entrance ${viewport.width}`);
      assert.deepEqual(errors, []);
      await context.close();
    }
  }

  // 1j. Round 14: pictures with words. Every option, clue and sentence a child chooses from has a
  // picture (a library picture, an emoji tile or a drawn tile), so a child who does not read well yet
  // has something to look at. Only plain actions (Check, Run, Pay, Ring, the planner's time slots)
  // are words alone. Each game is played to the end, checking every screen.
  {
    const { pathToFileURL } = require('url');
    const src = f => pathToFileURL(path.join(root, 'src', f)).href;
    const { picOf } = await import(src('art/tokens.js'));
    const { CASES } = await import(src('templates/lab/detective.js'));
    const { THREADS } = await import(src('templates/lab/chat.js'));
    const { CHATS } = await import(src('templates/explorer/comic.js'));
    const { DAYS } = await import(src('templates/lab/planner.js'));
    const { FILES } = await import(src('templates/lab/wordcase.js'));
    const { PART_PIC, ROOTS, PREFIX, SUFFIX } = await import(src('templates/lab/wordlab.js'));
    const texts = [];
    for (const c of Object.values(CASES)) texts.push(c.what, c.hot, ...c.yes, ...c.no, c.calm, ...c.hotter);
    for (const t of Object.values(THREADS))
      texts.push(...t.replies1.map(r => r[0]), ...t.replies2.map(r => r[0]));
    for (const c of Object.values(CHATS)) texts.push(...c.one.map(r => r[0]), ...c.two.map(r => r[0]));
    for (const d of Object.values(DAYS)) texts.push(...d.fixed.map(x => x.name), ...d.tasks.map(x => x.name));
    assert.deepEqual(
      texts.filter(x => !picOf(x)),
      [],
      'every clue, thought, reply, bubble and task has a picture'
    );
    for (const [k, f] of Object.entries(FILES)) {
      assert(f.scene.length >= 2, `${k}: a picture of the scene`);
      assert.equal(f.meanPic.length, f.mean.length, `${k}: a picture for every meaning`);
      assert.equal(f.usePic.length, f.use.length, `${k}: a picture for every sentence`);
    }
    for (const r of ROOTS) assert(PART_PIC.r[r], r);
    for (const p of Object.keys(PREFIX)) assert(PART_PIC.p[p], p);
    for (const x of Object.keys(SUFFIX)) assert(PART_PIC.s[x], x);

    const words = page =>
      page.evaluate(() => {
        const plain = ['check', 'run', 'pay', 'ring', 'help'];
        const out = [];
        for (const el of document.querySelectorAll('.stage button, .stage [data-drag]')) {
          const text = el.innerText.trim();
          // Words need a picture; an emoji or a number alone already is one (or is the content).
          if (!/[a-z]{2}/i.test(text) || el.querySelector('svg, img, .tok')) continue;
          if (plain.includes(el.dataset.act)) continue;
          if (el.dataset.act === 'slot' && el.closest('.planner')) continue;
          out.push(`${el.dataset.act || 'drag'}: ${text}`);
        }
        return out;
      });
    for (const [id, band] of [
      ['word-files', '8-12'],
      ['thought-detective', '8-12'],
      ['group-chat', '8-12'],
      ['lost-desk', '8-12'],
      ['day-planner', '8-12'],
      ['word-lab', '8-12'],
      ['comic-chat', '5-8'],
      ['market-stall', '5-8'],
      ['feelings-scale', '3-5']
    ]) {
      const { context, page, errors } = await open('#/try/' + id, { seed: state({ band }) });
      await page.waitForSelector('.play.task .stage');
      const seen = new Set();
      for (let step = 0; step < 300 && !(await page.locator('.end').count()); step++) {
        if (await page.locator('.stage').count()) (await words(page)).forEach(w => seen.add(w));
        if (await page.locator('[data-act="startNext"]').count()) {
          await page.click('[data-act="startNext"]');
          continue;
        }
        const glow = page.locator('.stage .help-glow');
        const help = page.locator('[data-act="help"]:not([disabled])');
        if (await glow.count()) await glow.first().click({ force: true });
        else if (await help.count()) await help.first().click();
        else await page.waitForTimeout(250);
        await page.waitForTimeout(80);
      }
      assert(await page.locator('.end').count(), `${id} finishes`);
      assert.deepEqual([...seen], [], `${id}: every option has a picture`);
      assert.deepEqual(errors, []);
      await context.close();
    }
    // The word detective file: a picture strip of the scene, and a picture in every meaning and sentence.
    const { context, page, errors } = await open('#/try/word-files', { seed: state({ band: '8-12' }) });
    await page.waitForSelector('.file-scene .tok');
    assert((await page.locator('.file-scene .tok').count()) >= 2);
    assert.equal(await page.locator('.file-opt .tok').count(), 3);
    await page.click('[data-act="help"]');
    await page.locator('.stage .help-glow').click();
    await page.waitForSelector('[data-act="use"]');
    assert.equal(await page.locator('[data-act="use"] .tok').count(), 3);
    assert.equal(
      await page.locator('.file-slot.full .tok').count(),
      1,
      'the filed meaning keeps its picture'
    );
    await axeCheck(page, 'word files with pictures');
    assert.deepEqual(errors, []);
    await context.close();
  }

  // 1k. Round 15: one more game for every area, in every friend's course, for every age group. Each
  // game is played to the end in each age group; every option has a picture; wrong moves have a visible
  // consequence; dragging works as well as tapping; the game grows with the age group.
  {
    const { pathToFileURL } = require('url');
    const src = f => pathToFileURL(path.join(root, 'src', f)).href;
    const { exists } = await import(src('data/vocab.js')).catch(() => ({ exists: null }));
    const { NEEDS } = await import(src('templates/fun/kindcafe.js'));
    const { FOODS, hear } = await import(src('templates/fun/robochef.js'));
    const { CLUES, EVENTS } = await import(src('templates/fun/bodyclues.js'));
    const { plan } = await import(src('templates/fun/fairshare.js'));
    const { PARTS, orderText, monsterSvg } = await import(src('templates/fun/monster.js'));
    const { PICS, PONDS } = await import(src('templates/fun/frogs.js'));
    const { GARDENS, route } = await import(src('templates/fun/robot.js'));
    const { pattern } = await import(src('templates/fun/mosaic.js'));
    const { GOALS } = await import(src('data/goals.js'));
    const { KIDS, courseFor } = await import(src('art/children.js'));
    const { rng } = await import(src('core/util.js'));
    void exists;
    const NEW = {
      'kind-cafe': 'leo',
      'robo-chef': 'mia',
      'body-clues': 'sam',
      'fair-share': 'ava',
      'monster-maker': 'noah',
      'rhyme-pond': 'zara',
      'garden-robot': 'ben',
      'window-mosaic': 'lily'
    };
    // A game's actions never take the name of a player action (Help, Stop, the garden treat's pots…):
    // the player would run its own action instead and the game would not react.
    const { TEMPLATES } = await import(src('templates/index.js'));
    const PLAYER = [
      'again',
      'allDone',
      'gardenTool',
      'help',
      'home',
      'library',
      'musicMode',
      'note',
      'pause',
      'pop',
      'pot',
      'resume',
      'reward',
      'showHelp',
      'songAgain',
      'startNext',
      'stop',
      'voiceSwitch',
      'why',
      'changeAnswer',
      'somethingElse',
      'answerWay',
      'answerAid',
      'mode',
      'hold',
      'addTurn'
    ];
    for (const t of Object.values(TEMPLATES))
      for (const name of Object.keys(t.act || {}))
        assert(!PLAYER.includes(name), `${t.id}: action “${name}” is taken`);
    // One new game in every area, and each friend offers two of them in every age group.
    const areas = Object.keys(NEW).map(id => GOALS.find(g => g.id === id).area);
    assert.deepEqual(new Set(areas).size, 8, 'one new game per area');
    for (const band of ['3-5', '5-8', '8-12'])
      for (const k of KIDS) {
        const list = courseFor(k, { band }).goals;
        assert.equal(list.filter(id => NEW[id]).length, 2, `${k.id} ${band}: two new games`);
        assert(
          list.includes(Object.keys(NEW).find(id => NEW[id] === k.id)),
          `${k.id} ${band}: their own new game`
        );
      }
    // Content: three ways of saying each need; a fitting thing for each; pictures for every word.
    for (const [k, n] of Object.entries(NEEDS)) assert.equal(n.says.length, 3, k);
    assert.deepEqual(hear(['want', '2', 'apple', 'and', 'juice']), [
      { food: 'apple', n: 2 },
      { food: 'juice', n: 1 }
    ]);
    assert.equal(hear(['apple']), null, 'without “I want” Robo-Chef waits');
    for (const f of Object.values(FOODS)) assert(f.pic, f.one);
    for (const [k, e] of Object.entries(EVENTS)) {
      assert.equal(e.tell.length, 3, k);
      assert.equal(
        new Set(e.clues.map(c => CLUES[c].place)).size,
        e.clues.length,
        `${k}: one clue per place`
      );
    }
    for (const [k, p] of Object.entries(PONDS))
      for (const w of [k, ...p.rhyme, ...p.other]) assert(PICS[w], `${k}: a picture for ${w}`);
    for (const [k, g] of Object.entries(GARDENS)) {
      const way = route(g, g.start);
      assert(way && way.length <= 10, `${k}: the plant can be reached`);
    }
    for (const t of ['2', '4', '6', '6', '8', '9', '10', '12'])
      for (const step of [0, 1]) {
        const p = plan(+t, step, false, rng(3));
        assert.equal(p.left, 0, `${t}: shares out evenly for younger children`);
      }
    for (const t of ['7', '9', '10', '11', '13', '14']) assert(plan(+t, 2, false, rng(5)).left > 0, t);
    for (const name of ['stripes', 'checks', 'diagonal', 'frame', 'cross'])
      for (const n of [2, 3, 4])
        assert(new Set(pattern(name, n, ['red', 'blue', 'yellow', 'green'].slice(0, n))).size > 1, name + n);
    assert.equal(
      orderText({ colour: 'green', eyes: '3', horns: 'none' }),
      'Make a green monster with three eyes and no horns.'
    );
    // The monster's feet stand on the ground line with short and long legs.
    for (const legs of PARTS.legs.values)
      assert.match(monsterSvg({ legs, eyes: '2' }), /cy="186" rx="15" ry="6"/);
    // Asleep its eyes are closed but can still be counted; woken while it does not match the order they
    // are half open; awake they are wide open, its arms are up and it roars. Only the body moves: the
    // ground line is drawn outside it.
    for (const eyes of ['1', '2', '3']) {
      const m = { legs: 'short', eyes, horns: 'horns', hat: 'hat' };
      const asleep = monsterSvg(m, 'asleep'),
        drowsy = monsterSvg(m, 'drowsy'),
        awake = monsterSvg(m, 'dance');
      assert.equal((asleep.match(/<circle/g) || []).length, 0, `${eyes}: asleep, eyes closed`);
      assert.equal(
        (asleep.match(/Q\d+ \d+ \d+ \d+" fill="none" stroke="#2e3a3f" stroke-width="3"/g) || []).length,
        +eyes,
        `${eyes}: a lid for each eye`
      );
      assert.match(asleep, /class="mon-z"/);
      assert.equal((drowsy.match(/A11 11 0 0 1/g) || []).length, +eyes, `${eyes}: half-open lids`);
      assert.equal((awake.match(/stroke="#e2675b" stroke-width="3.5"/g) || []).length, 6, 'roaring');
      for (const svg of [asleep, drowsy, awake])
        assert(
          svg.indexOf('M10 192H190') < svg.indexOf('class="mon-body"'),
          'the ground stays outside the body'
        );
    }

    const words = page =>
      page.evaluate(() => {
        const out = [];
        for (const el of document.querySelectorAll('.stage button, .stage [data-drag]')) {
          const text = el.innerText.trim();
          if (!/[a-z]{2}/i.test(text) || el.querySelector('svg, img, .tok')) continue;
          // Plain checks, and body-part labels that sit on the drawn body itself (the body is their picture).
          if (['help', 'go', 'wake', 'sun', 'bell', 'talk', 'place'].includes(el.dataset.act)) continue;
          out.push(`${el.dataset.act || 'drag'}: ${text}`);
        }
        return out;
      });
    const fits = page =>
      page.evaluate(() => {
        const out = [];
        if (document.documentElement.scrollWidth > innerWidth + 1) out.push('the page scrolls sideways');
        const stage = document.querySelector('.stage')?.getBoundingClientRect();
        for (const el of document.querySelectorAll('.stage button, .stage p')) {
          const r = el.getBoundingClientRect();
          if (stage && r.width && (r.right > stage.right + 2 || r.left < stage.left - 2))
            out.push('outside the game: ' + el.textContent.trim().slice(0, 30));
        }
        return out;
      });
    // How each game grows with the age group (what the first screen shows).
    const GROWS = {
      'kind-cafe': ['.cafe-guest', [2, 2, 3]],
      'body-clues': ['.bc-chip', [2, 3, 4]],
      'window-mosaic': ['.mos-pane', [4, 9, 16]],
      'robo-chef': ['.chef-cards [data-arg="2"]', [0, 1, 1]],
      'fair-share': ['.share-birds', [0, 0, 1]]
    };
    for (const id of Object.keys(NEW))
      for (const [b, band] of ['3-5', '5-8', '8-12'].entries())
        for (const viewport of [
          { width: 1280, height: 800 },
          { width: 375, height: 740 }
        ]) {
          if (viewport.width < 400 && band !== '5-8') continue;
          const { context, page, errors } = await open('#/try/' + id, { seed: state({ band }), viewport });
          await page.waitForSelector('.play.task .stage');
          if (GROWS[id])
            assert.equal(await page.locator(GROWS[id][0]).count(), GROWS[id][1][b], `${id} ${band}: grows`);
          if (viewport.width > 400 && band === '5-8') await axeCheck(page, id);
          const seen = new Set(),
            bad = new Set();
          for (let step = 0; step < 400 && !(await page.locator('.end').count()); step++) {
            if (await page.locator('.stage').count()) {
              (await words(page)).forEach(w => seen.add(w));
              if (step % 3 === 0) (await fits(page)).forEach(w => bad.add(w));
            }
            if (await page.locator('[data-act="startNext"]').count()) {
              await page.click('[data-act="startNext"]');
              continue;
            }
            const glow = page.locator('.stage .help-glow');
            const help = page.locator('[data-act="help"]:not([disabled])');
            if (await glow.count()) await glow.first().click({ force: true });
            else if (await help.count()) await help.first().click();
            else await page.waitForTimeout(200);
            await page.waitForTimeout(60);
          }
          const tag = `${id} ${band} ${viewport.width}`;
          assert(await page.locator('.end').count(), `${tag} finishes`);
          assert.deepEqual([...seen], [], `${tag}: every option has a picture`);
          assert.deepEqual([...bad], [], `${tag}: nothing is cut off`);
          assert.deepEqual(errors, []);
          await context.close();
        }

    // Wrong moves have a visible consequence, and dragging works as well as tapping.
    {
      const { context, page, errors } = await open('#/try/kind-cafe', { seed: state({ band: '3-5' }) });
      await page.waitForSelector('.cafe-guest');
      const need = await page.locator('.cafe-guest').first().getAttribute('aria-label');
      const needed = Object.values(NEEDS).find(n => need.includes(n.says[0])),
        right = needed.help;
      const wrong = await page
        .locator(`.cafe-item:not([data-arg="${right}"])`)
        .first()
        .getAttribute('data-arg');
      await page.click(`.cafe-item[data-arg="${wrong}"]`);
      assert.equal(await page.locator('.cafe-item.held').count(), 1, 'the picked thing is held');
      await page.click('.cafe-guest >> nth=0');
      assert.match(await caption(page), /does not help/);
      assert.equal(await page.locator('.cafe-guest.helped').count(), 0, 'the friend is not helped');
      await dragTo(page, `.cafe-item[data-arg="${right}"]`, '.cafe-guest >> nth=0');
      await page.waitForSelector('.cafe-guest.helped .cafe-table .tok');
      // The friend says their own thank-you (the friend playing ball says “Let us play ball together”).
      assert((await page.locator('.cafe-guest.helped .cafe-bubble').innerText()).includes(needed.thanks));
      assert.deepEqual(errors, []);
      await context.close();
    }
    {
      const { context, page, errors } = await open('#/try/robo-chef', { seed: state({ band: '3-5' }) });
      await page.waitForSelector('.chef');
      await page.click('[data-act="talk"]');
      assert.match(await caption(page), /empty|I want/);
      const order = await page.locator('.chef-guest').getAttribute('aria-label');
      const food = Object.keys(FOODS).find(f => order.includes(FOODS[f].one));
      const other = await page
        .locator(`.chef-cards [data-act="card"]:not([data-arg="want"]):not([data-arg="${food}"])`)
        .first()
        .getAttribute('data-arg');
      await dragTo(page, '.chef-cards [data-arg="want"]', '.chef-msg');
      await page.click(`.chef-cards [data-arg="${other}"]`);
      await page.click('[data-act="talk"]');
      assert.equal(
        await page.locator('.chef-plate .tok').count(),
        1,
        'Robo-Chef cooks what the message said'
      );
      assert.match(await caption(page), /I wanted/);
      await page.click('.chef-msg [data-act="unsay"][data-arg="1"]');
      await page.click(`.chef-cards [data-arg="${food}"]`);
      await page.click('[data-act="talk"]');
      await page.waitForSelector('.chef-plate.served');
      // Served: the order card is ticked, and the food on the plate is big enough to see.
      assert.equal(await page.locator('.chef-guest.served .chef-tick').count(), 1);
      const served = await page
        .locator('.chef-plate .tok')
        .first()
        .evaluate(e => e.getBoundingClientRect().width);
      assert(served >= 48, `the food on the plate is ${served}px`);
      assert.deepEqual(errors, []);
      await context.close();
    }
    {
      const { context, page, errors } = await open('#/try/fair-share', { seed: state({ band: '3-5' }) });
      await page.waitForSelector('.share');
      await dragTo(page, '.share-treat', '.share-plate >> nth=0');
      assert.equal(
        await page.locator('.share-seat >> nth=0').locator('.share-on').count(),
        1,
        'a treat dragged to a plate'
      );
      await page.click('[data-act="bell"]');
      assert.match(await caption(page), /not fair/);
      assert.equal(await page.locator('.share-plate.eaten').count(), 0, 'nobody eats yet');
      assert.deepEqual(errors, []);
      await context.close();
    }
    {
      // Finished scenes keep the result in view (the suite runs with reduced motion, so these are the
      // still pictures). Each game is played to the end by following the in-game help glow.
      const finish = async (id, band) => {
        const { context, page, errors } = await open('#/try/' + id, {
          seed: state({ band, help: 'errorless' }),
          viewport: { width: 1280, height: 800 }
        });
        await page.waitForSelector('.stage');
        await page.evaluate(() => (window.__pace = 1)); // the real pause a child gets
        for (let i = 0; i < 30 && !(await page.locator('.stage.cheer').count()); i++) {
          const glow = page.locator('.stage .help-glow');
          if (await glow.count()) await glow.first().click({ force: true });
          else await page.click('[data-act="help"]');
          await page.waitForTimeout(150);
        }
        assert.equal(await page.locator('.stage.cheer').count(), 1, `${id}: finished`);
        return { context, page, errors };
      };
      // The finished scene's animations have run (a busy machine can draw its first frame late), and then
      // a little longer: what is checked next must still be there, not only for a moment.
      const settled = async page => {
        await page.waitForFunction(() =>
          document
            .getAnimations()
            .every(a => a.playState !== 'running' || a.effect.getTiming().iterations === Infinity)
        );
        await page.waitForTimeout(400);
      };
      {
        const { context, page, errors } = await finish('fair-share', '5-8');
        // After the bell every plate still holds its fair share, each treat with a bite out of it.
        const piles = await page
          .locator('.share-pile')
          .evaluateAll(ps => ps.map(p => p.querySelectorAll('.bitten').length));
        assert(
          piles.length >= 2 && piles[0] > 0 && piles.every(n => n === piles[0]),
          `equal bitten shares: ${piles}`
        );
        // Reduced motion removes movement, not looking time: the finished scene is still there a moment later.
        await page.waitForTimeout(1200);
        assert.equal(
          (await page.locator('.stage.cheer .share-pile .bitten').count()) > 0,
          true,
          'still showing'
        );
        assert.deepEqual(errors, []);
        await context.close();
      }
      {
        const { context, page, errors } = await finish('garden-robot', '5-8');
        // The flowering plant is drawn last, in front of the robot that reached it.
        assert.equal(
          await page.locator('.bot-board svg > g:last-child.plant.open').count(),
          1,
          'plant in front'
        );
        assert.deepEqual(errors, []);
        await context.close();
      }
      {
        const { context, page, errors } = await finish('know-food', '5-8');
        // The food is in the basket and has left the shelf: one object, one place.
        assert.equal(
          await page.locator('.shop-row .thing.bought[disabled]').count(),
          1,
          'empty place on the shelf'
        );
        assert((await page.locator('.basket .in-basket').count()) >= 1, 'in the basket');
        assert.deepEqual(errors, []);
        await context.close();
      }
      {
        // A letter in the basket stands up with its letter above the rim, so it can still be read.
        const { context, page, errors } = await finish('letters', '3-5');
        for (const size of [
          { width: 1100, height: 820 },
          { width: 768, height: 1024 },
          { width: 360, height: 640 }
        ]) {
          await page.setViewportSize(size);
          await page.waitForTimeout(100);
          // Sample a grid over the letter: most of it shows (the handle may cross it; the rim must not hide it).
          const seen = await page.evaluate(() => {
            // Only the painted parts of the basket count, not the empty corners of its picture box.
            for (const art of document.querySelectorAll('.basket .basket-art')) {
              art.style.pointerEvents = 'none';
              art.querySelectorAll('path').forEach(p => (p.style.pointerEvents = 'visiblePainted'));
            }
            const card = document.querySelector('.in-basket .letter-card');
            const range = document.createRange();
            range.selectNodeContents(card);
            const r = range.getBoundingClientRect();
            let hits = 0;
            for (const fx of [0.3, 0.5, 0.7])
              for (const fy of [0.25, 0.45, 0.65, 0.85])
                hits += card.contains(
                  document.elementFromPoint(r.left + r.width * fx, r.top + r.height * fy)
                );
            return hits / 12;
          });
          assert(seen >= 0.8, `${size.width}px: the letter in the basket can be seen (${seen})`);
        }
        assert.deepEqual(errors, []);
        await context.close();
      }
      {
        const { context, page, errors } = await finish('sort-groups', '5-8');
        assert.equal(await page.locator('.sort-item .thing.bought').count(), 1, 'it left the top');
        const w = await page.locator('.in-home.new').evaluate(e => e.getBoundingClientRect().width);
        assert(w >= 70, `put away and still large: ${w}`);
        assert.deepEqual(errors, []);
        await context.close();
      }
      {
        const { context, page, errors } = await finish('word-web', '5-8');
        // The spider goes home on the finished web without covering the word in the middle.
        const [a, b] = await page.evaluate(() =>
          ['.web-spider', '.web-word'].map(q => document.querySelector(q).getBoundingClientRect().toJSON())
        );
        assert(
          a.bottom <= b.top + 1 || a.top >= b.bottom - 1 || a.right <= b.left + 1 || a.left >= b.right - 1,
          'spider clear of the word'
        );
        assert.deepEqual(errors, []);
        await context.close();
      }
      {
        const { context, page, errors } = await finish('word-detective', '5-8');
        // The picture shows Teddy using the thing, so the words say what he does with it.
        assert.match(await page.locator('.say-text').innerText(), /^Teddy \w+/);
        await page.waitForSelector('.wd-done .wd-scene');
        assert.deepEqual(errors, []);
        await context.close();
      }
      {
        // Snail race: the snail stays on the last square eating the lettuce (still there, bitten), and
        // the spinner is put away; on the number line the lettuce is by the snail, clear of its number.
        const { context, page, errors } = await finish('snail-race', '3-5');
        assert.equal(await page.locator('.snail-sq.ate .snail-me').count(), 1, 'snail on the last square');
        assert.equal(
          await page.locator('.snail-sq.ate .snail-food').count(),
          1,
          'the lettuce is still there'
        );
        assert.match(await page.locator('.snail-sq.ate').getAttribute('aria-label'), /eating the lettuce/);
        assert.equal(await page.locator('.snail-spinner').count(), 0, 'no spinner after the race');
        assert.deepEqual(errors, []);
        await context.close();
      }
      {
        const { context, page, errors } = await finish('snail-race', '8-12');
        assert.equal(await page.locator('.snail.line.ate').count(), 1);
        const [num, food] = await page.evaluate(() =>
          ['.nl-snail b', '.nl-food'].map(q => document.querySelector(q).getBoundingClientRect().toJSON())
        );
        assert(
          food.left >= num.right - 1 || food.bottom <= num.top + 1,
          'the lettuce does not cover the snail’s number'
        );
        assert.deepEqual(errors, []);
        await context.close();
      }
      // Finished games show the result, not a control that can no longer do anything, and nothing that
      // the child made happen fades away (with reduced motion it is shown in its final state).
      {
        const { context, page, errors } = await finish('barrier-build', '3-5');
        assert.equal(await page.locator('.bb-reveal').count(), 1, 'the barrier opens for “Same!”');
        assert.equal(await page.locator('.bb-go').count(), 0, 'no Compare button after the finish');
        assert.deepEqual(errors, []);
        await context.close();
      }
      {
        const { context, page, errors } = await finish('switch-sort', '5-8');
        await settled(page);
        assert.equal(
          await page.locator('.post-van').evaluate(e => getComputedStyle(e).opacity),
          '1',
          'the van stays in sight'
        );
        assert.deepEqual(errors, []);
        await context.close();
      }
      for (const band of ['3-5', '8-12']) {
        const { context, page, errors } = await finish('enough-for-everyone', band);
        assert.equal(
          await page.locator('.ec-check, .ec-more, .ec-back').count(),
          0,
          `${band}: no buttons left`
        );
        assert.match(await page.locator('.ec-stack').innerText(), /left in the tray/);
        assert.deepEqual(errors, []);
        await context.close();
      }
      {
        const { context, page, errors } = await finish('pack-bag', '5-8');
        assert.equal(await page.locator('.pack-bag.closed').count(), 1);
        assert.equal(await page.locator('.pack-close').count(), 0, 'no Close button on a closed bag');
        assert.deepEqual(errors, []);
        await context.close();
      }
      {
        const { context, page, errors } = await finish('count-5', '5-8');
        await settled(page);
        const shown = await page
          .locator('.count-use .use-thing')
          .evaluateAll(es => es.filter(e => getComputedStyle(e).opacity === '1').length);
        assert.equal(
          shown,
          Number(await page.locator('.count.served .plate-count').innerText()),
          'every counted thing still shows'
        );
        assert.deepEqual(errors, []);
        await context.close();
      }
    }
    {
      const { context, page, errors } = await open('#/try/garden-robot', { seed: state({ band: '8-12' }) });
      await page.waitForSelector('.bot-game');
      // A plan that walks off the garden: the robot stops with a bump and the arrow is marked.
      for (let i = 0; i < 6; i++) await page.click('.bot-cards [data-arg="L"]');
      await page.click('[data-act="go"]');
      assert.match(await caption(page), /Bump/);
      assert.equal(await page.locator('.bot-card.bumped').count(), 1);
      while (await page.locator('.bot-plan [data-act="unplan"]').count())
        await page.click('.bot-plan [data-act="unplan"] >> nth=0');
      await dragTo(page, '.bot-cards [data-arg="U"]', '.bot-plan');
      assert.equal(
        await page.locator('.bot-plan [data-act="unplan"]').count(),
        1,
        'an arrow dragged into the plan'
      );
      assert.deepEqual(errors, []);
      await context.close();
    }
    {
      const { context, page, errors } = await open('#/try/window-mosaic', { seed: state({ band: '3-5' }) });
      await page.waitForSelector('.mos');
      const pot = await page.locator('.mos-pot').first().getAttribute('data-arg');
      for (let i = 0; i < 4; i++)
        await dragTo(page, `.mos-pot[data-arg="${pot}"]`, `.mos-pane[data-arg="${i}"]`);
      await page.click('[data-act="sun"]');
      assert.match(await caption(page), /not like the card/);
      assert(await page.locator('.mos-pane.nope').count(), 'squares that do not match are marked');
      assert.equal(await page.locator('.mos.lit').count(), 0);
      assert.deepEqual(errors, []);
      await context.close();
    }
    {
      const { context, page, errors } = await open('#/try/monster-maker', { seed: state({ band: '8-12' }) });
      await page.waitForSelector('.mon');
      assert.match(
        await page.locator('.mon-order').innerText(),
        /\bno (horns|hat)\b/,
        'older children meet “no”'
      );
      await page.click('[data-act="wake"]');
      assert.match(await page.locator('.mon-says').innerText(), /The order says/);
      assert.equal(await page.locator('.monster.drowsy').count(), 1, 'woken, it is drowsy');
      const part = await page.locator('.mon-part:not(.on)').first().getAttribute('data-arg');
      await dragTo(page, `.mon-part[data-arg="${part}"]`, '.mon-stage');
      assert.equal(
        await page.locator(`.mon-part[data-arg="${part}"].on`).count(),
        1,
        'a part dragged onto the monster'
      );
      assert.deepEqual(errors, []);
      await context.close();
    }
    // What the monster says never covers it, and the workshop fits without scrolling on a phone, a
    // portrait tablet and a laptop, before and after waking it.
    const { complaintFor: complaint, PARTS: P } = await import(
      require('url').pathToFileURL(path.join(root, 'src/templates/fun/monster.js')).href
    );
    const longest = Object.entries(P)
      .flatMap(([f, p]) => p.values.map(v => complaint({ [f]: v }, f)))
      .sort((a, b) => b.length - a.length)[0];
    for (const [w, h] of [
      [360, 640],
      [600, 900],
      [768, 1024],
      [1100, 820]
    ]) {
      const { context, page, errors } = await open('#/try/monster-maker', {
        seed: state({ band: '8-12' }),
        viewport: { width: w, height: h }
      });
      await page.waitForSelector('.mon');
      const look = () =>
        page.evaluate(() => {
          const s = document.querySelector('.stage'),
            // The whole drawing area: a hat on long legs reaches its very top.
            b = document.querySelector('.monster').getBoundingClientRect(),
            say = document.querySelector('.mon-says')?.getBoundingClientRect();
          const covers =
            say &&
            say.bottom > b.top + 1 &&
            say.top < b.bottom - 1 &&
            say.right > b.left + 1 &&
            say.left < b.right - 1;
          return { over: s.scrollHeight - s.clientHeight, covers: !!covers };
        });
      assert.equal((await look()).over <= 1, true, `${w}×${h}: fits before waking`);
      await page.click('[data-act="wake"]');
      await page.waitForSelector('.mon-says');
      // Whatever the order, the longest thing it can say still does not cover it.
      await page.evaluate(t => (document.querySelector('.mon-says').textContent = t), longest);
      const after = await look();
      assert(after.over <= 1, `${w}×${h}: fits after waking (${after.over}px)`);
      assert.equal(after.covers, false, `${w}×${h}: what it says does not cover the monster`);
      assert.deepEqual(errors, []);
      await context.close();
    }
    {
      const { context, page, errors } = await open('#/try/rhyme-pond', { seed: state({ band: '5-8' }) });
      await page.waitForSelector('.pond');
      const pad = (await page.locator('.pond-word b').innerText()).trim();
      const p = PONDS[pad];
      const no = p.other[0];
      await page.click(`.pond-frog[data-arg="${no}"]`);
      assert.match(await caption(page), /do not|look alike/);
      assert.equal(
        await page.locator('.pond-sitter').count(),
        0,
        'a frog that does not rhyme stays on the bank'
      );
      await dragTo(page, `.pond-frog[data-arg="${p.rhyme[0]}"]`, '.pond-pad');
      assert.equal(await page.locator('.pond-sitter').count(), 1, 'a rhyming frog dragged onto the pad');
      assert.deepEqual(errors, []);
      await context.close();
    }
    // Ages 8–12: Rhyme pond is Rhyme lyrics, a friend's song. Word cards that rhyme become the next
    // lines (tap or drag); a look-alike stays out and the game says why; the friend sings the verse.
    {
      const { pathToFileURL } = require('url');
      const { PONDS, LINES } = await import(
        pathToFileURL(path.join(root, 'src/templates/fun/frogs.js')).href
      );
      const { goalById } = await import(pathToFileURL(path.join(root, 'src/data/goals.js')).href);
      for (const pad of goalById('rhyme-pond').bands['8-12'])
        for (const w of [pad, ...PONDS[pad].rhyme]) {
          assert(LINES[w], `a song line for ${w}`);
          assert(LINES[w].endsWith(' ' + w), `${w}: the line ends with the word`);
        }
      for (const vp of [
        { width: 1280, height: 800 },
        { width: 360, height: 640 }
      ]) {
        const { context, page, errors } = await open('#/try/rhyme-pond', {
          seed: state({ band: '8-12' }),
          viewport: vp
        });
        await page.waitForSelector('.lyr');
        assert.equal(await page.locator('.pond, .frog-svg').count(), 0, 'no frogs at 8–12');
        assert.match(await page.locator('h1').first().innerText(), /Rhyme lyrics/);
        const pad = (await page.locator('.lyr-line b').first().innerText()).trim();
        const p = PONDS[pad];
        await page.click(`.lyr-card[data-arg="${p.other[0]}"]`);
        assert.match(await caption(page), /do not|look alike/);
        assert.equal(
          await page.locator('.lyr-line:not(.lyr-gap)').count(),
          1,
          'a word that does not rhyme stays out'
        );
        await dragTo(page, `.lyr-card[data-arg="${p.rhyme[0]}"]`, '.lyr-sheet');
        assert.equal(
          await page.locator('.lyr-line:not(.lyr-gap)').count(),
          2,
          'the dragged card is the next line'
        );
        assert.equal(
          (await page.locator('.lyr-line').nth(1).textContent()).replace(/[\s♪]+/g, ' ').trim(),
          LINES[p.rhyme[0]],
          'the word ends its line in the song'
        );
        await page.evaluate(() => (window.__pace = 1));
        for (const w of p.rhyme.slice(1)) await page.click(`.lyr-card[data-arg="${w}"]`);
        await page.waitForSelector('.lyr.sung');
        assert.match(await page.locator('.say-text').innerText(), /^Zara sings: “.+\.” .+they all rhyme\.$/);
        // The verse stays on screen, every line sung (lit, with its note).
        assert.equal(await page.locator('.lyr.sung .lyr-sing').count(), p.rhyme.length + 1);
        const fit = await page.evaluate(() => {
          const s = document.querySelector('.stage');
          const lines = [...document.querySelectorAll('.lyr-line')].some(
            l => l.scrollWidth > l.clientWidth + 1
          );
          return [s.scrollHeight - s.clientHeight, document.documentElement.scrollWidth - innerWidth, lines];
        });
        assert.deepEqual(fit, [0, 0, false], `${vp.width}: the sheet and cards fit, every line whole`);
        assert.deepEqual(errors, []);
        await context.close();
      }
    }
    {
      const { context, page, errors } = await open('#/try/body-clues', { seed: state({ band: '5-8' }) });
      await page.waitForSelector('.bc');
      const c = await page.locator('.bc-chip').first().getAttribute('data-arg');
      const wrongPlace = Object.keys({ face: 1, chest: 1, tummy: 1, hands: 1, legs: 1 }).find(
        x => x !== CLUES[c].place
      );
      await page.click(`.bc-chip[data-arg="${c}"]`);
      await page.click(`.bc-place[data-arg="${wrongPlace}"]`);
      assert.match(await caption(page), /is not on the/);
      await dragTo(page, `.bc-chip[data-arg="${c}"]`, `.bc-place[data-arg="${CLUES[c].place}"]`);
      assert.equal(await page.locator('.bc-place.has').count(), 1, 'a clue dragged onto the body');
      assert.deepEqual(errors, []);
      await context.close();
    }
    // Each friend's card shows their new game in every age group.
    for (const band of ['3-5', '8-12']) {
      const { context, page, errors } = await open('#/', { seed: state({ band }) });
      await page.click('.ring-kid[data-arg="lily"]');
      await page.waitForSelector('.offer-card');
      assert.match(await page.locator('.offer-steps').innerText(), /Window mosaic/);
      assert.match(
        await page.locator('.offer-steps').innerText(),
        band === '8-12' ? /Rhyme lyrics/ : /Rhyme pond/
      );
      assert.deepEqual(errors, []);
      await context.close();
    }
  }

  // 1l. Round 16: eight more games, each built on a well-studied way of teaching (number-line board
  // games, word chains, colourful sentence building, thought bubbles, a brave ladder, card sorting with
  // a switch, word webs and a stop-and-go game). Each friend has their own one, third in the course.
  {
    const { pathToFileURL } = require('url');
    const src = f => pathToFileURL(path.join(root, 'src', f)).href;
    const { cards } = await import(src('templates/more/snail.js'));
    const { CHAINS, PICS, parse, change } = await import(src('templates/more/wordchain.js'));
    const { frame, sentence, meaning } = await import(src('templates/more/puppets.js'));
    const { belief } = await import(src('templates/more/teddylook.js'));
    const { FEARS, stepsFor } = await import(src('templates/more/brave.js'));
    const { bagFor, rules } = await import(src('templates/more/sorter.js'));
    const { WORDS, CARDS, spokesFor, describe } = await import(src('templates/more/wordweb.js'));
    const { plan, goalSpot } = await import(src('templates/more/lights.js'));
    const { GOALS } = await import(src('data/goals.js'));
    const { KIDS, courseFor } = await import(src('art/children.js'));
    const { rng } = await import(src('core/util.js'));
    const NEW = {
      'teddy-look': 'leo',
      'puppet-show': 'mia',
      'brave-steps': 'sam',
      'snail-race': 'ava',
      'word-web': 'noah',
      'word-chain': 'zara',
      'switch-sort': 'ben',
      'light-toys': 'lily'
    };
    assert.equal(new Set(Object.keys(NEW).map(id => GOALS.find(g => g.id === id).area)).size, 8);
    for (const band of ['3-5', '5-8', '8-12'])
      for (const k of KIDS) {
        const list = courseFor(k, { band }).goals;
        const own = Object.keys(NEW).find(id => NEW[id] === k.id);
        assert.equal(list[2], own, `${k.id} ${band}: their own new game comes third`);
      }
    // Every goal explains itself to the grown-up and names its evidence honestly.
    for (const id of Object.keys(NEW)) {
      const g = GOALS.find(x => x.id === id);
      for (const f of ['why', 'how', 'away', 'evidence']) assert(g[f], `${id}: ${f}`);
    }
    // Snail race: the two cards always land the snail exactly on 100.
    for (let s = 0; s < 50; s++) {
      const c = cards(rng(s));
      assert.equal(c.start + c.cards[0] + c.cards[1], 100);
      assert(
        c.cards.every(n => n > 10),
        'each card needs jumps of ten'
      );
    }
    // Word chain: every step changes exactly one sound, and every word has a picture.
    for (const [k, chain] of Object.entries(CHAINS))
      for (const [i, w] of chain.entries()) {
        const word = parse(w).join('');
        assert(PICS[word], `${k}: a picture for ${word}`);
        if (i) assert(change(parse(chain[i - 1]), parse(w)) >= 0, `${k}: ${chain[i - 1]} → ${w}`);
      }
    // Puppet show: what the cards say is what the puppets do; the wrong kind of card is caught.
    const passive = frame(false, true);
    assert.deepEqual(meaning(['cat', 'is', 'chases', 'by', 'dog'], passive), {
      getter: 'cat',
      verb: 'chases',
      doer: 'dog'
    });
    assert.equal(
      sentence({ doer: 'dog', verb: 'chases', getter: 'cat' }, true),
      'The cat is chased by the dog.'
    );
    assert.deepEqual(meaning(['chases', 'dog', 'cat'], frame(false, false)), { bad: 0 });
    // Where will Teddy look: where he last saw it.
    assert.equal(belief([{ from: 'red', to: 'blue', seen: false }]), 'red');
    assert.equal(belief([{ from: 'red', to: 'blue', seen: true }]), 'blue');
    assert.equal(
      belief([
        { from: 'red', to: 'blue', seen: true },
        { from: 'blue', to: 'basket', seen: false }
      ]),
      'blue'
    );
    // Brave steps: small to big, always ending with the goal itself.
    for (const [k, f] of Object.entries(FEARS)) {
      assert.equal(f.steps.length, 5, k);
      for (const n of [3, 4, 5]) {
        const s = stepsFor(k, n);
        assert.equal(s.length, n);
        assert.equal(s[s.length - 1], 4, `${k}: the last rung is the goal`);
      }
    }
    // Post office: the two rules give different bags for a mixed parcel; the sign changes.
    const redMoon = { colour: 'red', shape: 'moon' };
    assert.notEqual(bagFor(redMoon, 'colour'), bagFor(redMoon, 'shape'));
    assert.equal(bagFor({ ...redMoon, gold: true }, 'border'), bagFor(redMoon, 'shape'));
    assert.equal(new Set(rules(0, 'colour', 6)).size, 2, 'the sign changes for little ones too');
    assert.deepEqual(rules(1, 'shape', 9).join(), 'shape,shape,shape,colour,colour,colour,shape,shape,shape');
    // Word web: every word's right cards exist, and the sentences are good English.
    for (const [k, w] of Object.entries(WORDS)) {
      for (const s of ['group', 'where', 'does', 'has']) if (w[s]) assert(CARDS[w[s]], `${k}: ${s}`);
      for (const step of [0, 1, 2]) assert.equal(spokesFor(k, step).length, [2, 3, 4][step], k);
    }
    assert.match(
      describe({ id: 'apple', spokes: ['group', 'does'] }),
      /^An apple is a fruit\. You can eat it\.$/
    );
    const pics = Object.values(CARDS).map(c => c[0]);
    assert.equal(new Set(pics).size, pics.length, 'every word-web card has its own picture');
    // Traffic light toys: every go move really moves a toy; red never comes first.
    for (let s = 0; s < 40; s++)
      for (const step of [0, 1, 2]) {
        const p = plan(step, rng(s), false);
        assert.notEqual(p.asks[0].light, 'red');
        const at = { ...p.at };
        for (const a of p.asks) {
          const to = goalSpot(a, a.light);
          if (to) {
            assert.notEqual(at[a.toy], to, 'the toy goes somewhere new');
            at[a.toy] = to;
          }
          if (step < 2) assert.notEqual(a.light, 'purple', 'purple is only for 8–12');
        }
      }

    const words = page =>
      page.evaluate(() => {
        const out = [];
        for (const el of document.querySelectorAll('.stage button, .stage [data-drag]')) {
          const text = el.innerText.trim();
          if (!/[a-z]{2}/i.test(text) || el.querySelector('svg, img, .tok')) continue;
          // Plain places to put a card (they show what kind of card goes there), the Show button, and
          // letter tiles such as “sh” in the word chain (the letters themselves are what is practised).
          if (['place', 'rung', 'show', 'climb', 'letter', 'slot'].includes(el.dataset.act)) continue;
          out.push(`${el.dataset.act || 'drag'}: ${text}`);
        }
        return out;
      });
    const fits = page =>
      page.evaluate(() => {
        const out = [];
        if (document.documentElement.scrollWidth > innerWidth + 1) out.push('the page scrolls sideways');
        const help = document.querySelector('[data-act="help"]');
        if (help && help.getBoundingClientRect().bottom > innerHeight + 1)
          out.push('Help is below the screen');
        const stage = document.querySelector('.stage')?.getBoundingClientRect();
        for (const el of document.querySelectorAll('.stage button, .stage p')) {
          const r = el.getBoundingClientRect();
          if (stage && r.width && (r.right > stage.right + 2 || r.left < stage.left - 2))
            out.push('outside the game: ' + el.textContent.trim().slice(0, 30));
        }
        return out;
      });
    // How each game grows with the age group (what the first screen shows).
    const GROWS = {
      'teddy-look': ['.tl-spot', [2, 3, 3]],
      'brave-steps': ['.brave-rung', [3, 4, 5]],
      'snail-race': ['.snail-sq', [10, 20, 0]],
      'light-toys': ['.lt-light i', [2, 2, 3]],
      'word-web': ['.web-thread', [2, 3, 4]]
    };
    for (const id of Object.keys(NEW))
      for (const [b, band] of ['3-5', '5-8', '8-12'].entries())
        for (const viewport of [
          { width: 1280, height: 800 },
          { width: 375, height: 740 }
        ]) {
          if (viewport.width < 400 && band !== '5-8') continue;
          const { context, page, errors } = await open('#/try/' + id, { seed: state({ band }), viewport });
          await page.waitForSelector('.play.task .stage');
          if (GROWS[id])
            assert.equal(await page.locator(GROWS[id][0]).count(), GROWS[id][1][b], `${id} ${band}: grows`);
          if (viewport.width > 400 && band === '5-8') await axeCheck(page, id);
          const seen = new Set(),
            bad = new Set();
          for (let step = 0; step < 400 && !(await page.locator('.end').count()); step++) {
            if (await page.locator('.stage').count()) {
              (await words(page)).forEach(w => seen.add(w));
              if (step % 3 === 0) (await fits(page)).forEach(w => bad.add(w));
            }
            if (await page.locator('[data-act="startNext"]').count()) {
              await page.click('[data-act="startNext"]');
              continue;
            }
            const glow = page.locator('.stage .help-glow');
            const help = page.locator('[data-act="help"]:not([disabled])');
            if (await glow.count()) await glow.first().click({ force: true });
            else if (await help.count()) await help.first().click();
            else await page.waitForTimeout(200);
            await page.waitForTimeout(60);
          }
          const tag = `${id} ${band} ${viewport.width}`;
          assert(await page.locator('.end').count(), `${tag} finishes`);
          assert.deepEqual([...seen], [], `${tag}: every option has a picture`);
          assert.deepEqual([...bad], [], `${tag}: nothing is cut off`);
          assert.deepEqual(errors, []);
          await context.close();
        }

    // Wrong moves have a visible consequence, and dragging works as well as tapping.
    const game = async (id, band) => {
      const r = await open('#/try/' + id, { seed: state({ band }) });
      await r.page.waitForSelector('.play.task .stage');
      return r;
    };
    {
      // Teddy: the toy is dragged out of its box into another; then Teddy looks where HE thinks it is.
      const { context, page, errors } = await game('teddy-look', '3-5');
      const watching = await page.locator('.tl-window.watching').count();
      const from = await page.locator('.tl-spot[data-drag="toy"]').getAttribute('data-arg');
      const to = await page.locator(`.tl-spot:not([data-arg="${from}"])`).first().getAttribute('data-arg');
      await dragTo(page, '.tl-spot[data-drag="toy"]', `.tl-spot[data-arg="${to}"]`);
      await page.waitForSelector('.tl-teddy.room');
      if (watching) {
        // Teddy saw the move: guessing the old place is explained (seeing means knowing).
        await page.click(`.tl-spot[data-arg="${from}"]`);
        assert.match(await caption(page), /Seeing means knowing/);
      } else {
        // Pointing at where the toy really is: Teddy did not see it move, so he looks in the old place.
        await page.click(`.tl-spot[data-arg="${to}"]`);
        assert.match(await caption(page), /where he last saw it/);
        assert.equal(await page.locator('.tl-teddy.at-' + from).count(), 1, 'Teddy goes to the old place');
        await page.click(`.tl-spot[data-arg="${to}"]`);
        await page.waitForSelector('.tl-yay');
      }
      assert.deepEqual(errors, []);
      await context.close();
    }
    {
      // Puppets: a sentence that does not match the picture is still acted out, then explained.
      const { context, page, errors } = await game('puppet-show', '3-5');
      const want = (await page.locator('.pup-picture').getAttribute('aria-label')).match(/The (\w+) (\w+)\./);
      const other = await page
        .locator(`.pup-card.animal:not([data-arg="${want[1]}"])`)
        .first()
        .getAttribute('data-arg');
      await page.click('[data-act="show"]');
      assert.match(await caption(page), /Fill every place/);
      await dragTo(page, `.pup-card[data-arg="${want[2]}"]`, '.pup-slot.doer');
      await page.click('[data-act="show"]');
      assert.match(await caption(page), /doing word/);
      await page.click('.pup-slot.doer');
      await page.click(`.pup-card[data-arg="${other}"]`);
      await page.click('.pup-slot.doer');
      await dragTo(page, `.pup-card[data-arg="${want[2]}"]`, '.pup-slot.verb');
      await page.click('[data-act="show"]');
      assert.match(await caption(page), /The puppets did it/);
      assert.match(await page.locator('.pup-says').innerText(), new RegExp(`The ${other} ${want[2]}`));
      assert.deepEqual(errors, []);
      await context.close();
    }
    {
      // Brave steps: a big step cannot go on the bottom rung; a dragged small step can.
      const { context, page, errors } = await game('brave-steps', '5-8');
      const args = await page.locator('.brave-card').evaluateAll(els => els.map(e => +e.dataset.arg));
      assert.equal(args.length, 4);
      await page.click(`.brave-card[data-arg="${Math.max(...args)}"]`);
      await page.click('.brave-rung[data-arg="0"]');
      assert.match(await caption(page), /bigger step/);
      assert.equal(await page.locator('.brave-rung.has').count(), 0);
      await dragTo(page, `.brave-card[data-arg="${Math.min(...args)}"]`, '.brave-rung[data-arg="0"]');
      assert.equal(await page.locator('.brave-rung.has').count(), 1, 'a step dragged onto the ladder');
      assert.deepEqual(errors, []);
      await context.close();
    }
    {
      // Post office: the wrong bag is explained; a dragged parcel goes in.
      const { context, page, errors } = await game('switch-sort', '5-8');
      const label = await page.locator('.post-parcel.first').getAttribute('aria-label');
      const p = { colour: /red/.test(label) ? 'red' : 'blue', shape: /star/.test(label) ? 'star' : 'moon' };
      const rule = /COLOUR/.test(await page.locator('.post-sign').innerText()) ? 'colour' : 'shape';
      const right = bagFor(p, rule);
      await page.click('.post-parcel.first');
      await page.click(`.post-bag[data-arg="${1 - right}"]`);
      assert.match(await caption(page), /The sign says/);
      assert.equal(await page.locator('.post-in svg').count(), 0, 'the parcel is not posted');
      await dragTo(page, '.post-parcel.first', `.post-bag[data-arg="${right}"]`);
      assert.equal(await page.locator(`.post-bag[data-arg="${right}"] .post-in svg`).count(), 1);
      assert.deepEqual(errors, []);
      await context.close();
    }
    {
      // Traffic lights: “Stay still” on green is explained; on green the toy is dragged to its place.
      const { context, page, errors } = await game('light-toys', '3-5');
      await page.click('[data-act="still"]');
      assert.match(await caption(page), /green means go/);
      const ask = await page.locator('.lt-says').innerText();
      const toy = ['ball', 'car', 'teddy', 'duck'].find(k => ask.includes('the ' + k + ' '));
      const spot = ask.includes('top shelf')
        ? 'top'
        : ask.includes('bottom shelf')
          ? 'bottom'
          : ask.includes('toy box')
            ? 'box'
            : 'mat';
      await dragTo(page, `.lt-toy[data-arg="${toy}"]`, `.lt-${spot} .lt-target`);
      assert.equal(await page.locator(`.lt-${spot} .lt-toy[data-arg="${toy}"]`).count(), 1, 'the toy moved');
      assert.match(await page.locator('.lt-count').innerText(), /^1 of/);
      assert.deepEqual(errors, []);
      await context.close();
    }
    {
      // Ages 8–12 play shared games in older settings, with a friend instead of Teddy: a club workshop,
      // a club room, the school café and the art club. The rules and actions are the same.
      const older = async (id, check) => {
        const { context, page, errors } = await game(id, '8-12');
        await check(page);
        const text =
          (await page.locator('.say-text').innerText()) + (await page.locator('.stage').innerText());
        assert.doesNotMatch(text, /Teddy|toy box|picnic/i, id + ': no playroom words for ages 8–12');
        assert.deepEqual(errors, [], id);
        await context.close();
      };
      await older('light-toys', async page => {
        assert.match(
          await page.locator('h1').first().innerText(),
          /Traffic light workshop/,
          'the older name'
        );
        assert.equal(await page.locator('.lt-in-workshop .lt-face').count(), 1, 'a friend asks');
        assert.match(
          await page.locator('.say-text').innerText(),
          /^\w+ says: “Put the (hammer|tape|paintbrush|screwdriver) /
        );
        assert.match(await page.locator('.lt-room').innerText(), /toolbox[\s\S]*workbench/);
        // The tools stand on the workbench and shelves: no gap under them.
        const gap = await page.evaluate(() =>
          [...document.querySelectorAll('.lt-top, .lt-bottom, .lt-mat')].map(s => {
            const toy = s.querySelector('.lt-toy');
            return toy
              ? Math.round(
                  s.getBoundingClientRect().bottom -
                    parseFloat(getComputedStyle(s).borderBottomWidth) -
                    toy.getBoundingClientRect().bottom
                )
              : 0;
          })
        );
        for (const g of gap) assert(g >= -1 && g <= 1, 'standing on the plank: ' + g);
      });
      await older('teddy-look', async page => {
        assert.equal(await page.locator('.tl-club .tl-kid').count(), 1, 'the friend, not Teddy');
        assert.match(
          await page.locator('.say-text').innerText(),
          /^\w+ put the (headphones|water bottle|sketchbook) in the (red crate|blue crate|basket) and went to lunch/
        );
      });
      await older('fair-share', async page => {
        assert.equal(await page.locator('.share-cafe').count(), 1);
        assert.match(await page.locator('.share-basket').innerText(), /^Tray: \d+/m);
        assert.match(await page.locator('.share-birds').innerText(), /For later: 0/);
      });
      await older('something-missing', async page => {
        assert.equal(await page.locator('.ms-room .kid-art').count(), 1, 'a friend helps in the art club');
        await page.click('[data-act="msAsk"]');
        assert.match(await page.locator('.say-text').innerText(), /^\w+: “Here you are!”/);
      });
      await older('rhyme-pond', async page => {
        assert.equal(await page.locator('.lyr-sheet .lyr-face').count(), 1, 'a friend’s song, not frogs');
        assert.equal(await page.locator('.pond, .frog-svg').count(), 0);
      });
    }
    {
      // Word web: a card that does not fit is explained; the right one is dragged onto its thread.
      const { context, page, errors } = await game('word-web', '5-8');
      const word = (await page.locator('.web-word b').innerText()).trim();
      const w = WORDS[word];
      const offered = await page.locator('.web-card').evaluateAll(els => els.map(e => e.dataset.arg));
      const wrong = offered.find(
        c =>
          ['fruit', 'animal', 'toy', 'tool', 'vehicle', 'clothes', 'furniture'].includes(c) && c !== w.group
      );
      if (wrong) {
        await page.click(`.web-card[data-arg="${wrong}"]`);
        await page.click('.web-thread[data-arg="0"]');
        assert.match(await caption(page), / is not /);
      }
      await dragTo(page, `.web-card[data-arg="${w.group}"]`, '.web-thread[data-arg="0"]');
      assert.equal(await page.locator('.web-thread.has').count(), 1, 'a card dragged onto its thread');
      assert.deepEqual(errors, []);
      await context.close();
    }
    {
      // Word chain: a letter in the wrong place says what word it made; the right one is dragged in.
      const { context, page, errors } = await game('word-chain', '3-5');
      const a = await page.locator('.chain-slot').count();
      const tiles = await page.locator('.chain-tile').evaluateAll(els => els.map(e => e.dataset.arg));
      // The first sound changes in every 3–5 chain, so a tile in the last place is always wrong.
      await page.click(`.chain-tile[data-arg="${tiles[0]}"]`);
      await page.click(`.chain-slot[data-arg="${a - 1}"]`);
      assert.match(await caption(page), /That makes|same word/);
      let made = false;
      for (const t of tiles) {
        await dragTo(page, `.chain-tile[data-arg="${t}"]`, '.chain-slot[data-arg="0"]');
        if (/Poof/.test(await caption(page))) {
          made = true;
          break;
        }
      }
      assert(made, 'a dragged letter makes the new word');
      assert.deepEqual(errors, []);
      await context.close();
    }
    {
      // Snail race 8–12: stopping short is explained. 3–5: the snail is dragged to where it lands.
      const r = await game('snail-race', '8-12');
      await r.page.click('[data-act="land"]');
      assert.match(await caption(r.page), /keep going/);
      assert.deepEqual(r.errors, []);
      await r.context.close();
      const { context, page, errors } = await game('snail-race', '3-5');
      await page.click('[data-act="spin"]');
      await page.waitForTimeout(400);
      await page.click('[data-act="help"]');
      // The help line appears above the game and moves the board down: let it settle before dragging.
      await page.waitForTimeout(500);
      const n = await page.locator('.snail-sq.help-glow').getAttribute('data-arg');
      await dragTo(page, '.snail-me', `[data-drop="s${n}"]`);
      assert.equal(
        await page.locator(`.snail-sq[data-arg="${n}"] .snail-me`).count(),
        1,
        'the snail was dragged on'
      );
      assert.deepEqual(errors, []);
      await context.close();
    }
  }

  // 1d. All games: the child opens the games page from the circle and plays any game straight away.
  {
    const { context, page, errors } = await open('#/', { seed: state({ rewards: ['bubbles', 'music'] }) });
    await page.click('[data-act="games"]');
    await page.waitForSelector('.games');
    assert.equal(
      await page.locator('.game-card').count(),
      77,
      '61 shared games and 8 for each older age group'
    );
    await axeCheck(page, 'games');
    const body = await page.locator('body').innerText();
    for (const name of RETIRED) assert(!body.includes(name), name);
    await page.click('[data-act="game"][data-arg="patterns"]');
    await page.waitForSelector('.play.task[data-template="pattern"]');
    assert.equal(await page.locator('.choose-reward').count(), 0, 'the game starts straight away');
    await playThrough(page);
    const s = await saved(page);
    assert.deepEqual([...new Set(s.trials.map(t => t.g))], ['patterns']);
    // Without taught letters the letter games are not offered.
    await page.evaluate(k => {
      const v = JSON.parse(AppStorage.getItem(k));
      v.child.taught = [];
      AppStorage.setItem(k, JSON.stringify(v));
    }, KEY);
    await page.goto('https://spot-match.test/#/games');
    await page.reload();
    await page.waitForSelector('.games');
    assert.equal(
      await page.locator('[data-arg="letters"], [data-arg="build-words"], [data-arg="first-sounds"]').count(),
      0
    );
    assert.deepEqual(errors, []);
    await context.close();
  }

  // 1c. The voice: a calm, natural woman's voice is chosen over robotic or male voices, unless the
  // grown-up picks another one. The browser's voice list arrives late (as in Chrome): speech waits for
  // it instead of starting in the device's default (often a man's) voice. Natural pitch.
  {
    const { context, page, errors } = await open('#/', { seed: state({ voice: true, voiceChosen: true }) });
    await context.close();
    const ctx = await browser.newContext();
    const p2 = await ctx.newPage();
    await p2.route('https://spot-match.test/**', r => {
      const n = new URL(r.request().url()).pathname.slice(1) || 'index.html';
      return r.fulfill({
        contentType: types[path.extname(n)] || 'text/html',
        body: fs.readFileSync(path.join(root, 'dist', n))
      });
    });
    await p2.addInitScript(
      ([key, value]) => {
        // localService: false marks online voices (they send the words to the voice provider).
        const voices = [
          { name: 'eSpeak English', lang: 'en', localService: true },
          { name: 'Daniel', lang: 'en-GB', localService: true },
          { name: 'Microsoft David - English (United States)', lang: 'en-US', localService: true },
          { name: 'Serena (Enhanced)', lang: 'en-GB', localService: true },
          {
            name: 'Microsoft Sonia Online (Natural) - English (United Kingdom)',
            lang: 'en-GB',
            localService: false
          },
          { name: 'Google UK English Female', lang: 'en-GB', localService: false },
          { name: 'Zarvox', lang: 'en-US', localService: true },
          { name: 'Thomas', lang: 'fr-FR', localService: true }
        ];
        window.spoken = [];
        let loaded = false;
        const heard = [];
        // No voices at first; the list arrives a moment later with a voiceschanged event.
        setTimeout(() => {
          loaded = true;
          heard.forEach(fn => fn());
        }, 400);
        Object.defineProperty(window, 'speechSynthesis', {
          value: {
            getVoices: () => (loaded ? voices : []),
            speak: u => {
              window.spoken.push({ text: u.text, voice: u.voice?.name, rate: u.rate, pitch: u.pitch });
              setTimeout(() => u.onend?.(), 10);
            },
            cancel() {},
            addEventListener: (type, fn) => type === 'voiceschanged' && heard.push(fn),
            removeEventListener() {}
          }
        });
        window.SpeechSynthesisUtterance = function (text) {
          this.text = text;
        };
        if (!sessionStorage.getItem('seeded')) {
          sessionStorage.setItem('seeded', '1');
          localStorage.setItem(key, JSON.stringify(value));
        }
      },
      [KEY, state({ voice: true, voiceChosen: true })]
    );
    await p2.goto('https://spot-match.test/#/');
    await p2.click('[data-act="kid"][data-arg="mia"]');
    await p2.waitForFunction(() => window.spoken.length > 0);
    let spoken = await p2.evaluate(() => window.spoken);
    assert.equal(spoken.length, 1, 'one hello, spoken once the voices are there');
    assert.equal(spoken.at(-1).voice, 'Serena (Enhanced)', 'the best on-device voice, never an online one');
    assert.match(spoken.at(-1).text, /Hello! I talk with my tablet\. My friends don’t always understand/);
    assert(spoken.at(-1).rate >= 0.9 && spoken.at(-1).rate <= 1, 'a little slower than usual, not odd');
    assert.equal(spoken.at(-1).pitch, 1, 'the voice keeps its own pitch');
    await p2.goto('https://spot-match.test/#/grown/child');
    await p2.waitForSelector('#f-voice-name');
    for (const online of ['Google UK English Female', 'Sonia Online'])
      assert.equal(
        await p2.locator('#f-voice-name option', { hasText: online }).count(),
        0,
        `${online} not offered`
      );
    await p2.selectOption('#f-voice-name', 'Daniel');
    await p2.click('[data-act="tryVoice"]');
    spoken = await p2.evaluate(() => window.spoken);
    assert.equal(spoken.at(-1).voice, 'Daniel');
    assert.equal(await p2.locator('#f-voice-name option', { hasText: 'Zarvox' }).count(), 0);
    // An online voice saved by an earlier version is not used: the best on-device voice speaks instead.
    await p2.evaluate(k => {
      const s = JSON.parse(AppStorage.getItem(k));
      s.child.voiceName = 'Google UK English Female';
      AppStorage.setItem(k, JSON.stringify(s));
    }, KEY);
    await p2.reload();
    await p2.waitForSelector('#f-voice-name');
    await p2.click('[data-act="tryVoice"]');
    await p2.waitForFunction(n => window.spoken.length > n, 0);
    spoken = await p2.evaluate(() => window.spoken);
    assert.equal(spoken.at(-1).voice, 'Serena (Enhanced)');
    assert.deepEqual(errors, []);
    await ctx.close();
  }
  // 1d. No computer voice in Slovenian, Croatian, Slovak and Romanian (the browsers' voices for them are not
  // good enough yet): even with the voice on and a local voice for the language, nothing is spoken, the
  // voice switches are hidden and Child settings says why. German keeps its voice.
  for (const [code, voiceLang, speaks] of [
    ['sl', 'sl-SI', false],
    ['hr', 'hr-HR', false],
    ['sk', 'sk-SK', false],
    ['ro', 'ro-RO', false],
    ['de', 'de-DE', true]
  ]) {
    const ctx = await browser.newContext();
    const p2 = await ctx.newPage();
    const errors = [];
    p2.on('pageerror', e => errors.push(String(e)));
    await p2.route('https://spot-match.test/**', r => {
      const n = new URL(r.request().url()).pathname.slice(1) || 'index.html';
      return r.fulfill({
        contentType: types[path.extname(n)] || 'text/html',
        body: fs.readFileSync(path.join(root, 'dist', n))
      });
    });
    await p2.addInitScript(
      ([key, value, voiceLang]) => {
        const voices = [{ name: 'Local ' + voiceLang, lang: voiceLang, localService: true }];
        window.spoken = [];
        Object.defineProperty(window, 'speechSynthesis', {
          value: {
            getVoices: () => voices,
            speak: u => {
              window.spoken.push(u.text);
              setTimeout(() => u.onend?.(), 10);
            },
            cancel() {},
            addEventListener() {},
            removeEventListener() {}
          }
        });
        window.SpeechSynthesisUtterance = function (text) {
          this.text = text;
        };
        if (!sessionStorage.getItem('seeded')) {
          sessionStorage.setItem('seeded', '1');
          localStorage.setItem(key, JSON.stringify(value));
        }
      },
      [KEY, state({ voice: true, voiceChosen: true, lang: code }), voiceLang]
    );
    await p2.goto('https://spot-match.test/#/');
    await p2.waitForSelector('.entrance');
    assert.equal(await p2.evaluate(() => document.documentElement.lang), code);
    assert.equal(
      await p2.locator('.entrance .voice-switch').count(),
      speaks ? 1 : 0,
      `${code}: voice switch`
    );
    await p2.click('[data-act="kid"][data-arg="mia"]');
    await p2.waitForTimeout(1200);
    const spoken = await p2.evaluate(() => window.spoken);
    if (speaks) assert(spoken.length > 0, `${code}: the computer voice speaks`);
    else assert.deepEqual(spoken, [], `${code}: no computer voice`);
    await p2.goto('https://spot-match.test/#/grown/child');
    await p2.waitForSelector('#f-voice');
    assert.equal(await p2.locator('.no-computer-voice').count(), speaks ? 0 : 1, `${code}: says why`);
    assert.equal(await p2.locator('#f-rate').count(), speaks ? 1 : 0, `${code}: speaking speed`);
    assert.equal(await p2.locator('[data-act="tryVoice"]').count(), speaks ? 1 : 0, `${code}: try the voice`);
    assert.deepEqual(errors, []);
    await ctx.close();
  }
  {
    // Pictures found from a task's English name still show in another language: the afternoon planner's
    // task cards in Slovak each keep their picture (they were blank when the names were translated).
    const ctx = await browser.newContext({ viewport: { width: 390, height: 760 } });
    const p2 = await ctx.newPage();
    const errors = [];
    p2.on('pageerror', e => errors.push(String(e)));
    await p2.route('https://spot-match.test/**', r => {
      const n = new URL(r.request().url()).pathname.slice(1) || 'index.html';
      return r.fulfill({
        contentType: types[path.extname(n)] || 'text/html',
        body: fs.readFileSync(path.join(root, 'dist', n))
      });
    });
    await p2.addInitScript(
      ([key, value]) => {
        if (!sessionStorage.getItem('seeded')) {
          sessionStorage.setItem('seeded', '1');
          localStorage.setItem(key, JSON.stringify(value));
        }
      },
      [KEY, state({ lang: 'sk', band: '8-12' })]
    );
    await p2.goto('https://spot-match.test/#/game/day-planner');
    await p2.waitForSelector('.plan-card');
    const cards = await p2.locator('.plan-card').evaluateAll(cs =>
      cs.map(c => ({
        name: c.querySelector('b')?.textContent,
        pic: !!c.querySelector('.tok')?.innerHTML.trim()
      }))
    );
    assert(cards.length >= 3, 'the planner has task cards');
    for (const c of cards) assert(c.pic, `sk: “${c.name}” has its picture`);
    assert.notEqual(cards[0].name, 'Snack', 'the names are in Slovak');
    assert.deepEqual(errors, []);
    await ctx.close();
  }
  {
    // Only online voices in this browser: the app stays silent (the words stay on the screen) and says why.
    const ctx = await browser.newContext({ viewport: { width: 1100, height: 820 } });
    const p3 = await ctx.newPage();
    const errors = [];
    p3.on('pageerror', e => errors.push(e.message));
    await p3.route('https://spot-match.test/**', r => {
      const n = new URL(r.request().url()).pathname.slice(1) || 'index.html';
      return r.fulfill({
        contentType: types[path.extname(n)] || 'text/html',
        body: fs.readFileSync(path.join(root, 'dist', n))
      });
    });
    await p3.addInitScript(
      ([key, value]) => {
        const voices = [
          { name: 'Google US English', lang: 'en-US', localService: false },
          {
            name: 'Microsoft Aria Online (Natural) - English (United States)',
            lang: 'en-US',
            localService: false
          }
        ];
        window.spoken = [];
        Object.defineProperty(window, 'speechSynthesis', {
          value: {
            getVoices: () => voices,
            speak: u => window.spoken.push(u.text),
            cancel() {},
            addEventListener() {},
            removeEventListener() {}
          }
        });
        window.SpeechSynthesisUtterance = function (text) {
          this.text = text;
        };
        if (!sessionStorage.getItem('seeded')) {
          sessionStorage.setItem('seeded', '1');
          localStorage.setItem(key, JSON.stringify(value));
        }
      },
      [KEY, state({ voice: true, voiceChosen: true })]
    );
    await p3.goto('https://spot-match.test/#/play');
    await p3.waitForSelector('.stage');
    await p3.waitForTimeout(600);
    await p3.goto('https://spot-match.test/#/grown/child');
    await p3.waitForSelector('[data-act="tryVoice"]');
    await p3.click('[data-act="tryVoice"]');
    await p3.waitForTimeout(300);
    assert.deepEqual(await p3.evaluate(() => window.spoken), [], 'nothing is spoken with an online voice');
    assert.equal(await p3.locator('#f-voice-name').count(), 0, 'no online voice to choose');
    assert.match(await p3.locator('.grown').innerText(), /no English voice that runs on this device/);
    assert.deepEqual(errors, []);
    await ctx.close();
  }

  // 2. Help ladder ("try first, then help"): a try that does not fit adds a step and is recorded.
  {
    const { context, page, errors } = await open('#/play', { seed: state() });
    await page.waitForSelector('[data-act="pick"]');
    const target = await page.evaluate(() => document.querySelector('.speech-word').textContent.trim());
    const wrong = page
      .locator('[data-act="pick"]')
      .filter({ hasNot: page.locator(`img[alt="${target}"]`) })
      .first();
    await wrong.click();
    assert.equal(await page.locator('.stage .help-glow').count(), 1, 'glow after one try that did not fit');
    assert.equal(await page.locator('.stage').getAttribute('data-help'), '1');
    await page.click('[data-act="help"]');
    assert.equal(await page.locator('.stage .help-hand').count(), 1, 'pointing hand at step 2');
    await page.click('[data-act="help"]');
    assert.equal(await page.locator('.speech .bubble-pic').count(), 1, 'the picture is shown at step 3');
    assert(await page.locator('[data-act="help"]').isDisabled());
    // Keyboard: Enter on the glowing choice.
    await page.locator('.stage .help-glow').focus();
    await page.keyboard.press('Enter');
    await page.waitForFunction(k => JSON.parse(AppStorage.getItem(k)).trials.length === 1, KEY);
    const [trial] = (await saved(page)).trials;
    assert.equal(trial.g, 'know-things');
    assert.equal(trial.x.replace(/-/g, ' '), target, 'the target is saved');
    assert.equal(trial.p, 3);
    assert.equal(trial.w, 1);
    assert.equal(trial.ok, true);
    await playThrough(page);
    const after = await saved(page);
    assert.equal(after.trials.length, 3);
    assert.equal(after.sessions.length, 1);
    assert.equal(after.sessions[0].r, 'bubbles');
    assert.deepEqual(errors, []);
    await context.close();
  }

  // 3. Every activity can be finished, and a full mixed session runs from treat choice to the end.
  {
    const all = [
      'know-things',
      'sort-groups',
      'in-on-under',
      'ask-want',
      'ask-more',
      'routines',
      'spy-clues',
      'letters',
      'build-words',
      'calm-breathe',
      'calm-choose'
    ];
    const { context, page, errors } = await open('#/', {
      seed: state({ activities: 11, rewards: ['bubbles', 'music'] }, all)
    });
    await page.click('[data-act="play"]');
    await page.waitForSelector('.choose-reward');
    // The treat screen shows the games first: the treats are not mistaken for the activities.
    assert.equal(await page.locator('.choose-games li').count(), 11);
    await page.click('[data-act="reward"][data-arg="music"]');
    await playThrough(page);
    const s = await saved(page);
    assert.deepEqual([...new Set(s.trials.map(t => t.g))].sort(), [...all].sort());
    assert.equal(s.sessions[0].n, 11);
    assert.equal(s.sessions[0].r, 'music');
    assert.deepEqual(errors, []);
    await context.close();
  }

  // 3a. A friend's course with two treats set up starts straight on the friend's first game.
  {
    const { context, page, errors } = await open('#/', { seed: state({ rewards: ['bubbles', 'music'] }) });
    await page.click('[data-act="kid"][data-arg="zara"]');
    await page.click('[data-act="withKid"]');
    await page.waitForSelector('.play.task[data-template="sounds"]');
    assert.equal(await page.locator('.choose-reward').count(), 0);
    assert.equal(
      await page.locator('.schedule .sched').count(),
      9,
      'eight games (four of hers and four newer ones), then the treat'
    );
    assert.deepEqual(errors, []);
    await context.close();
  }

  // 3a2. Treats take turns: after a session that ended with bubbles, the next one ends with music.
  {
    const seed = state({ rewards: ['bubbles', 'music', 'garden'] });
    seed.sessions = [{ t: Date.now() - 1000, n: 3, r: 'bubbles' }];
    const { context, page, errors } = await open('#/', { seed });
    await page.click('[data-act="kid"][data-arg="lily"]');
    await page.click('[data-act="withKid"]');
    await page.waitForSelector('.play.task');
    assert.equal(await page.locator('.reward-step[aria-label="Then: Music circle"]').count(), 1);
    assert.deepEqual(errors, []);
    await context.close();
  }

  // 3a3. The flower garden treat: seeds first, then water twice; drag or tap, select then place.
  {
    const { context, page, errors } = await open('#/', {
      seed: state({ rewards: ['garden'], activities: 1 }, ['count-5'])
    });
    await page.click('[data-act="play"]');
    for (let i = 0; i < 200 && !(await page.locator('.reward-screen').count()); i++) {
      const glow = page.locator('.stage .help-glow');
      if (await glow.count()) await tap(glow.first(), { force: true });
      else await tap(page.locator('[data-act="help"]:not([disabled])').first());
      await page.waitForTimeout(80);
    }
    await page.waitForSelector('.garden');
    await page.click('.garden-pot[data-arg="0"]');
    assert.match(await page.locator('.garden-status').innerText(), /seeds first/);
    await dragTo(page, '.garden-tool[data-arg="seeds"]', '.garden-pot[data-arg="0"]');
    assert.equal(await page.locator('.garden-pot[data-arg="0"]').getAttribute('aria-label'), 'Pot 1: a seed');
    await page.click('.garden-tool[data-arg="seeds"]');
    for (const i of [1, 2, 3, 4]) await page.click(`.garden-pot[data-arg="${i}"]`);
    await page.click('.garden-pot[data-arg="0"]');
    assert.match(await page.locator('.garden-status').innerText(), /needs water/);
    await page.click('.garden-tool[data-arg="water"]');
    for (const round of [1, 2])
      for (const i of [0, 1, 2, 3, 4]) await page.click(`.garden-pot[data-arg="${i}"]`);
    await page.waitForSelector('.garden.bloomed');
    assert.equal(await page.locator('.garden-pot .bloom').count(), 5);
    await page.click('[data-act="allDone"]');
    await page.waitForSelector('.end');
    assert.equal((await saved(page)).sessions.at(-1).r, 'garden');
    assert.deepEqual(errors, []);
    await context.close();
  }

  // 3a3b. The music circle: with sounds off it says so; "Copy the song" plays a tune friend by friend,
  // and playing it back in the same order is celebrated and grows the song.
  {
    const { context, page, errors } = await open('#/', {
      seed: state({ rewards: ['music'], activities: 1 }, ['count-5'])
    });
    await page.click('[data-act="play"]');
    for (let i = 0; i < 200 && !(await page.locator('.reward-screen').count()); i++) {
      const glow = page.locator('.stage .help-glow');
      if (await glow.count()) await tap(glow.first(), { force: true });
      else await tap(page.locator('[data-act="help"]:not([disabled])').first());
      await page.waitForTimeout(80);
    }
    await page.waitForSelector('.music');
    assert.equal(await page.locator('.music-off').count(), 1, 'sounds off is explained');
    await page.evaluate(() => {
      window.leads = [];
      new MutationObserver(list =>
        list.forEach(m => {
          const was = (m.oldValue || '').split(' ').includes('lead');
          if (!was && m.target.classList.contains('lead')) window.leads.push(m.target.dataset.arg);
        })
      ).observe(document.querySelector('.music-ring'), {
        subtree: true,
        attributeFilter: ['class'],
        attributeOldValue: true
      });
    });
    await page.click('[data-act="musicMode"][data-arg="song"]');
    await page.waitForSelector('.song-status:has-text("Your turn")', { timeout: 10000 });
    const leads = await page.evaluate(() => window.leads);
    assert.equal(leads.length, 2, 'the first song has 2 notes');
    for (const k of leads) await page.click(`.ring-kid[data-arg="${k}"]`);
    await page.waitForSelector('.song-status:has-text("You copied the song")');
    await page.waitForSelector('.song-status:has-text("3 notes")', { timeout: 12000 });
    assert.deepEqual(errors, []);
    await context.close();
  }

  // 3a4. Spot the difference: a place that is the same says so; the changed places are circled.
  {
    const { context, page, errors } = await open('#/try/spot-diff', { seed: state() });
    await page.waitForSelector('.spotdiff');
    const labels = side =>
      page.locator(`.spot-${side} .spot-place`).evaluateAll(b => b.map(x => x.getAttribute('aria-label')));
    const left = await labels('left'),
      right = await labels('right');
    const diff = right.map((l, i) => (l !== left[i] ? i : -1)).filter(i => i >= 0);
    const same = right.findIndex((l, i) => l === left[i]);
    assert.equal(diff.length, 2);
    await page.click(`.spot-right .spot-place[data-arg="${same}"]`);
    assert.match(await page.locator('.say-caption').innerText(), /look the same/);
    await page.click(`.spot-left .spot-place[data-arg="${diff[0]}"]`);
    assert.equal(await page.locator('.spot-place.circled').count(), 2, 'circled in both pictures');
    await page.click(`.spot-right .spot-place[data-arg="${diff[1]}"]`);
    await page.waitForSelector('.spot-count:has-text("0 of 3 found")', { timeout: 8000 });
    assert.deepEqual(errors, []);
    await context.close();
  }

  // Plays Market stall to the end screen (any complete request, then Yes).
  async function playStall(page) {
    for (let i = 0; i < 80 && !(await page.locator('.end').count()); i++) {
      if (await page.locator('[data-act="allDone"]').count()) await page.click('[data-act="allDone"]');
      else if (await page.locator('.stage.cheer').count()) await page.waitForTimeout(250);
      else if (await page.locator('[data-act="keep"]').count()) await page.click('[data-act="keep"]');
      else if (await page.locator('.stall-ask').count()) await page.click('.stall-ask');
      else {
        const kinds = await page
          .locator('.stall-tile')
          .evaluateAll(t => [...new Set(t.map(x => x.dataset.arg.split(':')[0]))]);
        for (const k of kinds) await page.locator(`.stall-tile[data-arg^="${k}:"]`).first().click();
      }
    }
  }
  // 3a4c. Try it at home: after Market stall, one optional card for a grown-up, with Save, Print and
  // Done for today. Saved cards appear in Grown-ups → Today with the other two cards one tap away.
  {
    const seed = state({ band: '5-8', rewards: ['bubbles'] }, []);
    seed.goals = [{ id: 'market-stall', on: true, picked: 1, targets: null, learned: [] }];
    const { context, page, errors } = await open('#/game/market-stall', { seed });
    await page.evaluate(
      () => (window.print = () => (window.__printed = document.querySelector('.print-me')?.id))
    );
    await playStall(page);
    await page.waitForSelector('.end .home-offer');
    assert.equal(await page.locator('.home-card').count(), 0, 'the card is offered, not pushed');
    assert.match(await page.locator('.home-offer-btn').innerText(), /Try it at home[\s\S]*At snack time/);
    await page.click('[data-act="homeOpen"]');
    const card = await page.locator('.home-card').innerText();
    assert.match(card, /Practise making a choice/);
    assert.match(
      card,
      /Ask once, “Which would you like\?” Give them time to respond\. They can look, point, sign, speak, or use their communication device\. Give them the one they choose\. If they change their mind, you can honour that too\./
    );
    for (const part of ['You need', 'Words to use', 'Their answer can be', 'If nothing happens yet'])
      assert.ok(card.includes(part), part);
    await axeCheck(page, 'home card');
    await page.click('[data-act="homeSave"]');
    assert.equal(await page.locator('[data-act="homeSave"]').getAttribute('aria-pressed'), 'true');
    assert.match(await page.locator('.home-status').innerText(), /Grown-ups → Today/);
    await page.click('[data-act="homePrint"]');
    assert.equal(
      await page.evaluate(() => window.__printed),
      'home-card-market-stall',
      'Print prints this card'
    );
    assert.equal(
      await page.evaluate(() => document.documentElement.classList.contains('printing-card')),
      true
    );
    await page.evaluate(() => dispatchEvent(new Event('afterprint')));
    assert.equal(
      await page.evaluate(() => document.documentElement.classList.contains('printing-card')),
      false
    );
    await page.click('[data-act="homeDone"]');
    assert.match(await page.locator('.home-status').innerText(), /done for today/);
    const home = (await saved(page)).home;
    assert.deepEqual(home.saved, ['market-stall']);
    assert.equal(home.done['market-stall'], await page.evaluate(() => new Date().toDateString()));
    await page.goto('https://spot-match.test/#/grown/today');
    await page.waitForSelector('.home-section');
    assert.equal(await page.locator('.home-section > .home-card').count(), 1, 'the saved card, in full');
    await page.click('.home-more summary');
    const more = await page.locator('.home-more').innerText();
    assert.match(more, /Getting ready to go out[\s\S]*Practise packing two things/);
    assert.match(more, /Playing together[\s\S]*Practise taking turns/);
    await page.click('.home-section > .home-card [data-act="homeSave"]');
    assert.equal(
      await page.locator('.home-section > .home-card').count(),
      0,
      'a saved card can be taken off'
    );
    assert.deepEqual(errors, []);
    await context.close();
  }
  {
    // A card already marked done today is not offered again that day.
    const seed = state({ band: '5-8', rewards: ['bubbles'] }, []);
    seed.goals = [{ id: 'market-stall', on: true, picked: 1, targets: null, learned: [] }];
    seed.home = { saved: [], done: { 'market-stall': new Date().toDateString() } };
    const { context, page, errors } = await open('#/game/market-stall', { seed });
    await playStall(page);
    await page.waitForSelector('.end');
    assert.equal(await page.locator('.home-offer').count(), 0);
    assert.deepEqual(errors, []);
    await context.close();
  }

  // 3a4d. Show me one turn: a short rehearsal for the grown-up, from the Grown-up panel and from the
  // home card. Steps move only on Next; the wait has its own clock, which stops when the child answers
  // and can be replayed. Closing returns to where it was opened.
  {
    const seed = state({ band: '5-8', rewards: ['bubbles'] }, []);
    seed.goals = [{ id: 'market-stall', on: true, picked: 1, targets: null, learned: [] }];
    const { context, page, errors } = await open('#/game/market-stall', { seed });
    await page.waitForSelector('.stall');
    await page.click('[data-act="why"]');
    await page.click('[data-act="rehearse"][data-arg="market-stall"]');
    await page.waitForSelector('.rh[role="dialog"]');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'rh-title');
    await axeCheck(page, 'rehearsal');
    const caption = () => page.locator('.rh-caption').innerText();
    assert.match(await caption(), /Put two snacks/);
    await page.click('[data-act="rhNext"]');
    assert.match(await page.locator('.rh-you').innerText(), /Which would you like\?/);
    assert.match(await caption(), /Ask once/);
    await page.click('[data-act="rhNext"]');
    assert.match(await caption(), /Wait up to ten seconds/);
    await page.waitForSelector('.rh-status:has-text("Mia pointed after 6 seconds")', { timeout: 9000 });
    assert.equal(await page.locator('.rh-item.chosen').count(), 1, 'the answer is shown on the banana');
    assert.equal(await page.locator('.rh-clock b').innerText(), '6', 'the clock stops at the answer');
    await page.click('[data-act="rhWait"]');
    assert.equal(await page.locator('.rh-status').innerText(), 'Start counting now.', 'the wait replays');
    assert.equal(await page.locator('.rh-item.chosen').count(), 0);
    await page.click('[data-act="rhNext"]');
    assert.match(await caption(), /A point is an answer/);
    await page.click('[data-act="rhBack"]');
    assert.match(await caption(), /Wait up to ten seconds/, 'Back returns to the wait');
    await page.click('[data-act="rhNext"]');
    await page.click('[data-act="rhNext"]');
    assert.match(await caption(), /Give them the one they chose/);
    assert.equal(await page.locator('.rh-item-1.given').count(), 1, 'the banana goes to the child');
    await page.click('[data-act="rhNext"]');
    assert.match(await caption(), /Changing their mind is allowed/);
    assert.equal(await page.locator('.rh-item-0.given').count(), 1, 'a change of mind is honoured');
    assert.equal(await page.evaluate(() => document.activeElement.dataset.act), 'rhClose', 'Done has focus');
    await page.click('[data-act="rhClose"]');
    assert.equal(await page.locator('.rh').count(), 0);
    assert.equal(await page.locator('#why-title').count(), 1, 'back in the Grown-up panel');
    assert.equal(await page.evaluate(() => document.activeElement.dataset.act), 'rehearse');
    // From the home card in Grown-ups → Today; Escape closes it.
    await page.goto('https://spot-match.test/#/grown/today');
    await page.click('.home-more summary');
    await page.click('#home-card-market-stall [data-act="rehearse"]');
    await page.waitForSelector('.rh[role="dialog"]');
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('.rh').count(), 0);
    assert.equal(await page.evaluate(() => document.activeElement.dataset.act), 'rehearse');
    assert.deepEqual(errors, []);
    await context.close();
  }

  // 3a4b. A picture that fails to load is tried again; if it fails again its word is shown, never a
  // broken-image mark (a question mark on iPad).
  {
    const words = [
      'cup',
      'book',
      'ball',
      'apple',
      'banana',
      'clock',
      'lamp',
      'plant',
      'shoe',
      'hat',
      'jar',
      'drum',
      'bell',
      'key',
      'duck',
      'car',
      'boat',
      'train',
      'teddy-bear',
      'doll',
      'pear',
      'vase',
      'candle',
      'bucket',
      'box',
      'sock',
      'cake',
      'bird',
      'rocket',
      'guitar',
      'trumpet',
      'basket'
    ];
    const failPictures = {};
    // Odd: the first load fails and the retry works. Even: every load fails, so the word is shown.
    for (const [i, w] of words.entries()) failPictures[w] = i % 2 ? 'once' : 'always';
    const { context, page, errors } = await open('#/try/spot-diff', { seed: state(), failPictures });
    await page.waitForSelector('.spotdiff');
    await page.waitForFunction(
      () =>
        [...document.querySelectorAll('.spot-place img.pic')].every(i => i.complete && i.naturalWidth > 0),
      null,
      { timeout: 8000 }
    );
    const shown = await page.locator('.spot-place').evaluateAll(b =>
      b.map(x => {
        const img = x.querySelector('img.pic'),
          word = x.querySelector('.pic.missing');
        return {
          label: x.getAttribute('aria-label').split(': ')[1],
          img: !!img,
          word: word?.textContent || ''
        };
      })
    );
    for (const s of shown) {
      if (s.label === 'nothing') continue;
      const i = words.indexOf(s.label.replace(/ /g, '-'));
      if (i % 2) assert.ok(s.img, `${s.label}: shown after one retry`);
      else assert.equal(s.word, s.label, `${s.label}: its word replaces the picture`);
    }
    assert.deepEqual(errors, []);
    await context.close();
  }

  // 3a5. Remember the pattern: the child hides the stars when ready; a wrong place is shown, then retried.
  {
    const { context, page, errors } = await open('#/try/star-grid', { seed: state() });
    await page.waitForSelector('.memgrid');
    const stars = await page.locator('.grid-cell.on').evaluateAll(b => b.map(x => x.dataset.arg));
    assert.equal(stars.length, 3);
    const empty = await page.locator('.grid-cell:not(.on)').first().getAttribute('data-arg');
    await page.click('[data-act="hide"]');
    assert.equal(await page.locator('.grid-cell.on').count(), 0, 'the stars are hidden');
    await page.click(`.grid-cell[data-arg="${empty}"]`);
    for (const c of stars.slice(1)) await page.click(`.grid-cell[data-arg="${c}"]`);
    await page.waitForSelector('.grid-cell.wrong');
    await page.click('[data-act="lookAgain"]');
    await page.waitForSelector('[data-act="hide"]');
    assert.equal(await page.locator('.grid-cell.on').count(), 3, 'the stars are shown again');
    await page.click('[data-act="hide"]');
    for (const c of stars) await page.click(`.grid-cell[data-arg="${c}"]`);
    await page.waitForSelector('.memgrid .grid-count:has-text("4 stars")', { timeout: 8000 });
    assert.deepEqual(errors, []);
    await context.close();
  }

  // 3a6. Teddy acts out the steps: Watch and do and Plan it, do it show Teddy moving, not standing.
  {
    const { context, page, errors } = await open('#/try/watch-do', { seed: state() });
    await page.waitForSelector('.model .actor .t-arm');
    const before = await page.locator('.actor-wrap').getAttribute('data-step');
    await page.click('[data-act="replay"]');
    assert.notEqual(
      await page.locator('.actor-wrap').getAttribute('data-step'),
      before,
      'watch again restarts'
    );
    await page.click('[data-act="next"]');
    await page.waitForSelector('.actor-wrap[data-step^="1-"]');
    await page.goto('https://spot-match.test/#/try/move-plan');
    await page.waitForSelector('.move .actor');
    assert.deepEqual(errors, []);
    await context.close();
  }

  // 3b. The newer games: counting, memory pairs, bead patterns, feelings and catch, in one session.
  {
    const fresh = ['count-5', 'count-10', 'patterns', 'pairs', 'feelings', 'catch-names', 'catch-clues'];
    const { context, page, errors } = await open('#/', { seed: state({ activities: 7 }, fresh) });
    await page.click('[data-act="play"]');
    await playThrough(page);
    const s = await saved(page);
    assert.deepEqual([...new Set(s.trials.map(t => t.g))].sort(), [...fresh].sort());
    assert(s.trials.every(t => t.ok));
    assert.deepEqual(errors, []);
    await context.close();
  }

  // 3c. Each new game: real consequences for wrong tries, and drag as well as tap.
  {
    const { context, page, errors } = await open('#/try/count-5', { seed: state() });
    // Count: too few on the plate, then ring the bell: Teddy says how many it is, nothing is finished.
    await page.waitForSelector('.count');
    const n = Number(await page.locator('.count-num').innerText());
    await page.click('[data-act="done"]');
    assert.equal(await page.locator('.plate .on-plate').count(), 0);
    // What Teddy says is also shown as a caption (for children who cannot hear it).
    assert.match(await page.locator('.say-caption').innerText(), new RegExp(`That is 0\\. Teddy wants ${n}`));
    assert.equal(await page.locator('.count').count(), 1);
    // Drag one thing onto the plate, tap the rest, take one back, put it again, ring the bell.
    const thing = await page.locator('.count-thing').first().boundingBox(),
      plate = await page.locator('.plate').boundingBox();
    await page.mouse.move(thing.x + thing.width / 2, thing.y + thing.height / 2);
    await page.mouse.down();
    await page.mouse.move(plate.x + plate.width / 2, plate.y + plate.height / 2, { steps: 8 });
    await page.mouse.up();
    assert.equal(await page.locator('.plate .on-plate').count(), 1);
    for (let i = 1; i < n; i++) await page.locator('.count-thing').first().click();
    assert.equal(await page.locator('.plate-count').innerText(), String(n));
    await page.locator('.on-plate').last().click();
    assert.equal(await page.locator('.plate-count').innerText(), String(n - 1));
    await page.locator('.count-thing').first().click();
    await page.click('[data-act="done"]');
    await page.waitForSelector('.stage.cheer');
    // Teddy then really uses what was counted: one thing for each number (eaten, stacked, bounced…).
    await page.waitForSelector('.count.served');
    assert.equal(await page.locator('.count-use .use-thing').count(), n);
    await context.close();
  }
  {
    // Pairs: two different cards stay open (no timer) until the next tap; then they turn back.
    const { context, page } = await open('#/try/pairs', { seed: state() });
    await page.waitForSelector('.pairs');
    const ids = await page.evaluate(() =>
      [...document.querySelectorAll('.pair-front .pic')].map(p => p.getAttribute('alt'))
    );
    const a = 0,
      b = ids.findIndex(x => x !== ids[0]);
    await page.click(`[data-act="flip"][data-arg="${a}"]`);
    await page.click(`[data-act="flip"][data-arg="${b}"]`);
    await page.waitForTimeout(1500);
    assert.equal(await page.locator('.pair-card.up').count(), 2, 'a mismatch stays open until the next tap');
    const c = ids.findIndex((x, i) => i !== a && x === ids[a]);
    await page.click(`[data-act="flip"][data-arg="${a}"]`);
    assert.equal(await page.locator('.pair-card.up').count(), 1);
    await page.click(`[data-act="flip"][data-arg="${c}"]`);
    assert.equal(await page.locator('.pair-card.matched').count(), 2);
    await context.close();
  }
  {
    // Patterns: a wrong bead does not go on the string; the right one can be dragged on.
    const { context, page } = await open('#/try/patterns', { seed: state() });
    await page.waitForSelector('.pattern');
    const before = await page.locator('.string-bead:not(.empty)').count();
    await page.click('[data-act="help"]');
    const right = await page.locator('.stage .help-glow').getAttribute('data-arg');
    const wrong = await page
      .locator(`.bead-choice:not([data-arg="${right}"])`)
      .first()
      .getAttribute('data-arg');
    await page.click(`[data-act="bead"][data-arg="${wrong}"]`);
    assert.equal(await page.locator('.string-bead:not(.empty)').count(), before);
    const from = await page.locator(`[data-drag="${right}"]`).boundingBox(),
      to = await page.locator('[data-drop="string"]').boundingBox();
    await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2);
    await page.mouse.down();
    await page.mouse.move(to.x + to.width / 2, to.y + to.height / 2, { steps: 8 });
    await page.mouse.up();
    assert.equal(await page.locator('.string-bead:not(.empty)').count(), before + 1);
    await context.close();
  }
  {
    // Feelings: the friend's face shows the feeling. After naming it, the child chooses what to do:
    // an unkind card is explained and changes nothing; a kind card makes the friend happy.
    const { context, page, errors } = await open('#/try/feelings', { seed: state() });
    await page.waitForSelector('.feel');
    assert(await page.locator('.feel-kid .kid-art').count());
    await page.click('[data-act="help"]');
    const right = await page.locator('.stage .help-glow').getAttribute('data-arg');
    assert.match(await page.locator('.feel-kid .kid-art').getAttribute('class'), new RegExp('mood-' + right));
    await page.click(`[data-act="feeling"][data-arg="${right}"]`);
    assert.equal(await page.locator('.feel-kind').count(), 2);
    assert.equal(await page.locator('.feel-help').count(), 0, 'no ending yet: the child still has to act');
    await page.click('[data-act="kind"][data-arg="bad"]');
    assert.match(await page.locator('.say-caption').innerText(), /What would be kind\?/);
    assert.match(await page.locator('.feel-kid .kid-art').getAttribute('class'), new RegExp('mood-' + right));
    await page.click('[data-act="kind"][data-arg="good"]');
    await page.waitForSelector('.feel-help');
    assert.match(await page.locator('.feel-kid .kid-art').getAttribute('class'), /mood-happy/);
    assert.deepEqual(errors, []);
    await context.close();
  }
  {
    // Ask Teddy: the asked-for toy is the one the child plays with; it goes to its place in the
    // playroom (drag), and stays there. In the second round Teddy mishears and "No" fixes it.
    const { context, page, errors } = await open('#/try/ask-want', { seed: state() });
    await page.waitForSelector('.ask.want');
    const toy = await page.locator('[data-act="thing"]').first().getAttribute('data-arg');
    await dragTo(page, '[data-act="core"]', '.strip');
    await page.click(`[data-act="thing"][data-arg="${toy}"]`);
    await page.click('[data-act="speak"]');
    await page.waitForSelector('.ask-hand');
    if (await page.locator('[data-act="beat"]').count()) {
      for (let i = 0; i < 3; i++) await page.click('[data-act="beat"]');
    } else {
      const spot = await page.locator('[data-act="playAt"]').getAttribute('data-arg');
      await dragTo(page, '.hand-toy', `[data-act="playAt"][data-arg="${spot}"]`);
    }
    await page.waitForSelector('.stage.cheer');
    await page.waitForSelector('.stage:not(.cheer) [data-act="core"]', { timeout: 8000 });
    // The first toy is in the playroom now, not on the shelf.
    assert(await page.locator('.room-toy, .spot-drum').count());
    assert.equal(await page.locator(`[data-act="thing"][data-arg="${toy}"]`).count(), 0);
    const want = await page.locator('[data-act="thing"]').first().getAttribute('data-arg');
    await page.click('[data-act="core"]');
    await page.click(`[data-act="thing"][data-arg="${want}"]`);
    await page.click('[data-act="speak"]');
    await page.waitForSelector('[data-act="no"]');
    assert.match(await page.locator('.ask-given').innerText(), /You asked for the/);
    await page.click('[data-act="no"]');
    await page.waitForSelector('.ask-hand');
    // The label names the toy (a “toy-car” is called “the car”).
    assert.match(await page.locator('.hand-label').innerText(), new RegExp(want.split('-').at(-1), 'i'));
    assert.deepEqual(errors, []);
    await context.close();
  }
  {
    // Why?: a grown-ups' panel explains the game with the research and its sources; the game waits
    // underneath, and "Back to play" returns to the same step.
    const { context, page, errors } = await open('#/try/ask-want', { seed: state() });
    await page.waitForSelector('.ask.want');
    await page.click('[data-act="why"]');
    await page.waitForSelector('.why-card');
    const text = await page.locator('.why-card').innerText();
    for (const part of [/What it practises/, /What the research says/, /How to help/, /Away from the screen/])
      assert.match(text, part);
    assert.match(text, /cannot tell whether a child has learned/);
    const link = page.locator('.why-sources a').first();
    assert.match(await link.getAttribute('href'), /^https:\/\//);
    assert.equal(await link.getAttribute('target'), '_blank');
    await page.click('[data-act="resume"]');
    assert.equal(await page.locator('.why-card').count(), 0);
    assert(await page.locator('[data-act="core"]').count());
    assert.deepEqual(errors, []);
    await context.close();
  }
  {
    // More: each "more" adds one; at the top the tower can be knocked down (it does not end itself).
    const { context, page, errors } = await open('#/try/ask-more', { seed: state() });
    await page.waitForSelector('.ask.more');
    for (let i = 0; i < 5; i++) await page.click('[data-act="core"]');
    assert.equal(await page.locator('.stage.cheer').count(), 0);
    assert.match(await page.locator('.more-goal').innerText(), /5\s*of 5/);
    await page.click('[data-act="finish"]');
    await page.waitForSelector('.ask.more.gone');
    assert.deepEqual(errors, []);
    await context.close();
  }
  {
    // My calm choice: the chosen thing is given to Teddy (drag), Teddy uses it, and slow breaths bring
    // Teddy's feeling meter down to calm.
    const { context, page, errors } = await open('#/try/calm-choose', { seed: state() });
    await page.waitForSelector('.calm-choose');
    await dragTo(page, '[data-act="calm"][data-arg="headphones"]', '.calm-target');
    await page.waitForSelector('.calm-teddy.uses.at-head');
    assert.equal(await page.locator('.calm-meter span.on').count(), 3);
    await page.click('[data-act="breath"]');
    assert.equal(await page.locator('.calm-meter span.on').count(), 2);
    await page.click('[data-act="breath"]');
    await page.click('[data-act="breath"]');
    await page.waitForSelector('.stage.cheer');
    assert.match(await page.locator('.say-text').innerText(), /headphones/);
    assert.deepEqual(errors, []);
    await context.close();
  }
  {
    // Catch: clues hide names; drag the ball to the right friend and they catch it.
    const { context, page, errors } = await open('#/try/catch-clues', { seed: state() });
    await page.waitForSelector('.catch.no-names');
    const ask = await page.locator('.catch-ask').innerText();
    assert.match(ask, /friend who/);
    await page.click('[data-act="help"]');
    const right = await page.locator('.stage .help-glow').getAttribute('data-arg');
    const wrong = await page
      .locator(`.catch .ring-kid:not([data-arg="${right}"])`)
      .first()
      .getAttribute('data-arg');
    await page.click(`[data-act="throw"][data-arg="${wrong}"]`);
    assert.equal(await page.locator('.catch-ball.flown').count(), 0);
    // Note every "how it helps" line that appears (the next round starts soon after, with no voice).
    await page.evaluate(() => {
      window.__seen = [];
      new MutationObserver(() => {
        const t = document.querySelector('.catch .feel-help')?.textContent;
        if (t) window.__seen.push(t);
      }).observe(document.body, { childList: true, subtree: true });
    });
    const from = await page.locator('[data-drag="ball"]').boundingBox(),
      to = await page.locator(`[data-drop="${right}"]`).boundingBox();
    await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2);
    await page.mouse.down();
    await page.mouse.move(to.x + to.width / 2, to.y + to.height / 2, { steps: 8 });
    await page.mouse.up();
    // The friend catches it in both hands; then the ball is passed on to the next friend in the chain.
    await page.waitForSelector(`.ring-kid.caught[data-arg="${right}"]`);
    assert.equal(await page.locator('.catch-ball.flown.held').count(), 1, 'the friend holds the ball');
    assert.match(await page.locator('.catch-ask').innerText(), /has it\. Throw to the friend who/);
    await page.click('[data-act="help"]');
    const next = await page.locator('.stage .help-glow').getAttribute('data-arg');
    assert.notEqual(next, right, 'the ball goes on to someone else');
    await dragTo(page, '.catch-ball.held', `[data-drop="${next}"]`);
    // The child hears how each friend's aid helps (shown until the next round).
    await page.waitForSelector('.token.got');
    assert.match((await page.evaluate(() => window.__seen)).join(' '), /help|takes|speaks|make/);
    assert.deepEqual(errors, []);
    await context.close();
  }

  // 3d. The games for each friend's school problem, in one session: all can be finished.
  {
    const fresh = [
      'star-hunt',
      'pack-bag',
      'number-track',
      'first-sounds',
      'social-words',
      'remember-plan',
      'move-plan'
    ];
    const { context, page, errors } = await open('#/', { seed: state({ activities: 7 }, fresh) });
    await page.click('[data-act="play"]');
    await playThrough(page);
    const s = await saved(page);
    assert.deepEqual([...new Set(s.trials.map(t => t.g))].sort(), [...fresh].sort());
    assert(s.trials.every(t => t.ok));
    assert.deepEqual(errors, []);
    await context.close();
  }

  // 3e. Each of those games: real consequences, and drag as well as tap.
  {
    // Star hunt: finishing too soon lights the row to check; a look-alike is named; drag into the jar.
    const { context, page, errors } = await open('#/try/star-hunt', { seed: state() });
    await page.waitForSelector('.hunt');
    const want = (await page.locator('.hunt-card b').innerText()).trim();
    await page.click('[data-act="done"]');
    assert.equal((await page.locator('.hunt-item.checking').count()) > 0, true, 'the row to check is lit');
    assert.match(await caption(page), /row by row/);
    const odd = page.locator(`.hunt-item:not([aria-label="${want}"])`).first();
    await odd.click();
    assert.match(await caption(page), new RegExp(`We are looking for ${want}s`));
    await dragTo(page, `.hunt-item[aria-label="${want}"]`, '.hunt-jar');
    assert.equal(await page.locator('.jar-item').count(), 1);
    while (await page.locator(`.hunt-item[aria-label="${want}"]`).count())
      await page.locator(`.hunt-item[aria-label="${want}"]`).first().click();
    await page.click('[data-act="done"]');
    await page.waitForSelector('.stage.cheer');
    assert.deepEqual(errors, []);
    await context.close();
  }
  {
    // Teddy says: the help shows the steps as pictures; a wrong place sends the thing back; drag works.
    const { context, page, errors } = await open('#/try/remember-plan', { seed: state() });
    await page.waitForSelector('.follow');
    assert.equal(await page.locator('.follow-steps').count(), 0, 'the steps are heard, not shown');
    await page.click('[data-act="help"]');
    const first = await page.locator('.follow-steps li').first().innerText();
    const [, thing, where] = first.match(/the (.+?) (into the box|into the basket|to Teddy)/);
    const place = { 'into the box': 'box', 'into the basket': 'basket', 'to Teddy': 'teddy' }[where];
    const other = ['box', 'basket', 'teddy'].find(p => p !== place);
    await page.click(`[data-act="thing"][aria-label="${thing}"]`);
    await page.click(`[data-act="place"][data-arg="${other}"]`);
    assert.equal(await page.locator('.in-it').count(), 0);
    assert.equal(await page.locator(`[data-act="thing"][aria-label="${thing}"]`).count(), 1);
    await dragTo(
      page,
      `[data-act="thing"][aria-label="${thing}"]`,
      `[data-act="place"][data-arg="${place}"]`
    );
    assert.equal(
      await page.locator(`[data-arg="${place}"] .in-it`).count(),
      1,
      'it is in/with the right place'
    );
    assert.deepEqual(errors, []);
    await context.close();
  }
  {
    // Number track: spin first; a wrong square says how to count on; the counter can be dragged.
    const { context, page, errors } = await open('#/try/number-track', { seed: state() });
    await page.waitForSelector('.track');
    await page.click('[data-act="square"][data-arg="1"]');
    assert.match(await caption(page), /Spin the spinner first/);
    await page.click('[data-act="spin"]');
    const roll = Number((await page.locator('.spinner').getAttribute('aria-label')).match(/\d/)[0]);
    await page.click(`[data-act="square"][data-arg="${roll + 2}"]`);
    assert.match(await caption(page), /Count on from the start/);
    await dragTo(page, '.track-me', `[data-act="square"][data-arg="${roll}"]`);
    assert.equal(await page.locator(`[data-act="square"][data-arg="${roll}"] .track-me`).count(), 1);
    // Then Teddy takes a turn on the same track.
    assert.equal(await page.locator('.track-sq .track-ted').count(), 1, 'Teddy has moved');
    assert.match(await caption(page), /Teddy spins [12]/);
    assert.deepEqual(errors, []);
    await context.close();
  }
  {
    // Number track grows with the child: the same straight 10-square board with older numbers.
    // 5–8 race through the teens or twenties; 8–12 race across zero or along tenths. Each kind is
    // played to the end, saying the numbers on the squares (“minus 1, 0, 1”, “0.4, 0.5”).
    const { pathToFileURL } = require('url');
    const {
      default: track,
      RACES,
      raceName
    } = await import(pathToFileURL(path.join(root, 'src/templates/track.js')).href);
    const { goalById, targetsFor } = await import(pathToFileURL(path.join(root, 'src/data/goals.js')).href);
    const goal = goalById('number-track');
    assert.deepEqual(targetsFor(goal, null, { band: '3-5', taught: [] }), ['5', '10']);
    assert.deepEqual(targetsFor(goal, null, { band: '5-8', taught: [] }), ['20', '30']);
    assert.deepEqual(targetsFor(goal, null, { band: '8-12', taught: [] }), ['zero', 'tenths']);
    assert.equal(raceName('10'), 'track to 10');
    assert.match(raceName('zero'), /minus 5 to 5/);
    const made = (band, calm = false) =>
      track.make({
        goal,
        state: { child: { band, calm, taught: [] }, trials: [] },
        entry: null,
        round: 0,
        seed: 5
      });
    assert(
      made('3-5').spins.every(s => s === 1 || s === 2),
      '3–5 spins 1 or 2'
    );
    assert(
      made('8-12', true).spins.every(s => s <= 2),
      'calm spins 1 or 2'
    );
    assert(
      made('8-12').spins.some(s => s === 3),
      'older children can spin 3'
    );
    const expect = {
      20: ['10', '11', '20', /^11\b/],
      30: ['20', '21', '30', /^21\b/],
      zero: ['−5', '−4', '5', /^minus 4\b/],
      tenths: ['0', '0.1', '1', /^0\.1\b/]
    };
    assert.deepEqual(Object.keys(RACES).sort(), Object.keys(expect).sort());
    for (const band of ['5-8', '8-12']) {
      const { context, page, errors } = await open('#/', {
        seed: state({ band, help: 'errorless' }),
        viewport: { width: 1280, height: 800 }
      });
      const seen = new Set();
      for (let day = 0; day < 12 && seen.size < 2; day++) {
        await page.evaluate(day => {
          const real = Date.prototype.constructor.now;
          window.__day = day;
          Date.now = () => real.call(Date) + window.__day * 86400000;
          location.hash = '#/';
        }, day);
        await page.waitForTimeout(100);
        await page.evaluate(() => (location.hash = '#/try/number-track'));
        await page.waitForSelector('.track');
        const sq = await page.locator('.track-sq b').allInnerTexts();
        const kind = Object.keys(expect).find(k => expect[k][1] === sq[0] && expect[k][2] === sq[9]);
        assert(kind, `${band}: known track ${sq}`);
        if (seen.has(kind)) continue;
        seen.add(kind);
        assert.equal(sq.length, 10, 'ten squares');
        assert.equal((await page.locator('.track-start-num').innerText()).trim(), expect[kind][0]);
        assert.equal((await page.locator('.track-goal > b').innerText()).trim(), expect[kind][2]);
        if (kind === 'zero')
          assert.equal(
            await page.locator('[data-act="square"][data-arg="1"]').getAttribute('aria-label'),
            'minus 4'
          );
        // A wrong square says how to count on from the start number.
        await page.click('[data-act="spin"]');
        await page.click('[data-act="square"][data-arg="5"]');
        assert.match(
          await caption(page),
          new RegExp(`Count on from ${kind === 'zero' ? 'minus 5' : expect[kind][0]}`)
        );
        // Play to the end with the help glows.
        await page.evaluate(() => (window.__pace = 1));
        let said = '';
        for (let i = 0; i < 40 && !(await page.locator('.stage.cheer').count()); i++) {
          const glow = page.locator('.stage .help-glow');
          if (await glow.count()) await glow.first().click({ force: true });
          else await page.click('[data-act="help"]');
          await page.waitForTimeout(150);
          if (!said && (await page.locator('.track-sq.here').count())) said = await caption(page);
        }
        assert.equal(await page.locator('.stage.cheer').count(), 1, `${band} ${kind}: finished`);
        assert.match(said, expect[kind][3], `${kind}: says the numbers on the squares`);
        assert.equal(await page.locator('[data-act="square"][data-arg="10"] .track-me').count(), 1);
        // The finished board stays: the spinner shows the flag and takes no more spins.
        assert.equal(await page.locator('.spinner').getAttribute('aria-label'), 'Finished');
        assert.equal(await page.locator('.spinner').isDisabled(), true);
        // Teddy's counter runs in its own lane under the squares: it never covers a square's number.
        const covered = await page.evaluate(() =>
          [...document.querySelectorAll('.track-sq .track-ted')].some(t => {
            const a = t.getBoundingClientRect();
            const b = t.parentElement.querySelector('b').getBoundingClientRect();
            return a.top < b.bottom && a.bottom > b.top && a.left < b.right && a.right > b.left;
          })
        );
        assert(!covered, `${kind}: Teddy leaves the numbers in view`);
        await page.setViewportSize({ width: 360, height: 640 });
        await page.waitForTimeout(200);
        const over = await page.evaluate(() => {
          const b = document.querySelector('.track-board').getBoundingClientRect();
          const s = document.querySelector('.stage');
          return [b.right <= innerWidth + 1 && b.left >= -1, s.scrollHeight - s.clientHeight];
        });
        assert(over[0], `${kind}: board fits a small phone`);
        assert(over[1] <= 1, `${kind}: no scrolling inside the stage at 360×640 (${over[1]})`);
        await page.setViewportSize({ width: 1280, height: 800 });
      }
      assert.equal(seen.size, 2, `${band}: both tracks: ${[...seen]}`);
      assert.deepEqual(errors, []);
      await context.close();
    }
  }
  {
    // Count for Teddy with motion on (a child without reduced motion): Teddy uses what was counted, in
    // turn, and when every animation has run the counted things are all still there. Eggs stand in a row
    // above the bowl as open shells (the scene's own class once clashed with the bowl's and stacked the
    // eggs in a column over Teddy); eaten things each keep their bite.
    const served = async (thing, band, vp, motion) => {
      const { context, page, errors } = await open('#/', {
        seed: state({ band, help: 'errorless' }),
        viewport: vp
      });
      await page.emulateMedia({ reducedMotion: motion });
      let found = false;
      for (let hour = 0; hour < 60 && !found; hour++) {
        await page.evaluate(hour => {
          window.__real = window.__real || Date.now.bind(Date);
          Date.now = () => window.__real() + hour * 7 * 3600000;
          location.hash = '#/';
        }, hour);
        await page.waitForTimeout(50);
        await page.evaluate(() => (location.hash = '#/try/count-5'));
        await page.waitForSelector('.stage .count');
        found = (await page.locator(`.stage img[alt="${thing}"]`).count()) > 0;
      }
      assert(found, `${band}: a ${thing} round`);
      await page.evaluate(() => (window.__pace = 1)); // the real look at the finished scene
      for (let i = 0; i < 40 && !(await page.locator('.count.served').count()); i++) {
        const glow = page.locator('.stage .help-glow');
        if (await glow.count()) await glow.first().click({ force: true });
        else await page.click('[data-act="help"]');
        await page.waitForTimeout(150);
      }
      await page.evaluate(() =>
        Promise.all(
          document
            .querySelector('.count-use')
            .getAnimations({ subtree: true })
            .map(a => a.finished)
        )
      );
      const s = await page.evaluate(() => {
        const r = e => e.getBoundingClientRect();
        const cut = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
        const stage = r(document.querySelector('.stage'));
        // Teddy as drawn (not the picture's box, which has room round him).
        const svg = document.querySelector('.count.served .teddy-wrap svg');
        const bb = svg.getBBox(),
          m = svg.getScreenCTM();
        const bear = {
          left: m.a * bb.x + m.e,
          right: m.a * (bb.x + bb.width) + m.e,
          top: m.d * bb.y + m.f,
          bottom: m.d * (bb.y + bb.height) + m.f
        };
        const els = [...document.querySelectorAll('.use-thing')];
        const bowl = document.querySelector('.use-bowl');
        return {
          still: !!document.querySelector('.count.served'),
          n: els.length,
          plate: Number(document.querySelector('.plate-count').textContent),
          shown: els.every(e => getComputedStyle(e).opacity === '1'),
          bitten: els.every(e => getComputedStyle(e.querySelector('.pic')).maskImage.includes('gradient')),
          shells: els.every(e => getComputedStyle(e.querySelector('.pic')).clipPath.startsWith('polygon')),
          clear: els.every(e => !cut(r(e), bear)),
          inside: els.every(e => r(e).bottom <= stage.bottom + 1 && r(e).right <= stage.right + 1),
          scroll:
            document.querySelector('.stage').scrollHeight - document.querySelector('.stage').clientHeight,
          above: bowl ? els.every(e => r(e).bottom <= r(bowl).top + 2) : null,
          pancake: bowl ? getComputedStyle(document.querySelector('.use-made')).opacity === '1' : null
        };
      });
      const where = `${thing} ${band} ${vp.width} ${motion}`;
      assert(s.still, `${where}: the finished scene is still showing`);
      assert(s.scroll <= 1, `${where}: the scene and its number fit the stage (${s.scroll}px)`);
      assert.equal(s.n, s.plate, `${where}: every counted thing is there`);
      assert(
        s.shown && s.clear && s.inside,
        `${where}: all visible, clear of Teddy, inside the stage ${JSON.stringify(s)}`
      );
      if (thing === 'egg')
        assert(
          s.shells && s.above && s.pancake,
          `${where}: open shells above the bowl, and the pancake ${JSON.stringify(s)}`
        );
      else assert(s.bitten, `${where}: every one has its bite`);
      assert.deepEqual(errors, []);
      await context.close();
    };
    await served('egg', '5-8', { width: 1100, height: 820 }, 'no-preference');
    await served('egg', '8-12', { width: 360, height: 640 }, 'reduce');
    await served('cookie', '8-12', { width: 1100, height: 820 }, 'no-preference');
  }
  {
    // More, more, more (ages 3-5): the finished picture stays in the scene, with motion on and as the
    // reduced-motion still. The tower falls into a heap on the ground beside Teddy (its blocks once fell
    // out of the scene); Teddy floats up with all the balloons inside the scene and leaves his shadow on
    // the ground; the basket goes into Teddy's paws. On a phone the game fits without scrolling.
    for (const [vp, motion] of [
      [{ width: 1100, height: 820 }, 'no-preference'],
      [{ width: 360, height: 640 }, 'reduce'],
      [{ width: 360, height: 640 }, 'no-preference']
    ]) {
      const { context, page, errors } = await open('#/try/ask-more', {
        seed: state({ band: '3-5', help: 'errorless' }),
        viewport: vp
      });
      await page.emulateMedia({ reducedMotion: motion });
      await page.evaluate(() => (window.__pace = 1));
      const kinds = [];
      for (let round = 0; round < 3; round++) {
        await page.waitForSelector('.ask.more:not(.gone)');
        await page.waitForTimeout(400);
        const fit = await page.evaluate(() => {
          const st = document.querySelector('.stage');
          return st.scrollHeight - st.clientHeight;
        });
        for (let i = 0; i < 20 && !(await page.locator('.ask.more.gone').count()); i++) {
          const glow = page.locator('.stage .help-glow');
          if (await glow.count()) await glow.first().click({ force: true });
          await page.waitForTimeout(150);
        }
        await page.evaluate(() =>
          Promise.all(
            document
              .querySelector('.more-scene')
              .getAnimations({ subtree: true })
              .filter(a => a.effect.getTiming().iterations !== Infinity)
              .map(a => a.finished)
          )
        );
        const s = await page.evaluate(() => {
          const r = e => e.getBoundingClientRect();
          const scene = r(document.querySelector('.more-scene'));
          const ground =
            scene.bottom - parseFloat(getComputedStyle(document.querySelector('.more-scene')).paddingBottom);
          const kind = document.querySelector('.ask.more').className.match(/k-(\w+)/)[1];
          const items = [
            ...document.querySelectorAll('.blk, .more-bunch .bln, .more-apples, .more-teddy')
          ].map(r);
          const teddy = r(document.querySelector('.more-teddy .teddy'));
          const blocks = [...document.querySelectorAll('.blk')].map(r);
          const line = document.querySelector('.more-tower');
          const basket = document.querySelector('.more-apples');
          const shadow = document.querySelector('.more-teddy .teddy > ellipse');
          return {
            still: !!document.querySelector('.ask.more.gone'),
            kind,
            inside: items.every(
              b =>
                b.top >= scene.top - 1 &&
                b.bottom <= scene.bottom + 1 &&
                b.left >= scene.left - 1 &&
                b.right <= scene.right + 1
            ),
            fell: blocks.length ? Math.min(...blocks.map(b => b.top)) > r(line).top + 40 : null,
            onGround: blocks.length ? blocks.every(b => b.bottom <= ground + 4) : null,
            floats: teddy.bottom < ground - 12,
            shadowLeft: getComputedStyle(shadow).opacity === '0',
            held: basket
              ? r(basket).left < teddy.left + teddy.width / 2 &&
                r(basket).right > teddy.left + teddy.width / 2
              : null
          };
        });
        const where = `More (${s.kind}) ${vp.width} ${motion}`;
        assert(fit <= 1, `${where}: the game fits without scrolling (${fit}px)`);
        assert(
          s.still && s.inside,
          `${where}: the finished picture is inside the scene ${JSON.stringify(s)}`
        );
        if (s.kind === 'tower')
          assert(s.fell && s.onGround, `${where}: a heap on the ground ${JSON.stringify(s)}`);
        if (s.kind === 'bunch') assert(s.floats && s.shadowLeft, `${where}: Teddy floats, shadow left below`);
        if (s.kind === 'basket') assert(s.held && !s.floats, `${where}: the basket is in Teddy's paws`);
        kinds.push(s.kind);
      }
      assert.deepEqual([...kinds].sort(), ['basket', 'bunch', 'tower']);
      assert.deepEqual(errors, []);
      await context.close();
    }
  }
  {
    // Sound bridge: the letter planks are level with both banks, so the explorer walks from the bank
    // onto the planks and off onto the far bank (they once floated above a lower beam and passed
    // through the letters). The bridge is exactly as wide as its planks.
    for (const vp of [
      { width: 1100, height: 820 },
      { width: 360, height: 640 }
    ]) {
      const { context, page, errors } = await open('#/try/sound-bridge', {
        seed: state({ band: '5-8', help: 'errorless' }),
        viewport: vp
      });
      await page.emulateMedia({ reducedMotion: 'no-preference' });
      await page.evaluate(() => (window.__pace = 1));
      await page.waitForSelector('.bridge-river');
      const geo = () =>
        page.evaluate(() => {
          const r = e => e.getBoundingClientRect();
          const walker = r(document.querySelector('.bridge-walker'));
          const banks = [...document.querySelectorAll('.bridge-bank')].map(r);
          const planks = [...document.querySelectorAll('.bridge-plank')].map(r);
          const st = document.querySelector('.stage');
          return {
            feet: walker.bottom,
            left: walker.left,
            right: walker.right,
            tops: [...banks, ...planks].map(b => b.top),
            joins: [planks[0].left - banks[0].right, banks[1].left - planks[planks.length - 1].right],
            farBank: banks[1],
            scroll: st.scrollHeight - st.clientHeight
          };
        });
      const a = await geo();
      assert(
        a.tops.every(t => Math.abs(t - a.feet) <= 1),
        `${vp.width}: one level path ${JSON.stringify(a)}`
      );
      assert(
        a.joins.every(j => Math.abs(j) <= 1),
        `${vp.width}: the planks meet both banks`
      );
      for (let i = 0; i < 12 && !(await page.locator('.bridge-river.crossed').count()); i++) {
        const glow = page.locator('.stage .help-glow');
        if (await glow.count()) await glow.first().click({ force: true });
        await page.waitForTimeout(200);
      }
      await page.waitForSelector('.bridge-river.crossed');
      await page.evaluate(() =>
        Promise.all(
          document
            .querySelector('.bridge-river')
            .getAnimations({ subtree: true })
            .map(x => x.finished)
        )
      );
      const b = await geo();
      assert(Math.abs(b.feet - a.feet) <= 1, `${vp.width}: still on the path`);
      assert(
        b.left >= b.farBank.left - 1 && b.right <= b.farBank.right + 1,
        `${vp.width}: across, on the far bank ${JSON.stringify(b)}`
      );
      assert(b.scroll <= 1);
      assert.deepEqual(errors, []);
      await context.close();
    }
  }
  {
    // Plan it, do it (throw): the beanbag lands inside the open box. It is drawn after the box's back and
    // before its front panel, and its top shows above the rim (it was once painted over a closed box).
    const { pathToFileURL } = require('url');
    const src = f => pathToFileURL(path.join(root, 'src', f)).href;
    const { moveActor } = await import(src('templates/move.js'));
    const art = moveActor('throw', 2);
    const fly = art.indexOf('class="t-fly"'),
      inside = art.indexOf('fill="#6e4a2a"'),
      front = art.indexOf('<rect x="170" y="164"');
    assert(inside >= 0 && fly > inside && front > fly, 'box back, then the beanbag, then the front panel');
    const [, y] = art.slice(fly).match(/<image[^>]* y="([\d.]+)"/) || art.slice(fly).match(/ y="([\d.]+)"/);
    assert(Number(y) < 164, 'the top of the beanbag shows above the rim');
  }
  {
    // A redraw keeps what is already on screen still: adding a counter to the ten-frame animates only
    // the new one (every counter once dropped in again on each tap). Feedback still plays every time:
    // the same wrong stone splashes again on a second tap.
    const running = page =>
      page.evaluate(() =>
        document
          .querySelector('#root')
          .getAnimations({ subtree: true })
          .filter(a => a.playState === 'running' && a.effect.getTiming().iterations !== Infinity)
          .map(a => a.animationName)
      );
    {
      const { context, page, errors } = await open('#/try/ten-frame', {
        seed: state({ band: '3-5', help: 'errorless' })
      });
      await page.emulateMedia({ reducedMotion: 'no-preference' });
      await page.waitForSelector('.tf-frame');
      for (let i = 0; i < 4; i++) {
        await page.click('[data-act="addRed"]');
        await page.waitForTimeout(50);
        const drops = (await running(page)).filter(n => n === 'drop-in').length;
        assert.equal(drops, 1, `counter ${i + 1}: only the new one drops in`);
        await page.waitForTimeout(400);
      }
      assert.deepEqual(errors, []);
      await context.close();
    }
    {
      const { context, page, errors } = await open('#/try/sound-bridge', { seed: state({ band: '5-8' }) });
      await page.emulateMedia({ reducedMotion: 'no-preference' });
      await page.waitForSelector('.bridge-river');
      await page.click('[data-act="help"]');
      const good = await page.locator('.stage .help-glow').getAttribute('data-arg');
      const wrong = await page
        .locator(`.bridge-stone:not([data-arg="${good}"])`)
        .first()
        .getAttribute('data-arg');
      for (let i = 0; i < 2; i++) {
        await page.click(`.bridge-stone[data-arg="${wrong}"]`);
        await page.waitForTimeout(50);
        assert((await running(page)).includes('splash'), `wrong tap ${i + 1}: the stone splashes`);
        await page.waitForTimeout(700);
      }
      assert.deepEqual(errors, []);
      await context.close();
    }
  }
  {
    // The click a browser may send when a drag ends is ignored, and only that one: a key press right
    // after a drop still counts, also when the page runs its timers late (a busy or background tab).
    {
      const seed = state({ band: '5-8', activities: 1 }, []);
      seed.goals = [{ id: 'ask-break', on: true, targets: ['shop'], learned: [] }];
      const { context, page, errors } = await open('#/play', {
        seed,
        viewport: { width: 1280, height: 800 }
      });
      await page.evaluate(() => {
        const later = window.setTimeout;
        window.setTimeout = (f, d, ...a) => later(f, d || 1000, ...a);
      });
      if (await page.locator('[data-act="reward"]').count()) await page.click('[data-act="reward"] >> nth=0');
      await page.waitForSelector('.brk.is-busy');
      // "Break please" dragged a little and let go on nothing: not a tap on it.
      const b = await page.locator('.brk-word[data-arg="break"]').boundingBox();
      await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
      await page.mouse.down();
      await page.mouse.move(b.x + b.width / 2 + 30, b.y + b.height / 2, { steps: 5 });
      await page.mouse.move(b.x + b.width / 2 + 4, b.y + b.height / 2, { steps: 5 });
      await page.mouse.up();
      await page.waitForTimeout(150);
      assert.match(
        await page.locator('.brk').getAttribute('class'),
        /is-busy/,
        'a drag let go on nothing is no tap'
      );
      await dragTo(page, '.brk-word[data-arg="break"]', '.brk-teddy');
      await page.waitForSelector('.brk.is-choose');
      await dragTo(page, '.brk-teddy', '.brk-corner');
      await page.waitForSelector('.brk-corner .brk-teddy');
      await dragTo(page, '.brk-rest >> nth=0', '.brk-teddy');
      await page.waitForSelector('.brk.is-rest');
      await page.locator('.brk-teddy[data-act="breathe"]').press('Enter');
      await page.waitForFunction(() => document.querySelectorAll('.brk-breaths i.on').length === 1);
      assert.deepEqual(errors, []);
      await context.close();
    }

    // Sound match (a sound hunt): a wrong picture says its own first letter; the right ones go in the sack.
    const { context, page, errors } = await open('#/try/first-sounds', { seed: state() });
    await page.waitForSelector('.sounds');
    const letter = (await page.locator('.sound-letter').innerText()).trim();
    const labels = await page
      .locator('.sound-choice')
      .evaluateAll(b => b.map(x => x.getAttribute('aria-label')));
    const right = labels.find(l => l[0] === letter),
      wrong = labels.find(l => l[0] !== letter);
    await page.click(`.sound-choice[aria-label="${wrong}"]`);
    assert.match(await caption(page), new RegExp(`${wrong} starts with ${wrong[0]}`, 'i'));
    await dragTo(page, `.sound-choice[aria-label="${right}"]`, '.sound-home');
    await page.waitForSelector('.sound-pic.new');
    assert.equal(await page.locator('.sound-pic.empty').count(), 1, 'one more to find');
    assert.deepEqual(errors, []);
    await context.close();
  }
  {
    // Pack my bag: what is not on the list stays out; closing too soon checks the list; drag packs.
    const { context, page, errors } = await open('#/try/pack-bag', { seed: state() });
    await page.waitForSelector('.pack');
    const need = await page.locator('.pack-need').evaluateAll(n => n.map(x => x.getAttribute('aria-label')));
    const extra = (
      await page.locator('.pack-thing').evaluateAll(b => b.map(x => x.getAttribute('aria-label')))
    ).find(l => !need.includes(l));
    await page.click(`.pack-thing[aria-label="${extra}"]`);
    assert.match(await caption(page), /not on the list/);
    assert.equal(await page.locator('.bag-item').count(), 0);
    await page.click('[data-act="close"]');
    assert.equal(await page.locator('.pack-need.checking').count(), 1);
    assert.equal(await page.locator('.pack-bag.closed').count(), 0);
    await dragTo(page, `.pack-thing[aria-label="${need[0]}"]`, '.pack-bag');
    assert.equal(await page.locator('.pack-need.ticked').count(), 1);
    for (const id of need.slice(1)) await page.click(`.pack-thing[aria-label="${id}"]`);
    await page.click('[data-act="close"]');
    await page.waitForSelector('.pack-bag.closed');
    assert.deepEqual(errors, []);
    await context.close();
  }
  {
    // What could I say?: an unkind choice shows the friend's feelings; the kind words are dragged over.
    const { context, page, errors } = await open('#/try/social-words', { seed: state() });
    await page.waitForSelector('.social');
    await page.click('[data-act="choose"]:not([data-arg="0"])');
    await page.waitForSelector('.social-then:not(.good)');
    assert.match(await caption(page), /try something else/);
    await dragTo(page, '[data-act="choose"][data-arg="0"]', '.social-kid.me');
    // Then the kind words are acted out (build the tower, push the swing, wipe the spill…).
    await page.waitForSelector('.social.doing');
    assert.match(await page.locator('.social.doing .social-result').innerText(), /→/);
    for (let i = 0; i < 6 && !(await page.locator('.stage.cheer').count()); i++) {
      if (await page.locator('.social-tool').count())
        await dragTo(page, '.social-tool', '.social [data-drop="do"]');
      else await page.click('[data-act="doit"]');
      await page.waitForTimeout(150);
    }
    await page.waitForSelector('.stage.cheer');
    assert.equal((await page.locator('.social-result.good').count()) >= 1, true);
    assert.deepEqual(errors, []);
    await context.close();
  }
  {
    // Plan it, do it: build the plan in order (drag or tap), do each step for real, check; if it
    // was tricky, change the plan with a tip and try again. The app never claims to see the movement.
    const { context, page, errors } = await open('#/try/move-plan', { seed: state() });
    await page.waitForSelector('.move');
    const n = await page.locator('[data-act="card"]').count();
    const wrongCard = page.locator('[data-act="card"]:not([data-arg="0"])').first();
    await wrongCard.click();
    assert.match(await caption(page), /Not yet\. First:/);
    await dragTo(page, '[data-act="card"][data-arg="0"]', '.move-slot.next');
    assert.equal(await page.locator('.move-slot.filled').count(), 1);
    for (let i = 1; i < n; i++) await page.click(`[data-act="card"][data-arg="${i}"]`);
    await page.waitForSelector('[data-act="did"]');
    assert.equal(await page.locator('.move-phases .now').innerText(), 'Do');
    for (let i = 0; i < n; i++) await page.click('[data-act="did"]');
    await page.click('[data-act="tricky"]');
    await dragTo(page, '[data-act="tip"]', '.move-plan');
    assert.equal(await page.locator('.move-slot.tip').count(), 1, 'the change is now step 1 of the plan');
    for (let i = 0; i <= n; i++) await page.click('[data-act="did"]');
    await page.click('[data-act="worked"]');
    await page.waitForSelector('.stage.cheer');
    // The child's own check stays on screen as theirs: the goal is stamped, the answer stays pressed.
    assert.equal((await page.locator('.move-goal.reached .move-stamp').innerText()).trim(), '✓ I did it!');
    assert.equal(await page.locator('[data-act="worked"][aria-pressed="true"]').count(), 1);
    assert(await page.locator('[data-act="tricky"]').isDisabled());
    assert.equal(await page.locator('.move-phases b.past').count(), 4);
    assert.deepEqual(errors, []);
    await context.close();
  }
  {
    // I spy and How do they feel can be played by dragging too.
    const { context, page, errors } = await open('#/try/feelings', { seed: state() });
    await page.waitForSelector('.feel');
    await page.click('[data-act="help"]');
    await page.click('[data-act="help"]');
    await page.click('[data-act="help"]');
    const right = await page.locator('.feel-choice.help-glow').getAttribute('data-arg');
    await dragTo(page, `.feel-choice[data-arg="${right}"]`, '.feel-kid');
    await page.waitForSelector('.feel-kind');
    await dragTo(page, '[data-act="kind"][data-arg="good"]', '.feel-kid');
    await page.waitForSelector('.feel-kind.chosen');
    assert.deepEqual(errors, []);
    await context.close();
  }
  {
    // I need help: when the thing goes to Teddy (a ball off the shelf, a book from the bag), Teddy can be
    // reached with Tab and given it with Enter, like every other help target.
    let found = false;
    for (let day = 0; day < 12 && !found; day++) {
      const { context, page, errors } = await open('#/', { seed: state({ help: 'errorless' }) });
      await page.evaluate(day => {
        const real = Date.now.bind(Date);
        Date.now = () => real() + day * 86400000;
        location.hash = '#/try/ask-help';
      }, day);
      await page.waitForSelector('.help-game');
      for (let i = 0; i < 10 && !(await page.locator('.help-game.helped').count()); i++) {
        const glow = page.locator('.stage .help-glow');
        if (await glow.count()) await glow.first().click({ force: true });
        else await page.click('[data-act="help"]');
      }
      const teddy = page.locator('.help-teddy[data-act="give"]');
      if (await teddy.count()) {
        found = true;
        assert.equal(await teddy.getAttribute('tabindex'), '0');
        assert.equal(await teddy.getAttribute('role'), 'button');
        await teddy.focus();
        await page.keyboard.press('Enter');
        await page.waitForSelector('.stage.cheer');
      }
      assert.deepEqual(errors, []);
      await context.close();
    }
    assert(found, 'a turn where the thing goes to Teddy');
  }
  {
    // Arrow keys move between the things in a game by where they are on screen (no wrapping at the
    // edge), so a keyboard player crosses a grid of cards without many Tab presses. From the first thing
    // in the game, the arrows reach every other one.
    for (const [id, band] of [
      ['pairs', '5-8'],
      ['star-grid', '3-5'],
      ['party-budget', '8-12'],
      ['spot-diff', '3-5']
    ]) {
      const { context, page, errors } = await open('#/try/' + id, {
        seed: state({ band }),
        viewport: { width: 1100, height: 820 }
      });
      await page.evaluate(() => (window.__pace = 50));
      await page.waitForSelector('.stage');
      const n = await page.evaluate(() => {
        const els = [
          ...document.querySelectorAll(
            '.stage button:not([disabled]), .stage [tabindex]:not([tabindex="-1"]), .stage a[href]'
          )
        ].filter(e => e.getBoundingClientRect().width && !e.closest('[inert],[aria-hidden="true"]'));
        els.forEach((e, i) => e.setAttribute('data-k', i));
        return els.length;
      });
      const at = () => page.evaluate(() => document.activeElement?.getAttribute('data-k'));
      const seen = new Set(['0']),
        queue = ['0'];
      while (queue.length) {
        const i = queue.shift();
        for (const key of ['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp']) {
          await page.locator(`[data-k="${i}"]`).focus();
          await page.keyboard.press(key);
          const j = await at();
          if (j != null && !seen.has(j)) (seen.add(j), queue.push(j));
        }
      }
      assert.equal(seen.size, n, `${id}: the arrows reach all ${n} things in the game`);
      if (id === 'pairs') {
        const where = () =>
          page.evaluate(() => {
            const r = document.activeElement.getBoundingClientRect();
            return [Math.round(r.left), Math.round(r.top)];
          });
        await page.locator('.pair-card').first().focus();
        const [x0, y0] = await where();
        await page.keyboard.press('ArrowRight');
        const [x1, y1] = await where();
        assert(x1 > x0 && y1 === y0, 'right: the next card in the row');
        await page.keyboard.press('ArrowDown');
        const [x2, y2] = await where();
        assert(x2 === x1 && y2 > y1, 'down: the card below');
        await page.keyboard.press('ArrowUp');
        await page.keyboard.press('ArrowUp');
        assert.deepEqual(await where(), [x1, y1], 'no wrapping past the top row');
        // Enter still turns the focused card.
        assert.equal(await page.locator('.pair-card.up').count(), 0);
        await page.keyboard.press('Enter');
        await page.waitForSelector('.pair-card.up');
      }
      assert.deepEqual(errors, []);
      await context.close();
    }
  }
  {
    // Narrow screens and wider text (WCAG reflow at 320 px, and the text-spacing override): nothing
    // runs off the side. The snail's track wraps into rows of five so the lettuce stays on screen; the
    // raft parts wrap; Change my answer / Something else wrap their words; a goal's on/off switch stays
    // beside its name.
    const SPACING =
      '* { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; }';
    const offSide = page =>
      page.evaluate(() => {
        const W = innerWidth;
        return [
          document.documentElement.scrollWidth > W + 1 ? 'page ' + document.documentElement.scrollWidth : '',
          ...[...document.querySelectorAll('#root button')]
            .filter(b => {
              const r = b.getBoundingClientRect();
              return (
                r.width && !b.closest('[hidden],[aria-hidden="true"]') && (r.left < -1 || r.right > W + 1)
              );
            })
            .map(b => b.className)
        ].filter(Boolean);
      });
    const small = { width: 320, height: 568 };
    for (const [route, band, spacing, ready] of [
      ['#/try/snail-race', '5-8', false, '.snail-sq.lettuce'],
      ['#/try/build-plan', '5-8', false, '.raft-part'],
      ['#/try/ask-want', '3-5', true, '.choice-tools .tool'],
      ['#/try/word-lab', '8-12', true, '.lab-slots'],
      ['#/grown/goals', '5-8', true, '.goal .switch']
    ]) {
      const { context, page, errors } = await open(route, { seed: state({ band }), viewport: small });
      if (await page.locator('.gate').count()) {
        const [a, b] = (await page.locator('#gate-q').innerText()).match(/\d+/g);
        await page.click(`.gate-answer[data-n="${Number(a) + Number(b)}"]`);
      }
      await page.waitForSelector(ready);
      if (spacing) await page.addStyleTag({ content: SPACING });
      await page.waitForTimeout(200);
      assert.deepEqual(await offSide(page), [], `${route} at 320 px${spacing ? ' with wider text' : ''}`);
      if (route.includes('snail')) {
        const r = await page.locator('.snail-sq.lettuce').boundingBox();
        assert(
          r.x + r.width <= 320 && r.width >= 44,
          'the lettuce square is on screen and big enough to tap'
        );
      }
      assert.deepEqual(errors, []);
      await context.close();
    }
  }
  {
    // Screen readers: every redraw replaces the game, so the words a screen reader should hear go to one
    // region that stays on the page, outside the redrawn part. With the voice off, a wrong try's hint, the
    // help level, the finish message and Again all reach it (the caption itself is hidden from screen
    // readers), without the hidden icons. Changed words in the game are quiet for that moment, so they
    // are read once.
    const { context, page, errors } = await open('#/try/spy-clues', {
      seed: state({ band: '3-5', help: 'errorless' })
    });
    await page.evaluate(() => (window.__pace = 50));
    await page.waitForSelector('.stage .help-glow');
    const live = await page.evaluate(() => {
      const el = document.getElementById('live');
      window.__said = [];
      new MutationObserver(() => el.textContent && window.__said.push(el.textContent)).observe(el, {
        childList: true,
        characterData: true,
        subtree: true
      });
      return {
        outside: !document.getElementById('root').contains(el),
        live: el.getAttribute('aria-live'),
        atomic: el.getAttribute('aria-atomic')
      };
    });
    assert.deepEqual(live, { outside: true, live: 'polite', atomic: 'true' });
    const heard = async (re, what) => {
      await page.waitForFunction(re => window.__said.some(s => new RegExp(re).test(s)), re.source, {
        timeout: 4000
      });
      const all = await page.evaluate(() => window.__said);
      assert(!all.some(s => s.includes('💬')), `${what}: hidden icons are not read`);
    };
    await page.locator('.spy-thing:not(.help-glow)').first().click();
    await heard(/^That is the .*Help: /, 'a wrong try: the hint first, then the help level');
    assert.equal(await page.locator('.say-caption').getAttribute('aria-hidden'), 'true');
    await page.evaluate(() => (window.__said = []));
    await page.click('[data-act="again"]');
    await heard(/I spy/, 'Again reads the instruction again');
    await page.evaluate(() => (window.__said = []));
    await page.locator('.stage .help-glow').click();
    await page.waitForSelector('.stage.cheer');
    assert.equal(
      await page.locator('.say-line').getAttribute('aria-live'),
      'off',
      'the bar is quiet while its words go to the lasting region'
    );
    await heard(/^Yes! /, 'the finish message');
    assert.deepEqual(errors, []);
    await context.close();
  }
  {
    // Ask Teddy: the sentence strip reads as the sentence ("I want apple"), not the picture names twice
    // or the Speak and Clear buttons.
    const { context, page, errors } = await open('#/try/ask-want', { seed: state({ band: '3-5' }) });
    await page.waitForSelector('.board [data-act="core"]');
    await page.evaluate(() => {
      const el = document.getElementById('live');
      window.__said = [];
      new MutationObserver(() => el.textContent && window.__said.push(el.textContent)).observe(el, {
        childList: true,
        subtree: true
      });
    });
    await page.click('.board [data-act="core"]');
    const thing = page.locator('.board [data-act="thing"]').first();
    const name = (await thing.locator('b').textContent()).trim().toLowerCase();
    await thing.click();
    await page.waitForFunction(n => window.__said.some(s => s.toLowerCase().startsWith('i want ' + n)), name);
    const said = await page.evaluate(() => window.__said.join(' | '));
    assert(!/Speak|Clear|🔊|✕/.test(said), 'no button names in the sentence: ' + said);
    assert(!new RegExp(`${name} ${name}`, 'i').test(said), 'each word once: ' + said);
    assert.deepEqual(errors, []);
    await context.close();
  }
  {
    // I spy: the find stays marked (a ring round it, the answer beside the clue), and the cheer's
    // glow sits behind the game so the finished picture keeps its true colours.
    const { context, page, errors } = await open('#/try/spy-clues', { seed: state() });
    await page.waitForSelector('.spy-room');
    for (let i = 0; i < 4 && !(await page.locator('.spy-thing.help-glow').count()); i++)
      await page.click('[data-act="help"]');
    const right = await page.locator('.spy-thing.help-glow').getAttribute('data-arg');
    const name = await page.locator('.spy-thing.help-glow').getAttribute('aria-label');
    await page.click(`.spy-thing[data-arg="${right}"]`);
    await page.waitForSelector('.stage.cheer');
    const found = page.locator('.spy-thing.found');
    assert.equal(await found.count(), 1);
    assert.equal(await found.getAttribute('data-arg'), right);
    assert.notEqual(await found.evaluate(e => getComputedStyle(e).boxShadow), 'none', 'the ring stays');
    assert.equal((await page.locator('.spy-answer').innerText()).trim(), name);
    assert.deepEqual(
      await page.evaluate(() => {
        const stage = document.querySelector('.stage.cheer');
        return [getComputedStyle(stage).isolation, getComputedStyle(stage, '::after').zIndex];
      }),
      ['isolate', '-1'],
      'the glow is behind the game, not over it'
    );
    assert.deepEqual(errors, []);
    await context.close();
  }

  // 3f. The research games added for each friend (asking for help, shared reading, watch and do,
  // ten-frames, story retell, sound boxes, feelings thermometer, turn-taking): all can be finished.
  {
    const fresh = [
      'ask-help',
      'story-time',
      'watch-do',
      'ten-frame',
      'story-retell',
      'sound-boxes',
      'feelings-scale',
      'take-turns'
    ];
    const { context, page, errors } = await open('#/', { seed: state({ activities: 8 }, fresh) });
    await page.click('[data-act="play"]');
    await playThrough(page);
    const s = await saved(page);
    assert.deepEqual([...new Set(s.trials.map(t => t.g))].sort(), [...fresh].sort());
    assert(s.trials.every(t => t.ok));
    assert.deepEqual(errors, []);
    await context.close();
  }
  {
    // With the voice off every instruction is written in the bar above the game, and feedback stays
    // as a caption long enough to read; "Show again" shows the instruction again.
    const { context, page, errors } = await open('#/try/ask-help', { seed: state({ voice: false }) });
    await page.waitForSelector('.help-game');
    assert.match(await page.locator('.say-line').innerText(), /\. (Open|Reach for) the /);
    assert.match(await page.locator('[data-act="again"]').innerText(), /^Again$/);
    await page.click('[data-act="tryit"]');
    assert.match(await page.locator('.say-line').innerText(), /What can you say to Teddy\?/);
    // Another word gets a natural answer, not a "wrong": the thing is still stuck.
    const other = page.locator('.help-word:not([data-arg="help"])').first();
    await other.click();
    assert.match(await caption(page), /does not know|away|I see it/);
    await page.waitForTimeout(4800);
    assert.equal(await page.locator('.say-caption.gone').count(), 0, 'the caption is still there to read');
    await page.click('[data-act="again"]');
    assert.match(await caption(page), /What can you say to Teddy\?/);
    await dragTo(page, '.help-word[data-arg="help"]', '.help-teddy');
    // Teddy really helps (twists the lid or reaches up), then the child uses what they wanted.
    await page.waitForSelector('.help-prize-btn');
    assert.equal(await page.locator('.help-teddy .actor').count(), 1, 'Teddy is acting it out');
    assert.equal(await page.locator('.stage.cheer').count(), 0, 'not finished until the thing is used');
    await dragTo(page, '.help-prize-btn', '[data-drop="use"]');
    await page.waitForSelector('.stage.cheer');
    assert.equal(await page.locator('.help-prize-btn').count(), 0);
    assert.deepEqual(errors, []);
    await context.close();
  }
  {
    // Story time: a wrong picture is named; the right one can be dragged onto the page, and the
    // book then says a little more; talk pages are confirmed by the grown-up.
    const { context, page, errors } = await open('#/try/story-time', { seed: state() });
    await page.waitForSelector('.story');
    for (let i = 0; i < 3; i++) await page.click('[data-act="help"]');
    const right = await page.locator('.story-choice.help-glow').getAttribute('data-arg');
    await page.click(`.story-choice:not([data-arg="${right}"])`);
    assert.match(await caption(page), /Look at the picture again/);
    await dragTo(page, `.story-choice[data-arg="${right}"]`, '.story-page');
    await page.waitForSelector('.story-more');
    await page.click('[data-act="turn"]');
    assert.match(await page.locator('.story-head').innerText(), /page 2 of 4/);
    await context.close();
  }
  {
    // Watch and do: watch every step, then the steps must go in Teddy's order (drag or tap).
    const { context, page, errors } = await open('#/try/watch-do', { seed: state() });
    await page.waitForSelector('.model');
    while (await page.locator('.model-step').count()) await page.click('[data-act="next"]');
    await page.click('.model-card:not([data-arg="0"])');
    assert.match(await caption(page), /Teddy did .* first/);
    await dragTo(page, '.model-card[data-arg="0"]', '.model-done');
    assert.equal(await page.locator('.model-done li.filled').count(), 1);
    // Used cards stay in place (dimmed, with a tick), so only the ones still to use count.
    while (await page.locator('.model-card:not([data-kept])').count())
      await page.locator('.model-card:not([data-kept])').evaluateAll(cards => {
        const i = Math.min(...cards.map(c => +c.dataset.arg));
        cards.find(c => +c.dataset.arg === i).click();
      });
    await page.waitForSelector('.stage.cheer');
    assert.deepEqual(errors, []);
    await context.close();
  }
  {
    // Ten-frame: a wrong count is described and stays to fix; counters can be dragged in.
    const { context, page, errors } = await open('#/try/ten-frame', { seed: state() });
    await page.waitForSelector('.tenframe');
    const n = Number(await page.locator('.tf-count b').nth(1).innerText());
    await dragTo(page, '.tf-pot.red', '.tf-frame');
    assert.equal(await page.locator('.tf-frame .tf-counter.red').count(), 1);
    await page.click('[data-act="check"]');
    assert.match(await caption(page), new RegExp(`That is 1\\. We need ${n}`));
    for (let i = 1; i < n; i++) await page.click('[data-act="addRed"]');
    await page.click('[data-act="check"]');
    while (await page.locator('[data-act="addBlue"]').count()) await page.click('[data-act="addBlue"]');
    await page.click(`[data-act="many"][data-arg="${10 - n === 1 ? 2 : 1}"]`);
    assert.match(await caption(page), /Count the (blue counters|white eggs|yellow cakes)/);
    await page.click(`[data-act="many"][data-arg="${10 - n}"]`);
    assert.match(
      await page.locator('.tf-sum').innerText(),
      new RegExp(`${n}\\s*\\+\\s*${10 - n}\\s*=\\s*10`)
    );
    assert.deepEqual(errors, []);
    await context.close();
  }
  {
    // Story retell: cards go into the story map in story-grammar order; the retelling is to a person.
    const { context, page, errors } = await open('#/try/story-retell', { seed: state() });
    await page.waitForSelector('.retell');
    while (await page.locator('.retell-big').count()) await page.click('[data-act="next"]');
    await page.click('.retell-card:not([data-arg="0"])');
    assert.match(await caption(page), /That card is the .*Who is the story about\?/);
    await dragTo(page, '.retell-card[data-arg="0"]', '.retell-map');
    for (let i = 1; i < 5; i++) await page.click(`.retell-card[data-arg="${i}"]`);
    assert.equal(await page.locator('.retell-map.tell li').count(), 5);
    await page.click('[data-act="told"]');
    await page.waitForSelector('.stage.cheer');
    assert.deepEqual(errors, []);
    await context.close();
  }
  {
    // Sound boxes: one counter per sound (dragged or tapped), then letters in order; only words
    // made of taught letters are used.
    const { context, page, errors } = await open('#/try/sound-boxes', {
      seed: state({ taught: 'satpin'.split('') })
    });
    await page.waitForSelector('.soundbox');
    const boxes = await page.locator('.sb-box').count();
    await dragTo(page, '.sb-pot', '.sb-boxes');
    assert.equal(await page.locator('.sb-box .sb-counter:not(.faint)').count(), 1);
    for (let i = 1; i < boxes; i++) await page.click('[data-act="push"]');
    await page.waitForSelector('.sb-tile');
    for (let i = 0; i < 3; i++) await page.click('[data-act="help"]');
    const right = await page.locator('.sb-tile.help-glow').getAttribute('data-arg');
    const wrong = page.locator(`.sb-tile:not([data-arg="${right}"])`).first();
    const said = (await wrong.innerText()).trim();
    if ((await page.locator('.sb-tile').allInnerTexts()).filter(x => x.trim() === said).length === 1) {
      await wrong.click();
      assert.match(await caption(page), new RegExp(`That says /${said}/`));
    }
    const word = (await page.locator('.sb-word b').innerText()).trim();
    assert(
      [...word].every(l => 'satpin'.includes(l)),
      word
    );
    assert.deepEqual(errors, []);
    await context.close();
  }
  {
    // Feelings thermometer: any rating is accepted (the marker can be dragged); an unhelpful choice
    // is explained; a helpful one brings the thermometer down.
    const { context, page, errors } = await open('#/try/feelings-scale', { seed: state() });
    await page.waitForSelector('.thermo');
    await dragTo(page, '.thermo-marker', '.thermo-step[data-arg="4"]');
    await page.waitForSelector('.thermo-card');
    assert.equal(await page.locator('.thermo-step.here').getAttribute('data-arg'), '4');
    const cards = await page.locator('.thermo-card').allInnerTexts();
    const bad = cards.findIndex(c => /Hit|Shout|Run away|Throw/.test(c));
    await page.locator('.thermo-card').nth(bad).click();
    assert.match(await caption(page), /What else could help\?/);
    const good = await page
      .locator('.thermo-card')
      .nth(bad === 0 ? 1 : 0)
      .getAttribute('data-arg');
    // Let the "not that one" shake finish before dragging (a drag started mid-shake can miss).
    await page.waitForTimeout(700);
    for (let i = 0; i < 3 && !(await page.locator('.th-do').count()); i++) {
      await dragTo(page, `.thermo-card[data-arg="${good}"]`, '.thermo-scene');
      await page.waitForTimeout(400);
    }
    // The helpful idea is then acted out, and every go brings the feeling down a step, to calm.
    await page.waitForSelector('.th-do');
    assert.equal(await page.locator('.stage.cheer').count(), 0);
    const levels = [];
    for (let i = 0; i < 4 && !(await page.locator('.stage.cheer').count()); i++) {
      await page.locator('.th-do [data-act="calm"]').first().click();
      levels.push(Number(await page.locator('.thermo-step.here').getAttribute('data-arg')));
    }
    await page.waitForSelector('.stage.cheer');
    assert.equal(levels.at(-1), 1, 'calm at the end');
    assert(levels.every((l, i) => i === 0 || l <= levels[i - 1]) && levels[0] < 4, levels.join());
    assert.deepEqual(errors, []);
    await context.close();
  }
  {
    // My turn, your turn: only the player with the star can add a piece; after the grown-up's turn
    // the child shows the new piece; the star is passed by dragging or tapping.
    const { context, page, errors } = await open('#/try/take-turns', { seed: state() });
    await page.waitForSelector('.turns');
    assert.equal(await page.locator('.turns-tray.adult [data-act="add"]:not([disabled])').count(), 0);
    await dragTo(page, '.turns-tray.child [data-arg="child:blue"]', '.turns-build');
    assert.equal(await page.locator('.turns-stack .turns-piece').count(), 1);
    await dragTo(page, '.turns-tray.child .turn-star', '.turns-tray.adult');
    await page.click('.turns-tray.adult [data-arg="adult:red"]');
    await page.click('.turns-stack .turns-piece >> nth=0');
    assert.match(await caption(page), /already there/);
    await page.click('.turns-stack .turns-piece >> nth=1');
    assert.match(await caption(page), /grown-up added a red/);
    await page.click('[data-act="pass"]');
    assert.equal(await page.locator('.turns-tray.child.now').count(), 1);
    assert.deepEqual(errors, []);
    await context.close();
  }

  {
    // A wrong pick says what was picked and what to look for; words already in the bar above the
    // game are not repeated as a caption.
    const { context, page, errors } = await open('#/try/know-things', { seed: state() });
    await page.waitForSelector('.shop');
    const want = (await page.locator('.speech-word').innerText()).trim();
    const name = await page.evaluate(
      w =>
        [...document.querySelectorAll('[data-act="pick"]')]
          .map(b => b.getAttribute('aria-label'))
          .find(l => l !== w),
      want
    );
    await page.click(`[data-act="pick"][aria-label="${name}"]`);
    assert.match(await caption(page), new RegExp(`That is the ${name}\\. Find the ${want}\\.`));
    assert.deepEqual(errors, []);
    await context.close();
  }
  {
    // Story pictures match the words: the umbrella flies up, then lands in the tree; Teddy is under
    // the blanket.
    const seed = state({}, ['story-time']);
    seed.goals[0].targets = ['rain'];
    const { context, page, errors } = await open('#/try/story-time', { seed });
    await page.waitForSelector('.story');
    for (let pg = 0; pg < 2; pg++) {
      while (!(await page.locator('.story-choice.help-glow').count())) await page.click('[data-act="help"]');
      await page.click('.story-choice.help-glow');
      await page.click('[data-act="turn"]');
    }
    assert.equal(await page.locator('.story-thing.flying').count(), 1);
    await page.click('.story-choice >> nth=0');
    await page.click('[data-act="turn"]');
    assert.equal(await page.locator('.story-thing.combo .story-in').count(), 1);
    assert.deepEqual(errors, []);
    await context.close();
  }

  // 4. Drag is a second way; tap still works. Sort by dragging, build a word by tapping tiles.
  {
    const { context, page, errors } = await open('#/try/sort-groups', { seed: state() });
    await page.waitForSelector('.sort');
    await page.click('[data-act="help"]');
    const home = await page.locator('.stage .help-glow').getAttribute('data-arg');
    const from = await page.locator('[data-drag="item"]').boundingBox();
    const to = await page.locator(`[data-drop="${home}"]`).boundingBox();
    await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2);
    await page.mouse.down();
    await page.mouse.move(from.x + 40, from.y + 40, { steps: 4 });
    await page.mouse.move(to.x + to.width / 2, to.y + to.height / 2, { steps: 8 });
    await page.mouse.up();
    await page.waitForSelector(`[data-drop="${home}"] .in-home`);
    await page.goto('https://spot-match.test/#/try/build-words');
    await page.reload();
    await page.waitForSelector('.build');
    const letters = await page.locator('.lslot').count();
    for (let i = 0; i < letters; i++) {
      await page.click('[data-act="help"]');
      await page.locator('.stage .help-glow').click();
    }
    await page.waitForSelector('.stage.cheer');
    assert.deepEqual(errors, []);
    await context.close();
  }

  // 5. One switch: the highlight steps through the choices and Space chooses.
  {
    const { context, page, errors } = await open('#/play', {
      seed: state({ access: 'switch', help: 'errorless' })
    });
    await page.waitForSelector('.scan-on');
    assert.equal(
      await page.locator('.stage').getAttribute('data-help'),
      '2',
      'errorless help starts high for a new target'
    );
    for (let i = 0; i < 20; i++) {
      const on = page.locator('.scan-on');
      if ((await on.getAttribute('class')).includes('help-glow')) break;
      await page.waitForTimeout(1850);
    }
    await page.keyboard.press(' ');
    await page.waitForFunction(k => JSON.parse(AppStorage.getItem(k)).trials.length === 1, KEY);
    assert.deepEqual(errors, []);
    await context.close();
  }

  // The communication toolbar (Help, Again, Break, Finished) is always on screen and pressable: on a
  // small phone and with Large targets on a short laptop screen. If a game does not fit, it scrolls
  // inside its own frame instead of pushing the toolbar off the screen.
  for (const [w, h, big] of [
    [360, 640, false],
    [1280, 720, true]
  ]) {
    for (const [id, band] of [
      ['market-stall', '5-8'],
      ['pack-bag', '5-8'],
      ['barrier-build', '5-8'],
      ['change-of-plan', '5-8'],
      ['word-detective', '5-8'],
      ['tell-my-day', '5-8'],
      ['enough-for-everyone', '5-8'],
      ['feelings-scale', '5-8'],
      ['lost-desk', '8-12'],
      ['move-plan', '5-8']
    ]) {
      const { context, page, errors } = await open('#/try/' + id, {
        seed: state({ band, big }),
        viewport: { width: w, height: h }
      });
      await page.waitForSelector('.play-tools');
      const tag = `${id} at ${w}×${h}${big ? ' (large targets)' : ''}`;
      const res = await page.evaluate(() => {
        const bar = document.querySelector('.play-tools').getBoundingClientRect();
        const hit = ['help', 'again', 'pause', 'stop'].map(act => {
          const b = document.querySelector(`.play-tools [data-act="${act}"]`).getBoundingClientRect();
          const top = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2);
          return !!top?.closest(`[data-act="${act}"]`);
        });
        return { bottom: bar.bottom, height: innerHeight, page: document.documentElement.scrollHeight, hit };
      });
      assert(res.bottom <= res.height + 1, `${tag}: toolbar ends at ${res.bottom} of ${res.height}`);
      assert(res.page <= res.height + 1, `${tag}: the screen itself does not scroll`);
      assert.deepEqual(res.hit, [true, true, true, true], `${tag}: every toolbar button can be pressed`);
      assert.deepEqual(errors, []);
      await context.close();
    }
  }

  // The games that used to overflow their frame now fit inside it (no scrolling inside the game):
  // with Large targets on a short laptop screen the trays stand beside the scene, and on a small
  // phone the chips and tiles pack tighter. No button's words are cut off. Each game is checked at
  // every turn up to the step where it used to overflow. With a larger text size (the phone's text
  // setting, simulated by a larger root font) a game may scroll inside its frame, but no words are
  // cut off and the toolbar stays on screen.
  for (const [id, band, w, h, big, steps, text] of [
    ['feelings-scale', '5-8', 1280, 720, true, 2],
    ['change-of-plan', '5-8', 1280, 720, true, 2],
    ['market-stall', '5-8', 1280, 720, true, 1],
    ['word-files', '8-12', 1280, 720, true, 1],
    ['ask-want', '5-8', 1280, 720, true, 2],
    ['count-10', '3-5', 1280, 720, true, 9],
    ['count-5', '3-5', 1280, 720, true, 1],
    ['move-plan', '3-5', 1280, 720, true, 1],
    ['feelings', '3-5', 1280, 720, true, 2],
    ['routines', '3-5', 1280, 720, true, 2],
    ['treasure-map', '5-8', 1280, 720, true, 1],
    ['thought-detective', '8-12', 1280, 720, true, 5],
    ['barrier-build', '3-5', 1280, 720, true, 5],
    ['brave-steps', '8-12', 1280, 720, true, 11],
    ['change-of-plan', '8-12', 1280, 720, true, 1],
    ['day-planner', '8-12', 1280, 720, true, 2],
    ['take-turns', '3-5', 1280, 720, true, 2],
    ['star-grid', '8-12', 1280, 720, true, 2],
    ['robo-chef', '8-12', 1280, 720, true, 7],
    ['body-clues', '8-12', 1280, 720, true, 8],
    ['catch-clues', '8-12', 1280, 720, true, 4],
    ['fair-share', '8-12', 1280, 720, true, 13],
    ['lost-desk', '8-12', 360, 640, false, 0],
    ['word-lab', '8-12', 360, 640, false, 1],
    ['word-files', '8-12', 360, 640, false, 0],
    ['worry-jars', '5-8', 360, 640, false, 1],
    ['thought-detective', '8-12', 320, 568, false, 5],
    ['watch-do', '3-5', 320, 568, false, 10],
    ['take-turns', '3-5', 320, 568, false, 2],
    ['feelings', '3-5', 320, 568, false, 3],
    ['comic-chat', '5-8', 320, 568, false, 1],
    ['something-missing', '3-5', 320, 568, false, 1],
    ['count-10', '3-5', 320, 568, false, 10],
    ['take-turns', '3-5', 360, 640, false, 4],
    ['comic-chat', '5-8', 360, 640, false, 1],
    ['market-stall', '5-8', 360, 640, false, 3],
    ['barrier-build', '3-5', 360, 640, false, 1],
    ['thought-detective', '8-12', 360, 640, false, 4],
    ['tell-my-day', '3-5', 360, 640, false, 6, 130],
    ['party-budget', '8-12', 360, 640, false, 5, 130],
    ['ask-help', '3-5', 360, 640, false, 6, 130],
    ['day-planner', '8-12', 360, 640, false, 1, 130],
    ['feelings', '3-5', 360, 640, false, 3, 130]
  ]) {
    const { context, page, errors } = await open('#/try/' + id, {
      seed: state({ band, big, help: 'errorless' }),
      viewport: { width: w, height: h }
    });
    await page.waitForSelector('.stage');
    if (text) await page.addStyleTag({ content: `html { font-size: ${text}% }` });
    await page.evaluate(() => document.fonts.ready);
    const tag = `${id} (${band}) at ${w}×${h}${big ? ' (large targets)' : ''}${text ? `, text ${text}%` : ''}`;
    let over = 0;
    const cut = new Set();
    // A game is measured once its layout has settled: a turn's animation (a friend hopping, a card
    // flying to its place) can make the frame scroll for a moment, so an overflow must last 3 seconds
    // to count.
    const measure = () =>
      page.evaluate(() => {
        const stage = document.querySelector('.stage');
        // A button's own words (not a corner badge such as the ✓ on a chosen tile) stay inside it.
        const cut = [...stage.querySelectorAll('button')]
          .filter(b => {
            const box = b.getBoundingClientRect();
            const walk = document.createTreeWalker(b, NodeFilter.SHOW_TEXT);
            for (let n = walk.nextNode(); n; n = walk.nextNode()) {
              if (!n.textContent.trim()) continue;
              if (getComputedStyle(n.parentElement).position === 'absolute') continue;
              const range = document.createRange();
              range.selectNodeContents(n);
              const r = range.getBoundingClientRect();
              if (r.left < box.left - 1 || r.right > box.right + 1) return true;
            }
            return false;
          })
          .map(b => b.textContent.trim());
        const bar = document.querySelector('.play-tools').getBoundingClientRect();
        return { over: stage.scrollHeight - stage.clientHeight, cut, bar: bar.bottom <= innerHeight + 1 };
      });
    for (let i = 0; i <= steps; i++) {
      let res = await measure();
      for (let k = 0; k < 20 && res.over > 2 && !text; k++) {
        await page.waitForTimeout(150);
        res = await measure();
      }
      over = Math.max(over, res.over);
      res.cut.forEach(c => cut.add(`step ${i}: ${c}`));
      assert(res.bar, `${tag}, step ${i}: the toolbar is on screen`);
      if (i === steps) break;
      const glow = page.locator('.stage .help-glow').first();
      if (!(await glow.count())) break;
      await glow.click({ force: true });
      await page.waitForTimeout(300);
    }
    // On a failure, say what took the room: the frames around the game, the font's width (fonts
    // differ between machines), and the game's boxes.
    const why =
      over > 2 && !text
        ? await page.evaluate(() => {
            const r = e => (e ? Math.round(e.getBoundingClientRect().height) : '-');
            const stage = document.querySelector('.stage');
            const probe = document.createElement('span');
            probe.textContent = 'Which thought fits all the clues?';
            probe.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;font-weight:800';
            document.body.append(probe);
            const fontWidth = Math.round(probe.getBoundingClientRect().width);
            probe.remove();
            const tree = (e, d) =>
              d > 3
                ? ''
                : [...e.children]
                    .map(
                      c =>
                        `\n${'  '.repeat(d)}${c.tagName.toLowerCase()}.${String(c.className).trim().replace(/\s+/g, '.')} ${r(c)}x${Math.round(c.getBoundingClientRect().width)}${tree(c, d + 1)}`
                    )
                    .join('');
            return `stage ${stage.clientHeight}/${stage.scrollHeight} at ${Math.round(stage.getBoundingClientRect().top)}; top ${r(document.querySelector('.play-top'))}, say ${r(document.querySelector('.say-line'))}, tools ${r(document.querySelector('.play-tools'))}; probe text ${fontWidth}px${tree(stage, 0)}`;
          })
        : '';
    if (!text) assert(over <= 2, `${tag}: the game fits its frame (it scrolls ${over}px) ${why}`);
    assert.deepEqual([...cut], [], `${tag}: no button's words are cut off`);
    assert.deepEqual(errors, []);
    await context.close();
  }

  // Kinds of success: each turn is saved as on their own, after another try, after a hint, after the
  // answer was shown, or together with a grown-up (marked in Grown-up controls). Breaks and stopping
  // early are kept per game. Turns done together never count as done on the child's own.
  {
    const { pathToFileURL } = require('node:url');
    const src = f => pathToFileURL(path.join(root, 'src', f)).href;
    const P = await import(src('engine/progress.js'));
    assert.equal(P.kindOf({ ok: true, p: 0, w: 0 }), 'own');
    assert.equal(P.kindOf({ ok: true, p: 0, w: 2 }), 'retry');
    assert.equal(P.kindOf({ ok: true, p: 2, w: 1 }), 'hint');
    assert.equal(P.kindOf({ ok: true, p: 3, w: 0 }), 'shown');
    assert.equal(P.kindOf({ ok: true, p: 0, w: 0, pa: 1 }), 'together');
    assert.equal(P.independent({ ok: true, p: 0, w: 0, pa: 1 }), false, 'together is not on their own');
    assert.equal(
      P.kindWords({ hint: 1, own: 3, together: 2 }),
      '3 on their own, 1 after an in-game hint, 2 together with a grown-up'
    );
    // Three turns in a row done together do not make a target "check in real life".
    const st3 = state({ band: '5-8' }, []);
    st3.goals = [{ id: 'know-food', on: true, targets: ['apple'], learned: [] }];
    st3.trials = [1, 2, 3].map(t => ({ t, g: 'know-food', x: 'apple', ok: true, p: 0, w: 0, pa: 1 }));
    st3.sessions = [];
    assert.equal(P.targetStats(st3, st3.goals[0])[0].status, 'learning');

    const seed = state({ band: '5-8', help: 'errorless' }, []);
    seed.goals = [{ id: 'market-stall', on: true, targets: null, learned: [] }];
    const { context, page, errors } = await open('#/game/market-stall', { seed });
    await page.waitForSelector('.stage');
    await page.click('[data-act="why"]');
    await page.click('[data-act="together"]');
    assert.equal(await page.getAttribute('[data-act="together"]', 'aria-pressed'), 'true');
    assert.match(await page.locator('.why-controls').innerText(), /saved as “together with a grown-up”/);
    await page.click('.why [data-act="resume"]');
    for (let i = 0; i < 10 && !(await saved(page)).trials.length; i++) {
      const glow = page.locator('.stage .help-glow');
      if (await glow.count()) await glow.first().click({ force: true });
      await page.waitForTimeout(300);
    }
    const trial = (await saved(page)).trials[0];
    assert.equal(trial.pa, 1, 'the turn is saved as done together');
    await page.waitForSelector('.play-tools [data-act="pause"]');
    await page.click('.play-tools [data-act="pause"]');
    await page.click('.break [data-act="resume"]');
    await page.click('.play-tools [data-act="stop"]');
    await page.waitForFunction(k => JSON.parse(AppStorage.getItem(k)).sessions.length === 1, KEY);
    const rec = (await saved(page)).sessions[0].a[0];
    assert.equal(rec.g, 'market-stall');
    assert.equal(rec.k.together, 1, 'the session record says how the turn went');
    assert.equal(rec.b, 1, 'the break is counted');
    assert.ok(rec.at, 'stopped during a round');
    await page.goto('https://spot-match.test/#/grown/progress');
    await page.waitForSelector('.recent-sessions');
    const line = await page.locator('.session-line').first().innerText();
    assert.match(line, /1 turn: 1 together with a grown-up/);
    assert.match(line, /asked for 1 break/);
    assert.match(line, /stopped during round 2/);
    const went = await page.locator('.progress-goal .how-went').first().innerText();
    assert.match(went, /The last turn: 1 together with a grown-up\./);
    assert.match(went, /asked for 1 break, stopped once before the end/);
    await axeCheck(page, 'progress with kinds of success');
    assert.deepEqual(errors, []);
    await context.close();
  }

  // I need a break: Teddy is busy and it gets too much. The child gives him the “Break please” card
  // (other words get a natural answer), takes him to the quiet corner, gives him what helps him rest,
  // breathes with him, brings him back and finishes what he was doing. Every step is a tap on the
  // thing itself or a drag (Teddy, the card, the rest item, the last piece), and Teddy can be breathed
  // with from the keyboard. It fits a small phone and a short laptop with Large targets.
  {
    const { pathToFileURL } = require('url');
    const src = f => pathToFileURL(path.join(root, 'src', f)).href;
    const { default: brk } = await import(src('templates/breakcard.js'));
    const { goalById } = await import(src('data/goals.js'));
    const { KIDS, courseFor } = await import(src('art/children.js'));
    const goal = goalById('ask-break');
    assert.equal(goal.template, 'breakcard');
    for (const calm of [false, true]) {
      const t = brk.make({
        goal,
        state: { child: { band: '5-8', calm, taught: [] }, trials: [] },
        entry: null,
        round: 0,
        seed: 3,
        activity: { bag: [] }
      });
      assert(t.words.includes('break'), 'the board always has “Break please”');
      assert.equal(t.words.length, calm ? 2 : 3);
      assert.equal(t.rests.length, calm ? 2 : 3);
    }
    const sam = KIDS.find(k => k.id === 'sam');
    for (const band of ['3-5', '5-8'])
      assert(courseFor(sam, { band }).goals.includes('ask-break'), `in Sam’s ${band} calm-body course`);

    const say = page => page.locator('.say-text').innerText();
    const phase = page => page.locator('.brk').getAttribute('class');
    const fits = page =>
      page.evaluate(() => {
        const s = document.querySelector('.stage');
        const bar = document.querySelector('[data-act="pause"], [data-act="help"]')?.getBoundingClientRect();
        return [s.scrollHeight - s.clientHeight, bar ? bar.bottom <= innerHeight + 1 : true];
      });
    // Dragging, and a word that is not “break”, in a planned session (so the turn is saved).
    {
      const seed = state({ band: '5-8', activities: 1 }, []);
      seed.goals = [{ id: 'ask-break', on: true, targets: ['shop'], learned: [] }];
      const { context, page, errors } = await open('#/play', {
        seed,
        viewport: { width: 1280, height: 800 }
      });
      if (await page.locator('[data-act="reward"]').count()) await page.click('[data-act="reward"] >> nth=0');
      await page.waitForSelector('.brk.is-busy');
      assert.match(await page.locator('.brk-task .brk-name').innerText(), /shop/i);
      assert.match(await say(page), /too much for Teddy\. What can Teddy say\?/);
      await axeCheck(page, 'break busy');
      const other = await page.locator('.brk-word:not([data-arg="break"])').first().getAttribute('data-arg');
      await page.click(`.brk-word[data-arg="${other}"]`);
      assert.match(await caption(page), /^(More\?|All done\?|Help\?)/);
      assert.match(await phase(page), /is-busy/, 'another word does not start the break');
      await dragTo(page, '.brk-word[data-arg="break"]', '.brk-teddy');
      await page.waitForSelector('.brk.is-choose');
      assert.match(await caption(page), /Break please!/);
      await dragTo(page, '.brk-teddy', '.brk-corner');
      await page.waitForSelector('.brk-corner .brk-teddy');
      await axeCheck(page, 'break corner');
      const rest = await page.locator('.brk-rest').first().getAttribute('data-arg');
      await dragTo(page, `.brk-rest[data-arg="${rest}"]`, '.brk-teddy');
      await page.waitForSelector('.brk.is-rest');
      // Teddy holds what he chose, and the “too much” lines get fewer with each breath.
      assert.equal(await page.locator('.brk-lines path').count(), 3);
      const teddy = page.locator('.brk-teddy[data-act="breathe"]');
      assert.match(await teddy.getAttribute('aria-label'), /0 of\s+3/);
      // Enter and Space on Teddy (focused) each give one breath. If this stalls, say what the page shows.
      const breaths = n =>
        page
          .waitForFunction(k => document.querySelectorAll('.brk-breaths i.on').length === k, n)
          .catch(async e => {
            const why = await page.evaluate(() => [
              window.__brkEvents,
              document.activeElement?.outerHTML.slice(0, 120),
              document.querySelector('.brk')?.className,
              document.querySelectorAll('.brk-breaths i.on').length,
              document.querySelector('.say-text')?.textContent
            ]);
            throw new Error(`breath ${n} did not register: ${JSON.stringify(why)} (${e.message})`);
          });
      // (Kept for the failure message: which key and click events reached the page.)
      await page.evaluate(() => {
        window.__brkEvents = [];
        for (const type of ['keydown', 'click'])
          document.addEventListener(
            type,
            e =>
              window.__brkEvents.push(
                `${type}:${e.key || ''}:${e.target?.className?.baseVal ?? e.target?.className}:${e.defaultPrevented}`
              ),
            true
          );
      });
      await teddy.press('Enter');
      await breaths(1);
      assert.equal(await page.locator('.brk-lines path').count(), 2);
      await page.locator('.brk-teddy[data-act="breathe"]').press('Space');
      await breaths(2);
      await page.click('.brk-teddy[data-act="breathe"]');
      await page.waitForSelector('.brk.is-back');
      assert.equal(await page.locator('.brk-lines path').count(), 0, 'calm');
      await axeCheck(page, 'break back');
      await dragTo(page, '.brk-teddy', '.brk-task');
      await page.waitForSelector('.brk-task.ready');
      // The apple is carried into the trolley.
      await dragTo(page, '[data-act="finish"][data-drag="piece"]', '.brk-task');
      // What Teddy was doing is finished (read at once: the next turn follows soon after).
      await page.waitForSelector('.brk.is-done .brk-thing.done');
      assert.match(await say(page), /A break, then back to it!/);
      const s = await saved(page);
      const tr = s.trials.filter(x => x.g === 'ask-break');
      assert.equal(tr.length, 1);
      assert(tr[0].ok, 'saved as done');
      assert.equal(tr[0].x, 'shop');
      assert.deepEqual(errors, []);
      await context.close();
    }
    // Tapping only, on a small phone and with Large targets on a short laptop: no scrolling inside the game.
    for (const [viewport, flags] of [
      [{ width: 360, height: 640 }, {}],
      [{ width: 1280, height: 720 }, { big: true }]
    ]) {
      const { context, page, errors } = await open('#/try/ask-break', {
        seed: state({ band: '5-8', ...flags }),
        viewport
      });
      await page.waitForSelector('.brk.is-busy');
      const steps = [
        '.brk-word[data-arg="break"]',
        '[data-act="corner"]',
        '[data-act="rest"]',
        '[data-act="breathe"]',
        '[data-act="breathe"]',
        '[data-act="breathe"]',
        '[data-act="back"]',
        '[data-act="finish"]'
      ];
      for (const [i, sel] of steps.entries()) {
        const [over, bar] = await fits(page);
        assert(over <= 2, `${viewport.width}: step ${i} fits its frame (scrolls ${over}px)`);
        assert(bar, `${viewport.width}: step ${i} toolbar on screen`);
        await page.locator(sel).first().click();
        await page.waitForTimeout(150);
      }
      await page.waitForSelector('.brk.is-done');
      assert.deepEqual(errors, []);
      await context.close();
    }
  }

  // I didn't understand: Teddy cooks and asks for things. When he mumbles, when there are two of what he
  // asks for, or when he uses a new word, the child asks (“Say it again”, “Which one?”, “What is that?”);
  // when he is clear, the child just passes it. Guesses and the wrong question get natural answers, never
  // a cross. Things are passed by dragging them to Teddy or tapping them; each goes into the bowl, and the
  // special tool finishes the food. Grown-ups see how often the child asked first and how often they guessed.
  {
    const { pathToFileURL } = require('url');
    const src = f => pathToFileURL(path.join(root, 'src', f)).href;
    const { default: clr, RECIPES, TOOLS } = await import(src('templates/clarify.js'));
    const { goalById } = await import(src('data/goals.js'));
    const { KIDS, courseFor } = await import(src('art/children.js'));
    const goal = goalById('ask-clarify');
    assert.equal(goal.template, 'clarify');
    const kinds = new Set();
    for (const target of Object.keys(RECIPES))
      for (const band of ['3-5', '5-8'])
        for (let seed = 0; seed < 12; seed++) {
          const t = clr.make({
            goal: { ...goal, targets: [target] },
            state: { child: { band, calm: false, taught: [] }, trials: [] },
            entry: null,
            round: 0,
            seed,
            activity: { bag: [] }
          });
          assert.equal(t.steps.length, 3);
          assert.deepEqual(
            t.steps.map(s => s.kind).filter(k => k === 'clear').length,
            1,
            'one clear request each turn'
          );
          assert.equal(t.steps[2].kind, 'word', 'the special tool has a new word');
          assert(TOOLS[t.steps[2].id][1], 'and Teddy can explain it');
          for (const s of t.steps) {
            kinds.add(s.kind);
            if (s.kind === 'which')
              assert(['egg', 'tomato', 'cucumber', 'carrot', 'lettuce'].includes(s.id), s.id);
            assert(
              s.tray.some(a => a.split(':')[0] === s.id),
              'the thing is on the counter'
            );
            assert(s.tray.length <= (band === '3-5' ? 3 : 4), 'fewer things for the youngest');
          }
        }
    assert.deepEqual([...kinds].sort(), ['clear', 'quiet', 'which', 'word']);
    const noah = KIDS.find(k => k.id === 'noah');
    for (const band of ['3-5', '5-8'])
      assert(courseFor(noah, { band }).goals.includes('ask-clarify'), `in Noah’s ${band} course`);

    const say = page => page.locator('.say-text').innerText();
    // What Teddy wants right now, from his speech bubble (once the request is clear).
    const wanted = async page => {
      const b = await page.locator('.clr-bubble').innerText();
      const m = b.match(/The (big|small) (.+), please/) || b.match(/Pass me the (.+), please/);
      return m.length === 3 ? `${m[2].replace(/ /g, '-')}:${m[1]}` : m[1].replace(/ /g, '-');
    };
    const seen = new Set();
    // Play until both kinds of unclear request (mumbled, two sizes) have come up.
    for (let sd = 1, run = 0; sd < 12 && !(seen.has('quiet') && seen.has('which')); sd++, run++) {
      const target = Object.keys(RECIPES)[sd % 3];
      const seed = state({ band: '5-8', activities: 1 }, []);
      seed.goals = [{ id: 'ask-clarify', on: true, targets: [target], learned: [] }];
      seed.child.seed = sd;
      const { context, page, errors } = await open('#/play', {
        seed,
        viewport: { width: 1280, height: 800 }
      });
      if (await page.locator('[data-act="reward"]').count()) await page.click('[data-act="reward"] >> nth=0');
      await page.waitForSelector('.clr');
      await axeCheck(page, 'clarify ' + target);
      for (let step = 0; step < 3; step++) {
        const mumbled = await page.locator('.clr-mumble').count(),
          two = await page.locator('.clr-item.is-small').count(),
          tool = (await page.locator('.clr-item').first().innerText()).match(/handle|pinch|roller|holes/);
        const before = await page.locator('.clr-art').getAttribute('aria-label');
        if (mumbled) {
          seen.add('quiet');
          assert.match(await say(page), /mm-mm/);
          await page.click('[data-act="ask"][data-arg="what"]');
          assert.match(await caption(page), /could not hear me\. Ask me to say it again/);
          // A guess (something that is not in the recipe at all) is not what Teddy said.
          const args = await page.locator('.clr-item').evaluateAll(els => els.map(e => e.dataset.arg));
          const guess = args.find(a => !RECIPES[target].food.includes(a));
          await page.click(`[data-act="give"][data-arg="${guess}"]`);
          assert.match(await caption(page), /not what I said/);
          assert.equal(await page.locator('.clr-mumble').count(), 1, 'still mumbled');
          await page.click('[data-act="ask"][data-arg="again"]');
          assert.match(await caption(page), /Sorry, I mumbled!/);
          assert.equal(await page.locator('.clr-mumble').count(), 0, 'now clear');
        } else if (two) {
          seen.add('which');
          await page.click('[data-act="ask"][data-arg="what"]');
          assert.match(await caption(page), /You know a /);
          await page.click('[data-act="ask"][data-arg="which"]');
          assert.match(await caption(page), /Good question! The (big|small) /);
          assert.match(await page.locator('.clr-bubble').innerText(), /^The (big|small) /);
          // The other size is “too big/small for my bowl”.
          const want = await wanted(page);
          const [id, size] = want.split(':');
          await page.click(`[data-act="give"][data-arg="${id}:${size === 'big' ? 'small' : 'big'}"]`);
          assert.match(await caption(page), /too (big|small) for my bowl\. I need the/);
        } else if (tool) {
          seen.add('word');
          // A guess at the tool is not the right one: Teddy suggests asking, the bowl does not change.
          const right = await wanted(page);
          const wrong = await page
            .locator(`.clr-item:not([data-arg="${right}"])`)
            .first()
            .getAttribute('data-arg');
          await page.click(`[data-act="give"][data-arg="${wrong}"]`);
          assert.match(await caption(page), /you can ask me what it is/);
          await page.click('[data-act="ask"][data-arg="what"]');
          assert.match(await caption(page), new RegExp(TOOLS[right][1].slice(0, 12)));
          assert.match(await page.locator(`[data-arg="${right}"]`).innerText(), new RegExp(TOOLS[right][0]));
        } else {
          seen.add('clear');
          await page.click('[data-act="ask"][data-arg="which"]');
          assert.match(await caption(page), /There is only one/);
        }
        assert.equal(
          await page.locator('.clr-art').getAttribute('aria-label'),
          before,
          'nothing went in yet'
        );
        const want = await wanted(page);
        if (step % 2 === 0) await dragTo(page, `[data-act="give"][data-arg="${want}"]`, '.clr-scene');
        else await page.click(`[data-act="give"][data-arg="${want}"]`);
        if (step < 2)
          await page.waitForFunction(
            b => document.querySelector('.clr-art')?.getAttribute('aria-label') !== b,
            before
          );
      }
      // The food is made: the tool is in (or on) the bowl, and the finish names what was made.
      await page.waitForSelector('.clr.is-done');
      assert.match(await say(page), /Ta-da!/);
      const s = await saved(page);
      const tr = s.trials.find(x => x.g === 'ask-clarify');
      assert(tr.ok);
      assert.equal(tr.x, target);
      assert.equal(tr.ca, 2, 'asked about both unclear requests');
      assert.equal(typeof tr.cg, 'number');
      if (run === 0) {
        await page.goto('https://spot-match.test/#/grown/progress');
        await page.waitForSelector('.asked-guessed');
        assert.match(
          await page.locator('.asked-guessed').innerText(),
          /asked first 2 times · guessed (once|\d+ times)/
        );
        await axeCheck(page, 'progress asked or guessed');
      }
      assert.deepEqual(errors, []);
      await context.close();
    }
    assert.deepEqual([...seen].sort(), ['clear', 'quiet', 'which', 'word']);
    // Fits a small phone and a short laptop with Large targets (tapping only).
    for (const [viewport, flags] of [
      [{ width: 360, height: 640 }, {}],
      [{ width: 1280, height: 720 }, { big: true }]
    ]) {
      const { context, page, errors } = await open('#/try/ask-clarify', {
        seed: state({ band: '5-8', help: 'errorless', ...flags }),
        viewport
      });
      await page.waitForSelector('.clr');
      for (let i = 0; i < 8 && !(await page.locator('.clr.is-done').count()); i++) {
        const over = await page.evaluate(() => {
          const s = document.querySelector('.stage');
          return s.scrollHeight - s.clientHeight;
        });
        assert(over <= 2, `${viewport.width}: step ${i} fits its frame (scrolls ${over}px)`);
        await page.locator('.stage .help-glow').first().click();
        await page.waitForTimeout(150);
      }
      await page.waitForSelector('.clr.is-done');
      assert.deepEqual(errors, []);
      await context.close();
    }
  }

  // Taught letters bind a grown-up's own reading words too, and a planned game that cannot be played
  // is explained to the grown-up instead of quietly swapped for another game.
  {
    const { pathToFileURL } = require('url');
    const src = f => pathToFileURL(path.join(root, 'src', f)).href;
    const { goalById, targetsFor, waitingTargets } = await import(src('data/goals.js'));
    const wd = goalById('word-detective');
    const entry = { id: 'word-detective', on: true, targets: ['map', 'sat'], learned: [] };
    assert.deepEqual(targetsFor(wd, entry, { taught: ['s', 'a', 't'] }), ['sat']);
    assert.deepEqual(waitingTargets(wd, entry, { taught: ['s', 'a', 't'] }), ['map']);
    assert.deepEqual(targetsFor(wd, entry, { taught: ['s', 'a', 't', 'm', 'p'] }), ['map', 'sat']);
    const seedWith = (taught, targets) => {
      const s = state({ band: '5-8', taught }, ['word-detective']);
      s.goals[0].targets = targets;
      return s;
    };
    {
      // m, a and t taught, and one saved word needs p: only "mat" is used, every tile a taught letter.
      const { context, page, errors } = await open('#/game/word-detective', {
        seed: seedWith(['m', 'a', 't'], ['map', 'mat'])
      });
      await page.waitForSelector('.wd-tile');
      const tiles = await page.locator('.wd-tile').allInnerTexts();
      assert(
        tiles.every(l => ['m', 'a', 't'].includes(l.trim().toLowerCase())),
        `taught tiles only: ${tiles}`
      );
      assert.deepEqual(errors, []);
      await context.close();
    }
    {
      // Only s and t taught: no word fits. Play explains it and offers three ways on; nothing starts.
      const { context, page, errors } = await open('#/play', { seed: seedWith(['s', 't'], ['map']) });
      await page.waitForSelector('.plan-blocked');
      const text = await page.locator('.plan-blocked').innerText();
      assert.match(text, /Word Detective needs more taught letters/);
      assert.match(text, /only s, t/);
      assert.equal(await page.locator('.stage').count(), 0, 'no other game was started');
      assert.equal(await page.locator('[data-act="blockedGoals"]').count(), 1);
      const instead = page.locator('[data-act="blockedInstead"]');
      if (await instead.count()) assert.match(await instead.innerText(), /instead/);
      await page.click('[data-act="blockedLetters"]');
      await page.waitForSelector('.wait-note');
      assert.match(await page.locator('.wait-note').first().innerText(), /Word Detective: map/);
      await page.goto(page.url().replace(/#.*$/, '#/grown/today'));
      await page.waitForSelector('.plan-note');
      assert.match(await page.locator('.plan-note').innerText(), /Word Detective needs more taught letters/);
      assert.deepEqual(errors, []);
      await context.close();
    }
  }

  // Every way a game opens asks the same question (can it be played with this child's settings?), so a
  // grown-up always knows which game starts: Repeat, one game, a friend's game, a grown-up's try.
  {
    const seedWD = (taught, targets, extra = {}) => {
      const s = state({ band: '5-8', taught }, ['word-detective']);
      s.goals[0].targets = targets;
      return { ...s, ...extra };
    };
    const tilesOf = page =>
      page
        .locator('.wd-tile')
        .allInnerTexts()
        .then(t => t.map(x => x.trim().toLowerCase()));
    {
      // Repeat this activity from Progress, after the taught letters changed: the grown-up check, not Shopping.
      const seed = seedWD(['s', 't'], ['map'], {
        sessions: [{ t: Date.now() - 60000, n: 1, of: 1, r: null, a: [{ g: 'word-detective', d: 3, of: 3 }] }]
      });
      const { context, page, errors } = await open('#/grown/progress', { seed });
      await page.getByText('Repeat this activity').first().click();
      await page.waitForSelector('.plan-blocked');
      const text = await page.locator('.plan-blocked').innerText();
      assert.match(text, /A grown-up check before playing/);
      assert.match(text, /Word Detective needs more taught letters/);
      assert.match(text, /map needs m, a and p/);
      assert.equal(await page.locator('.stage').count(), 0, 'Repeat started no other game');
      assert.deepEqual(errors, []);
      await context.close();
    }
    for (const hash of ['#/game/word-detective', '#/with/zara/word-detective']) {
      // One game from All games or a saved link, and a friend's game: the same check.
      const { context, page, errors } = await open(hash, { seed: seedWD(['s', 't'], null) });
      await page.waitForSelector('.plan-blocked');
      assert.match(await page.locator('.plan-blocked').innerText(), /no words yet that use only s, t/);
      assert.equal(await page.locator('.stage').count(), 0, `${hash}: no other game started`);
      assert.deepEqual(errors, []);
      await context.close();
    }
    {
      // A grown-up's Try uses the child's settings: with s and t taught it explains instead of showing
      // untaught letters, and offers a demonstration, which says it is one.
      const { context, page, errors } = await open('#/grown/library', { seed: seedWD(['s', 't'], null) });
      await page.locator('a[href="#/try/word-detective"]').click();
      await page.waitForSelector('.plan-blocked');
      const text = await page.locator('.plan-blocked').innerText();
      assert.match(text, /Before you try this/);
      assert.match(text, /Maja’s settings/);
      assert.equal(await page.locator('.stage').count(), 0);
      await page.click('[data-act="blockedDemo"]');
      await page.waitForSelector('.wd-tile');
      assert.match(await page.locator('.trying.is-demo').innerText(), /Demonstration/);
      assert.match(
        await page.locator('.trying.is-demo').evaluate(e => e.textContent),
        /example content, not this child’s settings/
      );
      assert.deepEqual(errors, []);
      await context.close();
    }
    {
      // With m, a and p taught, Try shows Word Detective with those letters only, labelled as the child's settings.
      const { context, page, errors } = await open('#/try/word-detective', {
        seed: seedWD(['m', 'a', 'p'], ['map'])
      });
      await page.waitForSelector('.wd-tile');
      const tiles = await tilesOf(page);
      assert(
        tiles.every(l => ['m', 'a', 'p'].includes(l)),
        `taught letters only: ${tiles}`
      );
      assert.match(await page.locator('.trying').evaluate(e => e.textContent), /Maja’s settings/);
      assert.equal(await page.locator('.trying.is-demo').count(), 0);
      assert.deepEqual(errors, []);
      await context.close();
    }
    {
      // n, e and t taught, the grown-up's own list is "map": the message names the list as the reason
      // and what can already be practised (net). Practising those words uses taught letters only and
      // is saved as Word Detective practice; the own list stays saved.
      const { context, page, errors } = await open('#/play', { seed: seedWD(['n', 'e', 't'], ['map']) });
      await page.waitForSelector('.plan-blocked');
      const text = await page.locator('.plan-blocked').innerText();
      assert.match(text, /Your word list for Word Detective needs more taught letters/);
      assert.match(text, /map needs m, a and p/);
      assert.match(text, /Maja can already practise\s+net/);
      assert.doesNotMatch(text, /no words yet that use only/);
      for (const act of ['blockedLibrary', 'blockedOwn', 'blockedLetters', 'blockedGoals'])
        assert.equal(await page.locator(`[data-act="${act}"]`).count(), 1, act);
      await page.click('[data-act="blockedLibrary"]');
      await page.waitForSelector('.wd-tile');
      const tiles = await tilesOf(page);
      assert(
        tiles.every(l => ['n', 'e', 't'].includes(l)),
        `taught letters only: ${tiles}`
      );
      assert.equal((await saved(page)).goals[0].targets.join(), 'map', 'the own list stays saved');
      await page.goto(page.url().replace(/#.*$/, '#/play'));
      await page.waitForSelector('.plan-blocked');
      await page.click('[data-act="blockedOwn"]');
      await page.waitForSelector('#goal-word-detective.goal-focus');
      assert.equal(
        await page.evaluate(() => document.activeElement.closest('article')?.id),
        'goal-word-detective',
        'Edit my word list moves to the Word Detective card'
      );
      assert.deepEqual(errors, []);
      await context.close();
    }
  }
  // At the end of a session a grown-up can say how the child took part (optional). With "Partner
  // points" it is open; the answer joins this session's record only and shows in Progress.
  {
    const { context, page, errors } = await open('#/game/market-stall', {
      seed: state({ access: 'adult', band: '5-8' }, ['market-stall'])
    });
    await playThrough(page);
    await page.waitForSelector('.took-part[open]');
    assert.equal(await page.locator('[data-act="tookPart"]').count(), 4);
    assert.equal((await saved(page)).sessions.at(-1).part, undefined, 'nothing is saved until chosen');
    await page.click('[data-act="tookPart"][data-arg="access"]');
    assert.equal((await saved(page)).sessions.at(-1).part, 'access');
    assert.equal(
      await page.locator('[data-act="tookPart"][data-arg="access"]').getAttribute('aria-pressed'),
      'true'
    );
    const turns = (await saved(page)).trials.length;
    await page.click('[data-act="tookPart"][data-arg="access"]');
    assert.equal((await saved(page)).sessions.at(-1).part, undefined, 'pressed again: taken back');
    await page.click('[data-act="tookPart"][data-arg="guided"]');
    assert.equal((await saved(page)).trials.length, turns, 'the answer does not change the turns');
    await page.goto(page.url().replace(/#.*$/, '#/grown/progress'));
    await page.waitForSelector('.took-part-note');
    assert.match(
      await page.locator('.took-part-note').first().innerText(),
      /You noted: needed some guidance/
    );
    assert.deepEqual(errors, []);
    await context.close();
  }
  {
    // With touch it is there but folded away; a grown-up's try never asks.
    const { context, page } = await open('#/game/market-stall', {
      seed: state({ band: '5-8' }, ['market-stall'])
    });
    await playThrough(page);
    await page.waitForSelector('.took-part');
    assert.equal(await page.locator('.took-part[open]').count(), 0);
    await context.close();
    const t = await open('#/try/market-stall', { seed: state({ band: '5-8' }, ['market-stall']) });
    await playThrough(t.page);
    assert.equal(await t.page.locator('.took-part').count(), 0);
    await t.context.close();
  }

  // Clear everything erases all this app keeps in the browser: the new app, the classic library's
  // progress, notes, settings and review notes, the recovery copy and older keys. Only this app's keys.
  {
    const classic = {
      'spotmatch-v1': '{"spot":{"done":true}}',
      'spotmatch-course-notes-v1': '{"x":{"note":"Says more at snack time"}}',
      'spotmatch-preferences-v1': '{"language":"en"}',
      'spotmatch-editor-review-v1': '{"a":{"ok":true}}',
      'spotmatch-recovery-v1': '{"spotmatch-v1":"broken"}',
      'spotmatch-old-unlisted': 'kept by an older version',
      'other-site-key': 'not ours'
    };
    for (const where of ['#/grown/child', 'privacy.html']) {
      const { context, page, errors } = await open('#/grown/child', { seed: state({ name: 'Maja' }) });
      await page.waitForSelector('[data-act="askReset"]');
      await page.evaluate(entries => {
        for (const [k, v] of Object.entries(entries)) localStorage.setItem(k, v);
      }, classic);
      if (where === '#/grown/child') {
        await page.click('[data-act="askReset"]');
        assert.match(
          await page.locator('.notice.warn').innerText(),
          /classic library’s notes, progress and settings/
        );
        await page.click('[data-act="reset"]');
        await page.waitForSelector('.notice.ok');
        assert.match(await page.locator('.notice.ok').innerText(), /this app and the classic library/);
      } else {
        await page.click('a.privacy-link');
        await page.waitForSelector('#clear-ask');
        await page.click('#clear-ask');
        await page.click('#clear-yes');
        assert.match(await page.locator('#clear-status').innerText(), /Everything was cleared/);
      }
      const left = await page.evaluate(() => Object.keys(localStorage));
      assert.deepEqual(left, ['other-site-key'], `${where}: only another site's key is left (${left})`);
      // Nothing comes back by itself after a reload.
      await page.goto(new URL(page.url()).origin + '/#/');
      await page.waitForSelector('.entrance, .setup');
      assert.deepEqual(
        (await page.evaluate(() => Object.keys(localStorage))).filter(k => k.startsWith('spotmatch-')),
        [],
        `${where}: nothing is written again on opening`
      );
      assert.deepEqual(errors, []);
      await context.close();
    }
  }
  // The privacy notice: reachable from setup and the grown-ups area, readable offline-style as one page,
  // with the school note and no request to another website.
  {
    const { context, page, errors } = await open('#/setup', { seed: null });
    const hosts = new Set();
    page.on('request', r => hosts.add(new URL(r.url()).host));
    await page.waitForSelector('.setup');
    assert.match(await page.locator('.setup').innerText(), /use a nickname/);
    await page.click('.setup a[href="privacy.html?lang=en"]');
    await page.waitForSelector('h1');
    const text = await page.locator('main').innerText();
    for (const part of [
      /only in this browser on this device/,
      /no accounts/i,
      /only voices that run on this device/,
      /Cloudflare/,
      /How to delete it/,
      /Grown-ups → Child → Your data → Clear everything/,
      /Use a nickname/,
      /Skip photos and voice recordings/,
      /Avoid shared browser profiles/,
      /Clear the data afterwards/,
      /Downloaded copies/,
      /Your data stays with you/
    ])
      assert.match(text, part);
    assert.deepEqual([...hosts], ['spot-match.test'], 'the page asks no other website for anything');
    assert.doesNotMatch(text, /@|to be added/, 'no e-mail address and no placeholder');
    await page.click('#clear-ask');
    assert.equal(await page.locator('#clear-ask').getAttribute('aria-expanded'), 'true');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'clear-yes');
    await axeCheck(page, 'privacy notice');
    await page.click('#clear-no');
    assert(await page.locator('#clear-confirm').isHidden());
    assert.deepEqual(errors, []);
    await context.close();
  }
  // The privacy notice in every other language: the app links to it in its language, every text of the
  // page is replaced, the page says the translation awaits review and links to the English, and the
  // Clear messages are translated too.
  {
    const { context, page, errors } = await open('#/setup', { seed: null });
    const origin = new URL(page.url()).origin;
    await page.goto(origin + '/privacy.html?lang=en');
    const english = await page.evaluate(() =>
      Object.fromEntries([...document.querySelectorAll('[data-t]')].map(el => [el.dataset.t, el.innerHTML]))
    );
    assert(Object.keys(english).length > 40, 'the page marks its texts');
    for (const code of ['sl', 'de', 'fr', 'es', 'ro', 'sk', 'hr']) {
      await page.goto(origin + '/privacy.html?lang=' + code);
      await page.waitForSelector('#review-note:not([hidden])');
      assert.equal(await page.evaluate(() => document.documentElement.lang), code);
      const now = await page.evaluate(() =>
        Object.fromEntries([...document.querySelectorAll('[data-t]')].map(el => [el.dataset.t, el.innerHTML]))
      );
      const same = Object.keys(english).filter(k => k !== 'review' && now[k] === english[k]);
      assert.deepEqual(same, [], `${code}: every text of the privacy notice is translated`);
      assert.notEqual(await page.title(), 'Privacy notice · Spot & Match');
      assert.equal(await page.locator('#review-note a').getAttribute('href'), 'privacy.html?lang=en');
      assert.equal(
        await page.locator('a[href="#delete"]').count(),
        1,
        `${code}: the link to How to delete it stays`
      );
      if (code === 'sl') {
        await axeCheck(page, 'privacy notice in Slovene');
        await page.click('#clear-ask');
        await page.click('#clear-yes');
        assert.match(await page.locator('#clear-status').innerText(), /izbrisano/);
      }
    }
    assert.deepEqual(errors, []);
    await context.close();
  }
  // The classic library's "Say it" uses only on-device voices too: with only online voices it shows no
  // button and says nothing; with an on-device voice it uses that voice.
  for (const local of [false, true]) {
    const ctx = await browser.newContext({ viewport: { width: 1100, height: 820 } });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.route('https://spot-match.test/**', r => {
      const n = new URL(r.request().url()).pathname.slice(1) || 'index.html';
      return r.fulfill({
        contentType: types[path.extname(n)] || 'text/html',
        body: fs.readFileSync(path.join(root, 'dist', n))
      });
    });
    await page.addInitScript(withLocal => {
      const voices = [
        { name: 'Google UK English Female', lang: 'en-GB', localService: false },
        ...(withLocal ? [{ name: 'Daniel', lang: 'en-GB', localService: true }] : [])
      ];
      window.spoken = [];
      Object.defineProperty(window, 'speechSynthesis', {
        value: {
          getVoices: () => voices,
          speak: u => window.spoken.push({ text: u.text, voice: u.voice?.name }),
          cancel() {},
          addEventListener() {},
          removeEventListener() {}
        }
      });
      window.SpeechSynthesisUtterance = function (text) {
        this.text = text;
      };
    }, local);
    await page.goto('https://spot-match.test/classic.html');
    await page.waitForSelector('#app *');
    const out = await page.evaluate(() => ({
      available: Speech.available(),
      said: Speech.say('cat'),
      button: Speech.button('cat') !== '',
      spoken: window.spoken
    }));
    if (local) {
      assert.deepEqual(out, {
        available: true,
        said: true,
        button: true,
        spoken: [{ text: 'cat', voice: 'Daniel' }]
      });
    } else {
      assert.deepEqual(out, { available: false, said: false, button: false, spoken: [] }, 'no online voice');
    }
    assert.deepEqual(errors, []);
    await ctx.close();
  }

  // Setup: type the age and press Next straight away (no Tab first). The field saves when it loses
  // focus; the first press must still move on, and the age must be kept.
  for (const viewport of [
    { width: 390, height: 844 },
    { width: 1280, height: 800 }
  ]) {
    const { context, page, errors } = await open('#/', { seed: null, viewport });
    await page.click('[data-act="grown"]');
    await page.waitForSelector('.setup');
    await page.fill('#s-age', '7');
    await page.click('[data-act="next"]');
    await page.waitForSelector('[data-act="access"]', { timeout: 2000 });
    assert.equal(await page.locator('#s-age').count(), 0, `${viewport.width}: one press of Next moved on`);
    assert.equal(
      await page.evaluate(k => JSON.parse(AppStorage.getItem(k)).child.age, KEY),
      '7',
      'the age was saved'
    );
    assert.deepEqual(errors, []);
    await context.close();
  }

  // 6. Grown-ups: setup, goals, learned is the grown-up's decision, progress, library, lock.
  {
    const { context, page, errors } = await open('#/', { seed: null });
    await page.click('[data-act="grown"]');
    await page.waitForSelector('.setup');
    await page.fill('#s-name', 'Ana');
    await page.press('#s-name', 'Tab');
    await page.click('[data-act="next"]');
    await page.click('[data-act="access"][data-arg="dwell"]');
    await page.click('[data-act="next"]');
    // Planning starts from what to practise today: one area shows a short list; the full library is one tap away.
    assert.match(await page.locator('.setup').innerText(), /What would you like to practise today\?/);
    assert.match(await page.locator('.setup').innerText(), /nothing yet/);
    await page.click('[data-act="setupArea"][data-arg="talk"]');
    const short = await page.locator('.area-pick .pick-goal').count();
    assert(short >= 1 && short <= 4, 'a short list for the chosen area');
    await page.click('[data-act="setupAll"]');
    await page.click('[data-act="goalOn"][data-arg="spy-clues"]');
    await page.click('[data-act="next"]');
    await page.click('[data-act="finish"]');
    await page.waitForSelector('.hero-card');
    let s = await saved(page);
    assert.equal(s.child.name, 'Ana');
    assert.equal(s.child.access, 'dwell');
    assert(s.goals.find(g => g.id === 'spy-clues').on);
    await axeCheck(page, 'grown today');
    for (const tab of ['child', 'goals', 'progress', 'library', 'help']) {
      await page.click(`.tab[href="#/grown/${tab}"]`);
      await page.waitForSelector(`.tab.on[href="#/grown/${tab}"]`);
      await axeCheck(page, 'grown ' + tab);
    }
    await page.click('.tab[href="#/grown/goals"]');
    await page.click('[data-act="openTarget"][data-arg="know-things::cup"]');
    await page.click('[data-act="learned"][data-arg="know-things::cup"]');
    s = await saved(page);
    assert.deepEqual(s.goals.find(g => g.id === 'know-things').learned, ['cup']);
    await page.click('[data-act="removeTarget"][data-arg="know-things::cup"]');
    s = await saved(page);
    assert(!s.goals.find(g => g.id === 'know-things').targets.includes('cup'));
    await page.click('.tab[href="#/grown/library"]');
    await page.waitForSelector('.classic-card');
    assert.equal(await page.locator('a[href="classic.html"]').count(), 1);
    // The lock: a sum before the grown-ups area.
    await page.click('.tab[href="#/grown/child"]');
    await page.check('#f-lock');
    await page.goto('https://spot-match.test/#/');
    await page.reload();
    await page.click('[data-act="grown"]');
    await page.waitForSelector('.gate');
    const sum = await page.locator('#gate-q').innerText();
    const [, a, b] = sum.match(/(\d+) \+ (\d+)/);
    await page.click(`.gate-answer[data-n="${Number(a) + Number(b)}"]`);
    await page.waitForSelector('.hero-card');
    assert.deepEqual(errors, []);
    await context.close();
  }

  // 7. Older links belong to the classic library.
  {
    const { context, page } = await open('#course-everyday-words-v2', { seed: state() });
    await page.waitForURL(/classic\.html#course-everyday-words-v2/);
    await context.close();
  }

  // 8. Blocked storage: play still works, and the grown-ups area says honestly that it is not saving.
  {
    const { context, page, errors } = await open('#/play', { blocked: true });
    await page.waitForSelector('.play');
    await playThrough(page);
    await page.goto('https://spot-match.test/#/grown/today');
    await page.waitForSelector('.notice.warn');
    assert.match(await page.locator('.notice.warn').innerText(), /not saving/);
    assert.deepEqual(errors, []);
    await context.close();
  }

  // 9. Corrupt saved data: the app starts fresh and the damaged copy is kept aside.
  {
    const { context, page, errors } = await open('#/', { raw: '{not json' });
    await page.waitForSelector('.ring');
    assert(await page.evaluate(() => AppStorage.status().damaged.length >= 1));
    await page.click('[data-act="play"]');
    await page.waitForSelector('.play');
    assert.deepEqual(errors, []);
    await context.close();
  }

  // 10. Phone width: no sideways scrolling on the entrance, play and grown-ups pages.
  {
    const { context, page, errors } = await open('#/', {
      seed: state(),
      viewport: { width: 375, height: 740 }
    });
    for (const hash of [
      '#/',
      '#/play',
      '#/try/spy-clues',
      '#/try/ask-want',
      '#/grown/goals',
      '#/grown/progress'
    ]) {
      await page.goto('https://spot-match.test/' + hash);
      await page.waitForTimeout(250);
      const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      assert(over <= 1, `${hash} scrolls sideways by ${over}px`);
    }
    // Every activity fits a phone: nothing inside the game spills sideways, and the game and its
    // Help button fit on the screen without scrolling (checked at 375 × 740 and 390 × 844).
    const goalIds = [
      ...fs
        .readFileSync(path.join(root, 'src/data/goals.js'), 'utf8')
        .matchAll(/id: '([a-z0-9-]+)',\s+area:/g)
    ].map(m => m[1]);
    assert(goalIds.length >= 21, 'all goals found');
    for (const size of [
      { width: 375, height: 740 },
      { width: 390, height: 844 },
      { width: 1280, height: 800 },
      { width: 1024, height: 768 },
      { width: 768, height: 1024 }
    ]) {
      await page.setViewportSize(size);
      for (const id of goalIds) {
        await page.goto('https://spot-match.test/#/try/' + id);
        await page.waitForSelector('.play.task');
        await page.waitForTimeout(150);
        const fit = await page.evaluate(() => {
          const stage = document.querySelector('.stage').getBoundingClientRect();
          const spill = [...document.querySelectorAll('.stage *')]
            .filter(e => {
              const r = e.getBoundingClientRect();
              return r.width && (r.right > stage.right + 2 || r.left < stage.left - 2);
            })
            .map(e => e.className?.baseVal ?? e.className)
            .slice(0, 3);
          const help = document.querySelector('[data-act="help"]').getBoundingClientRect();
          return {
            spill,
            sideways: document.documentElement.scrollWidth - innerWidth,
            helpBottom: help.bottom
          };
        });
        const where = `${id} at ${size.width}x${size.height}`;
        if (process.env.FIT_REPORT) {
          if (fit.spill.length || fit.sideways > 1 || fit.helpBottom > size.height)
            console.log('FIT', where, JSON.stringify(fit));
          continue;
        }
        assert.deepEqual(fit.spill, [], `${where}: spills out of the game`);
        assert(fit.sideways <= 1, `${where}: scrolls sideways`);
        assert.equal(await page.locator('.stage .pic.missing').count(), 0, `${where}: a picture is missing`);
        assert(
          fit.helpBottom <= size.height,
          `${where}: Help is below the screen (${Math.round(fit.helpBottom)})`
        );
      }
    }
    assert.deepEqual(errors, []);
    await context.close();
  }

  // Barrier Builders: turn cards at each handoff, a talking board that is never wrong, compare and
  // swap, and building by tapping or dragging; a building that does not match shows the model to talk about.
  {
    const { pathToFileURL } = require('url');
    const src = f => pathToFileURL(path.join(root, 'src', f)).href;
    const { default: barrier, same, describe } = await import(src('templates/barrier.js'));
    const { goalById } = await import(src('data/goals.js'));
    const goal = goalById('barrier-build');
    for (const band of ['3-5', '5-8', '8-12'])
      for (let seed = 0; seed < 60; seed++)
        for (const round of [0, 2]) {
          const t = barrier.make({
            goal,
            state: { child: { band, calm: false, taught: [] }, trials: [] },
            entry: null,
            round,
            seed,
            activity: { bag: [] }
          });
          const n = t.colours.length;
          assert.equal(n, band === '3-5' ? 2 : band === '8-12' && round ? 4 : 3, `${band}: blocks`);
          assert(!same(t.first, t.second), `${band} ${seed}: the two models differ`);
          assert.equal(t.first.flat().length, n);
          assert.equal(t.second.flat().length, n);
          assert(t.second.length <= 3 && t.second.every(c => c.length <= 4), 'fits the three places');
        }
    // The second turn is “Which one did you mean?”: Teddy has both sizes of each colour that needs a
    // detail, and everything else the child has; the child's tower uses one of each pair.
    for (const band of ['3-5', '5-8', '8-12'])
      for (const calm of [false, true])
        for (let seed = 0; seed < 40; seed++) {
          const t = barrier.make({
            goal,
            state: { child: { band, calm, taught: [] }, trials: [] },
            entry: null,
            round: 1,
            seed,
            activity: { bag: [] }
          });
          const tag = `which ${band} ${calm} ${seed}`;
          assert(t.which, `${tag}: the second turn`);
          assert.equal(
            t.model.length,
            calm || band === '3-5' ? 2 : band === '8-12' ? 4 : 3,
            `${tag}: blocks`
          );
          assert.deepEqual(
            t.unclear,
            band === '8-12' && !calm ? ['red', 'blue'] : ['red'],
            `${tag}: unclear`
          );
          for (const b of t.model) {
            assert(
              t.have.some(h => h.c === b.c && h.long === b.long),
              `${tag}: Teddy has the child's block`
            );
            assert.equal(
              t.have.filter(h => h.c === b.c).length,
              t.unclear.includes(b.c) ? 2 : 1,
              `${tag}: ${b.c}`
            );
            assert(t.words.includes(b.c), `${tag}: the board has ${b.c}`);
          }
          assert(t.words.includes('long') && t.words.includes('short'), `${tag}: the detail words`);
        }
    assert.equal(
      barrier.make({
        goal,
        state: { child: { band: '5-8' }, trials: [] },
        entry: { targets: ['tower'] },
        round: 1,
        seed: 3,
        activity: { bag: [] }
      }).which,
      undefined,
      'no which-one turn when the grown-up chose only towers'
    );
    assert.equal(describe([['blue', 'red'], [], ['yellow']]), 'red on top of blue, next to yellow');
    assert(same([[], ['red']], [['red'], []]), 'the same building anywhere on the table');
    // Mia's course has it fourth, then Something's Missing, in every age group.
    const { KIDS, courseFor } = await import(src('art/children.js'));
    const mia = KIDS.find(k => k.id === 'mia');
    for (const band of ['3-5', '5-8', '8-12'])
      assert.deepEqual(
        courseFor(mia, { band }).goals.slice(3, 5),
        ['barrier-build', 'something-missing'],
        `Mia ${band}`
      );

    const { context, page, errors } = await open('#/try/barrier-build', {
      seed: state({ band: '3-5' }),
      viewport: { width: 1280, height: 800 }
    });
    await page.waitForSelector('.bb-card');
    const say = () => page.locator('.say-text').innerText();
    // 1. “Your turn to tell me”, with the child’s model beside a barrier, and the grown-up’s role.
    assert.equal(await page.locator('.bb-card-title').innerText(), 'Your turn to tell me');
    assert.match(await page.locator('.bb-card-who').innerText(), /My turn to build/);
    assert.equal(await page.locator('.bb-barrier .bb-block').count(), 2, 'the model is on the card');
    await page.click('[data-act="bbReady"]');
    // 2. Telling: the model and a talking board. Every word is said and shown; nothing is wrong.
    await page.waitForSelector('.bb-tell');
    await axeCheck(page, 'barrier tell');
    assert.equal(await page.locator('.bb-tell .bb-model .bb-block').count(), 2);
    assert.equal(await page.locator('.bb-word').count(), 6, 'two colours and four words');
    for (const b of await page.locator('.stage button').all())
      assert(await b.locator('svg, img').count(), 'every button has a picture: ' + (await b.innerText()));
    const colour = await page.locator('.bb-word.is-colour').first().getAttribute('data-arg');
    await page.click(`.bb-word[data-arg="${colour}"]`);
    await page.click('.bb-word[data-arg="on top"]');
    assert.equal(await page.locator('.bb-said').count(), 2);
    assert.match(await caption(page), /on top/);
    await page.click('[data-act="bbClear"]');
    assert.equal(await page.locator('.bb-said').count(), 0);
    // 3. Compare: “Not yet” goes back to telling what to change; “Same” swaps roles.
    await page.click('[data-act="bbReveal"]');
    await page.waitForSelector('.bb-compare');
    await page.click('[data-act="bbDiff"]');
    assert.match(await say(), /What is different\? Tell me what to change/);
    await page.click('[data-act="bbReveal"]');
    await page.click('[data-act="bbSame"]');
    assert.equal(await page.locator('.bb-card-title').innerText(), 'My turn to tell you');
    assert.equal(await page.locator('.stage .bb-block').count(), 0, 'the child does not see the next model');
    await page.click('[data-act="bbReady"]');
    // 4. The grown-up looks, builds with real blocks and hides the picture.
    const secret = await page.locator('.bb-look .bb-model-box').getAttribute('aria-label');
    await page.click('[data-act="bbHide"]');
    assert.equal(await page.locator('.bb-card-title').innerText(), 'Your turn to build');
    assert.equal(await page.locator('.bb-barrier').count(), 0, 'the build card does not show the model');
    await page.click('[data-act="bbReady"]');
    // 5. Building: drag one block onto the table, then compare before it is finished.
    await page.waitForSelector('.bb-build');
    await axeCheck(page, 'barrier build');
    assert.equal(await page.locator('.bb-piece').count(), 2);
    assert.equal(await page.locator('.bb-reveal').count(), 0, 'the model stays hidden while building');
    await dragTo(page, '.bb-piece', '.bb-col[data-arg="2"]');
    assert.equal(await page.locator('.bb-col[data-arg="2"] .bb-block').count(), 1, 'dragged onto the table');
    // The used block leaves its outline in the tray, so the other block does not move.
    assert.equal(await page.locator('.bb-piece:not([data-kept])').count(), 1);
    assert.equal(await page.locator('.bb-piece[data-kept="gap"]').count(), 1);
    await page.click('[data-act="bbCheck"]');
    assert.match(await say(), /Not the same yet\. Talk about what is different, then change it/);
    assert.equal(await page.locator('.bb-reveal .bb-model-box').getAttribute('aria-label'), secret);
    // Side by side at one scale: a block is the same size in the child's building and the grown-up's,
    // both stand on the same table line, and each colour carries its own mark as well as its colour.
    await page.waitForTimeout(500);
    const sides = await page.evaluate(() => {
      const box = el => el.getBoundingClientRect();
      const body = sel => box(document.querySelector(sel + ' .bb-block > rect:nth-of-type(3)'));
      const mine = body('.bb-table'),
        theirs = body('.bb-reveal');
      const plank = box(document.querySelector('.bb-reveal .bb-plank'));
      const table = box(document.querySelector('.bb-table'));
      const marks = [...document.querySelectorAll('.bb-build .bb-block')].map(b => [
        b.dataset.colour,
        b.querySelectorAll('.bb-mark').length
      ]);
      return { mine, theirs, plank, table, marks };
    });
    assert(Math.abs(sides.mine.width - sides.theirs.width) < 0.5, 'one block size in both buildings');
    assert(Math.abs(sides.mine.height - sides.theirs.height) < 0.5);
    assert(Math.abs(sides.plank.bottom - sides.table.bottom) < 1, 'one table line for both buildings');
    assert(Math.abs(sides.mine.bottom - sides.table.bottom + sides.plank.height) < 1.5, 'blocks rest on it');
    for (const [c, n] of sides.marks) assert(n >= 1, 'a second feature on the ' + c + ' block');
    assert.equal(await page.locator('.end, .done-banner').count(), 0, 'a difference does not end the turn');
    // Dragging the top block back to the blocks, and tapping a block then a place.
    await dragTo(page, '.bb-col[data-arg="2"]', '.bb-tray');
    assert.equal(await page.locator('.bb-col .bb-block').count(), 0, 'dragged back');
    await page.click('.bb-piece >> nth=0');
    assert.equal(await page.locator('.bb-piece[aria-pressed="true"]').count(), 1);
    // The shared "picked up" look: a dark ring with a yellow halo, lifted a little (every game).
    const held = await page
      .locator('.bb-piece[aria-pressed="true"]')
      .evaluate(b => [getComputedStyle(b).boxShadow, getComputedStyle(b).translate]);
    assert.match(held[0], /rgb\(35, 50, 58\) 0px 0px 0px 3px, rgb\(255, 201, 60\) 0px 0px 0px 8px/);
    // The suite runs with reduced motion: the halo stays, the lift is dropped.
    assert.equal(held[1], 'none');
    assert.match(
      await page.locator('.bb-col[data-arg="0"]').getAttribute('aria-label'),
      /Put the \w+ block here/
    );
    await page.click('.bb-col[data-arg="0"]');
    assert.equal(await page.locator('.bb-col[data-arg="0"] .bb-block').count(), 1, 'tap, then tap a place');
    // Tapping a place with no block chosen takes its top block off.
    await page.click('.bb-col[data-arg="0"]');
    assert.equal(await page.locator('.bb-col .bb-block').count(), 0, 'taken off again');
    // Help shows the next move until the buildings are the same, and the turn ends with a match.
    for (let i = 0; i < 20 && !(await page.locator('.say-text').innerText()).startsWith('Same!'); i++) {
      if (await page.locator('.stage .help-glow').count())
        await page.locator('.stage .help-glow').first().click({ force: true });
      else await page.click('[data-act="help"]');
      await page.waitForTimeout(60);
    }
    assert.match(await say(), /^Same! You told me, I built it\. I told you, you built it\./);
    assert.deepEqual(errors, []);
    await context.close();

    // The whole game on a small phone (8–12, up to four blocks): it finishes, and Help stays on screen.
    {
      const viewport = { width: 375, height: 740 };
      const { context, page, errors } = await open('#/try/barrier-build', {
        seed: state({ band: '8-12' }),
        viewport
      });
      await page.waitForSelector('.bb');
      const phases = new Set();
      for (let step = 0; step < 320 && !(await page.locator('.end').count()); step++) {
        const phase = await page.evaluate(() => {
          const el = document.querySelector('.stage .bb');
          const help = document.querySelector('[data-act="help"]')?.getBoundingClientRect();
          return el ? [el.className, help?.bottom, document.documentElement.scrollWidth - innerWidth] : null;
        });
        if (phase) {
          phases.add(phase[0].replace(/\s*checked/, ''));
          assert(phase[1] <= viewport.height, `${phase[0]}: Help is on screen (${phase[1]})`);
          assert(phase[2] <= 1, `${phase[0]}: no sideways scrolling`);
        }
        if (await page.locator('[data-act="startNext"]').count()) await page.click('[data-act="startNext"]');
        else if (await page.locator('.stage .help-glow').count())
          await page.locator('.stage .help-glow').first().click({ force: true });
        else if (await page.locator('[data-act="help"]:not([disabled])').count())
          await page.click('[data-act="help"]');
        else await page.waitForTimeout(200);
        await page.waitForTimeout(40);
      }
      assert(await page.locator('.end').count(), 'Barrier Builders finishes');
      for (const p of ['bb-card-wrap', 'bb-tell', 'bb-compare', 'bb-look', 'bb-build', 'bw'])
        assert(
          [...phases].some(x => x.includes(p)),
          'saw ' + p
        );
      assert.deepEqual(errors, []);
      await context.close();
    }
  }

  // Something's Missing: three good answers (ask for it, find another way, ask for help), each with
  // its own consequence; the tool is used by tapping or dragging; grown-ups see how it was solved.
  {
    const { pathToFileURL } = require('url');
    const src = f => pathToFileURL(path.join(root, 'src', f)).href;
    const { default: missing, SCENES } = await import(src('templates/missing.js'));
    const { goalById } = await import(src('data/goals.js'));
    const goal = goalById('something-missing');
    for (const band of ['3-5', '5-8', '8-12'])
      for (const calm of [false, true]) {
        const t = missing.make({
          goal,
          state: { child: { band, calm, taught: [] }, trials: [] },
          entry: null,
          round: 0,
          seed: 7,
          activity: { bag: [] }
        });
        assert(SCENES[t.scene], 'a known problem');
        assert.equal(t.parts.length, calm || band === '3-5' ? 2 : 3, `${band} ${calm}: parts`);
      }

    const seed = state({ band: '5-8', activities: 1 }, []);
    seed.goals = [{ id: 'something-missing', on: true, targets: ['paint'], learned: [] }];
    const { context, page, errors } = await open('#/play', { seed, viewport: { width: 1280, height: 800 } });
    if (await page.locator('[data-act="reward"]').count()) await page.click('[data-act="reward"] >> nth=0');
    await page.waitForSelector('.ms-choose');
    const say = () => page.locator('.say-text').innerText();
    // The problem, three answers with pictures, and saying “finished”.
    assert.match(await say(), /the brush is missing\. What will you do\?/);
    assert.deepEqual(await page.locator('.ms-choice span:last-child').allInnerTexts(), [
      'Brush, please',
      'Use the sponge',
      'Help, please',
      'I’m finished'
    ]);
    for (const b of await page.locator('.stage button').all()) assert(await b.locator('svg').count());
    assert.match(await page.locator('.ms-room-box .visually-hidden').innerText(), /empty brush jar/);
    await axeCheck(page, 'missing choose');
    // Another way: the sponge. Tapping the picture first says to pick the sponge up.
    await page.click('[data-act="msOther"]');
    await page.waitForSelector('.ms-use');
    await axeCheck(page, 'missing use');
    await page.click('[data-act="msUse"][data-arg="sun"]');
    assert.match(await caption(page), /Pick up the sponge first/);
    assert.equal(await page.locator('.ms-part.done').count(), 0);
    await page.click('[data-act="msTool"]');
    assert.equal(await page.locator('[data-act="msTool"]').getAttribute('aria-pressed'), 'true');
    await page.click('[data-act="msUse"][data-arg="sun"]');
    assert.match(
      await page.locator('[data-arg="sun"]').getAttribute('aria-label'),
      /painted with the sponge/
    );
    // The sponge makes prints (small squares), not brush strokes.
    assert((await page.locator('.ms-part.done rect').count()) >= 5, 'sponge prints');
    await dragTo(page, '.ms-tool', '[data-act="msUse"][data-arg="house"]');
    assert.equal(await page.locator('.ms-part.done').count(), 2, 'dragged onto the house');
    await page.click('[data-act="msUse"][data-arg="tree"]');
    assert.match(await say(), /You found another way\. Look at your sponge prints!/);
    // The next turn: ask for help. Looking in the wrong place is not a mistake; they look together.
    await page.waitForSelector('.ms-choose', { timeout: 9000 });
    await page.click('[data-act="msHelp"]');
    await page.waitForSelector('.ms-look');
    assert.match(await say(), /Let’s look together/);
    await page.click('[data-act="help"]');
    const where = await page.locator('.stage .help-glow').getAttribute('data-arg');
    const other = await page.locator(`[data-act="msLook"]:not([data-arg="${where}"])`).first();
    const otherId = await other.getAttribute('data-arg');
    await other.click();
    assert.equal(await page.locator(`[data-act="msLook"][data-arg="${otherId}"]`).isDisabled(), true);
    assert.match(await page.locator(`[data-act="msLook"][data-arg="${otherId}"]`).innerText(), /Not here/);
    await page.click(`[data-act="msLook"][data-arg="${where}"]`);
    await page.waitForSelector('.ms-use');
    assert.match(await say(), /^Found it!/);
    assert.match(await page.locator('.ms-note').innerText(), /together with Teddy/);
    // The brush makes strokes (paths), and the turn ends with the help message.
    for (const part of ['sun', 'house', 'tree']) {
      if ((await page.locator('[data-act="msTool"]').getAttribute('aria-pressed')) !== 'true')
        await page.click('[data-act="msTool"]');
      await page.click(`[data-act="msUse"][data-arg="${part}"]`);
    }
    assert.match(await say(), /You asked for help, we found the brush together/);
    await page.waitForSelector('.end, [data-act="startNext"], .choose-reward, .reward-screen', {
      timeout: 9000
    });
    // The way each turn was solved is kept, and shown in Progress. Every way is a good one.
    const ways = (await saved(page)).trials.filter(x => x.g === 'something-missing').map(x => x.how);
    assert.deepEqual(ways, ['other', 'help']);
    await page.goto('https://spot-match.test/#/grown/progress');
    await page.waitForSelector('.solved-ways');
    assert.match(
      await page.locator('.solved-ways').innerText(),
      /Asked for it: 0 · Found another way: 1 · Asked for help: 1\. Last time: asked for help\. Every way is a good one\./
    );
    assert.match(await page.locator('.progress-goal').filter({ hasText: 'Something' }).innerText(), /Solved/);
    assert.deepEqual(errors, []);
    await context.close();

    // Watering, on a small phone: asking for the watering can, and the whole game finishes by Help alone.
    {
      const viewport = { width: 375, height: 740 };
      const seed = state({ band: '3-5' }, []);
      seed.goals = [{ id: 'something-missing', on: true, targets: ['water'], learned: [] }];
      const { context, page, errors } = await open('#/try/something-missing', { seed, viewport });
      await page.waitForSelector('.ms-choose');
      assert.match(await page.locator('.say-text').innerText(), /watering can is missing/);
      await page.click('[data-act="msAsk"]');
      assert.match(await page.locator('.say-text').innerText(), /Here you are!/);
      assert.equal(await page.locator('.ms-part').count(), 2, 'two plants for ages 3–5');
      const row = await page
        .locator('.ms-part')
        .evaluateAll(es => es.map(e => Math.round(e.getBoundingClientRect().top)));
      assert.equal(new Set(row).size, 1, 'the plants stand in one row on the shelf');
      for (let step = 0; step < 120 && !(await page.locator('.end').count()); step++) {
        const fit = await page.evaluate(() => [
          document.querySelector('[data-act="help"]')?.getBoundingClientRect().bottom,
          document.documentElement.scrollWidth - innerWidth
        ]);
        assert(fit[0] <= viewport.height && fit[1] <= 1, 'fits the phone: ' + fit);
        if (await page.locator('.stage .help-glow').count())
          await page.locator('.stage .help-glow').first().click({ force: true });
        else if (await page.locator('[data-act="help"]:not([disabled])').count())
          await page.click('[data-act="help"]');
        else await page.waitForTimeout(200);
        await page.waitForTimeout(40);
      }
      assert(await page.locator('.end').count(), 'Something’s Missing finishes');
      assert.deepEqual(errors, []);
      await context.close();
    }
  }

  // Release: stable choices, how the child answers (kept apart from what they practise), the
  // communication toolbar, and saying “finished” in Something's Missing.
  {
    // Stable choices: a packed thing leaves its outline, so nothing else moves.
    {
      const { context, page, errors } = await open('#/play', { seed: state({}, ['pack-bag']) });
      await page.waitForSelector('.pack-thing');
      const before = await page
        .locator('.pack-thing')
        .evaluateAll(es => es.map(e => [e.dataset.arg, Math.round(e.getBoundingClientRect().left)]));
      await page.click('[data-act="help"]');
      await page.click('[data-act="help"]');
      await page.locator('.stage .help-glow').first().click();
      await page.waitForSelector('.pack-thing[data-kept="gap"]');
      const after = await page
        .locator('.pack-thing')
        .evaluateAll(es => es.map(e => [e.dataset.arg, Math.round(e.getBoundingClientRect().left)]));
      assert.deepEqual(after, before, 'the other things stay where they were');
      assert(await page.locator('.pack-thing[data-kept="gap"]').first().isDisabled());
      assert.equal(await page.locator('.choice-tools').count(), 0, 'no choice tools where none apply');
      assert.deepEqual(errors, []);
      await context.close();
    }
    // The toolbar: Help, Again, Break, Finished first, then Change my answer and Something else.
    {
      const { context, page, errors } = await open('#/play', { seed: state({}, ['market-stall']) });
      await page.waitForSelector('.stall-tile');
      assert.deepEqual(
        await page.locator('.play-tools > .tool').evaluateAll(es => es.map(e => e.dataset.act)),
        ['help', 'again', 'pause', 'stop']
      );
      assert.match(await page.locator('[data-act="stop"]').innerText(), /Finished/);
      assert(await page.locator('[data-act="changeAnswer"]').isDisabled(), 'nothing to change yet');
      const tiles = await page.locator('.stall-tile').count();
      await page.locator('[data-act="tile"][data-arg^="size:"]').first().click();
      await page.locator('[data-act="tile"][data-arg^="colour:"]').first().click();
      assert.equal(await page.locator('.stall-tile.on').count(), 2);
      assert.equal(await page.locator('.stall-tile').count(), tiles, 'chosen tiles stay in place');
      await page.click('[data-act="changeAnswer"]');
      assert.equal(await page.locator('.stall-tile.on').count(), 1, 'the last word is taken back');
      assert.match(await page.locator('.stall-tile.on').innerText(), /big|small/, 'the first word is kept');
      const colour = await page
        .locator('[data-act="tile"][data-arg^="colour:"]')
        .first()
        .getAttribute('data-arg');
      await page.click('[data-act="somethingElse"]');
      assert.notEqual(
        await page.locator('[data-act="tile"][data-arg^="colour:"]').first().getAttribute('data-arg'),
        colour,
        'something else: another kind of thing, with its own colours'
      );
      assert.equal(await page.locator('.stall-tile.on').count(), 0);
      // How the child answers can change mid-turn; the turn stays exactly as it was.
      await page.locator('[data-act="tile"][data-arg^="size:"]').last().click();
      const stage = await page.locator('.stage').innerHTML();
      await page.click('[data-act="why"]');
      await page.click('[data-act="answerWay"][data-arg="adult"]');
      await page.click('[data-act="answerAid"][data-arg="big"]');
      await page.click('[data-act="resume"]');
      assert.equal(await page.locator('.stage').innerHTML(), stage, 'the same turn carries on');
      const child = (await saved(page)).child;
      assert.equal(child.access, 'adult');
      assert.equal(child.big, true);
      assert.equal(await page.evaluate(() => document.documentElement.dataset.big), 'on');
      const size = await page
        .locator('[data-act="tile"]')
        .first()
        .evaluate(e => e.getBoundingClientRect().height);
      assert(size >= 88, 'large targets: ' + size);
      assert.deepEqual(errors, []);
      await context.close();
    }
    // Puppet show: Change my answer takes the last word card off the sentence.
    {
      const { context, page, errors } = await open('#/play', { seed: state({}, ['puppet-show']) });
      await page.waitForSelector('.pup-card');
      await page.locator('.pup-card').first().click();
      await page.locator('[data-act="place"]').first().click();
      assert.equal(await page.locator('.pup-card[data-kept]').count(), 1);
      await page.click('[data-act="changeAnswer"]');
      assert.equal(await page.locator('.pup-card[data-kept]').count(), 0, 'the card is back');
      assert.deepEqual(errors, []);
      await context.close();
    }
    // Child settings: two plain groups.
    {
      const { context, page, errors } = await open('#/grown/child', { seed: state() });
      await page.waitForSelector('#g-answer');
      assert.match(await page.locator('#g-answer').innerText(), /How does the child answer\?/);
      assert.match(await page.locator('#g-practise').innerText(), /What are we practising\?/);
      for (const id of ['#f-big', '#f-slow', '#f-calm'])
        assert.equal(await page.locator(`.settings-group:first-of-type ${id}`).count(), 1, id);
      assert.match(
        await page.locator('.settings-group').nth(1).innerText(),
        /Games for ages[\s\S]*How help is given/
      );
      await page.check('#f-slow');
      assert.equal((await saved(page)).child.slow, true);
      await axeCheck(page, 'child settings');
      assert.deepEqual(errors, []);
      await context.close();
    }
    // Make Enough for Everyone: Teddy shows first; one for each person, none for the empty chair;
    // the check names who still needs one; then another person sits down and needs one too.
    {
      const { pathToFileURL } = require('url');
      const src = f => pathToFileURL(path.join(root, 'src', f)).href;
      const { default: enough } = await import(src('templates/fun/enough.js'));
      const people = band =>
        enough
          .make({
            goal: { targets: ['cup'] },
            state: { child: { band, calm: false }, trials: [] },
            entry: { targets: ['cup'] },
            round: 0,
            seed: 7,
            activity: { bag: [] }
          })
          .seats.filter(Boolean).length;
      assert.deepEqual(['3-5', '5-8', '8-12'].map(people), [2, 3, 4]);

      const seed = state({ band: '5-8' }, []);
      seed.goals = [{ id: 'enough-for-everyone', on: true, targets: ['cup'], learned: [] }];
      const { context, page, errors } = await open('#/play', { seed });
      await page.waitForSelector('.ec-watch');
      await page.click('[data-act="ecWatch"]');
      await page.click('[data-act="ecWatch"]');
      assert.equal(await page.locator('.ec-demo .ec-seat[aria-label*="has a cup"]').count(), 2);
      await page.click('[data-act="ecNext"]');
      await page.waitForSelector('.ec-set');
      const seats = page.locator('[data-act="ecGive"]');
      assert.equal(await seats.count(), 4, 'three people and an empty chair');
      await seats.nth(3).click();
      assert.match(await caption(page), /Nobody is sitting there yet/);
      assert.match(await page.locator('.ec-stack').innerText(), /6 cups/, 'nothing was given to the chair');
      await seats.nth(0).click();
      await page.click('[data-act="changeAnswer"]');
      assert.equal(await page.locator('.ec-seat.has').count(), 0, 'Change my answer takes it back');
      await seats.nth(0).click();
      await seats.nth(0).click();
      assert.match(await caption(page), /already has a cup/);
      await dragTo(page, '.ec-stack', '[data-drop="seat:1"]');
      assert.equal(await page.locator('.ec-seat.has').count(), 2, 'dragging gives one too');
      await page.click('[data-act="ecCheck"]');
      assert.match(await caption(page), /I still need a cup/);
      await seats.nth(2).click();
      await page.click('[data-act="ecCheck"]');
      assert.match(await caption(page), /is coming to sit down/);
      assert.equal(await page.locator('.ec-seat.empty').count(), 0, 'the new person sits in the empty chair');
      await seats.nth(3).click();
      await page.click('[data-act="ecCheck"]');
      assert.match(await page.locator('.say-text').innerText(), /Everyone has one cup: 4 people, 4 cups\./);
      assert.deepEqual(errors, []);
      await context.close();
    }
    // Tell Me About My Day: a real event, a story strip (who, what happened, how it ended), telling
    // it in order, and one question from a friend who was not there, answered in any way.
    {
      const seed = state({ band: '5-8' }, []);
      seed.goals = [{ id: 'tell-my-day', on: true, targets: ['slide', 'bus'], learned: [] }];
      const { context, page, errors } = await open('#/play', { seed });
      await page.waitForSelector('.md-event');
      assert.equal(await page.locator('[data-act="mdEvent"]').count(), 2, 'the grown-up’s own events');
      await page.click('[data-act="mdEvent"][data-arg="slide"]');
      await page.click('[data-act="mdPick"] >> nth=0');
      await page.click('[data-act="mdPick"][data-arg="went down the slide"]');
      assert.match(await caption(page), /I went down the slide\./);
      const ends = page.locator('[data-act="mdPick"]');
      const endCount = await ends.count();
      await ends.first().click();
      assert.equal(await page.locator('.md-slot.full').count(), 3);
      await page.click('[data-act="changeAnswer"]');
      assert.equal(
        await page.locator('.md-slot.full').count(),
        2,
        'Change my answer takes the last card out'
      );
      assert.equal(await page.locator('[data-act="mdPick"]').count(), endCount, 'the same choices, in place');
      await page.locator('[data-act="mdPick"]').last().click();
      await page.click('[data-act="mdTell"][data-arg="2"]');
      assert.match(await caption(page), /Start with picture 1/);
      for (const i of [0, 1, 2]) await page.click(`[data-act="mdTell"][data-arg="${i}"]`);
      await page.waitForSelector('.md-question');
      assert.match(await page.locator('.md-bubble').innerText(), /wasn’t there\. “What was the best bit\?”/);
      await page.click('[data-act="mdAnswer"][data-arg="own"]');
      assert.match(await page.locator('.say-text').innerText(), /Thank you for telling me about your day/);
      await page.waitForTimeout(300);
      const trial = (await saved(page)).trials.find(x => x.g === 'tell-my-day');
      assert.equal(trial.x, 'slide', 'the event told is kept');
      assert.deepEqual(errors, []);
      await context.close();
    }
    // Change of Plan: the usual plan beside today's board; find what changed (a wrong guess shows what
    // stays the same); keep the activity and move it to its new room (a closed room says so); ask
    // “Where do I go?”; take a minute; a cancelled activity goes into Not today and the child chooses.
    {
      const { pathToFileURL } = require('url');
      const src = f => pathToFileURL(path.join(root, 'src', f)).href;
      const { default: plan, CHANGES } = await import(src('templates/changeplan.js'));
      const made = (band, target, seed, calm = false) =>
        plan.make({
          goal: { targets: [target] },
          state: { child: { band, calm }, trials: [] },
          entry: { targets: [target] },
          round: 0,
          seed,
          activity: { bag: [] }
        });
      for (const target of Object.keys(CHANGES))
        for (const [b, band] of ['3-5', '5-8', '8-12'].entries())
          for (let seed = 1; seed < 30; seed++) {
            const t = made(band, target, seed),
              tag = `${target} ${band} ${seed}`;
            assert.equal(t.ids[0], target, `${tag}: the grown-up's change`);
            assert.equal(t.ids.length, b === 2 ? 2 : 1, `${tag}: two changes only for 8–12`);
            assert(t.usual.length >= [3, 4, 5][b], `${tag}: plan length`);
            const shut = t.ids.map(id => CHANGES[id].closed?.[0]).filter(Boolean);
            t.today.forEach((c, i) => {
              if (!t.changed.includes(i))
                assert(!shut.includes(c.place), `${tag}: nothing stays in a closed room`);
            });
            const expect = t.ids.reduce((n, id) => n + (CHANGES[id].type === 'order' ? 2 : 1), 0);
            assert.equal(t.changed.length, expect, `${tag}: each change shows on the board`);
          }
      assert.equal(made('8-12', 'library', 3, true).ids.length, 1, 'a calm plan has one change');

      const seed = state({ band: '5-8' }, []);
      seed.goals = [{ id: 'change-of-plan', on: true, targets: ['library'], learned: [] }];
      const { context, page, errors } = await open('#/play', { seed });
      await page.waitForSelector('.cp-spot');
      assert.equal(await page.locator('.cp-row').count(), 4, 'four cards for 5–8');
      await page.locator('[data-act="cpSpot"]:not(:has-text("Choose a book"))').first().click();
      assert.match(await caption(page), /is the same as usual/);
      assert.equal(await page.locator('.cp-mark.cp-same').count(), 1, 'a wrong guess is marked Same');
      await page.click('[data-act="cpSpot"]:has-text("Choose a book")');
      await page.waitForSelector('.cp-fix');
      assert.match(await caption(page), /Choose a book is in the classroom today, not the library/);
      assert.equal(await page.locator('.cp-mark.cp-same').count(), 3, 'everything else is the same');
      const book = '[data-act="cpCard"]:has-text("Choose a book")';
      await page.click(book);
      await page.click('[data-act="cpRoom"][data-arg="library"]');
      assert.match(await caption(page), /Library: closed today/);
      await page.click('[data-act="cpOff"]');
      assert.match(await caption(page), /We still have time to choose a book today\. It is in the classroom/);
      await page.click('[data-act="cpAsk"]');
      assert.match(await caption(page), /Choose a book is in the classroom today/);
      assert.equal(await page.locator('.cp-room.cp-hint[data-arg="classroom"]').count(), 1, 'the room glows');
      await page.click('.stage [data-act="pause"]');
      await page.waitForSelector('.break-cloud');
      await page.click('[data-act="resume"]');
      await page.waitForSelector('.cp-fix');
      await dragTo(page, book, '[data-drop="room:classroom"]');
      assert.match(
        await page.locator('.say-text').innerText(),
        /Your plan matches today\. Choose a book is in the classroom\. Everything else is the same\./
      );
      await page.waitForTimeout(300);
      assert.equal((await saved(page)).trials.find(x => x.g === 'change-of-plan').x, 'library');
      assert.deepEqual(errors, []);
      await context.close();
    }
    {
      const seed = state({ band: '3-5' }, []);
      seed.goals = [{ id: 'change-of-plan', on: true, targets: ['music'], learned: [] }];
      const { context, page, errors } = await open('#/play', { seed });
      await page.waitForSelector('.cp-spot');
      await page.click('[data-act="cpSpot"]:has-text("Music")');
      await page.waitForSelector('.cp-fix');
      await dragTo(page, '[data-act="cpCard"]:has-text("Music")', '[data-drop="off"]');
      await page.waitForSelector('.cp-instead');
      const choices = () => page.locator('[data-act="cpOpt"]').allInnerTexts();
      const first = await choices();
      assert.equal(first.length, 2);
      await page.click('[data-act="somethingElse"]');
      assert.notDeepEqual(await choices(), first, 'Something else offers other choices');
      await page.click('[data-act="changeAnswer"]');
      assert.equal(await page.locator('.cp-instead').count(), 0, 'Change my answer puts Music back');
      await page.click('[data-act="cpCard"]:has-text("Music")');
      await page.click('[data-act="cpOff"]');
      const pick = (await page.locator('[data-act="cpOpt"] > span:not(.tok)').first().innerText()).trim();
      await dragTo(page, '[data-act="cpOpt"] >> nth=0', '.cp-gap');
      assert.match(
        await page.locator('.say-text').innerText(),
        new RegExp(`You chose ${pick.toLowerCase()} instead of music`)
      );
      assert.deepEqual(errors, []);
      await context.close();
    }
    // Word Detective: build the word from its sound pictures (a wrong letter says its own sound and comes
    // back; Change my answer takes the last letter out), touch each sound in order and blend, then give
    // Teddy the thing the word names. The next turn changes one sound. The grown-up sees built the word
    // and chose its meaning apart.
    {
      const { pathToFileURL } = require('url');
      const src = f => pathToFileURL(path.join(root, 'src', f)).href;
      const { default: wd, ITEMS, STARTS } = await import(src('templates/worddetective.js'));
      const { SCENE_WORDS } = await import(src('art/wduse.js'));
      // Every word has its own finished scene of Teddy using the thing, and no scene is left over.
      assert.deepEqual([...SCENE_WORDS].sort(), Object.keys(ITEMS).sort(), 'a scene for every word');
      const { GOALS, targetsFor } = await import(src('data/goals.js'));
      const goal = GOALS.find(g => g.id === 'word-detective');
      assert.deepEqual([...goal.targets].sort(), [...STARTS].sort(), 'the goal lists every start word');
      const taught = 'satpinmdgockeurhbfl'.split('');
      for (const [b, band] of ['3-5', '5-8', '8-12'].entries()) {
        const child = { band, taught, calm: false };
        const starts = targetsFor(goal, null, child);
        assert(starts.length >= 8, `${band}: enough start words`);
        assert(
          starts.every(w => [...w].every(l => taught.includes(l))),
          `${band}: only taught letters`
        );
        assert.equal(
          starts.some(w => w.length > 3),
          b === 2,
          `${band}: four-sound words only for 8–12`
        );
        for (const start of starts)
          for (let seed = 1; seed < 12; seed++) {
            const activity = { bag: [] };
            let prev = null;
            for (let round = 0; round < 4; round++) {
              const t = wd.make({
                goal,
                state: { child, trials: [] },
                entry: { targets: [start] },
                round,
                seed,
                activity
              });
              const tag = `${band} ${start} ${seed} ${round}`;
              assert(ITEMS[t.target], `${tag}: a known word`);
              assert(
                [...t.target].every(l => taught.includes(l)),
                `${tag}: taught letters only`
              );
              assert(
                t.tiles.every(x => taught.includes(x.l)),
                `${tag}: taught tiles only`
              );
              assert(
                t.things.includes(t.target) && new Set(t.things).size === t.things.length,
                `${tag}: things`
              );
              assert.equal(t.things.length, 3, `${tag}: three things`);
              const pics = t.things.flatMap(x => [x, ITEMS[x][0]]);
              assert(!t.keys.some(k => pics.includes(k)), `${tag}: no sound picture gives the answer away`);
              if (t.prev) {
                assert.equal(t.prev, prev, `${tag}: carries on from the last word`);
                assert.equal(
                  [...t.target].filter((l, i) => l !== t.prev[i]).length,
                  1,
                  `${tag}: one sound changes`
                );
                const need = t.target[t.changed];
                assert(
                  t.tiles.some(x => x.l === need),
                  `${tag}: the new letter is there`
                );
              } else
                for (const l of t.target)
                  assert(
                    t.tiles.some(x => x.l === l),
                    `${tag}: every letter is there`
                  );
              prev = t.target;
            }
          }
      }

      const seed = state({ band: '5-8' }, []);
      seed.goals = [{ id: 'word-detective', on: true, targets: ['map'], learned: [] }];
      const { context, page, errors } = await open('#/play', { seed });
      await page.waitForSelector('.wd-build');
      assert.equal(await page.locator('.wd-slot').count(), 3);
      const tileOf = l => `[data-act="wdTile"]:text-is("${l}")`;
      const spare = page
        .locator('[data-act="wdTile"]')
        .filter({ hasNotText: /^\s*[map]\s*$/ })
        .first();
      await spare.click();
      assert.match(await caption(page), /^That is \w, like/);
      assert.equal(await page.locator('.wd-slot.full').count(), 0, 'a wrong letter comes back');
      await page.click(tileOf('m'));
      assert.equal((await page.locator('.wd-slot >> nth=0').innerText()).trim(), 'm');
      await page.click('[data-act="changeAnswer"]');
      assert.equal(await page.locator('.wd-slot.full').count(), 0, 'Change my answer takes it out');
      await page.click('[data-act="wdSlot"][data-arg="2"]');
      await page.click(tileOf('p'));
      assert.equal((await page.locator('.wd-slot >> nth=2').innerText()).trim(), 'p', 'a chosen box');
      await page.click(tileOf('m'));
      await dragTo(page, tileOf('a'), '[data-drop="slot:1"]');
      await page.waitForSelector('.wd-read');
      await page.click('[data-act="wdBlend"]');
      assert.match(await caption(page), /First touch each letter/);
      await page.click('[data-act="wdSound"][data-arg="2"]');
      assert.match(await caption(page), /Start at the left/);
      for (const i of [0, 1, 2]) await page.click(`[data-act="wdSound"][data-arg="${i}"]`);
      await page.click('[data-act="wdBlend"]');
      await page.waitForSelector('.wd-use');
      assert.equal(await page.locator('.help-glow').count(), 0, 'no glow carried over to what it means');
      assert.equal((await page.locator('.wd-note').innerText()).trim(), 'map');
      await page.locator('[data-act="wdGive"]:not([data-arg="map"])').first().click();
      assert.match(await caption(page), /The note says “map”/);
      await dragTo(page, '[data-act="wdGive"][data-arg="map"]', '[data-drop="teddy"]');
      assert.match(await page.locator('.say-text').innerText(), /Teddy reads the map and finds the way!/);
      // The finished picture is Teddy using the map, its pictures all drawn, inside the case.
      assert.equal(
        await page.locator('.wd-done .wd-scene').getAttribute('aria-label'),
        'Teddy reads the map and finds the way'
      );
      assert.equal(
        await page.locator('.wd-done [data-drop="teddy"], .wd-done[data-drop="teddy"]').count(),
        1
      );
      {
        // Every scene, drawn in the app with the real picture library: each picture is found, Teddy and
        // the emoji things stay inside the frame, and each scene names what Teddy does.
        const fs = require('fs');
        const { context: sceneContext, page: scenes } = await open('#/', {
          viewport: { width: 400, height: 300 }
        });
        await scenes.route('**/src/**', r => {
          const file = path.join(root, new URL(r.request().url()).pathname);
          r.fulfill({ body: fs.readFileSync(file), contentType: 'text/javascript' });
        });
        const report = await scenes.evaluate(async words => {
          const { useScene } = await import('/src/art/wduse.js');
          const out = [];
          for (const w of words) {
            document.body.innerHTML = `<div id="s" style="width:300px">${useScene(w, w)}</div>`;
            const svg = document.querySelector('#s svg');
            const frame = svg.getBoundingClientRect();
            const hrefs = [...svg.querySelectorAll('image')].map(i => i.getAttribute('href'));
            const ok = await Promise.all(
              hrefs.map(
                h =>
                  h &&
                  fetch(h).then(
                    r => r.ok,
                    () => false
                  )
              )
            );
            const inside = [...svg.querySelectorAll('svg.teddy, text')].every(e => {
              const r = e.getBoundingClientRect();
              return r.left >= frame.left - 12 && r.right <= frame.right + 12 && r.top >= frame.top - 2;
            });
            const texts = [...svg.querySelectorAll('text')].map(t => t.textContent);
            out.push({
              w,
              label: svg.getAttribute('aria-label'),
              hrefs,
              texts,
              ok: ok.every(Boolean),
              inside
            });
          }
          return out;
        }, Object.keys(ITEMS));
        for (const r of report) {
          assert.equal(r.label, r.w, `${r.w}: scene label`);
          assert(r.ok, `${r.w}: every picture in the scene is found`);
          assert(r.inside, `${r.w}: Teddy and the things inside the frame`);
        }
        for (const r of report) {
          // The thing in the scene is the same drawing as on its card.
          const card = ITEMS[r.w][0];
          assert(
            /^[a-z-]+$/.test(card) ? r.hrefs.some(h => h.includes(`/${card}.svg`)) : r.texts.includes(card),
            `${r.w}: the card's own picture (${card}) is in the scene`
          );
        }
        await sceneContext.close();
      }
      // The next clue changes one sound: map → mat.
      await page.waitForSelector('.wd-build', { timeout: 12000 });
      assert.deepEqual(
        (await page.locator('.wd-slot').allInnerTexts()).map(s => s.trim()),
        ['m', 'a', 'p']
      );
      await page.click('[data-act="wdSlot"][data-arg="0"]');
      assert.match(await caption(page), /that sound did not change/);
      await page.click('[data-act="wdSlot"][data-arg="2"]');
      await page.click(tileOf('t'));
      await page.waitForSelector('.wd-read');
      for (const i of [0, 1, 2]) await page.click(`[data-act="wdSound"][data-arg="${i}"]`);
      await page.click('[data-act="wdBlend"]');
      await page.click('[data-act="wdGive"][data-arg="mat"]');
      // mat → hat, built and used without a wrong try.
      await page.waitForSelector('.wd-build', { timeout: 12000 });
      await page.click('[data-act="wdSlot"][data-arg="0"]');
      await page.click(tileOf('h'));
      for (const i of [0, 1, 2]) await page.click(`[data-act="wdSound"][data-arg="${i}"]`);
      await page.click('[data-act="wdBlend"]');
      await page.click('[data-act="wdGive"][data-arg="hat"]');
      await page.waitForTimeout(300);
      const trials = (await saved(page)).trials.filter(x => x.g === 'word-detective');
      assert.deepEqual(
        trials.map(x => [x.x, x.b, x.m]),
        [
          ['map', 0, 0],
          ['mat', 0, 1],
          ['hat', 1, 1]
        ]
      );
      await page.goto('https://spot-match.test/#/grown/progress');
      await page.waitForSelector('.built-meant');
      const report = await page.locator('.built-meant').innerText();
      assert.match(report, /Built the word with no wrong letter and no help: 1 of 3/);
      assert.match(report, /Chose what it means first time, with no help: 2 of 3/);
      assert.match(report, /not a reading test/);
      assert.deepEqual(errors, []);
      await context.close();
    }
    // “Which one did you mean?”: Teddy asks which red block; the child answers on the board, by pointing
    // or by dragging; saying it before he asks works too; a mix-up is changed with “change it”.
    {
      const seed = state({ band: '5-8' }, []);
      seed.goals = [{ id: 'barrier-build', on: true, targets: ['which'], learned: [] }];
      const { context, page, errors } = await open('#/play', {
        seed,
        viewport: { width: 1280, height: 800 }
      });
      await page.waitForSelector('.bw');
      const say = () => page.locator('.say-text').innerText();
      const model = async () =>
        (await page.locator('.bw-mine').getAttribute('aria-label'))
          .replace('Your blocks: ', '')
          .split(' on top of ')
          .reverse()
          .map(x => x.split(' '));
      const his = () => page.locator('.bw-tower').getAttribute('aria-label');
      const word = w => page.click(`[data-act="bwSay"][data-arg="${w}"]`);
      assert.match(await say(), /Teddy can’t see your blocks/);
      assert.equal(await page.locator('.bw-listen').count(), 1, 'Teddy is listening');
      // A colour Teddy does not have.
      const spare = await page.locator('[data-act="bwSay"].is-colour').evaluateAll(
        (b, m) => b.map(x => x.dataset.arg).find(c => !m.includes(c)),
        (await model()).map(x => x[1])
      );
      await word(spare);
      assert.match(await caption(page), new RegExp(`I don’t have a ${spare} block`));
      // Turn 1: Teddy asks; the child answers three ways (board, then a wrong size fixed, by dragging).
      let first = true;
      for (const [size, colour] of await model()) {
        await word(colour);
        if (colour !== 'red') continue;
        assert.match(await caption(page), /The long one or the short one\?/);
        assert.equal(await page.locator('.bw-opt').count(), 2, 'Teddy holds up both red blocks');
        if (first) {
          // Saying the other size first: Teddy builds what he was told.
          await word(size === 'long' ? 'short' : 'long');
          assert.match(await his(), new RegExp(`${size === 'long' ? 'short' : 'long'} red`));
          await word('change it');
          assert.match(await caption(page), /Teddy takes the \w+ red block off/);
          await word('red');
          await dragTo(page, `.bw-opt[data-arg="red-${size}"]`, '[data-drop="wtower"]');
          first = false;
        }
      }
      assert.match(await page.locator('.say-text').innerText(), /Same! Teddy understood which one you meant/);
      // Turn 2: the detail first, so Teddy does not need to ask; Change my answer takes a block off.
      await page.waitForSelector('.bw-listen', { timeout: 12000 });
      await page.waitForFunction(() => !document.querySelector('.stage.cheer'));
      const two = await model();
      await word(two[0][1] === 'red' ? two[0][0] : two[0][1]);
      if (two[0][1] === 'red') await word('red');
      assert.equal(await page.locator('.bw-tower .bw-block').count(), 1);
      await page.click('[data-act="changeAnswer"]');
      assert.equal(await page.locator('.bw-tower .bw-block').count(), 0, 'Change my answer takes it off');
      for (const [size, colour] of two) {
        if (colour === 'red') await word(size);
        await word(colour);
      }
      assert.equal(await page.locator('.bw-opt').count(), 0, 'no question needed');
      await page.waitForTimeout(300);
      const turns = (await saved(page)).trials.filter(x => x.g === 'barrier-build');
      assert.deepEqual(
        turns.map(x => [x.x, x.how]),
        [
          ['which', 'asked'],
          ['which', 'ahead']
        ]
      );
      await page.goto('https://spot-match.test/#/grown/progress');
      await page.waitForSelector('.which-one');
      assert.match(
        await page.locator('.which-one').innerText(),
        /before Teddy asked: 1 · added it when Teddy asked: 1/
      );
      assert.deepEqual(errors, []);
      await context.close();
    }
    // Something's Missing: saying “finished” is respected and ends the game.
    {
      const { context, page, errors } = await open('#/play', { seed: state({}, ['something-missing']) });
      await page.waitForSelector('.ms-choose');
      assert.equal(await page.locator('.ms-choice').count(), 4);
      await page.click('[data-act="msFinish"]');
      assert.match(await page.locator('.say-text').innerText(), /You said you are finished\. That is fine/);
      await page.waitForSelector('.end, .choose-reward, .reward-screen', { timeout: 9000 });
      assert.deepEqual(
        (await saved(page)).trials.filter(x => x.g === 'something-missing').map(x => x.how),
        ['finish']
      );
      await page.goto('https://spot-match.test/#/grown/progress');
      await page.waitForSelector('.solved-ways');
      assert.match(await page.locator('.solved-ways').innerText(), /Said “finished”: 1/);
      assert.deepEqual(errors, []);
      await context.close();
    }
  }

  await browser.close();
  console.log(
    'New app: entrance, sessions, activities, help ladder, access, grown-ups, storage and a11y checks passed.'
  );
})().catch(error => {
  console.error(error);
  process.exit(1);
});
