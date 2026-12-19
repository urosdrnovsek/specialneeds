// Tell Me About My Day (talk): a personal story about something that really happened.
//  1. The child chooses a real event (the grown-up can add a photo of the real place to each event in
//     Goals; the photo is then shown instead of the drawing).
//  2. They build the story with picture cards in a story strip: who was there, what happened and
//     (ages 5–12) how it ended. Chosen cards stay in place with a tick, and also appear in the strip.
//  3. They tell the whole story, pointing to each picture in order (and saying, signing or using their
//     device for each part; a grown-up may point with them).
//  4. A friend who was not there asks one follow-up question. The child answers with a card, or in
//     their own way (speech, sign, pointing or a communication aid) and a grown-up taps “Answered”.
// Every story is the child's own, so no answer is wrong. The app keeps which event was told.
import { tr, localize, english } from '../core/i18n.js';
import { html, raw } from '../core/html.js';
import { pickTarget } from '../engine/session.js';
import { rng } from '../core/util.js';
import { bandStep } from '../core/age.js';
import { tile } from '../art/tokens.js';
import { picture, hasPhoto } from '../data/vocab.js';
import { KIDS, kidSvg } from '../art/children.js';
import { kept, keptTick } from '../engine/keep.js';

// ---------- the events, and what can happen at each ----------
// Each event's id is a word with a picture, so a grown-up can add a photo of the real place in Goals.
export const EVENTS = {
  slide: {
    name: 'At the playground',
    at: 'at the playground',
    what: [
      ['slide', 'went down the slide'],
      ['ball', 'played ball'],
      ['swing', 'went on the swing'],
      ['sand', 'played in the sand']
    ],
    best: 'What was the best bit?'
  },
  sandwich: {
    name: 'Lunch',
    at: 'at lunch',
    what: [
      ['sandwich', 'ate a sandwich'],
      ['apple', 'had an apple'],
      ['ice-cream', 'had ice cream'],
      ['🥤', 'spilled my drink']
    ],
    best: 'What did you eat?'
  },
  bus: {
    name: 'A bus ride',
    at: 'on the bus',
    what: [
      ['bus', 'waited for the bus'],
      ['🎫', 'showed my ticket'],
      ['🪟', 'looked out of the window'],
      ['🔔', 'pressed the bell']
    ],
    best: 'Where did you go?'
  },
  cake: {
    name: 'A birthday party',
    at: 'at a birthday party',
    what: [
      ['cake', 'ate birthday cake'],
      ['balloon', 'got a balloon'],
      ['present', 'gave a present'],
      ['🎶', 'sang Happy Birthday']
    ],
    best: 'Whose birthday was it?'
  },
  paint: {
    name: 'Art time',
    at: 'at art time',
    what: [
      ['paint', 'painted a picture'],
      ['✂️', 'cut out shapes'],
      ['🖍️', 'drew with crayons'],
      ['🧽', 'cleaned up']
    ],
    best: 'What did you make?'
  },
  book: {
    name: 'Story time',
    at: 'at story time',
    what: [
      ['book', 'listened to a story'],
      ['🐻', 'liked the bear in it'],
      ['🔤', 'read some words'],
      ['🙋', 'answered a question']
    ],
    best: 'What was the story about?'
  },
  bicycle: {
    name: 'A bike ride',
    at: 'on a bike ride',
    what: [
      ['bicycle', 'rode my bike'],
      ['scooter', 'rode a scooter'],
      ['🌳', 'went to the park'],
      ['duck', 'saw some ducks']
    ],
    best: 'Where did you ride?'
  },
  bucket: {
    name: 'At the beach',
    at: 'at the beach',
    what: [
      ['bucket', 'built a sandcastle'],
      ['shell', 'found a shell'],
      ['🌊', 'splashed in the sea'],
      ['ice-cream', 'had ice cream']
    ],
    best: 'What did you find?'
  }
};
localize(EVENTS, '*');
const PEOPLE = [
  ['👩', 'Mum'],
  ['👨', 'Dad'],
  ['👵', 'Grandma'],
  ['👴', 'Grandad'],
  ['🧑‍🏫', 'my teacher'],
  ['🧒', 'my friend'],
  ['👧', 'my sister'],
  ['👦', 'my brother']
];
localize(PEOPLE, '*');
const ENDS = [
  ['😊', 'it was fun'],
  ['🥱', 'I was tired'],
  ['😢', 'I felt sad'],
  ['🩹', 'I got a plaster'],
  ['🏠', 'we went home'],
  ['🤗', 'we had a hug']
];
localize(ENDS, '*');
const PARTS = ['who', 'what', 'end'];
const PART_NAME = { who: 'Who was there?', what: 'What happened?', end: 'How did it end?' };
localize(PART_NAME, '*');

