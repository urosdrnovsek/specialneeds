// Brave steps (calm & worries): a friend is scared of something (dogs, the dark, a loud hand dryer…).
// The child builds a brave ladder: the smallest, easiest step goes on the bottom rung, the biggest at the
// top (tap a step card, then a rung, or drag it). Then the friend climbs. On each rung the child helps
// the friend stay and breathe until the worry meter comes down, then moves the friend up to the next
// rung. At the top the friend does the brave thing. Facing a fear in small planned steps (graded
// exposure) is the active part of CBT for anxiety, including adapted programmes for autistic children
// such as Facing Your Fears (Reaven et al.); programmes with more exposure work had larger effects.
// This game only models the idea: a real ladder is made with the child, at their pace, and never forced.
// Ages 3–5 build three rungs, 5–8 four, 8–12 five.
import { tr, localize } from '../../core/i18n.js';
import { html, raw } from '../../core/html.js';
import { kept, keptTick } from '../../engine/keep.js';
import { pickTarget } from '../../engine/session.js';
import { rng } from '../../core/util.js';
import { bandStep } from '../../core/age.js';
import { tile } from '../../art/tokens.js';
import { KIDS, kidSvg } from '../../art/children.js';

const O = '#2e3a3f';
// Each fear has steps from smallest to biggest: the differences are easy to see (far → near, short → long).
export const FEARS = {
  dog: {
    pic: '🐶',
    fear: 'big dogs',
    goal: 'stroke a calm dog',
    steps: [
      ['🖼️', 'Look at a dog picture'],
      ['🔭', 'Watch a dog far away'],
      ['🚶', 'Walk past a dog on a lead'],
      ['🧍', 'Stand near a calm dog'],
      ['✋', 'Stroke a calm dog']
    ]
  },
  dark: {
    pic: '🌙',
    fear: 'the dark',
    goal: 'sleep with the light off',
    steps: [
      ['💡', 'Big light on, door open'],
      ['🚪', 'Big light off, hall light on'],
      ['🌛', 'Only the night-light on'],
      ['🔦', 'Light off, torch in hand'],
      ['🌑', 'Light off, torch away']
    ]
  },
  dryer: {
    pic: '🔊',
    fear: 'the loud hand dryer',
    goal: 'use the hand dryer',
    steps: [
      ['🚪', 'Watch it from the door'],
      ['👀', 'Watch a grown-up use it'],
      ['🧍', 'Stand next to it while it blows'],
      ['🙉', 'Use it with ears covered'],
      ['💨', 'Use it with ears open']
    ]
  },
  water: {
    pic: '🏊',
    fear: 'water on my face',
    goal: 'put my face in the water',
    steps: [
      ['🦶', 'Dip my feet in'],
      ['🤲', 'Splash my hands'],
      ['💧', 'Pour a cup on my arm'],
      ['😮', 'Wet my chin and cheeks'],
      ['🤿', 'Put my face in the water']
    ]
  },
  food: {
    pic: '🥦',
    fear: 'trying new food',
    goal: 'take a bite of broccoli',
    steps: [
      ['👀', 'Have it on the table'],
      ['🍽️', 'Have it on my plate'],
      ['👃', 'Smell it'],
      ['👅', 'Lick it'],
      ['🦷', 'Take a tiny bite']
    ]
  },
  class: {
    pic: '🗣️',
    fear: 'talking in class',
    goal: 'read a sentence aloud in class',
    steps: [
      ['🙂', 'Say hi to one friend'],
      ['👋', 'Say hello to the teacher'],
      ['✋', 'Answer one easy question'],
      ['👥', 'Talk in a small group'],
      ['📖', 'Read a sentence to the class']
    ]
  }
};
localize(FEARS, '*');
/** Which steps a round uses: always the first and last, and evenly spread steps between them. */
export function stepsFor(fear, n) {
  const all = FEARS[fear].steps;
  if (n >= all.length) return all.map((s, i) => i);
  if (n === 3) return [0, 2, 4];
  return [0, 1, 3, 4];
}
const kid = id => KIDS.find(k => k.id === id);
const face = (id, mood) => kidSvg(kid(id), mood).replace('viewBox="0 0 140 200"', 'viewBox="32 18 76 76"');

export const icon = `<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M18 60V6M46 60V6" stroke="${O}" stroke-width="4" stroke-linecap="round"/><path d="M18 50H46M18 36H46M18 22H46" stroke="#f4a259" stroke-width="5" stroke-linecap="round"/><path d="M32 4L35 10L42 10L36 14L38 21L32 17L26 21L28 14L22 10L29 10Z" fill="#ffd166" stroke="${O}" stroke-width="2"/></svg>`;

