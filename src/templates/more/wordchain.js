// Wizard word chain (reading): a wizard's spell turns one thing into another by changing one sound in
// its word: cat → hat → mat. The child sees the next picture, works out which sound changes, and puts
// the right letter tile into that place (tap a tile, then the letter it replaces, or drag it). Only
// then does the picture change. Changing one letter at a time and reading each new word is the core
// of Word Building, which focused poor readers' attention on every letter of a word (McCandliss, Beck,
// Sandak & Perfetti, 2003). Ages 3–5 change the first sound; 5–8 any sound, with sh and ch; 8–12 add and
// take away a magic e and change vowel spellings.
import { tr } from '../../core/i18n.js';
import { html, raw } from '../../core/html.js';
import { pickTarget } from '../../engine/session.js';
import { rng } from '../../core/util.js';
import { tile } from '../../art/tokens.js';

const O = '#2e3a3f';
// Each chain is a list of words split into the chunks that go into the slots ('' is an empty slot).
export const CHAINS = {
  cat: ['c a t', 'h a t', 'm a t'],
  pan: ['p a n', 'f a n', 'v a n'],
  hen: ['h e n', 'p e n', 't e n'],
  pin: ['p i n', 'b i n', 't i n'],
  bus: ['b u s', 'b u g', 'm u g', 'h u g'],
  pen: ['p i n', 'p a n', 'p e n', 'h e n'],
  ship: ['sh i p', 'sh o p', 'ch o p', 'ch i p'],
  log: ['l o g', 'd o g', 'd i g', 'p i g'],
  net: ['n e t', 'n u t', 'h u t', 'h a t'],
  tap: ['t a p _', 't a p e', 'c a p e', 'c a p _'],
  cub: ['c u b _', 'c u b e', 't u b e', 't u b _'],
  not: ['n o t _', 'n o t e', 'n o s e', 'r o s e'],
  pail: ['p ai l', 'n ai l', 'm ai l', 's ai l'],
  coat: ['c oa t', 'b oa t', 'g oa t', 'g oa l']
};
// A picture for every word: a picture-library id, or an emoji.
export const PICS = {
  cat: '🐱',
  hat: 'hat',
  mat: 'mat',
  pan: 'pan',
  fan: 'fan',
  van: '🚐',
  hen: '🐔',
  pen: 'pen',
  ten: '🔟',
  pin: '📌',
  bin: 'bin',
  tin: '🥫',
  bus: 'bus',
  bug: '🐛',
  mug: 'mug',
  hug: '🫂',
  ship: 'ship',
  shop: '🏪',
  chop: '🪓',
  chip: '🍟',
  log: 'log',
  dog: '🐶',
  dig: '⛏️',
  pig: '🐷',
  net: 'net',
  nut: '🥜',
  hut: '🛖',
  tap: 'tap',
  tape: 'tape',
  cape: '🦸',
  cap: '🧢',
  cub: '🐻',
  cube: 'cube',
  tube: '🧴',
  tub: 'tub',
  not: '🚫',
  note: '🎵',
  nose: '👃',
  rose: 'rose',
  pail: '🪣',
  nail: 'nail',
  mail: '✉️',
  sail: 'sail',
  coat: 'coat',
  boat: 'boat',
  goat: '🐐',
  goal: 'goal'
};
const POOL = ['b', 'c', 'd', 'f', 'g', 'h', 'l', 'm', 'n', 'p', 'r', 's', 't', 'w', 'a', 'e', 'i', 'o', 'u'];
export const parse = w => w.split(' ').map(c => (c === '_' ? '' : c));
export const word = chunks => chunks.join('');
/** Where two words differ: the one slot that changes, or -1 if more than one does. */
export function change(a, b) {
  const diff = a.map((c, i) => (c !== b[i] ? i : -1)).filter(i => i >= 0);
  return diff.length === 1 ? diff[0] : -1;
}

export const icon = `<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M14 54L32 8L50 54Z" fill="#7c5cbf" stroke="${O}" stroke-width="3"/><circle cx="32" cy="30" r="3" fill="#ffd166"/><circle cx="25" cy="44" r="2.5" fill="#ffd166"/><circle cx="40" cy="42" r="2.5" fill="#ffd166"/><path d="M8 54H56" stroke="${O}" stroke-width="3" stroke-linecap="round"/></svg>`;

