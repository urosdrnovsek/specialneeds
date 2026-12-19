// Traffic light toys (attention & self-control): Teddy asks for toys to be tidied: “Put the car on the
// top shelf.” A traffic light says what to do: GREEN means do it, RED means stop and keep still (tap the
// Stay still hand instead), and for ages 8–12 PURPLE means do the opposite (top ↔ bottom, in the box ↔
// on the mat). Move a toy by tapping it and then its place, or by dragging it. There is no clock: the
// skill is to stop and check the light before acting. Games like Red Light, Purple Light, played with
// rules that change and get harder, improved young children's self-regulation (Tominey & McClelland,
// 2011; Schmitt et al., 2015). Ages 3–5 use green and red; 5–8 get more turns; 8–12 add purple.
// Ages 8–12 play in a club workshop instead of a playroom: a friend asks for the club's tools (hammer,
// tape, paintbrush, screwdriver) to go on the shelves, in the toolbox or on the workbench.
import { term } from '../../data/terms.js';
import { tr, localize } from '../../core/i18n.js';
import { html, raw } from '../../core/html.js';
import { pickTarget } from '../../engine/session.js';
import { rng } from '../../core/util.js';
import { bandStep } from '../../core/age.js';
import { tile } from '../../art/tokens.js';
import { KIDS, kidHead } from '../../art/children.js';

const O = '#2e3a3f';
export const SPOTS = {
  top: { name: 'top shelf', say: 'on the top shelf', opp: 'bottom' },
  bottom: { name: 'bottom shelf', say: 'on the bottom shelf', opp: 'top' },
  box: { name: 'toy box', say: 'in the toy box', opp: 'mat' },
  mat: { name: 'mat', say: 'on the mat', opp: 'box' }
};
localize(SPOTS, '*');
export const TOYS = {
  ball: { pic: 'ball', name: 'ball' },
  car: { pic: 'toy-car', name: 'car' },
  teddy: { pic: 'teddy-bear', name: 'teddy' },
  duck: { pic: 'duck', name: 'duck' }
};
localize(TOYS, '*');
const LIGHT = {
  green: { say: 'Green: do it.', fill: '#2fa84f', ink: '#1d6b34' },
  red: { say: 'Red: stop! Keep still.', fill: '#d94b4b', ink: '#a8262a' },
  purple: { say: 'Purple: do the opposite!', fill: '#8e5bd1', ink: '#6a35b0' }
};
localize(LIGHT, '*');
// Ages 8–12 play the same game in a club workshop: a friend asks for the club's tools to be put away.
// The places keep their ids (top, bottom, box, mat), so the rules and opposites are the same.
const WORKSHOP = {
  spots: {
    top: { name: 'top shelf', say: 'on the top shelf' },
    bottom: { name: 'bottom shelf', say: 'on the bottom shelf' },
    box: { name: 'toolbox', say: 'in the toolbox' },
    mat: { name: 'workbench', say: 'on the workbench' }
  },
  toys: {
    ball: { pic: 'hammer', name: 'hammer' },
    car: { pic: 'tape', name: 'tape' },
    teddy: { pic: 'paintbrush', name: 'paintbrush' },
    duck: { pic: 'screwdriver', name: 'screwdriver' }
  }
};
localize(WORKSHOP, '*');
/** The words and pictures for a turn's setting: the playroom, or the club workshop for ages 8–12. */
const spotOf = (t, s) => (t.room === 'workshop' ? WORKSHOP.spots[s] : SPOTS[s]);
const toyOf = (t, k) => (t.room === 'workshop' ? WORKSHOP.toys[k] : TOYS[k]);
const asker = t => (t.room === 'workshop' ? t.friend : tr('Teddy'));
/** The place a toy should go to under a light (null on red: nothing moves). */
export const goalSpot = (ask, light) =>
  light === 'red' ? null : light === 'purple' ? SPOTS[ask.spot].opp : ask.spot;
