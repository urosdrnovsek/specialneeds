// Garden robot (thinking & order): a little robot has to reach a thirsty plant and water it. The child
// plans the way with arrow cards (tap an arrow, or drag it into the plan; tap an arrow in the plan to
// take it out), then presses Go. The robot follows the plan exactly, square by square, and leaves a
// trail: if a rock is in the way it stops with a bump, if it stops in the wrong place the game says how
// far the plant still is. When it ends on the plant, the plant flowers. Ages 3–5 plan a straight line;
// 5–8 turn a corner; 8–12 go round rocks. Planning a sequence of steps before acting.
import { term } from '../../data/terms.js';
import { tr, localize, trn } from '../../core/i18n.js';
import { html, raw, esc } from '../../core/html.js';
import { pickTarget } from '../../engine/session.js';
import { bandStep } from '../../core/age.js';
import { reducedMotion } from '../../core/util.js';

const O = '#2e3a3f';
const MOVES = { U: [0, -1, 'up'], D: [0, 1, 'down'], L: [-1, 0, 'left'], R: [1, 0, 'right'] };
localize(MOVES, '*');
// Gardens for each age group: size, robot, plant and rocks ([col, row]).
export const GARDENS = {
  a: { cols: 4, rows: 1, start: [0, 0], plant: [3, 0], rocks: [] },
  b: { cols: 4, rows: 1, start: [3, 0], plant: [0, 0], rocks: [] },
  c: { cols: 1, rows: 4, start: [0, 3], plant: [0, 0], rocks: [] },
  d: { cols: 4, rows: 1, start: [0, 0], plant: [2, 0], rocks: [] },
  e: { cols: 4, rows: 4, start: [0, 3], plant: [3, 0], rocks: [] },
  f: { cols: 4, rows: 4, start: [0, 0], plant: [2, 3], rocks: [[1, 1]] },
  g: { cols: 4, rows: 4, start: [3, 3], plant: [0, 1], rocks: [[2, 2]] },
  h: { cols: 4, rows: 4, start: [1, 0], plant: [3, 2], rocks: [[2, 0]] },
  i: {
    cols: 5,
    rows: 5,
    start: [0, 4],
    plant: [4, 4],
    rocks: [
      [2, 4],
      [2, 3]
    ]
  },
  j: {
    cols: 5,
    rows: 5,
    start: [0, 0],
    plant: [4, 0],
    rocks: [
      [2, 0],
      [2, 1]
    ]
  },
  k: {
    cols: 5,
    rows: 5,
    start: [2, 4],
    plant: [2, 0],
    rocks: [
      [1, 2],
      [2, 2],
      [3, 2]
    ]
  },
  l: {
    cols: 5,
    rows: 5,
    start: [0, 2],
    plant: [4, 2],
    rocks: [
      [2, 1],
      [2, 2],
      [2, 3]
    ]
  }
};
const MAX = [5, 8, 10];
const key = ([c, r]) => `${c},${r}`;

