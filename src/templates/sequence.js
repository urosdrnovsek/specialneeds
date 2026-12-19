// What comes next: put the picture cards of a real routine in order (first, next, last).
// Drag a card to the next slot, or tap the card that comes next.
import { tr, localize, lowerFirst } from '../core/i18n.js';
import { html } from '../core/html.js';
import { kept, keptTick } from '../engine/keep.js';
import { picture } from '../data/vocab.js';
import { pickTarget } from '../engine/session.js';
import { rng } from '../core/util.js';
import { ICONS } from '../art/scenes.js';

const ORD = ['First', 'Next', 'Then', 'Last'];
localize(ORD, '*');
const slotWord = (i, n) => (i === 0 ? tr('First') : i === n - 1 ? tr('Last') : ORD[i] || tr('Then'));

export default {
  id: 'sequence',
  icon: ICONS.sequence,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const r = rng(seed + round * 23);
    const routine = goal.routines[target] || Object.values(goal.routines)[0];
    const steps = routine.steps;
    let order = steps.map((_, i) => i);
    for (let k = 0; k < 6 && order.every((v, i) => v === i); k++) order = r.shuffle(order);
    return {
      target,
      name: routine.name || '',
      steps, // [[pictureId, words], …] in the right order
      order, // the cards as they lie on the table
      placed: [] // indexes of steps already in their slot
    };
  },
  say: t => tr`${t.name}. What comes first?`,
  model: t => {
    const i = t.placed.length;
    return i < t.steps.length ? `${slotWord(i, t.steps.length)}: ${t.steps[i][1]}.` : '';
  },
  cue: t => `[data-act="card"][data-arg="${t.placed.length}"]`,
  view(t, st) {
    const n = t.steps.length;
    return html`<div class="seq">
      ${t.name ? html`<p class="seq-title">${t.name}</p>` : ''}
      <ol class="seq-slots">
        ${t.steps.map(([id, words], i) => {
          const done = t.placed.includes(i),
            next = i === t.placed.length;
          return html`<li
            class="slot ${done ? 'filled' : ''} ${next ? 'next' : ''}"
            ${next ? html`data-drop="slot"` : ''}
          >
            <span class="slot-word">${slotWord(i, n)}</span>
            ${done
              ? html`${picture(id)}<span class="card-words">${words}</span>`
              : html`<span class="slot-empty" aria-hidden="true">?</span>`}
          </li>`;
        })}
      </ol>
      <div class="seq-cards">
        ${t.order.map(
          i =>
            html`<button
              ${kept(t.placed.includes(i), 'card')}
              class="seq-card ${st.wrongId === String(i) ? 'nope' : ''}"
              data-act="card"
              data-arg="${i}"
              data-drag="${i}"
              aria-label="${t.steps[i][1]}"
            >
              ${picture(t.steps[i][0])}<span class="card-words">${t.steps[i][1]}</span> ${keptTick(
                t.placed.includes(i)
              )}
            </button>`
        )}
      </div>
    </div>`;
  },
  act: {
    card(t, st, arg) {
      const i = Number(arg);
      if (i !== t.placed.length) {
        st.wrongId = arg;
        st.wrongSay = t.placed.length
          ? tr`${t.steps[i][1]} comes later. What comes next?`
          : tr`${t.steps[i][1]} comes later. What comes first?`;
        return 'wrong';
      }
      t.placed.push(i);
      return t.placed.length === t.steps.length ? 'right' : 'step';
    }
  },
  drop(t, st, drag, drop) {
    return drop === 'slot' ? this.act.card(t, st, drag) : undefined;
  },
  stepSay: t => t.steps[t.placed.length - 1]?.[1],
  praise: t => tr`Yes! ${t.steps.map((s, i) => (i ? lowerFirst(s[1]) : s[1])).join(tr(', then '))}.`
};
