// Built by scripts/build-classic.cjs from src/classic/core/app-storage.js. Do not edit.
var AppStorage = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all) __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if ((from && typeof from === 'object') || typeof from === 'function') {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, {
            get: () => from[key],
            enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
          });
    }
    return to;
  };
  var __toCommonJS = mod => __copyProps(__defProp({}, '__esModule', { value: true }), mod);

  // src/classic/core/app-storage.js
  var app_storage_exports = {};
  __export(app_storage_exports, {
    default: () => app_storage_default
  });
  var object = v => !!v && typeof v === 'object' && !Array.isArray(v);
  var integers = v => object(v) && Object.values(v).every(n => Number.isSafeInteger(n) && n >= 0);
  var map = v => object(v) && Object.values(v).every(object);
  var nested = v => object(v) && Object.values(v).every(map);
  var safe = v => {
    let nodes = 0;
    function walk(x, depth) {
      if (++nodes > 5e4 || depth > 14) return false;
      if (x === null || typeof x === 'boolean') return true;
      if (typeof x === 'number') return Number.isFinite(x);
      if (typeof x === 'string') return x.length <= 3e6;
      if (Array.isArray(x)) return x.length <= 1e4 && x.every(y => walk(y, depth + 1));
      if (object(x))
        return Object.entries(x).every(
          ([k, y]) => !['__proto__', 'constructor', 'prototype'].includes(k) && walk(y, depth + 1)
        );
      return false;
    }
    return walk(v, 0);
  };
  var visitOptions = {
    task: ['modelled', 'pointed', 'repeated', 'fewer', 'aac', 'real'],
    device: ['steadied', 'moved', 'access']
  };
  var visit = x =>
    object(x) &&
    typeof x.date === 'string' &&
    /^\d{4}-\d\d-\d\d$/.test(x.date) &&
    Number.isSafeInteger(x.version) &&
    x.version > 0 &&
    ['started', 'completed'].includes(x.status) &&
    Object.keys(x).every(k =>
      ['date', 'version', 'status', 'task', 'device', 'transfer', 'revisit'].includes(k)
    ) &&
    ['task', 'device'].every(
      f =>
        !(f in x) ||
        (Array.isArray(x[f]) && x[f].length <= 10 && x[f].every(id => visitOptions[f].includes(id)))
    ) &&
    (!('transfer' in x) || ['yes', 'not-yet'].includes(x.transfer)) &&
    (!('revisit' in x) || x.revisit === true);
  var visits = v =>
    object(v) &&
    Object.keys(v).every(k => k.length < 150) &&
    Object.values(v).every(list => Array.isArray(list) && list.length <= 200 && list.every(visit));
  var notes = v =>
    map(v) &&
    Object.values(v).every(
      n =>
        (!('supports' in n) ||
          (Array.isArray(n.supports) && n.supports.every(i => Number.isInteger(i) && i >= 0 && i < 5))) &&
        (!('activities' in n) ||
          (object(n.activities) && Object.values(n.activities).every(x => typeof x === 'boolean'))) &&
        (!('readingPractice' in n) || map(n.readingPractice)) &&
        (!('missionPractice' in n) || map(n.missionPractice)) &&
        (!('visits' in n) || visits(n.visits)) &&
        (!('activityVersions' in n) || integers(n.activityVersions))
    );
  var definitions = {
    'spotmatch-v1': { group: 'practice', check: map },
    'spotmatch-learning-v1': { group: 'practice', check: nested },
    'spotmatch-support-v1': { group: 'practice', check: nested },
    'spotmatch-calm-v1': { group: 'practice', check: map },
    'spotmatch-focus-v1': { group: 'practice', check: map },
    'spotmatch-playroom-v1': { group: 'practice', check: map },
    'spotmatch-world-v1': { group: 'practice', check: map },
    'spotmatch-course-notes-v1': { group: 'courses', check: notes },
    'spotmatch-practice-backup-v1': { group: 'internal', check: notes },
    'spotmatch-comfort': { group: 'settings', check: v => typeof v === 'boolean' },
    'spotmatch-answer-pace': {
      group: 'settings',
      raw: true,
      check: v => ['manual', 'quick', 'auto', 'automatic'].includes(v)
    },
    'spotmatch-course-flow': { group: 'settings', raw: true, check: v => ['manual', 'auto'].includes(v) },
    'spotmatch-word-play-v1': {
      group: 'settings',
      check: v => object(v) && ['plain', 'letters', 'syllables'].includes(v.ink) && [2, 3].includes(v.choices)
    },
    'spotmatch-reading-display-v1': {
      group: 'settings',
      check: v => object(v) && typeof v.colour === 'boolean'
    },
    'spotmatch-vocabulary-saved-v1': {
      group: 'collection',
      check: v => Array.isArray(v) && v.every(id => typeof id === 'string' && id.length < 150)
    },
    'spotmatch-picture-visits': { group: 'rotation', check: integers },
    'spotmatch-word-visits-v1': { group: 'rotation', check: integers },
    'spotmatch-last-course-v1': {
      group: 'resume',
      check: v =>
        object(v) &&
        typeof v.courseId === 'string' &&
        (v.index === null || (Number.isInteger(v.index) && v.index >= 0 && v.index < 1e4))
    },
    'spotmatch-device-backup-v1': { group: 'internal', check: object },
    'spotmatch-direct-objects-v1': { group: 'internal', raw: true, check: v => v === 'true' },
    'spotmatch-editor-review-v1': { group: 'review', check: map },
    // Adult preferences: display, sound, access, child mode, language, visit goal and per-course level.
    'spotmatch-preferences-v1': { group: 'settings', check: object },
    // Answers from the optional "Where do I start?" setup.
    'spotmatch-profile-v1': { group: 'settings', check: object },
    // Picture check: picture ids an adult marked as "not recognised" (true) or "recognised" (false).
    'spotmatch-picture-check-v1': { group: 'settings', check: object },
    // The new app (index.html): the child's profile, goals, targets, settings and practice records.
    'spotmatch-next-v1': {
      group: 'practice',
      check: v =>
        object(v) && v.version === 1 && object(v.child) && Array.isArray(v.goals) && Array.isArray(v.trials)
    },
    // The new app's photos and voice recordings, made on this device: small data: URLs by name.
    'spotmatch-next-media-v1': {
      group: 'collection',
      check: v =>
        object(v) &&
        Object.values(v).every(
          x => typeof x === 'string' && /^data:(image|audio)\//.test(x) && x.length < 4e5
        )
    }
  };
  function valid(key, raw) {
    if (raw === null) return true;
    const d = definitions[key];
    if (!d) return false;
    if (typeof raw !== 'string' || raw.length > 3e6) return false;
    try {
      const v = d.raw ? raw : JSON.parse(raw);
      return safe(v) && d.check(v);
    } catch {
      return false;
    }
  }
  function create(provider) {
    const cache = /* @__PURE__ */ new Map(),
      dirty = /* @__PURE__ */ new Map(),
      damaged = /* @__PURE__ */ new Map(),
      listeners = /* @__PURE__ */ new Set();
    let available = true;
    const recoveryKey = 'spotmatch-recovery-v1';
    function emit() {
      for (const f of listeners)
        try {
          f(status());
        } catch {}
    }
    try {
      const x = JSON.parse(provider().getItem(recoveryKey) || '{}');
      if (object(x) && safe(x)) {
        for (const [k, v] of Object.entries(x))
          if (definitions[k] && typeof v === 'string') damaged.set(k, v);
      }
    } catch {
      available = false;
    }
    function status() {
      return { persistent: available && dirty.size === 0, pending: dirty.size, damaged: [...damaged.keys()] };
    }
    function preserve(key, raw) {
      if (damaged.has(key)) return;
      damaged.set(key, raw);
      try {
        let old = {};
        const stored = provider().getItem(recoveryKey);
        if (stored) {
          const x = JSON.parse(stored);
          if (object(x) && safe(x)) old = x;
        }
        old[key] = raw;
        provider().setItem(recoveryKey, JSON.stringify(old));
      } catch {}
      emit();
    }
    function getItem(key) {
      if (dirty.has(key)) return dirty.get(key);
      let raw;
      try {
        raw = provider().getItem(key);
        available = true;
      } catch {
        available = false;
        emit();
        return cache.get(key) ?? null;
      }
      if (!valid(key, raw)) {
        preserve(key, raw);
        return null;
      }
      cache.set(key, raw);
      return raw;
    }
    function setItem(key, value) {
      const raw = String(value);
      if (!valid(key, raw)) throw Error('Invalid device data: ' + key);
      getItem(key);
      cache.set(key, raw);
      try {
        provider().setItem(key, raw);
        dirty.delete(key);
        available = true;
      } catch {
        dirty.set(key, raw);
        available = false;
      }
      emit();
      return status().persistent;
    }
    function removeItem(key) {
      cache.set(key, null);
      try {
        provider().removeItem(key);
        dirty.delete(key);
        available = true;
      } catch {
        dirty.set(key, null);
        available = false;
      }
      emit();
    }
    function snapshot() {
      const out = {};
      for (const k of Object.keys(definitions)) {
        const raw = getItem(k);
        if (raw !== null) out[k] = raw;
      }
      return out;
    }
    function commit(entries) {
      for (const [k, v] of Object.entries(entries))
        if (!valid(k, v)) throw Error('Invalid device data: ' + k);
      const old = {};
      try {
        const storage = provider();
        for (const k of Object.keys(entries)) old[k] = storage.getItem(k);
        for (const [k, v] of Object.entries(entries)) {
          if (v === null) storage.removeItem(k);
          else storage.setItem(k, v);
        }
        for (const [k, v] of Object.entries(entries)) {
          cache.set(k, v);
          dirty.delete(k);
        }
        available = true;
      } catch {
        try {
          const storage = provider();
          for (const [k, v] of Object.entries(old)) {
            if (v === null) storage.removeItem(k);
            else storage.setItem(k, v);
          }
        } catch {}
        for (const [k, v] of Object.entries(entries)) {
          cache.set(k, v);
          dirty.set(k, v);
        }
        available = false;
      }
      emit();
      return status();
    }
    function retry() {
      if (!dirty.size) {
        getItem('spotmatch-comfort');
        emit();
        return status();
      }
      return commit(Object.fromEntries(dirty));
    }
    function clearAll() {
      let ok = true;
      for (const k of [...Object.keys(definitions), recoveryKey]) {
        cache.set(k, null);
        dirty.delete(k);
        damaged.delete(k);
        try {
          provider().removeItem(k);
        } catch {
          ok = false;
        }
      }
      try {
        const storage = provider();
        for (let i = storage.length - 1; i >= 0; i--) {
          const k = storage.key(i);
          if (k && k.startsWith('spotmatch-')) storage.removeItem(k);
        }
      } catch {
        ok = false;
      }
      available = ok;
      emit();
      return ok;
    }
    function recovery() {
      let old = {};
      try {
        const x = JSON.parse(provider().getItem(recoveryKey) || '{}');
        if (object(x) && safe(x)) old = x;
      } catch {}
      return { ...old, ...Object.fromEntries(damaged) };
    }
    return {
      getItem,
      setItem,
      removeItem,
      snapshot,
      commit,
      retry,
      recovery,
      clearAll,
      status,
      subscribe(fn) {
        listeners.add(fn);
        return () => listeners.delete(fn);
      }
    };
  }
  var api = create(() => globalThis.localStorage);
  api.create = create;
  api.valid = valid;
  api.definitions = definitions;
  api.safe = safe;
  api.visits = visits;
  api.visitOptions = visitOptions;
  globalThis.AppStorage = api;
  var app_storage_default = api;
  return __toCommonJS(app_storage_exports);
})();
AppStorage = AppStorage.default;
if (typeof module !== 'undefined') module.exports = AppStorage;
