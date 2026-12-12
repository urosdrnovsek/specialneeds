// Application state: the child's profile, goals and practice records, saved through AppStorage
// (the allowlisted, recoverable storage layer shared with the classic library).
import { STARTER_GOALS } from '../data/goals.js';

const KEY = 'spotmatch-next-v1';
const MEDIA = 'spotmatch-next-media-v1';
const MAX_TRIALS = 3000;

export function defaultChild() {
  return {
    name: '',
    age: '',
    band: '', // '3-5' | '5-8' | '8-12'; '' = from the age (see core/age.js)
    access: 'touch', // touch | switch | dwell | adult
    voice: false, // speak instructions and words (off until a grown-up or the child turns it on)
    voiceChosen: false, // true once someone has switched the voice on or off themselves
    rate: 0.95,
    talk: 'short', // short: the voice says only the instructions (and short words); all: everything
    sounds: true,
    voiceName: '', // '' = the calmest natural woman's voice on this device
    calm: false, // fewer items, plainer screens
    big: false, // large targets (how the child answers; the game and level stay the same)
    slow: false, // extra time: slower scanning, longer dwell, longer pauses between turns
    help: 'least', // least: help after a try | errorless: show first, then fade
    rewards: ['bubbles', 'music', 'garden'],
    activities: 3, // activities per session before the reward
    taught: ['s', 'a', 't', 'p', 'i', 'n', 'm', 'd', 'g', 'o', 'c', 'k', 'e', 'u', 'r', 'h', 'b', 'f', 'l'],
    lock: false, // hold to open the grown-ups area
    setUp: false
  };
}

export function defaultState() {
  return {
    version: 1,
    child: defaultChild(),
    goals: STARTER_GOALS.map(id => ({ id, on: true, targets: null, learned: [] })),
    trials: [], // { t, g: goal, x: target, ok, p: highest help level, w: wrong tries, pa?: done together with a grown-up (1), how?: the way a problem was solved, b?/m?: built the word / chose its meaning first time (1 or 0), ca?/cg?: unclear requests asked about / guesses made }
    sessions: [], // { t, n: activities finished, r: reward, a?: [{ g, d: turns, of, p, k?: kinds of success, b?: breaks, at?: stopped in round }] }
    real: {}, // "goal|target" -> time the adult saw it used in real life
    home: { saved: [], done: {} } // Try it at home cards: saved card ids; id -> the day it was marked done
  };
}

const storage = () => globalThis.AppStorage;

function read(key) {
  try {
    const raw = storage()?.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}
function write(key, value) {
  try {
    storage()?.setItem(key, JSON.stringify(value));
  } catch {}
}

/** Merges saved data over the defaults so new settings appear for older saves. */
function hydrate(saved) {
  const base = defaultState();
  if (!saved || saved.version !== 1) return base;
  return {
    ...base,
    ...saved,
    // 0.9 was the earlier default speaking speed; the calmer default is 0.85.
    child: {
      ...base.child,
      ...saved.child,
      // The slow 0.85 / 0.9 speeds sounded strange on many voices; 0.95 is closer to natural.
      ...([0.85, 0.9].includes(saved.child?.rate) ? { rate: 0.95 } : {}),
      // The voice is now off by default: saves where nobody chose it themselves start with it off.
      ...(saved.child?.voiceChosen ? {} : { voice: false }),
      // The garden treat was added later: saves that still have the old default treats get it too.
      ...(String(saved.child?.rewards) === 'bubbles,music' ? { rewards: base.child.rewards } : {})
    },
    goals: Array.isArray(saved.goals) ? saved.goals.filter(g => g && typeof g.id === 'string') : base.goals,
    trials: Array.isArray(saved.trials) ? saved.trials.slice(-MAX_TRIALS) : [],
    sessions: Array.isArray(saved.sessions) ? saved.sessions.slice(-500) : [],
    real: saved.real && typeof saved.real === 'object' ? saved.real : {},
    home: {
      saved: Array.isArray(saved.home?.saved) ? saved.home.saved.filter(id => typeof id === 'string') : [],
      done: saved.home?.done && typeof saved.home.done === 'object' ? saved.home.done : {}
    }
  };
}

let state = hydrate(read(KEY));
let media = read(MEDIA) || {};
const listeners = new Set();
let queued = false;

export const getState = () => state;
export const getMedia = () => media;

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/** update(s => { s.child.name = 'Maja' }) changes state, saves once per tick and notifies. */
export function update(change) {
  change(state);
  if (state.trials.length > MAX_TRIALS) state.trials = state.trials.slice(-MAX_TRIALS);
  if (!queued) {
    queued = true;
    queueMicrotask(() => {
      queued = false;
      write(KEY, state);
      for (const fn of listeners) fn(state);
    });
  }
}

export function setMedia(name, dataUrl) {
  if (dataUrl) media[name] = dataUrl;
  else delete media[name];
  write(MEDIA, media);
}

export function resetAll() {
  state = defaultState();
  media = {};
  write(KEY, state);
  write(MEDIA, media);
  for (const fn of listeners) fn(state);
}

/** Saving status from AppStorage, for an honest notice when the browser blocks storage. */
export function saving() {
  return storage()?.status?.() || { persistent: false, pending: 0, damaged: [] };
}

export const exportData = () =>
  JSON.stringify({ app: 'spot-and-match-next', exported: new Date().toISOString(), state }, null, 2);

export function importData(text) {
  const data = JSON.parse(text);
  const next = hydrate(data?.state);
  if (!data?.state || next.version !== 1) throw Error('This file is not a Spot & Match practice file.');
  state = next;
  write(KEY, state);
  for (const fn of listeners) fn(state);
}
