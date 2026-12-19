// Word detective files (ages 8–12): a case file holds a sentence with an unfamiliar word and clues
// around it (“The bridge was so narrow that we had to walk in single file”). Step 1: the child works
// out the meaning from the clues and files it (tap a meaning card, or drag it into the file). Step 2:
// they choose the new sentence that uses the word correctly. Working out word meanings from context
// and using new words: vocabulary and reading comprehension.
import { tr } from '../../core/i18n.js';
import { html, raw } from '../../core/html.js';
import { tile } from '../../art/tokens.js';
import { pickTarget } from '../../engine/session.js';
import { rng } from '../../core/util.js';

export const FILES = {
  narrow: {
    text: 'The bridge was so narrow that we had to walk across one at a time.',
    clue: 'one at a time',
    mean: ['not wide', 'very long', 'made of wood'],
    use: [
      'The narrow gap was only just big enough for the cat.',
      'The narrow elephant ate a whole field of grass.',
      'We narrow our breakfast every morning.'
    ],
    scene: ['bridge', '🚶', '🚶'],
    meanPic: ['🤏', '📏', '🪵'],
    usePic: ['🐱', 'elephant', 'cereal']
  },
  exhausted: {
    text: 'After the long hike up the mountain, Sam was exhausted and fell asleep in the car.',
    clue: 'fell asleep',
    mean: ['very tired', 'very hungry', 'very excited'],
    use: [
      'I was exhausted after running the race.',
      'The exhausted window was made of glass.',
      'She exhausted a sandwich for lunch.'
    ],
    scene: ['⛰️', '🥾', '🚗'],
    meanPic: ['😴', '😋', '🤩'],
    usePic: ['🏃', 'window', 'sandwich']
  },
  fragile: {
    text: 'Carry the box carefully: the glasses inside are fragile.',
    clue: 'carefully',
    mean: ['easy to break', 'very heavy', 'brand new'],
    use: [
      'Eggs are fragile, so don’t drop them.',
      'My fragile dog barked at the postman.',
      'He fragiled the ball over the fence.'
    ],
    scene: ['box', 'drinking-glass'],
    meanPic: ['💥', '🏋️', '✨'],
    usePic: ['egg', '🐕', '⚽']
  },
  ancient: {
    text: 'The museum showed ancient coins that were over two thousand years old.',
    clue: 'over two thousand years old',
    mean: ['very old', 'very shiny', 'very small'],
    use: [
      'We visited an ancient castle built long ago.',
      'I ate an ancient banana I bought today.',
      'Please ancient the door.'
    ],
    scene: ['🏛️', 'coin'],
    meanPic: ['🏺', '✨', '🐜'],
    usePic: ['castle', 'banana', 'door']
  },
  reluctant: {
    text: 'Mia was reluctant to jump into the cold pool, so she stood on the edge for ages.',
    clue: 'stood on the edge for ages',
    mean: ['not wanting to do something', 'very good at something', 'in a hurry'],
    use: [
      'He was reluctant to leave the party because he was having fun.',
      'The reluctant sun was yellow.',
      'She reluctant her homework quickly.'
    ],
    scene: ['🏊', '🥶'],
    meanPic: ['🙅', '🏆', '🏃'],
    usePic: ['🎉', '☀️', 'book']
  },
  soggy: {
    text: 'My sandwich fell in a puddle and turned soggy.',
    clue: 'fell in a puddle',
    mean: ['wet and soft', 'dry and crunchy', 'hot and spicy'],
    use: [
      'The cereal went soggy in the milk.',
      'The soggy desert had no water at all.',
      'We soggy the car on Saturdays.'
    ],
    scene: ['sandwich', '💧'],
    meanPic: ['🧽', '🥨', '🌶️'],
    usePic: ['cereal', '🏜️', '🚗']
  },
  furious: {
    text: 'When his brother broke his model, Ben was furious and stamped his feet.',
    clue: 'stamped his feet',
    mean: ['very angry', 'very calm', 'very sleepy'],
    use: [
      'The coach was furious when the team cheated.',
      'The furious kitten slept quietly all day.',
      'I furious my bike to school.'
    ],
    scene: ['🛩️', '👣'],
    meanPic: ['😠', '😌', '😴'],
    usePic: ['⚽', '🐱', '🚲']
  },
  vanish: {
    text: 'The magician waved his cloak and made the rabbit vanish. Nobody could see it any more.',
    clue: 'nobody could see it any more',
    mean: ['disappear', 'jump high', 'grow bigger'],
    use: ['The sun vanished behind the clouds.', 'I vanish my teeth every night.', 'The vanish was blue.'],
    scene: ['🎩', '🐇', '✨'],
    meanPic: ['💨', '🦘', '🎈'],
    usePic: ['cloud', '🪥', '🔵']
  }
};