/** Where the plan takes the robot: the squares visited, and where (if anywhere) it bumps. */
export function run(g, plan) {
  let [c, r] = g.start;
  const path = [[c, r]];
  for (let i = 0; i < plan.length; i++) {
    const [dc, dr] = MOVES[plan[i]];
    const n = [c + dc, r + dr];
    if (n[0] < 0 || n[1] < 0 || n[0] >= g.cols || n[1] >= g.rows) return { path, bump: i, why: 'edge' };
    if (g.rocks.some(x => key(x) === key(n))) return { path, bump: i, why: 'rock' };
    [c, r] = n;
    path.push(n);
  }
  return { path, bump: -1 };
}
/** The shortest moves from a square to the plant (round the rocks). */
export function route(g, from) {
  const seen = new Map([[key(from), []]]);
  const queue = [from];
  while (queue.length) {
    const p = queue.shift();
    if (key(p) === key(g.plant)) return seen.get(key(p));
    for (const [m, [dc, dr]] of Object.entries(MOVES)) {
      const n = [p[0] + dc, p[1] + dr];
      if (n[0] < 0 || n[1] < 0 || n[0] >= g.cols || n[1] >= g.rows) continue;
      if (g.rocks.some(x => key(x) === key(n)) || seen.has(key(n))) continue;
      seen.set(key(n), [...seen.get(key(p)), m]);
      queue.push(n);
    }
  }
  return null;
}
const arrow = (m, cls = '') => {
  const rot = { U: 0, R: 90, D: 180, L: 270 }[m];
  return `<svg viewBox="0 0 40 40" aria-hidden="true" class="bot-arrow ${cls}"><g transform="rotate(${rot} 20 20)"><path d="M20 5L33 20H25V35H15V20H7Z" fill="#ffd76a" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/></g></svg>`;
};
// The robot in a 1 × 1 square, centred on (0, 0); its wheels touch the bottom of its square.
const BOT = `<g class="bot"><rect x="-.28" y="-.3" width=".56" height=".46" rx=".1" fill="#cfe3ef" stroke="${O}" stroke-width=".04"/><circle cx="-.12" cy="-.1" r=".06" fill="${O}"/><circle cx=".12" cy="-.1" r=".06" fill="${O}"/><path d="M0 -.3V-.42" stroke="${O}" stroke-width=".04"/><circle cx="0" cy="-.44" r=".05" fill="#e2675b"/><path d="M.28 -.02H.4V-.16" fill="none" stroke="${O}" stroke-width=".05" stroke-linecap="round"/><rect x=".34" y="-.28" width=".14" height=".12" rx=".03" fill="#5b8fd9" stroke="${O}" stroke-width=".03"/><circle cx="-.16" cy=".26" r=".1" fill="${O}"/><circle cx=".16" cy=".26" r=".1" fill="${O}"/><rect x="-.22" y=".14" width=".44" height=".08" fill="#9cc3dc" stroke="${O}" stroke-width=".03"/></g>`;
const ROCK = (c, r) =>
  `<path d="M${c + 0.14} ${r + 0.84}Q${c + 0.12} ${r + 0.42} ${c + 0.42} ${r + 0.3}Q${c + 0.74} ${r + 0.24} ${c + 0.86} ${r + 0.6}L${c + 0.88} ${r + 0.84}Z" fill="#9aa6b2" stroke="${O}" stroke-width=".04" stroke-linejoin="round"/>`;
const PLANT = (c, r, open, delay = 0) =>
  `<g class="plant${open ? ' open' : ''}" style="animation-delay:${delay}s"><path d="M${c + 0.3} ${r + 0.66}H${c + 0.7}L${c + 0.64} ${r + 0.9}H${c + 0.36}Z" fill="#c4613f" stroke="${O}" stroke-width=".04"/><path d="M${c + 0.5} ${r + 0.66}V${r + 0.36}" stroke="#4f8a3f" stroke-width=".05"/><path d="M${c + 0.5} ${r + 0.54}Q${c + 0.34} ${r + 0.44} ${c + 0.3} ${r + 0.52}Q${c + 0.38} ${r + 0.6} ${c + 0.5} ${r + 0.54}Z" fill="#6cbf6a" stroke="${O}" stroke-width=".02"/>${
    open
      ? [0, 72, 144, 216, 288]
          .map(a => {
            const x = c + 0.5 + 0.11 * Math.cos((a * Math.PI) / 180),
              y = r + 0.28 + 0.11 * Math.sin((a * Math.PI) / 180);
            return `<circle cx="${x.toFixed(3)}" cy="${y.toFixed(3)}" r=".08" fill="#ffd76a" stroke="${O}" stroke-width=".02"/>`;
          })
          .join('') + `<circle cx="${c + 0.5}" cy="${r + 0.28}" r=".07" fill="#e2675b"/>`
      : `<circle cx="${c + 0.5}" cy="${r + 0.32}" r=".06" fill="#6cbf6a" stroke="${O}" stroke-width=".02"/>`
  }</g>`;