/** A list of requests and lights; every green or purple request really moves a toy somewhere new. */
export function plan(step, r, calm) {
  const n = calm ? 4 : [5, 6, 7][step];
  const lights =
    step === 2
      ? r.shuffle(['green', 'green', 'red', 'red', 'purple', 'purple', 'purple']).slice(0, n)
      : r.shuffle(['green', 'green', 'green', 'red', 'red', 'green']).slice(0, n);
  // Never start on red: bring the first go light to the front.
  const go = lights.findIndex(l => l !== 'red');
  if (go > 0) lights.unshift(...lights.splice(go, 1));
  const where = { ball: 'mat', car: 'box', teddy: 'top', duck: 'bottom' };
  const toys = Object.keys(TOYS).slice(0, step === 0 ? 3 : 4);
  const at = { ...where };
  const asks = lights.map(light => {
    const toy = r.pick(toys);
    const spots = Object.keys(SPOTS).filter(s => goalSpot({ spot: s }, light) !== at[toy]);
    const spot = r.pick(spots);
    const to = goalSpot({ spot }, light);
    if (to) at[toy] = to;
    return { toy, spot, light };
  });
  return { asks, at: Object.fromEntries(toys.map(t => [t, where[t]])) };
}

export const icon = `<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="20" y="4" width="24" height="56" rx="8" fill="#3d4a50" stroke="${O}" stroke-width="3"/><circle cx="32" cy="16" r="7" fill="#d94b4b"/><circle cx="32" cy="32" r="7" fill="#8e5bd1"/><circle cx="32" cy="48" r="7" fill="#2fa84f"/></svg>`;

