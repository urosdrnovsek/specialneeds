// Number track: a straight board game with numbered squares in a row (1 to 10). Spin the spinner
// (1 or 2), then move the counter that many squares forward, saying the numbers on the squares as it
// goes ("6, 7"). Playing linear number board games like this helped young children's number sense in
// several studies. Move by tapping the square to land on (or each square in turn), or drag the counter.
// Teddy plays too: after each of the child's moves, Teddy spins and hops along the same track.
// Older children keep the same straight 10-square board with older numbers: ages 5–8 race through
// the teens or twenties (10 to 20, 20 to 30) with a 1–3 spinner; ages 8–12 race across zero
// (minus 5 to 5) or along tenths (0 to 1). Squares are indexed 0..n; the label is worked out.
import { tr, localize, trn, english } from '../core/i18n.js';
import { html, raw } from '../core/html.js';
import { pickTarget } from '../engine/session.js';
import { rng } from '../core/util.js';
import { bandStep } from '../core/age.js';
import { ICONS } from '../art/scenes.js';

/** The races a target names. A number on its own (5, 10, or a grown-up's own) runs from 0. */
export const RACES = {
  20: { start: 10, n: 10, name: 'track from 10 to 20' },
  30: { start: 20, n: 10, name: 'track from 20 to 30' },
  zero: { start: -5, n: 10, name: 'track from minus 5 to 5 (across zero)' },
  tenths: { start: 0, n: 10, tenths: true, name: 'track from 0 to 1 in tenths' }
};
localize(RACES, '*');
export const raceName = x => RACES[x]?.name || tr`track to ${x}`;
const race = x => RACES[x] || { start: 0, n: Number(x) || 10 };
/** What square i shows (−4, 0.3) and what is said for it (minus 4, 0.3). */
const value = (t, i) => (t.tenths ? (t.start * 10 + i) / 10 : t.start + i);
/** One decimal place, with the decimal comma that every language here but English uses. */
const dec = v => (english() ? v.toFixed(1) : v.toFixed(1).replace('.', ','));
const fmt = v => (Number.isInteger(v) ? String(Math.abs(v)) : dec(Math.abs(v)));
const shown = (t, i) => (value(t, i) < 0 ? '−' : '') + fmt(value(t, i));
const spoken = (t, i) => (value(t, i) < 0 ? tr`minus ${fmt(value(t, i))}` : fmt(value(t, i)));
const amount = (t, k) => (t.tenths ? `${dec(k / 10)} (${trn(k, '{n} tenth', '{n} tenths')})` : String(k));
const counted = (t, from, to) => {
  const nums = [];
  for (let k = from + 1; k <= to; k++) nums.push(spoken(t, k));
  return nums.join(', ');
};

