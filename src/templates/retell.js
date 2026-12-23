// Story retell: listen to a short story told in five picture cards, then build the story map by putting
// each card in its place (Who, Where, Problem, What they did, Ending), then tell the story to the
// grown-up using the map. Teaching story structure with picture cards and retelling (narrative
// intervention) is promising for children with language difficulties; the evidence is still
// emerging. The app cannot hear the retelling: the grown-up listens and taps when it is done.
import { tr, localize, lowerFirst } from '../core/i18n.js';
import { html, raw } from '../core/html.js';
import { picture } from '../data/vocab.js';
import { pickTarget } from '../engine/session.js';
import { rng } from '../core/util.js';
import { KIDS, kidSvg } from '../art/children.js';
import { ICONS } from '../art/scenes.js';

export const PARTS = [
  ['who', '🧑', 'Who', 'Who is the story about?'],
  ['where', '📍', 'Where', 'Where does it happen?'],
  ['problem', '❗', 'Problem', 'What goes wrong?'],
  ['action', '🔧', 'What they did', 'What do they do about it?'],
  ['end', '🏁', 'Ending', 'How does it end?']
];
localize(PARTS, '*');

// Each story: kid, then [picture, words] for where, problem, action and end. The "who" card shows the kid.
export const TALES = {
  kite: {
    title: 'The kite',
    kid: 'leo',
    who: 'Leo has a new kite.',
    where: ['tree', 'Leo is in the park.'],
    problem: ['kite', 'The wind blows the kite into a tree. It is stuck!'],
    action: ['ladder', 'Leo asks the park keeper for help. The park keeper gets a ladder.'],
    end: ['kite', 'The kite comes down. Leo flies it again, far away from the trees.']
  },
  sock: {
    title: 'The sock thief',
    kid: 'mia',
    who: 'Mia has a little puppy.',
    where: ['bed', 'Mia is at home, getting dressed.'],
    problem: ['sock', 'The puppy grabs Mia’s sock and runs away!'],
    action: ['bench', 'Mia looks everywhere. The sock is under the bench.'],
    end: ['ball', 'Mia gives the puppy a ball to play with instead of the sock.']
  },
  hat: {
    title: 'The windy day',
    kid: 'sam',
    who: 'Sam is wearing a new hat.',
    where: ['boat', 'Sam is by the lake, looking at the boats.'],
    problem: ['hat', 'The wind blows Sam’s hat into the water!'],
    action: ['net', 'Sam’s mum catches the hat with a fishing net.'],
    end: ['bread', 'The hat dries in the sun, and they feed bread to the ducks.']
  },
  cake: {
    title: 'The cake',
    kid: 'ava',
    who: 'Ava wants to bake a cake for Dad.',
    where: ['oven', 'Ava is in the kitchen with Grandma.'],
    problem: ['cake', 'The cake is in the oven too long. It burns!'],
    action: ['bowl', 'Ava and Grandma mix a new cake and set a timer.'],
    end: ['candle', 'The new cake is perfect. Dad blows out the candle and smiles.']
  },
  bus: {
    title: 'The bus trip',
    kid: 'ben',
    who: 'Ben is going to the zoo.',
    where: ['bus', 'Ben is on the school bus.'],
    problem: ['backpack', 'Ben left the lunch bag at home. Oh no!'],
    action: ['sandwich', 'Ben tells the teacher. A friend shares a sandwich.'],
    end: ['apple', 'At the zoo, Ben shares an apple with the friend. Lunch together!']
  }
};
localize(TALES, '*');