const cap = s => s[0].toUpperCase() + s.slice(1);
const card = (spec, words, cls = '') =>
  html`${raw(tile(spec, 'lg'))}<span class="md-words ${cls}">${cap(words)}</span>`;
const eventPic = id => (hasPhoto(id) ? picture(id, { photo: true, cls: 'md-photo' }) : raw(tile(id, 'lg')));

/** The sentence for one part of the story. */
function line(t, part) {
  const e = EVENTS[t.event];
  if (part === 'who') return tr`I was ${e.at} with ${t.who[1]}.`;
  // Other languages translate each happening as a whole sentence (“Spustim se po toboganu”).
  if (part === 'what') return english() ? `I ${t.what[1]}.` : `${cap(t.what[1])}.`;
  return tr`In the end, ${t.end[1]}.`;
}
/** The listener's question: open for older children, yes / no for the youngest. */
function question(t) {
  const e = EVENTS[t.event];
  if (t.step === 0)
    return {
      text: tr('Was it fun?'),
      answers: [
        ['👍', 'yes'],
        ['👎', 'no'],
        ['🤷', tr('a bit')]
      ]
    };
  if (t.step === 1)
    return {
      text: e.best,
      answers: e.what.map(([spec, words]) => [spec, words])
    };
  return {
    text: tr('Would you do it again?'),
    answers: [
      ['👍', tr('yes, again')],
      ['👎', tr('no thanks')],
      ['🤔', tr('maybe, with a change')]
    ]
  };
}

export const icon = `<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="4" y="14" width="17" height="22" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="2.5"/><rect x="23.5" y="14" width="17" height="22" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="2.5"/><rect x="43" y="14" width="17" height="22" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="12.5" cy="22" r="4" fill="#f2c9a0" stroke="#2e3a3f" stroke-width="1.5"/><path d="M27 32L32 20L37 32Z" fill="#4f9e3a"/><path d="M47 25Q51.5 31 56 25" fill="none" stroke="#2e3a3f" stroke-width="2"/><path d="M12 44H52Q56 44 56 48V54Q56 58 52 58H26L18 62V58H12Q8 58 8 54V48Q8 44 12 44Z" fill="#e9e2fb" stroke="#2e3a3f" stroke-width="2.5"/></svg>`;

