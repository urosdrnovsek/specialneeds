// Application state: the child's profile, goals and practice records, saved through AppStorage
// (the allowlisted, recoverable storage layer shared with the classic library).
import { STARTER_GOALS } from '../data/goals.js';
import { tr } from './i18n.js';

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
    lang: '', // the app's language (see core/i18n.js); '' = from the browser until a grown-up chooses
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

/**
 * "Clear everything": erases all of this app's data in this browser, the classic library's notes and
 * progress included (AppStorage.clearAll), and starts again from the defaults. Nothing new is written
 * until the grown-up sets the app up again. Returns false when the browser would not remove it all.
 */
export function resetAll() {
  state = defaultState();
  media = {};
  let ok = false;
  try {
    ok = storage()?.clearAll?.() ?? false;
  } catch {}
  for (const fn of listeners) fn(state);
  return ok;
}

/** Saving status from AppStorage, for an honest notice when the browser blocks storage. */
export function saving() {
  return storage()?.status?.() || { persistent: false, pending: 0, damaged: [] };
}

/** A practice copy of the whole play app: the profile, goals, practice records, and the photos and
 * recordings made on this device. */
export const exportData = () =>
  JSON.stringify(
    { app: 'spot-and-match-next', version: 2, exported: new Date().toISOString(), state, media },
    null,
    2
  );

/**
 * Restores a practice copy: one saved here (Save a copy), or a device backup from the classic
 * library's "Keep your practice safe" page, which carries this app's practice too. The copy's
 * practice replaces this device's; its photos and recordings are added to the ones here.
 * Returns what was restored, for a plain message.
 */
export function importData(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw Error(tr('This file is not a Spot & Match practice file.'));
  }
  let saved = data?.state,
    files = data?.media;
  const device = data?.app === 'spot-and-match' && data?.schemaVersion === 1;
  if (device) {
    const raw = data.data?.['spotmatch-next-v1'];
    if (typeof raw !== 'string')
      throw Error(
        tr(
          'This device backup has no practice from the play app. Restore it in the classic library: My practice → Keep your practice safe.'
        )
      );
    try {
      saved = JSON.parse(raw);
      const m = data.data['spotmatch-next-media-v1'];
      files = typeof m === 'string' ? JSON.parse(m) : null;
    } catch {
      throw Error(tr('This file is not a Spot & Match practice file.'));
    }
  } else if (data?.app !== 'spot-and-match-next')
    throw Error(tr('This file is not a Spot & Match practice file.'));
  const next = hydrate(saved);
  if (!saved || next.version !== 1) throw Error(tr('This file is not a Spot & Match practice file.'));
  const check = storage()?.valid;
  if (check && !check(KEY, JSON.stringify(next))) throw Error(tr('This practice file could not be read.'));
  let added = 0,
    mediaSkipped = false;
  if (files && typeof files === 'object' && !Array.isArray(files)) {
    const merged = { ...media, ...files };
    if (!check || check(MEDIA, JSON.stringify(merged))) {
      added = Object.keys(files).length;
      media = merged;
      write(MEDIA, media);
    } else mediaSkipped = true;
  }
  state = next;
  write(KEY, state);
  for (const fn of listeners) fn(state);
  return { media: added, mediaSkipped, device };
}
