// Shopping: Teddy asks for one thing; the child finds it on the shelf and it goes into the basket.
// Letter variant: the same shop sells letters ("Find the letter s, s like sun").
// After the last thing, the child takes the full basket to the till (drag it, or tap the till) and
// Teddy pays, so the shopping trip has an end.
import { tr, trn } from '../core/i18n.js';
import { html, raw } from '../core/html.js';
import { picture, label } from '../data/vocab.js';
import { pickTarget } from '../engine/session.js';
import { targetsFor } from '../data/goals.js';
import { LETTER_WORD } from '../data/words.js';
import { rng } from '../core/util.js';
import { teddy, basketArt, shopScene, ICONS } from '../art/scenes.js';

// The same basket picture twice: its handle drawn behind what is in the basket, its body in front. Things
// in the basket are still inside (the front hides their lower part), but the handle does not cover them.
const basketBack = basketArt.replace('class="basket-art"', 'class="basket-art basket-back"');
import { bandStep } from '../core/age.js';

export default {
  id: 'find',
  icon: ICONS.find,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    const r = rng(seed + round * 13);
    const n = Math.max(
      2,
      (state.child.calm ? goal.choices - 1 : goal.choices) +
        (round > 1 && !state.child.calm ? 1 : 0) +
        // Older children choose among more pictures.
        bandStep(state.child)
    );
    const others = r.shuffle(targetsFor(goal, entry, state.child).filter(t => t !== target)).slice(0, n - 1);
    return {
      target,
      items: r.shuffle([target, ...others]),
      letter: goal.variant === 'letter',
      photoTurn: round % 2 === 1,
      last: round >= (activity.trials || 3) - 1,
      phase: 'find'
    };
  },
  say: t =>
    t.phase === 'pay'
      ? tr('Everything is in the basket. Take the basket to the till to pay.')
      : t.letter
        ? tr`Find the letter ${t.target}. ${t.target}, like ${LETTER_WORD[t.target]}.`
        : tr`Can you find the ${label(t.target)}?`,
  model: t =>
    t.phase === 'pay'
      ? tr('Move the basket to the till.')
      : t.letter
        ? tr`Here is the letter ${t.target}.`
        : tr`Here is the ${label(t.target)}.`,
  cue: t => (t.phase === 'pay' ? '[data-act="pay"]' : `[data-act="pick"][data-arg="${t.target}"]`),
  view(t, st, activity) {
    const thing = id =>
      t.letter ? html`<span class="letter-card">${id}</span>` : picture(id, { photo: t.photoTurn });
    const want = t.letter
      ? html`<b class="bubble-letter">${t.target}</b>`
      : st.level >= 3
        ? picture(t.target, { photo: t.photoTurn, cls: 'bubble-pic' })
        : '';
    // Once the thing is in the basket it has left the shelf: its place stays, empty.
    const bought = id => id === t.target && (t.phase !== 'find' || st.done);
    return html`<div class="shop">
      <div class="shop-shelf">
        ${raw(shopScene)}
        ${[t.items.slice(0, Math.ceil(t.items.length / 2)), t.items.slice(Math.ceil(t.items.length / 2))].map(
          (row, r) =>
            html`<div class="shop-row row-${r}">
              ${row.map(
                id =>
                  html`<button
                    class="thing ${st.wrongId === id ? 'nope' : ''} ${bought(id) ? 'bought' : ''}"
                    ${bought(id) ? 'disabled' : ''}
                    data-act="pick"
                    data-arg="${id}"
                    data-drag="${id}"
                    aria-label="${t.letter ? tr('Letter ') + id : label(id)}"
                  >
                    ${thing(id)}
                  </button>`
              )}
            </div>`
        )}
      </div>
      <div class="shop-counter">
        <div class="speech">
          ${t.phase === 'pay'
            ? html`<span class="speech-word">${tr`Time to pay!`}</span>`
            : html`${t.letter ? tr('Letter') : html`<span class="speech-word">${label(t.target)}</span>`}
              ${want}`}
        </div>
        <div class="teddy-wrap">${raw(teddy())}</div>
        ${t.phase === 'pay'
          ? html`<button class="till" data-act="pay" data-drop="till" aria-label="${tr`The till: pay here`}">
              ${picture('cash-register')}<b>${tr`Till`}</b>
            </button>`
          : ''}
        <div
          class="basket ${t.phase === 'pay' ? 'to-pay' : ''}"
          role="img"
          data-drop="basket"
          ${t.phase === 'pay' ? raw('data-drag="basket"') : ''}
          aria-label="${tr`Teddy's basket: ${activity.bag.length} things`}"
        >
          ${raw(basketBack)}${raw(basketArt)}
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
      if (t.phase !== 'find') return;
      if (id !== t.target) {
        st.wrongId = id;
        st.wrongSay = t.letter
          ? tr`That is the letter ${id}. Find the letter ${t.target}.`
          : tr`That is the ${label(id)}. Find the ${label(t.target)}.`;
        return 'wrong';
      }
      activity.bag.push(id);
      if (t.last) {
        t.phase = 'pay';
        st.sayNow = t.letter
          ? tr`Yes! The letter ${t.target}. That is everything!`
          : tr`Yes! The ${label(t.target)} goes in the basket. That is everything!`;
        return 'step';
      }
      return 'right';
    },
    pay(t, st, arg, activity) {
      if (t.phase !== 'pay') return;
      t.phase = 'paid';
      st.sayNow = trn(
        activity.bag.length,
        'Beep! Teddy pays for {n} thing.',
        'Beep! Teddy pays for {n} things.'
      );
      return 'right';
    }
  },
  drop(t, st, drag, drop, activity) {
    if (drag === 'basket') return drop === 'till' ? this.act.pay(t, st, null, activity) : undefined;
    return drop === 'basket' ? this.act.pick(t, st, drag, activity) : undefined;
  },
  praise: t =>
    t.phase === 'paid'
      ? tr('Shopping done! Teddy says thank you for helping.')
      : t.letter
        ? tr`Yes! The letter ${t.target}.`
        : tr`Yes! The ${label(t.target)} goes in the basket.`
};
