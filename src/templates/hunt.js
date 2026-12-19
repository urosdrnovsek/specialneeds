// Star hunt: find every picture that matches the card (yellow stars) among others that look nearly the
// same (blue stars, yellow moons). It is a visual-search game for attention. When the child thinks
// they have found them all they say so; if one is missing, the game teaches the self-check strategy:
// look again, row by row, with the row to check lit up. Found pictures go into the jar (tap or drag).
import { term } from '../data/terms.js';
import { tr, english } from '../core/i18n.js';
import { html, raw } from '../core/html.js';
import { pickTarget } from '../engine/session.js';
import { rng } from '../core/util.js';
import { ICONS } from '../art/scenes.js';
import { bandStep } from '../core/age.js';

const COLOURS = {
  yellow: ['#f2c53d', '#b98d12'],
  blue: ['#5b8fd9', '#2f5c9e'],
  red: ['#e0605a', '#a5332e']
};
const SHAPES = {
  star: 'M50 8L61 34L89 36L67 54L75 82L50 66L25 82L33 54L11 36L39 34Z',
  heart: 'M50 84Q14 60 14 36Q14 16 32 16Q44 16 50 30Q56 16 68 16Q86 16 86 36Q86 60 50 84Z',
  moon: 'M62 10Q30 16 28 48Q30 82 64 88Q40 74 40 48Q40 24 62 10Z',
  circle: 'M50 14A36 36 0 1 1 49.9 14Z'
};
const NAMES = { star: 'stars', heart: 'hearts', moon: 'moons', circle: 'balls' };
// What to look for in each round: one colour of one shape.
const LOOK_FOR = [
  ['yellow', 'star'],
  ['red', 'heart'],
  ['blue', 'moon'],
  ['blue', 'star'],
  ['yellow', 'moon'],
  ['red', 'circle']
];

const shapeSvg = (shape, colour) =>
  `<svg viewBox="0 0 100 100" aria-hidden="true" class="hunt-shape"><path d="${SHAPES[shape]}" fill="${COLOURS[colour][0]}" stroke="${COLOURS[colour][1]}" stroke-width="5" stroke-linejoin="round"/></svg>`;
const words = (colour, shape) => `${term(colour)} ${term(shape === 'circle' ? 'ball' : shape)}`;

export default {
  id: 'hunt',
  icon: ICONS.hunt,
  make({ goal, state, entry, round, seed, activity }) {
    let target = pickTarget(state, entry, goal, round, seed);
    const r = rng(seed + round * 43);
    let size = Number(target) || 12;
    if (state.child.calm) size = Math.min(size, 9);
    // Older children search a bigger board.
    else size = Math.min(20, size + 4 * bandStep(state.child));
    const cols = size <= 9 ? 3 : size <= 16 ? 4 : 5;
    const want = Math.max(2, Math.round(size / 3));
    activity.look ||= r.shuffle(LOOK_FOR);
    const [colour, shape] = activity.look[round % activity.look.length];
    // Look-alikes: the same shape in another colour, and the same colour in another shape.
    const others = Object.keys(COLOURS).filter(c => c !== colour),
      otherShapes = Object.keys(SHAPES).filter(s => s !== shape);
    const fakes = [];
    for (let i = 0; fakes.length < size - want; i++)
      fakes.push(
        i % 2
          ? { shape, colour: r.pick(others) }
          : { shape: r.pick(otherShapes), colour: i % 4 ? colour : r.pick(others) }
      );
    const items = r
      .shuffle([...Array.from({ length: want }, () => ({ shape, colour, hit: true })), ...fakes])
      .map((x, i) => ({ ...x, i, found: false }));
    return { target: String(size), size, cols, colour, shape, items, want, check: null };
  },
  say: t =>
    t.check !== null
      ? tr('Let’s check this row, one picture at a time.')
      : tr`Find every ${words(t.colour, t.shape)}. When you have looked everywhere, tap “I’ve looked everywhere”.`,
  model: t => {
    const left = t.items.find(x => x.hit && !x.found);
    return left
      ? tr`Here is a ${words(t.colour, t.shape)}.`
      : tr('You found them all. Tap “I’ve looked everywhere”.');
  },
  cue(t) {
    const left = t.items.find(x => x.hit && !x.found);
    return left ? `[data-act="pick"][data-arg="${left.i}"]` : '[data-act="done"]';
  },
  view(t, st) {
    const found = t.items.filter(x => x.found).length;
    return html`<div class="hunt">
      <div class="hunt-card">
        <span class="hunt-look" aria-hidden="true">${raw(shapeSvg(t.shape, t.colour))}</span>
        <span>${tr`Find every ${html`<b>${words(t.colour, t.shape)}</b>`}`}</span>
      </div>
      <div class="hunt-grid" style="--cols:${t.cols}">
        ${t.items.map((x, n) => {
          const row = Math.floor(n / t.cols);
          return html`<button
            class="hunt-item ${x.found ? 'found' : ''} ${st.wrongId === String(x.i)
              ? 'nope'
              : ''} ${t.check === row ? 'checking' : ''}"
            data-act="pick"
            data-arg="${x.i}"
            ${x.found ? '' : html`data-drag="${x.i}"`}
            aria-label="${words(x.colour, x.shape)}${x.found ? tr(', found') : ''}"
          >
            ${raw(shapeSvg(x.shape, x.colour))}
          </button>`;
        })}
      </div>
      <div class="hunt-side">
        <div class="hunt-jar" data-drop="jar" role="img" aria-label="${tr`${found} found`}">
          <span class="jar-items"
            >${t.items
              .filter(x => x.found)
              .map(x => html`<span class="jar-item">${raw(shapeSvg(x.shape, x.colour))}</span>`)}</span
          >
          <b class="jar-count">${found}</b>
        </div>
        <button class="big-btn go hunt-done" data-act="done">${tr`✔ I’ve looked everywhere`}</button>
      </div>
    </div>`;
  },
  act: {
    pick(t, st, arg) {
      const x = t.items[Number(arg)];
      if (!x || x.found) return;
      if (!x.hit) {
        st.wrongId = arg;
        // English names the plural ("red balls"); other languages have no plural for the inserted words.
        st.wrongSay = tr`That is a ${words(x.colour, x.shape)}. We are looking for ${words(t.colour, t.shape) + (english() ? 's' : '')}.`;
        return 'wrong';
      }
      x.found = true;
      // While checking a row, move on to the next row with one still hiding.
      if (t.check !== null) {
        const n = t.items.findIndex(y => y.hit && !y.found);
        t.check = n < 0 ? null : Math.floor(n / t.cols);
      }
      return 'step';
    },
    done(t, st) {
      const n = t.items.findIndex(y => y.hit && !y.found);
      if (n < 0) return 'right';
      // Not yet: teach the self-check. Light the first row that still has one, and count it as help.
      t.check = Math.floor(n / t.cols);
      st.level = Math.max(st.level, 1);
      st.used = Math.max(st.used, st.level);
      st.sayNow = tr('One is still hiding. Let’s check, row by row. Look at this row.');
      return 'step';
    }
  },
  drop(t, st, drag, drop) {
    return drop === 'jar' ? this.act.pick(t, st, drag) : undefined;
  },
  stepSay: t => `${t.items.filter(x => x.found).length}.`,
  praise: t =>
    tr`You found all of them (${t.want}: ${words(t.colour, t.shape)}), and you checked. Great looking!`
};
