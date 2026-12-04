// Catch! The friends from the circle stand in a ring; the child holds the ball in the middle and throws
// it to the friend Teddy names, or to the friend a clue describes ("the friend who uses a walker").
// The friend catches it, and the child hears how their wheelchair, cane or tablet helps them.
import { html, raw } from '../core/html.js';
import { pickTarget } from '../engine/session.js';
import { rng } from '../core/util.js';
import { KIDS, kidSvg } from '../art/children.js';
import { ICONS } from '../art/scenes.js';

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
    return { target, clue: goal.variant === 'clue', friends, caught: null };
  },
  say: t =>
    t.clue ? `Throw the ball to the friend ${CLUES[t.target]}.` : `Throw the ball to ${name(t.target)}.`,
  model: t =>
    `Here is ${name(t.target)}. ${t.clue ? name(t.target) + ' ' + CLUES[t.target].replace('who ', '') + '.' : ''}`,
  cue: t => `[data-act="throw"][data-arg="${t.target}"]`,
  view(t, st) {
    const step = 360 / t.friends.length;
    const at = t.friends.indexOf(t.caught);
    return html`<div class="catch ${t.clue && !t.caught ? 'no-names' : ''}">
      <p class="catch-ask">
        ${t.clue
          ? html`Throw the ball to the friend <b>${CLUES[t.target]}</b>.`
          : html`Throw the ball to <b>${name(t.target)}</b>.`}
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
            ${raw(kidSvg(k))}<span class="kid-name">${k.name}</span>
          </button>`;
        })}
        ${t.caught
          ? html`<span class="catch-ball flown" style="--i:${at}" aria-hidden="true">${raw(BALL)}</span>`
          : html`<button
              class="catch-ball"
              data-drag="ball"
              data-act="hear"
              aria-label="The ball: tap a friend to throw it"
            >
              ${raw(BALL)}
            </button>`}
      </div>
      ${t.caught ? html`<p class="feel-help" role="status">${ABOUT[t.caught]}</p>` : ''}
    </div>`;
  },
  act: {
    throw(t, st, id) {
      if (t.caught) return;
      if (id !== t.target) {
        st.wrongId = id;
        st.wrongSay = t.clue
          ? `That is ${name(id)}. Find the friend ${CLUES[t.target]}.`
          : `That is ${name(id)}. Where is ${name(t.target)}?`;
        return 'wrong';
      }
      t.caught = id;
      return 'right';
    },
    hear: () => 'say'
  },
  drop(t, st, drag, drop) {
    return this.act.throw(t, st, drop);
  },
  praise: t => `${name(t.target)} caught it! ${ABOUT[t.target]}`
};
