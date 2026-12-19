// Ten-frame: put the asked number of eggs, cakes or counters in the box (two rows of five), check,
// then fill the empty spaces with the other colour to make 10, and say how many that took ("7 and 3
// make 10"). Ten-frames and part–whole thinking are at the heart of early maths programmes with good
// trial evidence. Counters go in by tapping the pot or by dragging them onto the frame; tap a red
// counter on the frame to take it off again.
import { tr, localize } from '../core/i18n.js';
import { html } from '../core/html.js';
import { pickTarget } from '../engine/session.js';
import { ICONS } from '../art/scenes.js';

// Each round fills a different ten-box: an egg box, a cake tray, or the classic counters.
const THEMES = [
  {
    id: 'egg',
    box: 'egg box',
    a: ['brown egg', 'brown eggs', 'Brown'],
    b: ['white egg', 'white eggs', 'White']
  },
  {
    id: 'cake',
    box: 'cake tray',
    a: ['pink cake', 'pink cakes', 'Pink'],
    b: ['yellow cake', 'yellow cakes', 'Yellow']
  },
  {
    id: 'dot',
    box: 'frame',
    a: ['red counter', 'red counters', 'Red'],
    b: ['blue counter', 'blue counters', 'Blue']
  }
];
localize(THEMES, ['box', 'a', 'b']);

