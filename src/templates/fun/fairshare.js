// Fair share picnic (numbers): friends sit round a picnic blanket and a basket of treats must be
// shared fairly. The child deals the treats onto the plates (tap a friend to give them one more from
// the basket, or drag a treat onto a plate; tap a treat on a plate to put it back), then rings the bell
// to eat. If one plate has fewer, that friend says so and the child evens them out. Ages 3–5 share
// between two friends, 5–8 between up to three, and 8–12 also meet leftovers: what cannot be shared
// fairly goes to the birds. Early division by dealing out, as in Building Blocks-style maths play.
// Ages 8–12 share at a table in the school café instead of on a picnic blanket.
import { tr, localize, countWord } from '../../core/i18n.js';
import { html, raw } from '../../core/html.js';
import { pickTarget } from '../../engine/session.js';
import { rng } from '../../core/util.js';
import { bandStep } from '../../core/age.js';
import { tile } from '../../art/tokens.js';
import { KIDS, kidSvg, kidHead } from '../../art/children.js';

const O = '#2e3a3f';
const TREATS = [
  ['strawberry', 'strawberry', 'strawberries'],
  ['cookie', 'cookie', 'cookies'],
  ['🍇', 'grape', 'grapes'],
  ['apple', 'apple', 'apples'],
  ['🧁', 'cupcake', 'cupcakes'],
  ['banana', 'banana', 'bananas']
];
localize(TREATS, ['#1', '#2']);
// Ages 8–12 share at a table in the school café: snacks come on a tray, and what cannot be shared
// fairly goes in the save-for-later box instead of to the birds.
const CAFE_TREATS = [
  ['muffin', 'muffin', 'muffins'],
  ['cookie', 'cookie', 'cookies'],
  ['sandwich', 'sandwich', 'sandwiches'],
  ['apple', 'apple', 'apples'],
  ['banana', 'banana', 'bananas']
];
localize(CAFE_TREATS, ['#1', '#2']);
const PLACE = {
  picnic: {
    from: 'basket',
    From: 'Basket',
    in: 'in the basket',
    spare: 'the birds',
    Spare: 'Birds',
    spareTile: '🐦',
    put: 'Give them to the birds.'
  },
  cafe: {
    from: 'tray',
    From: 'Tray',
    in: 'on the tray',
    spare: 'the save-for-later box',
    Spare: 'For later',
    spareTile: 'lunchbox',
    put: 'Put them in the save-for-later box.'
  }
};
localize(PLACE, '*');
const at = t => PLACE[t.place || 'picnic'];
const kid = id => KIDS.find(k => k.id === id);
const face = (id, mood, older) =>
  older
    ? kidHead(kid(id), '8-12', 'kid-head-pic', mood)
    : kidSvg(kid(id), mood).replace('viewBox="0 0 140 200"', 'viewBox="32 18 76 76"');
const sum = a => a.reduce((x, y) => x + y, 0);

export const icon = `<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><ellipse cx="32" cy="44" rx="28" ry="12" fill="#e2675b" stroke="${O}" stroke-width="3"/><ellipse cx="18" cy="42" rx="9" ry="4" fill="#fff" stroke="${O}" stroke-width="2"/><ellipse cx="46" cy="42" rx="9" ry="4" fill="#fff" stroke="${O}" stroke-width="2"/><circle cx="16" cy="38" r="3.5" fill="#d94b4b" stroke="${O}" stroke-width="1.5"/><circle cx="21" cy="38" r="3.5" fill="#d94b4b" stroke="${O}" stroke-width="1.5"/><circle cx="43" cy="38" r="3.5" fill="#d94b4b" stroke="${O}" stroke-width="1.5"/><circle cx="48" cy="38" r="3.5" fill="#d94b4b" stroke="${O}" stroke-width="1.5"/><path d="M26 10H38L36 24H28Z" fill="#ffd76a" stroke="${O}" stroke-width="2.5"/></svg>`;

/** People and treats for a round. The target is the number of treats; older children may have leftovers. */
export function plan(total, step, calm, r) {
  const options = [];
  const most = step === 0 || calm ? 2 : step === 1 ? 3 : 4;
  for (let people = 2; people <= most; people++) {
    const rest = total % people;
    if (step < 2 ? rest === 0 : rest > 0) options.push(people);
  }
  const people = options.length ? r.pick(options) : 2;
  // Without the birds (younger children) every treat must share out evenly.
  if (step < 2) total -= total % people;
  return { total, people, each: Math.floor(total / people), left: total % people };
}

