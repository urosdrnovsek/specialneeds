'use strict';
// Shared page shell, loaded last. It does not change any engine's state: it only marks the
// current screen type on <body> (for the design-system layout), adds a skip link, and
// labels the duplicate course exit so the course bar's "Finish for now" is the single exit.
const DesignShell = (() => {
  const app = document.getElementById('app');
  const exitIds = [
    '#back',
    '#readingBack',
    '#vocabPlayBack',
    '#worldBack',
    '#prBack',
    '#learningBack',
    '#senBack',
    '#focusBack',
    '#calmBack'
  ];
  let queued = false;
  function skipLink() {
    if (document.querySelector('.ds-skip')) return;
    const a = document.createElement('a');
    a.className = 'ds-skip';
    a.href = '#app';
    a.textContent = 'Skip to content';
    a.onclick = e => {
      e.preventDefault();
      app.setAttribute('tabindex', '-1');
      app.focus({ preventScroll: false });
    };
    document.body.prepend(a);
  }
  function update() {
    queued = false;
    const inCourse = !!app.querySelector('#courseFlowBar');
    const playing =
      inCourse ||
      !!app.querySelector('.game-wrap,.pr-play,.reading-play,.calm-play,.studio-mission,.studio-offline');
    document.body.classList.toggle('ds-playing', playing);
    playMode(playing);
    document.body.classList.toggle('ds-in-course', inCourse);
    libraryMode();
    app.querySelectorAll('.ds-dup-exit').forEach(b => {
      if (!inCourse) b.classList.remove('ds-dup-exit');
    });
    if (inCourse) {
      for (const id of exitIds)
        app.querySelectorAll(id).forEach(b => {
          if (/Back to the course/.test(b.textContent)) b.classList.add('ds-dup-exit');
        });
      app.querySelectorAll('.play-top>.back').forEach(b => {
        if (b.textContent.trim() === '← Back to the course') b.classList.add('ds-dup-exit');
      });
      gatherAdultNotes();
    }
  }
  // One adult panel per play screen. The course's "Why we're playing" card (#coursePurpose) stays
  // visible as one short sentence; every other adult block that engines scatter around the game
  // (tips, teaching notes, observation forms, course context) is moved into that card as a
  // collapsed row. Nodes are moved, not copied, so their controls and handlers keep working.
  const adultSelectors =
    '.quiet-notes, .reading-grownup, .skill-session-context, .learning-note, .pr-grownup-tip';
  function gatherAdultNotes() {
    const panel = app.querySelector('#coursePurpose');
    if (!panel) return;
    panel.classList.add('ds-adult-panel');
    panel.setAttribute('aria-label', 'For the grown-up');
    for (const node of app.querySelectorAll(adultSelectors)) {
      if (panel.contains(node) || node.closest('.completion-card, .reading-complete')) continue;
      if (node.tagName === 'DETAILS' && !node.open) node.removeAttribute('open');
      panel.append(node);
    }
  }
  // The optional legacy libraries (?library=full, ?library=playroom) keep their own navigation,
  // plus a clear way back to the main app.
  function libraryMode() {
    const on = typeof prLibraryMode !== 'undefined' && (prLibraryMode || skillFreePlay);
    document.body.classList.toggle('ds-library', on);
    // Free play keeps the main five-tab header, with Free play marked, so it feels like the same app.
    const opened = typeof AppRouter !== 'undefined' && AppRouter.opened ? AppRouter.opened : location.search;
    const freePlay = /[?&]library=playroom\b/.test(location.search) || /[?&]library=playroom\b/.test(opened);
    document.body.classList.toggle('ds-free-play', on && freePlay);
    const mainNav = document.getElementById('studioNav');
    if (on && freePlay && mainNav) {
      for (const a of mainNav.querySelectorAll('a')) {
        const href = a.getAttribute('href');
        if (href.startsWith('#')) {
          a.href = location.pathname + href;
          a.onclick = null;
        }
        if (href.includes('library=playroom')) a.setAttribute('aria-current', 'page');
        else a.removeAttribute('aria-current');
      }
    }
    let back = document.getElementById('dsMainApp');
    if (on && freePlay) {
      back?.remove();
      return;
    }
    if (on && !back) {
      back = document.createElement('a');
      back.id = 'dsMainApp';
      back.className = 'ds-main-app';
      back.href = location.pathname + '#support';
      back.textContent = '← Main app';
      document.querySelector('header')?.append(back);
    } else if (!on && back) back.remove();
  }
  // Play mode: while a game or course activity is on screen, the page shows only the task, its
  // progress, Help, Pause and Finish. The main navigation, settings and the teaching notes sit
  // behind one clearly labelled adult control in the header, so a child sees a calm play screen.
  let adultOpen = false;
  function playMode(playing) {
    document.body.classList.toggle('ds-adult-open', playing && adultOpen);
    let button = document.getElementById('dsAdultToggle');
    if (!playing) {
      button?.remove();
      adultOpen = false;
      return;
    }
    if (!button) {
      button = document.createElement('button');
      button.type = 'button';
      button.id = 'dsAdultToggle';
      button.className = 'ds-adult-toggle';
      button.onclick = () => {
        adultOpen = !adultOpen;
        update();
        if (adultOpen) {
          const notes = app.querySelector(ADULT_NOTES);
          notes?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        }
      };
      document.querySelector('header')?.append(button);
    }
    const label = adultOpen ? 'Hide grown-up notes' : 'For the grown-up';
    if (button.textContent !== label) button.textContent = label;
    button.setAttribute('aria-expanded', String(adultOpen));
  }
  const ADULT_NOTES = '#coursePurpose, .wq-support, #studioPurpose, .mission-adult';
  function refresh() {
    if (!queued) {
      queued = true;
      queueMicrotask(update);
    }
  }
  skipLink();
  new MutationObserver(refresh).observe(app, { childList: true, subtree: true, characterData: true });
  addEventListener('hashchange', refresh);
  update();
  return {
    refresh,
    get adultOpen() {
      return adultOpen;
    }
  };
})();
