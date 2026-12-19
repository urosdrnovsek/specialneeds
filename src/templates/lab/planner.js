// Afternoon planner (ages 8–12): a timeline from 3:00 to 7:00 in half hours, with fixed events already
// in it (football practice, dinner). Task cards have a length and a rule (“before football”, “after
// the library”). The child picks a card and places it at a start time (tap the card, then tap a time;
// or drag the card there). A card that does not fit says why, and a placed card goes back with a tap,
// because a poor early choice can leave no room for a later task. When every task fits, the afternoon
// plays through. Planning time, estimating length and checking rules: executive function.
import { tr, localize, trn } from '../../core/i18n.js';
import { tile, picOf } from '../../art/tokens.js';
import { html, raw } from '../../core/html.js';
import { pickTarget } from '../../engine/session.js';
import { rng } from '../../core/util.js';

export const TIMES = ['3:00', '3:30', '4:00', '4:30', '5:00', '5:30', '6:00', '6:30'];
const end = i => (i < TIMES.length ? TIMES[i] : '7:00');
export const DAYS = {
  football: {
    fixed: [
      { name: 'Football practice', start: 2, len: 2 },
      { name: 'Dinner', start: 6, len: 1 }
    ],
    tasks: [
      { id: 'snack', name: 'Snack', len: 1, before: 2, rule: 'before football' },
      { id: 'homework', name: 'Homework', len: 2, before: 6, rule: 'before dinner' },
      { id: 'shower', name: 'Shower', len: 1, after: 4, rule: 'after football' },
      { id: 'pack', name: 'Pack bag for tomorrow', len: 1, rule: 'any time' }
    ]
  },
  swim: {
    fixed: [
      { name: 'Swimming lesson', start: 1, len: 2 },
      { name: 'Grandma visits', start: 5, len: 2 }
    ],
    tasks: [
      { id: 'snack', name: 'Snack', len: 1, before: 1, rule: 'before swimming' },
      { id: 'homework', name: 'Homework', len: 2, before: 5, rule: 'before Grandma comes' },
      { id: 'read', name: 'Read a chapter', len: 1, after: 7, rule: 'after Grandma leaves' }
    ]
  },
  party: {
    fixed: [{ name: 'Birthday party', start: 3, len: 3 }],
    tasks: [
      { id: 'wrap', name: 'Wrap the present', len: 1, before: 3, rule: 'before the party' },
      { id: 'card', name: 'Make a card', len: 1, before: 3, rule: 'before the party' },
      { id: 'homework', name: 'Homework', len: 2, rule: 'any time' },
      { id: 'tidy', name: 'Tidy room', len: 1, rule: 'any time' }
    ]
  },
  library: {
    fixed: [
      { name: 'Library', start: 0, len: 2 },
      { name: 'Dinner', start: 6, len: 1 }
    ],
    tasks: [
      { id: 'homework', name: 'Homework', len: 2, before: 6, rule: 'before dinner' },
      { id: 'dog', name: 'Walk the dog', len: 1, before: 6, rule: 'before dinner (before dark)' },
      { id: 'piano', name: 'Piano practice', len: 1, rule: 'any time' },
      { id: 'book', name: 'Read the new library book', len: 1, after: 2, rule: 'after the library' }
    ]
  }
};
localize(DAYS, '*');

export const icon = `<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="8" y="6" width="48" height="54" rx="6" fill="#0f2238" stroke="#2ec4b6" stroke-width="3"/><rect x="16" y="14" width="32" height="9" rx="2" fill="#ffb347"/><rect x="16" y="27" width="32" height="14" rx="2" fill="#4a6b8a"/><rect x="16" y="45" width="32" height="9" rx="2" fill="#2ec4b6"/></svg>`;

const label = (t, b) => tr`${b.name}, ${TIMES[b.start]} to ${end(b.start + b.len)}`;

/** Why a task cannot start at slot i, or '' when it fits. */
export function misfit(t, task, i) {
  if (i + task.len > TIMES.length)
    return tr`${task.name} takes ${task.len * 30} minutes: it would go past 7:00.`;
  for (let k = i; k < i + task.len; k++) {
    const hit = [...t.fixed, ...Object.values(t.placed)].find(b => k >= b.start && k < b.start + b.len);
    if (hit) return tr`${task.name} takes ${task.len * 30} minutes and would bump into ${hit.name}.`;
  }
  if (task.before !== undefined && i + task.len > task.before)
    return tr`${task.name} has to be ${task.rule}.`;
  if (task.after !== undefined && i < task.after) return tr`${task.name} has to be ${task.rule}.`;
  return '';
}

/**
 * A whole plan that works, for the help: it keeps the child's placed tasks when it can, otherwise it
 * starts again from an empty afternoon. Returns { taskId: start } or null.
 */
export function solve(t, keep = true) {
  const base = keep ? { ...t.placed } : {};
  const left = t.tasks.filter(x => !base[x.id]);
  const go = (placed, rest) => {
    if (!rest.length) return placed;
    const [task, ...more] = rest;
    const probe = { ...t, placed };
    for (let i = 0; i < TIMES.length; i++)
      if (!misfit(probe, task, i)) {
        const found = go(
          { ...placed, [task.id]: { id: task.id, name: task.name, start: i, len: task.len } },
          more
        );
        if (found) return found;
      }
    return null;
  };
  const found = go(base, left) || (keep ? solve(t, false) : null);
  return found && Object.fromEntries(Object.values(found).map(b => [b.id, b.start]));
}
/** The next help step: a planned task to move, a task to pick, or the time to place it at. */
function nextStep(t) {
  const plan = solve(t) || {};
  const wrong = Object.values(t.placed).find(b => plan[b.id] !== b.start);
  if (wrong) return { unplan: wrong.id };
  const task = t.tasks.find(x => !t.placed[x.id] && x.id === t.sel) || t.tasks.find(x => !t.placed[x.id]);
  return task ? { task, at: plan[task.id] } : {};
}