export default {
  id: 'tenframe',
  icon: ICONS.tenframe,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity?.bag || []);
    activity?.bag?.push(target);
    const n = Math.max(1, Math.min(9, Number(target) || 7));
    const th = THEMES[(round + (seed % 3)) % THEMES.length];
    return { target: String(n), n, th, red: 0, blue: 0, phase: 'red', answered: false };
  },
  say(t) {
    const { box, a, b } = t.th;
    if (t.phase === 'red') return tr`Put ${t.n} ${t.n === 1 ? a[0] : a[1]} in the ${box}. Then tap “Check”.`;
    if (t.phase === 'blue') return tr`Fill the empty spaces with ${b[1]}, to make 10.`;
    return tr`How many ${b[1]} did you add? ${t.n} and how many make 10?`;
  },
  model(t) {
    if (t.phase === 'red')
      return tr`Count as you put them in: ${Array.from({ length: t.n }, (_, i) => i + 1).join(', ')}.`;
    if (t.phase === 'blue') return tr`Put a ${t.th.b[0]} in every empty space.`;
    return tr`Count the ${t.th.b[1]}: ${10 - t.n}.`;
  },
  cue(t) {
    if (t.phase === 'red')
      return t.red === t.n
        ? '[data-act="check"]'
        : t.red < t.n
          ? '[data-act="addRed"]'
          : '[data-act="takeRed"]';
    if (t.phase === 'blue') return '[data-act="addBlue"]';
    return `[data-act="many"][data-arg="${10 - t.n}"]`;
  },
  view(t, st) {
    const cells = Array.from({ length: 10 }, (_, i) =>
      i < t.red ? 'red' : i < t.red + t.blue ? 'blue' : ''
    );
    const { a, b, box } = t.th;
    return html`<div class="tenframe tf-${t.th.id}">
      <div class="tf-main">
        <div
          class="tf-frame"
          data-drop="frame"
          role="img"
          aria-label="${tr('{box}: {a}: {na}, {b}: {nb}, empty: {ne}', {
            box,
            a: a[2],
            b: b[2],
            na: t.red,
            nb: t.blue,
            ne: 10 - t.red - t.blue
          })}"
        >
          ${cells.map((c, i) =>
            c === 'red' && t.phase === 'red'
              ? html`<button class="tf-cell" data-act="takeRed" aria-label="${tr`Take a ${a[0]} out`}">
                  <span class="tf-counter red"></span>
                </button>`
              : html`<span class="tf-cell ${!c && t.phase === 'blue' ? 'empty-glow' : ''}"
                  >${c ? html`<span class="tf-counter ${c}"></span>` : ''}</span
                >`
          )}
        </div>
        ${t.phase === 'many' || t.answered
          ? html`<p class="tf-sum">
              <b class="r">${t.n}</b> + <b class="b">${t.answered ? 10 - t.n : '?'}</b> = <b>10</b>
            </p>`
          : html`<p class="tf-count">
              ${t.phase === 'red'
                ? html`${a[2]}: <b>${t.red}</b> ${tr`· Asked for: ${html`<b>${t.n}</b>`}`}`
                : html`${b[2]}: <b>${t.blue}</b>`}
            </p>`}
      </div>
      <div class="tf-side">
        ${t.phase === 'red'
          ? html`<button
                class="tf-pot red"
                data-act="addRed"
                data-drag="red"
                aria-label="${tr`Add a ${a[0]}`}"
              >
                <span class="tf-counter red"></span><span class="tf-counter red"></span
                ><span class="tf-counter red"></span><b>${a[2]}</b>
              </button>
              <button class="big-btn go" data-act="check">${tr`✔ Check`}</button>`
          : t.phase === 'blue'
            ? html`<button
                class="tf-pot blue"
                data-act="addBlue"
                data-drag="blue"
                aria-label="${tr`Add a ${b[0]}`}"
              >
                <span class="tf-counter blue"></span><span class="tf-counter blue"></span
                ><span class="tf-counter blue"></span><b>${b[2]}</b>
              </button>`
            : html`<div class="tf-many" role="group" aria-label="${tr`How many ${b[1]}?`}">
                ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(
                  k =>
                    html`<button
                      class="tf-num ${st.wrongId === String(k) ? 'nope' : ''}"
                      data-act="many"
                      data-arg="${k}"
                    >
                      ${k}
                    </button>`
                )}
              </div>`}
      </div>
    </div>`;
  },
  act: {
    addRed(t, st) {
      if (t.phase !== 'red') return;
      if (t.red >= 10) {
        st.sayNow = tr`The ${t.th.box} is full.`;
        return 'step';
      }
      t.red++;
      st.sayNow = String(t.red);
      return 'step';
    },
    takeRed(t, st) {
      if (t.phase !== 'red' || !t.red) return;
      t.red--;
      st.sayNow = tr`Back to ${t.red}.`;
      return 'step';
    },
    check(t, st) {
      if (t.phase !== 'red') return;
      if (t.red !== t.n) {
        st.wrongSay = tr`That is ${t.red}. We need ${t.n}. ${t.red < t.n ? tr('Put more in.') : tr('Take some off.')}`;
        return 'wrong';
      }
      t.phase = 'blue';
      st.sayNow = tr`Yes, ${t.n}! ${t.n > 5 ? tr`A full row is 5, and ${t.n - 5} more. ` : t.n === 5 ? tr('One full row is 5. ') : ''}Now fill the empty spaces with ${t.th.b[1]}.`;
      return 'step';
    },
    addBlue(t, st) {
      if (t.phase !== 'blue') return;
      t.blue++;
      if (t.red + t.blue >= 10) {
        t.phase = 'many';
        st.sayNow = tr`Full: 10! How many ${t.th.b[1]} did you add?`;
      } else st.sayNow = String(t.blue);
      return 'step';
    },
    many(t, st, arg) {
      if (t.phase !== 'many') return;
      if (Number(arg) !== 10 - t.n) {
        st.wrongId = arg;
        st.wrongSay = tr`Count the ${t.th.b[1]}.`;
        return 'wrong';
      }
      t.answered = true;
      return 'right';
    }
  },
  drop(t, st, drag, drop) {
    if (drop !== 'frame') return;
    if (drag === 'red') return this.act.addRed(t, st);
    if (drag === 'blue') return this.act.addBlue(t, st);
  },
  praise: t => tr`${t.n} and ${10 - t.n} make 10!`
};
