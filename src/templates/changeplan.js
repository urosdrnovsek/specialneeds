// Change of Plan (think): understanding what changed, what stays the same and what choices there are.
//  1. Notice: the child's own picture schedule (My plan, the usual day) sits beside the teacher's
//     board for today, row by row. A notice says what is different (“The library is closed today”).
//     The child taps what changed on the teacher's board. A card tapped that has not changed gets a
//     “Same” mark, so a wrong guess still shows something true. When every change is found, the rest
//     are marked “Same”.
//  2. Change my plan: the child makes their own schedule match today, by tapping a card and then a
//     place, or dragging it there. A card whose room changed goes to its new room (a closed room says
//     so; the activity is kept, not thrown away). A card that swapped places with another swaps on
//     the plan. A cancelled activity goes into “Not today”, and the child chooses what to do instead.
//  The child can ask “Where do I go?” (the answer is spoken and the place glows) or say “I need a
//  minute” (the game waits) at any time. A grown-up can choose the change that is really happening
//  today in Goals, and go through it just before it happens.
// Ages 3–5: three cards and one change; 5–8: four cards; 8–12: five cards and two changes.
import { tr, localize } from '../core/i18n.js';
import { html, raw } from '../core/html.js';
import { pickTarget } from '../engine/session.js';
import { rng } from '../core/util.js';
import { bandStep } from '../core/age.js';
import { tile } from '../art/tokens.js';
import { actionPic } from '../art/actions.js';

// ---------- the school day ----------
const ACTS = {
  hello: { words: 'Hello time', pic: '👋', place: 'classroom', noun: 'hello time' },
  book: { words: 'Choose a book', pic: 'book', place: 'library', noun: 'time to choose a book' },
  snack: { words: 'Snack', pic: 'apple', place: 'classroom', noun: 'snack' },
  music: { words: 'Music', pic: 'drum', place: 'hall', noun: 'music' },
  pe: { words: 'PE', pic: '🤸', place: 'hall', noun: 'PE' },
  outside: { words: 'Play outside', pic: 'ball', place: 'playground', noun: 'outside play' },
  lunch: { words: 'Lunch', pic: 'sandwich', place: 'dining', noun: 'lunch' },
  // What a child can choose instead of something that is cancelled.
  paint: { words: 'Painting', pic: 'paint', place: 'classroom', noun: 'painting' },
  blocks: { words: 'Building', pic: 'building-block', place: 'classroom', noun: 'building' },
  draw: { words: 'Drawing', pic: 'crayon', place: 'classroom', noun: 'drawing' },
  puzzle: { words: 'Puzzles', pic: '🧩', place: 'classroom', noun: 'puzzles' }
};
localize(ACTS, '*');
const ORDER = ['hello', 'book', 'snack', 'music', 'pe', 'outside', 'lunch'];
const INSTEAD = ['paint', 'blocks', 'draw', 'puzzle'];
const ROOMS = {
  classroom: { name: 'Classroom', the: 'the classroom', pic: '🏫' },
  library: { name: 'Library', the: 'the library', pic: '📚' },
  hall: { name: 'Hall', the: 'the hall', pic: '🏛️' },
  playground: { name: 'Playground', the: 'the playground', pic: 'slide' },
  dining: { name: 'Dining room', the: 'the dining room', pic: '🍽️' }
};
localize(ROOMS, '*');
const ROOM_ORDER = Object.keys(ROOMS);

// ---------- the changes (the grown-up chooses which; ages 8–12 get a second, from `with`) ----------
export const CHANGES = {
  library: {
    name: 'Library closed',
    sign: '📚',
    news: 'The library is closed today.',
    type: 'place',
    acts: ['book'],
    to: 'classroom',
    closed: ['library', 'Closed today'],
    with: ['rain', 'music', 'swap', 'picnic', 'show']
  },
  rain: {
    name: 'Rainy day',
    sign: '🌧️',
    news: 'It is raining, so we play in the hall.',
    type: 'place',
    acts: ['outside'],
    to: 'hall',
    closed: ['playground', 'Too wet today'],
    with: ['library', 'music', 'swap']
  },
  show: {
    name: 'Hall ready for a show',
    sign: '🎭',
    news: 'The hall is ready for the school show, so PE is in the playground.',
    type: 'place',
    acts: ['pe'],
    to: 'playground',
    closed: ['hall', 'Busy today'],
    with: ['library', 'picnic']
  },
  picnic: {
    name: 'Picnic lunch outside',
    sign: '☀️',
    news: 'It is sunny: lunch is a picnic in the playground.',
    type: 'place',
    acts: ['lunch'],
    to: 'playground',
    closed: null,
    with: ['library', 'show', 'music', 'swap']
  },
  swap: {
    name: 'PE and snack swap',
    sign: '🔄',
    news: 'PE and snack swap places today.',
    type: 'order',
    acts: ['pe', 'snack'],
    with: ['library', 'rain', 'picnic', 'music']
  },
  music: {
    name: 'No music today',
    sign: '🎵',
    news: 'The music teacher is away, so there is no music today.',
    type: 'choice',
    acts: ['music'],
    with: ['library', 'rain', 'picnic', 'swap']
  }
};
localize(CHANGES, '*');

