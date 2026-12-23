// Make Enough for Everyone (numbers): one-to-one correspondence at a snack table.
//  1. Teddy shows how first (first turn only): at the first table he gives each person one cup,
//     one at a time, saying who it is for.
//  2. The child sets the next table: one cup for each person sitting there, by tapping a seat or
//     dragging a cup from the stack onto it. An empty chair gets nothing: nobody is sitting there yet.
//  3. The child checks: “Does everyone have one?” Anyone still without one says so.
//  4. Only then does another person sit down in the empty chair, and the child gives them one too.
// Each turn uses a new thing (cups, then plates, then spoons): the same idea with a new example.
// Ages 3–5 start with two people, 5–8 with three and 8–12 with four. Ages 8–12 count first and
// take that many from the cupboard, so they may need to fetch one more or put one back.
// Teaching follows explicit modelling, small steps and concrete objects (see the goal's evidence).
import { tr, localize, trn, countWord, english } from '../../core/i18n.js';
import { html, raw } from '../../core/html.js';
import { pickTarget } from '../../engine/session.js';
import { rng } from '../../core/util.js';
import { bandStep } from '../../core/age.js';
import { KIDS, kidSvg } from '../../art/children.js';
import { teddy } from '../../art/scenes.js';
import { kept } from '../../engine/keep.js';

const O = '#2e3a3f';
const kid = id => KIDS.find(k => k.id === id);

// ---------- the things (each drawn standing or lying on a table top at y = 0, centred on x = 0) ----------
export const THINGS = {
  cup: {
    one: 'cup',
    many: 'cups',
    art: `<path d="M-9 -20H9L7 0H-7Z" fill="#7cc4e8" stroke="${O}" stroke-width="2" stroke-linejoin="round"/><path d="M9 -15Q16 -14 14 -8Q13 -5 8 -5" fill="none" stroke="${O}" stroke-width="2"/>`
  },
  plate: {
    one: 'plate',
    many: 'plates',
    art: `<ellipse cx="0" cy="-3" rx="16" ry="4" fill="#fff" stroke="${O}" stroke-width="2"/><ellipse cx="0" cy="-3.6" rx="8" ry="2" fill="none" stroke="#c9d6dc" stroke-width="1.5"/>`
  },
  spoon: {
    one: 'spoon',
    many: 'spoons',
    art: `<path d="M-15 -1.5H4" stroke="#9aa3ad" stroke-width="3" stroke-linecap="round"/><ellipse cx="10" cy="-2" rx="6" ry="2.6" fill="#c3cad1" stroke="${O}" stroke-width="1.5"/>`
  }
};
localize(THINGS, ['one', 'many']);
const thingSvg = (name, cls = 'ec-thing-pic') =>
  `<svg viewBox="-20 -24 40 28" class="${cls}" aria-hidden="true"><g>${THINGS[name].art}</g></svg>`;

/** A stack of the things in the cupboard tray: cups nest, plates and spoons pile up. */
function stackSvg(name, n) {
  const shown = Math.min(n, 6);
  const rows = Array.from({ length: shown }, (_, i) => {
    const y = name === 'cup' ? -i * 5 : -i * 4;
    return `<g transform="translate(0 ${y})">${THINGS[name].art}</g>`;
  }).join('');
  return `<svg viewBox="-24 -${shown * 5 + 26} 48 ${shown * 5 + 30}" class="ec-stack-pic" aria-hidden="true"><path d="M-22 1H22" stroke="${O}" stroke-width="2.5" stroke-linecap="round"/>${rows}</svg>`;
}

// One place at the table, side view (100 × 130): a chair back, the person sitting on the chair
// behind the table (their legs are hidden by it), the table top with the thing standing on it.
function seatSvg(person, thing) {
  const chair = `<path d="M18 34Q18 22 30 22H70Q82 22 82 34V100H18Z" fill="#c98f5e" stroke="${O}" stroke-width="2.5"/><path d="M26 32H74" stroke="#a86f42" stroke-width="3"/>`;
  // The upper half of the friend, standing in for someone sitting: the table top covers the rest.
  const who = person
    ? `<svg x="8" y="10" width="84" height="100" viewBox="14 0 112 133">${kidSvg(kid(person), 'happy')
        .replace(/^<svg[^>]*>/, '')
        .replace(/<\/svg>$/, '')}</svg>`
    : '';
  const table = `<rect x="-2" y="96" width="104" height="10" fill="#e9c58f" stroke="${O}" stroke-width="2.5"/><rect x="-2" y="106" width="104" height="24" fill="#d2a46a" stroke="${O}" stroke-width="2.5"/>`;
  const item = thing ? `<g transform="translate(50 103)">${THINGS[thing].art}</g>` : '';
  return `<svg viewBox="0 0 100 130" class="ec-seat-pic" aria-hidden="true">${chair}${who}${table}${item}</svg>`;
}

