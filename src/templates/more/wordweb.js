// Spider's word web (words & meanings): a word sits in the middle of a spider's web, with a picture.
// Around it are threads for what we know about the word: what group it belongs to, where you find it,
// what you do with it, what it has. The child puts the right card on each thread (tap a card, then a
// thread, or drag it). A card that does not fit is explained (“A banana is not a vehicle”). When every
// thread has its card, the spider finishes the web and says everything the child found. Building webs
// of meaning (semantic features and categories) helped children with word-finding difficulties learn
// and find words (Ebbels et al., 2012, a randomised trial; Best et al., 2021). Ages 3–5 fill two
// threads, 5–8 three, 8–12 four, with first sound and syllables as extras.
import { tr, localize, english, word } from '../../core/i18n.js';
import { html, raw } from '../../core/html.js';
import { kept, keptTick } from '../../engine/keep.js';
import { pickTarget } from '../../engine/session.js';
import { rng } from '../../core/util.js';
import { bandStep } from '../../core/age.js';
import { tile } from '../../art/tokens.js';

const O = '#2e3a3f';
export const SPOKES = {
  group: { label: 'It is a…', pic: '🗂️' },
  where: { label: 'You find it…', pic: '📍' },
  does: { label: 'You can…', pic: '✋' },
  has: { label: 'It has…', pic: '🔍' },
  sound: { label: 'It starts with…', pic: '🔤' }
};
localize(SPOKES, '*');
// Card values: a picture and the words.
export const CARDS = {
  fruit: ['🍇', 'a fruit'],
  animal: ['🐾', 'an animal'],
  clothes: ['👕', 'clothing'],
  vehicle: ['🚦', 'a vehicle'],
  furniture: ['🛋️', 'furniture'],
  toy: ['🧸', 'a toy'],
  tool: ['🧰', 'a tool'],
  tree: ['🌳', 'on a tree'],
  farm: ['🚜', 'on a farm'],
  wardrobe: ['🚪', 'in a wardrobe'],
  road: ['🛣️', 'on the road'],
  bedroom: ['🛏️', 'in a bedroom'],
  pond: ['🌊', 'on a pond'],
  kitchen: ['🍳', 'in the kitchen'],
  park: ['🏞️', 'in the park'],
  eat: ['😋', 'eat it'],
  wear: ['🧥', 'wear it'],
  ride: ['🛞', 'ride in it'],
  sit: ['🪑', 'sit on it'],
  sleep: ['😴', 'sleep in it'],
  kick: ['⚽', 'kick it'],
  stir: ['🥄', 'stir with it'],
  feed: ['🍞', 'feed it'],
  seeds: ['🌱', 'seeds'],
  peel: ['🍌', 'a peel'],
  wheels: ['⚙️', 'wheels'],
  buttons: ['🔘', 'buttons'],
  legs: ['🦵', 'four legs'],
  feathers: ['🪶', 'feathers'],
  pillow: ['☁️', 'a pillow'],
  laces: ['🎀', 'laces'],
  handle: ['🫳', 'a handle']
};
localize(CARDS, ['#1']);
// Each word: its picture, and the right card for each thread.
// `no`: cards that are also true (or nearly) for the word, so they are never offered as the wrong one.
export const WORDS = {
  apple: {
    pic: 'apple',
    group: 'fruit',
    where: 'tree',
    does: 'eat',
    has: 'seeds',
    no: ['kitchen', 'farm', 'park']
  },
  banana: {
    pic: 'banana',
    group: 'fruit',
    where: 'kitchen',
    does: 'eat',
    has: 'peel',
    no: ['tree', 'farm', 'seeds']
  },
  car: { pic: 'car', group: 'vehicle', where: 'road', does: 'ride', has: 'wheels', no: ['handle', 'sit'] },
  coat: { pic: 'coat', group: 'clothes', where: 'wardrobe', does: 'wear', has: 'buttons', no: ['bedroom'] },
  chair: {
    pic: 'chair',
    group: 'furniture',
    where: 'kitchen',
    does: 'sit',
    has: 'legs',
    no: ['bedroom', 'park']
  },
  bed: {
    pic: 'bed',
    group: 'furniture',
    where: 'bedroom',
    does: 'sleep',
    has: 'pillow',
    no: ['sit', 'legs']
  },
  duck: {
    pic: 'duck',
    group: 'animal',
    where: 'pond',
    does: 'feed',
    has: 'feathers',
    no: ['farm', 'park', 'eat', 'legs']
  },
  ball: { pic: 'ball', group: 'toy', where: 'park', does: 'kick', has: null, no: ['bedroom', 'sit'] },
  shoe: { pic: 'shoe', group: 'clothes', where: 'wardrobe', does: 'wear', has: 'laces', no: ['bedroom'] },
  spoon: { pic: 'spoon', group: 'tool', where: 'kitchen', does: 'stir', has: 'handle', no: ['eat'] },
  bus: { pic: 'bus', group: 'vehicle', where: 'road', does: 'ride', has: 'wheels', no: ['sit', 'handle'] }
};
/** The threads a word has for an age group. */
export function spokesFor(id, step) {
  const w = WORDS[id];
  const all = ['group', 'does', 'where', 'has', 'sound'].filter(s => (s === 'sound' ? english() : w[s]));
  return all.slice(0, [2, 3, 4][step]);
}
/** Whether a card is the kind that goes on a thread (“on a farm” answers “You find it…”, “a peel” does not). */
const suits = (c, s) =>
  s === 'sound'
    ? c.startsWith('sound:')
    : (s === 'where' && c === 'farm') || Object.values(WORDS).some(w => w[s] === c);