export default {
  id: 'fairshare',
  icon,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const r = rng(seed + round * 73);
    const step = bandStep(state.child);
    const p = plan(Math.max(2, +target || 6), step, state.child.calm, r);
    const list = step === 2 ? CAFE_TREATS : TREATS;
    const treat = list[(round + (seed % list.length)) % list.length];
    return {
      target,
      step,
      place: step === 2 ? 'cafe' : 'picnic',
      ...p,
      treat,
      who: r.shuffle(KIDS.map(k => k.id)).slice(0, p.people),
      plates: Array(p.people).fill(0),
      birds: 0,
      eaten: false
    };
  },
  say(t) {
    const basket = t.total - sum(t.plates) - t.birds;
    const many = t.treat[2];
    if (!sum(t.plates))
      return t.step === 2
        ? tr`Share the ${t.total} ${countWord(t.total, many, true)} fairly: tap a friend to give them one. Any left over go to ${at(t).spare}. Then ring the bell.`
        : tr`Share the ${t.total} ${countWord(t.total, many, true)} fairly: tap a friend to give them one. Then ring the bell.`;
    return tr`${basket} left ${at(t).in}. Then ring the bell to eat.`;
  },
  model(t) {
    const basket = t.total - sum(t.plates) - t.birds;
    const big = t.plates.findIndex(n => n > t.each);
    if (big >= 0) return tr`${kid(t.who[big]).name} has too many. Put one back.`;
    const low = t.plates.findIndex(n => n < t.each);
    if (low >= 0 && basket > 0) return tr`Give ${kid(t.who[low]).name} one more.`;
    if (basket > 0) return tr`Everyone has ${t.each}. The ${basket} left over go to ${at(t).spare}.`;
    return tr`Everyone has ${t.each}. Ring the bell!`;
  },
  cue(t) {
    if (t.eaten) return '';
    const basket = t.total - sum(t.plates) - t.birds;
    const big = t.plates.findIndex(n => n > t.each);
    if (big >= 0) return `[data-act="back"][data-arg="${big}"]`;
    const low = t.plates.reduce((m, n, i) => (n < t.plates[m] ? i : m), 0);
    if (t.plates[low] < t.each && basket > 0) return `[data-act="give"][data-arg="${low}"]`;
    if (t.birds > t.left) return '[data-act="unbird"]';
    if (basket > 0) return '[data-act="bird"]';
    return '[data-act="bell"]';
  },
  view(t, st) {
    const basket = t.total - sum(t.plates) - t.birds;
    const [pic, one, many] = t.treat;
    const word = n => (n === 1 ? one : many);
    const older = t.place === 'cafe';
    return html`<div class="share share-${t.place || 'picnic'}">
      <div class="share-top">
        <div
          class="share-basket"
          data-drop="basket"
          role="img"
          aria-label="${at(t).From}: ${basket} ${word(basket)}"
        >
          <span class="share-treats">
            ${Array.from({ length: basket }, (_, i) =>
              raw(`<span class="share-treat" data-drag="b${i}">${tile(pic, 'sm')}</span>`)
            )}
          </span>
          <b>${at(t).From}: ${basket}</b>
        </div>
        ${t.step === 2
          ? html`<div class="share-birds ${st.wrongId === 'birds' ? 'nope' : ''}" data-drop="birds">
              <button
                class="share-feed"
                data-act="bird"
                aria-label="${tr`${at(t).Spare}: ${t.birds}. Tap to put one left over there.`}"
                ${t.eaten ? 'disabled' : ''}
              >
                ${raw(tile(at(t).spareTile, 'sm'))}<b>${at(t).Spare}: ${t.birds}</b>
              </button>
              <span class="share-row">
                ${Array.from(
                  { length: t.birds },
                  () =>
                    html`<button
                      class="share-on"
                      data-act="unbird"
                      aria-label="${tr`Take one back from ${at(t).spare}`}"
                    >
                      ${raw(tile(pic, 'sm'))}
                    </button>`
                )}
              </span>
            </div>`
          : ''}
        <button
          class="share-bell ${st.wrongId === 'bell' ? 'nope' : ''}"
          data-act="bell"
          aria-label="${tr`Ring the bell to eat`}"
          ${t.eaten ? 'disabled' : ''}
        >
          <span aria-hidden="true">🔔</span><b>${tr`Eat!`}</b>
        </button>
      </div>
      <div class="share-blanket">
        ${t.who.map(
          (id, i) =>
            html`<div class="share-seat ${st.wrongId === i ? 'nope' : ''}">
              <button
                class="share-who"
                data-act="give"
                data-arg="${i}"
                aria-label="${tr`Give ${kid(id).name} one more. ${kid(id).name} has ${t.plates[i]}.`}"
                ${t.eaten ? 'disabled' : ''}
              >
                <span class="share-face" aria-hidden="true"
                  >${raw(face(id, t.eaten ? 'happy' : st.wrongId === i ? 'sad' : 'happy', older))}</span
                >
                <b>${kid(id).name}: ${t.plates[i]}</b>
                <span class="share-plus" aria-hidden="true">+1</span>
              </button>
              <div class="share-dish" data-drop="p${i}">
                <span class="share-plate ${t.eaten ? 'eaten' : ''}" aria-hidden="true"></span>
                <span class="share-pile">
                  ${t.eaten
                    ? // Eaten: the equal shares stay on the plates, each with a bite out of it, so the
                      // fair result is still there to see.
                      Array.from(
                        { length: t.plates[i] },
                        () => html`<span class="share-on bitten">${raw(tile(pic, 'sm'))}</span>`
                      )
                    : ''}
                  ${Array.from(
                    { length: t.eaten ? 0 : t.plates[i] },
                    () =>
                      html`<button
                        class="share-on"
                        data-act="back"
                        data-arg="${i}"
                        aria-label="${tr`Put one of ${kid(id).name}’s ${many} back ${at(t).in}`}"
                      >
                        ${raw(tile(pic, 'sm'))}
                      </button>`
                  )}
                </span>
              </div>
            </div>`
        )}
      </div>
    </div>`;
  },
  act: {
    give(t, st, i) {
      if (t.eaten || t.plates[+i] === undefined) return;
      if (t.total - sum(t.plates) - t.birds <= 0) {
        st.sayNow = tr`The ${at(t).from} is empty.`;
        return 'step';
      }
      t.plates[+i]++;
      return 'step';
    },
    back(t, st, i) {
      if (t.eaten || !t.plates[+i]) return;
      t.plates[+i]--;
      return 'step';
    },
    bird(t, st) {
      if (t.eaten || t.step !== 2) return;
      if (t.total - sum(t.plates) - t.birds <= 0) {
        st.sayNow = tr`The ${at(t).from} is empty.`;
        return 'step';
      }
      t.birds++;
      return 'step';
    },
    unbird(t) {
      if (t.eaten || !t.birds) return;
      t.birds--;
      return 'step';
    },
    bell(t, st) {
      if (t.eaten) return;
      const basket = t.total - sum(t.plates) - t.birds;
      const lo = Math.min(...t.plates),
        hi = Math.max(...t.plates);
      if (lo !== hi) {
        const i = t.plates.indexOf(lo);
        st.wrongId = i;
        st.wrongSay = tr`${kid(t.who[i]).name} says: “I only have ${lo}. That is not fair!”`;
        return 'wrong';
      }
      if (basket >= t.people) {
        st.wrongId = 'bell';
        st.wrongSay = tr`There are still ${basket} ${at(t).in}. Everyone can have more.`;
        return 'wrong';
      }
      if (basket > 0) {
        st.wrongId = 'bell';
        st.wrongSay =
          t.step === 2
            ? tr`${basket} left ${at(t).in}. That is not enough for one more each. ${at(t).put}`
            : tr`${basket} left ${at(t).in}.`;
        return 'wrong';
      }
      if (t.birds >= t.people) {
        st.wrongId = 'birds';
        st.wrongSay = tr`${at(t).Spare}: ${t.birds}. That is enough for one more each. Share them with the friends.`;
        return 'wrong';
      }
      t.eaten = true;
      st.sayNow = tr`${t.each} each${t.birds ? tr`, and ${t.birds} ${t.place === 'cafe' ? tr('saved for later') : tr('for the birds')}` : ''}. Fair! Yum!`;
      return 'right';
    }
  },
  drop(t, st, drag, drop) {
    if (!/^b\d+$/.test(drag)) return;
    if (/^p\d$/.test(drop)) return this.act.give(t, st, drop.slice(1));
    if (drop === 'birds') return this.act.bird(t, st);
  },
  praise: t =>
    tr`${t.total} ${countWord(t.total, t.treat[2])} shared by ${t.people}: ${t.each} each${t.left ? `, ${t.left} ${t.place === 'cafe' ? tr('saved for later') : tr('for the birds')}` : ''}.`
};
