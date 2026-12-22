// Spot & Match: the entrance. A small hash router:
//   #/            the welcome circle
//   #/play        today's session        #/with/<kid>   a friend's course (#/with/<kid>/<goal>: one of its games)
//   #/try/<goal>  one activity, tried by a grown-up with this child's settings (…/demo: a demonstration)
//   #/games       all games, for the child   #/game/<goal>  play one game (saved as practice)
//   #/grown/<tab> the grown-ups area     #/setup        first-time setup
//   #/grown/goals/<goal>  the goals page, opened at that goal's word list
// Older links (#course-…, ?library and the like) belong to the classic library and are sent there.
import './styles/base.css';
import './styles/entrance.css';
import './styles/play.css';
import './styles/activities.css';
import './styles/looks.css';
import './styles/fun.css';
import './styles/more.css';
import './styles/grown.css';
import './styles/sideways.css';
import { start, mount } from './core/app.js';
import { getState } from './core/store.js';
import { goalById } from './data/goals.js';
import { KIDS } from './art/children.js';
import { entranceView } from './screens/entrance.js';
import { playView } from './screens/play.js';
import { grownView, setupView } from './screens/grown.js';
import { parentGate } from './screens/gate.js';
import { gamesView } from './screens/games.js';
import { setLang, startLang, onLangChange, lang, english, tr } from './core/i18n.js';
import { PAGE } from './data/page.js';

function legacyRedirect() {
  const { search, hash } = location;
  const legacyHash = hash && hash !== '#' && !hash.startsWith('#/');
  if (legacyHash || /[?&](library|course|studio|reading)\b/.test(search)) {
    location.replace('classic.html' + search + hash);
    return true;
  }
  return false;
}

let unlocked = false; // the grown-ups lock is asked once per visit
function route() {
  if (legacyRedirect()) return;
  const [, place = '', arg = '', extra = '', more = ''] = (location.hash || '#/').split('/');
  const child = getState().child;
  const grownArea = place === 'grown' || place === 'setup' || place === 'try';
  if (grownArea && child.lock && !unlocked) {
    mount(entranceView());
    history.replaceState(null, '', '#/');
    parentGate(() => {
      history.replaceState(
        null,
        '',
        location.pathname + location.search + '#/' + [place, arg, extra, more].filter(Boolean).join('/')
      );
      unlocked = true;
      route();
    });
    return;
  }
  if (place === 'play') return mount(playView());
  // #/with/<kid>/<goal>: one game from a friend's list, played with that friend.
  if (place === 'with' && KIDS.some(k => k.id === arg))
    return mount(playView({ kid: arg, game: goalById(extra) ? extra : null, words: more === 'library' }));
  // #/try/<goal>: a grown-up tries a game with this child's settings; #/try/<goal>/demo shows the
  // game's example content instead (clearly called a demonstration); #/try/<goal>/library tries it
  // with the library's words that fit the taught letters.
  if (place === 'try' && goalById(arg))
    return mount(playView({ tryGoal: arg, demo: extra === 'demo', words: extra === 'library' }));
  if (place === 'games') return mount(gamesView());
  // #/game/<goal>/library: the library's words that fit the taught letters, when the grown-up's own
  // list for the game is waiting for letters (chosen by the grown-up on the grown-up check).
  if (place === 'game' && goalById(arg)) return mount(playView({ game: arg, words: extra === 'library' }));
  if (place === 'grown') {
    unlocked = true;
    return mount(grownView(arg || 'today', extra));
  }
  if (place === 'setup') return mount(setupView());
  mount(entranceView());
}

// A word picture that fails to load is tried once more, then replaced by its word, so a child never sees
// a browser's broken-image mark (a question mark on iPad) in place of something they need to find.
addEventListener(
  'error',
  e => {
    const img = e.target;
    if (!(img instanceof HTMLImageElement) || !img.classList.contains('pic')) return;
    if (!img.dataset.retried) {
      img.dataset.retried = '1';
      const src = img.getAttribute('src');
      setTimeout(
        () => img.isConnected && img.setAttribute('src', src + (src.includes('?') ? '&' : '?') + 'again=1'),
        600
      );
      return;
    }
    const word = document.createElement('span');
    word.className = img.className + ' missing';
    word.textContent = img.alt;
    img.replaceWith(word);
  },
  true
);

/** The page's description and install file, in the language in use (see data/page.js). */
function describe() {
  for (const meta of document.querySelectorAll('meta[name="description"], meta[property="og:description"]'))
    meta.content = tr(PAGE.about);
  const manifest = english() ? 'manifest.webmanifest' : `manifest.${lang()}.webmanifest`;
  const link = document.querySelector('link[rel="manifest"]');
  if (link && link.getAttribute('href') !== manifest) link.setAttribute('href', manifest);
}

document.documentElement.dataset.access = getState().child.access;
start(document.getElementById('root'));
addEventListener('hashchange', route);
// The language's texts are loaded before the first screen (the page shows nothing for that moment
// rather than a flash of English). A change of language redraws the screen that is open.
setLang(startLang(getState().child.lang)).then(() => {
  describe();
  route();
  onLangChange(() => {
    describe();
    route();
  });
});

// Offline support. Automated test browsers skip it unless the page is opened with ?sw=on.
if (
  'serviceWorker' in navigator &&
  (!navigator.webdriver || /[?&]sw=on\b/.test(location.search)) &&
  /^https?:$/.test(location.protocol)
)
  addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