export const icon = `<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M6 16H24L28 20H58V54H6Z" fill="#4a6b8a" stroke="#2ec4b6" stroke-width="3" stroke-linejoin="round"/><rect x="14" y="28" width="36" height="6" rx="2" fill="#ffb347"/><rect x="14" y="40" width="24" height="5" rx="2" fill="#cfe3f5"/></svg>`;

export default {
  id: 'wordcase',
  icon,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const f = FILES[target] || FILES.narrow;
    const r = rng(seed + round * 97);
    return {
      target,
      ...f,
      mean: r.shuffle(f.mean.map((text, i) => ({ text, ok: i === 0, i, pic: f.meanPic[i] }))),
      use: r.shuffle(f.use.map((text, i) => ({ text, ok: i === 0, i, pic: f.usePic[i] }))),
      step: 0,
      filed: null,
      filedPic: null
    };
  },
  say: t =>
    t.step === 0
      ? tr`New file: “${t.target}”. Read the sentence and use the clues. What does “${t.target}” mean?`
      : tr`“${t.target}” means ${t.filed}. Which sentence uses it correctly?`,
  model: t =>
    t.step === 0
      ? tr`The clue is “${t.clue}”. So “${t.target}” means ${t.mean.find(x => x.ok).text}.`
      : tr`This one makes sense: “${t.use.find(x => x.ok).text}”`,
  cue: t =>
    t.step === 0
      ? `[data-act="mean"][data-arg="${t.mean.find(x => x.ok).i}"]`
      : `[data-act="use"][data-arg="${t.use.find(x => x.ok).i}"]`,
  view(t, st) {
    const parts = t.text.split(new RegExp(`(${t.target}\\w*)`, 'i'));
    const sentence = parts.map((p, i) => (i % 2 ? html`<mark class="case-word">${p}</mark>` : p));
    return html`<div class="wordcase step-${t.step}">
      <div class="file-card">
        <span class="lab-chip">${tr`File: ${t.target}`}</span>
        <div class="file-scene" aria-hidden="true">${raw(t.scene.map(p => tile(p, 'lg')).join(''))}</div>
        <p class="file-text">${sentence}</p>
        <div class="file-slot ${t.filed ? 'full' : ''}" data-drop="meaning">
          <b>${tr`Meaning:`}</b> ${t.filed ? raw(tile(t.filedPic, 'sm')) : ''}${t.filed ||
          html`<i>${tr`drop the meaning here`}</i>`}
        </div>
        ${t.step >= 1 && t.filed ? html`<p class="file-clue">${tr`Clue: “${t.clue}”`}</p>` : ''}
      </div>
      ${t.step === 0
        ? html`<div class="file-options" role="group" aria-label="${tr`Meanings`}">
            ${t.mean.map(
              x =>
                html`<button
                  class="file-opt ${st.wrongId === 'm' + x.i ? 'nope' : ''}"
                  data-act="mean"
                  data-arg="${x.i}"
                  data-drag="m${x.i}"
                >
                  ${raw(tile(x.pic))}<span>${x.text}</span>
                </button>`
            )}
          </div>`
        : html`<div class="file-options use" role="group" aria-label="${tr`Sentences`}">
            <b>${tr`Which sentence uses “${t.target}” correctly?`}</b>
            ${t.use.map(
              x =>
                html`<button
                  class="file-opt ${st.wrongId === 'u' + x.i ? 'nope' : ''} ${st.done && x.ok
                    ? 'chosen'
                    : ''}"
                  data-act="use"
                  data-arg="${x.i}"
                  ${st.done ? 'disabled' : ''}
                >
                  ${raw(tile(x.pic))}<span>${x.text}</span>
                </button>`
            )}
          </div>`}
      ${st.done ? html`<p class="file-stamp" aria-hidden="true">${tr`SOLVED`}</p>` : ''}
    </div>`;
  },
  act: {
    mean(t, st, i) {
      if (t.step !== 0) return;
      const x = t.mean.find(m => m.i === +i);
      if (!x.ok) {
        st.wrongId = 'm' + x.i;
        st.wrongSay = tr`Check the clue: “${t.clue}”. Does “${x.text}” fit?`;
        return 'wrong';
      }
      t.filed = x.text;
      t.filedPic = x.pic;
      t.step = 1;
      st.sayNow = tr`Filed: ${t.target} means ${x.text}.`;
      return 'step';
    },
    use(t, st, i) {
      if (t.step !== 1 || st.done) return;
      const x = t.use.find(m => m.i === +i);
      if (!x.ok) {
        st.wrongId = 'u' + x.i;
        st.wrongSay = tr`Swap in “${t.filed}”: does the sentence still make sense?`;
        return 'wrong';
      }
      return 'right';
    }
  },
  drop(t, st, drag, drop) {
    if (drop === 'meaning' && drag[0] === 'm') return this.act.mean(t, st, drag.slice(1));
  },
  praise: t => tr`Case solved: you worked out “${t.target}” and used it.`
};