const counter = `<svg viewBox="0 0 60 70" aria-hidden="true" class="track-counter"><ellipse cx="30" cy="64" rx="20" ry="5" fill="#2e3a3f" opacity=".15"/><path d="M14 62Q14 44 30 40Q46 44 46 62Z" fill="#e2675b" stroke="#2e3a3f" stroke-width="3"/><circle cx="30" cy="26" r="15" fill="#e2675b" stroke="#2e3a3f" stroke-width="3"/><circle cx="25" cy="23" r="2.5" fill="#2e3a3f"/><circle cx="35" cy="23" r="2.5" fill="#2e3a3f"/><path d="M24 30Q30 35 36 30" fill="none" stroke="#2e3a3f" stroke-width="2.5" stroke-linecap="round"/></svg>`;
const tedCounter = counter
  .replace(/#e2675b/g, '#c58b5a')
  .replace('class="track-counter"', 'class="track-counter ted"')
  .replace(
    '<circle cx="30" cy="26" r="15"',
    '<circle cx="18" cy="13" r="6" fill="#c58b5a" stroke="#2e3a3f" stroke-width="3"/><circle cx="42" cy="13" r="6" fill="#c58b5a" stroke="#2e3a3f" stroke-width="3"/><circle cx="30" cy="26" r="15"'
  );
const DOTS = {
  1: [[30, 30]],
  2: [
    [19, 30],
    [41, 30]
  ],
  3: [
    [17, 42],
    [30, 18],
    [43, 42]
  ]
};
const dots = n =>
  `<svg viewBox="0 0 60 60" aria-hidden="true" class="spin-dots">${DOTS[n]
    .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="#2e3a3f"/>`)
    .join('')}</svg>`;

export default {
  id: 'track',
  icon: ICONS.track,
  make({ goal, state, entry, round, seed }) {
    const target = pickTarget(state, entry, goal, round, seed);
    const r = rng(seed + round * 53);
    const { start, n: end, tenths = false } = race(target);
    // Spins of 1 or 2 for the youngest (and a calm setting), 1 to 3 for older children. They are
    // fixed in advance, so every game reaches the end.
    const most = bandStep(state.child) === 0 || state.child.calm ? 2 : 3;
    const spins = Array.from({ length: end }, () => 1 + r.int(most));
    const tedSpins = Array.from({ length: end }, () => 1 + r.int(most));
    return {
      target: String(target),
      start,
      tenths,
      end,
      most,
      pos: 0,
      spins,
      tedSpins,
      turn: 0,
      roll: 0,
      left: 0,
      ted: 0,
      tedRoll: 0
    };
  },
  say: t =>
    t.roll
      ? trn(
          t.roll,
          'You spun {amount}. Move {n} square. Count the numbers as you go.',
          'You spun {amount}. Move {n} squares. Count the numbers as you go.',
          { amount: amount(t, t.roll) }
        )
      : t.pos
        ? tr`${t.tedRoll ? tr`Teddy spun ${amount(t, t.tedRoll)}, to ${spoken(t, t.ted)}. ` : ''}Your turn: spin!`
        : tr`${t.start || t.tenths ? tr`Start at ${spoken(t, 0)}. ` : ''}Get your counter to ${spoken(t, t.end)}! Spin the spinner.`,
  model: t => {
    const to = Math.min(t.end, t.pos + t.left);
    if (!t.roll) return tr('Tap the spinner.');
    return tr`${counted(t, t.pos, to)}. Put the counter on ${spoken(t, to)}.`;
  },
  cue: t =>
    t.roll ? `[data-act="square"][data-arg="${Math.min(t.end, t.pos + t.left)}"]` : '[data-act="spin"]',
  view(t, st) {
    const done = t.pos >= t.end;
    const squares = Array.from({ length: t.end }, (_, i) => i + 1);
    return html`<div class="track">
      <div class="track-top">
        <button
          class="spinner ${t.roll || done ? 'spun' : ''}"
          data-act="spin"
          aria-label="${done
            ? tr('Finished')
            : t.roll
              ? tr`You spun ${amount(t, t.roll)}`
              : tr('Spin the spinner')}"
          ${t.roll || done ? 'disabled' : ''}
        >
          <span class="spin-face"
            >${done
              ? html`<span aria-hidden="true">🏁</span>`
              : t.roll
                ? raw(dots(t.roll))
                : html`<b>?</b>`}</span
          >
          <b>${done ? tr('Home') : t.roll ? (t.tenths ? dec(t.roll / 10) : t.roll) : tr('Spin')}</b>
        </button>
        <p class="track-goal">
          ${tr`Get to ${html`<b>${shown(t, t.end)}</b>`}`}! <span aria-hidden="true">🏁</span>
          <span class="track-ted-note"
            ><span class="track-key" aria-hidden="true">${raw(tedCounter)}</span
            >${tr`Teddy: ${t.ted ? shown(t, t.ted) : tr('Start')}`}</span
          >
        </p>
      </div>
      <ol
        class="track-board"
        style="--n:${t.end}"
        aria-label="${tr`Number track${t.start || t.tenths ? tr`, ${spoken(t, 0)} to ${spoken(t, t.end)}` : ''}`}"
      >
        <li class="track-start ${t.pos === 0 ? 'here' : ''}" ${t.pos === 0 ? '' : 'aria-hidden="true"'}>
          ${t.pos === 0
            ? html`<span
                class="track-me"
                data-drag="me"
                aria-label="${tr`Your counter, at the start${t.start || t.tenths ? `, ${spoken(t, 0)}` : ''}`}"
                >${raw(counter)}</span
              >`
            : ''}
          ${t.ted === 0 ? html`<span class="track-ted" aria-hidden="true">${raw(tedCounter)}</span>` : ''}
          <b>${tr`Start`}</b>${t.start || t.tenths
            ? html` <b class="track-start-num">${shown(t, 0)}</b>`
            : ''}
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
                aria-label="${spoken(t, n)}${n === t.pos ? tr(', your counter is here') : ''}"
              >
                <b>${shown(t, n)}</b>
                ${n === t.pos
                  ? html`<span class="track-me" data-drag="me" aria-hidden="true">${raw(counter)}</span>`
                  : ''}
                ${n === t.ted
                  ? html`<span class="track-ted ${t.tedRoll ? 'hopped' : ''}" aria-hidden="true"
                      >${raw(tedCounter)}</span
                    >`
                  : ''}
              </button>
            </li>`
        )}
      </ol>
    </div>`;
  },
  act: {
    spin(t) {
      if (t.roll || t.pos >= t.end) return;
      t.roll = t.spins[t.turn++ % t.spins.length];
      t.left = t.roll;
      t.tedRoll = 0;
      return 'say';
    },
    square(t, st, arg) {
      const n = Number(arg);
      if (!t.roll) {
        st.sayNow = tr('Spin the spinner first.');
        return 'step';
      }
      const to = Math.min(t.end, t.pos + t.left);
      if (n === t.pos) return;
      // One square at a time is fine too: it is counting on.
      if (n === t.pos + 1 && n < to) {
        t.pos = n;
        t.left--;
        st.sayNow = spoken(t, n);
        return 'step';
      }
      if (n !== to) {
        st.wrongId = arg;
        const from = t.pos || t.start || t.tenths ? spoken(t, t.pos) : tr('the start');
        st.wrongSay = tr`Count on from ${from}: ${counted(t, t.pos, to)}.`;
        return 'wrong';
      }
      const nums = counted(t, t.pos, to);
      t.pos = to;
      t.roll = 0;
      t.left = 0;
      if (t.pos >= t.end) {
        st.sayNow = nums + '!';
        return 'right';
      }
      // Teddy's turn: spin and hop along. Teddy may get home first; you finish your own way.
      if (t.ted < t.end) {
        t.tedRoll = t.tedSpins[(t.turn - 1) % t.tedSpins.length];
        t.ted = Math.min(t.end, t.ted + t.tedRoll);
        st.sayNow = `${nums}. ${t.ted >= t.end ? tr('Teddy got to the end! Now you finish too.') : tr`Teddy spins ${amount(t, t.tedRoll)}, to ${spoken(t, t.ted)}. Your turn!`}`;
      } else {
        t.tedRoll = 0;
        st.sayNow = tr`${nums}. Spin again!`;
      }
      return 'step';
    }
  },
  drop(t, st, drag, drop) {
    return drag === 'me' ? this.act.square(t, st, drop) : undefined;
  },
  praise: t => tr`You got to ${spoken(t, t.end)}! Well played. Teddy says “Good game!”`
};
