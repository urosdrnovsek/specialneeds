// The single application router.
//
// Before this file, three separate listeners (legacy skill library popstate, Studio popstate and
// Studio hashchange) each re-rendered the page, so one Back press could render up to three times,
// and the legacy startup restore could overwrite Studio routes. Now:
//  - exactly one popstate/hashchange listener exists;
//  - the same URL is never dispatched twice in a row (a hash Back fires both events);
//  - in-app pushState/replaceState calls are tracked, so Back always dispatches;
//  - one resolver (registered by Studio, loaded last) decides what to render.
const AppRouter = (() => {
  let resolver = null;
  let last = null;
  let started = false;
  let settled = null; // the page (path + hash) that focus, title and announcement were last set for
  let pending = false;
  const baseTitle = document.title;
  const current = () => location.pathname + location.search + location.hash;
  // Legacy scripts render (and sometimes rewrite the URL) while loading. Remember the URL the
  // visitor actually opened, and restore it before the first dispatch.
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
  // After every in-app page change: name the page in the document title, move keyboard focus to its
  // main heading (unless the new screen already put focus inside the page, for example on a game
  // object), and announce the page in a polite live region. Focus is not moved on the first load.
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
export default AppRouter;
