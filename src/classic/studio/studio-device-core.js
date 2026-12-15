// Whole-device practice backups: packing every allowlisted value and planning a safe, merging restore.
// An ES module; scripts/build-classic.cjs builds it into dist/studio-device-core.js, which sets the global StudioDeviceCore
// for the classic library's other scripts and module.exports for Node tests.
const object = v => !!v && typeof v === 'object' && !Array.isArray(v),
  decode = (s, k, fallback) => {
    try {
      return s[k] ? JSON.parse(s[k]) : fallback;
    } catch {
      return fallback;
    }
  };
const preferenceKeys = [
  'spotmatch-comfort',
  'spotmatch-answer-pace',
  'spotmatch-course-flow',
  'spotmatch-word-play-v1',
  'spotmatch-reading-display-v1',
  'spotmatch-preferences-v1',
  'spotmatch-profile-v1',
  'spotmatch-picture-check-v1'
];
// The new app (index.html) keeps the child's profile, goals and practice records in one value and
// the photos and voice recordings made on this device in another; both travel in the same backup.
const nextKeys = ['spotmatch-next-v1', 'spotmatch-next-media-v1'];
const histories = [
  'spotmatch-v1',
  'spotmatch-learning-v1',
  'spotmatch-support-v1',
  'spotmatch-calm-v1',
  'spotmatch-focus-v1',
  'spotmatch-playroom-v1',
  'spotmatch-world-v1'
];
const allowed = [
  ...histories,
  ...preferenceKeys,
  'spotmatch-vocabulary-saved-v1',
  'spotmatch-picture-visits',
  'spotmatch-word-visits-v1',
  'spotmatch-last-course-v1',
  ...nextKeys
];
// Merge the new app's practice: every saved turn and session is kept once (by its time), goals
// missing here are added, and this device's own profile stays unless it was never set up.
function mergeNext(current, incoming) {
  if (!object(current) || current.version !== 1) return incoming;
  const union = (a, b, key, max) => {
    const seen = new Map();
    for (const x of [...(Array.isArray(a) ? a : []), ...(Array.isArray(b) ? b : [])])
      if (object(x) && !seen.has(key(x))) seen.set(key(x), x);
    return [...seen.values()].sort((x, y) => (x.t || 0) - (y.t || 0)).slice(-max);
  };
  const goals = Array.isArray(current.goals) ? [...current.goals] : [];
  for (const g of Array.isArray(incoming.goals) ? incoming.goals : [])
    if (object(g) && !goals.some(x => x?.id === g.id)) goals.push(g);
  const home = object(current.home) ? current.home : {},
    other = object(incoming.home) ? incoming.home : {};
  return {
    ...incoming,
    ...current,
    child: current.child?.setUp || !incoming.child ? current.child : incoming.child,
    goals,
    trials: union(current.trials, incoming.trials, x => x.t + '|' + x.g, 3000),
    sessions: union(current.sessions, incoming.sessions, x => String(x.t), 500),
    real: {
      ...(object(incoming.real) ? incoming.real : {}),
      ...(object(current.real) ? current.real : {})
    },
    home: {
      saved: [...new Set([...(home.saved || []), ...(other.saved || [])])],
      done: { ...(other.done || {}), ...(home.done || {}) }
    }
  };
}
// A practice copy saved in the new app (Child settings → Save a copy) can be restored here too.
function fromNextCopy(file) {
  if (file?.app !== 'spot-and-match-next' || !object(file.state)) return file;
  const data = { 'spotmatch-next-v1': JSON.stringify(file.state) };
  if (object(file.media)) data['spotmatch-next-media-v1'] = JSON.stringify(file.media);
  return { app: 'spot-and-match', schemaVersion: 1, data, nextOnly: true };
}
function observation(v) {
  if (!object(v)) return null;
  const out = {};
  for (const [k, x] of Object.entries(v)) {
    if (
      ['response', 'kind', 'observation', 'displayMode'].includes(k) &&
      typeof x === 'string' &&
      /^[a-z-]{1,40}$/.test(x)
    )
      out[k] = x;
    else if (
      ['adultCueOrHint', 'colourCues', 'helpUsed', 'onScreenModelShown'].includes(k) &&
      typeof x === 'boolean'
    )
      out[k] = x;
    else if (
      ['round', 'retries', 'pictureChoiceSetting'].includes(k) &&
      Number.isSafeInteger(x) &&
      x >= 0 &&
      x < 10000
    )
      out[k] = x;
  }
  return out;
}
function cleanHistory(v) {
  if (!object(v)) return {};
  const out = {};
  for (const [k, x] of Object.entries(v)) {
    if (['complete', 'explored'].includes(k) && typeof x === 'boolean') out[k] = x;
    else if (['independent', 'hints'].includes(k) && Number.isSafeInteger(x) && x >= 0 && x < 10000)
      out[k] = x;
    else if (k === 'date' && typeof x === 'string' && Number.isFinite(Date.parse(x))) out[k] = x;
    else if (['records', 'responses'].includes(k) && Array.isArray(x))
      out[k] = x.slice(0, 200).map(observation).filter(Boolean);
  }
  return out;
}
// Dated visits: keep well-formed records of one authored version, oldest first, at most 200.
function cleanVisits(list, version, check = globalThis.AppStorage?.visits) {
  if (!Array.isArray(list)) return [];
  return list
    .filter(v => object(v) && v.version === version && (check ? check({ x: [v] }) : false))
    .map(v => ({ ...v }))
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(-200);
}
// Merge two visit lists: one record per date and version; statuses and supports combine.
function mergeVisits(current, incoming) {
  const out = new Map();
  for (const v of [...(current || []), ...(incoming || [])]) {
    const k = v.date + ':' + v.version,
      prev = out.get(k);
    if (!prev) {
      out.set(k, { ...v });
      continue;
    }
    if (v.status === 'completed') prev.status = 'completed';
    for (const f of ['task', 'device']) if (v[f]) prev[f] = [...new Set([...(prev[f] || []), ...v[f]])];
    if (v.transfer === 'yes' || (v.transfer && !prev.transfer)) prev.transfer = v.transfer;
    if (v.revisit) prev.revisit = true;
  }
  return [...out.values()].sort((a, b) => a.date.localeCompare(b.date)).slice(-200);
}
function pack(snapshot, courses, core) {
  const notes = decode(snapshot, 'spotmatch-course-notes-v1', {}),
    observations = {};
  for (const c of courses) {
    const n = notes[c.id];
    if (!n?.readingPractice && !n?.missionPractice && !n?.visits) continue;
    // Reading observations are stored by position, mission observations by activity id; both are
    // exported by stable activity id and only for the authored version that recorded them.
    const activities = {},
      missions = {},
      visits = {};
    c.activities.forEach((a, i) => {
      // Dated visits carry their own authored version; only the current version's are exported.
      const dated = cleanVisits(n.visits?.[core.activityId(a, i)], a.version || c.version || 1);
      if (dated.length) visits[core.activityId(a, i)] = dated;
      if (a.version && n.activityVersions?.[a.id] !== a.version) return;
      const v = n.readingPractice?.[i],
        m = n.missionPractice?.[a.id];
      if (v) activities[core.activityId(a, i)] = cleanHistory(v);
      if (m) missions[core.activityId(a, i)] = cleanHistory(m);
    });
    if (Object.keys(activities).length || Object.keys(missions).length || Object.keys(visits).length)
      observations[c.id] = {
        version: c.version || 1,
        activities,
        ...(Object.keys(missions).length ? { missions } : {}),
        ...(Object.keys(visits).length ? { visits } : {})
      };
  }
  return {
    app: 'spot-and-match',
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    practice: core.pack(notes, courses),
    observations,
    data: Object.fromEntries(
      allowed
        .filter(k => snapshot[k] !== undefined)
        .map(k => {
          if (!histories.includes(k)) return [k, snapshot[k]];
          const v = decode(snapshot, k, {}),
            nested = ['spotmatch-learning-v1', 'spotmatch-support-v1'].includes(k);
          return [
            k,
            JSON.stringify(
              Object.fromEntries(
                Object.entries(v).map(([id, x]) => [
                  id,
                  nested
                    ? Object.fromEntries(Object.entries(x).map(([i, r]) => [i, cleanHistory(r)]))
                    : cleanHistory(x)
                ])
              )
            )
          ];
        })
    ),
    migrations: { directObjects: snapshot['spotmatch-direct-objects-v1'] === 'true' }
  };
}
function mergeValues(current, incoming) {
  if (typeof current === 'boolean' && typeof incoming === 'boolean') return current || incoming;
  if (typeof current === 'number' && typeof incoming === 'number') return Math.max(current, incoming);
  if (Array.isArray(current) && Array.isArray(incoming)) {
    const values = [...current, ...incoming];
    return [...new Map(values.map(x => [JSON.stringify(x), x])).values()].slice(-200);
  }
  if (object(current) && object(incoming)) {
    const out = { ...current };
    for (const [k, v] of Object.entries(incoming))
      out[k] = Object.hasOwn(out, k) ? mergeValues(out[k], v) : v;
    return out;
  }
  return incoming;
}
function plan(file, snapshot, courses, core, storage, refs, { settings = false } = {}) {
  file = fromNextCopy(file);
  if (file?.app !== 'spot-and-match' || file.schemaVersion !== 1 || !object(file.data) || !storage.safe(file))
    throw Error('Choose a Spot & Match device backup (version 1).');
  const current = decode(snapshot, 'spotmatch-course-notes-v1', {}),
    result = file.nextOnly ? { notes: current, skipped: 0 } : core.unpack(file.practice, courses, current),
    entries = {},
    warnings = [];
  for (const c of courses) {
    const imported = file.observations?.[c.id];
    if (!imported || imported.version !== (c.version || 1)) continue;
    const record = (result.notes[c.id] ??= {});
    for (const [i, a] of c.activities.entries()) {
      const id = core.activityId(a, i),
        dated = cleanVisits(imported.visits?.[id], a.version || c.version || 1, storage.visits);
      if (dated.length) {
        record.visits ??= {};
        record.visits[id] = mergeVisits(record.visits[id], dated);
      }
      if (a.version && record.activityVersions?.[a.id] !== a.version) continue;
      const v = imported.activities?.[core.activityId(a, i)],
        m = imported.missions?.[core.activityId(a, i)];
      if (object(v)) {
        record.readingPractice ??= {};
        record.readingPractice[i] = mergeValues(record.readingPractice[i], cleanHistory(v));
      }
      if (object(m)) {
        record.missionPractice ??= {};
        record.missionPractice[a.id] = mergeValues(record.missionPractice[a.id], cleanHistory(m));
      }
    }
  }
  if (!file.nextOnly) entries['spotmatch-course-notes-v1'] = JSON.stringify(result.notes);
  for (const [k, raw] of Object.entries(file.data)) {
    if (!allowed.includes(k)) {
      warnings.push('Unsupported data group omitted.');
      continue;
    }
    if (!storage.valid(k, raw) || raw === null) {
      warnings.push('Invalid data group omitted: ' + k);
      continue;
    }
    if (preferenceKeys.includes(k)) {
      if (settings) entries[k] = raw;
      continue;
    }
    let value = JSON.parse(raw),
      previous = decode(snapshot, k, {});
    if (histories.includes(k)) {
      const nested = ['spotmatch-learning-v1', 'spotmatch-support-v1'].includes(k),
        known = refs.histories[k] || {};
      const keep = {};
      for (const [id, item] of Object.entries(value)) {
        if (!Object.hasOwn(known, id)) continue;
        if (nested) {
          const group = {};
          for (const [index, record] of Object.entries(item)) {
            if (!known[id].includes(index)) continue;
            if (
              k === 'spotmatch-support-v1' &&
              refs.replacedSupport.includes(id + ':' + index) &&
              file.migrations?.directObjects !== true
            )
              continue;
            group[index] = cleanHistory(record);
          }
          keep[id] = group;
        } else keep[id] = cleanHistory(item);
      }
      value = mergeValues(previous, keep);
    } else if (k === 'spotmatch-vocabulary-saved-v1')
      value = [
        ...new Set([
          ...(Array.isArray(previous) ? previous : []),
          ...value.filter(id => refs.pictureIds.includes(id))
        ])
      ];
    else if (k === 'spotmatch-last-course-v1') {
      const c = courses.find(c => c.id === value.courseId);
      if (!c || !Number.isInteger(value.index) || value.index < 0 || value.index >= c.activities.length)
        continue;
      if (snapshot[k]) continue;
    } else if (k === 'spotmatch-word-visits-v1' || k === 'spotmatch-picture-visits')
      value = mergeValues(previous, value);
    else if (k === 'spotmatch-next-v1') value = mergeNext(decode(snapshot, k, null), value);
    // Photos and recordings: those in the backup are added; this device's own stay.
    else if (k === 'spotmatch-next-media-v1') value = { ...value, ...previous };
    const out = JSON.stringify(value);
    if (!storage.valid(k, out)) {
      warnings.push(
        k === 'spotmatch-next-media-v1'
          ? 'Photos and recordings omitted: together they are too large for this browser.'
          : 'Invalid data group omitted: ' + k
      );
      continue;
    }
    entries[k] = out;
  }
  return { entries, skippedVersions: result.skipped, warnings, groups: Object.keys(entries).length };
}

export { pack, plan, observation, cleanHistory, mergeValues, mergeNext, preferenceKeys };
