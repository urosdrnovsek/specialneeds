'use strict';
// A small, activity-led front door. The original courses and their progress remain available.
const prOldLibrary = libraryHome;
const prInitialView = new URLSearchParams(location.search).get('library');
const prInitialFlow = new URLSearchParams(location.search).get('flow');
let prLibraryMode = prInitialView === 'full';
let prCategory = 'Make & build',
  prState = null;
let prProgress = {};
try {
  const p = JSON.parse(AppStorage.getItem('spotmatch-playroom-v1') || '{}');
  if (p && typeof p === 'object' && !Array.isArray(p)) prProgress = p;
} catch {}
function prSave() {
  try {
    AppStorage.setItem('spotmatch-playroom-v1', JSON.stringify(prProgress));
  } catch {}
}
function prNav() {
  document.body.classList.add('pr-simple-navigation');
  document.querySelector('#libraryNav').textContent = 'Play';
  document.querySelector('#courseNav').textContent = 'Grown-ups';
  document.querySelector('#guideNav').hidden = true;
  document.querySelector('#libraryNav').onclick = prHome;
  document.querySelector('#courseNav').onclick = () => prParents();
  document.querySelector('#brand').onclick = e => {
    e.preventDefault();
    prHome();
  };
}
function prHome() {
  prDirectLegacy = false;
  prLibraryMode = false;
  if (location.search) history.replaceState(null, '', location.pathname);
  activeLearningCourse = null;
  senActive = null;
  const visible = playroomGames.filter(d => d.category === prCategory);
  app.innerHTML = `<section class="pr-welcome"><div><span class="eyebrow">A LITTLE TIME TOGETHER</span><h1>What shall we play?</h1><p>Choose a picture. Jump straight in.</p></div><button class="pr-parent-link" id="prHelpHome">A little help for grown-ups ↗</button></section><div class="pr-tabs" role="group" aria-label="Choose a kind of play">${['Make & build', 'Stories & sounds', 'Focus & unwind'].map((name, i) => `<button data-pr-category="${i}" aria-pressed="${prCategory === name}"><span aria-hidden="true">${['✳', '☷', '☀'][i]}</span>${name}</button>`).join('')}</div><section class="pr-cards" aria-label="${prCategory}">${visible.map(d => `<button class="pr-card" data-pr-game="${d.id}" aria-label="Play: ${d.title}"><div class="pr-card-art">${prCover(d.id)}</div><div class="pr-card-copy"><h2>${d.title}</h2><p>${d.line}</p><span>Let’s play <b aria-hidden="true">→</b></span></div></button>`).join('')}</section><div class="pr-bottom-note"><span aria-hidden="true">♧</span><p>A grown-up joins in. Point, tap, sign, or use your usual communication support.<br>No voice, no timer, no rush.</p></div>`;
  prNav();
  document.querySelector('#prHelpHome').onclick = () => prParents();
  document.querySelectorAll('[data-pr-category]').forEach(
    b =>
      (b.onclick = () => {
        prCategory = ['Make & build', 'Stories & sounds', 'Focus & unwind'][+b.dataset.prCategory];
        prHome();
        document.querySelector(`[data-pr-category="${b.dataset.prCategory}"]`).focus({ preventScroll: true });
      })
  );
  document.querySelectorAll('[data-pr-game]').forEach(b => (b.onclick = () => prStart(b.dataset.prGame)));
  document.querySelector('footer').innerHTML =
    '<span>Small steps. Room to explore.</span><span>Play your way.</span>';
  window.scrollTo(0, 0);
}
libraryHome = function () {
  if (prLibraryMode) {
    document.body.classList.remove('pr-simple-navigation');
    prOldLibrary();
    document.querySelector('#guideNav').hidden = false;
    document.querySelector('#libraryNav').textContent = 'Adventures';
    document.querySelector('#courseNav').textContent = 'Games';
    const returnButton = document.createElement('button');
    returnButton.className = 'secondary pr-full-return';
    returnButton.textContent = '← Back to the simple playroom';
    returnButton.onclick = prHome;
    app.prepend(returnButton);
  } else prHome();
};
function prLegacyHome() {
  prLibraryMode = true;
  history.replaceState(null, '', location.pathname + '?library=full');
  libraryHome();
}
function prParents(tab = 'help') {
  prDirectLegacy = false;
  prLibraryMode = false;
  app.innerHTML = `<div class="pr-parent-top"><button class="back" id="prParentBack">← Skills & support</button><span class="micro">FOR PARENTS & TEACHERS</span></div><h1 class="pr-parent-heading">For parents & teachers.</h1><div class="pr-tabs" role="group" aria-label="Grown-up information">${[
    ['help', 'Getting started'],
    ['research', 'Skills & research'],
    ['courses', 'More activities']
  ]
    .map(([id, label]) => `<button data-pr-parent="${id}" aria-pressed="${tab === id}">${label}</button>`)
    .join('')}</div><section class="pr-parent-content">${
    tab === 'help'
      ? `<h2>Choose a skill, then a useful course.</h2><p>Start with an everyday difficulty or a skill you would like to support. Each skill offers courses with clear goals, a suggested progression, materials, and something to try in real life. Open a course, then start an activity directly. You can also choose any activity in its list.</p><p>Save the course’s practice plan to keep the idea handy away from the screen. Optional notes remember which supports helped. For child-led exploration, free play is available at the bottom of the Skills page.</p><h3>Show one small step, then play together.</h3><p>Children can tap, point, sign, speak, or use their usual AAC. An adult may enter a choice for the child. Movable pictures support finger, pen, and mouse dragging as well as tapping. Controls also work with keyboard Tab and Enter/Space; dragging is never required. The games make room for trying, changing a choice, pausing, and stopping.</p><h3>Let the activity carry the learning.</h3><p>Build a bridge, grow a plant, arrange a story, or make a rhythm. Different activities practise different skills. Choose by interest and observed need, rather than completing every course or selecting a diagnosis.</p><h3>Keep things comfortable.</h3><p>No race, fixed daily quota, stillness, or eye contact is required. Movement activities start seated; watching or imagining is equally welcome. Keep usual supports and movement restrictions, and stop if uncomfortable. Adult-read or signed instructions replace generated audio.</p><label class="comfort-control"><input type="checkbox" id="prLarge" ${largerPictures ? 'checked' : ''}><span><b>Larger pictures in the original activities</b><small>The new play scenes are already large. This also keeps your existing picture-size preference.</small></span></label><details><summary>Saved progress and privacy</summary><p>Earlier course progress is preserved. The new playroom saves only which activities were explored in this browser. No child name, diagnosis, voice, camera, or movement recording is collected. A pause keeps the current activity while this page stays open; reloading starts the play scene again.</p><button class="secondary" id="prReset">Clear only new playroom progress</button></details>`
      : tab === 'research'
        ? `<h2>Choose the support you need.</h2><p>These are research-informed educational designs, not evaluated treatments. Game success does not establish better reading, everyday attention, or ADHD symptom improvement. Supportive play should sit alongside appropriate teaching and care.</p><details class="pr-research-section"><summary>ADHD / ADD and concentration</summary><div>${focusParentGuide()}</div></details><details class="pr-research-section"><summary>Relaxation and gentle movement</summary><div><p>Movement and mindfulness research is promising but mixed. Individual games and pictures here have not been evaluated. A familiar comfortable movement, external view, company, or rest may suit a child better than breath focus.</p>${focusLinks(['movement'])}<p><a href="https://www.nccih.nih.gov/health/yoga-effectiveness-and-safety" target="_blank" rel="noopener noreferrer">NCCIH: Yoga effectiveness and safety ↗</a></p><p>Seated and watch-only choices are available. No forced stretching, breath holding, one-leg balance, or floor transfers are included. Follow existing movement restrictions and usual supports. The Calm Garden has fuller parent guidance.</p><button class="secondary" id="prCalmGuide">Open Calm Garden guidance →</button></div></details>${Object.entries(
            supportPathways
          )
            .map(
              ([key, c]) =>
                `<details class="pr-research-section"><summary>${c.audience}</summary><div><h3>What can be difficult?</h3>${c.problem.map(p => `<p>${p}</p>`).join('')}<h3>Our goal</h3><p>${c.goal}</p><h3>Ways to support the child</h3><p>${c.adapt}</p><p>${c.limit}</p><h3>What to notice</h3><p>${c.progress}</p>${senResearch(c)}</div></details>`
            )
            .join(
              ''
            )}<details class="pr-research-section"><summary>Everyday sequences, stories, pictures, language, and sounds</summary><div><p>Children can use visual reminders, explore story meaning, connect words with actions, and play with spoken sounds. These activities have different goals. Visual matching alone is not an established treatment for dyslexia. Do not delay appropriate reading instruction until games are complete.</p>${Object.entries(
            newCourseInfo
          )
            .map(
              ([key, c]) =>
                `<button class="secondary" data-pr-guide="${key}">${c.title || courseStories[key]?.name} · guidance & research →</button>`
            )
            .join(
              ''
            )}<button class="secondary" id="prVisualGuide">Visual comparisons · guidance & research →</button></div></details>`
        : `<h2>The fuller activity collection.</h2><p>The original courses are still here, with their research and saved progress. Open a heading, then choose a game to start immediately. You do not need to complete every activity.</p>${Object.entries(
            courseStories
          )
            .map(
              ([key, c]) =>
                `<details class="pr-research-section"><summary>${c.name} · ${c.count} activities</summary><div class="pr-archive-games">${Array.from({ length: c.count }, (_, i) => `<button class="secondary" data-pr-legacy="${key}:${i}">${key === 'visual' ? courses[i][0] : newCourseInfo[key].games[i].title}</button>`).join('')}</div></details>`
            )
            .join('')}${Object.entries(supportPathways)
            .map(
              ([key, c]) =>
                `<details class="pr-research-section"><summary>${c.name} · supportive pathway</summary><div class="pr-archive-games">${c.games.map((g, i) => `<button class="secondary" data-pr-support="${key}:${i}">${g.title}</button>`).join('')}</div></details>`
            )
            .join(
              ''
            )}<details class="pr-research-section"><summary>Calm Garden · movement and relaxation</summary><div class="pr-archive-games">${calmActivities.map((d, i) => `<button class="secondary" data-pr-calm="${i}">${d.title}</button>`).join('')}</div></details><details class="pr-research-section"><summary>Focus Trail · ADHD / ADD support</summary><div class="pr-archive-games">${focusGames.map((d, i) => `<button class="secondary" data-pr-focus="${i}">${d.title}</button>`).join('')}</div></details><details class="pr-research-section"><summary>Original course overview</summary><p>For those who prefer browsing the original course pages.</p><button class="secondary" id="prFullLibrary">Open the original library →</button></details>`
  }</section>`;
  prNav();
  document.querySelector('#prParentBack').onclick = prHome;
  document.querySelectorAll('[data-pr-parent]').forEach(
    b =>
      (b.onclick = () => {
        prParents(b.dataset.prParent);
        document.querySelector(`[data-pr-parent="${b.dataset.prParent}"]`)?.focus({ preventScroll: true });
      })
  );
  const large = document.querySelector('#prLarge');
  if (large)
    large.onchange = e => {
      largerPictures = e.target.checked;
      document.body.classList.toggle('larger-pictures', largerPictures);
      try {
        AppStorage.setItem('spotmatch-comfort', JSON.stringify(largerPictures));
      } catch {}
    };
  const reset = document.querySelector('#prReset');
  if (reset)
    reset.onclick = () => {
      prProgress = {};
      prSave();
      reset.textContent = 'New playroom progress cleared';
    };
  document
    .querySelectorAll('[data-pr-guide]')
    .forEach(b => (b.onclick = () => showLearningGuide(b.dataset.prGuide)));
  document.querySelector('#prVisualGuide')?.addEventListener('click', guide);
  document.querySelector('#prCalmGuide')?.addEventListener('click', () => {
    calmHome();
    document.querySelector('#calmGuide').open = true;
    prNav();
  });
  document.querySelector('#prFullLibrary')?.addEventListener('click', prLegacyHome);
  document.querySelectorAll('[data-pr-legacy]').forEach(
    b =>
      (b.onclick = () => {
        const [key, i] = b.dataset.prLegacy.split(':');
        prDirectLegacy = true;
        activeLearningCourse = key;
        if (key === 'visual') {
          intro(+i);
          document.querySelector('#begin')?.click();
        } else {
          learningIntro(+i);
          (document.querySelector('#adultBegin') || document.querySelector('#learningBegin'))?.click();
        }
        prTidyLegacy();
      })
  );
  document.querySelectorAll('[data-pr-support]').forEach(
    b =>
      (b.onclick = () => {
        const [key, i] = b.dataset.prSupport.split(':');
        prDirectLegacy = true;
        senActive = key;
        senIntro(+i);
        document.querySelector('#senBegin').click();
        prTidyLegacy();
      })
  );
  document.querySelectorAll('[data-pr-calm]').forEach(
    b =>
      (b.onclick = () => {
        prDirectLegacy = true;
        calmOpen(+b.dataset.prCalm);
        prTidyLegacy();
      })
  );
  document.querySelectorAll('[data-pr-focus]').forEach(
    b =>
      (b.onclick = () => {
        prDirectLegacy = true;
        focusIntro(+b.dataset.prFocus);
        document.querySelector('#focusOne').click();
        prTidyLegacy();
      })
  );
  window.scrollTo(0, 0);
}
function prTidyLegacy() {
  prNav();
  const back = app.querySelector('.play-top>.back');
  if (back) {
    back.textContent = '← Back to play';
    back.onclick = prHome;
  }
}
function prStart(id) {
  prDirectLegacy = false;
  prState = {
    id,
    step: 0,
    built: [false, false, false],
    vertical: true,
    crossed: false,
    slots: [null, null, null],
    selected: null,
    beads: [],
    free: false,
    order: [1, 0, 2],
    story: 0,
    actor: 'rabbit',
    place: 'garden',
    action: 'jump',
    beats: [],
    pattern: 0,
    path: [8],
    light: 'green',
    position: 0,
    removed: [],
    pose: 0,
    watch: false,
    paused: false,
    message: '',
    complete: false
  };
  prRender();
  window.scrollTo(0, 0);
}
function prPause() {
  prState.paused = true;
  prRender();
}
// A game finishes only when its picture goal is reached; open-ended games after the first action.
function prGoalMet(s) {
  const drum = [3, 4, 4][s.pattern % 3];
  return (
    {
      garden: !!s.harvested || s.step === 3,
      bridge: s.crossed,
      picnic: s.meal ? !!(s.meal.ate && s.meal.drank) : s.slots.every(Boolean),
      beads: s.free ? s.beads.length >= 3 : s.beads.length === 6,
      train: s.complete,
      drums: s.free ? s.beats.length >= 4 : s.beats.length === drum,
      map: s.path.at(-1) === 3,
      traffic: s.position === 2,
      clouds: s.removed.length === 3
    }[s.id] ?? !!s.touched
  );
}
const prGoalText = {
  garden: 'Our flower grew, and we picked one for our friend!',
  bridge: 'Bunny crossed the bridge and found the carrot!',
  picnic: 'Our friend had a drink and a snack!',
  beads: 'Your necklace is finished!',
  train: 'The story train is in order!',
  drums: 'You played the rhythm!',
  map: 'You found the path home!',
  traffic: 'The car finished its journey!',
  clouds: 'The sky is clear!'
};
function prRender(focusId) {
  const s = prState,
    d = playroomGames.find(g => g.id === s.id);
  if (s.paused) {
    app.innerHTML = `<section class="pr-pause"><div>${friendlyMascot()}</div><h1>A little pause.</h1><p>Your game is waiting. Rest, move comfortably, or enjoy some company.</p><button class="primary" id="prResume">Back to my game →</button><button class="back" id="prPauseExit">Choose something else</button></section>`;
    prNav();
    document.querySelector('#prResume').onclick = () => {
      s.paused = false;
      prRender('prPause');
    };
    document.querySelector('#prPauseExit').onclick = prHome;
    document.querySelector('#prResume').focus();
    return;
  }
  let board = '',
    tools = '',
    invitation = '',
    tip = '';
  const tool = (id, label, art = '', selected = false) =>
    `<button class="pr-tool ${selected ? 'selected' : ''}" id="${id}" ${selected ? 'aria-pressed="true"' : ''}>${art ? `<span class="pr-tool-art" aria-hidden="true">${art}</span>` : ''}<span>${label}</span></button>`;
  if (s.id === 'garden') {
    invitation = [
      'Let’s plant a seed.',
      'Give our seed a little water.',
      'Let a few days pass.',
      'Our garden is growing!'
    ][s.step];
    board = prGardenArt(s);
    tools =
      tool('prPlant', 'Plant a seed', pictureIcon('seed')) +
      tool('prWater', 'Give some water', pictureIcon('wateringcan')) +
      tool('prDays', 'Let days pass', pictureIcon('sun'));
  }
  if (s.id === 'bridge') {
    invitation = s.crossed
      ? 'Bunny made it across!'
      : s.built.every(Boolean)
        ? 'A bridge! Help Bunny hop across.'
        : s.vertical
          ? 'Turn the wood so it can cross the water.'
          : 'Tap an empty gap to place the wood.';
    board = `<div class="pr-scene-overlay">${prBridgeArt(s)}<div class="pr-bridge-slots">${s.built.map((b, i) => `<button data-pr-plank="${i}" aria-label="${b ? 'Remove' : 'Place'} plank ${i + 1}" class="${b ? 'filled' : ''}" ${s.crossed ? 'disabled' : ''}>${b ? '✓' : '＋'}</button>`).join('')}</div></div>`;
    tools =
      tool(
        'prTurn',
        s.vertical ? 'Turn the wood ↷' : 'Turn the wood ↶',
        `<svg viewBox="0 0 120 100"><rect x="${s.vertical ? 47 : 10}" y="${s.vertical ? 5 : 37}" width="${s.vertical ? 26 : 100}" height="${s.vertical ? 90 : 26}" rx="5" fill="#c99b6c" stroke="#8d6b48" stroke-width="3"/></svg>`
      ) + (s.built.every(Boolean) ? tool('prCross', 'Hop across →') : '');
  }
  if (s.id === 'picnic') {
    invitation = s.slots.every(Boolean)
      ? 'A lovely picnic. Tell Bunny what you brought.'
      : s.selected
        ? `Where shall the ${nameOf(s.selected)} go? Tap a place on the table.`
        : 'Choose something, then tap a place on the table.';
    board = `<div class="pr-scene-overlay">${prTableArt()}<div class="pr-picnic-slots">${s.slots.map((p, i) => `<button data-pr-place="${i}" aria-label="Table place ${i + 1}${p ? ': ' + nameOf(p) : ', empty'}">${p ? pictureIcon(p) : '<span>＋</span>'}</button>`).join('')}</div></div>`;
    tools = ['cup', 'bowl', 'spoon']
      .filter(p => !s.slots.includes(p))
      .map(
        p =>
          `<button class="pr-tool ${s.selected === p ? 'selected' : ''}" data-pr-picnic="${p}" aria-pressed="${s.selected === p}"><span class="pr-tool-art">${pictureIcon(p)}</span><span>${nameOf(p)}</span></button>`
      )
      .join('');
    if (s.slots.every(Boolean)) tools = tool('prPicnicClear', 'Set the table again');
  }
  if (s.id === 'beads') {
    const pattern = [0, 1, 0, 1, 0, 1],
      palette = ['#d6a47f', '#83a18d', '#d8bf73'];
    invitation = s.free
      ? 'Make your own necklace. Any pattern is welcome.'
      : s.beads.length === 6
        ? 'You built the pattern!'
        : 'Add beads to follow the pattern—or make your own.';
    board = prSvg(
      `<path d="M40 210H560" stroke="#a49e85" stroke-width="4"/>${s.beads.map((c, i) => `<circle cx="${75 + i * 90}" cy="210" r="32" fill="${palette[c]}" stroke="#6a806c" stroke-width="2"/><circle cx="${75 + i * 90}" cy="210" r="5" fill="#fbf8ef"/>`).join('')}${!s.free ? `<text x="300" y="60" text-anchor="middle" font-size="17" fill="#58735a">Our picture pattern</text>${pattern.map((c, i) => `<circle cx="${120 + i * 72}" cy="100" r="21" fill="${palette[c]}" stroke="#6a806c" stroke-width="2"/>`).join('')}` : ''}`
    );
    tools =
      palette
        .map(
          (c, i) =>
            `<button class="pr-tool" data-pr-bead="${i}" aria-label="Add ${['peach', 'green', 'gold'][i]} bead"><svg viewBox="0 0 100 80" aria-hidden="true"><circle cx="50" cy="40" r="26" fill="${c}" stroke="#6a806c" stroke-width="2"/><circle cx="50" cy="40" r="4" fill="#fbf8ef"/></svg><span>Add a bead</span></button>`
        )
        .join('') +
      tool('prBeadUndo', 'Undo ↶') +
      tool('prFree', s.free ? 'Try the picture pattern' : 'Make my own');
  }
  if (s.id === 'train') {
    const scene = [0, 6, 7][s.story % 3];
    invitation = s.complete
      ? 'All aboard! Tell the story as the train goes.'
      : 'Tap two carriages to swap their pictures. What happens first?';
    board = `<div class="pr-scene-overlay">${prTrainArt()}<div class="pr-train-cards">${s.order.map((stage, i) => `<button data-pr-carriage="${i}" class="${s.selected === i ? 'selected' : ''}" aria-label="Carriage ${i + 1}: ${eventRoutines[scene].steps[stage].text}" aria-pressed="${s.selected === i}">${pictureIcon(eventRoutines[scene].steps[stage].icon)}</button>`).join('')}</div></div>`;
    tools = tool('prTrainGo', 'All aboard →') + tool('prTrainNew', 'Another little story');
    tip = eventRoutines[scene].steps.map(x => x.text).join(' ');
  }
  if (s.id === 'studio' || s.id === 'puppet') {
    invitation =
      s.id === 'studio'
        ? 'Make a little scene. What happens in your story?'
        : 'You direct the show. What shall Bunny do?';
    board = prStudioArt(s);
    tools = ['jump', 'sit', 'sleep', 'hold']
      .map(
        action =>
          `<button class="pr-tool ${s.action === action ? 'selected' : ''}" data-pr-action="${action}" aria-pressed="${s.action === action}"><span class="pr-tool-art">${adultPicture({ type: 'actor', actor: s.actor, action, object: 'cup' })}</span><span>${{ jump: 'Jump', sit: 'Sit', sleep: 'Rest', hold: 'Hold a cup' }[action]}</span></button>`
      )
      .join('');
    if (s.id === 'studio')
      tools += `<div class="pr-studio-settings"><fieldset><legend>Our friend</legend>${['rabbit', 'bear', 'cat'].map(actor => `<button data-pr-actor="${actor}" aria-label="Choose ${actor}" aria-pressed="${s.actor === actor}">${pictureIcon(actor)}</button>`).join('')}</fieldset><fieldset><legend>Our place</legend>${['garden', 'house', 'bedroom'].map(place => `<button data-pr-place-setting="${place}" aria-label="Choose ${place}" aria-pressed="${s.place === place}">${pictureIcon(place === 'garden' ? 'tree' : place === 'bedroom' ? 'bed' : 'house')}</button>`).join('')}</fieldset></div>`;
  }
  if (s.id === 'drums') {
    const patterns = [
        [0, 1, 0],
        [1, 1, 0, 1],
        [0, 0, 1, 1]
      ],
      p = patterns[s.pattern % 3];
    invitation = s.free
      ? 'Make a rhythm with the two drums.'
      : 'Tap the drums in our picture rhythm. Take your time.';
    board = prCover('drums');
    tools = `${!s.free ? `<div class="pr-rhythm" aria-label="Picture rhythm">${p.map((c, i) => `<span class="${i < s.beats.length ? 'played' : ''} ${i === s.beats.length ? 'next' : ''}" aria-label="${c === 0 ? 'Left' : 'Right'} drum"><span aria-hidden="true">${c === 0 ? '◀' : '▶'}</span></span>`).join('')}</div>` : `<div class="pr-rhythm" aria-label="Your own picture rhythm">${s.beats.length ? s.beats.map(c => `<span class="played" aria-label="${c === 0 ? 'Left' : 'Right'} drum">${c === 0 ? '◀' : '▶'}</span>`).join('') : '<small>Your rhythm will appear here.</small>'}</div>`}<div class="pr-drum-pads">${[0, 1].map(i => `<button data-pr-drum="${i}" aria-label="${i === 0 ? 'Left' : 'Right'} drum"><svg viewBox="0 0 200 130" aria-hidden="true"><path d="M40 42h120l-10 64H50Z" fill="${i ? '#87a397' : '#d4a17e'}" stroke="#597766" stroke-width="3"/><ellipse cx="100" cy="42" rx="60" ry="24" fill="#f1dbad" stroke="#597766" stroke-width="3"/></svg><span>${i === 0 ? 'Left drum' : 'Right drum'}</span></button>`).join('')}</div>${tool('prDrumNew', 'Another rhythm')}${tool('prDrumFree', s.free ? 'Try a picture rhythm' : 'Make my own rhythm')}`;
  }
  if (s.id === 'map') {
    const at = s.path.at(-1),
      blocked = [5, 6];
    invitation =
      at === 3
        ? 'You found a way home! Tell us about your path.'
        : 'Tap a nearby stone to help Bunny reach the house.';
    board = `<div class="pr-map" role="group" aria-label="Four by three stepping-stone map">${Array.from(
      { length: 12 },
      (_, i) => {
        const near = Math.abs(Math.floor(i / 4) - Math.floor(at / 4)) + Math.abs((i % 4) - (at % 4)) === 1;
        return `<button data-pr-step="${i}" aria-label="${i === 3 ? 'House' : blocked.includes(i) ? 'Pond' : i === at ? 'Bunny’s place' : 'Stepping stone ' + (i + 1)}" class="${blocked.includes(i) ? 'pond' : ''} ${s.path.includes(i) ? 'visited' : ''} ${i === at ? 'current' : ''}" ${blocked.includes(i) || !near || at === 3 ? 'disabled' : ''}>${i === at ? pictureIcon('rabbit') : i === 3 ? pictureIcon('house') : blocked.includes(i) ? pictureIcon('water') : '<span aria-hidden="true">●</span>'}</button>`;
      }
    ).join('')}</div>`;
    tools = tool('prMapUndo', 'One step back ↶') + tool('prMapRestart', 'Start a new path');
  }
  if (s.id === 'traffic') {
    invitation =
      s.position === 2
        ? 'Bunny arrived. A little journey together.'
        : s.light === 'green'
          ? 'The toy light says GO. Help the car move.'
          : 'The toy light says WAIT. Let the car rest.';
    board = prRoadArt(s);
    tools = `<div class="pr-road-sign ${s.light}">${s.light === 'green' ? '→ GO' : '✋ WAIT'}</div>${tool('prRoadGo', 'Go →')}${tool('prRoadWait', 'Wait here')}${s.position === 2 ? tool('prRoadReset', 'Another little journey') : ''}`;
  }
  if (s.id === 'clouds') {
    invitation = 'Move a cloud—or simply enjoy the sky.';
    board = `<div class="pr-scene-overlay">${prCloudArt(s)}<div class="pr-cloud-buttons">${[0, 1, 2]
      .filter(i => !s.removed.includes(i))
      .map(
        i =>
          `<button data-pr-cloud="${i}" style="left:${6.7 + i * 27.5}%;top:${((75 + (i % 2) * 90) / 360) * 100}%" aria-label="Move cloud ${i + 1}"><span aria-hidden="true">↗</span></button>`
      )
      .join('')}</div></div>`;
    tools = tool('prCloudReset', 'Bring the clouds back');
  }
  if (s.id === 'stretch') {
    const poses = calmActivities.filter(a => a.mode === 'pose'),
      pose = poses[s.pose % poses.length];
    invitation = s.watch ? 'Watching or imagining is a complete choice.' : pose.seated;
    board = calmPose(pose.pose, true);
    tools =
      tool('prStretchWatch', s.watch ? 'Watching / imagining ✓' : 'Watch or imagine instead') +
      tool('prStretchNext', 'Another gentle idea');
    tip = pose.tip;
  }
  app.innerHTML = `<div class="pr-play-top"><button class="back" id="prBack">← Choose a game</button><button class="back" id="prPause">A little pause</button></div><section class="pr-play"><h1>${d.title}</h1><p class="pr-invitation">${invitation}</p><div class="pr-board ${['stretch'].includes(s.id) ? 'pr-pose-board' : ''}">${board}</div><div class="pr-tools">${tools}</div><p class="pr-message" role="status" aria-live="polite">${senEscape(s.message)}</p><div class="pr-play-footer"><button class="secondary" id="prAgain">Start again ↶</button>${prGoalMet(s) ? '<button class="primary pr-done-ready" id="prDone">All done →</button>' : '<button class="primary" id="prDone" disabled aria-describedby="prDoneHint">All done →</button><span class="pr-done-hint" id="prDoneHint">Finish the picture first.</span>'}</div><details class="pr-grownup-tip"><summary>For grown-ups · a little tip</summary><p><b>What we practise:</b> ${d.skill}</p><p>${d.tip}</p>${tip ? `<p>${tip}</p>` : ''}<p>These are supportive educational activities, not evaluated treatments or tests. Keep usual communication and movement supports available.</p><button class="back" id="prResearch">More guidance & research →</button></details></section>`;
  prNav();
  const bind = (id, fn) => {
    const b = document.getElementById(id);
    if (b) b.onclick = fn;
  };
  const redraw = (f, msg = '') => {
    s.touched = true;
    s.message = msg;
    prRender(f);
  };
  bind('prBack', prHome);
  bind('prPause', prPause);
  bind('prAgain', () => prStart(s.id));
  bind('prDone', () => prGoalMet(s) && prFinish());
  bind('prResearch', () => prParents('research'));
  bind('prPlant', () => {
    if (s.step === 0) s.step = 1;
    redraw('prWater', s.step === 1 ? 'A seed is in the soil.' : 'Our seed is already planted.');
  });
  bind('prWater', () => {
    if (s.step === 0) redraw('prPlant', 'Let’s put a seed in the soil first.');
    else {
      if (s.step === 1) s.step = 2;
      redraw('prDays', 'Our little garden has some water.');
    }
  });
  bind('prDays', () => {
    if (s.step === 2) {
      s.step = 3;
      redraw('prDays', 'After care and time, a flower grows in our story.');
    } else
      redraw(
        s.step === 0 ? 'prPlant' : 'prWater',
        s.step === 3 ? 'A lovely place to pause.' : 'Our seed needs planting and water first.'
      );
  });
  bind('prTurn', () => {
    s.vertical = !s.vertical;
    redraw('prTurn');
  });
  document.querySelectorAll('[data-pr-plank]').forEach(
    b =>
      (b.onclick = () => {
        const i = +b.dataset.prPlank;
        if (s.built[i]) {
          s.built[i] = false;
          redraw('plank:' + i);
        } else if (s.vertical) redraw('prTurn', 'Turn the wood sideways so it can span the gap.');
        else {
          s.built[i] = true;
          redraw('plank:' + i);
        }
      })
  );
  bind('prCross', () => {
    s.crossed = true;
    redraw('prDone', 'Bunny can reach the carrot.');
  });
  document.querySelectorAll('[data-pr-picnic]').forEach(
    b =>
      (b.onclick = () => {
        s.selected = b.dataset.prPicnic;
        redraw('picnic:' + s.selected);
      })
  );
  document.querySelectorAll('[data-pr-place]').forEach(
    b =>
      (b.onclick = () => {
        const i = +b.dataset.prPlace;
        if (s.selected) {
          s.slots[i] = s.selected;
          s.selected = null;
          redraw('place:' + i);
        } else if (s.slots[i]) {
          s.selected = s.slots[i];
          s.slots[i] = null;
          redraw('place:' + i);
        } else redraw('place:' + i, 'Choose a cup, bowl, or spoon first.');
      })
  );
  bind('prPicnicClear', () => {
    s.slots = [null, null, null];
    s.selected = null;
    redraw('prDone');
  });
  document.querySelectorAll('[data-pr-bead]').forEach(
    b =>
      (b.onclick = () => {
        const c = +b.dataset.prBead;
        if (s.beads.length === 6) {
          redraw('prBeadUndo', 'Your necklace has six beads. Undo, start again, or enjoy it.');
          return;
        }
        if (s.free || c === [0, 1, 0, 1, 0, 1][s.beads.length]) {
          s.beads.push(c);
          redraw('bead:' + c);
        } else redraw('bead:' + c, 'Look at the next bead in the picture—or choose your own design.');
      })
  );
  bind('prBeadUndo', () => {
    s.beads.pop();
    redraw('prBeadUndo');
  });
  bind('prFree', () => {
    s.free = !s.free;
    s.beads = [];
    redraw('prFree');
  });
  document.querySelectorAll('[data-pr-carriage]').forEach(
    b =>
      (b.onclick = () => {
        const i = +b.dataset.prCarriage;
        if (s.selected === null) s.selected = i;
        else {
          [s.order[s.selected], s.order[i]] = [s.order[i], s.order[s.selected]];
          s.selected = null;
        }
        s.complete = false;
        redraw('carriage:' + i);
      })
  );
  bind('prTrainGo', () => {
    s.complete = s.order.every((v, i) => v === i);
    redraw(
      'prTrainGo',
      s.complete
        ? 'The story is connected. Tell it your way.'
        : eventRoutines[[0, 6, 7][s.story % 3]].steps.map(x => x.text).join(' ')
    );
  });
  bind('prTrainNew', () => {
    s.story++;
    s.order = [1, 0, 2];
    s.selected = null;
    s.complete = false;
    redraw('prTrainNew');
  });
  document.querySelectorAll('[data-pr-action]').forEach(
    b =>
      (b.onclick = () => {
        s.action = b.dataset.prAction;
        redraw('action:' + s.action);
      })
  );
  document.querySelectorAll('[data-pr-actor]').forEach(
    b =>
      (b.onclick = () => {
        s.actor = b.dataset.prActor;
        redraw('actor:' + s.actor);
      })
  );
  document.querySelectorAll('[data-pr-place-setting]').forEach(
    b =>
      (b.onclick = () => {
        s.place = b.dataset.prPlaceSetting;
        redraw('setting:' + s.place);
      })
  );
  document.querySelectorAll('[data-pr-drum]').forEach(
    b =>
      (b.onclick = () => {
        const c = +b.dataset.prDrum,
          p = [
            [0, 1, 0],
            [1, 1, 0, 1],
            [0, 0, 1, 1]
          ][s.pattern % 3];
        if (s.free) {
          s.beats.push(c);
          if (s.beats.length > 8) s.beats.shift();
          redraw('drum:' + c, 'Your own picture rhythm.');
        } else if (s.beats.length === p.length)
          redraw('prDrumNew', 'A little rhythm completed. Try another or invent one.');
        else if (c === p[s.beats.length]) {
          s.beats.push(c);
          redraw('drum:' + c, s.beats.length === p.length ? 'You played our picture rhythm.' : '');
        } else redraw('drum:' + c, 'Follow the next arrow. No hurry.');
      })
  );
  bind('prDrumNew', () => {
    s.pattern++;
    s.beats = [];
    redraw('prDrumNew');
  });
  bind('prDrumFree', () => {
    s.free = !s.free;
    s.beats = [];
    redraw('prDrumFree');
  });
  document.querySelectorAll('[data-pr-step]').forEach(
    b =>
      (b.onclick = () => {
        s.path.push(+b.dataset.prStep);
        redraw('step:' + s.path.at(-1), s.path.at(-1) === 3 ? 'A path all the way home.' : '');
      })
  );
  bind('prMapUndo', () => {
    if (s.path.length > 1) s.path.pop();
    redraw('prMapUndo');
  });
  bind('prMapRestart', () => {
    s.path = [8];
    redraw('prMapRestart');
  });
  bind('prRoadGo', () => {
    if (s.position === 2) redraw('prRoadReset', 'Our little journey is finished.');
    else if (s.light === 'green') {
      s.position++;
      s.light = 'red';
      redraw('prRoadWait');
    } else redraw('prRoadWait', 'The sign says WAIT. The car can rest here.');
  });
  bind('prRoadWait', () => {
    if (s.position === 2) redraw('prRoadReset');
    else if (s.light === 'red') {
      s.light = 'green';
      redraw('prRoadGo', 'We waited. Now the toy sign says GO.');
    } else redraw('prRoadGo', 'You can wait whenever you like. The toy sign also lets us go.');
  });
  bind('prRoadReset', () => {
    s.position = 0;
    s.light = 'green';
    redraw('prRoadGo');
  });
  document.querySelectorAll('[data-pr-cloud]').forEach(
    b =>
      (b.onclick = () => {
        s.removed.push(+b.dataset.prCloud);
        redraw(
          'prCloudReset',
          s.removed.length === 3 ? 'A little open sky. Stay, or choose something else.' : ''
        );
      })
  );
  bind('prCloudReset', () => {
    s.removed = [];
    redraw('prCloudReset');
  });
  bind('prStretchWatch', () => {
    s.watch = !s.watch;
    redraw('prStretchWatch');
  });
  bind('prStretchNext', () => {
    s.pose++;
    redraw('prStretchNext');
  });
  if (focusId) {
    const types = {
      plank: 'prPlank',
      picnic: 'prPicnic',
      place: 'prPlace',
      bead: 'prBead',
      carriage: 'prCarriage',
      action: 'prAction',
      actor: 'prActor',
      setting: 'prPlaceSetting',
      drum: 'prDrum',
      step: 'prStep'
    };
    let el;
    if (focusId.includes(':')) {
      const [k, v] = focusId.split(':');
      el = app.querySelector(`[data-${types[k]?.replace(/[A-Z]/g, m => '-' + m.toLowerCase())}="${v}"]`);
    } else el = document.getElementById(focusId);
    if (el && !el.disabled) el.focus({ preventScroll: true });
    else if (s.id === 'map')
      app.querySelector('[data-pr-step]:not(:disabled)')?.focus({ preventScroll: true });
  }
}
function prFinish() {
  const id = prState.id,
    d = playroomGames.find(x => x.id === id);
  prProgress[id] = { explored: true };
  prSave();
  app.innerHTML = `<section class="pr-pause pr-finished"><div class="pr-finish-art">${prFinishArt(id)}</div><h1>${prGoalText[id] || 'You did it!'}</h1><p>Thank you for playing your way.</p><div class="calm-controls"><button class="secondary" id="prReplay">Play this again</button><button class="primary" id="prChoose">Choose a game →</button></div><p class="micro">A little play, not a test.</p></section>`;
  prNav();
  document.querySelector('#prReplay').onclick = () => prStart(id);
  document.querySelector('#prChoose').onclick = prHome;
  window.scrollTo(0, 0);
}
// Keep a consistent way back when opening an earlier activity directly.
let prDirectLegacy = false;
const prLegacyShell = shell;
shell = function (...args) {
  prLegacyShell(...args);
  if (prDirectLegacy) prTidyLegacy();
};
const prLegacyLearningShell = learningShell;
learningShell = function (...args) {
  prLegacyLearningShell(...args);
  if (prDirectLegacy) prTidyLegacy();
};
const prLegacySenShell = senShell;
senShell = function (...args) {
  prLegacySenShell(...args);
  if (prDirectLegacy) prTidyLegacy();
};
const prLegacyCalmRender = calmRender;
calmRender = function (...args) {
  prLegacyCalmRender(...args);
  if (prDirectLegacy) prTidyLegacy();
};
const prLegacyFocusRender = focusRender;
focusRender = function (...args) {
  prLegacyFocusRender(...args);
  if (prDirectLegacy) prTidyLegacy();
};

libraryHome();
