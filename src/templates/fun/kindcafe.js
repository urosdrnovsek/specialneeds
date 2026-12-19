// The Kindness Café (feelings & friends): friends come in and say what happened to them. The child
// works out what each friend needs and gives it from the counter (tap the thing, then the friend, or
// drag it), so a cold friend gets the blanket and a birthday friend gets the cake. Something that
// does not help is explained, and the friend's face changes only when they really get help. Little
// children see a clear picture with each sentence; older ones get hints instead of plain statements.
import { tr, localize } from '../../core/i18n.js';
import { html, raw } from '../../core/html.js';
import { pickTarget } from '../../engine/session.js';
import { rng } from '../../core/util.js';
import { bandStep } from '../../core/age.js';
import { tile } from '../../art/tokens.js';
import { KIDS, kidSvg } from '../../art/children.js';

const O = '#2e3a3f';
// What happened → how the friend looks, what helps, and what they say at three ages (plain → hinted).
export const NEEDS = {
  cold: {
    mood: 'sad',
    pic: '🥶',
    help: 'blanket',
    hint: 'is cold',
    says: [
      'I am cold.',
      'Brrr! I forgot my coat and I am freezing.',
      'My fingers feel like ice cubes and I cannot stop shivering.'
    ],
    thanks: 'Warm and cosy now. Thank you!'
  },
  icecream: {
    mood: 'sad',
    pic: '🍦',
    help: 'ice-cream',
    hint: 'dropped their ice cream',
    says: [
      'My ice cream fell down.',
      'Oh no, I dropped my ice cream on the floor!',
      'My cone is on the ground, and I only had one lick.'
    ],
    thanks: 'A new ice cream! Thank you!'
  },
  thirsty: {
    mood: 'sad',
    pic: '🥵',
    help: 'water',
    hint: 'is thirsty',
    says: [
      'I am thirsty.',
      'I ran all the way here. My mouth is so dry!',
      'After that race, my throat feels like sand.'
    ],
    thanks: 'Ahh, cool water. Thank you!'
  },
  hurt: {
    mood: 'sad',
    pic: '🤕',
    help: 'plaster',
    hint: 'hurt their knee',
    says: [
      'I hurt my knee.',
      'I fell over, and my knee is bleeding a little.',
      'I tripped on the step. Look at my knee.'
    ],
    thanks: 'A plaster. That feels better. Thank you!'
  },
  crying: {
    mood: 'sad',
    pic: '😢',
    help: 'tissue',
    hint: 'is crying',
    says: ['I am crying.', 'I feel sad, and my nose is runny.', 'My eyes are all wet, and I keep sniffing.'],
    thanks: 'Thank you for noticing.'
  },
  rain: {
    mood: 'sad',
    pic: '🌧️',
    help: 'umbrella',
    hint: 'is getting wet in the rain',
    says: [
      'It is raining on me.',
      'It started to rain, and I am getting wet!',
      'Drip, drip. It is pouring, and I still have to walk home.'
    ],
    thanks: 'Now I stay dry. Thank you!'
  },
  hungry: {
    mood: 'sad',
    pic: '🍽️',
    help: 'sandwich',
    hint: 'is hungry',
    says: [
      'I am hungry.',
      'I missed lunch, and my tummy is rumbling.',
      'I have not eaten since breakfast. Grrrumble!'
    ],
    thanks: 'Yum, a sandwich. Thank you!'
  },
  lonely: {
    mood: 'sad',
    pic: '🧍',
    help: 'ball',
    hint: 'has nobody to play with',
    says: [
      'Nobody plays with me.',
      'Everyone is busy, and I have nobody to play with.',
      'I stood by the wall the whole break.'
    ],
    thanks: 'Yes! Let us play ball together.'
  },
  birthday: {
    mood: 'surprised',
    pic: '🎉',
    help: 'cake',
    hint: 'has a birthday',
    says: [
      'It is my birthday!',
      'Guess what? I am seven today!',
      'Today I am one year older than yesterday.'
    ],
    thanks: 'A birthday cake! Thank you!'
  },
  thunder: {
    mood: 'scared',
    pic: '⛈️',
    help: 'teddy-bear',
    hint: 'is scared of the thunder',
    says: [
      'The thunder is scary.',
      'BOOM! The thunder is so loud. I am scared.',
      'Every time the sky rumbles, I want to hide.'
    ],
    thanks: 'A teddy to hold. I feel braver. Thank you!'
  }
};
localize(NEEDS, '*');
// The things on the counter: a picture-library id or an emoji, and their names.
const THINGS = {
  blanket: { pic: 'blanket', name: 'blanket' },
  'ice-cream': { pic: 'ice-cream', name: 'ice cream' },
  water: { pic: 'water', name: 'glass of water' },
  plaster: { pic: '🩹', name: 'plaster' },
  tissue: { pic: 'tissue', name: 'tissue' },
  umbrella: { pic: 'umbrella', name: 'umbrella' },
  sandwich: { pic: 'sandwich', name: 'sandwich' },
  ball: { pic: 'ball', name: 'ball' },
  cake: { pic: 'cake', name: 'cake' },
  'teddy-bear': { pic: 'teddy-bear', name: 'teddy' }
};
localize(THINGS, '*');
const kid = id => KIDS.find(k => k.id === id);
/** A friend's face, cut from their picture. */
const face = (id, mood) => kidSvg(kid(id), mood).replace('viewBox="0 0 140 200"', 'viewBox="32 18 76 76"');

