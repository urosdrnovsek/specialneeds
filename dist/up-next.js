// Built by scripts/build-classic.cjs from src/classic/core/up-next.js. Do not edit.
var UpNext = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all) __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if ((from && typeof from === 'object') || typeof from === 'function') {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, {
            get: () => from[key],
            enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
          });
    }
    return to;
  };
  var __toCommonJS = mod => __copyProps(__defProp({}, '__esModule', { value: true }), mod);

  // src/classic/core/up-next.js
  var up_next_exports = {};
  __export(up_next_exports, {
    default: () => up_next_default
  });
  var UpNext = (() => {
    const app = document.getElementById('app');
    const seconds = { auto: 4, slow: 10 };
    let pending = null,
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
      if (!wait) timer = setTimeout(close, seconds[pace] * 1e3);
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
  var up_next_default = UpNext;
  return __toCommonJS(up_next_exports);
})();
UpNext = UpNext.default;
if (typeof module !== 'undefined') module.exports = UpNext;
