// Story time: a short picture book to share with a grown-up (dialogic reading). On each page there is
// a prompt: a question to answer by giving a picture to the page (drag or tap), a guess about what
// happens next (any guess is fine; the next page shows), or a talk prompt about the child's own life
// (the grown-up taps "We talked about it"). After a right answer the book says a little more ("Yes!
// An umbrella keeps the rain off"), which is how the grown-up expands what the child says.
import { tr, localize } from '../core/i18n.js';
import { html, raw } from '../core/html.js';
import { picture, label } from '../data/vocab.js';
import { pickTarget } from '../engine/session.js';
import { rng } from '../core/util.js';
import { KIDS, kidSvg } from '../art/children.js';
import { ICONS } from '../art/scenes.js';

// Each page: [mood, pictures, text, prompt]. Prompt kinds: pick (one right picture), guess (any
// picture; every guess is welcome), talk (open question for the grown-up and child).
export const BOOKS = {
  rain: {
    title: 'A rainy walk',
    kid: 'mia',
    pages: [
      {
        mood: 'happy',
        show: ['umbrella', 'boot'],
        text: 'It is raining. Mia puts on boots and gets ready for a walk.',
        prompt: ['pick', 'What will keep the rain off Mia?', ['umbrella', 'ball', 'cake'], 'umbrella'],
        more: 'Yes! An umbrella keeps the rain off.'
      },
      {
        mood: 'surprised',
        show: ['duck'],
        text: 'Splash! Mia jumps in the puddles. Then Mia sees something on the water.',
        prompt: ['pick', 'What does Mia see on the water?', ['duck', 'bus', 'kitten'], 'duck'],
        more: 'A duck! Ducks like the rain.'
      },
      {
        mood: 'sad',
        show: [{ id: 'umbrella', fly: true }],
        text: 'Whoosh! The wind blows. The umbrella flies up into the air.',
        prompt: ['guess', 'What do you think happens next?', ['tree', 'boat', 'bench']],
        more: 'Good guess! Let’s turn the page and see.'
      },
      {
        mood: 'happy',
        show: [{ id: 'umbrella', in: 'tree' }],
        text: 'The umbrella lands in a tree. Mia’s dad gets it down. They go home for a warm drink.',
        prompt: ['talk', 'What do you like to do when it rains? Tell your grown-up.'],
        more: ''
      }
    ]
  },
  picnic: {
    title: 'The picnic',
    kid: 'leo',
    pages: [
      {
        mood: 'happy',
        show: ['basket', 'blanket'],
        text: 'Leo and Grandma go to the park for a picnic. They put a blanket on the grass.',
        prompt: ['pick', 'What do they sit on?', ['blanket', 'boat', 'bed'], 'blanket'],
        more: 'A blanket! A soft blanket on the grass.'
      },
      {
        mood: 'happy',
        show: ['sandwich', 'apple', 'cheese'],
        text: 'In the basket there are sandwiches, apples and cheese.',
        prompt: ['pick', 'Which one is a fruit?', ['apple', 'sandwich', 'cheese'], 'apple'],
        more: 'Yes, an apple is a fruit. Crunch!'
      },
      {
        mood: 'surprised',
        show: ['puppy', 'sandwich'],
        text: 'A puppy runs up. Sniff, sniff! The puppy wants a sandwich.',
        prompt: ['guess', 'What do you think the puppy does?', ['sandwich', 'ball', 'kite']],
        more: 'Good guess! Let’s turn the page and see.'
      },
      {
        mood: 'happy',
        show: ['puppy', 'ball'],
        text: 'Leo throws a ball. The puppy runs after it, and the sandwiches are safe!',
        prompt: ['talk', 'Who would you take on a picnic? What would you eat?'],
        more: ''
      }
    ]
  },
  birthday: {
    title: 'Ava’s birthday',
    kid: 'ava',
    pages: [
      {
        mood: 'happy',
        show: ['balloon', 'present'],
        text: 'It is Ava’s birthday! There are balloons everywhere.',
        prompt: ['pick', 'What is floating in the air?', ['balloon', 'shoe', 'spoon'], 'balloon'],
        more: 'Balloons! Red, blue and yellow balloons.'
      },
      {
        mood: 'happy',
        show: ['cake'],
        text: 'Here comes the cake with five candles. Everyone sings.',
        prompt: ['pick', 'What is on top of the cake?', ['candle', 'hat', 'book'], 'candle'],
        more: 'Candles! Ava blows them out. Whoosh!'
      },
      {
        mood: 'surprised',
        show: ['present'],
        text: 'Ava opens a big present. It is soft and cuddly.',
        prompt: ['guess', 'What do you think is inside?', ['teddy-bear', 'kite', 'drum']],
        more: 'Good guess! Let’s turn the page and see.'
      },
      {
        mood: 'happy',
        show: ['teddy-bear'],
        text: 'It is a teddy bear! Ava gives it a hug and says thank you.',
        prompt: ['talk', 'What would you like for your birthday? Why?'],
        more: ''
      }
    ]
  },
  bedtime: {
    title: 'Where is Teddy?',
    kid: 'noah',
    pages: [
      {
        mood: 'happy',
        show: ['toothbrush'],
        text: 'It is bedtime. Noah brushes teeth and puts on pyjamas.',
        prompt: ['pick', 'What does Noah brush teeth with?', ['toothbrush', 'fork', 'pen'], 'toothbrush'],
        more: 'A toothbrush. Brush, brush, brush!'
      },
      {
        mood: 'sad',
        show: ['bed', 'pillow'],
        text: 'Noah gets into bed. But where is Teddy? Teddy is not on the pillow.',
        prompt: ['pick', 'Who is missing?', ['teddy-bear', 'duck', 'kitten'], 'teddy-bear'],
        more: 'Teddy is missing. Oh no!'
      },
      {
        mood: 'scared',
        show: ['shelf', 'toy-box'],
        text: 'Noah looks on the shelf and in the toy box. No Teddy.',
        prompt: ['guess', 'Where do you think Teddy is?', ['blanket', 'bus', 'tree']],
        more: 'Good guess! Let’s turn the page and see.'
      },
      {
        mood: 'happy',
        show: [{ id: 'teddy-bear', under: 'blanket' }],
        text: 'Teddy is under the blanket! Noah gives Teddy a big hug and goes to sleep.',
        prompt: ['talk', 'What helps you go to sleep at night?'],
        more: ''
      }
    ]
  },
  beach: {
    title: 'A day at the beach',
    kid: 'zara',
    pages: [
      {
        mood: 'happy',
        show: ['bucket', 'shovel'],
        text: 'Zara goes to the beach with a bucket and a shovel.',
        prompt: ['pick', 'What can Zara dig with?', ['shovel', 'cup', 'sock'], 'shovel'],
        more: 'A shovel! Dig, dig, dig in the sand.'
      },
      {
        mood: 'happy',
        show: ['sandcastle', 'shell'],
        text: 'Zara builds a big sandcastle. Next to it, Zara finds something pretty.',
        prompt: ['pick', 'What does Zara find on the sand?', ['shell', 'bread', 'clock'], 'shell'],
        more: 'A shell! A pretty shell from the beach.'
      },
      {
        mood: 'surprised',
        show: ['boat'],
        text: 'A big wave is coming! It is coming right up to the sandcastle.',
        prompt: ['guess', 'What do you think happens?', ['sand', 'boat', 'bucket']],
        more: 'Good guess! Let’s turn the page and see.'
      },
      {
        mood: 'happy',
        show: ['bucket'],
        text: 'Splash! The wave washes the sandcastle away. Zara laughs and builds another one.',
        prompt: ['talk', 'Have you been to the beach? What did you do there?'],
        more: ''
      }
    ]
  }
};
localize(BOOKS, '*');