const right = (id, s) => (s === 'sound' ? 'sound:' + id[0] : WORDS[id][s]);
const cardPic = c => (c.startsWith('sound:') ? '🔤' : CARDS[c][0]);
/** “a car”, “an apple”. */
const cap = s => s[0].toUpperCase() + s.slice(1);
const an = w => (/^[aeiou]/.test(w) ? tr('an ') : 'a ') + w;
/** The word with its article in English (“an apple”), and the translated picture name otherwise. */
const aWord = id => (english() ? an(id) : word(id, id));
const cardText = c => (c.startsWith('sound:') ? `“${c.slice(6)}”` : CARDS[c][1]);

export const icon = `<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M32 4V60M4 32H60M12 12L52 52M52 12L12 52" stroke="${O}" stroke-width="2"/><circle cx="32" cy="32" r="9" fill="none" stroke="${O}" stroke-width="2"/><circle cx="32" cy="32" r="18" fill="none" stroke="${O}" stroke-width="2"/><circle cx="32" cy="32" r="27" fill="none" stroke="${O}" stroke-width="2"/><circle cx="46" cy="18" r="5" fill="${O}"/></svg>`;

export default {
  id: 'wordweb',
  icon,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const r = rng(seed + round * 71);
    const step = state.child.calm ? 0 : bandStep(state.child);
    const id = WORDS[target] ? target : 'apple';
    const spokes = spokesFor(id, step);
    // For each thread: the right card and one that fits another word, not this one.
    const cards = spokes.flatMap(s => {
      const good = right(id, s);
      const pool =
        s === 'sound'
          ? ['b', 'c', 'd', 's', 'm', 'p', 't'].filter(l => l !== id[0]).map(l => 'sound:' + l)
          : [...new Set(Object.values(WORDS).map(w => w[s]))].filter(
              v => v && v !== good && !WORDS[id].no.includes(v)
            );
      return [good, r.pick(pool)];
    });
    return {
      target,
      id,
      spokes,
      cards: r.shuffle([...new Set(cards)]),
      web: spokes.map(() => null),
      held: null
    };
  },
  say(t) {
    if (t.held) return tr`Which thread does “${cardText(t.held)}” go on?`;
    return tr`Spin a web for the word “${word(t.id, t.id)}”. Put a card that fits on each thread.`;
  },
  model(t) {
    const i = t.web.findIndex(c => !c);
    if (i < 0) return '';
    const s = t.spokes[i];
    return `${SPOKES[s].label} ${cardText(right(t.id, s))}.`;
  },
  cue(t) {
    const i = t.web.findIndex(c => !c);
    if (i < 0) return '';
    const good = right(t.id, t.spokes[i]);
    return t.held === good ? `[data-act="thread"][data-arg="${i}"]` : `[data-act="fact"][data-arg="${good}"]`;
  },
  view(t, st) {
    const n = t.spokes.length;
    const done = t.web.every(Boolean);
    return html`<div class="web ${done ? 'done' : ''}">
      <div class="web-area">
        <svg class="web-svg" viewBox="0 0 200 200" aria-hidden="true">
          ${raw(
            [30, 55, 80]
              .map(
                rad =>
                  `<polygon points="${Array.from({ length: 8 }, (_, k) => {
                    const a = (k / 8) * Math.PI * 2;
                    return `${100 + rad * Math.cos(a)},${100 + rad * Math.sin(a)}`;
                  }).join(' ')}" fill="none" stroke="#b8c4ca" stroke-width="1.2"/>`
              )
              .join('') +
              t.spokes
                .map((s, i) => {
                  const a = angle(i, n);
                  return `<line x1="100" y1="100" x2="${100 + 96 * Math.cos(a)}" y2="${100 + 96 * Math.sin(a)}" stroke="${t.web[i] ? O : '#b8c4ca'}" stroke-width="${t.web[i] ? 3 : 1.5}" ${t.web[i] ? '' : 'stroke-dasharray="4 4"'}/>`;
                })
                .join('')
          )}
        </svg>
        <span class="web-word" role="img" aria-label="${word(t.id, t.id)}"
          >${raw(tile(WORDS[t.id].pic, 'lg'))}<b>${word(t.id, t.id)}</b></span
        >
        ${t.spokes.map((s, i) => {
          const a = angle(i, n);
          return html`<button
            class="web-thread ${t.web[i] ? 'has' : ''} ${st.wrongId === i ? 'nope' : ''} ${t.held
              ? 'ready'
              : ''}"
            style="left:${50 + 40 * Math.cos(a)}%;top:${50 + 40 * Math.sin(a)}%"
            data-act="thread"
            data-arg="${i}"
            data-drop="t${i}"
            aria-label="${SPOKES[s].label} ${t.web[i] ? cardText(t.web[i]) : tr('empty')}"
          >
            <small>${SPOKES[s].label}</small>
            ${t.web[i]
              ? raw(`${tile(cardPic(t.web[i]), 'sm')}<span>${cardText(t.web[i])}</span>`)
              : raw(tile(SPOKES[s].pic, 'sm'))}
          </button>`;
        })}
        <span class="web-spider ${done ? 'at-home' : ''}" aria-hidden="true">🕷️</span>
      </div>
      <div class="web-cards" role="group" aria-label="${tr`Cards`}">
        ${t.cards.map(
          c =>
            html`<button
              ${kept(t.web.includes(c), 'card')}
              class="web-card ${t.held === c ? 'held' : ''}"
              data-act="fact"
              data-arg="${c}"
              data-drag="${c}"
              aria-pressed="${t.held === c ? 'true' : 'false'}"
              ${done ? 'disabled' : ''}
            >
              ${raw(tile(cardPic(c), 'sm'))}<span>${cardText(c)}</span> ${keptTick(t.web.includes(c))}
            </button>`
        )}
      </div>
    </div>`;
  },
  act: {
    fact(t, st, c) {
      if (!t.cards.includes(c) || t.web.includes(c)) return;
      t.held = t.held === c ? null : c;
      return 'say';
    },
    thread(t, st, i) {
      i = +i;
      const s = t.spokes[i];
      if (!s || t.web[i]) return;
      if (!t.held) {
        st.sayNow = tr('First pick a card.');
        return 'step';
      }
      const c = t.held;
      t.held = null;
      const good = right(t.id, s);
      if (c !== good) {
        st.wrongId = i;
        const fitsOther = t.spokes.findIndex(x => right(t.id, x) === c);
        st.wrongSay =
          fitsOther >= 0
            ? tr`“${cardText(c)}” is true, but it goes on the thread “${SPOKES[t.spokes[fitsOther]].label}”.`
            : !suits(c, s)
              ? tr`“${cardText(c)}” does not go on the thread “${SPOKES[s].label}”.`
              : s === 'sound'
                ? tr`“${t.id}” starts with “${t.id[0]}”, not ${cardText(c)}.`
                : s === 'group'
                  ? tr`${cap(aWord(t.id))} is not ${cardText(c)}.`
                  : s === 'where'
                    ? tr`You do not usually find ${aWord(t.id)} ${cardText(c)}.`
                    : s === 'does'
                      ? tr`Can you ${cardText(c).replace(/ it$/, '')} ${aWord(t.id)}? Not really!`
                      : tr`${cap(aWord(t.id))} does not have ${cardText(c)}.`;
        return 'wrong';
      }
      t.web[i] = c;
      if (t.web.every(Boolean)) {
        st.sayNow = describe(t);
        return 'right';
      }
      return 'step';
    }
  },
  drop(t, st, drag, drop) {
    if (!/^t\d$/.test(drop) || !t.cards.includes(drag)) return;
    t.held = drag;
    return this.act.thread(t, st, drop.slice(1));
  },
  linger: () => 900,
  praise: () => tr('The web is finished: you know a lot about that word!')
};

function angle(i, n) {
  return -Math.PI / 2 + (i / n) * Math.PI * 2 + (n === 2 ? Math.PI / 2 : 0);
}
/** Everything the web says about the word, as sentences. */
export function describe(t) {
  const w = t.id;
  return t.spokes
    .map(s => {
      const c = right(w, s);
      if (s === 'group') return tr('{thing} is {group}.', { thing: cap(aWord(w)), group: cardText(c) });
      if (s === 'where') return tr`You find it ${cardText(c)}.`;
      if (s === 'does') return tr`You can ${cardText(c)}.`;
      if (s === 'has') return tr`It has ${cardText(c)}.`;
      return tr`“${w}” starts with “${w[0]}”.`;
    })
    .join(' ');
}
