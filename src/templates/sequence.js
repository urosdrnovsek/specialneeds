// What comes next: put the picture cards of a real routine in order (first, next, last).
// Memory variant: look at a short picture plan, then it hides and the child builds it from memory.
// "Peek" shows the plan again at any time and is recorded as help.
import { html } from '../core/html.js';
import { picture, label } from '../data/vocab.js';
import { pickTarget } from '../engine/session.js';
import { rng } from '../core/util.js';
import { ICONS } from '../art/scenes.js';

const ORD = ['First', 'Next', 'Then', 'Last'];
const slotWord = (i, n) => (i === 0 ? 'First' : i === n - 1 ? 'Last' : ORD[i] || 'Then');

export default {
  id: 'sequence',
  icon: ICONS.sequence,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const r = rng(seed + round * 23);
    let steps;
    if (goal.variant === 'memory') {
      const n = Number(target) || 2;
      steps = r
        .shuffle(goal.pool)
        .slice(0, n)
        .map(id => [id, label(id)]);
    } else steps = (goal.routines[target] || Object.values(goal.routines)[0]).steps;
    let order = steps.map((_, i) => i);
    for (let k = 0; k < 6 && order.every((v, i) => v === i); k++) order = r.shuffle(order);
    return {
      target,
      memory: goal.variant === 'memory',
      name: goal.variant === 'memory' ? 'the plan' : goal.routines[target]?.name || '',
      steps, // [[pictureId, words], …] in the right order
      order, // the cards as they lie on the table
      placed: [], // indexes of steps already in their slot
      looking: goal.variant === 'memory' // memory: the plan is on show until the child is ready
    };
  },
  say: t =>
    t.memory
      ? t.looking
        ? `Look at the plan: ${t.steps.map(s => s[1]).join(', then ')}. Tap “I’m ready” when you remember it.`
        : 'What was first?'
      : `${t.name}. What comes first?`,
  model: t => {
    const i = t.placed.length;
    return i < t.steps.length ? `${slotWord(i, t.steps.length)}: ${t.steps[i][1]}.` : '';
  },
  cue: t => (t.looking ? '[data-act="ready"]' : `[data-act="card"][data-arg="${t.placed.length}"]`),
  view(t, st) {
    const n = t.steps.length;
    if (t.looking)
      return html`<div class="seq">
        <p class="seq-title">Remember the plan</p>
        <ol class="seq-slots plan">
          ${t.steps.map(
            ([id, words], i) =>
              html`<li class="slot filled">
                <span class="slot-word">${slotWord(i, n)}</span>${picture(id)}<span class="card-words"
                  >${words}</span
                >
              </li>`
          )}
        </ol>
        <button class="big-btn go" data-act="ready">I’m ready</button>
      </div>`;
    const showPlan = st.peek;
    return html`<div class="seq">
      ${t.name && !t.memory ? html`<p class="seq-title">${t.name}</p>` : ''}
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
              : showPlan
                ? html`<span class="ghost-card">${picture(id)}</span>`
                : html`<span class="slot-empty" aria-hidden="true">?</span>`}
          </li>`;
        })}
      </ol>
      <div class="seq-cards">
        ${t.order
          .filter(i => !t.placed.includes(i))
          .map(
            i =>
              html`<button
                class="seq-card ${st.wrongId === String(i) ? 'nope' : ''}"
                data-act="card"
                data-arg="${i}"
                data-drag="${i}"
                aria-label="${t.steps[i][1]}"
              >
                ${picture(t.steps[i][0])}<span class="card-words">${t.steps[i][1]}</span>
              </button>`
          )}
      </div>
      ${t.memory
        ? html`<button class="soft-btn peek" data-act="peek" aria-pressed="${String(!!!!st.peek)}">
            👀 Peek at the plan
          </button>`
        : ''}
    </div>`;
  },
  act: {
    ready(t) {
      t.looking = false;
      return 'say';
    },
    peek(t, st) {
      st.peek = !st.peek;
      if (st.peek) st.level = Math.max(st.level, 1); // peeking is help, and is recorded as help
      return 'step';
    },
    card(t, st, arg) {
      const i = Number(arg);
      if (i !== t.placed.length) {
        st.wrongId = arg;
        return 'wrong';
      }
      t.placed.push(i);
      st.peek = false;
      return t.placed.length === t.steps.length ? 'right' : 'step';
    }
  },
  drop(t, st, drag, drop) {
    return drop === 'slot' ? this.act.card(t, st, drag) : undefined;
  },
  stepSay: t => t.steps[t.placed.length - 1]?.[1],
  praise: t => `Yes! ${t.steps.map(s => s[1]).join(', then ')}.`
};
