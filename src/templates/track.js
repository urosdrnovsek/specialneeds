// Number track: a straight board game with numbered squares in a row (1 to 10). Spin the spinner
// (1 or 2), then move the counter that many squares forward, saying the numbers on the squares as it
// goes ("6, 7"). Playing linear number board games like this helped young children's number sense in
// several studies. Move by tapping the square to land on (or each square in turn), or drag the counter.
import { html, raw } from '../core/html.js';
import { pickTarget } from '../engine/session.js';
import { rng } from '../core/util.js';
import { ICONS } from '../art/scenes.js';

const counter = `<svg viewBox="0 0 60 70" aria-hidden="true" class="track-counter"><ellipse cx="30" cy="64" rx="20" ry="5" fill="#2e3a3f" opacity=".15"/><path d="M14 62Q14 44 30 40Q46 44 46 62Z" fill="#e2675b" stroke="#2e3a3f" stroke-width="3"/><circle cx="30" cy="26" r="15" fill="#e2675b" stroke="#2e3a3f" stroke-width="3"/><circle cx="25" cy="23" r="2.5" fill="#2e3a3f"/><circle cx="35" cy="23" r="2.5" fill="#2e3a3f"/><path d="M24 30Q30 35 36 30" fill="none" stroke="#2e3a3f" stroke-width="2.5" stroke-linecap="round"/></svg>`;
const dots = n =>
  `<svg viewBox="0 0 60 60" aria-hidden="true" class="spin-dots">${(n === 1
    ? [[30, 30]]
    : [
        [19, 30],
        [41, 30]
      ]
  )
    .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="#2e3a3f"/>`)
    .join('')}</svg>`;

export default {
  id: 'track',
  icon: ICONS.track,
  make({ goal, state, entry, round, seed }) {
    const target = pickTarget(state, entry, goal, round, seed);
    const r = rng(seed + round * 53);
    const end = Number(target) || 10;
    // The spins are fixed in advance (1s and 2s), so every game reaches the end.
    const spins = Array.from({ length: end }, () => (r.next() < 0.5 ? 1 : 2));
    return { target: String(end), end, pos: 0, spins, turn: 0, roll: 0, spinning: false };
  },
  say: t =>
    t.roll
      ? `You spun ${t.roll}. Move ${t.roll} ${t.roll === 1 ? 'square' : 'squares'}. Count the numbers as you go.`
      : t.pos
        ? `You are on ${t.pos}. Spin again!`
        : `Get your counter to ${t.end}! Spin the spinner.`,
  model: t => {
    const to = Math.min(t.end, t.pos + t.roll);
    if (!t.roll) return 'Tap the spinner.';
    const nums = [];
    for (let n = t.pos + 1; n <= to; n++) nums.push(n);
    return `${nums.join(', ')}. Put the counter on ${to}.`;
  },
  cue: t =>
    t.roll ? `[data-act="square"][data-arg="${Math.min(t.end, t.pos + t.roll)}"]` : '[data-act="spin"]',
  view(t, st) {
    const squares = Array.from({ length: t.end }, (_, i) => i + 1);
    return html`<div class="track">
      <div class="track-top">
        <button
          class="spinner ${t.roll ? 'spun' : ''}"
          data-act="spin"
          aria-label="${t.roll ? `You spun ${t.roll}` : 'Spin the spinner'}"
          ${t.roll ? 'disabled' : ''}
        >
          <span class="spin-face">${t.roll ? raw(dots(t.roll)) : html`<b>?</b>`}</span>
          <b>${t.roll ? t.roll : 'Spin'}</b>
        </button>
        <p class="track-goal">Get to <b>${t.end}</b>! <span aria-hidden="true">🏁</span></p>
      </div>
      <ol class="track-board" style="--n:${t.end}" aria-label="Number track">
        <li class="track-start ${t.pos === 0 ? 'here' : ''}" ${t.pos === 0 ? '' : 'aria-hidden="true"'}>
          ${t.pos === 0
            ? html`<span class="track-me" data-drag="me" aria-label="Your counter, at the start"
                >${raw(counter)}</span
              >`
            : ''}
          <b>Start</b>
        </li>
        ${squares.map(
          n =>
            html`<li class="track-cell">
              <button
                class="track-sq ${n <= t.pos ? 'past' : ''} ${n === t.pos ? 'here' : ''} ${st.wrongId ===
                String(n)
                  ? 'nope'
                  : ''} ${n === t.end ? 'last' : ''}"
                data-act="square"
                data-arg="${n}"
                data-drop="${n}"
                aria-label="${n}${n === t.pos ? ', your counter is here' : ''}"
              >
                <b>${n}</b>
                ${n === t.pos
                  ? html`<span class="track-me" data-drag="me" aria-hidden="true">${raw(counter)}</span>`
                  : ''}
              </button>
            </li>`
        )}
      </ol>
    </div>`;
  },
  act: {
    spin(t) {
      if (t.roll) return;
      t.roll = t.spins[t.turn++ % t.spins.length];
      return 'say';
    },
    square(t, st, arg) {
      const n = Number(arg);
      if (!t.roll) {
        st.sayNow = 'Spin the spinner first.';
        return 'step';
      }
      const to = Math.min(t.end, t.pos + t.roll);
      if (n === t.pos) return;
      // One square at a time is fine too: it is counting on.
      if (n === t.pos + 1 && n < to) {
        t.pos = n;
        t.roll--;
        st.sayNow = String(n);
        return 'step';
      }
      if (n !== to) {
        st.wrongId = arg;
        const nums = [];
        for (let k = t.pos + 1; k <= to; k++) nums.push(k);
        st.wrongSay = `Count on from ${t.pos || 'the start'}: ${nums.join(', ')}.`;
        return 'wrong';
      }
      const nums = [];
      for (let k = t.pos + 1; k <= to; k++) nums.push(k);
      t.pos = to;
      t.roll = 0;
      st.sayNow = nums.join(', ') + (t.pos >= t.end ? '!' : '. Spin again!');
      return t.pos >= t.end ? 'right' : 'step';
    }
  },
  drop(t, st, drag, drop) {
    return drag === 'me' ? this.act.square(t, st, drop) : undefined;
  },
  praise: t => `You got to ${t.end}! Well played.`
};
