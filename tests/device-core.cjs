const assert = require('node:assert/strict'),
  Storage = require('../dist/app-storage.js'),
  Device = require('../dist/studio-device-core.js'),
  Core = require('../dist/studio-core.js');
function backend() {
  const values = new Map();
  let blocked = false,
    failKey = null;
  return {
    values,
    get blocked() {
      return blocked;
    },
    set blocked(v) {
      blocked = v;
    },
    set failKey(v) {
      failKey = v;
    },
    getItem(k) {
      if (blocked) throw Error('blocked');
      return values.get(k) ?? null;
    },
    setItem(k, v) {
      if (blocked) throw Error('blocked');
      if (k === failKey) {
        failKey = null;
        throw Error('quota');
      }
      values.set(k, String(v));
    },
    removeItem(k) {
      if (blocked) throw Error('blocked');
      values.delete(k);
    }
  };
}
const native = backend(),
  s = Storage.create(() => native);
native.values.set('spotmatch-course-notes-v1', '{"x":{"supports":"bad"}}');
assert.equal(s.getItem('spotmatch-course-notes-v1'), null);
assert.equal(native.values.get('spotmatch-course-notes-v1'), '{"x":{"supports":"bad"}}');
assert(s.status().damaged.length);
s.setItem('spotmatch-course-notes-v1', '{}');
assert.equal(
  Storage.create(() => native).recovery()['spotmatch-course-notes-v1'],
  '{"x":{"supports":"bad"}}'
);
assert.throws(() => s.setItem('spotmatch-comfort', '"yes"'));
assert.equal(Storage.valid('spotmatch-answer-pace', 'automatic'), true);
native.blocked = true;
s.setItem('spotmatch-comfort', 'true');
assert.equal(s.getItem('spotmatch-comfort'), 'true');
assert.equal(s.status().persistent, false);
native.blocked = false;
s.retry();
assert.equal(native.values.get('spotmatch-comfort'), 'true');
assert(s.status().persistent);
native.values.set('spotmatch-comfort', 'false');
native.values.set('spotmatch-course-flow', 'auto');
native.failKey = 'spotmatch-course-flow';
s.commit({ 'spotmatch-comfort': 'true', 'spotmatch-course-flow': 'manual' });
assert.equal(native.values.get('spotmatch-comfort'), 'false', 'Partial native writes are rolled back');
assert.equal(s.getItem('spotmatch-comfort'), 'true', 'Session retains the complete intended import');
assert.equal(s.getItem('spotmatch-course-flow'), 'manual');
assert.equal(s.status().persistent, false);
s.retry();
assert.equal(native.values.get('spotmatch-course-flow'), 'manual');
assert(s.status().persistent);
const cs = [{ id: 'c', version: 2, activities: [{ id: 'a' }, { id: 'm', version: 1 }] }],
  snap = {
    'spotmatch-course-notes-v1': JSON.stringify({
      c: {
        activities: { 0: true, 1: true },
        activityVersions: { m: 1 },
        readingPractice: {
          0: { explored: true, responses: [{ response: 'meaning', adultCueOrHint: true }] }
        },
        missionPractice: {
          m: {
            explored: true,
            responses: [{ round: 1, onScreenModelShown: true, response: 'supported-screen-task' }]
          }
        },
        visits: {
          a: [
            {
              date: '2026-12-01',
              version: 2,
              status: 'completed',
              task: ['modelled'],
              device: ['steadied'],
              transfer: 'yes'
            }
          ],
          m: [{ date: '2026-12-02', version: 1, status: 'started', revisit: true }]
        }
      }
    }),
    'spotmatch-v1': JSON.stringify({
      0: { complete: true, independent: 2, hints: 1, date: '2026-11-14', privateName: 'not exported' }
    }),
    'spotmatch-vocabulary-saved-v1': '["cup"]',
    'spotmatch-comfort': 'true',
    'spotmatch-course-flow': 'manual',
    'spotmatch-direct-objects-v1': 'true',
    'spotmatch-editor-review-v1': '{"secret":{"notes":"private expert note"}}'
  };
const refs = { histories: { 'spotmatch-v1': { 0: true } }, pictureIds: ['cup', 'hat'], replacedSupport: [] },
  file = Device.pack(snap, cs, Core);