export default {
  id: 'brave',
  icon,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const r = rng(seed + round * 53);
    const step = bandStep(state.child);
    const n = state.child.calm ? 3 : [3, 4, 5][step];
    const fear = FEARS[target] ? target : 'dog';
    const order = stepsFor(fear, n);
    return {
      target,
      fear,
      friend: r.pick(KIDS).id,
      order,
      rungs: order.map(() => null),
      cards: r.shuffle([...order]),
      held: null,
      climbing: false,
      on: -1,
      worry: 0,
      calm: false
    };
  },
  say(t) {
    const f = FEARS[t.fear];
    const who = kid(t.friend).name;
    if (!t.climbing) {
      if (t.held !== null) return tr('Which rung does this step go on? Small steps at the bottom.');
      return tr`${who} is scared of ${f.fear} and wants to ${f.goal}. Build a brave ladder: the smallest step at the bottom, the biggest at the top.`;
    }
    if (t.on < 0) return tr`Ladder ready! Help ${who} climb onto the first rung.`;
    if (!t.calm)
      return tr`${who} is on a brave step. Help ${who} stay and breathe until the worry gets smaller.`;
    return t.on === t.order.length - 1 ? '' : tr`The worry went down. Help ${who} up to the next rung.`;
  },
  model(t) {
    if (!t.climbing) {
      const i = t.rungs.findIndex((c, j) => c !== t.order[j]);
      if (i < 0) return '';
      return tr`Rung ${i + 1} from the bottom: “${FEARS[t.fear].steps[t.order[i]][1]}”.`;
    }
    if (t.on >= 0 && !t.calm) return tr('Tap “Stay and breathe”.');
    return tr`Move ${kid(t.friend).name} up one rung.`;
  },
  cue(t) {
    if (!t.climbing) {
      const i = t.rungs.findIndex((c, j) => c !== t.order[j]);
      if (i < 0) return '';
      if (t.rungs[i] !== null && t.held === null) return `[data-act="rung"][data-arg="${i}"]`;
      return t.held === t.order[i]
        ? `[data-act="rung"][data-arg="${i}"]`
        : `[data-act="step"][data-arg="${t.order[i]}"]`;
    }
    if (t.on >= 0 && !t.calm) return '[data-act="breathe"]';
    return `[data-act="climb"]`;
  },
  view(t, st) {
    const f = FEARS[t.fear];
    const who = kid(t.friend).name;
    const top = t.on === t.order.length - 1 && t.calm;
    const mood = top ? 'happy' : t.on >= 0 && !t.calm ? 'scared' : 'happy';
    const level = t.on < 0 ? 0 : t.calm ? 1 : Math.min(5, 2 + t.on);
    return html`<div class="brave">
      <div class="brave-left">
        <div class="brave-goal" role="img" aria-label="${tr`${who} wants to ${f.goal}`}">
          ${raw(tile(f.pic, 'sm'))}<span>${tr`Goal: ${f.goal}`}</span>
        </div>
        <div
          class="brave-meter"
          role="img"
          aria-label="${tr`Worry meter: ${[tr('none'), tr('tiny'), tr('small'), tr('medium'), tr('big'), tr('very big')][level]}`}"
        >
          <span class="brave-fill" style="--lv:${level}"></span><b>${tr`Worry`}</b>
        </div>
        ${t.climbing
          ? html`<button
              class="big-btn go brave-breathe"
              data-act="breathe"
              ${t.on < 0 || t.calm ? 'disabled' : ''}
            >
              ${tr`${raw(tile('🌬️', 'sm'))}Stay and breathe`}
            </button>`
          : ''}
      </div>
      <div class="brave-ladder" role="group" aria-label="${tr`The brave ladder, bottom rung first`}">
        ${t.rungs
          .map((c, i) => ({ c, i }))
          .reverse()
          .map(
            ({ c, i }) =>
              html`<div class="brave-rungrow">
                <button
                  class="brave-rung ${c !== null ? 'has' : ''} ${st.wrongId === i ? 'nope' : ''} ${t.on === i
                    ? 'here'
                    : ''} ${t.on > i ? 'done' : ''}"
                  data-act="rung"
                  data-arg="${i}"
                  data-drop="r${i}"
                  aria-label="${tr`Rung ${i + 1}${c !== null ? ': ' + f.steps[c][1] : tr(': empty')}${
                    t.on === i ? tr`. ${who} is here.` : ''
                  }`}"
                  ${t.climbing ? 'disabled' : ''}
                >
                  ${c !== null
                    ? raw(`${tile(f.steps[c][0], 'sm')}<span>${f.steps[c][1]}</span>`)
                    : html`<small>${tr`rung ${i + 1}`}</small>`}
                </button>
                ${t.on === i
                  ? raw(
                      `<span class="brave-kid ${t.calm ? 'calm' : ''}" data-drag="kid" aria-hidden="true">${face(t.friend, mood)}</span>`
                    )
                  : ''}
              </div>`
          )}
        <div class="brave-ground">
          ${t.on < 0
            ? raw(
                `<span class="brave-kid" data-drag="kid" aria-hidden="true">${face(t.friend, t.climbing ? 'happy' : 'sad')}</span>`
              )
            : ''}
          ${t.climbing && !top
            ? html`<button class="brave-climb" data-act="climb" ${t.on >= 0 && !t.calm ? 'disabled' : ''}>
                ${raw(tile('ladder', 'sm'))}<span
                  >${t.on < 0 ? tr`Help ${who} onto rung 1` : tr`Move ${who} up`}</span
                >
              </button>`
            : ''}
        </div>
      </div>
      ${t.climbing
        ? ''
        : html`<div class="brave-cards" role="group" aria-label="${tr`Brave steps`}">
            ${t.cards.map(
              c =>
                html`<button
                  ${kept(t.rungs.includes(c), 'card')}
                  class="brave-card ${t.held === c ? 'held' : ''}"
                  data-act="step"
                  data-arg="${c}"
                  data-drag="c${c}"
                  aria-pressed="${t.held === c ? 'true' : 'false'}"
                >
                  ${raw(tile(f.steps[c][0], 'sm'))}<span>${f.steps[c][1]}</span> ${keptTick(
                    t.rungs.includes(c)
                  )}
                </button>`
            )}
          </div>`}
    </div>`;
  },
  act: {
    step(t, st, c) {
      c = +c;
      if (t.climbing || !t.order.includes(c) || t.rungs.includes(c)) return;
      t.held = t.held === c ? null : c;
      return 'say';
    },
    rung(t, st, i) {
      i = +i;
      if (t.climbing || t.rungs[i] === undefined) return;
      if (t.held === null) {
        if (t.rungs[i] !== null) {
          t.rungs[i] = null;
          return 'step';
        }
        st.sayNow = tr('First pick a step card.');
        return 'step';
      }
      const f = FEARS[t.fear];
      // A step is checked against the ones already placed: smaller steps must sit lower.
      const below = t.rungs.slice(0, i).filter(c => c !== null);
      const above = t.rungs.slice(i + 1).filter(c => c !== null);
      const bigger = below.find(c => c > t.held);
      const smaller = above.find(c => c < t.held);
      if (bigger !== undefined || smaller !== undefined || t.held !== t.order[i]) {
        st.wrongId = i;
        const pos = t.order.indexOf(t.held);
        st.wrongSay =
          pos > i
            ? tr`“${f.steps[t.held][1]}” is a bigger step. It goes higher up the ladder.`
            : tr`“${f.steps[t.held][1]}” is a smaller step. It goes lower down.`;
        t.held = null;
        return 'wrong';
      }
      t.rungs[i] = t.held;
      t.held = null;
      if (t.rungs.every((c, j) => c === t.order[j])) {
        t.climbing = true;
        st.sayNow = tr('The brave ladder is ready!');
      }
      return 'step';
    },
    climb(t, st) {
      if (!t.climbing || (t.on >= 0 && !t.calm) || t.on >= t.order.length - 1) return;
      t.on++;
      t.calm = false;
      st.sayNow = tr`${kid(t.friend).name}: “${FEARS[t.fear].steps[t.order[t.on]][1]}. I feel worried.”`;
      return 'step';
    },
    breathe(t, st) {
      if (!t.climbing || t.on < 0 || t.calm) return;
      t.calm = true;
      const last = t.on === t.order.length - 1;
      if (last) {
        st.sayNow = tr`${kid(t.friend).name} did it: ${FEARS[t.fear].goal}! The worry went down by staying.`;
        return 'right';
      }
      st.sayNow = tr('Breathe in… and out. The worry is getting smaller.');
      return 'step';
    }
  },
  drop(t, st, drag, drop) {
    if (drag === 'kid') return this.act.climb(t, st);
    if (!/^c\d$/.test(drag) || !/^r\d$/.test(drop)) return;
    t.held = +drag.slice(1);
    return this.act.rung(t, st, drop.slice(1));
  },
  linger: () => 800,
  praise: t => tr`Step by step, ${kid(t.friend).name} climbed the brave ladder.`
};