// A picture on the page. Some show where a thing is: up in the air, caught in a tree's leaves, or
// tucked under a blanket with only the top showing (the words on the page say the same).
function thing(x) {
  if (typeof x === 'string') return html`<span class="story-thing">${picture(x)}</span>`;
  if (x.fly) return html`<span class="story-thing flying">${picture(x.id)}</span>`;
  if (x.in)
    return html`<span class="story-thing big combo"
      >${picture(x.in)}<span class="story-in">${picture(x.id)}</span></span
    >`;
  return html`<span class="story-thing combo"
    >${picture(x.id)}<span class="story-cover">${picture(x.under)}</span></span
  >`;
}

export default {
  id: 'story',
  icon: ICONS.story,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const r = rng(seed + round * 83);
    const book = BOOKS[target] || BOOKS.rain;
    // Shuffle each page's choices once, so they do not jump about.
    const order = book.pages.map(p => (p.prompt[2] ? r.shuffle(p.prompt[2]) : []));
    return {
      target,
      book,
      kid: KIDS.find(k => k.id === book.kid) || KIDS[0],
      page: 0,
      answered: false,
      order
    };
  },
  say(t) {
    const p = t.book.pages[t.page];
    const last = t.page === t.book.pages.length - 1;
    if (t.answered) {
      if (last) return tr('That is the end of the story. Tap “The end”.');
      return p.prompt[0] === 'guess' ? p.more : tr`${p.more} Turn the page.`;
    }
    return `${p.text} ${p.prompt[1]}`;
  },
  model(t) {
    const p = t.book.pages[t.page];
    if (t.answered) return t.page === t.book.pages.length - 1 ? tr('Tap “The end”.') : tr('Turn the page.');
    if (p.prompt[0] === 'pick') return tr`It is the ${label(p.prompt[3])}.`;
    if (p.prompt[0] === 'guess') return tr('Any guess is fine. Choose one.');
    return tr('Talk about it together, then tap “We talked about it”.');
  },
  cue(t) {
    const p = t.book.pages[t.page];
    if (t.answered) return '[data-act="turn"]';
    if (p.prompt[0] === 'pick') return `[data-act="answer"][data-arg="${p.prompt[3]}"]`;
    if (p.prompt[0] === 'guess') return '[data-act="answer"]';
    return '[data-act="talked"]';
  },
  view(t, st) {
    const p = t.book.pages[t.page],
      [kind, question] = p.prompt,
      last = t.page === t.book.pages.length - 1;
    return html`<div class="story">
      <div class="story-book">
        <div class="story-page" data-drop="page">
          <p class="story-head">
            <b>${t.book.title}</b> ${tr`· page ${t.page + 1} of ${t.book.pages.length}`}
          </p>
          <div class="story-pic">
            <span class="story-kid">${raw(kidSvg(t.kid, p.mood))}</span>
            ${p.show.map(thing)}
          </div>
          <p class="story-text">${p.text}</p>
          ${t.answered && p.more ? html`<p class="story-more">${p.more}</p>` : ''}
        </div>
      </div>
      <div class="story-prompt">
        <p class="story-q"><b>${question}</b></p>
        ${t.answered
          ? html`<button class="big-btn go" data-act="turn">
              ${last ? tr('✔ The end') : tr('▶ Turn the page')}
            </button>`
          : kind === 'talk'
            ? html`<button class="big-btn go" data-act="talked">${tr`💬 We talked about it`}</button>`
            : html`<div class="story-choices">
                ${t.order[t.page].map(
                  id =>
                    html`<button
                      class="thing story-choice ${st.wrongId === id ? 'nope' : ''}"
                      data-act="answer"
                      data-arg="${id}"
                      data-drag="${id}"
                      aria-label="${label(id)}"
                    >
                      ${picture(id)}<b>${label(id)}</b>
                    </button>`
                )}
              </div>`}
      </div>
    </div>`;
  },
  act: {
    answer(t, st, id) {
      const p = t.book.pages[t.page];
      if (t.answered || p.prompt[0] === 'talk') return;
      if (p.prompt[0] === 'pick' && id !== p.prompt[3]) {
        st.wrongId = id;
        st.wrongSay = tr`That is the ${label(id)}. Look at the picture again.`;
        return 'wrong';
      }
      t.answered = true;
      st.sayNow = p.prompt[0] === 'guess' ? tr`The ${label(id)}? ${p.more}` : p.more;
      return 'step';
    },
    talked(t, st) {
      if (t.book.pages[t.page].prompt[0] !== 'talk' || t.answered) return;
      t.answered = true;
      return 'step';
    },
    turn(t, st) {
      if (!t.answered) return;
      if (t.page === t.book.pages.length - 1) return 'right';
      t.page++;
      t.answered = false;
      return 'say';
    }
  },
  drop(t, st, drag, drop) {
    return drop === 'page' ? this.act.answer(t, st, drag) : undefined;
  },
  praise: t => tr`The end of “${t.book.title}”. Thank you for reading together!`
};