export default {
  id: 'myday',
  icon,
  make({ goal, state, entry, round, seed, activity, friend }) {
    const r = rng(seed + round * 67),
      step = bandStep(state.child),
      // Four real events to choose from (the grown-up's list, with the next one in the list first).
      first = pickTarget(state, entry, goal, round, seed, activity.bag),
      pool = (entry?.targets?.length ? entry.targets : goal.targets).filter(x => EVENTS[x]);
    activity.bag.push(first);
    const events = [first, ...r.shuffle(pool.filter(x => x !== first))]
      .filter(x => EVENTS[x])
      .slice(0, state.child.calm ? 2 : 4);
    // The listener was not there: one of the friends (not the one playing along).
    const listener = r.pick(KIDS.filter(k => k.id !== friend?.id));
    return {
      target: null,
      step,
      events,
      parts: step === 0 || state.child.calm ? ['who', 'what'] : PARTS,
      phase: 'event',
      event: null,
      who: null,
      what: null,
      end: null,
      told: 0,
      listener: listener.id,
      answer: null,
      people: r.shuffle(PEOPLE).slice(0, 4),
      ends: r.shuffle(ENDS).slice(0, 4)
    };
  },
  say(t) {
    if (t.phase === 'event') return tr('Tell me about your day! What happened? Choose something real.');
    if (PARTS.includes(t.phase)) return tr`${PART_NAME[t.phase]} Choose a picture.`;
    if (t.phase === 'tell')
      return t.told
        ? tr('Tell the next part: point to the next picture.')
        : tr('Now tell the whole story. Point to each picture as you tell it.');
    const k = KIDS.find(x => x.id === t.listener);
    return tr`${k.name} was not there. ${k.name} asks: “${question(t).text}”`;
  },
  doneSay(t) {
    const k = KIDS.find(x => x.id === t.listener),
      heard = t.answer && t.answer !== 'own' ? `${cap(t.answer)}! ` : '';
    return tr`${k.name}: “${heard}Thank you for telling me about your day.”`;
  },
  donePic: () => icon,
  model(t) {
    if (t.phase === 'event') return tr('Choose what happened today, like the playground or lunch.');
    if (t.phase === 'who') return tr`Who was there? For example: “${t.people[0][1]}”.`;
    if (t.phase === 'what') return tr('What happened? Choose one picture.');
    if (t.phase === 'end') return tr('How did it end? Choose one picture.');
    if (t.phase === 'tell')
      return tr`Point to picture ${t.told + 1} and tell it: “${line(t, t.parts[t.told])}”`;
    return tr('Answer with a picture, or in your own way.');
  },
  cue(t) {
    if (t.phase === 'event') return '[data-act="mdEvent"]';
    if (PARTS.includes(t.phase)) return `[data-act="mdPick"]`;
    if (t.phase === 'tell') return `[data-act="mdTell"][data-arg="${t.told}"]`;
    return '[data-act="mdAnswer"]';
  },
  focus(t) {
    if (t.phase === 'event') return '[data-act="mdEvent"]';
    if (PARTS.includes(t.phase)) return '[data-act="mdPick"]:not([disabled])';
    if (t.phase === 'tell') return `[data-act="mdTell"][data-arg="${t.told}"]`;
    return '[data-act="mdAnswer"]';
  },
  // Toolbar: Change my answer goes back one card in the story.
  undo(t, st) {
    if (st.done) return null;
    if (PARTS.includes(t.phase) || t.phase === 'tell') {
      const filled = t.parts.filter(p => t[p]);
      return filled.length ? ['mdBack'] : null;
    }
    return null;
  },
  view(t, st) {
    if (t.phase === 'event')
      return html`<div class="md md-event">
        <div class="md-cards" role="group" aria-label="${tr`What happened today?`}">
          ${t.events.map(
            id =>
              html`<button class="md-card md-event-card" data-act="mdEvent" data-arg="${id}">
                ${eventPic(id)}<span class="md-words">${EVENTS[id].name}</span>
              </button>`
          )}
        </div>
      </div>`;
    const e = EVENTS[t.event];
    const strip = html`<ol class="md-strip" aria-label="${tr`Your story: ${e.name}`}">
      ${t.parts.map((p, i) => {
        const c = t[p],
          now = t.phase === p,
          tellNow = t.phase === 'tell';
        const inner = c
          ? card(c[0], p === 'who' ? tr`with ${c[1]}` : c[1])
          : html`<span class="md-ask">${PART_NAME[p]}</span>`;
        return html`<li
          class="md-slot ${c ? 'full' : ''} ${now ? 'now' : ''} ${tellNow && i < t.told ? 'told' : ''}"
        >
          <span class="md-num" aria-hidden="true">${i + 1}</span>
          ${tellNow
            ? html`<button
                class="md-tell ${st.wrongId === String(i) ? 'nope' : ''}"
                data-act="mdTell"
                data-arg="${i}"
                aria-label="${tr`Part ${i + 1}: ${line(t, p)}${i < t.told ? tr(' (told)') : ''}`}"
              >
                ${inner}${keptTick(i < t.told)}
              </button>`
            : html`<span class="md-slot-in">${inner}</span>`}
        </li>`;
      })}
    </ol>`;
    const where = html`<p class="md-where">${eventPic(t.event)}<b>${e.name}</b></p>`;
    if (PARTS.includes(t.phase)) {
      const options = t.phase === 'who' ? t.people : t.phase === 'what' ? e.what : t.ends,
        chosen = t[t.phase];
      return html`<div class="md md-build">
        <div class="md-top">${where}${strip}</div>
        <div class="md-cards" role="group" aria-label="${PART_NAME[t.phase]}">
          ${options.map(
            ([spec, words]) =>
              html`<button
                class="md-card"
                data-act="mdPick"
                data-arg="${words}"
                ${kept(chosen?.[1] === words, 'card')}
              >
                ${card(spec, words)}${keptTick(chosen?.[1] === words)}
              </button>`
          )}
        </div>
      </div>`;
    }
    if (t.phase === 'tell')
      return html`<div class="md md-telling">
        <div class="md-top">${where}${strip}</div>
        ${t.told
          ? html`<p class="md-said" aria-live="polite">
              ${t.parts
                .slice(0, t.told)
                .map(p => line(t, p))
                .join(' ')}
            </p>`
          : ''}
      </div>`;
    // The listener's question.
    const k = KIDS.find(x => x.id === t.listener),
      q = question(t);
    return html`<div class="md md-question">
      <div class="md-top">${strip}</div>
      <div class="md-listener">
        <span class="md-face" aria-hidden="true">${raw(kidSvg(k, 'surprised'))}</span>
        <p class="md-bubble"><b>${k.name}</b> ${tr`wasn’t there. “${q.text}”`}</p>
      </div>
      <div class="md-cards md-answers" role="group" aria-label="${tr`Your answer`}">
        ${q.answers.map(
          ([spec, words]) =>
            html`<button class="md-card" data-act="mdAnswer" data-arg="${words}">
              ${card(spec, words)}
            </button>`
        )}
        <button class="md-card md-own" data-act="mdAnswer" data-arg="own">
          ${raw(tile('💬', 'lg'))}<span class="md-words">${tr`Answered in my own way`}</span>
        </button>
      </div>
    </div>`;
  },
  act: {
    mdEvent(t, st, id) {
      if (t.phase !== 'event' || !EVENTS[id]) return;
      t.event = id;
      t.target = id;
      t.phase = t.parts[0];
      return 'say';
    },
    // A card for the current part of the story. It goes into the strip; the next part follows.
    mdPick(t, st, words) {
      if (!PARTS.includes(t.phase)) return;
      const options = t.phase === 'who' ? t.people : t.phase === 'what' ? EVENTS[t.event].what : t.ends,
        c = options.find(x => x[1] === words);
      if (!c) return;
      t[t.phase] = c;
      const next = t.parts[t.parts.indexOf(t.phase) + 1];
      st.sayNow = line(t, t.phase);
      t.phase = next || 'tell';
      return 'step';
    },
    // Change my answer: the last card comes out of the strip, and that part is chosen again.
    mdBack(t, st) {
      const filled = t.parts.filter(p => t[p]);
      const p = filled[filled.length - 1];
      if (!p) return;
      t[p] = null;
      t.told = 0;
      t.phase = p;
      return 'say';
    },
    // Telling: each picture in order (a picture out of order is not counted, and nothing is lost).
    mdTell(t, st, i) {
      if (t.phase !== 'tell') return;
      i = +i;
      if (i < t.told) {
        st.sayNow = line(t, t.parts[i]);
        return 'step';
      }
      if (i !== t.told) {
        st.wrongId = String(i);
        st.sayNow = t.told ? tr('Tell the next part first.') : tr('Start with picture 1.');
        return 'miss';
      }
      st.sayNow = line(t, t.parts[i]);
      t.told++;
      if (t.told === t.parts.length) t.phase = 'question';
      return 'step';
    },
    // Any answer is a good one: it is the child's own day.
    mdAnswer(t, st, words) {
      if (t.phase !== 'question') return;
      t.answer = words;
      return 'right';
    }
  },
  praise: () => tr('Thank you for telling me!')
};