export const icon = `<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M14 30H44V44Q44 54 34 54H24Q14 54 14 44Z" fill="#fff" stroke="${O}" stroke-width="3"/><path d="M44 34Q54 34 54 40Q54 46 44 46" fill="none" stroke="${O}" stroke-width="3"/><path d="M29 26C29 20 22 18 22 13C22 10 25 8 29 12C33 8 36 10 36 13C36 18 29 20 29 26Z" fill="#e2675b" stroke="${O}" stroke-width="2"/><path d="M10 56H48" stroke="${O}" stroke-width="3" stroke-linecap="round"/></svg>`;

export default {
  id: 'kindcafe',
  icon,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const r = rng(seed + round * 59);
    const step = bandStep(state.child);
    const n = state.child.calm ? 1 : step === 2 ? 3 : 2;
    const needs = [
      NEEDS[target] ? target : 'cold',
      ...r.shuffle(Object.keys(NEEDS).filter(k => k !== target && !activity.bag.includes(k)))
    ].slice(0, n);
    while (needs.length < n) needs.push(r.pick(Object.keys(NEEDS).filter(k => !needs.includes(k))));
    const people = r.shuffle(KIDS.map(k => k.id)).slice(0, n);
    const helps = needs.map(k => NEEDS[k].help);
    const extras = r
      .shuffle(Object.keys(THINGS).filter(k => !helps.includes(k)))
      .slice(0, state.child.calm ? 1 : 2);
    return {
      target,
      step,
      guests: needs.map((need, i) => ({ need, kid: people[i], helped: false })),
      counter: r.shuffle([...helps, ...extras]),
      held: null
    };
  },
  say(t) {
    if (t.held) return tr`Who needs the ${THINGS[t.held].name}?`;
    return t.guests.some(g => g.helped)
      ? tr('Who else needs help? Give them something that helps.')
      : tr('Friends are at the café. What does each friend need? Give it to them.');
  },
  model(t) {
    const g = t.guests.find(x => !x.helped);
    if (!g) return tr('Everyone has what they need.');
    const n = NEEDS[g.need];
    return tr`${kid(g.kid).name} ${n.hint}. Give ${kid(g.kid).name} the ${THINGS[n.help].name}.`;
  },
  cue(t) {
    const i = t.guests.findIndex(x => !x.helped);
    if (i < 0) return '';
    const help = NEEDS[t.guests[i].need].help;
    return t.held === help ? `[data-act="give"][data-arg="${i}"]` : `[data-act="pick"][data-arg="${help}"]`;
  },
  view(t, st) {
    return html`<div class="cafe">
      <p class="cafe-sign" aria-hidden="true">${tr`☕ Kindness Café`}</p>
      <div class="cafe-guests">
        ${t.guests.map((g, i) => {
          const n = NEEDS[g.need],
            k = kid(g.kid),
            words = g.helped ? n.thanks : n.says[t.step] || n.says[0];
          return html`<button
            class="cafe-guest ${g.helped ? 'helped' : ''} ${st.wrongId === i ? 'nope' : ''} ${t.held &&
            !g.helped
              ? 'ready'
              : ''}"
            data-act="give"
            data-arg="${i}"
            data-drop="g${i}"
            aria-label="${tr`${k.name} says: ${words}${
              g.helped ? '' : t.held ? tr` Give the ${THINGS[t.held].name}.` : ''
            }`}"
          >
            <span class="cafe-bubble">${raw(tile(g.helped ? '😊' : n.pic, 'sm'))}<span>${words}</span></span>
            <span class="cafe-face" aria-hidden="true">${raw(face(g.kid, g.helped ? 'happy' : n.mood))}</span>
            <b class="cafe-name">${k.name}</b>
            <span class="cafe-table" aria-hidden="true"
              >${g.helped ? raw(tile(THINGS[n.help].pic, 'cafe-gift')) : ''}</span
            >
          </button>`;
        })}
      </div>
      <div class="cafe-counter" role="group" aria-label="${tr`The café counter`}">
        ${t.counter.map(
          id =>
            html`<button
              class="cafe-item ${t.held === id ? 'held' : ''}"
              data-act="pick"
              data-arg="${id}"
              data-drag="${id}"
              aria-pressed="${t.held === id ? 'true' : 'false'}"
              aria-label="${THINGS[id].name}"
            >
              ${raw(tile(THINGS[id].pic, 'lg'))}<span>${THINGS[id].name}</span>
            </button>`
        )}
      </div>
    </div>`;
  },
  act: {
    pick(t, st, id) {
      if (!THINGS[id] || !t.counter.includes(id)) return;
      t.held = t.held === id ? null : id;
      return 'say';
    },
    give(t, st, i) {
      const g = t.guests[+i];
      if (!g || g.helped) return;
      if (!t.held) {
        st.sayNow = tr('First pick something from the counter.');
        return 'step';
      }
      const n = NEEDS[g.need],
        name = kid(g.kid).name;
      if (t.held !== n.help) {
        st.wrongId = +i;
        st.wrongSay = tr`${name} ${n.hint}. A ${THINGS[t.held].name} does not help with that.`;
        t.held = null;
        return 'wrong';
      }
      g.helped = true;
      t.counter = t.counter.filter(x => x !== t.held);
      t.held = null;
      st.sayNow = `${name}: “${n.thanks}”`;
      return t.guests.every(x => x.helped) ? 'right' : 'step';
    }
  },
  drop(t, st, drag, drop) {
    if (!/^g\d$/.test(drop) || !t.counter.includes(drag)) return;
    t.held = drag;
    return this.act.give(t, st, drop.slice(1));
  },
  praise: () => tr('Everyone at the café feels better. You noticed what each friend needed.')
};
