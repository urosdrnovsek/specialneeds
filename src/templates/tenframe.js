// Ten-frame: put the asked number of red counters in the frame (two rows of five), check, then fill
// the empty boxes with blue counters to make 10, and say how many blue ones that took ("7 and 3
// make 10"). Ten-frames and part–whole thinking are at the heart of early maths programmes with good
// trial evidence. Counters go in by tapping the pot or by dragging them onto the frame; tap a red
// counter on the frame to take it off again.
import { html } from '../core/html.js';
import { pickTarget } from '../engine/session.js';
import { ICONS } from '../art/scenes.js';

export default {
  id: 'tenframe',
  icon: ICONS.tenframe,
  make({ goal, state, entry, round, seed }) {
    const target = pickTarget(state, entry, goal, round, seed);
    const n = Math.max(1, Math.min(9, Number(target) || 7));
    return { target: String(n), n, red: 0, blue: 0, phase: 'red', answered: false };
  },
  say(t) {
    if (t.phase === 'red') return `Put ${t.n} red counters in the frame. Then tap “Check”.`;
    if (t.phase === 'blue') return `Now fill the empty boxes with blue counters, to make 10.`;
    return `How many blue counters did you add? ${t.n} and how many make 10?`;
  },
  model(t) {
    if (t.phase === 'red')
      return `Count as you put them in: ${Array.from({ length: t.n }, (_, i) => i + 1).join(', ')}.`;
    if (t.phase === 'blue') return 'Put a blue counter in every empty box.';
    return `Count the blue ones: ${10 - t.n}.`;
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
    return html`<div class="tenframe">
      <div class="tf-main">
        <div
          class="tf-frame"
          data-drop="frame"
          role="img"
          aria-label="Ten-frame: ${t.red} red, ${t.blue} blue, ${10 - t.red - t.blue} empty"
        >
          ${cells.map((c, i) =>
            c === 'red' && t.phase === 'red'
              ? html`<button class="tf-cell" data-act="takeRed" aria-label="Take a red counter off">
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
                ? html`Red: <b>${t.red}</b> · Asked for: <b>${t.n}</b>`
                : html`Blue: <b>${t.blue}</b>`}
            </p>`}
      </div>
      <div class="tf-side">
        ${t.phase === 'red'
          ? html`<button class="tf-pot red" data-act="addRed" data-drag="red" aria-label="Add a red counter">
                <span class="tf-counter red"></span><span class="tf-counter red"></span
                ><span class="tf-counter red"></span><b>Red</b>
              </button>
              <button class="big-btn go" data-act="check">✔ Check</button>`
          : t.phase === 'blue'
            ? html`<button
                class="tf-pot blue"
                data-act="addBlue"
                data-drag="blue"
                aria-label="Add a blue counter"
              >
                <span class="tf-counter blue"></span><span class="tf-counter blue"></span
                ><span class="tf-counter blue"></span><b>Blue</b>
              </button>`
            : html`<div class="tf-many" role="group" aria-label="How many blue?">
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
        st.sayNow = 'The frame is full.';
        return 'step';
      }
      t.red++;
      st.sayNow = String(t.red);
      return 'step';
    },
    takeRed(t, st) {
      if (t.phase !== 'red' || !t.red) return;
      t.red--;
      st.sayNow = `Back to ${t.red}.`;
      return 'step';
    },
    check(t, st) {
      if (t.phase !== 'red') return;
      if (t.red !== t.n) {
        st.wrongSay = `That is ${t.red}. We need ${t.n}. ${t.red < t.n ? 'Put more in.' : 'Take some off.'}`;
        return 'wrong';
      }
      t.phase = 'blue';
      st.sayNow = `Yes, ${t.n}! ${t.n >= 5 ? `A full row is 5, and ${t.n - 5} more.` : ''} Now fill the empty boxes with blue.`;
      return 'step';
    },
    addBlue(t, st) {
      if (t.phase !== 'blue') return;
      t.blue++;
      if (t.red + t.blue >= 10) {
        t.phase = 'many';
        st.sayNow = 'The frame is full: 10! How many blue did you add?';
      } else st.sayNow = String(t.blue);
      return 'step';
    },
    many(t, st, arg) {
      if (t.phase !== 'many') return;
      if (Number(arg) !== 10 - t.n) {
        st.wrongId = arg;
        st.wrongSay = 'Count the blue counters.';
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
  praise: t => `${t.n} and ${10 - t.n} make 10!`
};