export default {
  id: 'lights',
  icon,
  make({ goal, state, entry, round, seed, activity, friend }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const r = rng(seed + round * 83 + String(target).length);
    const step = bandStep(state.child);
    const p = plan(step, r, state.child.calm);
    // Ages 8–12: the club workshop, where the friend whose course this is asks (Lily if none).
    const room = step === 2 ? 'workshop' : 'playroom';
    const kid = KIDS.find(k => k.name === friend) || KIDS.find(k => k.id === 'lily');
    return { target, step, room, friend: kid.name, kid: kid.id, asks: p.asks, at: p.at, now: 0, held: null };
  },
  say(t) {
    const a = t.asks[t.now];
    if (!a) return '';
    if (t.held) return tr`Where does the ${toyOf(t, t.held).name} go?`;
    return tr`${asker(t)} says: “Put the ${toyOf(t, a.toy).name} ${spotOf(t, a.spot).say}.” Look at the light!`;
  },
  model(t) {
    const a = t.asks[t.now];
    if (!a) return '';
    const to = goalSpot(a, a.light);
    if (!to) return tr('The light is red: tap “Stay still” and move nothing.');
    return a.light === 'purple'
      ? tr`Purple means the opposite: not ${spotOf(t, a.spot).say} but ${spotOf(t, to).say}.`
      : tr`Green means do it: put the ${toyOf(t, a.toy).name} ${spotOf(t, to).say}.`;
  },
  cue(t) {
    const a = t.asks[t.now];
    if (!a) return '';
    const to = goalSpot(a, a.light);
    if (!to) return '[data-act="still"]';
    return t.held === a.toy ? `[data-act="spot"][data-arg="${to}"]` : `[data-act="toy"][data-arg="${a.toy}"]`;
  },
  view(t, st) {
    const a = t.asks[t.now] || t.asks[t.asks.length - 1];
    const done = t.now >= t.asks.length;
    const toysAt = s => Object.keys(t.at).filter(k => t.at[k] === s);
    const toyBtn = k =>
      html`<button
        class="lt-toy ${t.held === k ? 'held' : ''}"
        data-act="toy"
        data-arg="${k}"
        data-drag="${k}"
        aria-pressed="${t.held === k ? 'true' : 'false'}"
        aria-label="${toyOf(t, k).name}, ${spotOf(t, t.at[k]).say}"
        ${done ? 'disabled' : ''}
      >
        ${raw(tile(toyOf(t, k).pic, 'lt-pic'))}<span>${toyOf(t, k).name}</span>
      </button>`;
    const spot = (s, extra = '') =>
      html`<div
        class="lt-spot lt-${s} ${st.wrongId === s ? 'nope' : ''} ${t.held ? 'ready' : ''}"
        data-drop="s-${s}"
      >
        <button
          class="lt-target"
          data-act="spot"
          data-arg="${s}"
          aria-label="${spotOf(t, s).name}"
          ${done ? 'disabled' : ''}
        ></button>
        <span class="lt-toys">${toysAt(s).map(toyBtn)}</span>
        ${raw(extra)}
        <small aria-hidden="true">${spotOf(t, s).name}</small>
      </div>`;
    const kid = KIDS.find(k => k.id === t.kid);
    const face = t.room === 'workshop' && kid ? kidHead(kid, '8-12', 'lt-face') : tile('teddy-bear', 'sm');
    return html`<div class="lt lt-in-${t.room || 'playroom'} ${done ? 'done' : ''}">
      <div class="lt-ask">
        <div
          class="lt-light ${a.light} ${st.wrongId === 'still' ? 'nope' : ''}"
          role="img"
          aria-label="${tr`The light is ${term(a.light)}`}"
        >
          ${['red', 'purple', 'green']
            .filter(c => t.step === 2 || c !== 'purple')
            .map(c => raw(`<i class="${c} ${a.light === c && !done ? 'on' : ''}"></i>`))}
        </div>
        <p class="lt-says">
          ${raw(face)}<span
            >${tr`“Put the ${toyOf(t, a.toy).name} ${spotOf(t, a.spot).say}.”`}<br /><b
              style="color:${LIGHT[a.light].ink}"
              >${LIGHT[a.light].say}</b
            ></span
          >
        </p>
        <button
          class="lt-still ${st.wrongId === 'still' ? 'nope' : ''}"
          data-act="still"
          ${done ? 'disabled' : ''}
        >
          <span class="tok" aria-hidden="true"><span class="tok-emoji">✋</span></span
          >${tr`Stay still`}
        </button>
      </div>
      <div class="lt-room">
        <div class="lt-shelves">${spot('top')}${spot('bottom')}</div>
        <div class="lt-floor">
          ${spot('box', '<span class="lt-box-front" aria-hidden="true"></span>')}${spot('mat')}
        </div>
      </div>
      <p class="lt-count" aria-live="polite">
        ${tr`${Math.min(t.now, t.asks.length)} of ${t.asks.length} done`}
      </p>
    </div>`;
  },
  act: {
    toy(t, st, k) {
      if (!TOYS[k] || !t.at[k] || t.now >= t.asks.length) return;
      t.held = t.held === k ? null : k;
      return 'say';
    },
    spot(t, st, s) {
      const a = t.asks[t.now];
      if (!a || !SPOTS[s]) return;
      if (!t.held) {
        st.sayNow = t.room === 'workshop' ? tr('First pick a tool.') : tr('First pick a toy.');
        return 'step';
      }
      const k = t.held;
      t.held = null;
      const to = goalSpot(a, a.light);
      if (!to) {
        st.wrongId = 'still';
        st.wrongSay = tr`Stop! The light is red: red means keep still. The ${toyOf(t, k).name} stays where it was.`;
        return 'wrong';
      }
      if (k !== a.toy) {
        st.wrongId = s;
        st.wrongSay = tr`${asker(t)} asked for the ${toyOf(t, a.toy).name}, not the ${toyOf(t, k).name}.`;
        return 'wrong';
      }
      if (s !== to) {
        st.wrongId = s;
        st.wrongSay =
          a.light === 'purple'
            ? tr`The light is purple: do the opposite. Not ${spotOf(t, a.spot).say}, but ${spotOf(t, to).say}.`
            : tr`${asker(t)} said ${spotOf(t, a.spot).say}.`;
        return 'wrong';
      }
      t.at[k] = s;
      return advance(t, st, a.light === 'purple' ? tr('The opposite, yes!') : tr('Done!'));
    },
    still(t, st) {
      const a = t.asks[t.now];
      if (!a) return;
      t.held = null;
      if (a.light !== 'red') {
        st.wrongId = 'still';
        st.wrongSay =
          a.light === 'green'
            ? tr`The light is green: green means go. ${t.room === 'workshop' ? tr('Move the tool.') : tr('Move the toy.')}`
            : t.room === 'workshop'
              ? tr('Purple means do the opposite: move the tool.')
              : tr('Purple means do the opposite: move the toy.');
        return 'wrong';
      }
      return advance(t, st, tr('You stopped. Red means stop!'));
    }
  },
  drop(t, st, drag, drop) {
    if (!TOYS[drag] || !/^s-/.test(drop)) return;
    t.held = drag;
    return this.act.spot(t, st, drop.slice(2));
  },
  linger: () => 600,
  // One short finished message (the last move's own feedback is not repeated in front of it).
  doneSay: t =>
    t.room === 'workshop'
      ? tr('The workshop is tidy! You checked the light before every move.')
      : tr('All tidy! You checked the light before every move.'),
  praise: () => tr('You checked the light every time before you moved.')
};

function advance(t, st, words) {
  t.now++;
  if (t.now >= t.asks.length) {
    st.sayNow = tr`${words} All tidy!`;
    return 'right';
  }
  const next = t.asks[t.now];
  st.sayNow = tr`${words} New light: ${term(next.light)}.`;
  return 'step';
}
