// Window mosaic (attention & plans): a small card shows a pattern of coloured glass. The child copies
// it into the big window: pick a paint pot, then tap a square (or drag the pot onto the square); a
// square can be painted again. Then the child lets the sun in: the sun shines through, and squares
// that do not match the card are marked so the child can look again. When the window matches the
// card, coloured light falls on the floor. Each colour also has its own shape, so colour is never the
// only clue. Ages 3–5 copy 2 × 2 squares, 5–8 3 × 3, 8–12 4 × 4. Careful looking and checking.
import { tr, trn } from '../../core/i18n.js';
import { html, raw } from '../../core/html.js';
import { pickTarget } from '../../engine/session.js';
import { rng } from '../../core/util.js';
import { bandStep } from '../../core/age.js';
import { term } from '../../data/terms.js';

const O = '#2e3a3f';
export const GLASS = {
  red: { fill: '#e2675b', shape: 'circle' },
  blue: { fill: '#5b8fd9', shape: 'triangle' },
  yellow: { fill: '#f4c430', shape: 'star' },
  green: { fill: '#6cbf6a', shape: 'square' }
};
const SHAPES = {
  circle: '<circle cx="20" cy="20" r="7" fill="#fff" opacity=".85"/>',
  triangle: '<path d="M20 11L29 27H11Z" fill="#fff" opacity=".85"/>',
  star: '<path d="M20 10L22.6 17H30L24 21.4L26.2 29L20 24.6L13.8 29L16 21.4L10 17H17.4Z" fill="#fff" opacity=".85"/>',
  square: '<rect x="13" y="13" width="14" height="14" fill="#fff" opacity=".85"/>'
};
const glassSvg = c =>
  `<svg viewBox="0 0 40 40" aria-hidden="true" class="glass"><rect x="1" y="1" width="38" height="38" fill="${c ? GLASS[c].fill : '#e9f1f5'}"/>${c ? SHAPES[GLASS[c].shape] : ''}</svg>`;

/** The pattern for a design name, on an n × n window with the given colours. */
export function pattern(name, n, cols) {
  const k = cols.length;
  const at = (r, c) => {
    switch (name) {
      case 'stripes':
        return r % k;
      case 'checks':
        return (r + c) % Math.min(2, k);
      case 'diagonal':
        return (c - r + n * k) % k;
      case 'frame':
        return Math.min(r, c, n - 1 - r, n - 1 - c) % k;
      case 'cross':
        return r === c || r + c === n - 1 ? 0 : 1 + ((r + c) % Math.max(1, k - 1));
      default:
        return (r * n + c) % k;
    }
  };
  const grid = Array.from({ length: n * n }, (_, i) => cols[at(Math.floor(i / n), i % n) % k]);
  // A pattern needs at least two colours; a tiny window falls back to a checkerboard.
  return new Set(grid).size > 1 ? grid : pattern('checks', n, cols);
}

export const icon = `<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M10 58V24Q10 6 32 6Q54 6 54 24V58Z" fill="#fff" stroke="${O}" stroke-width="3"/><rect x="14" y="24" width="17" height="15" fill="#e2675b"/><rect x="33" y="24" width="17" height="15" fill="#5b8fd9"/><rect x="14" y="41" width="17" height="15" fill="#f4c430"/><rect x="33" y="41" width="17" height="15" fill="#6cbf6a"/><path d="M32 6V58M10 40H54M10 24H54" stroke="${O}" stroke-width="3"/></svg>`;

