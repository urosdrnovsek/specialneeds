// Remember the pattern: stars sit in some squares of a grid. The child looks for as long as they like,
// hides the stars when ready, then puts the stars back where they were. Placing the last star checks
// the pattern; if some are wrong the child sees which, looks again and tries again. Later rounds have
// more stars and a bigger grid. Nothing is timed: the child decides when to hide.
import { tr } from '../core/i18n.js';
import { actionLabel } from '../art/actions.js';
import { html, raw } from '../core/html.js';
import { pickTarget } from '../engine/session.js';
import { rng } from '../core/util.js';
import { ICONS, star } from '../art/scenes.js';
import { bandStep } from '../core/age.js';

export default {
  id: 'grid',
  icon: ICONS.grid,
  make({ goal, state, entry, round, seed }) {
    pickTarget(state, entry, goal, round, seed);
    const r = rng(seed + round * 53);
    // Each round has one more star: 3, then 4 (still a 3 × 3 grid), then 5 on a 4 × 4 grid.
    // Older children remember more stars.
    const n = state.child.calm ? 3 : 3 + Math.min(round, 2) + bandStep(state.child);
    const size = n <= 4 ? 3 : 4;
    const cells = r
      .shuffle(Array.from({ length: size * size }, (_, i) => i))
      .slice(0, n)
      .sort((a, b) => a - b);
    return { target: String(n), size, cells, placed: [], phase: 'look', looks: 1 };
  },
  say: t =>
    t.phase === 'look'
      ? t.looks > 1
        ? tr('Look again. Tap Hide when you remember.')
        : tr`Remember where the ${t.cells.length} stars are. Then tap Hide.`
      : t.phase === 'check'
        ? tr('Some are in the wrong place.')
        : tr('Put the stars back.'),
  model: t =>
    t.phase === 'recall'
      ? tr('Say where they were: “top corner, middle…”. Then tap that square.')
      : tr('Say where the stars are: “top corner, middle…”. Then tap Hide.'),
  cue: t =>
    t.phase === 'look'
      ? '[data-act="hide"]'
      : t.phase === 'check'
        ? '[data-act="lookAgain"]'
        : `[data-act="cell"][data-arg="${t.cells.find(c => !t.placed.includes(c))}"]`,
  view(t) {
    const n = t.size * t.size;
    const showStars = t.phase === 'look';
    return html`<div class="memgrid">
      <p class="grid-count">
        ${t.phase === 'look'
          ? html`${tr`${html`<b>${tr`${t.cells.length} stars`}</b>`} · look carefully`}`
          : html`${tr`${html`<b>${tr`${t.placed.length} of ${t.cells.length}`}</b>`} stars back`}`}
      </p>
      <div class="grid-board size-${t.size} ${t.phase}" role="group" aria-label="${tr`Grid`}">
        ${Array.from({ length: n }, (_, i) => {
          const on = showStars ? t.cells.includes(i) : t.placed.includes(i);
          const state =
            t.phase === 'check'
              ? t.placed.includes(i) && !t.cells.includes(i)
                ? 'wrong'
                : t.placed.includes(i)
                  ? 'good'
                  : ''
              : '';
          return html`<button
            class="grid-cell ${on ? 'on' : ''} ${state}"
            data-act="cell"
            data-arg="${i}"
            aria-label="${tr`Row ${Math.floor(i / t.size) + 1}, square ${(i % t.size) + 1}${on ? tr(': star') : ''}`}"
            aria-pressed="${on ? 'true' : 'false'}"
            ${t.phase === 'recall' ? '' : 'disabled'}
          >
            ${on ? raw(star(true)) : ''}
          </button>`;
        })}
      </div>
      ${t.phase === 'look'
        ? html`<button class="big-btn go" data-act="hide">${tr`🙈 I remember! Hide them`}</button>`
        : t.phase === 'check'
          ? html`<button
              class="big-btn go"
              data-act="lookAgain"
              aria-label="${tr`Again: show the stars again`}"
            >
              ${actionLabel('again')}
            </button>`
          : html`<p class="grid-pile" aria-hidden="true">
              ${t.cells.slice(t.placed.length).map(() => raw(star(true)))}
            </p>`}
    </div>`;
  },
  act: {
    hide(t) {
      if (t.phase !== 'look') return;
      t.phase = 'recall';
      t.placed = [];
      return 'say';
    },
    cell(t, st, arg) {
      if (t.phase !== 'recall') return;
      const i = Number(arg);
      // Tapping a star again takes it off, so the child can change their mind before the last one.
      if (t.placed.includes(i)) {
        t.placed = t.placed.filter(x => x !== i);
        return 'step';
      }
      t.placed.push(i);
      if (t.placed.length < t.cells.length) return 'step';
      if (t.placed.every(x => t.cells.includes(x))) return 'right';
      t.phase = 'check';
      st.wrongSay = tr('Some are in the wrong place. Look again.');
      return 'wrong';
    },
    lookAgain(t) {
      if (t.phase !== 'check') return;
      t.phase = 'look';
      t.looks++;
      return 'say';
    }
  },
  praise: t => tr`All ${t.cells.length} stars in the right place!`
};
