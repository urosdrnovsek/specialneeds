// Memory pairs: cards lie face down; turn two at a time to find the pictures that match. Cards that do
// not match stay open until the next tap (no timer), so there is always time to look.
import { tr } from '../core/i18n.js';
import { html } from '../core/html.js';
import { picture, label } from '../data/vocab.js';
import { pickTarget } from '../engine/session.js';
import { rng } from '../core/util.js';
import { ICONS } from '../art/scenes.js';

export default {
  id: 'pairs',
  icon: ICONS.pairs,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const r = rng(seed + round * 47),
      n = Math.max(2, Math.min(8, Number(target) || 3));
    const pics = r.shuffle(goal.pool).slice(0, n);
    return { target, cards: r.shuffle([...pics, ...pics]), open: [], matched: [] };
  },
  say: t =>
    t.matched.length
      ? tr('Find another pair.')
      : tr('Turn over two cards. Can you find a pair that matches?'),
  model: t =>
    t.open.length === 1 ? tr`Where is the other ${label(t.cards[t.open[0]])}? Here.` : tr('Try this card.'),
  cue(t) {
    const open = t.open.length === 1 ? t.open[0] : null;
    const pick =
      open !== null
        ? t.cards.findIndex((c, i) => i !== open && c === t.cards[open])
        : t.cards.findIndex((_, i) => !t.matched.includes(i) && !t.open.includes(i));
    return `[data-act="flip"][data-arg="${pick}"]`;
  },
  view(t) {
    const cols = t.cards.length <= 4 ? 2 : t.cards.length <= 6 ? 3 : 4;
    return html`<div
      class="pairs"
      style="--cols:${cols};--rows:${Math.max(3, Math.ceil(t.cards.length / cols))}"
    >
      ${t.cards.map((id, i) => {
        const up = t.open.includes(i) || t.matched.includes(i);
        return html`<button
          class="pair-card ${up ? 'up' : ''} ${t.matched.includes(i) ? 'matched' : ''}"
          data-act="flip"
          data-arg="${i}"
          aria-label="${up ? label(id) : tr('Card ') + (i + 1) + tr(', face down')}"
          ${t.matched.includes(i) ? 'aria-disabled="true"' : ''}
        >
          <span class="pair-back" aria-hidden="true"></span>
          <span class="pair-front">${picture(id)}</span>
        </button>`;
      })}
    </div>`;
  },
  act: {
    flip(t, st, arg) {
      const i = Number(arg);
      if (t.open.length === 2) t.open = []; // the last two did not match: they turn back now
      if (t.matched.includes(i) || t.open.includes(i)) return 'step';
      t.open.push(i);
      const id = t.cards[i];
      if (t.open.length === 1) {
        st.sayNow = label(id);
        return 'step';
      }
      const [a, b] = t.open;
      if (t.cards[a] === t.cards[b]) {
        t.matched.push(a, b);
        t.open = [];
        if (t.matched.length === t.cards.length) return 'right';
        st.sayNow = tr`${label(id)}. A pair!`;
        return 'step';
      }
      st.sayNow = tr`${label(id)}. Not the same. Look again.`;
      return 'miss';
    }
  },
  praise: t => tr`You found all ${t.cards.length / 2} pairs!`
};