assert(!file.data['spotmatch-editor-review-v1']);
const cur = {
  'spotmatch-vocabulary-saved-v1': '["hat"]',
  'spotmatch-course-notes-v1': JSON.stringify({
    c: {
      activities: { 1: true },
      activityVersions: { m: 1 },
      supports: [2],
      visits: { m: [{ date: '2026-12-02', version: 1, status: 'completed', task: ['aac'] }] }
    }
  })
};
const p = Device.plan(
  file,
  cur,
  [{ ...cs[0], activities: [cs[0].activities[1], cs[0].activities[0]] }],
  Core,
  Storage,
  refs
);
const restored = JSON.parse(p.entries['spotmatch-course-notes-v1']);
assert(restored.c.activities[1]);
assert.equal(restored.c.readingPractice[1].responses[0].response, 'meaning');
// Mission observations survive the round trip, by activity id even when the activities move.
assert.deepEqual(restored.c.missionPractice.m.responses[0], {
  round: 1,
  onScreenModelShown: true,
  response: 'supported-screen-task'
});
// Dated visits come back by stable activity id; the same day merges (status only moves forward,
// supports are combined) instead of duplicating.
assert.deepEqual(restored.c.visits.a, [
  {
    date: '2026-12-01',
    version: 2,
    status: 'completed',
    task: ['modelled'],
    device: ['steadied'],
    transfer: 'yes'
  }
]);
assert.equal(restored.c.visits.m.length, 1);
assert.equal(restored.c.visits.m[0].status, 'completed');
assert.equal(restored.c.visits.m[0].revisit, true);
assert.deepEqual(restored.c.visits.m[0].task, ['aac']);
assert(Storage.valid('spotmatch-course-notes-v1', p.entries['spotmatch-course-notes-v1']));
// Visits are checked against the fixed option lists; free text or unknown fields are refused.
const visitNote = visit => JSON.stringify({ c: { visits: { a: [visit] } } }),
  goodVisit = { date: '2026-12-01', version: 1, status: 'started' };
assert(Storage.valid('spotmatch-course-notes-v1', visitNote(goodVisit)));
for (const bad of [
  { ...goodVisit, date: '1 Dec' },
  { ...goodVisit, status: 'mastered' },
  { ...goodVisit, version: 0 },
  { ...goodVisit, task: ['anything'] },
  { ...goodVisit, device: ['modelled'] },
  { ...goodVisit, transfer: 'maybe' },
  { ...goodVisit, revisit: 'yes' },
  { ...goodVisit, note: 'free text' }
])
  assert.equal(Storage.valid('spotmatch-course-notes-v1', visitNote(bad)), false, JSON.stringify(bad));
assert.deepEqual(restored.c.supports, [2]);
assert.deepEqual(JSON.parse(p.entries['spotmatch-vocabulary-saved-v1']), ['hat', 'cup']);
assert(!p.entries['spotmatch-comfort']);
assert(!JSON.stringify(p.entries).includes('privateName'));
assert.equal(
  Device.plan(file, cur, cs, Core, Storage, refs, { settings: true }).entries['spotmatch-comfort'],
  'true'
);
const mismatch = Device.plan(file, cur, [{ ...cs[0], version: 3 }], Core, Storage, refs);
assert.equal(mismatch.skippedVersions, 1);
assert(!JSON.parse(mismatch.entries['spotmatch-course-notes-v1']).c.readingPractice);
assert(!JSON.parse(mismatch.entries['spotmatch-course-notes-v1']).c.missionPractice);
assert(
  !JSON.parse(mismatch.entries['spotmatch-course-notes-v1']).c.visits?.a,
  'visits of another version stay out'
);
const bad = structuredClone(file);
bad.data['spotmatch-editor-review-v1'] = '{"overwrite":{}}';
bad.data['spotmatch-v1'] = '{"99":{"complete":true},"0":{"complete":"yes"}}';
bad.data['spotmatch-last-course-v1'] = '{"courseId":"missing","index":0}';
const filtered = Device.plan(bad, cur, cs, Core, Storage, refs);
assert(!filtered.entries['spotmatch-editor-review-v1']);
assert(!filtered.entries['spotmatch-last-course-v1']);
assert.deepEqual(JSON.parse(filtered.entries['spotmatch-v1']), { 0: {} });
assert.throws(() =>
  Device.plan(
    JSON.parse('{"app":"spot-and-match","schemaVersion":1,"data":{"__proto__":{}}}'),
    {},
    cs,
    Core,
    Storage,
    refs
  )
);
assert.throws(() => Device.plan({ schemaVersion: 99 }, {}, cs, Core, Storage, refs));
console.log(
  'Storage: blocked reads/writes, preserved corruption, schema rejection, atomic rollback, session fallback and retry. Backup: stable IDs, observations, dated visits (merge, validation, version isolation), version isolation, preferences opt-in, collection merge and review isolation passed.'
);

const retired = structuredClone(file);
retired.migrations.directObjects = false;
retired.data['spotmatch-support-v1'] = '{"language":{"0":{"complete":true}}}';
const retiredResult = Device.plan(retired, {}, cs, Core, Storage, {
  ...refs,
  histories: { ...refs.histories, 'spotmatch-support-v1': { language: ['0'] } },
  replacedSupport: ['language:0']
});
assert(!JSON.parse(retiredResult.entries['spotmatch-support-v1']).language['0']);
console.log('Pre-replacement support history cannot complete a replacement game.');

const denied = Storage.create(() => {
  throw Error('SecurityError');
});
assert.equal(denied.getItem('spotmatch-comfort'), null);
denied.setItem('spotmatch-comfort', 'true');
assert.equal(denied.getItem('spotmatch-comfort'), 'true');
assert(!denied.status().persistent);
console.log('Storage property access may throw; session play remains usable.');

