// Word builder: look at the picture and build its word from letter tiles, one sound at a time.
// Only words made of the letters the child has been taught are used.
import { tr } from '../core/i18n.js';
import { html } from '../core/html.js';
import { picture } from '../data/vocab.js';
import { pickTarget } from '../engine/session.js';
import { targetsFor } from '../data/goals.js';
import { LETTERS } from '../data/words.js';
import { rng } from '../core/util.js';
import { ICONS } from '../art/scenes.js';

export default {
  id: 'build',
  icon: ICONS.build,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const r = rng(seed + round * 29),
      letters = [...target];
    // One extra letter as a choice (not in calm mode), chosen from the taught letters.
    const spare = state.child.calm
      ? []
      : r.shuffle(state.child.taught.filter(l => !letters.includes(l) && LETTERS.includes(l))).slice(0, 1);
    const tiles = r
      .shuffle([...letters.map((l, i) => ({ l, i })), ...spare.map(l => ({ l, i: -1 }))])
      .map((x, k) => ({ ...x, k }));
    return { target, letters, tiles, placed: [], spoken: targetsFor(goal, entry, state.child).length };
  },
  say: t =>
    t.placed.length ? tr`Next sound in ${t.target}?` : tr`Let’s build ${t.target}. What sound comes first?`,
  model: t => {
    const l = t.letters[t.placed.length];
    return l ? tr`${t.target} starts with ${t.placed.length ? '' : ''}${l}. Find the letter ${l}.` : '';
  },
  cue(t) {
    const tile = t.tiles.find(x => x.i === t.placed.length);
    return tile ? `[data-act="tile"][data-arg="${tile.k}"]` : null;
  },
  view(t, st) {
    return html`<div class="build">
      <div class="build-pic">${picture(t.target)}</div>
      <div class="build-slots">
        ${t.letters.map((l, i) => {
          const done = i < t.placed.length,
            next = i === t.placed.length;
          return html`<span
            class="lslot ${done ? 'filled' : ''} ${next ? 'next' : ''}"
            ${next ? html`data-drop="slot"` : ''}
            >${done ? l : st.level >= 3 && next ? html`<i class="hint">${l}</i>` : ''}</span
          >`;
        })}
      </div>
      <div class="build-tiles">
        ${t.tiles.map(x =>
          t.placed.includes(x.k)
            ? html`<span class="tile used" aria-hidden="true"></span>`
            : html`<button
                class="tile ${st.wrongId === String(x.k) ? 'nope' : ''}"
                data-act="tile"
                data-arg="${x.k}"
                data-drag="${x.k}"
                aria-label="${tr`Letter ${x.l}`}"
              >
                ${x.l}
              </button>`
        )}
      </div>
    </div>`;
  },
  act: {
    tile(t, st, arg) {
      const tile = t.tiles[Number(arg)];
      if (!tile) return;
      // Any tile with the right letter fits (a word may contain the same letter twice).
      if (tile.l !== t.letters[t.placed.length]) {
        st.wrongId = arg;
        st.wrongSay = tr`That says /${tile.l}/. Listen: ${t.letters.join(' … ')}.`;
        return 'wrong';
      }
      t.placed.push(tile.k);
      return t.placed.length === t.letters.length ? 'right' : 'step';
    }
  },
  drop(t, st, drag, drop) {
    return drop === 'slot' ? this.act.tile(t, st, drag) : undefined;
  },
  stepSay: t => t.letters[t.placed.length - 1],
  praise: t => tr`${t.letters.join(' … ')}. ${t.target}! You built ${t.target}.`
};
