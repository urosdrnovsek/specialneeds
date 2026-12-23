// My turn, your turn: the child and a grown-up build a tower (or a train) together, one piece each.
// Whoever has the turn star adds a piece, then passes the star. After the grown-up's turn the child
// shows which piece is new, so both look at the same thing (joint attention). Adult-mediated play
// that builds turn-taking and joint attention (as in JASPER) has good support for young autistic
// children; the help comes from the grown-up playing along, and the app only gives the structure.
import { term } from '../data/terms.js';
import { tr, localize, N } from '../core/i18n.js';
import { html } from '../core/html.js';
import { pickTarget } from '../engine/session.js';
import { ICONS } from '../art/scenes.js';

const COLOURS = { red: '#e2675b', blue: '#4f9fd9', yellow: '#f2c53d', green: '#7cc4a4' };
const WHO = { child: 'You', adult: 'Grown-up' };
localize(WHO, '*');
export const BUILDS = {
  tower: { name: 'a tower', piece: 'block', where: 'on top' },
  train: { name: 'a train', piece: 'carriage', where: 'at the end' }
};
localize(BUILDS, ['name', 'piece', 'where']);
// A colour and its piece are one phrase, because their endings change together in most languages.
N('red block');
N('blue block');
N('yellow block');
N('green block');
N('red carriage');
N('blue carriage');
N('yellow carriage');
N('green carriage');
export const pieceName = (t, colour) => tr(`${colour} ${t.target === 'train' ? 'carriage' : 'block'}`);

export default {
  id: 'turns',
  icon: ICONS.turns,
  make({ goal, state, entry, round, seed }) {
    const target = pickTarget(state, entry, goal, round, seed);
    const b = BUILDS[target] ? target : 'tower';
    return {
      target: b,
      b: BUILDS[b],
      size: state.child.calm ? 4 : 6,
      turn: 'child',
      phase: 'place',
      pieces: []
    };
  },
  say(t) {
    const p = t.b.piece;
    if (t.phase === 'look') return tr`What did your grown-up add? Show the new ${p}.`;
    if (t.phase === 'pass')
      return t.turn === 'child'
        ? tr('Now pass the turn star to your grown-up.')
        : tr('Grown-up: pass the turn star back to the child.');
    return t.turn === 'child'
      ? t.pieces.length
        ? tr`Your turn! Choose a ${p} and put it ${t.b.where}.`
        : tr`Your turn! Choose a ${p} and put it down.`
      : t.pieces.length
        ? tr`Grown-up’s turn. Grown-up: choose a ${p} and put it ${t.b.where}.`
        : tr`Grown-up’s turn. Grown-up: choose a ${p} and put it down.`;
  },
  model(t) {
    if (t.phase === 'look') return tr`Point to the ${pieceName(t, t.pieces.at(-1).colour)}, the last one.`;
    if (t.phase === 'pass') return tr('Give the star to the other player.');
    return tr`${t.turn === 'child' ? tr('You') : tr('The grown-up')} can choose any colour.`;
  },
  cue(t) {
    if (t.phase === 'look') return `[data-act="look"][data-arg="${t.pieces.length - 1}"]`;
    if (t.phase === 'pass') return '[data-act="pass"]';
    return `.turns-tray.${t.turn} [data-act="add"]`;
  },
  view(t, st) {
    const tray = who =>
      html`<div
        class="turns-tray ${who} ${t.turn === who ? 'now' : ''}"
        data-drop="${who}"
        role="group"
        aria-label="${WHO[who]}"
      >
        <b class="turns-who">${WHO[who]}</b>
        ${t.turn === who && t.phase !== 'look'
          ? html`<span
              class="turn-star ${t.phase === 'pass' ? 'go' : ''}"
              data-drag="star"
              aria-label="${tr`Turn star`}"
              >⭐</span
            >`
          : html`<span class="turn-star empty" aria-hidden="true"></span>`}
        <div class="turns-pile">
          ${Object.entries(COLOURS).map(
            ([c, hex]) =>
              html`<button
                class="turns-piece ${t.target}"
                style="--c:${hex}"
                data-act="add"
                data-arg="${who}:${c}"
                data-drag="${who}:${c}"
                aria-label="${pieceName(t, c)}"
                ${t.turn === who && t.phase === 'place' ? '' : 'disabled'}
              ></button>`
          )}
        </div>
      </div>`;
    return html`<div class="turns">
      ${tray('child')}
      <div
        class="turns-build ${t.target}"
        data-drop="build"
        aria-label="${tr`${t.b.name}: ${t.pieces.length} of ${t.size}`}"
      >
        <span class="turns-count">${tr`${t.pieces.length} of ${t.size}`}</span>
        <div class="turns-stack">
          ${t.pieces.map(
            (p, i) =>
              html`<button
                class="turns-piece stacked ${t.target} ${p.by} ${t.phase === 'look' &&
                i === t.pieces.length - 1
                  ? 'fresh'
                  : ''} ${st.wrongId === String(i) ? 'nope' : ''}"
                style="--c:${COLOURS[p.colour]}"
                data-act="look"
                data-arg="${i}"
                aria-label="${p.by === 'child'
                  ? tr`${pieceName(t, p.colour)}, added by you`
                  : tr`${pieceName(t, p.colour)}, added by the grown-up`}"
              ></button>`
          )}
        </div>
        <span class="turns-ground" aria-hidden="true"></span>
      </div>
      ${tray('adult')}
      ${t.phase === 'pass'
        ? html`<button
            class="big-btn go turns-pass to-${t.turn === 'child' ? 'adult' : 'child'}"
            data-act="pass"
          >
            ${tr`⭐ Pass the star to ${t.turn === 'child' ? tr('the grown‑up') : tr('the child')}`}
          </button>`
        : ''}
    </div>`;
  },
  act: {
    add(t, st, arg) {
      const [who, colour] = String(arg).split(':');
      if (t.phase !== 'place' || !COLOURS[colour]) return;
      if (who !== t.turn) {
        st.sayNow =
          t.turn === 'child'
            ? tr('Wait: it is your turn. The star shows whose turn it is.')
            : tr('Wait: it is the grown-up’s turn. The star shows whose turn it is.');
        return 'miss';
      }
      t.pieces.push({ by: who, colour });
      if (t.pieces.length >= t.size) return 'right';
      if (who === 'adult') {
        t.phase = 'look';
        return 'say';
      }
      t.phase = 'pass';
      st.sayNow = tr`A ${pieceName(t, colour)}! Now pass the turn star.`;
      return 'step';
    },
    look(t, st, arg) {
      if (t.phase !== 'look') return;
      const i = Number(arg);
      if (i !== t.pieces.length - 1) {
        st.wrongId = arg;
        st.sayNow = tr`That ${t.b.piece} was already there. Which one is new?`;
        return 'miss';
      }
      t.phase = 'pass';
      st.sayNow = tr`Yes! The grown-up added a ${pieceName(t, t.pieces[i].colour)}.`;
      return 'step';
    },
    pass(t) {
      if (t.phase !== 'pass') return;
      t.turn = t.turn === 'child' ? 'adult' : 'child';
      t.phase = 'place';
      return 'say';
    }
  },
  drop(t, st, drag, drop) {
    if (drag === 'star')
      return drop !== t.turn && (drop === 'child' || drop === 'adult') ? this.act.pass(t) : undefined;
    if (drop === 'build') return this.act.add(t, st, drag);
  },
  praise: t => tr`You built ${t.b.name} together, taking turns: ${t.size} × ${t.b.piece}!`
};