// The whole app travels in one device backup: the play app's profile, goals, practice records,
// photos and recordings are packed with the classic library's data. On restore its saved turns and
// sessions are merged (each kept once), this device's own profile stays, and photos are added.
{
  const nextState = extra => ({
    version: 1,
    child: { name: 'Ana', setUp: true },
    goals: [{ id: 'know-food', on: true }],
    trials: [{ t: 1, g: 'know-food', x: 'apple', ok: true, p: 0, w: 0 }],
    sessions: [{ t: 10, n: 1, of: 1, r: 'bubbles' }],
    real: {},
    home: { saved: [], done: {} },
    ...extra
  });
  const pic = 'data:image/png;base64,AAAA';
  const here = {
    'spotmatch-next-v1': JSON.stringify(nextState()),
    'spotmatch-next-media-v1': JSON.stringify({ 'photo-a': pic }),
    'spotmatch-preferences-v1': JSON.stringify({ text: 'large' })
  };
  const packed = Device.pack(here, cs, Core);
  assert.equal(packed.data['spotmatch-next-v1'], here['spotmatch-next-v1']);
  assert.equal(packed.data['spotmatch-next-media-v1'], here['spotmatch-next-media-v1']);
  assert.equal(packed.data['spotmatch-preferences-v1'], here['spotmatch-preferences-v1']);
  const other = {
    'spotmatch-next-v1': JSON.stringify(
      nextState({
        child: { name: 'Other', setUp: true },
        goals: [
          { id: 'know-food', on: true },
          { id: 'take-turns', on: true }
        ],
        trials: [
          { t: 1, g: 'know-food', x: 'apple', ok: true, p: 0, w: 0 },
          { t: 2, g: 'take-turns', x: 'red', ok: true, p: 1, w: 0, pa: 1 }
        ],
        sessions: [{ t: 20, n: 1, of: 1, r: 'music' }]
      })
    ),
    'spotmatch-next-media-v1': JSON.stringify({ 'photo-a': 'data:image/png;base64,BBBB', 'photo-b': pic })
  };
  const merged = Device.plan(packed, other, cs, Core, Storage, refs);
  const next = JSON.parse(merged.entries['spotmatch-next-v1']);
  assert.equal(next.child.name, 'Other', "this device's own profile stays");
  assert.deepEqual(
    next.trials.map(x => x.t),
    [1, 2],
    'each saved turn once'
  );
  assert.deepEqual(
    next.sessions.map(x => x.t),
    [10, 20]
  );
  assert.deepEqual(
    next.goals.map(g => g.id),
    ['know-food', 'take-turns']
  );
  const media = JSON.parse(merged.entries['spotmatch-next-media-v1']);
  assert.equal(media['photo-a'], 'data:image/png;base64,BBBB', "this device's own photo stays");
  assert.equal(media['photo-b'], pic, 'a photo from the backup is added');
  assert(Storage.valid('spotmatch-next-v1', merged.entries['spotmatch-next-v1']));
  assert(!merged.entries['spotmatch-preferences-v1'], 'preferences only when chosen');
  assert.equal(
    Device.plan(packed, other, cs, Core, Storage, refs, { settings: true }).entries[
      'spotmatch-preferences-v1'
    ],
    here['spotmatch-preferences-v1']
  );
  // A new device takes the play app's practice as it is.
  assert.equal(
    Device.plan(packed, {}, cs, Core, Storage, refs).entries['spotmatch-next-v1'],
    here['spotmatch-next-v1']
  );
  // A copy saved in the play app (Save a copy) restores here too, without touching course notes.
  const copy = { app: 'spot-and-match-next', version: 2, state: nextState(), media: { 'photo-c': pic } };
  const fromCopy = Device.plan(copy, other, cs, Core, Storage, refs);
  assert(!fromCopy.entries['spotmatch-course-notes-v1']);
  assert.deepEqual(Object.keys(JSON.parse(fromCopy.entries['spotmatch-next-media-v1'])).sort(), [
    'photo-a',
    'photo-b',
    'photo-c'
  ]);
  // Photos and recordings too large together are left out with a warning; the rest is restored.
  const big = 'data:image/png;base64,' + 'A'.repeat(390000);
  const many = Object.fromEntries(Array.from({ length: 6 }, (_, i) => ['p' + i, big]));
  const heavy = {
    'spotmatch-next-media-v1': JSON.stringify(
      Object.fromEntries(Array.from({ length: 5 }, (_, i) => ['q' + i, big]))
    )
  };
  const tooBig = Device.plan({ ...copy, media: many }, heavy, cs, Core, Storage, refs);
  assert(!tooBig.entries['spotmatch-next-media-v1']);
  assert(tooBig.warnings.some(w => /Photos and recordings omitted/.test(w)));
  assert(tooBig.entries['spotmatch-next-v1']);
  // A damaged play-app value in a backup is refused, not restored.
  const broken = structuredClone(packed);
  broken.data['spotmatch-next-v1'] = '{"version":2}';
  assert(!Device.plan(broken, {}, cs, Core, Storage, refs).entries['spotmatch-next-v1']);
  console.log(
    'Whole-app backup: play-app profile, practice, photos and preferences packed; merged once per turn, own profile and photos kept, copies from the play app accepted, oversized photos left out with a warning.'
  );
}