export default {
  id: 'wordchain',
  icon,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const chain = (CHAINS[target] || CHAINS.cat).map(parse);
    const r = rng(seed + round * 61);
    return {
      target,
      chain,
      at: 0,
      now: [...chain[0]],
      held: null,
      tiles: tilesFor(chain, 0, r, state.child.calm),
      r: seed + round
    };
  },
  say(t) {
    const next = word(t.chain[t.at + 1] || []);
    if (!next) return tr('The spell is finished!');
    if (t.held) return t.held === '✕' ? tr('Which letter goes away?') : tr`Where does “${t.held}” go?`;
    return tr`The wizard wants to make: ${next}. Which sound changes? Put the new letter in its place.`;
  },
  model(t) {
    const a = t.chain[t.at],
      b = t.chain[t.at + 1];
    if (!b) return '';
    const i = change(a, b);
    if (!a[i]) return tr`${word(a)} becomes ${word(b)}: add “${b[i]}” at the end.`;
    if (!b[i]) return tr`${word(a)} becomes ${word(b)}: take away the “${a[i]}”.`;
    return tr`${word(a)} becomes ${word(b)}: change “${a[i]}” to “${b[i]}”.`;
  },
  cue(t) {
    const a = t.chain[t.at],
      b = t.chain[t.at + 1];
    if (!b) return '';
    const i = change(a, b);
    const need = b[i] || '✕';
    return t.held === need ? `[data-act="slot"][data-arg="${i}"]` : `[data-act="letter"][data-arg="${need}"]`;
  },
  view(t, st) {
    const next = t.chain[t.at + 1];
    const done = !next;
    return html`<div class="chain">
      <div class="chain-stage">
        <div class="chain-now" role="img" aria-label="${tr`Now: ${word(t.now)}`}">
          <span class="chain-pic ${t.poof ? 'poof' : ''}">${raw(tile(PICS[word(t.now)], 'chain-big'))}</span>
          <span class="chain-wizard" aria-hidden="true">🧙</span>
        </div>
        ${done
          ? ''
          : html`<div class="chain-next" role="img" aria-label="${tr`Make: ${word(next)}`}">
              <small>${tr`Make`}</small>${raw(tile(PICS[word(next)], 'lg'))}
            </div>`}
      </div>
      <div class="chain-word" role="group" aria-label="${tr`The word: ${word(t.now)}`}">
        ${t.now.map(
          (c, i) =>
            html`<button
              class="chain-slot ${c ? '' : 'empty'} ${st.wrongId === i ? 'nope' : ''} ${t.held
                ? 'ready'
                : ''}"
              data-act="slot"
              data-arg="${i}"
              data-drop="slot${i}"
              aria-label="${c ? tr`Letter ${c}` : tr('Empty place at the end')}"
              ${done ? 'disabled' : ''}
            >
              ${c || '+'}
            </button>`
        )}
      </div>
      <div class="chain-trail" aria-label="${tr`Words so far`}">
        ${t.chain.slice(0, t.at + 1).map(w => html`<span>${raw(tile(PICS[word(w)], 'sm'))}${word(w)}</span>`)}
      </div>
      <div class="chain-tiles" role="group" aria-label="${tr`Letter tiles`}">
        ${t.tiles.map(
          c =>
            html`<button
              class="chain-tile ${t.held === c ? 'held' : ''} ${c === '✕' ? 'rub' : ''}"
              data-act="letter"
              data-arg="${c}"
              data-drag="${c}"
              aria-pressed="${t.held === c ? 'true' : 'false'}"
              aria-label="${c === '✕' ? tr('Rub out a letter') : tr('Letter ') + c}"
              ${done ? 'disabled' : ''}
            >
              ${c === '✕' ? '🧽' : c}
            </button>`
        )}
      </div>
    </div>`;
  },
  act: {
    letter(t, st, c) {
      if (!t.tiles.includes(c)) return;
      t.poof = false;
      t.held = t.held === c ? null : c;
      return 'say';
    },
    slot(t, st, i) {
      i = +i;
      const a = t.chain[t.at],
        b = t.chain[t.at + 1];
      if (!b || t.now[i] === undefined) return;
      if (!t.held) {
        st.sayNow = tr('First pick a letter tile.');
        return 'step';
      }
      const put = t.held === '✕' ? '' : t.held;
      const tryWord = t.now.map((c, j) => (j === i ? put : c));
      t.held = null;
      if (word(tryWord) !== word(b)) {
        st.wrongId = i;
        const read = tryWord.filter(Boolean).join('-');
        st.wrongSay =
          word(tryWord) === word(a)
            ? tr('That is the same word. Which sound is different?')
            : tr`That makes “${read}”. The picture is ${word(b)}: say it slowly.`;
        return 'wrong';
      }
      t.at++;
      t.now = [...b];
      t.poof = true;
      if (!t.chain[t.at + 1]) {
        st.sayNow = tr`Poof! ${word(b)}!`;
        return 'right';
      }
      t.tiles = tilesFor(t.chain, t.at, rng(t.r + t.at * 7), false);
      st.sayNow = tr`Poof! ${word(b)}!`;
      return 'step';
    }
  },
  drop(t, st, drag, drop) {
    if (!/^slot\d$/.test(drop) || !t.tiles.includes(drag)) return;
    t.held = drag;
    return this.act.slot(t, st, drop.slice(4));
  },
  linger: () => 600,
  praise: t => tr`The spell worked: ${t.chain.map(word).join(' → ')}.`
};

/** Tiles for one change: the new letter (or the rubber), and letters that would not make the word. */
function tilesFor(chain, at, r, calm) {
  const a = chain[at],
    b = chain[at + 1];
  const i = change(a, b);
  const need = b[i] || '✕';
  const vowel = /^[aeiou]/.test(need) && need.length <= 2;
  const others = r
    .shuffle(POOL.filter(c => c !== need && c !== a[i] && /^[aeiou]$/.test(c) === vowel))
    .slice(0, calm ? 1 : 2);
  if (need === '✕' || !b[i]) others.splice(0, 1, 'e');
  if (need === 'e') others.splice(0, 1, '✕');
  return r.shuffle([...new Set([need, ...others])]);
}