export default {
  id: 'retell',
  icon: ICONS.retell,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const r = rng(seed + round * 101);
    const tale = TALES[target] || TALES.kite;
    let order = PARTS.map((_, i) => i);
    for (let k = 0; k < 6 && order.every((v, i) => v === i); k++) order = r.shuffle(order);
    return {
      target,
      tale,
      kid: KIDS.find(k => k.id === tale.kid) || KIDS[0],
      phase: 'listen',
      heard: 0,
      placed: 0,
      order
    };
  },
  say(t) {
    if (t.phase === 'listen')
      return t.heard ? words(t, PARTS[t.heard][0]) : tr`Listen: “${t.tale.title}”. ${words(t, 'who')}`;
    if (t.phase === 'build') return tr`Build the story map. ${PARTS[t.placed][3]} Find that card.`;
    return tr('Now tell the whole story to your grown-up. Use the cards to help you.');
  },
  model(t) {
    if (t.phase === 'listen') return tr('Listen, then tap “Next”.');
    if (t.phase === 'build') return `${PARTS[t.placed][2]}: ${words(t, PARTS[t.placed][0])}`;
    return tr`Start with: “${words(t, 'who')}”`;
  },
  cue(t) {
    if (t.phase === 'listen') return '[data-act="next"]';
    if (t.phase === 'build') return `[data-act="place"][data-arg="${t.placed}"]`;
    return '[data-act="told"]';
  },
  view(t, st) {
    if (t.phase === 'listen') {
      const [key, , name] = PARTS[t.heard];
      return html`<div class="retell">
        <p class="retell-title">${tr`${html`<b>${t.tale.title}</b>`} · listen`}</p>
        <div class="retell-big">${card(t, t.heard, true)}</div>
        <div class="model-dots" aria-hidden="true">
          ${PARTS.map((_, i) => html`<span class="${i <= t.heard ? 'on' : ''}"></span>`)}
        </div>
        <button class="big-btn go" data-act="next" aria-label="${tr`Next (${name})`}" data-part="${key}">
          ${t.heard < PARTS.length - 1 ? tr('▶ Next') : tr('✔ Build the story')}
        </button>
      </div>`;
    }
    return html`<div class="retell">
      <ol class="retell-map ${t.phase}" data-drop="map" aria-label="${tr`Story map`}">
        ${PARTS.map(
          ([, sign, name], i) =>
            html`<li
              class="${i < t.placed ? 'filled' : ''} ${t.phase === 'build' && i === t.placed ? 'next' : ''}"
            >
              <span class="retell-slot"><span aria-hidden="true">${sign}</span> ${name}</span>
              ${i < t.placed || t.phase === 'tell'
                ? card(t, i)
                : html`<span class="slot-empty" aria-hidden="true">?</span>`}
            </li>`
        )}
      </ol>
      ${t.phase === 'build'
        ? html`<div class="retell-cards">
            ${t.order
              .filter(i => i >= t.placed)
              .map(
                i =>
                  html`<button
                    class="retell-card ${st.wrongId === String(i) ? 'nope' : ''}"
                    data-act="place"
                    data-arg="${i}"
                    data-drag="${i}"
                  >
                    ${card(t, i)}
                  </button>`
              )}
          </div>`
        : html`<button class="big-btn go" data-act="told">${tr`✔ I told the story`}</button>`}
    </div>`;
  },
  act: {
    next(t) {
      if (t.phase !== 'listen') return;
      if (t.heard < PARTS.length - 1) t.heard++;
      else t.phase = 'build';
      return 'say';
    },
    place(t, st, arg) {
      if (t.phase !== 'build') return;
      const i = Number(arg);
      if (!(i >= t.placed && i < PARTS.length)) return;
      if (i !== t.placed) {
        st.wrongId = arg;
        st.wrongSay = tr`That card is the ${lowerFirst(PARTS[i][2])}. ${PARTS[t.placed][3]}`;
        return 'wrong';
      }
      t.placed++;
      if (t.placed === PARTS.length) {
        t.phase = 'tell';
        st.sayNow = tr('The story map is ready! Now tell the whole story to your grown-up.');
      } else st.sayNow = `${PARTS[i][2]}: ${words(t, PARTS[i][0])}`;
      return 'step';
    },
    told(t) {
      return t.phase === 'tell' ? 'right' : undefined;
    }
  },
  drop(t, st, drag, drop) {
    return drop === 'map' ? this.act.place(t, st, drag) : undefined;
  },
  praise: t =>
    tr`What a storyteller! “${t.tale.title}”: who, where, the problem, what they did and the ending.`
};

function words(t, key) {
  return key === 'who' ? t.tale.who : t.tale[key][1];
}

function card(t, i, big = false) {
  const key = PARTS[i][0];
  const pic =
    key === 'who'
      ? html`<span class="retell-kid">${raw(kidSvg(t.kid, 'happy'))}</span>`
      : picture(t.tale[key][0]);
  return html`<span class="retell-face ${big ? 'big' : ''}"
    >${pic}<span class="retell-words">${words(t, key)}</span></span
  >`;
}