export default {
  id: 'mosaic',
  icon,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const r = rng(seed + round * 89);
    const step = state.child.calm ? 0 : bandStep(state.child);
    const n = step + 2;
    const cols = r.shuffle(Object.keys(GLASS)).slice(0, n === 2 ? 2 : n === 3 ? 3 : 4);
    const want = pattern(target, n, cols);
    return {
      target,
      n,
      want,
      pots: r.shuffle([...new Set(want)]),
      glass: Array(n * n).fill(null),
      held: null,
      bad: [],
      lit: false
    };
  },
  say(t) {
    if (t.held) return tr`Paint the squares that are ${term(t.held)} on the card.`;
    return t.glass.some(Boolean)
      ? tr('Copy the card. When the window matches, let the sun in.')
      : tr('Copy the card into the window: pick a paint, then tap a square. Then let the sun in.');
  },
  model(t) {
    const i = t.want.findIndex((c, j) => t.glass[j] !== c);
    if (i < 0) return tr('The window matches the card. Let the sun in!');
    return tr`Row ${Math.floor(i / t.n) + 1}, square ${(i % t.n) + 1} is ${term(t.want[i])} on the card.`;
  },
  cue(t) {
    if (t.lit) return '';
    const i = t.want.findIndex((c, j) => t.glass[j] !== c);
    if (i < 0) return '[data-act="sun"]';
    return t.held === t.want[i]
      ? `[data-act="paint"][data-arg="${i}"]`
      : `[data-act="paintpot"][data-arg="${t.want[i]}"]`;
  },
  view(t, st) {
    return html`<div class="mos ${t.lit ? 'lit' : ''}">
      <div class="mos-card" role="img" aria-label="${tr`The card: ${t.want.map(term).join(', ')}`}">
        <b>${tr`Copy this`}</b>
        <span class="mos-grid small" style="--n:${t.n}">${t.want.map(c => raw(glassSvg(c)))}</span>
      </div>
      <div class="mos-window">
        <span class="mos-grid big" style="--n:${t.n}">
          ${t.glass.map(
            (c, i) =>
              html`<button
                class="mos-pane ${t.bad.includes(i) ? 'nope' : ''}"
                data-act="paint"
                data-arg="${i}"
                data-drop="w${i}"
                aria-label="${tr`Row ${Math.floor(i / t.n) + 1}, square ${(i % t.n) + 1}: ${c ? term(c) : tr('clear')}`}"
                ${t.lit ? 'disabled' : ''}
              >
                ${raw(glassSvg(c))}
              </button>`
          )}
        </span>
        <span class="mos-light" aria-hidden="true">
          ${t.lit ? t.glass.map(c => raw(`<i style="background:${GLASS[c].fill}"></i>`)) : ''}
        </span>
      </div>
      <div class="mos-tools">
        <div class="mos-pots" role="group" aria-label="${tr`Paint pots`}">
          ${t.pots.map(
            c =>
              html`<button
                class="mos-pot ${t.held === c ? 'held' : ''}"
                data-act="paintpot"
                data-arg="${c}"
                data-drag="${c}"
                aria-pressed="${t.held === c ? 'true' : 'false'}"
                aria-label="${tr`${term(c)} paint`}"
                ${t.lit ? 'disabled' : ''}
              >
                <span class="tok" aria-hidden="true">${raw(glassSvg(c))}</span><span>${term(c)}</span>
              </button>`
          )}
        </div>
        <button class="big-btn go mos-sun" data-act="sun" ${t.lit ? 'disabled' : ''}>
          ${tr`☀️ Let the sun in`}
        </button>
      </div>
    </div>`;
  },
  act: {
    paintpot(t, st, c) {
      if (t.lit || !GLASS[c]) return;
      t.held = t.held === c ? null : c;
      return 'say';
    },
    paint(t, st, i) {
      if (t.lit || t.glass[+i] === undefined) return;
      if (!t.held) {
        st.sayNow = tr('First pick a paint pot.');
        return 'step';
      }
      t.glass[+i] = t.held;
      t.bad = t.bad.filter(x => x !== +i);
      return 'step';
    },
    sun(t, st) {
      if (t.lit) return;
      const empty = t.glass.filter(c => !c).length;
      t.bad = t.want.map((c, i) => (t.glass[i] && t.glass[i] !== c ? i : -1)).filter(i => i >= 0);
      if (empty || t.bad.length) {
        st.wrongId = 'sun';
        st.wrongSay = t.bad.length
          ? trn(
              t.bad.length,
              '{n} square is not like the card. Look again.',
              '{n} squares are not like the card. Look again.'
            )
          : trn(empty, '{n} square is still clear.', '{n} squares are still clear.');
        return 'wrong';
      }
      t.lit = true;
      t.held = null;
      st.sayNow = tr('The sun shines through your window!');
      return 'right';
    }
  },
  drop(t, st, drag, drop) {
    if (!/^w\d+$/.test(drop) || !GLASS[drag]) return;
    t.held = drag;
    return this.act.paint(t, st, drop.slice(1));
  },
  linger: () => 700,
  praise: () => tr('Your window matches the card, square by square.')
};
