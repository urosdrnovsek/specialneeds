'use strict';
// Dated visit history for course activities, and the short session review an adult sees after
// finishing. Each visit keeps its date, the activity's authored version, whether the activity was
// started or completed on the device, which teaching supports helped understanding, which help
// with the device was given (kept separate), and whether the off-screen example was tried.
// Nothing here measures mastery: device actions show practice, not learning.
// Stored in skillNotes[courseId].visits[stableActivityId] (spotmatch-course-notes-v1, via skillSave).
const StudioVisits = (() => {
  // The option lists are fixed (no free text); AppStorage validates stored visits against them.
  const TASK = [
    ['modelled', 'Showed it first'],
    ['pointed', 'Pointed or gestured'],
    ['repeated', 'Said it again'],
    ['fewer', 'Fewer choices'],
    ['aac', 'Pictures, sign or AAC'],
    ['real', 'Used a real object']
  ];
  const DEVICE = [
    ['steadied', 'Held or steadied the device'],
    ['moved', 'Moved objects for the child'],
    ['access', 'Switch, keyboard or other access']
  ];
  const LIMIT = 60;
  const esc = s => senEscape(String(s ?? ''));
  function today() {
    const d = new Date();
    return (
      d.getFullYear() +
      '-' +
      String(d.getMonth() + 1).padStart(2, '0') +
      '-' +
      String(d.getDate()).padStart(2, '0')
    );
  }
  function shortDate(date) {
    const [y, m, d] = date.split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
  }
  function course(id) {
    try {
      return skillCourseGet(id)?.course || null;
    } catch {
      return null;
    }
  }
  function key(c, index) {
    return StudioCore.activityId(c.activities[index], index);
  }
  function version(c, index) {
    return c.activities[index].version || c.version || 1;
  }
  function history(courseId, index) {
    const c = course(courseId);
    if (!c || !c.activities[index]) return [];
    const list = skillNotes[courseId]?.visits?.[key(c, index)];
    return Array.isArray(list) ? list : [];
  }
  // Add or update today's visit for one activity. Status only moves forward (started → completed).
  function record(courseId, index, patch = {}) {
    const c = course(courseId);
    if (!c || !Number.isInteger(index) || !c.activities[index]) return null;
    skillNotes[courseId] ??= {};
    const n = skillNotes[courseId];
    n.visits ??= {};
    const k = key(c, index),
      v = version(c, index),
      date = today();
    const list = (n.visits[k] ??= []);
    let visit = list.find(x => x.date === date && x.version === v);
    if (!visit) {
      visit = { date, version: v, status: 'started' };
      list.push(visit);
      if (list.length > LIMIT) list.splice(0, list.length - LIMIT);
    }
    if (patch.status === 'completed') visit.status = 'completed';
    for (const f of ['task', 'device'])
      if (Array.isArray(patch[f])) {
        if (patch[f].length) visit[f] = [...new Set(patch[f])];
        else delete visit[f];
      }
    if (['yes', 'not-yet'].includes(patch.transfer)) visit.transfer = patch.transfer;
    if (patch.transfer === null) delete visit.transfer;
    if (typeof patch.revisit === 'boolean') {
      if (patch.revisit) visit.revisit = true;
      else delete visit.revisit;
    }
    skillSave();
    return visit;
  }
  const started = (courseId, index) => record(courseId, index);
  const completed = (courseId, index) => record(courseId, index, { status: 'completed' });
  // The activities touched on the latest day that has any visit in this course.
  function lastSession(courseId) {
    const c = course(courseId);
    if (!c) return null;
    let date = null;
    c.activities.forEach((a, i) => {
      for (const v of history(courseId, i)) if (!date || v.date > date) date = v.date;
    });
    if (!date) return null;
    const items = [];
    c.activities.forEach((a, i) => {
      const visit = history(courseId, i).find(v => v.date === date && v.version === version(c, i));
      if (visit) items.push({ index: i, activity: a, visit });
    });
    return { date, today: date === today(), items };
  }
  const label = (list, ids) => ids.map(id => list.find(([k]) => k === id)?.[1]).filter(Boolean);
  // A plain-language summary of one activity's history, e.g. "On 3 visits (2 Dec – 8 Dec): completed
  // twice. Showed it first helped on 2 visits. The real-world example was tried on 8 Dec."
  function describe(courseId, index) {
    const list = history(courseId, index);
    if (!list.length) return '';
    const done = list.filter(v => v.status === 'completed').length,
      parts = [
        'On ' +
          (list.length === 1 ? '1 visit' : list.length + ' visits') +
          ' (' +
          shortDate(list[0].date) +
          (list.length > 1 ? ' – ' + shortDate(list[list.length - 1].date) : '') +
          '): ' +
          (done
            ? 'finished on the device ' + (done === 1 ? 'once' : done + ' times')
            : 'started, not finished') +
          '.'
      ];
    const counts = {};
    for (const v of list) for (const t of v.task || []) counts[t] = (counts[t] || 0) + 1;
    const helped = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    if (helped.length)
      parts.push(
        'What helped: ' +
          helped.map(([t, n]) => label(TASK, [t])[0] + (list.length > 1 ? ' (' + n + ')' : '')).join(', ') +
          '.'
      );
    const device = [...new Set(list.flatMap(v => v.device || []))];
    if (device.length) parts.push('Help with the device: ' + label(DEVICE, device).join(', ') + '.');
    const tried = list.filter(v => v.transfer === 'yes');
    if (tried.length)
      parts.push('The real-world example was tried on ' + tried.map(v => shortDate(v.date)).join(', ') + '.');
    return parts.join(' ');
  }
  function transferText(a, c) {
    return a.transfer || c.home || '';
  }
  // The session review: what was tried today, which supports helped, whether the real-world example
  // was tried, and what to revisit. Saved choices stay visible when the adult comes back.
  function review(courseId, { onSaved } = {}) {
    const c = course(courseId),
      s = lastSession(courseId);
    if (!c || !s) return '';
    const first = s.items[0]?.visit || {};
    const chips = (name, list, chosen) =>
      list
        .map(
          ([id, text]) =>
            '<label class="sv-chip"><input type="checkbox" name="' +
            name +
            '" value="' +
            id +
            '" ' +
            (chosen.includes(id) ? 'checked' : '') +
            '> ' +
            esc(text) +
            '</label>'
        )
        .join('');
    const union = f => [...new Set(s.items.flatMap(x => x.visit[f] || []))];
    return (
      '<section class="sv-review" id="sessionReview" aria-labelledby="sessionReviewTitle" tabindex="-1"><h2 id="sessionReviewTitle">' +
      (s.today ? 'Today’s session' : 'Last session · ' + esc(shortDate(s.date))) +
      '</h2><p class="sv-help">A quick note for next time. It records what you saw, not a score.</p><ul class="sv-list">' +
      s.items
        .map(
          ({ index, activity, visit }) =>
            '<li><b>' +
            esc(skillTitle(activity)) +
            '</b> <span class="sv-status sv-' +
            visit.status +
            '">' +
            (visit.status === 'completed' ? 'Finished on the device' : 'Started') +
            '</span>' +
            (transferText(activity, c)
              ? '<p class="sv-transfer"><b>Try it away from the screen:</b> ' +
                esc(transferText(activity, c)) +
                '</p><fieldset class="sv-tried"><legend>Tried the real-world example?</legend>' +
                [
                  ['yes', 'We tried it'],
                  ['not-yet', 'Not yet']
                ]
                  .map(
                    ([v, t]) =>
                      '<label class="sv-chip"><input type="radio" name="transfer-' +
                      index +
                      '" value="' +
                      v +
                      '" ' +
                      (visit.transfer === v ? 'checked' : '') +
                      '> ' +
                      t +
                      '</label>'
                  )
                  .join('') +
                '</fieldset>'
              : '') +
            '<label class="sv-chip sv-revisit"><input type="checkbox" name="revisit" value="' +
            index +
            '" ' +
            (visit.revisit ? 'checked' : '') +
            '> Revisit next time</label></li>'
        )
        .join('') +
      '</ul><fieldset><legend>What helped the child understand the task?</legend><div class="sv-chips">' +
      chips('task', TASK, union('task')) +
      '</div></fieldset><fieldset><legend>Help with using the device (kept separate)</legend><div class="sv-chips">' +
      chips('device', DEVICE, union('device')) +
      '</div></fieldset><button class="primary" id="sessionReviewSave" type="button">Save note</button><p class="sv-saved" role="status">' +
      (first.task || first.device || first.transfer ? 'Saved on this device.' : '') +
      '</p></section>'
    );
  }
  function bindReview(root, courseId, onSaved) {
    const form = root.querySelector('#sessionReview');
    if (!form) return;
    form.querySelector('#sessionReviewSave').onclick = () => {
      const s = lastSession(courseId);
      if (!s) return;
      const pick = name => [...form.querySelectorAll('input[name="' + name + '"]:checked')].map(i => i.value);
      const task = pick('task'),
        device = pick('device'),
        revisit = pick('revisit').map(Number);
      for (const { index } of s.items) {
        const tried = form.querySelector('input[name="transfer-' + index + '"]:checked')?.value || null;
        // A review from an earlier day updates that day's visits, not today's.
        const c = course(courseId),
          visit = history(courseId, index).find(v => v.date === s.date && v.version === version(c, index));
        if (!visit) continue;
        if (task.length) visit.task = task;
        else delete visit.task;
        if (device.length) visit.device = device;
        else delete visit.device;
        if (tried) visit.transfer = tried;
        if (revisit.includes(index)) visit.revisit = true;
        else delete visit.revisit;
      }
      skillSave();
      form.querySelector('.sv-saved').textContent = 'Saved on this device.';
      onSaved?.();
    };
  }
  // Where to go next in a course, kept as three separate choices:
  //  resume — the activity opened last, if it was not finished on the device;
  //  next   — the first activity not yet finished (and not the one to resume);
  //  repeat — the activity finished most recently.
  // "Started" (opened, not finished) is counted separately from "finished on the device".
  function plan(courseId) {
    const c = course(courseId);
    if (!c) return null;
    let recent = null;
    try {
      recent = JSON.parse(AppStorage.getItem('spotmatch-last-course-v1') || 'null');
    } catch {}
    const done = c.activities.map((a, i) => skillExplored(a, courseId, i)),
      began = c.activities.map((a, i) => !done[i] && history(courseId, i).length > 0);
    let resume =
      recent?.courseId === courseId && Number.isInteger(recent.index) && c.activities[recent.index]
        ? recent.index
        : null;
    if (resume !== null && done[resume]) resume = null;
    let next = done.findIndex((d, i) => !d && i !== resume);
    if (next < 0) next = null;
    let repeat = null,
      latest = '';
    c.activities.forEach((a, i) => {
      if (!done[i]) return;
      const last = history(courseId, i)
        .filter(v => v.status === 'completed')
        .pop();
      if (last && last.date >= latest) {
        latest = last.date;
        repeat = i;
      }
    });
    return {
      course: c,
      resume,
      next,
      repeat,
      completed: done.filter(Boolean).length,
      started: began.filter(Boolean).length,
      done,
      began
    };
  }
  function counts(p) {
    return (
      p.completed +
      ' finished on the device' +
      (p.started ? ' · ' + p.started + ' started' : '') +
      ' · ' +
      p.course.activities.length +
      ' in all'
    );
  }
  // Up to three buttons; each says plainly what it opens.
  function actions(courseId) {
    const p = plan(courseId);
    if (!p) return '';
    const b = (kind, i, text, cls) =>
      '<button type="button" class="' +
      cls +
      '" data-visit-launch="' +
      esc(courseId) +
      ':' +
      i +
      '" data-visit-kind="' +
      kind +
      '">' +
      text +
      ' <b>' +
      esc(skillTitle(p.course.activities[i])) +
      '</b> <small>(activity ' +
      (i + 1) +
      ')</small></button>';
    return (
      '<div class="sv-actions">' +
      (p.resume !== null ? b('resume', p.resume, 'Resume:', 'primary') : '') +
      (p.next !== null
        ? b('next', p.next, 'Next not yet finished:', p.resume !== null ? 'secondary' : 'primary')
        : '') +
      (p.repeat !== null ? b('repeat', p.repeat, 'Repeat:', 'secondary') : '') +
      '</div>'
    );
  }
  function bindActions(root) {
    root.querySelectorAll('[data-visit-launch]').forEach(el => {
      el.onclick = e => {
        e.preventDefault();
        const [id, i] = el.dataset.visitLaunch.split(':');
        skillLaunch(id, +i);
      };
    });
  }
  // A compact preparation card shown before an activity starts from the course page: the goal,
  // what to have ready, what to model first, supports, the everyday example and earlier visits.
  // The adult starts when ready; Back returns focus to the activity they chose.
  function prep(courseId, index, opener) {
    const c = course(courseId),
      a = c?.activities[index];
    if (!a) return;
    close();
    const title = a.title || skillTitle(a),
      game =
        a.engine !== 'offline' && a.engine !== 'mission' && a.title ? skillTitle({ ...a, title: '' }) : '',
      need = [
        a.engine === 'offline' ? 'Away from the screen' : 'The device, with sound if you use it',
        a.pictures?.length ? 'Real objects or picture cards: ' + a.pictures.join(', ') : '',
        c.props || ''
      ].filter(Boolean),
      seen = describe(courseId, index),
      row = (label, text) =>
        text ? '<div class="sv-prep-row"><dt>' + label + '</dt><dd>' + text + '</dd></div>' : '';
    const box = document.createElement('section');
    box.id = 'prepCard';
    box.className = 'up-next sv-prep';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-labelledby', 'prepTitle');
    box.innerHTML =
      '<div class="up-next-card sv-prep-card"><p class="sv-prep-eyebrow">Activity ' +
      (index + 1) +
      ' of ' +
      c.activities.length +
      ' · Before you start</p><h2 id="prepTitle">' +
      esc(title) +
      '</h2>' +
      (game && game !== title ? '<p class="ds-game-name">Game: ' + esc(game) + '</p>' : '') +
      '<dl>' +
      row('Goal', esc(a.purpose || a.invitation || c.goal)) +
      row('Have ready', need.map(esc).join(' · ')) +
      row('Model first', esc(a.adultModel || '')) +
      row(
        'If it is hard',
        (a.adaptations || []).length
          ? '<ul>' + a.adaptations.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>'
          : ''
      ) +
      row(
        'Spellings',
        a.engine === 'reading' && typeof ReadingSequence !== 'undefined'
          ? esc(
              a.practiceSet && ReadingSequence.pool(a.practiceSet.set)
                ? 'Words are chosen from the spellings ticked as taught.'
                : ReadingSequence.summary(a.gameItems || [])
            ) + ' <a href="#spellings">Reading sequence →</a>'
          : ''
      ) +
      row('Then in everyday life', esc(a.transfer || '')) +
      row('Earlier visits', esc(seen)) +
      '</dl><div class="up-next-actions"><button type="button" class="primary" id="prepStart">Start <span aria-hidden="true">→</span></button><button type="button" class="secondary" id="prepBack">Back</button></div></div>';
    const app = document.getElementById('app');
    for (const el of app.children) el.setAttribute('inert', '');
    app.prepend(box);
    function close() {
      const old = document.getElementById('prepCard');
      if (!old) return;
      old.remove();
      for (const el of document.getElementById('app').children) el.removeAttribute('inert');
    }
    box.querySelector('#prepStart').onclick = () => {
      close();
      skillLaunch(courseId, index);
    };
    box.querySelector('#prepBack').onclick = () => {
      close();
      opener?.focus();
    };
    box.addEventListener('keydown', e => {
      if (e.key === 'Escape') box.querySelector('#prepBack').click();
    });
    box.querySelector('#prepStart').focus();
  }
  return {
    prep,
    plan,
    counts,
    actions,
    bindActions,
    TASK,
    DEVICE,
    today,
    history,
    record,
    started,
    completed,
    lastSession,
    describe,
    review,
    bindReview
  };
})();

