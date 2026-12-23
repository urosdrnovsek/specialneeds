// Party budget (ages 8–12): plan a party with a fixed budget. The list needs one food, one drink and one
// decoration (and later one game). The child puts things in the basket (tap, or drag; a second thing
// of the same kind swaps with the first), watches the running total, and pays at the till. Over the
// budget, or something missing, and the till says so; a plan that works sets up the party table.
// Adding prices, comparing with a limit and trading off choices: applied number skills and planning.
import { term } from '../../data/terms.js';
import { tr, lowerFirst, localize } from '../../core/i18n.js';
import { html } from '../../core/html.js';
import { picture } from '../../data/vocab.js';
import { pickTarget } from '../../engine/session.js';
import { rng } from '../../core/util.js';

export const SHOP = {
  food: [
    ['cake', 'Cake', 9],
    ['sandwich', 'Sandwiches', 5],
    ['cupcake', 'Cupcakes', 4],
    ['popcorn', 'Popcorn', 3]
  ],
  drink: [
    ['smoothie', 'Smoothies', 6],
    ['milkshake', 'Milkshakes', 5],
    ['lemonade', 'Lemonade', 4],
    ['juice', 'Juice', 3]
  ],
  decoration: [
    ['string-lights', 'Fairy lights', 7],
    ['party-banner', 'Banner', 5],
    ['confetti', 'Confetti', 3],
    ['balloon', 'Balloons', 2]
  ],
  game: [
    ['piata', 'Piñata', 6],
    ['ring-toss', 'Ring toss', 4],
    ['bingo-card', 'Bingo', 3]
  ]
};
localize(SHOP, '*');
export const LIMITS = {
  12: ['food', 'drink', 'decoration'],
  10: ['food', 'drink', 'decoration'],
  18: ['food', 'drink', 'decoration', 'game']
};
const sum = t => Object.values(t.basket).reduce((a, x) => a + x.price, 0);

export const icon = `<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M6 14H14L20 44H50L56 22H16" fill="none" stroke="#2ec4b6" stroke-width="4" stroke-linejoin="round"/><circle cx="24" cy="52" r="4" fill="#2ec4b6"/><circle cx="46" cy="52" r="4" fill="#2ec4b6"/><rect x="24" y="26" width="10" height="12" fill="#ffb347"/><rect x="36" y="22" width="10" height="16" fill="#ff6fa5"/></svg>`;

export default {
  id: 'budget',
  icon,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const limit = LIMITS[target] ? +target : 12;
    const r = rng(seed + round * 89);
    const need = LIMITS[limit];
    const shelf = need.flatMap(cat => SHOP[cat].map(([id, name, price]) => ({ id, name, price, cat })));
    return { target: String(limit), limit, need, shelf: r.shuffle(shelf), basket: {}, paid: false };
  },
  say(t) {
    const total = sum(t);
    return Object.keys(t.basket).length
      ? tr`Total ${total}. Budget ${t.limit}.`
      : tr`Party plan! Get ${t.need.map(c => tr('one {thing}', { thing: term(c) })).join(', ')}. Spend ${t.limit} or less.`;
  },
  model(t) {
    const total = sum(t);
    if (total > t.limit) {
      const big = Object.values(t.basket).sort((a, b) => b.price - a.price)[0];
      return tr`Over budget. Swap the ${lowerFirst(big.name)} for something cheaper.`;
    }
    const cat = t.need.find(c => !t.basket[c]);
    if (cat) return tr`You still need a ${term(cat)}. Try a cheap one.`;
    return tr('Everything is in and it fits the budget. Pay at the till.');
  },
  cue(t) {
    const total = sum(t);
    if (total > t.limit) {
      const big = Object.values(t.basket).sort((a, b) => b.price - a.price)[0];
      const cheaper = SHOP[big.cat].map(x => x[0]).reverse()[0];
      return `[data-act="buy"][data-arg="${cheaper}"]`;
    }
    const cat = t.need.find(c => !t.basket[c]);
    if (cat) return `[data-act="buy"][data-arg="${SHOP[cat][SHOP[cat].length - 1][0]}"]`;
    return '[data-act="pay"]';
  },
  view(t, st) {
    const total = sum(t),
      over = total > t.limit;
    return html`<div class="budget ${t.paid ? 'paid' : ''}">
      <div class="budget-list">
        <span class="lab-chip">${tr`Budget ${t.limit}`}</span>
        ${t.need.map(
          c =>
            html`<span class="budget-need ${t.basket[c] ? 'got' : ''}"
              >${t.basket[c] ? '✔' : '○'} ${term(c)}</span
            >`
        )}
      </div>
      <div class="budget-shelf" role="group" aria-label="${tr`The party shop`}">
        ${t.shelf.map(
          x =>
            html`<button
              class="budget-item ${t.basket[x.cat]?.id === x.id ? 'in' : ''}"
              data-act="buy"
              data-arg="${x.id}"
              data-drag="${x.id}"
              aria-label="${x.name}, ${term(x.cat)}, ${x.price}"
              ${t.paid ? 'disabled' : ''}
            >
              ${picture(x.id)}<b>${x.name}</b><span class="budget-price">${x.price}</span>
            </button>`
        )}
      </div>
      <div class="budget-basket" data-drop="basket" aria-label="${tr`Basket`}">
        <b>${tr`Basket`}</b>
        ${Object.values(t.basket).map(
          x =>
            html`<button
              class="budget-in"
              data-act="putback"
              data-arg="${x.cat}"
              aria-label="${tr`${x.name}: tap to put it back`}"
            >
              ${picture(x.id)}<span>${x.price}</span>
            </button>`
        )}
      </div>
      <button
        class="budget-till ${over ? 'over' : ''} ${st.wrongId === 'pay' ? 'nope' : ''}"
        data-act="pay"
        ${t.paid ? 'disabled' : ''}
      >
        <span class="till-screen"
          >${t.paid ? tr('PAID ✔') : over ? tr`OVER BY ${total - t.limit}` : `${total} / ${t.limit}`}</span
        >
        <b>${tr`Pay`}</b>
      </button>
    </div>`;
  },
  act: {
    buy(t, st, id) {
      if (t.paid) return;
      const x = t.shelf.find(s => s.id === id);
      if (!x) return;
      if (t.basket[x.cat]?.id === id) delete t.basket[x.cat];
      else t.basket[x.cat] = x;
      return 'step';
    },
    putback(t, st, cat) {
      if (t.paid) return;
      delete t.basket[cat];
      return 'step';
    },
    pay(t, st) {
      if (t.paid) return;
      const total = sum(t);
      const missing = t.need.find(c => !t.basket[c]);
      if (missing || total > t.limit) {
        st.wrongId = 'pay';
        st.wrongSay = missing
          ? tr`The plan still needs a ${term(missing)}.`
          : tr`That’s ${total}: ${total - t.limit} over the budget. Swap something for a cheaper one.`;
        return 'wrong';
      }
      t.paid = true;
      st.sayNow = tr`${total} spent, ${t.limit - total} left over. Party time!`;
      return 'right';
    }
  },
  drop(t, st, drag, drop) {
    if (drop === 'basket') {
      const x = t.shelf.find(s => s.id === drag);
      if (!x || t.basket[x.cat]?.id === drag) return;
      return this.act.buy(t, st, drag);
    }
  },
  praise: () => tr('A party that fits the budget. Smart shopping!')
};