const words = a => ACTS[a].words;
/** The activity inside a sentence (“We still have time to choose a book today.”). */
const low = a => ACTS[a].noun;
const same = (x, y) => x.a === y.a && x.place === y.place;
const closedRooms = t => Object.fromEntries(t.ids.map(id => CHANGES[id].closed).filter(Boolean));
/** Where an activity is today (or undefined when it is not on today's plan). */
const todayOf = (t, a) => t.today.find(c => c.a === a);
/** Is row i of my plan the same as the teacher's board? */
const ok = (t, i) => (t.today[i].off ? !!t.mine[i].chosen : same(t.mine[i], t.today[i]));
const pending = t => t.today.map((c, i) => i).filter(i => !ok(t, i));
const waiting = t => t.mine.findIndex(c => c.off && !c.chosen);
const options = t => Array.from({ length: t.nOpts }, (_, k) => INSTEAD[(t.optAt + k) % INSTEAD.length]);

/** What changed in row i, in words. */
function changeLine(t, i) {
  const c = t.today[i],
    u = t.usual[i];
  if (c.off) return tr`${words(c.a)}: not today.`;
  if (c.a !== u.a) return tr`${words(c.a)} is number ${i + 1} today.`;
  return tr`${words(c.a)} is in ${ROOMS[c.place].the} today, not ${ROOMS[u.place].the}.`;
}
/** The next thing to do, for help and for “Where do I go?”. */
function nextMove(t) {
  if (t.phase === 'spot') {
    const i = t.changed.find(x => !t.found.includes(x));
    return { sel: `[data-act="cpSpot"][data-arg="${i}"]`, i };
  }
  const i = pending(t)[0];
  if (i === undefined) return null;
  const c = t.today[i];
  if (c.off) {
    if (t.mine[i].off)
      return { sel: '[data-act="cpOpt"]', i, say: tr`Choose something to do instead of ${low(c.a)}.` };
    return t.held === i
      ? { sel: '[data-act="cpOff"]', i, say: tr`No ${low(c.a)} today: it goes in “Not today”.` }
      : {
          sel: `[data-act="cpCard"][data-arg="${i}"]`,
          i,
          say: tr`No ${low(c.a)} today: it goes in “Not today”.`
        };
  }
  const j = t.mine.findIndex(m => m.a === c.a);
  if (j !== i) {
    const say = tr`${words(c.a)} is number ${i + 1} today.`;
    if (t.held === j) return { sel: `[data-act="cpCard"][data-arg="${i}"]`, i, say };
    return { sel: `[data-act="cpCard"][data-arg="${j}"]`, i, say };
  }
  const say = tr`${words(c.a)} is in ${ROOMS[c.place].the} today.`;
  return t.held === i
    ? { sel: `[data-act="cpRoom"][data-arg="${c.place}"]`, i, say, room: c.place }
    : { sel: `[data-act="cpCard"][data-arg="${i}"]`, i, say, room: c.place };
}
function finish(t, st) {
  t.held = null;
  if (pending(t).length) return 'step';
  t.phase = 'done';
  return 'right';
}
function remember(t) {
  t.history.push(t.mine.map(c => ({ ...c })));
}