export default {
  id: 'planner',
  icon,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const d = DAYS[target] || DAYS.football;
    const r = rng(seed + round * 71);
    return { target, fixed: d.fixed, tasks: r.shuffle(d.tasks), placed: {}, sel: null };
  },
  say(t) {
    const left = t.tasks.filter(x => !t.placed[x.id]).length;
    if (t.sel) return tr`${t.tasks.find(x => x.id === t.sel).name}: now tap a start time.`;
    return left === t.tasks.length
      ? tr('Plan the afternoon. Pick a task, then a start time. Check each task’s rule.')
      : trn(left, '{n} task left to plan.', '{n} tasks left to plan.');
  },
  model(t) {
    const n = nextStep(t);
    if (n.unplan) return tr`Move ${t.placed[n.unplan].name}: it takes the time another task needs. Tap it.`;
    return n.task ? tr`${n.task.name} can start at ${TIMES[n.at]}.` : tr('Every task fits.');
  },
  cue(t) {
    const n = nextStep(t);
    if (n.unplan) return `[data-act="unplan"][data-arg="${n.unplan}"]`;
    if (!n.task) return '';
    if (t.sel !== n.task.id) return `[data-act="pick"][data-arg="${n.task.id}"]`;
    return `[data-act="slot"][data-arg="${n.at}"]`;
  },
  view(t, st) {
    const cells = [];
    for (let i = 0; i < TIMES.length; i++) {
      const fixed = t.fixed.find(b => b.start === i);
      const placed = Object.values(t.placed).find(b => b.start === i);
      const covered = [...t.fixed, ...Object.values(t.placed)].some(b => i > b.start && i < b.start + b.len);
      cells.push(html`<span class="plan-time" style="--r:${i + 1}">${TIMES[i]}</span>`);
      if (fixed)
        cells.push(
          html`<span
            class="plan-block fixed"
            style="--r:${i + 1};--n:${fixed.len}"
            aria-label="${label(t, fixed)}"
            >${raw(tile(picOf(fixed.name), 'sm'))}${fixed.name}</span
          >`
        );
      else if (placed)
        cells.push(
          html`<button
            class="plan-block mine"
            style="--r:${i + 1};--n:${placed.len}"
            data-act="unplan"
            data-arg="${placed.id}"
            ${st.done ? 'disabled' : ''}
            aria-label="${tr`${label(t, placed)}: tap to move it`}"
          >
            ${raw(tile(picOf(placed.name), 'sm'))}${placed.name}
          </button>`
        );
      else if (!covered)
        cells.push(
          html`<button
            class="plan-slot ${t.sel ? 'ready' : ''} ${st.wrongId === 'slot' + i ? 'nope' : ''}"
            style="--r:${i + 1}"
            data-act="slot"
            data-arg="${i}"
            data-drop="slot-${i}"
            aria-label="${tr`Free at ${TIMES[i]}`}"
          >
            ${t.sel ? tr('Start here') : ''}
          </button>`
        );
    }
    return html`<div class="planner ${st.done ? 'run' : ''}">
      <div class="plan-day" role="group" aria-label="${tr`The afternoon`}">
        ${cells}<span class="plan-end">7:00</span>
      </div>
      <div class="plan-tray" role="group" aria-label="${tr`Tasks to plan`}">
        ${t.tasks
          .filter(x => !t.placed[x.id])
          .map(
            x =>
              html`<button
                class="plan-card len-${x.len} ${t.sel === x.id ? 'sel' : ''}"
                data-act="pick"
                data-arg="${x.id}"
                data-drag="${x.id}"
                aria-pressed="${t.sel === x.id ? 'true' : 'false'}"
              >
                ${raw(tile(picOf(x.name)))}<b>${x.name}</b><span>${tr`${x.len * 30} min · ${x.rule}`}</span>
              </button>`
          )}
        ${st.done ? html`<p class="plan-done">${tr`✔ Every task fits.`}</p>` : ''}
      </div>
    </div>`;
  },
  act: {
    pick(t, st, id) {
      if (st.done) return;
      t.sel = t.sel === id ? null : id;
      return 'step';
    },
    unplan(t, st, id) {
      if (st.done || !t.placed[id]) return;
      delete t.placed[id];
      t.sel = id;
      return 'step';
    },
    slot(t, st, i, activity, goal, id) {
      if (st.done) return;
      const task = t.tasks.find(x => x.id === (id || t.sel));
      if (!task) {
        st.sayNow = tr('First pick a task card.');
        return 'step';
      }
      const why = misfit(t, task, +i);
      if (why) {
        st.wrongId = 'slot' + i;
        st.wrongSay = why;
        return 'wrong';
      }
      t.placed[task.id] = { id: task.id, name: task.name, start: +i, len: task.len };
      t.sel = null;
      if (t.tasks.every(x => t.placed[x.id])) {
        st.sayNow = tr('Every task fits. Here is your afternoon!');
        return 'right';
      }
      st.sayNow = tr`${task.name} at ${TIMES[+i]}.`;
      return 'step';
    }
  },
  drop(t, st, drag, drop, activity, goal) {
    if (drop.startsWith('slot-')) return this.act.slot(t, st, drop.slice(5), activity, goal, drag);
  },
  praise: () => tr('A plan that works: every task fits its time and its rule.'),
  linger: () => 1600
};