export const icon = `<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="6" y="6" width="52" height="52" rx="8" fill="#bfe3a8" stroke="${O}" stroke-width="3"/><path d="M6 32H58M32 6V58" stroke="#8cc276" stroke-width="2"/><rect x="11" y="38" width="16" height="13" rx="3" fill="#cfe3ef" stroke="${O}" stroke-width="2"/><circle cx="16" cy="43" r="1.6" fill="${O}"/><circle cx="22" cy="43" r="1.6" fill="${O}"/><circle cx="45" cy="18" r="6" fill="#ffd76a" stroke="${O}" stroke-width="2"/><circle cx="45" cy="18" r="2.4" fill="#e2675b"/><path d="M27 44H40V26" fill="none" stroke="${O}" stroke-width="2.5" stroke-dasharray="3 3"/></svg>`;

export default {
  id: 'robot',
  icon,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const step = bandStep(state.child);
    const id = GARDENS[target] ? target : 'a';
    return { target, step, garden: id, plan: [], ran: null, watered: false, max: MAX[step] || 8 };
  },
  say(t) {
    if (!t.plan.length) return tr('Plan the robot’s way to the plant with the arrows. Then press Go.');
    return trn(
      t.plan.length,
      'Your plan has {n} arrow. Press Go to try it.',
      'Your plan has {n} arrows. Press Go to try it.'
    );
  },
  model(t) {
    const g = GARDENS[t.garden];
    const r = run(g, t.plan);
    if (r.bump >= 0)
      return tr`Arrow ${r.bump + 1} goes into ${r.why === 'rock' ? tr('a rock') : tr('the fence')}. Take it out.`;
    const end = r.path.at(-1);
    if (key(end) === key(g.plant)) return tr('The plan reaches the plant. Press Go!');
    const way = route(g, end);
    if (!way || t.plan.length + way.length > t.max) return tr('Take the last arrow out and try another way.');
    return tr`Next, the robot goes ${term(MOVES[way[0]][2])}. Add that arrow.`;
  },
  cue(t) {
    if (t.watered) return '';
    const g = GARDENS[t.garden];
    const r = run(g, t.plan);
    if (r.bump >= 0) return `[data-act="unplan"][data-arg="${r.bump}"]`;
    const end = r.path.at(-1);
    if (key(end) === key(g.plant)) return '[data-act="go"]';
    const way = route(g, end);
    if (!way || t.plan.length + way.length > t.max)
      return `[data-act="unplan"][data-arg="${t.plan.length - 1}"]`;
    return `[data-act="add"][data-arg="${way[0]}"]`;
  },
  view(t, st) {
    const g = GARDENS[t.garden];
    const shown = t.ran?.path || [g.start];
    const at = shown.at(-1);
    const moves = shown.length > 1 && !reducedMotion();
    const pts = shown.map(([c, r]) => `${c + 0.5} ${r + 0.5}`);
    const dur = Math.max(0.4, (shown.length - 1) * 0.35);
    // On the plant's square the robot finishes a little to the left, behind the flowering plant,
    // so the plant (the result) is never hidden under the robot.
    const home = t.watered ? ` ${at[0] + 0.26} ${at[1] + 0.5}` : '';
    const robot = moves
      ? `<g><animateMotion dur="${dur}s" fill="freeze" path="M${pts.join('L')}${home ? 'L' + home : ''}"/>${BOT}</g>`
      : `<g transform="translate(${home || `${at[0] + 0.5} ${at[1] + 0.5}`})">${BOT}</g>`;
    const plant = PLANT(g.plant[0], g.plant[1], t.watered, moves ? dur : 0);
    const usable = Object.keys(MOVES).filter(m => t.step || (g.rows === 1 ? 'LR' : 'UD').includes(m));
    return html`<div class="bot-game">
      <div class="bot-board" style="--cols:${g.cols};--rows:${g.rows}">
        ${raw(
          `<svg viewBox="-.05 -.05 ${g.cols + 0.1} ${g.rows + 0.1}" role="img" aria-label="${esc(tr`The garden: ${g.cols} by ${g.rows} squares. The robot is at column ${g.start[0] + 1}, row ${g.start[1] + 1}; the plant at column ${g.plant[0] + 1}, row ${g.plant[1] + 1}`)}${g.rocks.length ? esc(tr`; ${g.rocks.length} rocks`) : ''}.">${Array.from(
            { length: g.cols * g.rows },
            (_, i) =>
              `<rect x="${i % g.cols}" y="${Math.floor(i / g.cols)}" width="1" height="1" fill="${((i % g.cols) + Math.floor(i / g.cols)) % 2 ? '#bfe3a8' : '#b2da98'}" stroke="#8cc276" stroke-width=".03"/>`
          ).join('')}${g.rocks.map(([c, r]) => ROCK(c, r)).join('')}${t.watered ? '' : plant}${
            shown.length > 1
              ? `<polyline points="${pts.join(' ')}" fill="none" stroke="#7a5a3a" stroke-width=".06" stroke-dasharray=".12 .1" stroke-linecap="round"/>`
              : ''
          }${t.ran?.bump >= 0 ? `<text x="${at[0] + 0.5}" y="${at[1] + 0.16}" font-size=".3" text-anchor="middle">💥</text>` : ''}${robot}${t.watered ? plant : ''}</svg>`
        )}
      </div>
      <div class="bot-side">
        <div
          class="bot-plan ${st.wrongId === 'go' ? 'nope' : ''}"
          data-drop="plan"
          aria-label="${tr`The plan`}"
        >
          ${t.plan.length
            ? t.plan.map(
                (m, i) =>
                  html`<button
                    class="bot-card in ${t.ran?.bump === i ? 'bumped' : ''}"
                    data-act="unplan"
                    data-arg="${i}"
                    aria-label="${tr`Arrow ${i + 1}: ${term(MOVES[m][2])}. Tap to take it out.`}"
                  >
                    ${raw(arrow(m))}
                  </button>`
              )
            : html`<i class="bot-empty">${tr`Plan: put arrows here`}</i>`}
        </div>
        <div class="bot-cards" role="group" aria-label="${tr`Arrows`}">
          ${usable.map(
            m =>
              html`<button
                class="bot-card"
                data-act="add"
                data-arg="${m}"
                data-drag="${m}"
                aria-label="${term(MOVES[m][2])}"
                ${t.watered || t.plan.length >= t.max ? 'disabled' : ''}
              >
                ${raw(arrow(m))}<span>${term(MOVES[m][2])}</span>
              </button>`
          )}
        </div>
        <button class="big-btn go bot-go" data-act="go" ${t.watered ? 'disabled' : ''}>${tr`▶ Go`}</button>
      </div>
    </div>`;
  },
  act: {
    add(t, st, m) {
      if (t.watered || !MOVES[m] || t.plan.length >= t.max) return;
      t.plan.push(m);
      t.ran = null;
      return 'step';
    },
    unplan(t, st, i) {
      if (t.watered || t.plan[+i] === undefined) return;
      t.plan.splice(+i, 1);
      t.ran = null;
      return 'step';
    },
    go(t, st) {
      if (t.watered) return;
      const g = GARDENS[t.garden];
      if (!t.plan.length) {
        st.sayNow = tr('Put some arrows in the plan first.');
        return 'step';
      }
      const r = run(g, t.plan);
      t.ran = r;
      if (r.bump >= 0) {
        st.wrongId = 'go';
        st.wrongSay = tr`Bump! Arrow ${r.bump + 1} goes into ${r.why === 'rock' ? tr('a rock') : tr('the fence')}.`;
        return 'wrong';
      }
      const end = r.path.at(-1);
      if (key(end) !== key(g.plant)) {
        const far = Math.abs(end[0] - g.plant[0]) + Math.abs(end[1] - g.plant[1]);
        st.wrongId = 'go';
        st.wrongSay = trn(
          far,
          'The robot stopped {n} square away from the plant. Change the plan.',
          'The robot stopped {n} squares away from the plant. Change the plan.'
        );
        return 'wrong';
      }
      t.watered = true;
      st.sayNow = tr('Splash! The plant flowers.');
      return 'right';
    }
  },
  drop(t, st, drag, drop) {
    if (drop === 'plan') return this.act.add(t, st, drag);
  },
  linger: t => Math.round(Math.max(0.4, ((t.ran?.path.length || 1) - 1) * 0.35) * 1000) + 300,
  praise: t => tr`The robot followed your plan of ${t.plan.length} arrows to the plant.`
};
