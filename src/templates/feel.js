// How do they feel? A friend from the circle shows a feeling on their face in a little story. The child
// names the feeling, then chooses how to be a good friend: give the friend a kind action card (drag or
// tap). A kind action changes the friend's face; an unkind one is explained, and the child tries again.
// Every feeling is fine to have.
import { term } from '../data/terms.js';
import { tr, localize, lowerFirst, sourceOf } from '../core/i18n.js';
import { html, raw } from '../core/html.js';
import { picture } from '../data/vocab.js';
import { pickTarget } from '../engine/session.js';
import { targetsFor } from '../data/goals.js';
import { rng } from '../core/util.js';
import { KIDS, kidSvg, FEELINGS } from '../art/children.js';
import { ICONS } from '../art/scenes.js';
import { bandStep } from '../core/age.js';

const STORIES = {
  happy: [
    ['present', '{n} got a present.'],
    ['cake', 'It is {n}’s birthday party.'],
    ['puppy', '{n} is playing with a puppy.']
  ],
  sad: [
    ['ice-cream', '{n} wanted an ice cream, but the shop was closed.'],
    ['balloon', '{n}’s balloon flew away.']
  ],
  angry: [
    ['ball', 'Someone took {n}’s ball and will not give it back.'],
    ['toy-car', 'Someone grabbed {n}’s toy car.']
  ],
  scared: [
    ['moon', '{n} woke up in the dark and heard a strange noise.'],
    ['drum', 'Someone banged a big drum right next to {n}.']
  ],
  surprised: [
    ['bunny', 'A bunny suddenly hopped up to {n}!'],
    ['party-hat', 'Everyone jumped out and shouted “Hello, {n}!”']
  ]
};
localize(STORIES, '*');
// For each feeling: a kind thing to do, and an unkind one with what it would cause. {n} is the friend.
export const HELPS = {
  happy: {
    good: ['🙌', 'Join in and play together', '{n} smiles even more. Fun is better together!'],
    bad: ['🙅', 'Say “Go away!”', 'That would make {n} sad. Happy times are better shared.']
  },
  sad: {
    good: ['🤗', 'Give a hug and say “Are you okay?”', '{n} feels a bit better. A kind friend helps.'],
    bad: ['😂', 'Laugh at {n}', 'Laughing makes a sad friend feel worse.']
  },
  angry: {
    good: ['🌬️', 'Say “Let’s breathe slowly”', '{n} breathes slowly and feels calmer.'],
    bad: ['👊', 'Push and shout', 'Pushing hurts, and then two people are angry.']
  },
  scared: {
    good: ['🤝', 'Hold hands and find a grown-up', '{n} feels safe again.'],
    bad: ['👻', 'Shout “BOO!”', 'Shouting “boo” makes a scared friend more scared.']
  },
  surprised: {
    good: ['❓', 'Ask “What happened?”', '{n} tells you all about it.'],
    bad: ['🙈', 'Look away and say nothing', 'Then {n} has nobody to share the surprise with.']
  }
};
localize(HELPS, '*');
const fill = (words, t) => tr(sourceOf(words), { n: t.friend.name });

/** A simple round face for each feeling, for the answer cards. */
function feelFace(mood) {
  const parts = {
    happy:
      '<path d="M18 36Q30 48 42 36" fill="none" stroke="#2e3a3f" stroke-width="3.5" stroke-linecap="round"/>',
    sad: '<path d="M19 44Q30 35 41 44" fill="none" stroke="#2e3a3f" stroke-width="3.5" stroke-linecap="round"/><path d="M14 20L24 16M36 16L46 20" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/><path d="M19 30Q17 35 19 37Q22 37 21 32Z" fill="#7cc4e8"/>',
    angry:
      '<path d="M20 43Q30 38 40 43" fill="none" stroke="#2e3a3f" stroke-width="3.5" stroke-linecap="round"/><path d="M14 15L26 21M34 21L46 15" stroke="#2e3a3f" stroke-width="3.5" stroke-linecap="round"/>',
    scared:
      '<path d="M20 43Q23 39 26 43T32 43T38 43" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/><path d="M14 17Q19 12 25 16M35 16Q41 12 46 17" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>',
    surprised:
      '<ellipse cx="30" cy="42" rx="5" ry="7" fill="#2e3a3f"/><path d="M14 14Q19 9 25 13M35 13Q41 9 46 14" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>'
  }[mood];
  const big = mood === 'scared' || mood === 'surprised';
  const fill = {
    happy: '#ffd76a',
    sad: '#9fd3f2',
    angry: '#f29a8a',
    scared: '#d9c8f2',
    surprised: '#ffe7a8'
  }[mood];
  return `<svg viewBox="0 0 60 60" aria-hidden="true" class="feel-face"><circle cx="30" cy="30" r="27" fill="${fill}" stroke="#2e3a3f" stroke-width="3"/><circle cx="21" cy="26" r="${big ? 4.5 : 3.5}" fill="#2e3a3f"/><circle cx="39" cy="26" r="${big ? 4.5 : 3.5}" fill="#2e3a3f"/>${parts}</svg>`;
}

