// Builds today's session from the child's goals and chooses each trial's target.
import {
  GOALS,
  goalById,
  targetsFor,
  taughtCheck,
  waitingTargets,
  STARTER_GOALS,
  offered
} from '../data/goals.js';
import { N } from '../core/i18n.js';
import { SOUND_WORDS, LETTERS } from '../data/words.js';
import { rng } from '../core/util.js';
import { bandOf } from '../core/age.js';
import { BAND_GAMES } from '../data/bandgoals.js';

const lastPractised = (state, goalId) =>
  state.trials.reduce((t, x) => (x.g === goalId && x.t > t ? x.t : t), 0);

/** Games a grown-up added for today only (from Today), when they were added today. */
export function todaysExtras(state) {
  const x = state.child.todayAdd;
  return x && x.d === new Date().toDateString() && Array.isArray(x.ids)
    ? x.ids.filter(id => goalById(id))
    : [];
}

/** The goals a grown-up chose (switched on). For older children the starter goals, made for little
 * ones, count only when a grown-up picked them. */
export function chosenGoals(state) {
  const band = bandOf(state.child);
  return state.goals.filter(
    e => e.on && goalById(e.id) && (band === '3-5' || !STARTER_GOALS.includes(e.id) || e.picked)
  );
}

/**
 * The goals for today. The goals a grown-up chose always come first (least recently practised first,
 * a fair rotation), so a session never leaves out what the grown-up planned. Only when nothing is
 * chosen does the app fill the session with the child's age group's games (or the starter games).
 * Games added for today follow the plan.
 */
export function planGoals(state) {
  const band = bandOf(state.child);
  const max = Math.max(1, state.child.activities || 3);
  const fits = e => targetsFor(goalById(e.id), e, state.child).length > 0;
  const rotate = list =>
    list
      .map(e => ({ e, last: lastPractised(state, e.id) }))
      .sort((a, b) => a.last - b.last)
      .map(x => x.e);
  let list = chosenGoals(state).filter(fits);
  if (!list.length) {
    let fill = [];
    if (band !== '3-5') {
      const off = new Set(state.goals.filter(e => !e.on).map(e => e.id));
      fill = BAND_GAMES[band]
        .filter(id => !off.has(id))
        .map(id => state.goals.find(e => e.id === id) || { id, on: true, targets: null, learned: [] });
    }
    if (!fill.length) fill = STARTER_GOALS.map(id => ({ id, on: true, targets: null, learned: [] }));
    list = fill.filter(fits);
  }
  list = rotate(list).slice(0, max);
  for (const id of todaysExtras(state))
    if (!list.some(e => e.id === id)) {
      const e = state.goals.find(x => x.id === id) || { id, on: false, targets: null, learned: [] };
      if (fits(e)) list.push(e);
    }
  return list;
}

/** Why a game cannot be played now, in a grown-up's words (English; shown with tr()), or null when it
 * can. */
export function blockedWhy(goal, entry, child) {
  if (!offered(goal)) return N('is only in English for now');
  if (targetsFor(goal, entry, child).length) return null;
  return taughtCheck(goal, child) ? N('needs more taught letters') : N('has nothing to practise yet');
}

/** The games a grown-up planned that cannot be played now (so they are not in today's session). */
export function blockedPlan(state) {
  return chosenGoals(state)
    .map(e => ({ id: e.id, why: blockedWhy(goalById(e.id), e, state.child) }))
    .filter(x => x.why);
}

/** The letters a word still needs before it can be used (a sound-box word by its spellings). */
export function lettersNeeded(goal, word, child) {
  const taught = child?.taught || [];
  const spelled = goal.id === 'sound-boxes' && SOUND_WORDS[word] ? SOUND_WORDS[word].join('') : String(word);
  return [...new Set([...spelled].filter(l => !taught.includes(l)))];
}

/**
 * Whether one game can be played now with this child's settings, and if not, what a grown-up needs
 * to know: the reason, the grown-up's own words that wait for letters (with the letters each needs)
 * and the library's words that already fit the taught letters. Every way a game opens (today's
 * session, Repeat, one game, a friend's game, a grown-up's try) asks this, so none of them quietly
 * starts a different game.
 */
export function availability(state, goalId) {
  const goal = goalById(goalId);
  if (!goal) return { id: goalId, why: N('is not in this app') };
  const entry = state.goals.find(e => e.id === goalId);
  const why = blockedWhy(goal, entry, state.child);
  if (!why) return null;
  if (!offered(goal)) return { id: goalId, why, own: [], library: [] };
  const own = waitingTargets(goal, entry, state.child).map(w => ({
    w,
    need: lettersNeeded(goal, w, state.child)
  }));
  // The library's own words (not the grown-up's list) that use only taught letters.
  const library = own.length ? targetsFor(goal, { ...entry, targets: null }, state.child) : [];
  return { id: goalId, why, own, library };
}

/** Every letter, so a demonstration can show a game's example content whatever has been taught. */
export const ALL_LETTERS = LETTERS;

/** The state a grown-up's demonstration plays with: the child's age and access settings, but the
 * game's example content (every letter counts as taught, the grown-up's own list is left aside). */
export function demoState(state, goalId) {
  return {
    ...state,
    child: { ...state.child, taught: [...ALL_LETTERS] },
    goals: state.goals.map(e => (e.id === goalId ? { ...e, targets: null } : e))
  };
}

/** True when a grown-up planned games but none can be played now. The app then asks the grown-up
 * instead of quietly starting other games. */
export function planBlocked(state) {
  const chosen = chosenGoals(state);
  return chosen.length > 0 && blockedPlan(state).length === chosen.length;
}

/** A game to offer instead of one that cannot be played: same area, right for the child's age, and
 * with something to practise. The grown-up decides whether to use it. */
export function insteadOf(state, goalId) {
  const goal = goalById(goalId),
    band = bandOf(state.child);
  const ok = g =>
    g.id !== goalId &&
    (!g.band || g.band === band) &&
    targetsFor(
      g,
      state.goals.find(e => e.id === g.id),
      state.child
    ).length > 0;
  return GOALS.find(g => g.area === goal.area && ok(g)) || null;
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
