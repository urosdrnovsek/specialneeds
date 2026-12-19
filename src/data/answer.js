import { localize } from '../core/i18n.js';
// How a child answers (access): the way they choose and what makes answering easier. Kept apart from
// what they practise (age band, help style, goals): changing these never changes the game or its level.
export const ACCESS = [
  ['touch', 'Touch or mouse', 'Taps and drags. Every drag also works as tap, then tap.'],
  [
    'switch',
    'One switch',
    'Choices light up one by one; press Space or Enter (or a switch set to it) to choose.'
  ],
  [
    'dwell',
    'Look or rest to choose',
    'Resting the pointer on a choice for about a second chooses it (eye gaze and head pointers).'
  ],
  [
    'adult',
    'Partner-assisted pointing',
    'The child points, looks, signs, says or uses their communication aid; a grown-up taps that choice.'
  ]
];
// How the child answers (access), kept apart from what they practise (difficulty).
export const ANSWER_AIDS = [
  ['big', 'Large targets: bigger buttons and pictures, with more space between them'],
  ['slow', 'Extra time: slower switch scanning, a longer rest to choose, longer pauses between turns'],
  ['calm', 'Fewer choices at once (often two) and a plainer screen']
];

/** Short names for the in-game grown-up panel. */
export const ANSWER_WAYS = [
  ['touch', 'Touch or mouse'],
  ['switch', 'One switch'],
  ['dwell', 'Look or rest'],
  ['adult', 'Partner points']
];

/**
 * How the child took part in a session, as the grown-up saw it (asked once at the end, optional).
 * It separates help with reaching the screen (the grown-up pressed what the child chose) from help
 * with thinking (guidance), which the screen cannot tell apart. It describes the session only: it is
 * never used to judge what the child can do.
 */
export const TOOK_PART = [
  ['own', 'Chose on their own'],
  ['access', 'Told me their answer and I pressed it'],
  ['guided', 'Needed some guidance'],
  ['together', 'We worked through it together']
];

// The names and notes in the app's language.
localize(ACCESS, ['#1', '#2']);
localize(ANSWER_AIDS, ['#1']);
localize(ANSWER_WAYS, ['#1']);
localize(TOOK_PART, ['#1']);
