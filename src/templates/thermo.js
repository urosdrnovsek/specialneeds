// Feelings thermometer: something hard happens to a friend (a loud fire alarm, a lost teddy, a friend
// says no). How big would the feeling be? Put the marker on the thermometer (1 = calm, 5 = very big).
// Any answer is fine: feelings are not right or wrong. Then choose something that helps; a helpful
// choice brings the thermometer down, an unhelpful one is explained. Talking about how big a feeling
// is and planning what to do is part of CBT programmes for anxiety, which have good support for
// autistic children; feelings scales on their own have little direct evidence.
import { html, raw } from '../core/html.js';
import { picture } from '../data/vocab.js';
import { pickTarget } from '../engine/session.js';
import { rng } from '../core/util.js';
import { KIDS, kidSvg } from '../art/children.js';
import { ICONS } from '../art/scenes.js';

export const LEVELS = [
  [1, 'Calm', '#7cc4a4'],
  [2, 'A little upset', '#b9d66a'],
  [3, 'Upset', '#f2c53d'],
  [4, 'Very upset', '#f2994a'],
  [5, 'Too big to think', '#e2675b']
];
const HELPS = {
  breathe: ['🌬️', 'Breathe slowly'],
  ask: ['✋', 'Ask for help'],
  corner: ['🛋️', 'Go to the calm corner'],
  squeeze: ['🤲', 'Squeeze my hands'],
  tell: ['🗣️', 'Tell a grown-up'],
  count: ['🔢', 'Count to 10']
};
const HURTS = {
  hit: ['👊', 'Hit someone', 'Hitting hurts someone, and then two people are upset.'],
  shout: ['😠', 'Shout at someone', 'Shouting makes everyone upset, and the problem is still there.'],
  run: ['🏃', 'Run away', 'Running away is not safe, and nobody knows where you are.'],
  throw: ['💥', 'Throw things', 'Throwing things can hurt someone or break something.']
};

export const WORRIES = {
  alarm: {
    kid: 'lily',
    mood: 'scared',
    pic: 'bell',
    text: 'The fire alarm rings. It is very, very loud.',
    own: ['🙉', 'Cover my ears']
  },
  lost: {
    kid: 'mia',
    mood: 'sad',
    pic: 'teddy-bear',
    text: 'Mia cannot find a favourite teddy anywhere.',
    own: ['🔎', 'Look together with a grown-up']
  },
  no: {
    kid: 'leo',
    mood: 'sad',
    pic: 'ball',
    text: 'Leo asks to play ball, and a friend says “No”.',
    own: ['🤸', 'Find something else to play']
  },
  spill: {
    kid: 'sam',
    mood: 'angry',
    pic: 'juice',
    text: 'Sam spills juice all over a drawing.',
    own: ['📄', 'Get a new paper and start again']
  },
  new: {
    kid: 'noah',
    mood: 'scared',
    pic: 'book',
    text: 'There is a new teacher today, and everything is different.',
    own: ['🗓️', 'Look at my picture schedule']
  },
  wait: {
    kid: 'ava',
    mood: 'angry',
    pic: 'slide',
    text: 'Ava has to wait a long time for a turn on the slide.',
    own: ['🔢', 'Count while I wait']
  }
};

const name = l => LEVELS[l - 1][1].toLowerCase();

export default {
  id: 'thermo',
  icon: ICONS.thermo,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const r = rng(seed + round * 103);
    const w = WORRIES[target] || WORRIES.alarm;
    const helps = r.shuffle(Object.keys(HELPS).filter(k => HELPS[k][1] !== w.own[1])).slice(0, 2);
    const hurt = r.pick(Object.keys(HURTS));
    const cards = r.shuffle(['own', ...helps, hurt]);
    return { target, w, kid: KIDS.find(k => k.id === w.kid) || KIDS[0], level: 0, calmed: 0, cards };
  },
  say(t) {
    if (!t.level) return `${t.w.text} How big would the feeling be? Put the marker on the thermometer.`;
    return `${t.level === 1 ? 'Calm, even so' : `${LEVELS[t.level - 1][1]}`}. What could ${t.kid.name} do that helps?`;
  },
  model: t =>
    t.level
      ? `Something that helps: ${t.w.own[1].toLowerCase()}.`
      : 'Any number is fine. Choose how big it would feel for you.',
  cue: t => (t.level ? '[data-act="cope"][data-arg="own"]' : '[data-act="rate"]'),
  view(t, st) {
    const shown = t.calmed || t.level;
    return html`<div class="thermo">
      <div class="thermo-scene" data-drop="kid">
        <span class="thermo-kid">${raw(kidSvg(t.kid, t.calmed ? 'happy' : t.w.mood))}</span>
        <span class="thermo-pic">${picture(t.w.pic)}</span>
        <p class="thermo-text">${t.w.text}</p>
      </div>
      <div class="thermo-meter" data-drop="meter" role="group" aria-label="Feelings thermometer">
        ${[...LEVELS]
          .reverse()
          .map(
            ([n, words, colour]) =>
              html`<button
                class="thermo-step ${shown && n <= shown ? 'lit' : ''} ${shown === n ? 'here' : ''}"
                style="--c:${colour}"
                data-act="rate"
                data-arg="${n}"
                data-drop="level-${n}"
                aria-pressed="${shown === n ? 'true' : 'false'}"
                ${t.level ? 'disabled' : ''}
              >
                <b>${n}</b><span>${words}</span>
              </button>`
          )}
        ${t.level ? '' : html`<span class="thermo-marker" data-drag="marker" aria-hidden="true">👉</span>`}
      </div>
      ${t.level
        ? html`<div class="thermo-cards" role="group" aria-label="What could help?">
            ${t.cards.map(c => {
              const [sign, words] = c === 'own' ? t.w.own : HELPS[c] || HURTS[c];
              return html`<button
                class="thermo-card ${st.wrongId === c ? 'nope' : ''} ${t.calmed && c === t.chosen
                  ? 'chosen'
                  : ''}"
                data-act="cope"
                data-arg="${c}"
                data-drag="${c}"
              >
                <span aria-hidden="true">${sign}</span><b>${words}</b>
              </button>`;
            })}
          </div>`
        : ''}
    </div>`;
  },
  act: {
    rate(t, st, arg) {
      if (t.level) return;
      const n = Math.max(1, Math.min(5, Number(arg) || 3));
      t.level = n;
      st.sayNow =
        n >= 4
          ? `${n}: ${name(n)}. That is a big feeling. Lots of people would feel like that.`
          : n === 1
            ? '1: calm. Some people stay calm. Others would feel bigger.'
            : `${n}: ${name(n)}. That makes sense.`;
      return 'step';
    },
    cope(t, st, c) {
      if (!t.level || t.calmed) return;
      if (HURTS[c]) {
        st.wrongId = c;
        st.wrongSay = `${HURTS[c][2]} What else could help?`;
        return 'wrong';
      }
      if (c !== 'own' && !HELPS[c]) return;
      t.chosen = c;
      t.calmed = Math.max(1, t.level - 2);
      return 'right';
    }
  },
  drop(t, st, drag, drop) {
    if (drag === 'marker' && drop.startsWith('level-')) return this.act.rate(t, st, drop.slice(6));
    return this.act.cope(t, st, drag);
  },
  praise(t) {
    const [, words] = t.chosen === 'own' ? t.w.own : HELPS[t.chosen];
    return `${words}. That helps! ${t.kid.name} feels ${t.calmed === 1 ? 'calm again' : `calmer now: down to ${t.calmed}, ${name(t.calmed)}`}.`;
  }
};
