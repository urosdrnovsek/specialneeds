// Built by scripts/build-classic.cjs from src/classic/core/router.js. Do not edit.
var AppRouter = (() => {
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

  // src/classic/core/router.js
  var router_exports = {};
  __export(router_exports, {
    default: () => router_default
  });
  var AppRouter = (() => {
    let resolver = null;
    let last = null;
    let started = false;
    let settled = null;
    let pending = false;
    const baseTitle = document.title;
    const current = () => location.pathname + location.search + location.hash;
    const opened = current();
    for (const method of ['pushState', 'replaceState']) {
      const original = history[method].bind(history);
      history[method] = (...args) => {
        original(...args);
        last = current();
        if (started && method === 'pushState') queueSettle();
      };
    }
    function dispatch(force) {
      if (!resolver || !started) return;
      const url = current();
      if (!force && url === last) return;
      last = url;
      resolver();
      queueSettle();
    }
    function queueSettle() {
      if (pending) return;
      pending = true;
      setTimeout(settle, 0);
    }
    function visible(el) {
      return !!el && el.getClientRects().length > 0 && !el.closest('[hidden],[aria-hidden="true"]');
    }
    function settle() {
      pending = false;
      const app = document.getElementById('app');
      if (!app) return;
      const page = location.pathname + location.search + location.hash;
      const first = settled === null;
      if (page === settled) return;
      settled = page;
      const heading = [...app.querySelectorAll('h1, h2')].find(visible);
      const name = heading ? heading.innerText.replace(/\s+/g, ' ').trim() : '';
      document.title = name && location.hash ? name + ' · Spot & Match' : baseTitle;
      if (first) return;
      const active = document.activeElement;
      const placed = active && active !== document.body && active !== app && app.contains(active);
      if (!placed) {
        const target = heading || app;
        if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }
      let live = document.getElementById('routeAnnouncer');
      if (!live) {
        live = document.createElement('p');
        live.id = 'routeAnnouncer';
        live.className = 'ds-sr';
        live.setAttribute('role', 'status');
        live.setAttribute('aria-live', 'polite');
        live.setAttribute('aria-atomic', 'true');
        document.body.append(live);
      }
      live.textContent = '';
      setTimeout(() => (live.textContent = name || baseTitle), 60);
    }
    addEventListener('popstate', () => dispatch(false));
    addEventListener('hashchange', () => dispatch(false));
    return {
      /** Register the function that renders the current URL. */
      setResolver(fn) {
        resolver = fn;
      },
      /** Render the URL the page was opened with. */
      start() {
        started = true;
        if (current() !== opened) history.replaceState(history.state, '', opened);
        dispatch(true);
      },
      /** Navigate to an in-app hash and render it. */
      go(hash, { replace = false } = {}) {
        if (location.hash !== hash)
          history[replace ? 'replaceState' : 'pushState'](null, '', location.pathname + hash);
        dispatch(true);
      },
      /** 'full' | 'playroom' | null — the optional legacy libraries kept for free play. */
      libraryView() {
        const view = new URLSearchParams(location.search).get('library');
        return view === 'full' || view === 'playroom' ? view : null;
      },
      /** The URL the visitor opened, before any legacy script rewrote it. */
      get opened() {
        return opened;
      },
      get started() {
        return started;
      }
    };
  })();
  var router_default = AppRouter;
  return __toCommonJS(router_exports);
})();
AppRouter = AppRouter.default;
if (typeof module !== 'undefined') module.exports = AppRouter;
