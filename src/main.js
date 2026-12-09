// Spot & Match: the entrance. A small hash router:
//   #/            the welcome circle
//   #/play        today's session        #/with/<kid>   a friend's course (#/with/<kid>/<goal>: one of its games)
//   #/try/<goal>  one activity, tried by a grown-up
//   #/games       all games, for the child   #/game/<goal>  play one game (saved as practice)
//   #/grown/<tab> the grown-ups area     #/setup        first-time setup
// Older links (#course-…, ?library and the like) belong to the classic library and are sent there.
import './styles/base.css';
import './styles/entrance.css';
import './styles/play.css';
import './styles/activities.css';
import './styles/looks.css';
import './styles/fun.css';
import './styles/more.css';
import './styles/grown.css';
import { start, mount } from './core/app.js';
import { getState } from './core/store.js';
import { goalById } from './data/goals.js';
import { KIDS } from './art/children.js';
import { entranceView } from './screens/entrance.js';
import { playView } from './screens/play.js';
import { grownView, setupView } from './screens/grown.js';
import { parentGate } from './screens/gate.js';
import { gamesView } from './screens/games.js';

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
  const [, place = '', arg = '', extra = ''] = (location.hash || '#/').split('/');
  const child = getState().child;
  const grownArea = place === 'grown' || place === 'setup' || place === 'try';
  if (grownArea && child.lock && !unlocked) {
    mount(entranceView());
    history.replaceState(null, '', '#/');
    parentGate(() => {
      history.replaceState(
        null,
        '',
        location.pathname + location.search + '#/' + [place, arg].filter(Boolean).join('/')
      );
      unlocked = true;
      route();
    });
    return;
  }
  if (place === 'play') return mount(playView());
  // #/with/<kid>/<goal>: one game from a friend's list, played with that friend.
  if (place === 'with' && KIDS.some(k => k.id === arg))
    return mount(playView({ kid: arg, game: goalById(extra) ? extra : null }));
  if (place === 'try' && goalById(arg)) return mount(playView({ tryGoal: arg }));
  if (place === 'games') return mount(gamesView());
  if (place === 'game' && goalById(arg)) return mount(playView({ game: arg }));
  if (place === 'grown') {
    unlocked = true;
    return mount(grownView(arg || 'today'));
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

document.documentElement.dataset.access = getState().child.access;
start(document.getElementById('root'));
addEventListener('hashchange', route);
route();

// Offline support. Automated test browsers skip it unless the page is opened with ?sw=on.
if (
  'serviceWorker' in navigator &&
  (!navigator.webdriver || /[?&]sw=on\b/.test(location.search)) &&
  /^https?:$/.test(location.protocol)
)
  addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
