// Catch! The friends from the circle stand in a ring; the child holds the ball in the middle and throws
// it to the friend Teddy names, or to the friend a clue describes ("the friend who uses a walker").
// The friend catches it in both hands, and the child hears how their wheelchair, cane or tablet helps
// them. Each round is a passing chain: from that friend, pass the ball on to the next one, and the next.
import { tr, localize } from '../core/i18n.js';
import { html, raw } from '../core/html.js';
import { pickTarget } from '../engine/session.js';
import { rng } from '../core/util.js';
import { KIDS, kidSvg } from '../art/children.js';
import { ICONS } from '../art/scenes.js';
import { bandStep } from '../core/age.js';

export const CLUES = {
  leo: 'who uses a wheelchair',
  mia: 'who talks with a tablet',
  sam: 'who wears ear defenders',
  ava: 'who wears purple glasses',
  noah: 'who wears hearing aids',
  zara: 'who walks with a walker',
  ben: 'who uses a white cane',
  lily: 'who has a fidget spinner'
};
localize(CLUES, '*');
const ABOUT = {
  leo: 'Leo’s wheelchair takes Leo everywhere.',
  mia: 'Mia’s tablet speaks the words Mia chooses.',
  sam: 'Sam’s ear defenders make loud places quiet.',
  ava: 'Ava’s glasses help Ava see clearly.',
  noah: 'Noah’s hearing aids help Noah hear.',
  zara: 'Zara’s walker helps Zara walk steadily.',
  ben: 'Ben’s white cane helps Ben find the way.',
  lily: 'Lily’s fidget spinner helps Lily stay calm and ready.'
};
localize(ABOUT, '*');
const BALL = `<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#fff"/><path d="M20 2A18 18 0 0 1 36 12L20 20Z" fill="#e2675b"/><path d="M36 12A18 18 0 0 1 34 31L20 20Z" fill="#ffd76a"/><path d="M34 31A18 18 0 0 1 14 37L20 20Z" fill="#4f9fd9"/><path d="M14 37A18 18 0 0 1 3 22L20 20Z" fill="#7cc4a4"/><path d="M3 22A18 18 0 0 1 9 6L20 20Z" fill="#b98ad9"/><circle cx="20" cy="20" r="18" fill="none" stroke="#2e3a3f" stroke-width="2"/><circle cx="20" cy="20" r="3.5" fill="#fff" stroke="#2e3a3f" stroke-width="1.5"/></svg>`;
const name = id => KIDS.find(k => k.id === id)?.name || id;

export default {
  id: 'catch',
  icon: ICONS.catch,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const r = rng(seed + round * 61);
    const friends = state.child.calm
      ? r.shuffle([target, ...r.shuffle(KIDS.map(k => k.id).filter(id => id !== target)).slice(0, 3)])
      : KIDS.map(k => k.id);
    const clue = goal.variant === 'clue';
    // The chain: the named friend first, then friends to pass on to (never straight back).
    const len = (clue || state.child.calm ? 2 : 3) + (state.child.calm ? 0 : bandStep(state.child));
    const chain = [target];
    while (chain.length < len) {
      const next = r.pick(friends.filter(id => id !== chain.at(-1) && !chain.includes(id)));
      chain.push(next);
    }
    return { target, clue, friends, chain, k: 0, caught: null, from: null };
  },
  say: t => (t.k >= t.chain.length ? tr`${name(t.caught)} has the ball!` : ask(t, t.chain[t.k])),
  model: t => {
    const id = t.chain[t.k];
    return t.clue ? tr`Here is ${name(id)}, the friend ${CLUES[id]}.` : tr`Here is ${name(id)}.`;
  },
  cue: t => `[data-act="throw"][data-arg="${t.chain[t.k]}"]`,
  view(t, st) {
    const step = 360 / t.friends.length;
    const at = t.friends.indexOf(t.caught);
    const from = t.friends.indexOf(t.from);
    const want = t.chain[t.k];
    const done = t.k >= t.chain.length;
    return html`<div class="catch ${t.clue && !t.caught ? 'no-names' : ''}">
      <p class="catch-ask">
        ${done
          ? html`${tr`${html`<b>${name(t.caught)}</b>`} has the ball!`}`
          : t.clue
            ? html`${tr`${t.caught ? html`${tr`${html`<b>${name(t.caught)}</b>`} has it.`} ` : ''}Throw to the friend`}
                <b>${CLUES[want]}</b>.`
            : html`${tr`${t.caught ? html`${tr`${html`<b>${name(t.caught)}</b>`} has it.`} ` : ''}Throw to`}
                <b>${name(want)}</b>.`}
        <span
          class="catch-dots"
          aria-label="${tr`${Math.min(t.k, t.chain.length)} of ${t.chain.length} catches`}"
          >${t.chain.map((_, i) => html`<i class="${i < t.k ? 'on' : ''}"></i>`)}</span
        >
      </p>
      <div class="ring catch-ring" style="--step:${step}deg">
        ${t.friends.map((id, i) => {
          const k = KIDS.find(x => x.id === id);
          return html`<button
            class="ring-kid ${st.wrongId === id ? 'nope' : ''} ${t.caught === id ? 'caught' : ''}"
            style="--i:${i}"
            data-act="throw"
            data-arg="${id}"
            data-drop="${id}"
            aria-label="${k.name}"
          >
            ${raw(kidSvg(k, 'happy', t.caught === id ? 'hold' : ''))}<span class="kid-name">${k.name}</span>
          </button>`;
        })}
        ${t.caught
          ? html`<button
              class="catch-ball flown ${from >= 0 ? 'pass' : ''} ${done ? '' : 'held'}"
              style="--i:${at};--f:${from}"
              ${done ? 'disabled' : html`data-drag="ball" data-act="hear"`}
              aria-label="${tr`${name(t.caught)} has the ball`}"
            >
              ${raw(BALL)}
            </button>`
          : html`<button
              class="catch-ball"
              data-drag="ball"
              data-act="hear"
              aria-label="${tr`The ball: tap a friend to throw it`}"
            >
              ${raw(BALL)}
            </button>`}
      </div>
      ${t.caught ? html`<p class="feel-help" role="status">${ABOUT[t.caught]}</p>` : ''}
    </div>`;
  },
  act: {
    throw(t, st, id) {
      const want = t.chain[t.k];
      if (!want || !id || id === 'ball') return;
      if (id === t.caught) {
        st.sayNow = tr`${name(id)} has the ball now. ${ask(t, want)}`;
        return 'say';
      }
      if (id !== want) {
        st.wrongId = id;
        st.wrongSay = t.clue
          ? tr`That is ${name(id)}. Find the friend ${CLUES[want]}.`
          : tr`That is ${name(id)}. Where is ${name(want)}?`;
        return 'wrong';
      }
      t.from = t.caught;
      t.caught = id;
      t.k++;
      if (t.k < t.chain.length) {
        st.sayNow = tr`${name(id)} caught it! ${ask(t, t.chain[t.k])}`;
        return 'step';
      }
      return 'right';
    },
    hear: () => 'say'
  },
  drop(t, st, drag, drop) {
    return this.act.throw(t, st, drop);
  },
  praise: t => tr`${name(t.caught)} caught it! ${ABOUT[t.caught]}`
};

function ask(t, id) {
  return t.clue ? tr`Throw the ball to the friend ${CLUES[id]}.` : tr`Throw the ball to ${name(id)}.`;
}
