// Turns the saved trials into plain numbers for grown-ups. These describe what happened on the
// screen only: they never claim that a child has learned a skill. A grown-up decides that.
import { goalById, targetsFor } from '../data/goals.js';
import { localize, lowerFirst, trn } from '../core/i18n.js';
import { today } from '../core/util.js';

// A turn a grown-up marked as done together never counts as done on the child's own.
export const independent = t => t.ok && t.p === 0 && t.w === 0 && !t.pa;

/** How a finished turn went, from what happened on the screen and what the grown-up marked. These
 * are kinds of success, not a score: each one is a real way of getting there. */
export function kindOf(t) {
  if (t.pa) return 'together';
  if ((t.p | 0) >= 3) return 'shown';
  if ((t.p | 0) >= 1) return 'hint';
  if (t.w) return 'retry';
  return 'own';
}
export const KINDS = localize(
  [
    ['own', 'On their own'],
    ['retry', 'On their own after another try'],
    ['hint', 'After an in-game hint'],
    ['shown', 'After the game showed the answer'],
    ['together', 'Together with a grown-up']
  ],
  ['#1']
);
/** Counts of each kind for a list of turns, e.g. { own: 3, hint: 1 } (kinds with none are left out). */
export function kindCounts(trials) {
  const out = {};
  for (const t of trials) if (t.ok) out[kindOf(t)] = (out[kindOf(t)] || 0) + 1;
  return out;
}
/** "3 on their own, 1 after an in-game hint": the kinds in a fixed order, in plain words. */
export function kindWords(counts) {
  return KINDS.filter(([k]) => counts?.[k])
    .map(([k, name]) => `${counts[k]} ${lowerFirst(name)}`)
    .join(', ');
}
/** Breaks asked for, turns the child said "not this one" to, and games stopped before the end, for one game over the last `days` days, from
 * the session records. A break or a stop is the child communicating, not a failure. */
export function communication(state, goalId, days = 14) {
  const since = Date.now() - days * 86400000;
  let breaks = 0,
    stopped = 0,
    declined = 0;
  for (const x of state.sessions)
    if (x.t >= since && Array.isArray(x.a))
      for (const p of x.a)
        if (p.g === goalId) {
          breaks += p.b | 0;
          declined += p.dn | 0;
          if (p.at) stopped++;
        }
  return { breaks, stopped, declined };
}

/** Per-target numbers for one goal. */
export function targetStats(state, entry) {
  const goal = goalById(entry.id);
  const trials = state.trials.filter(t => t.g === entry.id);
  const targets =
    goal.template === 'ask' || goal.template === 'calm'
      ? [...new Set(trials.map(t => t.x))]
      : goal.template === 'worddetective'
        ? // the start words, and the words a case changed them into (map → mat → hat)
          [...new Set([...targetsFor(goal, entry, state.child), ...trials.map(t => t.x)])]
        : targetsFor(goal, entry, state.child);
  return targets.map(x => {
    const mine = trials.filter(t => t.x === x),
      last = mine.slice(-5),
      own = last.filter(independent).length;
    const recent3 = mine.slice(-3);
    const learned = entry.learned?.includes(x);
    const ready = !learned && recent3.length === 3 && recent3.every(independent);
    return {
      target: x,
      tries: mine.length,
      lastFive: last.length,
      ownOfLastFive: own,
      lastHelp: mine.length ? mine[mine.length - 1].p : null,
      lastTime: mine.length ? mine[mine.length - 1].t : 0,
      status: learned ? 'learned' : ready ? 'ready' : mine.length ? 'learning' : 'new',
      real: state.real[`${entry.id}|${x}`] || 0
    };
  });
}

/** Trials per day for the last `days` days, split by the most help used (0 on their own … 3 shown). */
export function daily(state, days = 14, goalId = null) {
  const out = [];
  const now = new Date();
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
    out.push({ day: today(d.getTime() - d.getTimezoneOffset() * 60000), date: d, levels: [0, 0, 0, 0] });
  }
  const byDay = new Map(out.map(o => [o.day, o]));
  for (const t of state.trials) {
    if (goalId && t.g !== goalId) continue;
    const d = new Date(t.t);
    const key = today(d.getTime() - d.getTimezoneOffset() * 60000);
    const slot = byDay.get(key);
    if (slot) slot.levels[Math.max(0, Math.min(3, t.p | 0))]++;
  }
  return out;
}

/** Short, honest suggestions for the grown-up, based on the numbers. */
export function suggestions(state) {
  const tips = [];
  for (const entry of state.goals.filter(e => e.on && goalById(e.id))) {
    const goal = goalById(entry.id);
    const stats = targetStats(state, entry);
    const ready = stats.filter(s => s.status === 'ready');
    if (ready.length && goal.template !== 'calm' && goal.template !== 'ask')
      tips.push({
        goal,
        kind: 'ready',
        text: trn(
          ready.length,
          '{n} target in “{goal}” went well on the screen 3 times in a row. Check it in real life before you mark it as learned.',
          '{n} targets in “{goal}” went well on the screen 3 times in a row. Check them in real life before you mark them as learned.',
          { goal: goal.title }
        )
      });
    const recent = state.trials.filter(t => t.g === entry.id).slice(-9);
    if (recent.length >= 9 && recent.filter(t => t.p >= 2).length >= 6)
      tips.push({
        goal,
        kind: 'hard',
        text: tr`“${goal.title}” needs a lot of help at the moment. Try fewer targets, the errorless help style, or practise with real objects first.`
      });
  }
  return tips;
}