// Every course launch records a dated "started" visit, and an automatic move from a finished
// activity to the next one shows the "Up next" card. Loaded after studio.js, so this wraps the
// final launcher used by every engine.
(() => {
  const launch = skillLaunch;
  skillLaunch = function (id, index) {
    const from = skillContext && skillContext.courseId === id ? skillContext.index : null;
    const result = launch(id, index);
    try {
      StudioVisits.started(id, index);
    } catch {}
    if (Number.isInteger(from) && from === index - 1) UpNext.show(id, from, index);
    return result;
  };
})();

// One name per activity: a pilot course lists "Adult blend-and-build", so its game screen shows the
// same heading, with the game's own name underneath ("Game: The picture-fish pond").
(() => {
  const app = document.getElementById('app');
  let queued = false;
  function rename() {
    queued = false;
    if (!skillContext || !Number.isInteger(skillContext.index)) return;
    let c;
    try {
      c = skillCourseGet(skillContext.courseId).course;
    } catch {
      return;
    }
    const a = c?.activities?.[skillContext.index];
    if (!c?.pilot || !a?.title || ['offline', 'mission'].includes(a.engine)) return;
    const h = app.querySelector(
      '.reading-play > h1, .vocabulary-play h1, .purposeful-play > h1, .game-wrap > h1, .world-play h1'
    );
    if (!h || h.textContent === a.title) return;
    const game = h.textContent.trim();
    const plain = t =>
      t
        .toLowerCase()
        .replace(/^the\s+/, '')
        .replace(/[^a-z0-9]+/g, ' ')
        .trim();
    if (plain(game) === plain(a.title)) return; // already the same name
    h.textContent = a.title;
    let sub = h.nextElementSibling;
    if (!sub?.classList.contains('ds-game-name')) {
      sub = document.createElement('p');
      sub.className = 'ds-game-name';
      h.after(sub);
    }
    sub.textContent = 'Game: ' + game;
  }
  new MutationObserver(() => {
    if (!queued) {
      queued = true;
      queueMicrotask(rename);
    }
  }).observe(app, { childList: true, subtree: true });
})();