export const icon = `<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="6" y="8" width="22" height="48" rx="4" fill="#fff" stroke="#2e3a3f" stroke-width="2.5"/><rect x="36" y="8" width="22" height="48" rx="4" fill="#fff" stroke="#2e3a3f" stroke-width="2.5"/><path d="M11 18H23M11 30H23M11 42H23" stroke="#9aa3ad" stroke-width="3" stroke-linecap="round"/><path d="M41 18H53M41 42H53" stroke="#9aa3ad" stroke-width="3" stroke-linecap="round"/><rect x="39" y="25" width="16" height="10" rx="3" fill="#ffd08a" stroke="#c46a1b" stroke-width="2"/><path d="M27 30H37" stroke="#c46a1b" stroke-width="2.5" stroke-dasharray="3 2"/></svg>`;

export default {
  id: 'changeplan',
  icon,
  make({ goal, state, entry, round, seed, activity }) {
    const r = rng(seed + round * 71),
      step = bandStep(state.child),
      calm = state.child.calm;
    let first = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(first);
    if (!CHANGES[first]) first = 'library';
    const ids = [first];
    if (step === 2 && !calm) ids.push(r.pick(CHANGES[first].with));
    // The day: the activities that change, plus others, in the usual order. Nothing that stays the
    // same is usually in a room that is closed today (it would have to change too).
    const shut = ids.map(id => CHANGES[id].closed?.[0]).filter(Boolean),
      need = [...new Set(ids.flatMap(id => CHANGES[id].acts))],
      len = Math.max(need.length + 1, calm ? 3 : [3, 4, 5][step]),
      rest = r.shuffle(ORDER.filter(a => !need.includes(a) && !shut.includes(ACTS[a].place))),
      plan = [...need, ...rest.slice(0, len - need.length)].sort(
        (a, b) => ORDER.indexOf(a) - ORDER.indexOf(b)
      );
    const usual = plan.map(a => ({ a, place: ACTS[a].place })),
      today = usual.map(c => ({ ...c }));
    for (const id of ids) {
      const ch = CHANGES[id];
      if (ch.type === 'place') todayOf({ today }, ch.acts[0]).place = ch.to;
      else if (ch.type === 'choice') todayOf({ today }, ch.acts[0]).off = true;
      else {
        const i = today.findIndex(c => c.a === ch.acts[0]),
          j = today.findIndex(c => c.a === ch.acts[1]);
        [today[i], today[j]] = [today[j], today[i]];
      }
    }
    const changed = today.map((c, i) => (c.off || !same(c, usual[i]) ? i : -1)).filter(i => i >= 0);
    return {
      target: first,
      step,
      ids,
      usual,
      today,
      mine: usual.map(c => ({ ...c })),
      changed,
      found: [],
      same: [],
      phase: 'spot',
      held: null,
      history: [],
      optAt: r.int(INSTEAD.length),
      nOpts: step === 2 ? 3 : 2,
      hint: null
    };
  },
  say(t) {
    if (t.phase === 'spot') {
      const n = t.changed.length - t.found.length;
      return t.found.length
        ? tr`Find what else changed: ${n} more.`
        : tr`Something is different today. Look at your plan and the teacher’s board. Tap what changed.`;
    }
    if (waiting(t) >= 0) return tr('What would you like to do instead? Choose one.');
    return tr('Change your plan to match today. Move each card that changed.');
  },
  doneSay(t) {
    const done = t.ids.map(id => {
      const ch = CHANGES[id];
      if (ch.type === 'place') return tr`${words(ch.acts[0])} is in ${ROOMS[ch.to].the}.`;
      if (ch.type === 'order') return tr`${words(ch.acts[0])} and ${low(ch.acts[1])} swapped.`;
      const c = t.mine.find(m => m.was === ch.acts[0]);
      return tr`You chose ${low(c?.a || 'paint')} instead of ${low(ch.acts[0])}.`;
    });
    return tr`Your plan matches today. ${done.join(' ')} Everything else is the same.`;
  },
  donePic: () => icon,
  model(t) {
    if (t.phase === 'spot') {
      const i = nextMove(t).i;
      return tr`Look at row ${i + 1}. Your plan says ${words(t.usual[i].a)} in ${ROOMS[t.usual[i].place].the}; the teacher’s board is different.`;
    }
    const m = nextMove(t);
    return m ? tr`${m.say} Move the card.` : '';
  },
  cue: t => nextMove(t)?.sel || '[data-act="cpCard"]',
  focus: t => nextMove(t)?.sel || '[data-act="cpCard"]',
  // Toolbar: Change my answer undoes the last move on my plan; Something else shows other choices.
  undo(t, st) {
    if (st.done || t.phase !== 'fix') return null;
    if (t.held !== null) return ['cpCard', String(t.held)];
    return t.history.length ? ['cpUndo'] : null;
  },
  other(t, st) {
    return !st.done && t.phase === 'fix' && waiting(t) >= 0 ? ['cpOther'] : null;
  },
  view(t, st) {
    const fix = t.phase !== 'spot',
      closed = closedRooms(t);
    const face = c =>
      html`${raw(tile(ACTS[c.a].pic))}<span class="cp-words"
          ><b>${words(c.a)}</b
          ><small>${raw(tile(ROOMS[c.place].pic))}<span>${ROOMS[c.place].name}</span></small></span
        >`;
    const news = html`<div class="cp-news" role="note" aria-label="${tr`What is different today`}">
      ${t.ids.map(
        id =>
          html`<p>
            ${raw(tile(CHANGES[id].sign))}<span class="cp-long">${CHANGES[id].news}</span
            ><span class="cp-short">${CHANGES[id].name}</span>
          </p>`
      )}
    </div>`;
    // My plan (the usual day until the child changes it) beside the teacher's board, row by row, with
    // what the child has found between them: Same or Changed.
    const myCard = (c, i) => {
      if (c.off && !c.chosen)
        return html`<span class="cp-card cp-gap" data-drop="slot:${i}">
          ${raw(tile('❔'))}<span class="cp-words"
            ><b>${tr`Choose instead`}</b><small>${tr`Instead of ${low(c.a)}`}</small></span
          >
        </span>`;
      const state = fix && t.changed.includes(i) ? (ok(t, i) ? 'cp-ok' : 'cp-todo') : '';
      if (!fix || c.chosen) return html`<span class="cp-card ${state}">${face(c)}</span>`;
      return html`<button
        class="cp-card ${state} ${t.held === i ? 'held' : ''}"
        data-act="cpCard"
        data-arg="${i}"
        data-drag="card:${i}"
        data-drop="slot:${i}"
        aria-pressed="${t.held === i ? 'true' : 'false'}"
        aria-label="${tr`My plan, ${i + 1}: ${words(c.a)}, ${ROOMS[c.place].name}${
          state === 'cp-todo' ? tr(' (to change)') : ''
        }`}"
      >
        ${face(c)}
      </button>`;
    };
    const todayCard = (c, i, found, isSame) => {
      const inner = c.off
        ? html`${raw(tile(ACTS[c.a].pic))}<span class="cp-words"
              ><b><s>${words(c.a)}</s></b
              ><small>${tr`Not today`}</small></span
            >`
        : face(c);
      const cls = `cp-card ${c.off ? 'cp-off' : ''} ${found ? 'cp-found' : ''}`;
      if (fix) return html`<span class="${cls}">${inner}</span>`;
      return html`<button
        class="${cls} ${st.wrongId === 's' + i ? 'nope' : ''}"
        data-act="cpSpot"
        data-arg="${i}"
        aria-label="${tr`Today, ${i + 1}: ${
          c.off ? words(c.a) + tr(', not today') : words(c.a) + ', ' + ROOMS[c.place].name
        }${found ? tr(' (changed)') : isSame ? tr(' (same)') : ''}`}"
      >
        ${inner}
      </button>`;
    };
    const boards = html`<div class="cp-boards">
      <div class="cp-heads" aria-hidden="true">
        <b>${fix ? tr('My plan') : tr('My plan (usual)')}</b><span></span
        ><b>${tr`Today (teacher’s board)`}</b>
      </div>
      <ol class="cp-rows">
        ${t.today.map((c, i) => {
          const found = t.found.includes(i) || (fix && t.changed.includes(i)),
            isSame = t.same.includes(i) || (fix && !t.changed.includes(i));
          const mark = found
            ? fix && ok(t, i)
              ? html`<span class="cp-mark cp-done"><i aria-hidden="true">✓</i>${tr`Changed`}</span>`
              : html`<span class="cp-mark cp-changed"><i aria-hidden="true">≠</i>${tr`Changed`}</span>`
            : isSame
              ? html`<span class="cp-mark cp-same"><i aria-hidden="true">=</i>${tr`Same`}</span>`
              : html`<span class="cp-mark"><i aria-hidden="true">?</i></span>`;
          return html`<li class="cp-row">
            ${myCard(t.mine[i], i)}${mark}${todayCard(c, i, found, isSame)}
          </li>`;
        })}
      </ol>
    </div>`;
    // The places a card can go: the rooms in today's plan, and Not today. While the child chooses
    // what to do instead of something cancelled, the choices take their place.
    const rooms = ROOM_ORDER.filter(
      r => t.usual.some(c => c.place === r) || t.today.some(c => c.place === r) || closed[r]
    );
    const wait = waiting(t);
    const places = fix
      ? html`<div class="cp-places" role="group" aria-label="${tr`Places`}">
          ${rooms.map(
            r =>
              html`<button
                class="cp-room ${closed[r] ? 'closed' : ''} ${t.hint === r ? 'cp-hint' : ''} ${st.wrongId ===
                'r' + r
                  ? 'nope'
                  : ''}"
                data-act="cpRoom"
                data-arg="${r}"
                data-drop="room:${r}"
                aria-label="${ROOMS[r].name}${closed[r] ? ': ' + closed[r] : ''}"
              >
                ${raw(tile(ROOMS[r].pic))}<span>${ROOMS[r].name}</span>${closed[r]
                  ? html`<em class="cp-closed">${closed[r]}</em>`
                  : ''}
              </button>`
          )}
          <button
            class="cp-room cp-not ${st.wrongId === 'off' ? 'nope' : ''}"
            data-act="cpOff"
            data-drop="off"
            aria-label="${tr`Not today${
              t.mine.some(c => c.off)
                ? ': ' +
                  t.mine
                    .filter(c => c.off)
                    .map(c => words(c.was || c.a))
                    .join(', ')
                : ''
            }`}"
          >
            ${raw(tile('🚫'))}<span>${tr`Not today`}</span>${t.mine
              .filter(c => c.off)
              .map(c => html`<em class="cp-gone">${words(c.was || c.a)}</em>`)}
          </button>
        </div>`
      : '';
    const instead =
      wait >= 0
        ? html`<div
            class="cp-instead"
            role="group"
            aria-label="${tr`Instead of ${low(t.mine[wait].a)}, choose`}"
          >
            ${options(t).map(
              a =>
                html`<button class="cp-opt" data-act="cpOpt" data-arg="${a}" data-drag="opt:${a}">
                  ${raw(tile(ACTS[a].pic))}<span>${words(a)}</span>
                </button>`
            )}
          </div>`
        : '';
    // Things the child can say at any time.
    const talk = html`<div class="cp-talk" role="group" aria-label="${tr`Say`}">
      <button class="cp-say" data-act="cpAsk">
        ${raw(tile('🙋'))}<span>${fix ? tr('Where do I go?') : tr('What changed?')}</span>
      </button>
      <button class="cp-say" data-act="pause">
        ${raw(actionPic('break'))}<span>${tr`I need a minute`}</span>
      </button>
    </div>`;
    return html`<div class="cp ${fix ? 'cp-fix' : 'cp-spot'}">
      <div class="cp-head">${news}${talk}</div>
      ${boards}${t.phase !== 'fix' ? '' : wait >= 0 ? instead : places}
    </div>`;
  },
  act: {
    // Notice: tap what changed on the teacher's board.
    cpSpot(t, st, i) {
      if (t.phase !== 'spot') return;
      i = +i;
      if (t.found.includes(i) || t.same.includes(i)) return;
      if (t.changed.includes(i)) {
        t.found.push(i);
        st.sayNow = changeLine(t, i);
        if (t.found.length === t.changed.length) {
          t.phase = 'fix';
          st.sayNow += tr(' Everything else is the same. Now change your plan.');
        }
        return 'step';
      }
      t.same.push(i);
      st.wrongId = 's' + i;
      st.sayNow = tr`${words(t.today[i].a)} is the same as usual.`;
      return 'miss';
    },
    // Pick up a card on my plan (or swap it with the one already picked up).
    cpCard(t, st, i) {
      if (t.phase !== 'fix') return;
      i = +i;
      const m = t.mine[i];
      if (!m || m.off || m.chosen) return;
      if (t.held === i) {
        t.held = null;
        return 'say';
      }
      const h = t.held;
      if (h !== null && (t.mine[h].a === t.today[i].a || m.a === t.today[h].a)) {
        remember(t);
        [t.mine[h], t.mine[i]] = [t.mine[i], t.mine[h]];
        st.sayNow = tr`${words(t.mine[i].a)} is number ${i + 1} now.`;
        return finish(t, st);
      }
      t.held = i;
      st.sayNow = tr`${words(m.a)}: where does it go today?`;
      return 'step';
    },
    // Put the picked-up card in a room.
    cpRoom(t, st, room) {
      if (t.phase !== 'fix' || !ROOMS[room]) return;
      if (t.held === null) {
        st.sayNow = tr('First choose a card on your plan.');
        return 'step';
      }
      const m = t.mine[t.held],
        want = todayOf(t, m.a),
        closed = closedRooms(t);
      st.wrongId = 'r' + room;
      if (!want || want.off) {
        st.wrongSay = tr`No ${low(m.a)} today. It goes in “Not today”.`;
        return 'wrong';
      }
      if (closed[room]) {
        st.wrongSay = tr`${ROOMS[room].name}: ${closed[room].toLowerCase()}. We still have ${low(m.a)}, somewhere else.`;
        return 'wrong';
      }
      if (room !== want.place) {
        st.wrongSay =
          want.place === ACTS[m.a].place
            ? tr`${words(m.a)} is the same as usual: in ${ROOMS[want.place].the}.`
            : tr`Look at the teacher’s board: where does “${words(m.a)}” go today?`;
        return 'wrong';
      }
      st.wrongId = null;
      if (m.place === room) {
        st.sayNow = tr`${words(m.a)} stays in ${ROOMS[room].the}: the same as usual.`;
        t.held = null;
        return 'step';
      }
      remember(t);
      m.place = room;
      t.hint = null;
      st.sayNow = tr`${words(m.a)} is in ${ROOMS[room].the} today.`;
      return finish(t, st);
    },
    // Put the picked-up card in Not today.
    cpOff(t, st) {
      if (t.phase !== 'fix') return;
      if (t.held === null) {
        st.sayNow = tr('First choose a card on your plan.');
        return 'step';
      }
      const m = t.mine[t.held],
        want = todayOf(t, m.a);
      if (!want?.off) {
        st.wrongId = 'off';
        st.wrongSay = tr`We still have ${low(m.a)} today.${
          want && want.place !== ACTS[m.a].place ? tr` It is in ${ROOMS[want.place].the}.` : ''
        }`;
        return 'wrong';
      }
      remember(t);
      m.off = true;
      t.held = null;
      st.sayNow = tr`No ${low(m.a)} today. What would you like to do instead?`;
      return 'step';
    },
    // Choose what to do instead of a cancelled activity: any choice is a good one.
    cpOpt(t, st, a) {
      const i = waiting(t);
      if (t.phase !== 'fix' || i < 0 || !INSTEAD.includes(a)) return;
      remember(t);
      t.mine[i] = { a, place: ACTS[a].place, chosen: true, off: true, was: t.mine[i].a };
      st.sayNow = tr`${words(a)} instead of ${low(t.mine[i].was)}.`;
      return finish(t, st);
    },
    cpOther(t) {
      t.optAt = (t.optAt + t.nOpts) % INSTEAD.length;
      return 'say';
    },
    cpUndo(t) {
      if (!t.history.length) return;
      t.mine = t.history.pop();
      t.held = null;
      return 'say';
    },
    // The child asks: the answer is said, and the place glows.
    cpAsk(t, st) {
      if (t.phase === 'spot') {
        st.sayNow = t.ids.map(id => CHANGES[id].news).join(' ');
        return 'step';
      }
      const m = nextMove(t);
      if (!m) return;
      t.hint = m.room || null;
      st.sayNow = m.say;
      return 'step';
    }
  },
  drop(t, st, drag, drop) {
    if (t.phase !== 'fix') return;
    if (drag.startsWith('opt:'))
      return drop.startsWith('slot:') ? this.act.cpOpt(t, st, drag.slice(4)) : undefined;
    if (!drag.startsWith('card:')) return;
    const i = +drag.slice(5);
    if (t.mine[i]?.off || t.mine[i]?.chosen) return;
    if (drop.startsWith('slot:')) {
      const j = +drop.slice(5);
      if (j === i) return;
      t.held = i;
      return this.act.cpCard(t, st, j);
    }
    t.held = i;
    if (drop.startsWith('room:')) return this.act.cpRoom(t, st, drop.slice(5));
    if (drop === 'off') return this.act.cpOff(t, st);
  },
  praise: () => tr('Your plan is ready!')
};
