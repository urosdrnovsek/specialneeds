// Coin shop (ages 5–8): a toy has a price tag (up to 20). The shop has no change today, so the child
// pays the exact amount: coins of 1, 2, 5 and 10 go from the purse into the tray (tap a coin, or drag
// it), a coin in the tray goes back with a tap, and the child pays by tapping the till. Too little
// or too much and the shopkeeper says so; the right amount and the toy is yours. Making amounts from tens and ones: number sense and early money skills.
import { tr } from '../../core/i18n.js';
import { html, raw } from '../../core/html.js';
import { picture, label } from '../../data/vocab.js';
import { pickTarget } from '../../engine/session.js';
import { rng } from '../../core/util.js';

const O = '#2b2118';
const COINS = [1, 2, 5, 10];
const TOYS = ['kite', 'toy-car', 'book', 'teddy-bear', 'drum', 'toy-train', 'ball', 'toy-boat'];

export const icon = `<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><circle cx="24" cy="36" r="16" fill="#f4c430" stroke="${O}" stroke-width="3"/><text x="24" y="42" font-size="16" font-weight="900" text-anchor="middle" fill="${O}">5</text><circle cx="44" cy="24" r="13" fill="#d9dde0" stroke="${O}" stroke-width="3"/><text x="44" y="29" font-size="13" font-weight="900" text-anchor="middle" fill="${O}">2</text></svg>`;

export const coinSvg = v => {
  const r = { 1: 15, 2: 17, 5: 20, 10: 23 }[v],
    fill = v >= 5 ? '#f4c430' : '#d9dde0',
    rim = v >= 5 ? '#c79a10' : '#9aa3a8';
  return `<svg viewBox="0 0 50 50" aria-hidden="true" class="coin c${v}"><circle cx="25" cy="25" r="${r}" fill="${fill}" stroke="${O}" stroke-width="2.5"/><circle cx="25" cy="25" r="${r - 4}" fill="none" stroke="${rim}" stroke-width="2"/><text x="25" y="${25 + r * 0.38}" font-size="${r * 1.05}" font-weight="900" text-anchor="middle" fill="${O}">${v}</text></svg>`;
};
const sum = list => list.reduce((a, b) => a + b, 0);

export default {
  id: 'coins',
  icon,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const r = rng(seed + round * 43);
    activity.toys ||= r.shuffle(TOYS);
    return {
      target,
      price: +target || 12,
      toy: activity.toys[round % activity.toys.length],
      tray: [],
      sold: false
    };
  },
  say: t =>
    t.tray.length
      ? tr`The tray has ${sum(t.tray)}. The ${label(t.toy)} costs ${t.price}.`
      : tr`The ${label(t.toy)} costs ${t.price}. Put coins in the tray to make ${t.price}, then tap the till.`,
  model(t) {
    const have = sum(t.tray);
    if (have > t.price) return tr`That is too much. Take a coin back out of the tray.`;
    if (have === t.price) return tr('That is just right. Tap the till to pay.');
    const next = [...COINS].reverse().find(c => c <= t.price - have);
    return tr`You have ${have}. Add a ${next} coin to make ${have + next}.`;
  },
  cue(t) {
    const have = sum(t.tray);
    if (have > t.price) return '[data-act="back"]';
    if (have === t.price) return '[data-act="pay"]';
    const next = [...COINS].reverse().find(c => c <= t.price - have);
    return `[data-act="coin"][data-arg="${next}"]`;
  },
  view(t, st) {
    const have = sum(t.tray);
    return html`<div class="coins">
      <div class="coins-shop">
        <div class="coins-toy ${t.sold ? 'sold' : ''}">
          ${picture(t.toy)}
          ${t.sold
            ? html`<span class="price-tag yours" aria-label="${tr`Paid: it is yours`}">${tr`✓ Yours!`}</span>`
            : html`<span class="price-tag" aria-label="${tr`Price ${t.price}`}">${t.price}</span>`}
        </div>
        <button
          class="coins-till ${st.wrongId === 'pay' ? 'nope' : ''}"
          data-act="pay"
          data-drop="till"
          aria-label="${tr`The till: tap to pay ${have}`}"
        >
          ${raw(
            `<svg viewBox="0 0 120 90" aria-hidden="true"><rect x="10" y="34" width="100" height="52" rx="6" fill="#e2675b" stroke="${O}" stroke-width="3"/><rect x="24" y="8" width="72" height="30" rx="4" fill="#2b3a44" stroke="${O}" stroke-width="3"/><text x="60" y="30" font-size="20" font-weight="900" fill="#7ef0b8" text-anchor="middle">${t.sold ? '✔' : have}</text><rect x="30" y="50" width="60" height="8" rx="3" fill="#fbd3c4"/><rect x="30" y="64" width="60" height="8" rx="3" fill="#fbd3c4"/></svg>`
          )}
          ${t.sold
            ? html`<span class="till-drawer" aria-label="${tr`In the till: ${t.price}`}"
                >${t.tray.map(
                  (v, i) => html`<span class="till-coin" style="--k:${i}">${raw(coinSvg(v))}</span>`
                )}</span
              >`
            : ''}
          <b>${t.sold ? tr('Paid') : tr('Pay')}</b>
        </button>
      </div>
      <div class="coins-tray" data-drop="tray-zone" aria-label="${tr`The tray: ${t.sold ? 0 : have}`}">
        <b>${tr`Tray: ${t.sold ? 0 : have}`}</b>
        <span class="coins-in">
          ${t.sold
            ? html`<i class="coins-empty">${tr`The coins went into the till.`}</i>`
            : t.tray.length
              ? t.tray.map(
                  (v, i) =>
                    html`<button
                      class="coin-btn in"
                      data-act="back"
                      data-arg="${i}"
                      aria-label="${tr`${v} coin in the tray: tap to take it back`}"
                    >
                      ${raw(coinSvg(v))}
                    </button>`
                )
              : html`<i class="coins-empty">${tr`empty`}</i>`}
        </span>
      </div>
      <div class="coins-purse" role="group" aria-label="${tr`Purse`}">
        ${COINS.map(
          v =>
            html`<button
              class="coin-btn"
              data-act="coin"
              data-arg="${v}"
              data-drag="${v}"
              aria-label="${tr`${v} coin`}"
              ${t.sold ? 'disabled' : ''}
            >
              ${raw(coinSvg(v))}
            </button>`
        )}
      </div>
    </div>`;
  },
  act: {
    coin(t, st, v) {
      if (t.sold) return;
      t.tray.push(+v);
      return 'step';
    },
    back(t, st, i) {
      if (t.sold) return;
      t.tray.splice(i === undefined || i === '' ? t.tray.length - 1 : +i, 1);
      return 'step';
    },
    pay(t, st) {
      if (t.sold) return;
      const have = sum(t.tray);
      if (have !== t.price) {
        st.wrongId = 'pay';
        st.wrongSay =
          have < t.price
            ? tr`${have} is not enough. The ${label(t.toy)} costs ${t.price}.`
            : tr`${have} is too much, and there is no change today. Take a coin back.`;
        return 'wrong';
      }
      t.sold = true;
      st.sayNow = tr`${t.price}, just right. The ${label(t.toy)} is yours!`;
      return 'right';
    }
  },
  drop(t, st, drag, drop) {
    if (drop === 'tray-zone') return COINS.includes(+drag) ? this.act.coin(t, st, drag) : undefined;
  },
  praise: t => tr`You paid exactly ${t.price}.`
};
