// Built by scripts/build-classic.cjs from src/classic/studio/studio-core.js. Do not edit.
var StudioCore = (() => {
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

  // src/classic/studio/studio-core.js
  var studio_core_exports = {};
  __export(studio_core_exports, {
    activityId: () => activityId,
    matches: () => matches,
    pack: () => pack,
    unpack: () => unpack
  });
  var record = v => v !== null && typeof v === 'object' && !Array.isArray(v);
  var activityId = (a, i) => a.id || a.key || [a.engine, a.category || a.mode || '', a.index ?? i].join(':');
  function pack(notes, courses) {
    const out = { schemaVersion: 2, courses: {} };
    for (const c of courses) {
      const n = notes[c.id];
      if (!record(n)) continue;
      out.courses[c.id] = {
        version: c.version || 1,
        activities: Object.fromEntries(
          c.activities.flatMap((a, i) =>
            n.activities?.[i] === true && (!a.version || n.activityVersions?.[a.id] === (a.version || 1))
              ? [[activityId(a, i), true]]
              : []
          )
        ),
        supports: Array.isArray(n.supports)
          ? n.supports.filter(v => Number.isInteger(v) && v >= 0 && v < 5)
          : [],
        offline: n.offline === true
      };
    }
    return out;
  }
  function unpack(data, courses, current = {}) {
    if (!record(data) || ![1, 2].includes(data.schemaVersion)) throw Error('Unsupported practice format.');
    const source = data.schemaVersion === 1 ? data.notes : data.courses;
    if (!record(source)) throw Error('The file has no valid practice records.');
    const out = structuredClone(current);
    let skipped = 0;
    for (const c of courses) {
      const n = source[c.id];
      if (!record(n)) continue;
      if (data.schemaVersion === 2 && n.version !== (c.version || 1)) {
        skipped++;
        continue;
      }
      const prev = record(out[c.id]) ? out[c.id] : {};
      const activities = { ...(record(prev.activities) ? prev.activities : {}) };
      const activityVersions = { ...(record(prev.activityVersions) ? prev.activityVersions : {}) };
      for (const [i, a] of c.activities.entries()) {
        const k = data.schemaVersion === 1 ? String(i) : activityId(a, i);
        if (n.activities?.[k] === true) {
          if (a.version && data.schemaVersion === 1) continue;
          activities[i] = true;
          if (a.version) activityVersions[a.id] = a.version || 1;
        }
      }
      const supports = [
        ...new Set(
          [
            ...(Array.isArray(prev.supports) ? prev.supports : []),
            ...(Array.isArray(n.supports) ? n.supports : [])
          ].filter(v => Number.isInteger(v) && v >= 0 && v < 5)
        )
      ];
      out[c.id] = {
        ...prev,
        activities,
        activityVersions,
        supports,
        offline: prev.offline === true || n.offline === true
      };
    }
    return { notes: out, skipped };
  }
  function matches(a, f) {
    const text = [a.title, a.summary, a.population, a.journalTitle, ...(a.tags || [])]
      .join(' ')
      .toLowerCase();
    if (f.q && !text.includes(f.q.toLowerCase())) return false;
    if (f.topic && !(a.tags || []).includes(f.topic)) return false;
    if (f.review && a.reviewScope !== f.review) return false;
    if (
      f.design &&
      !String(a.studyDesign || '')
        .toLowerCase()
        .includes(f.design)
    )
      return false;
    if (f.year && String(a.year) !== f.year) return false;
    if (f.language && (a.language || 'unknown') !== f.language) return false;
    if (f.access && (a.accessStatus || 'unknown') !== f.access) return false;
    if (f.age && !(a.ageGroups || ['unknown']).includes(f.age)) return false;
    return true;
  }
  return __toCommonJS(studio_core_exports);
})();
if (typeof module !== 'undefined') module.exports = StudioCore;
