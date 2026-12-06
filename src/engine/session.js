// Builds today's session from the child's goals and chooses each trial's target.
import { GOALS, goalById, targetsFor, STARTER_GOALS } from '../data/goals.js';
import { rng } from '../core/util.js';
import { bandOf } from '../core/age.js';
import { BAND_GAMES } from '../data/bandgoals.js';

const lastPractised = (state, goalId) =>
  state.trials.reduce((t, x) => (x.g === goalId && x.t > t ? x.t : t), 0);

/** The goals for today: the active goals practised least recently first (a fair rotation). */
export function planGoals(state) {
  const band = bandOf(state.child);
  let active = state.goals.filter(e => e.on && goalById(e.id));
  if (band !== '3-5') {
    // Older children play the goals a grown-up chose (beyond the first starter goals, which are made
    // for little ones) and their own age group's games (unless a grown-up switched one off).
    const off = new Set(state.goals.filter(e => !e.on).map(e => e.id));
    const own = BAND_GAMES[band]
      .filter(id => !off.has(id))
      .map(id => state.goals.find(e => e.id === id) || { id, on: true, targets: null, learned: [] });
    const chosen = active.filter(e => !STARTER_GOALS.includes(e.id) && !own.some(o => o.id === e.id));
    active = [...chosen, ...own];
  }
  if (!active.length) active = STARTER_GOALS.map(id => ({ id, on: true, targets: null, learned: [] }));
  // Skip reading goals that have nothing to practise yet (no taught letters).
  active = active.filter(e => targetsFor(goalById(e.id), e, state.child).length > 0);
  return active
    .map(e => ({ e, last: lastPractised(state, e.id) }))
    .sort((a, b) => a.last - b.last)
    .slice(0, Math.max(1, state.child.activities || 3))
    .map(x => x.e);
}

export function buildSession(state, seed = Date.now()) {
  return {
    seed,
    index: 0,
    reward: null,
    activities: planGoals(state).map((e, i) => ({
      goalId: e.id,
      trials: goalById(e.id).trials,
      done: 0,
      bag: [], // things collected in this activity (a basket, a toy box…), shown as the activity goes on
      seed: seed + i * 101
    }))
  };
}

/** A friend's course: their activities in order (those with something to practise), then the treat. */
export function courseSession(state, goalIds, seed = Date.now()) {
  const ids = goalIds.filter(id => {
    const goal = goalById(id);
    const entry = state.goals.find(e => e.id === id);
    return goal && targetsFor(goal, entry, state.child).length > 0;
  });
  const list = ids.length ? ids : STARTER_GOALS.slice(0, 2);
  return {
    seed,
    index: 0,
    reward: null,
    activities: list.map((id, i) => ({
      goalId: id,
      trials: goalById(id).trials,
      done: 0,
      bag: [],
      seed: seed + i * 101
    }))
  };
}

/** A single-activity session, used when a grown-up tries one goal from the library. */
export function trySession(goalId, seed = Date.now()) {
  const goal = goalById(goalId);
  return {
    seed,
    index: 0,
    reward: null,
    single: true,
    activities: [{ goalId, trials: goal.trials, done: 0, bag: [], seed }]
  };
}

/**
 * Picks the target for the next trial. New (not yet learned) targets come first, least practised
 * first; every third trial revisits a learned target if there is one, so learned words stay fresh.
 */
export function pickTarget(state, entry, goal, round, seed, avoid = []) {
  const all = targetsFor(goal, entry, state.child);
  const learned = (entry?.learned || []).filter(t => all.includes(t));
  const fresh = all.filter(t => !learned.includes(t));
  const r = rng(seed + round * 7);
  const count = t => state.trials.filter(x => x.g === goal.id && x.x === t).length;
  const pool = round % 3 === 2 && learned.length ? learned : fresh.length ? fresh : all;
  const ranked = r.shuffle(pool.filter(t => !avoid.includes(t))).sort((a, b) => count(a) - count(b));
  return ranked[0] ?? r.pick(all);
}

export { GOALS };