export default {
  id: 'feel',
  icon: ICONS.feel,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const r = rng(seed + round * 59);
    const friend = r.pick(KIDS);
    const [prop, story] = r.pick(STORIES[target] || STORIES.happy);
    const all = targetsFor(goal, entry, state.child).filter(f => FEELINGS.includes(f));
    const pool = (all.length >= 3 ? all : FEELINGS).filter(f => f !== target);
    const choices = r.shuffle([
      target,
      ...r.shuffle(pool).slice(0, state.child.calm ? 1 : 2 + bandStep(state.child))
    ]);
    const kind = r.shuffle(['good', 'bad']);
    return { target, friend, prop, story: fill(story, { friend }), choices, kind, answered: false };
  },
  say: t =>
    t.answered
      ? tr`${t.friend.name} feels ${term(t.target)}. What could you do? Give ${t.friend.name} a kind card.`
      : tr`${t.story} How does ${t.friend.name} feel?`,
  model: t =>
    t.answered
      ? tr`Kind: ${lowerFirst(fill(HELPS[t.target].good[1], t))}.`
      : tr`${t.friend.name} feels ${term(t.target)}. Look at the face.`,
  cue: t =>
    t.answered ? '[data-act="kind"][data-arg="good"]' : `[data-act="feeling"][data-arg="${t.target}"]`,
  view(t, st) {
    return html`<div class="feel">
      <div class="feel-scene">
        <span class="feel-kid ${t.helped ? 'helped' : ''}" data-drop="kid"
          >${raw(kidSvg(t.friend, t.helped ? 'happy' : t.target))}</span
        >
        <span class="feel-prop">${picture(t.prop)}</span>
        <p class="feel-story">${t.story}</p>
      </div>
      ${t.answered
        ? html`<p class="feel-question">
              <span class="feel-named">${raw(feelFace(t.target))}</span> ${tr`${t.friend.name} feels`}
              ${tr`${html`<b>${term(t.target)}</b>`} . What could you do?`}
            </p>
            <div class="feel-kinds" role="group" aria-label="${tr`What could you do?`}">
              ${t.kind.map(k => {
                const [sign, words] = HELPS[t.target][k];
                return html`<button
                  class="feel-kind ${st.wrongId === k ? 'nope' : ''} ${t.helped && k === 'good'
                    ? 'chosen'
                    : ''}"
                  data-act="kind"
                  data-arg="${k}"
                  data-drag="${k}"
                >
                  <span aria-hidden="true">${sign}</span><b>${fill(words, t)}</b>
                </button>`;
              })}
            </div>`
        : html`<p class="feel-question">${tr`How does ${html`<b>${t.friend.name}</b>`} feel?`}</p>
            <div class="feel-choices">
              ${t.choices.map(
                f =>
                  html`<button
                    class="feel-choice ${st.wrongId === f ? 'nope' : ''}"
                    data-act="feeling"
                    data-arg="${f}"
                    data-drag="${f}"
                  >
                    ${raw(feelFace(f))}<b>${term(f)}</b>
                  </button>`
              )}
            </div>`}
      ${t.helped ? html`<p class="feel-help" role="status">${fill(HELPS[t.target].good[2], t)}</p>` : ''}
    </div>`;
  },
  act: {
    feeling(t, st, f) {
      if (t.answered) return;
      if (f !== t.target) {
        st.wrongId = f;
        st.wrongSay = tr`Look at ${t.friend.name}’s face again.`;
        return 'wrong';
      }
      t.answered = true;
      st.wrongId = null;
      st.sayNow = tr`Yes, ${t.friend.name} feels ${term(t.target)}.`;
      return 'step';
    },
    kind(t, st, k) {
      if (!t.answered || t.helped || !HELPS[t.target][k]) return;
      if (k === 'bad') {
        st.wrongId = k;
        st.wrongSay = tr`${fill(HELPS[t.target].bad[2], t)} What would be kind?`;
        return 'wrong';
      }
      t.helped = true;
      return 'right';
    }
  },
  drop(t, st, drag, drop) {
    if (drop !== 'kid') return;
    return t.answered ? this.act.kind(t, st, drag) : this.act.feeling(t, st, drag);
  },
  praise: t => tr`${fill(HELPS[t.target].good[2], t)} You were a good friend.`
};
