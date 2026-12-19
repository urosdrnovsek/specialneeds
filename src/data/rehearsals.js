import { localize } from '../core/i18n.js';
// "Show me one turn": a short captioned rehearsal for the grown-up, seen from their side of the table.
// It shows the parts written advice finds hardest to convey: asking once, how long to wait, and that a
// point (or a look, sign or device) is a full answer. Steps move only when the grown-up taps Next; the
// waiting step has its own clock, which can be replayed.
export const REHEARSALS = {
  'market-stall': {
    title: 'Offering a choice at snack time',
    kid: 'mia',
    items: ['apple', 'banana'],
    chosen: 1,
    // The wait: count up to `wait` seconds; in this example the child points after `answerAt` seconds.
    wait: 10,
    answerAt: 6,
    steps: [
      {
        scene: 'set',
        caption:
          'Put two snacks your child can have on the table, where they can see both. Sit or crouch at their level.'
      },
      {
        scene: 'ask',
        you: 'Which would you like?',
        caption: 'Ask once, then stop talking. Keep your hands still, so the snacks stay where they are.'
      },
      {
        scene: 'wait',
        caption:
          'Wait up to ten seconds. Count slowly in your head and look at your child. It will feel long; the quiet gives them time to look, decide and answer. When they answer, stop counting.'
      },
      {
        scene: 'answer',
        caption:
          'Mia points to the banana. A point is an answer. So is a long look, a reach, a sign, a word or a button on their device. They do not need to say the word first.'
      },
      {
        scene: 'give',
        you: 'Banana.',
        caption: 'Give them the one they chose straight away, and name it once: “Banana.”'
      },
      {
        scene: 'change',
        you: 'Apple, then.',
        caption:
          'If they reach for the other one, swap it: “Apple, then.” Changing their mind is allowed. If nothing happens after the wait, hold one snack up on each side and ask once more, or try another time.'
      }
    ]
  }
};

localize(REHEARSALS, ['title', 'caption', 'you']);