export const icon = `<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="4" y="38" width="56" height="8" fill="#e9c58f" stroke="${O}" stroke-width="2.5"/><rect x="8" y="46" width="6" height="14" fill="#d2a46a" stroke="${O}" stroke-width="2"/><rect x="50" y="46" width="6" height="14" fill="#d2a46a" stroke="${O}" stroke-width="2"/><g transform="translate(16 40) scale(.7)">${THINGS.cup.art}</g><g transform="translate(32 40) scale(.7)">${THINGS.cup.art}</g><g transform="translate(48 40) scale(.7)">${THINGS.cup.art}</g><circle cx="16" cy="18" r="7" fill="#f2c9a0" stroke="${O}" stroke-width="2"/><circle cx="32" cy="18" r="7" fill="#8d5a3b" stroke="${O}" stroke-width="2"/><circle cx="48" cy="18" r="7" fill="#f2c9a0" stroke="${O}" stroke-width="2"/></svg>`;

const name = (t, i) => kid(t.seats[i])?.name || tr('Someone');
const sitting = t => t.seats.map((p, i) => (p ? i : -1)).filter(i => i >= 0);
const needs = t => sitting(t).filter(i => !t.given[i]);
const inStack = t => t.stack;

export default {
  id: 'enough',
  icon,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const thing = THINGS[target] ? target : 'cup';
    const r = rng(seed + round * 59),
      step = bandStep(state.child),
      people = (state.child.calm ? 2 : 2 + step) + (round > 1 ? 1 : 0),
      friends = r.shuffle(KIDS.map(k => k.id));
    // The last chair is empty: the person who joins sits there once everyone else has one.
    const seats = [...friends.slice(0, people), null];
    const first = round === 0 && !activity.watched;
    activity.watched = true;
    return {
      target: thing,
      thing,
      step,
      seats,
      joiner: friends[people],
      given: seats.map(() => false),
      moves: [],
      // The modelled table: Teddy gives a cup to each of two friends (other friends than the child's table).
      demo: first ? { seats: friends.slice(people + 1, people + 3), given: [false, false] } : null,
      phase: first ? 'watch' : step >= 2 ? 'count' : 'set',
      joined: false,
      // How many are in the tray: enough and two spare, or (ages 8–12) the number the child counted.
      stack: step >= 2 ? 0 : people + 3,
      taken: 0,
      held: false,
      checked: false
    };
  },
  say(t) {
    const th = THINGS[t.thing];
    if (t.phase === 'watch')
      return t.demo.given.every(Boolean)
        ? tr`Everyone at Teddy’s table has one ${th.one}. Now you set the next table.`
        : tr`Watch Teddy: one ${th.one} for each person.`;
    if (t.phase === 'count')
      return tr`How many ${th.many} do we need? Count the people, then take that many.`;
    if (t.joined && !t.given[t.seats.length - 1])
      return tr`${name(t, t.seats.length - 1)} sat down. Does everyone still have one?`;
    return tr`Give each person one ${th.one}. Then check: does everyone have one?`;
  },
  doneSay(t) {
    const n = sitting(t).length,
      th = THINGS[t.thing];
    return tr`Everyone has one ${th.one}: ${n} people, ${n} ${countWord(n, th.many)}.`;
  },
  donePic: t => thingSvg(t.thing, 'ec-done-pic'),
  model(t) {
    const th = THINGS[t.thing];
    if (t.phase === 'watch') return tr('Tap “Show me” and watch Teddy.');
    if (t.phase === 'count')
      return tr`Count the people: ${sitting(t).length}. Take ${sitting(t).length} ${countWord(sitting(t).length, th.many, true)}.`;
    const left = needs(t);
    if (left.length) return tr`${name(t, left[0])} still needs one ${th.one}.`;
    return tr('Everyone has one. Tap “Does everyone have one?”.');
  },
  cue(t) {
    if (t.phase === 'watch')
      return t.demo.given.every(Boolean) ? '[data-act="ecNext"]' : '[data-act="ecWatch"]';
    if (t.phase === 'count') return `[data-act="ecCount"][data-arg="${sitting(t).length}"]`;
    const left = needs(t);
    if (left.length && !inStack(t)) return '[data-act="ecMore"]';
    if (left.length) return `[data-act="ecGive"][data-arg="${left[0]}"]`;
    return '[data-act="ecCheck"]';
  },
  focus(t) {
    if (t.phase === 'watch') return '[data-act="ecWatch"]:not([disabled]), [data-act="ecNext"]';
    if (t.phase === 'count') return '[data-act="ecCount"]';
    const left = needs(t);
    return left.length ? `[data-act="ecGive"][data-arg="${left[0]}"]` : '[data-act="ecCheck"]';
  },
  // Toolbar: Change my answer takes the last one given back to the tray.
  undo(t, st) {
    if (st.done || t.phase !== 'set') return null;
    const i = t.moves.filter(x => t.given[x]).at(-1);
    return i === undefined ? null : ['ecTake', String(i)];
  },
  view(t, st) {
    const th = THINGS[t.thing];
    if (t.phase === 'watch') {
      const all = t.demo.given.every(Boolean);
      return html`<div class="ec ec-watch">
        <div class="ec-row">
          <div class="ec-teddy" aria-hidden="true">${raw(teddy({ mood: 'happy' }))}</div>
          <div class="ec-table ec-demo" role="group" aria-label="${tr`Teddy’s table`}">
            ${t.demo.seats.map(
              (p, i) =>
                html`<div
                  class="ec-seat"
                  role="img"
                  aria-label="${kid(p).name}${t.demo.given[i] ? tr`: has a ${th.one}` : ''}"
                >
                  ${raw(seatSvg(p, t.demo.given[i] ? t.thing : null))}<b>${kid(p).name}</b>
                </div>`
            )}
          </div>
        </div>
        ${all
          ? html`<button class="big-btn go ec-next" data-act="ecNext">${tr`Now my table`}</button>`
          : html`<button class="big-btn ec-show" data-act="ecWatch">${tr`▶ Show me`}</button>`}
      </div>`;
    }
    const last = t.seats.length - 1;
    const seats = html`<div class="ec-table" role="group" aria-label="${tr`The snack table`}">
      ${t.seats.map((p, i) => {
        const has = t.given[i],
          label = p
            ? `${kid(p).name}: ${has ? tr`has a ${th.one}` : tr`no ${th.one} yet`}`
            : tr('Empty chair: nobody is sitting here yet');
        return html`<button
          class="ec-seat ${p ? '' : 'empty'} ${has ? 'has' : ''} ${i === last && t.joined
            ? 'joined'
            : ''} ${st.wrongId === String(i) ? 'nope' : ''}"
          data-act="ecGive"
          data-arg="${i}"
          data-drop="seat:${i}"
          aria-label="${label}"
          ${t.phase === 'count' ? html`disabled` : ''}
        >
          ${raw(seatSvg(p, has ? t.thing : null))}<b>${p ? kid(p).name : tr('Empty chair')}</b>
        </button>`;
      })}
    </div>`;
    if (t.phase === 'count')
      return html`<div class="ec ec-count">
        ${seats}
        <div class="ec-numbers" role="group" aria-label="${tr`How many ${th.many} to take?`}">
          ${[2, 3, 4, 5, 6, 7].map(
            n =>
              html`<button class="ec-number" data-act="ecCount" data-arg="${n}">
                <b>${n}</b><span>${n === 1 ? th.one : th.many}</span>
              </button>`
          )}
        </div>
      </div>`;
    return html`<div class="ec ec-set">
      ${seats}
      <div class="ec-side">
        <button
          class="ec-stack ${t.held ? 'on' : ''}"
          data-act="ecPick"
          data-drag="thing"
          aria-pressed="${t.held}"
          aria-label="${tr`${th.many} in the tray: ${t.stack}`}"
          ${kept(!t.stack, 'card')}
        >
          ${raw(stackSvg(t.thing, t.stack))}<span
            >${st.done
              ? tr`${t.stack} left in the tray`
              : `${t.stack} ${t.stack === 1 ? th.one : th.many}`}</span
          >
        </button>
        ${t.step >= 2 && !st.done
          ? html`<button class="soft-btn ec-more" data-act="ecMore">${tr`＋ Get one more`}</button>
              <button class="soft-btn ec-back" data-act="ecBack" ${t.stack ? '' : html`disabled`}>
                ${tr`− Put one back`}
              </button>`
          : ''}
        ${st.done
          ? ''
          : html`<button class="big-btn go ec-check" data-act="ecCheck">
              ${tr`✓ Does everyone have one?`}
            </button>`}
      </div>
    </div>`;
  },
  act: {
    // Teddy gives the next person at his table one.
    ecWatch(t, st) {
      if (t.phase !== 'watch') return;
      const i = t.demo.given.indexOf(false);
      if (i < 0) return;
      t.demo.given[i] = true;
      st.sayNow = tr`Teddy: “One ${THINGS[t.thing].one} for ${kid(t.demo.seats[i]).name}.”`;
      return 'step';
    },
    ecNext(t, st) {
      if (t.phase !== 'watch' || !t.demo.given.every(Boolean)) return;
      t.phase = t.step >= 2 ? 'count' : 'set';
      return 'say';
    },
    // Ages 8–12: count the people and take that many from the cupboard.
    ecCount(t, st, n) {
      if (t.phase !== 'count') return;
      t.stack = +n;
      t.taken = +n;
      t.phase = 'set';
      st.sayNow = tr`You took ${n} ${countWord(n, THINGS[t.thing].many, true)}.`;
      return 'step';
    },
    ecPick(t, st) {
      if (st.done || t.phase !== 'set' || !t.stack) return;
      t.held = !t.held;
      return 'step';
    },
    // One for this seat (from the tray). An empty chair or a person who has one already gets nothing.
    ecGive(t, st, arg) {
      if (st.done || t.phase !== 'set') return;
      const i = +arg,
        th = THINGS[t.thing];
      if (!(i in t.seats)) return;
      t.held = false;
      if (!t.seats[i]) {
        st.sayNow = tr`Nobody is sitting there yet. A ${th.one} is for a person.`;
        return 'miss';
      }
      if (t.given[i]) {
        st.sayNow = tr`${name(t, i)} already has a ${th.one}.`;
        return 'miss';
      }
      if (!t.stack) {
        st.sayNow = tr`The tray is empty.${t.step >= 2 ? tr(' Get one more from the cupboard.') : ''}`;
        return 'step';
      }
      t.stack--;
      t.given[i] = true;
      t.moves.push(i);
      t.checked = false;
      st.sayNow = tr`One ${th.one} for ${name(t, i)}.`;
      return 'step';
    },
    // Change my answer: the last one given goes back to the tray.
    ecTake(t, st, arg) {
      if (st.done || t.phase !== 'set') return;
      const i = +arg;
      if (!t.given[i]) return;
      t.given[i] = false;
      t.stack++;
      t.moves = t.moves.filter(x => x !== i);
      st.sayNow = tr`The ${THINGS[t.thing].one} goes back to the tray.`;
      return 'step';
    },
    ecMore(t, st) {
      if (st.done || t.phase !== 'set') return;
      t.stack++;
      st.sayNow = tr`One more ${THINGS[t.thing].one} from the cupboard.`;
      return 'step';
    },
    ecBack(t, st) {
      if (st.done || t.phase !== 'set' || !t.stack) return;
      t.stack--;
      t.held = false;
      st.sayNow = tr`One ${THINGS[t.thing].one} goes back in the cupboard.`;
      return 'step';
    },
    // The check: someone without one says so; when everyone has one, the next person joins. Once
    // they have one too, the table is ready.
    ecCheck(t, st) {
      if (st.done || t.phase !== 'set') return;
      const th = THINGS[t.thing],
        left = needs(t);
      if (left.length) {
        st.wrongId = String(left[0]);
        st.wrongSay = tr`${name(t, left[0])}: “I still need a ${th.one}!”`;
        return 'wrong';
      }
      if (!t.joined) {
        const last = t.seats.length - 1;
        t.joined = true;
        t.seats[last] = t.joiner;
        st.sayNow = tr`Everyone has one. Look: ${name(t, last)} is coming to sit down!`;
        return 'step';
      }
      if (t.step >= 2 && t.stack) {
        st.sayNow = trn(
          t.stack,
          'Everyone has one, and {n} {thing} is left in the tray. Put it back in the cupboard.',
          'Everyone has one, and {n} {thing} are left in the tray. Put them back in the cupboard.',
          { thing: countWord(t.stack, t.stack === 1 && english() ? th.one : th.many) }
        );
        return 'step';
      }
      return 'right';
    }
  },
  drop(t, st, drag, drop) {
    if (drag !== 'thing' || !drop.startsWith('seat:') || t.phase !== 'set') return;
    return this.act.ecGive(t, st, drop.slice(5));
  },
  praise: () => tr('Enough for everyone!')
};
