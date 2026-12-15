// "Up next": when a course moves on automatically, the new activity opens behind a short card that
// says what was finished and what comes next (on the screen, or together away from it). The card
// counts down and then starts the activity; an adult can start at once, or hold the card until
// they are ready. The pace is an adult setting (Prefs.upNext): auto (default), slow, wait or off.
const UpNext = (() => {
  const app = document.getElementById('app');
  const seconds = { auto: 4, slow: 10 };
  let pending = null, // 'courseId:index' of an activity that was just finished on the device
    timer = null;
  function finished(courseId, index) {
    pending = courseId + ':' + index;
  }
  function close() {
    clearTimeout(timer);
    timer = null;
    const card = document.getElementById('upNext');
    if (!card) return;
    card.remove();
    for (const el of app.children) el.removeAttribute('inert');
    const heading = app.querySelector('h1');
    if (heading) {
      if (!heading.hasAttribute('tabindex')) heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
  }
  function line(a) {
    if (a.engine === 'offline') return 'Next we play together away from the screen, with a grown-up.';
    return 'Next is a game on the screen.';
  }
  // Called after the next activity has been drawn.
  function show(courseId, from, to) {
    const key = courseId + ':' + from;
    if (pending !== key) return;
    pending = null;
    const pace = typeof Prefs !== 'undefined' ? Prefs.get('upNext') : 'auto';
    if (pace === 'off') return;
    let c;
    try {
      c = skillCourseGet(courseId).course;
    } catch {
      return;
    }
    const done = c.activities[from],
      next = c.activities[to];
    if (!done || !next) return;
    document.getElementById('upNext')?.remove();
    const wait = !(pace in seconds);
    const card = document.createElement('section');
    card.id = 'upNext';
    card.className = 'up-next';
    card.setAttribute('role', 'dialog');
    card.setAttribute('aria-labelledby', 'upNextTitle');
    card.innerHTML =
      '<div class="up-next-card"><p class="up-next-done"><span aria-hidden="true">✓</span> ' +
      senEscape(skillTitle(done)) +
      ' finished</p><div class="up-next-art" aria-hidden="true">' +
      (next.pictures ? next.pictures.slice(0, 3).map(readingPicture).join('') : skillArt(next)) +
      '</div><h2 id="upNextTitle">Next: ' +
      senEscape(skillTitle(next)) +
      '</h2><p>' +
      line(next) +
      '</p>' +
      (wait
        ? ''
        : '<div class="up-next-timer" aria-hidden="true"><i style="animation-duration:' +
          seconds[pace] +
          's"></i></div>') +
      '<div class="up-next-actions"><button type="button" class="primary" id="upNextGo">Start now →</button>' +
      (wait ? '' : '<button type="button" class="secondary" id="upNextHold">Wait</button>') +
      '</div><p class="up-next-note">' +
      (wait ? 'Start when you are ready.' : 'Starts by itself in ' + seconds[pace] + ' seconds.') +
      '</p></div>';
    for (const el of app.children) el.setAttribute('inert', '');
    app.prepend(card);
    card.querySelector('#upNextGo').onclick = close;
    card.querySelector('#upNextHold')?.addEventListener('click', () => {
      clearTimeout(timer);
      timer = null;
      card.querySelector('.up-next-timer')?.remove();
      card.querySelector('#upNextHold').remove();
      card.querySelector('.up-next-note').textContent = 'Start when you are ready.';
      card.querySelector('#upNextGo').focus();
    });
    if (!wait) timer = setTimeout(close, seconds[pace] * 1000);
    card.querySelector('#upNextGo').focus({ preventScroll: true });
  }
  return {
    finished,
    show,
    close,
    get open() {
      return !!document.getElementById('upNext');
    }
  };
})();
export default UpNext;
