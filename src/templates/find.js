// Shopping: Teddy asks for one thing; the child finds it on the shelf and it goes into the basket.
// Letter variant: the same shop sells letters ("Find the letter s, s like sun").
import { html, raw } from '../core/html.js';
import { picture, label } from '../data/vocab.js';
import { pickTarget } from '../engine/session.js';
import { targetsFor } from '../data/goals.js';
import { LETTER_WORD } from '../data/words.js';
import { rng } from '../core/util.js';
import { teddy, basketArt, shopScene, ICONS } from '../art/scenes.js';

export default {
  id: 'find',
  icon: ICONS.find,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    const r = rng(seed + round * 13);
    const n = Math.max(
      2,
      (state.child.calm ? goal.choices - 1 : goal.choices) + (round > 1 && !state.child.calm ? 1 : 0)
    );
    const others = r.shuffle(targetsFor(goal, entry, state.child).filter(t => t !== target)).slice(0, n - 1);
    return {
      target,
      items: r.shuffle([target, ...others]),
      letter: goal.variant === 'letter',
      photoTurn: round % 2 === 1
    };
  },
  say: t =>
    t.letter
      ? `Find the letter ${t.target}. ${t.target}, like ${LETTER_WORD[t.target]}.`
      : `Can you find the ${label(t.target)}?`,
  model: t => (t.letter ? `Here is the letter ${t.target}.` : `Here is the ${label(t.target)}.`),
  cue: t => `[data-act="pick"][data-arg="${t.target}"]`,
  view(t, st, activity) {
    const thing = id =>
      t.letter ? html`<span class="letter-card">${id}</span>` : picture(id, { photo: t.photoTurn });
    const want = t.letter
      ? html`<b class="bubble-letter">${t.target}</b>`
      : st.level >= 3
        ? picture(t.target, { photo: t.photoTurn, cls: 'bubble-pic' })
        : '';
    return html`<div class="shop">
      <div class="shop-shelf">
        ${raw(shopScene)}
        ${[t.items.slice(0, Math.ceil(t.items.length / 2)), t.items.slice(Math.ceil(t.items.length / 2))].map(
          (row, r) =>
            html`<div class="shop-row row-${r}">
              ${row.map(
                id =>
                  html`<button
                    class="thing ${st.wrongId === id ? 'nope' : ''}"
                    data-act="pick"
                    data-arg="${id}"
                    data-drag="${id}"
                    aria-label="${t.letter ? 'Letter ' + id : label(id)}"
                  >
                    ${thing(id)}
                  </button>`
              )}
            </div>`
        )}
      </div>
      <div class="shop-counter">
        <div class="speech">
          ${t.letter ? 'Letter' : html`<span class="speech-word">${label(t.target)}</span>`} ${want}
        </div>
        <div class="teddy-wrap">${raw(teddy())}</div>
        <div class="basket" role="img" data-drop="basket" aria-label="Teddy's basket">
          ${raw(basketArt)}
          <div class="basket-items">
            ${activity.bag.map(
              id =>
                html`<span class="in-basket"
                  >${t.letter ? html`<span class="letter-card small">${id}</span>` : picture(id)}</span
                >`
            )}
          </div>
        </div>
      </div>
    </div>`;
  },
  act: {
    pick(t, st, id, activity) {
      if (id !== t.target) {
        st.wrongId = id;
        st.wrongSay = t.letter
          ? `That is the letter ${id}. Find the letter ${t.target}.`
          : `That is the ${label(id)}. Find the ${label(t.target)}.`;
        return 'wrong';
      }
      activity.bag.push(id);
      return 'right';
    }
  },
  drop(t, st, drag, drop, activity) {
    return drop === 'basket' ? this.act.pick(t, st, drag, activity) : undefined;
  },
  praise: t => (t.letter ? `Yes! The letter ${t.target}.` : `Yes! The ${label(t.target)} goes in the basket.`)
};
