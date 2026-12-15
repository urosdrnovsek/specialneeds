'use strict';
const StudioMissions = (() => {
  const core = StudioMissionCore,
    esc = senEscape;
  let session = null,
    serial = 0,
    timer = null;
  const svg = body =>
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 280" aria-hidden="true">' + body + '</svg>';
  const ball = (object, x, y) =>
    object === 'block'
      ? '<rect x="' +
        (x - 22) +
        '" y="' +
        (y - 22) +
        '" width="44" height="44" rx="3" fill="#6c91bf" stroke="#395c7c" stroke-width="3"/><path d="M' +
        (x - 10) +
        ' ' +
        y +
        'H' +
        (x + 10) +
        '" stroke="#bfd3ea" stroke-width="3"/>'
      : '<circle cx="' +
        x +
        '" cy="' +
        y +
        '" r="22" fill="#d98563" stroke="#96583d" stroke-width="3"/><path d="M' +
        (x - 12) +
        ' ' +
        (y - 7) +
        'Q' +
        x +
        ' ' +
        (y + 9) +
        ' ' +
        (x + 12) +
        ' ' +
        (y - 7) +
        '" fill="none" stroke="#fff0cb" stroke-width="3"/>';
  function spaceArt(s, model = false) {
    const t = core.task(s),
      placed = s.done || model,
      where = placed ? t.place : null;
    let b =
      '<rect width="600" height="280" rx="22" fill="#f5f1e4"/><path d="M0 225H600V280H0Z" fill="#e0e9d7"/>';
    if (where === 'on') {
      b +=
        '<rect x="230" y="145" width="140" height="80" rx="3" fill="#cda16e" stroke="#8e704e" stroke-width="3"/><path d="M230 159H370M300 159V225" stroke="#ad8259" stroke-width="3"/>' +
        ball(t.object, 300, 123);
    } else {
      b +=
        '<path d="M230 155L245 140H355L370 155L355 170H245Z" fill="#8e704e" stroke="#8e704e" stroke-width="3"/>';
      if (where === 'in') b += ball(t.object, 300, 165);
      b +=
        '<path d="M230 155L245 170H355L370 155V225H230Z" fill="#cda16e" stroke="#8e704e" stroke-width="3"/><path d="M240 182V215M360 182V215" stroke="#e5c99f" stroke-width="3"/>';
    }
    if (where === 'beside') b += ball(t.object, 180, 203);
    return svg(b).replace('viewBox="0 0 600 280"', 'viewBox="140 80 280 180"');
  }
  function toolArt(s) {
    const t = core.task(s),
      done = s.done;
    let b =
      '<rect width="600" height="280" rx="22" fill="#eef2e6"/><rect y="225" width="600" height="55" fill="#e0d0ad"/>';
    if (t.job === 'soup') {
      b +=
        '<path d="M210 150Q215 225 300 225Q385 225 390 150Z" fill="#9abdb2" stroke="#48675d" stroke-width="4"/><ellipse cx="300" cy="150" rx="90" ry="20" fill="#e9b76d" stroke="#48675d" stroke-width="4"/>';
      if (done)
        b +=
          '<path d="M270 151Q310 133 332 154Q302 173 280 157" fill="none" stroke="#ba743b" stroke-width="5"/><path d="M290 150L349 75" stroke="#7b8c90" stroke-width="10" stroke-linecap="round"/><ellipse cx="285" cy="155" rx="12" ry="8" fill="#b9c9cc"/>';
      b += '<ellipse cx="300" cy="230" rx="105" ry="5" fill="#d2b78a"/>';
    }
    if (t.job === 'paint') {
      b +=
        '<path d="M245 225L280 54M355 225L320 54M254 183H345" stroke="#a68257" stroke-width="9"/><rect x="223" y="65" width="155" height="130" rx="5" fill="#fffdf7" stroke="#b59b76" stroke-width="7"/>';
      if (done)
        b +=
          '<path d="M298 175V128M298 161L279 147M300 157L319 145" stroke="#688a58" stroke-width="7"/><circle cx="300" cy="114" r="18" fill="#d48065"/><circle cx="300" cy="114" r="8" fill="#e4c66d"/><path d="M345 169L380 201" stroke="#9e7548" stroke-width="10"/><path d="M337 158L355 169L347 179L332 167Z" fill="#d48065"/>';
    }
    if (t.job === 'lock') {
      b +=
        '<rect x="250" y="135" width="100" height="90" rx="12" fill="#dcb566" stroke="#8d754c" stroke-width="4"/>' +
        (done
          ? '<path d="M263 139V100Q265 56 302 60Q332 63 332 99" fill="none" stroke="#7a9398" stroke-width="14"/>'
          : '<path d="M267 137V100Q300 44 333 100V137" fill="none" stroke="#7a9398" stroke-width="14"/>') +
        '<circle cx="300" cy="171" r="9" fill="#48675d"/><path d="M300 173V191" stroke="#48675d" stroke-width="8"/>';
      if (done)
        b +=
          '<path d="M302 177H367M353 177V188M364 177V185" stroke="#bd8e38" stroke-width="8"/><circle cx="379" cy="177" r="13" fill="none" stroke="#bd8e38" stroke-width="7"/>';
    }
    if (t.job === 'plant') {
      b +=
        '<path d="M262 166H338L328 225H272Z" fill="#c78e6e" stroke="#90654c" stroke-width="3"/><ellipse cx="300" cy="166" rx="38" ry="8" fill="#7a6653"/><path d="M300 165V110M300 141Q267 108 272 137Q283 153 300 150M300 127Q331 91 329 119Q314 139 300 137" fill="#8ea96d" stroke="#648057" stroke-width="4"/>';
      if (done)
        b +=
          '<circle cx="300" cy="102" r="17" fill="#d9b864"/><circle cx="300" cy="102" r="7" fill="#bd7a55"/><path d="M360 100Q375 87 395 100V146H355V109L333 124L327 115Z" fill="#8eb1bc" stroke="#537982" stroke-width="3"/><path d="M394 107Q421 92 415 124Q408 138 395 129" fill="none" stroke="#537982" stroke-width="7"/><path d="M328 122L304 162M335 126L311 163" stroke="#8db9cf" stroke-width="3" stroke-dasharray="5 5"/>';
    }
    return svg(b).replace('viewBox="0 0 600 280"', 'viewBox="150 20 300 240"');
  }
  const van = () =>
    '<svg viewBox="0 0 150 95" aria-hidden="true"><path d="M12 23H94V74H12Z" fill="#c8a569" stroke="#655f4d" stroke-width="3"/><path d="M94 40H123L139 58V74H94Z" fill="#8eb4b1" stroke="#655f4d" stroke-width="3"/><path d="M103 45H121L130 57H103Z" fill="#eff7f0"/><circle cx="38" cy="77" r="12" fill="#48605e"/><circle cx="116" cy="77" r="12" fill="#48605e"/><circle cx="38" cy="77" r="5" fill="#cbd8d1"/><circle cx="116" cy="77" r="5" fill="#cbd8d1"/></svg>';
  function dispose() {
    clearTimeout(timer);
    timer = null;
    if (typeof TouchPlay !== 'undefined') TouchPlay.cancel();
    session = null;
    serial++;
  }
  function valid(s) {
    return (
      session === s &&
      skillContext?.courseId === s.courseId &&
      skillContext.index === s.index &&
      !s.state.paused
    );
  }
  function start(courseId, index, key) {
    dispose();
    const c = skillCourseGet(courseId).course;
    skillContext = { skillId: c.skill, courseId, index };
    skillWriteRoute('activity', courseId, index);
    session = {
      id: ++serial,
      courseId,
      index,
      key,
      state: core.create(key),
      revision: 0,
      observations: [],
      finished: false
    };
    render();
  }
  function act(action) {
    const s = session;
    if (!s || !valid(s) || s.finished || s.state.done) return;
    s.state = core.reduce(s.state, action);
    if (s.state.done)
      s.observations.push({
        round: s.state.round + 1,
        onScreenModelShown: s.state.help,
        response: 'supported-screen-task'
      });
    render();
    schedule();
  }
  function schedule() {
    clearTimeout(timer);
    timer = null;
    const s = session;
    if (!s || !valid(s) || !s.state.done || !CourseFlow.enabled) return;
    const round = s.state.round,
      revision = s.revision;
    timer = setTimeout(() => {
      timer = null;
      if (valid(s) && s.state.round === round && s.revision === revision) next();
    }, 1200);
  }
  function next() {
    const s = session;
    if (!s || !valid(s) || !s.state.done) return;
    clearTimeout(timer);
    if (s.state.round < 3) {
      s.state = core.create(s.key, s.state.round + 1);
      render();
      return;
    }
    s.finished = true;
    skillNotes[s.courseId] ??= {};
    const n = skillNotes[s.courseId];
    n.activities ??= {};
    n.activities[s.index] = true;
    n.activityVersions ??= {};
    n.activityVersions[skillCourseGet(s.courseId).course.activities[s.index].id] = 1;
    n.missionPractice ??= {};
    n.missionPractice[skillCourseGet(s.courseId).course.activities[s.index].id] = {
      explored: true,
      responses: s.observations
    };
    skillSave();
    StudioVisits.completed(s.courseId, s.index);
    const c = skillCourseGet(s.courseId).course;
    if (s.index + 1 < c.activities.length) {
      UpNext.finished(s.courseId, s.index);
      skillLaunch(s.courseId, s.index + 1);
    } else skillCourse(s.courseId);
  }
  function routeBoard(s) {
    const t = core.task(s),
      pos = [
        [13, 76],
        [48, 76],
        [48, 36],
        [83, 76]
      ],
      nextTask = t[s.delivered.length];
    return (
      '<div class="mission-plan">' +
      t
        .map(
          ([p, to], i) =>
            '<span class="' +
            (i < s.delivered.length ? 'mission-delivered' : '') +
            '">' +
            (i + 1) +
            '. ' +
            wordPlayPaint(p) +
            ' <span aria-label="to">→</span> ' +
            wordPlayPaint(to) +
            (i < s.delivered.length ? ' ✓' : '') +
            '</span>'
        )
        .join('') +
      '</div><div class="mission-map"><svg class="mission-roads" viewBox="0 0 600 280" preserveAspectRatio="none" aria-hidden="true"><path d="M78 213H498M288 100V213" fill="none" stroke="#d1bd95" stroke-width="24" stroke-linecap="round"/><path d="M78 213H498M288 100V213" fill="none" stroke="#fffaf0" stroke-width="3" stroke-dasharray="10 10"/></svg>' +
      core.recipients
        .map(
          (name, i) =>
            '<button data-mission-stop="' +
            i +
            '" class="mission-stop ' +
            (s.position === i ? 'mission-current' : '') +
            '" style="left:' +
            pos[i][0] +
            '%;top:' +
            pos[i][1] +
            '%" aria-label="Drive to ' +
            name +
            '">' +
            (i === 0 ? '<b aria-hidden="true">⌂</b>' : readingPicture(name)) +
            '<small>' +
            esc(name) +
            '</small><span class="mission-received">' +
            s.delivered
              .filter(x => x[1] === name)
              .map(x => '<span aria-label="Received ' + x[0] + '">' + readingPicture(x[0]) + '</span>')
              .join('') +
            '</span></button>'
        )
        .join('') +
      '<button id="missionVan" class="mission-van" style="left:' +
      pos[s.position][0] +
      '%;top:' +
      pos[s.position][1] +
      '%" aria-label="Delivery van at ' +
      core.recipients[s.position] +
      '">' +
      van() +
      '</button></div><div class="mission-delivery-controls"><div><h3>Depot tray</h3><div class="mission-tokens">' +
      t
        .filter(([p]) => !s.loaded.includes(p) && !s.delivered.some(x => x[0] === p))
        .map(([p]) => pictureButton(p, 'data-mission-parcel="' + p + '"', s.selected === p))
        .join('') +
      '</div></div><div><h3>In the van</h3><div class="mission-tokens">' +
      s.loaded.map(p => pictureButton(p, 'data-mission-loaded="' + p + '"', s.selected === p)).join('') +
      '</div></div><button id="missionUnload" class="secondary" aria-label="Unload selected parcel at current stop">Give selected parcel to this stop</button></div><p class="mission-how">Load at the depot. Tap a connected stop or drag the van along a road. Then drag a loaded parcel to its recipient, or select it and use Give.</p>'
    );
  }
  function pictureButton(id, attrs, selected = false, name = id) {
    return (
      '<button class="mission-token" ' +
      attrs +
      ' aria-label="' +
      esc(name) +
      '" aria-pressed="' +
      selected +
      '">' +
      readingPicture(id) +
      '</button>'
    );
  }
  function render() {
    const active = document.activeElement;
    let focus = null;
    if (active?.id?.startsWith('mission')) focus = '#' + active.id;
    else
      for (const a of [...(active?.attributes || [])])
        if (a.name.startsWith('data-mission-')) focus = '[' + a.name + '="' + a.value + '"]';
    const s = session;
    if (!s) return;
    const state = s.state,
      t = core.task(state),
      a = skillCourseGet(s.courseId).course.activities[s.index];
    s.revision++;
    let body = StudioExtraMissions.body(state) || '';
    if (state.mode === 'tools') {
      // The scene and the tool tray sit side by side on wide screens, so the prompt, the job, the
      // tools and the feedback are visible together. After a tool is picked, the job is highlighted
      // with a short "Now touch the …" cue; Show me points at the right tool and the job.
      const picked = core.jobs.find(j => j.tool === state.selected),
        cue = !!picked && !state.done;
      body =
        '<div class="mission-tools-row"><button id="missionJob" class="mission-scene' +
        (cue ? ' mission-cue' : '') +
        (state.demo && !state.done ? ' mission-demo' : '') +
        '" aria-label="' +
        esc(
          picked
            ? 'Use the ' + picked.name + ' on the ' + t.thing
            : 'The ' + t.thing + '. Choose a tool first.'
        ) +
        '">' +
        toolArt(state) +
        (cue
          ? '<span class="mission-cue-tag" aria-hidden="true">Touch the ' + esc(t.thing) + '</span>'
          : '') +
        '</button><div class="mission-tokens mission-tool-tray" role="group" aria-label="Tools">' +
        [t, core.jobs[(state.round + 1) % 4]]
          .sort((a, b) => (state.round % 2 ? (a === t ? 1 : -1) : a === t ? -1 : 1))
          .map(j =>
            pictureButton(
              j.tool,
              'data-mission-tool="' +
                j.tool +
                '"' +
                (state.demo && !state.done && j === t ? ' data-mission-demo' : ''),
              state.selected === j.tool,
              j.name
            )
          )
          .join('') +
        '</div></div>';
    }
    if (state.mode === 'space') {
      body =
        '<div class="mission-space">' +
        spaceArt(state) +
        (!state.done
          ? '<button data-mission-place="on" class="mission-place place-on">on</button><button data-mission-place="in" class="mission-place place-in">in</button><button data-mission-place="beside" class="mission-place place-beside">beside</button>'
          : '') +
        '</div>' +
        (!state.done
          ? '<button id="missionObject" class="mission-object" aria-label="Choose ' +
            t.object +
            '" aria-pressed="' +
            (state.selected === t.object) +
            '">' +
            (t.object === 'ball'
              ? readingPicture('ball')
              : '<svg viewBox="0 0 70 70" aria-hidden="true">' + ball('block', 35, 35) + '</svg>') +
            '</button>'
          : '') +
        '<p class="mission-how">Drag the object to a position, or select it then tap a position. The grown-up reads the message. Show it with real objects if helpful.</p><button id="missionModel" class="back">' +
        (state.modelVisible ? 'Hide the model' : 'Show a model') +
        '</button>' +
        (state.modelVisible ? '<div class="mission-model">' + spaceArt(state, true) + '</div>' : '');
    }
    if (state.mode === 'route') body = routeBoard(state);
    const prompt =
      StudioExtraMissions.prompt(state) ||
      (state.mode === 'tools'
        ? t.prompt
        : state.mode === 'space'
          ? 'Put the ' + t.object + ' ' + t.place + ' the box.'
          : 'Deliver the parcels using the visible plan.');
    app.innerHTML =
      '<section class="studio-mission" data-mode="' +
      state.mode +
      '"><div class="mission-top"><button id="missionBack" class="back">Finish for now</button><h1 tabindex="-1">' +
      esc(a.title) +
      '</h1><span class="mission-progress">' +
      (state.round + 1) +
      ' / 4</span>' +
      (state.mode === 'tools'
        ? '<button id="missionShowMe" class="ds-showme' +
          (state.misses >= 2 && !state.demo && !state.done ? ' mission-help-ready' : '') +
          '" ' +
          (state.done || state.paused ? 'disabled' : '') +
          '>Show me</button>'
        : '') +
      '<button id="missionPause" class="secondary">' +
      (state.paused ? 'Resume' : 'Pause') +
      '</button></div><p class="mission-adult">Play with a grown-up · Untimed · Tap, drag or keyboard</p><div class="mission-controls"><label><input id="missionAutomatic" type="checkbox" ' +
      (CourseFlow.enabled ? 'checked' : '') +
      '> Continue automatically</label></div>' +
      (['claims', 'route'].includes(state.mode)
        ? '<label class="mission-print-label">Print cues<select id="missionPrint"><option value="syllables" ' +
          (wordPlayDisplay.ink === 'syllables' ? 'selected' : '') +
          '>Syllable colours</option><option value="letters" ' +
          (wordPlayDisplay.ink === 'letters' ? 'selected' : '') +
          '>b, d, p, g cues</option><option value="plain" ' +
          (wordPlayDisplay.ink === 'plain' ? 'selected' : '') +
          '>Plain print</option></select></label>'
        : '') +
      '<div class="mission-board" ' +
      (state.paused ? 'inert' : '') +
      '><h2>' +
      esc(prompt) +
      '</h2>' +
      body +
      (state.mode === 'tools'
        ? '<p class="mission-how">Drag a tool to the job, or tap a tool and then the job.</p>'
        : '') +
      '</div><p class="mission-feedback" role="status">' +
      esc(state.paused ? 'Paused. Take your time.' : state.message) +
      '</p>' +
      (state.done && !CourseFlow.enabled
        ? '<button id="missionContinue" class="primary" ' +
          (state.paused ? 'disabled' : '') +
          '>Next little challenge →</button>'
        : '') +
      '<section class="wq-support"><h2>Why this may help</h2><p>' +
      esc(a.purpose) +
      '</p><p>' +
      esc(a.mayHelpWhen) +
      '</p><details><summary>Adult model, adaptations & research</summary><p>' +
      esc(a.adultModel) +
      '</p>' +
      a.adaptations.map(x => '<p>' + esc(x) + '</p>').join('') +
      '<p>' +
      esc(a.transfer) +
      '</p><p>Related teaching principles; this digital game has not been evaluated as an intervention. Successful device actions do not establish independent reading or language understanding.</p><a href="https://ies.ed.gov/ncee/wwc/PracticeGuide/21" target="_blank" rel="noopener noreferrer">Foundational language and reading guidance ↗</a></details></section></section>';
    if (state.done) app.querySelectorAll('.mission-board button').forEach(el => (el.disabled = true));
    skillNav();
    bind(s);
    if (focus) {
      let target = focus;
      if (state.mode === 'tools' && state.selected) target = '#missionJob';
      if (state.mode === 'space' && state.selected) target = '[data-mission-place]';
      if (state.mode === 'route' && focus.startsWith('[data-mission-parcel')) target = '#missionVan';
      (app.querySelector(target) || app.querySelector('.studio-mission h1'))?.focus({ preventScroll: true });
    }
  }
  function bind(s) {
    const q = sel => app.querySelector(sel),
      qa = sel => [...app.querySelectorAll(sel)],
      revision = s.revision;
    const okay = () => valid(s) && s.revision === revision && !s.finished && !s.state.done;
    const clicks = (sel, fn) =>
      qa(sel).forEach(
        el =>
          (el.onclick = () => {
            if (okay()) fn(el);
          })
      );
    const drag = (sel, targets, fn) =>
      qa(sel).forEach(el =>
        TouchPlay.bind(el, {
          targets: () => qa(targets),
          drop: t => {
            if (okay() && t) fn(el, t);
          }
        })
      );
    if (q('#missionPrint'))
      q('#missionPrint').onchange = e => {
        if (session !== s || s.revision !== revision) return;
        if (!['plain', 'letters', 'syllables'].includes(e.target.value)) return;
        wordPlayDisplay.ink = e.target.value;
        try {
          AppStorage.setItem('spotmatch-word-play-v1', JSON.stringify(wordPlayDisplay));
        } catch {}
        s.state.help = true;
        render();
        schedule();
      };
    q('#missionBack').onclick = () => {
      if (session !== s || s.revision !== revision) return;
      const id = s.courseId;
      dispose();
      skillCourse(id);
    };
    q('#missionPause').onclick = () => {
      if (session !== s || s.revision !== revision) return;
      clearTimeout(timer);
      s.state.paused = !s.state.paused;
      render();
      schedule();
    };
    q('#missionAutomatic').onchange = e => {
      if (session !== s || s.revision !== revision) return;
      CourseFlow.setAutomatic(e.target.checked);
      render();
      schedule();
    };
    q('#missionContinue')?.addEventListener('click', () => {
      if (session === s && s.revision === revision) next();
    });
    StudioExtraMissions.bind({ state: s.state, act, clicks, drag });
    clicks('[data-mission-tool]', el => act({ type: 'select', value: el.dataset.missionTool }));
    q('#missionShowMe')?.addEventListener('click', () => {
      if (okay()) act({ type: 'demo' });
    });
    clicks('#missionJob', () => {
      if (s.state.selected) act({ type: 'use', value: s.state.selected });
      else act({ type: 'hint', value: 'Choose a tool, then use it on the job.' });
    });
    drag('[data-mission-tool]', '#missionJob', el => act({ type: 'use', value: el.dataset.missionTool }));
    clicks('#missionObject', () => act({ type: 'select', value: core.task(s.state).object }));
    clicks('[data-mission-place]', el => {
      if (s.state.selected) act({ type: 'place', value: el.dataset.missionPlace });
      else act({ type: 'hint', value: 'Choose the object first, then its position.' });
    });
    drag('#missionObject', '[data-mission-place]', (el, t) =>
      act({ type: 'place', value: t.dataset.missionPlace })
    );
    clicks('#missionModel', () => act({ type: 'model' }));
    clicks('[data-mission-parcel]', el => act({ type: 'select', value: el.dataset.missionParcel }));
    clicks('#missionVan', () => {
      if (s.state.selected) act({ type: 'load', value: s.state.selected });
    });
    drag('[data-mission-parcel]', '#missionVan', el =>
      act({ type: 'load', value: el.dataset.missionParcel })
    );
    clicks('[data-mission-stop]', el => act({ type: 'drive', value: +el.dataset.missionStop }));
    drag('#missionVan', '[data-mission-stop]', (el, t) =>
      act({ type: 'drive', value: +t.dataset.missionStop })
    );
    clicks('[data-mission-loaded]', el => act({ type: 'select', value: el.dataset.missionLoaded }));
    clicks('#missionUnload', () => {
      if (s.state.selected) act({ type: 'deliver', value: s.state.selected, stop: s.state.position });
      else act({ type: 'hint', value: 'Choose a loaded parcel first, then give it to this stop.' });
    });
    drag('[data-mission-loaded]', '[data-mission-stop]', (el, t) =>
      act({ type: 'deliver', value: el.dataset.missionLoaded, stop: +t.dataset.missionStop })
    );
  }
  return {
    start,
    dispose,
    spaceArt,
    toolArt,
    cover: key =>
      StudioExtraMissions.cover(key) ||
      (key === 'route'
        ? van()
        : key === 'space'
          ? spaceArt(core.create('space'))
          : toolArt(core.create('tools'))),
    get state() {
      return session?.state;
    },
    get timer() {
      return timer;
    }
  };
})();
