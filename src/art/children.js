// The children of the welcome circle. Each child is drawn from the same parts (so they belong
// together) with their own skin, hair, clothes and the thing that is part of their life: a
// wheelchair, a talker (AAC tablet), ear defenders, glasses, hearing aids, a walker, a white cane or a
// fidget spinner. Each friend tells about something that is hard for them at school and offers a short
// course of games that help with it. Every figure stands (or sits) on the ground line y = 192 in a
// 140 × 200 box.
import { localize } from '../core/i18n.js';

import { bandOf } from '../core/age.js';

export const KIDS = [
  {
    id: 'leo',
    name: 'Leo',
    skin: '#8d5a3b',
    hair: '#1f1b18',
    style: 'curly',
    shirt: '#f2b134',
    pants: '#3f6fb5',
    extra: 'wheelchair',
    hello: 'Hi! I’m Leo. Zoom, zoom!',
    gain: 'Practise joining in and taking turns',
    problem: 'I don’t know how to join in at playtime, so I often play on my own.',
    course: {
      title: 'Joining in',
      goals: [
        'social-words',
        'kind-cafe',
        'teddy-look',
        'take-turns',
        'catch-names',
        'feelings',
        'catch-clues',
        'body-clues'
      ]
    },
    offer: 'These games help me practise what to say to friends and how to take turns.'
  },
  {
    id: 'mia',
    name: 'Mia',
    skin: '#f1c6a6',
    hair: '#c8642e',
    style: 'bunches',
    shirt: '#7cc4a4',
    pants: '#5b4b8a',
    extra: 'aac',
    hello: 'Hello! I talk with my tablet.',
    gain: 'Practise asking for what you want and for help',
    problem: 'My friends don’t always understand what I want to say.',
    course: {
      title: 'Asking with my tablet',
      goals: [
        'ask-want',
        'robo-chef',
        'puppet-show',
        'barrier-build',
        'something-missing',
        'ask-help',
        'ask-more',
        'know-food',
        'know-things',
        'kind-cafe'
      ]
    },
    offer: 'These games help me ask for what I want, and ask for help when I’m stuck.'
  },
  {
    id: 'sam',
    name: 'Sam',
    skin: '#c98d62',
    hair: '#3b2a20',
    style: 'short',
    shirt: '#e2675b',
    pants: '#2f4858',
    extra: 'ear',
    hello: 'Hi! My ear defenders keep it quiet.',
    gain: 'Practise noticing big feelings and calming down',
    problem: 'When the classroom gets loud, my body feels too much and I can’t calm down.',
    course: {
      title: 'Calm body',
      goals: [
        'feelings-scale',
        'body-clues',
        'brave-steps',
        'ask-break',
        'change-of-plan',
        'calm-breathe',
        'feelings',
        'calm-choose',
        'window-mosaic'
      ]
    },
    offer:
      'These games help me notice how big my feelings are, calm my body, get ready when a plan changes and say how I feel.'
  },
  {
    id: 'ava',
    name: 'Ava',
    skin: '#5c3a26',
    hair: '#0f0d0c',
    style: 'puffs',
    shirt: '#b98ad9',
    pants: '#f0a34a',
    extra: 'glasses',
    hello: 'Hello! I can see you!',
    gain: 'Practise seeing numbers and counting on',
    problem: 'Numbers get muddled in my head when we do maths.',
    course: {
      title: 'Number games',
      goals: [
        'ten-frame',
        'enough-for-everyone',
        'snail-race',
        'fair-share',
        'number-track',
        'count-5',
        'patterns',
        'count-10',
        'garden-robot'
      ]
    },
    offer: 'These games help me see numbers, make 10 and count on.'
  },
  {
    id: 'noah',
    name: 'Noah',
    skin: '#f6d2b8',
    hair: '#e8c36a',
    style: 'short',
    shirt: '#4f9fd9',
    pants: '#5f7d3a',
    extra: 'hearing',
    hello: 'Hi! I hear you with my hearing aids.',
    gain: 'Practise new words, stories and directions',
    problem: 'The teacher says lots of words I don’t know, and then I don’t know what to do.',
    course: {
      title: 'Words and stories',
      goals: [
        'story-time',
        'monster-maker',
        'word-web',
        'ask-clarify',
        'story-retell',
        'tell-my-day',
        'in-on-under',
        'spy-clues',
        'know-animals',
        'robo-chef'
      ]
    },
    offer: 'These games help me learn words, enjoy stories, tell them back and follow directions.'
  },
  {
    id: 'zara',
    name: 'Zara',
    skin: '#b97c55',
    hair: '#2a1b14',
    style: 'long',
    shirt: '#ef8fb0',
    pants: '#365f8f',
    extra: 'walker',
    hello: 'Hello! Step, step, step!',
    gain: 'Practise hearing sounds and matching letters',
    problem: 'Letters and sounds are tricky for me when we learn to read.',
    course: {
      title: 'Sounds and letters',
      goals: [
        'first-sounds',
        'rhyme-pond',
        'word-chain',
        'sound-boxes',
        'letters',
        'build-words',
        'word-detective',
        'monster-maker'
      ]
    },
    offer: 'These games help me hear each sound in a word, match it to letters, and read and use the word.'
  },
  {
    id: 'ben',
    name: 'Ben',
    skin: '#e9b48e',
    hair: '#6b4128',
    style: 'spiky',
    shirt: '#55b08a',
    pants: '#36454f',
    extra: 'cane',
    hello: 'Hi! Tap, tap goes my cane.',
    gain: 'Practise planning moves, step by step',
    problem: 'My body doesn’t do what I plan. Catching, balancing and zipping my coat are hard.',
    course: {
      title: 'Plan and move',
      goals: [
        'move-plan',
        'garden-robot',
        'switch-sort',
        'watch-do',
        'pack-bag',
        'routines',
        'enough-for-everyone',
        'fair-share'
      ]
    },
    offer: 'These games help me plan a move, do everyday jobs step by step and check them.'
  },
  {
    id: 'lily',
    name: 'Lily',
    skin: '#f3cfae',
    hair: '#2b1d16',
    style: 'bob',
    shirt: '#f4d35e',
    pants: '#8a5bb8',
    extra: 'spinner',
    hello: 'Hello! Watch my spinner spin!',
    gain: 'Practise focus: look, listen and check',
    problem: 'In class I keep looking around. I can’t keep my mind on the work the teacher gives me.',
    course: {
      title: 'Focus games',
      goals: [
        'star-hunt',
        'window-mosaic',
        'light-toys',
        'spot-diff',
        'remember-plan',
        'star-grid',
        'pairs',
        'rhyme-pond'
      ]
    },
    offer: 'These games help me look carefully, listen and check my work.'
  }
];

const OUT = '#2e3a3f';

function hair(k) {
  const c = k.hair;
  switch (k.style) {
    case 'curly':
      return `<g fill="${c}">${[
        [48, 34],
        [60, 26],
        [74, 24],
        [88, 28],
        [98, 38],
        [42, 46],
        [102, 50]
      ]
        .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="12"/>`)
        .join('')}</g>`;
    case 'bunches':
      return `<path d="M40 56Q40 22 70 22Q100 22 100 56Q92 38 70 36Q48 38 40 56Z" fill="${c}"/><circle cx="32" cy="50" r="11" fill="${c}"/><circle cx="108" cy="50" r="11" fill="${c}"/><circle cx="38" cy="44" r="4" fill="#ef6f8f"/><circle cx="102" cy="44" r="4" fill="#ef6f8f"/>`;
    case 'puffs':
      return `<circle cx="44" cy="28" r="15" fill="${c}"/><circle cx="96" cy="28" r="15" fill="${c}"/><path d="M40 56Q40 26 70 26Q100 26 100 56Q90 40 70 40Q50 40 40 56Z" fill="${c}"/>`;
    case 'long':
      return `<path d="M36 100Q30 40 70 24Q110 40 104 100L96 100Q98 52 70 40Q42 52 44 100Z" fill="${c}"/><path d="M40 54Q44 28 70 26Q96 28 100 54Q86 40 70 40Q54 40 40 54Z" fill="${c}"/>`;
    case 'spiky':
      return `<path d="M40 52L44 30L54 40L60 22L70 36L80 22L86 40L96 30L100 52Q86 38 70 38Q54 38 40 52Z" fill="${c}"/>`;
    case 'bob':
      return `<path d="M36 74Q32 26 70 24Q108 26 104 74L94 74Q96 46 70 40Q46 42 46 74Z" fill="${c}"/><path d="M42 50Q54 40 66 44L70 34Q52 30 42 50Z" fill="${c}"/>`;
    default:
      return `<path d="M40 54Q42 26 70 24Q98 26 100 54Q88 38 70 38Q52 38 40 54Z" fill="${c}"/>`;
  }
}

// Feelings: eyebrows, eyes and mouth change together; everything else stays the same child.
const MOODS = {
  happy: { mouth: 'M60 69Q70 80 80 69', brows: '' },
  sad: {
    mouth: 'M61 76Q70 68 79 76',
    brows: 'M51 51L63 47M77 47L89 51',
    extra: `<path d="M55 64Q53 69 55 71Q58 71 57 66Z" fill="#7cc4e8"/>`
  },
  angry: { mouth: 'M61 75Q70 71 79 75', brows: 'M51 46L64 51M76 51L89 46' },
  scared: {
    mouth: 'M62 75Q65 72 68 75T74 75T80 75',
    brows: 'M51 47Q57 42 63 46M77 46Q83 42 89 47',
    eyes: 4.6
  },
  surprised: { mouth: '', brows: 'M51 45Q57 40 63 44M77 44Q83 40 89 45', eyes: 4.4, open: true }
};
// Older children get their own games with their own look: each friend offers three of them, starting
// with their own (Explorer games for 5–8, Mission lab games for 8–12), plus two games for every age
// group that grow with the child (round 15): the friend's own new game second and a shared one last.
// Round 16 adds each friend's own research-based game third, in every age group. Mia's course also has
// Barrier Builders fourth and Something's Missing fifth in every age group. Sam's course has Change of
// Plan fourth in every age group. Zara's has Word Detective after the word chain (after Word builder for the
// youngest).
export const BAND_COURSES = {
  '5-8': {
    leo: ['comic-chat', 'kind-cafe', 'teddy-look', 'market-stall', 'worry-jars', 'body-clues'],
    mia: [
      'market-stall',
      'robo-chef',
      'puppet-show',
      'barrier-build',
      'something-missing',
      'comic-chat',
      'coin-shop',
      'kind-cafe'
    ],
    sam: [
      'worry-jars',
      'body-clues',
      'brave-steps',
      'ask-break',
      'change-of-plan',
      'comic-chat',
      'build-plan',
      'window-mosaic'
    ],
    ava: [
      'coin-shop',
      'enough-for-everyone',
      'snail-race',
      'fair-share',
      'treasure-map',
      'build-plan',
      'garden-robot'
    ],
    noah: [
      'treasure-map',
      'monster-maker',
      'word-web',
      'ask-clarify',
      'sound-bridge',
      'tell-my-day',
      'backpack-hunt',
      'robo-chef'
    ],
    zara: [
      'sound-bridge',
      'rhyme-pond',
      'word-chain',
      'word-detective',
      'treasure-map',
      'market-stall',
      'monster-maker'
    ],
    ben: [
      'build-plan',
      'garden-robot',
      'switch-sort',
      'backpack-hunt',
      'coin-shop',
      'enough-for-everyone',
      'fair-share'
    ],
    lily: ['backpack-hunt', 'window-mosaic', 'light-toys', 'build-plan', 'treasure-map', 'rhyme-pond']
  },
  '8-12': {
    leo: ['group-chat', 'kind-cafe', 'teddy-look', 'lost-desk', 'thought-detective', 'body-clues'],
    mia: [
      'lost-desk',
      'robo-chef',
      'puppet-show',
      'barrier-build',
      'something-missing',
      'group-chat',
      'party-budget',
      'kind-cafe'
    ],
    sam: [
      'thought-detective',
      'body-clues',
      'brave-steps',
      'change-of-plan',
      'group-chat',
      'day-planner',
      'window-mosaic'
    ],
    ava: ['party-budget', 'fair-share', 'snail-race', 'day-planner', 'signal-scan', 'garden-robot'],
    noah: ['word-files', 'monster-maker', 'word-web', 'word-lab', 'tell-my-day', 'lost-desk', 'robo-chef'],
    zara: [
      'word-lab',
      'rhyme-pond',
      'word-chain',
      'word-detective',
      'word-files',
      'signal-scan',
      'monster-maker'
    ],
    ben: ['day-planner', 'garden-robot', 'switch-sort', 'signal-scan', 'party-budget', 'fair-share'],
    lily: ['signal-scan', 'window-mosaic', 'light-toys', 'day-planner', 'word-lab', 'rhyme-pond']
  }
};
// The friends' words in the app's language (their names stay the same).
localize(KIDS, ['hello', 'gain', 'problem', 'offer', 'title']);

/** A friend's course for this child's age group: their own games for older children. */
export function courseFor(k, child) {
  const list = BAND_COURSES[bandOf(child)]?.[k.id];
  return list ? { title: k.course.title, goals: list } : k.course;
}

export const FEELINGS = Object.keys(MOODS);

function face(k, mood = 'happy') {
  const m = MOODS[mood] || MOODS.happy;
  const eyes = m.eyes || 3.6;
  const mouth = m.open
    ? `<ellipse class="kid-smile" cx="70" cy="74" rx="5" ry="6.5" fill="${OUT}"/>`
    : `<path class="kid-smile" d="${m.mouth}" fill="none" stroke="${OUT}" stroke-width="2.6" stroke-linecap="round"/>`;
  return `<circle cx="70" cy="58" r="31" fill="${k.skin}" stroke="${OUT}" stroke-width="2.5"/>${hair(k)}<g class="kid-eyes"><circle cx="59" cy="58" r="${eyes}" fill="${OUT}"/><circle cx="81" cy="58" r="${eyes}" fill="${OUT}"/></g>${m.brows ? `<path class="kid-brows" d="${m.brows}" fill="none" stroke="${OUT}" stroke-width="2.6" stroke-linecap="round"/>` : ''}<circle cx="52" cy="68" r="5" fill="#f08a8a" opacity=".35"/><circle cx="88" cy="68" r="5" fill="#f08a8a" opacity=".35"/>${mouth}${m.extra || ''}`;
}

/** Arms: 'wave' (default, open to hold hands), 'hold' (forward, holding something in front). */
function arms(k, pose = 'wave') {
  if (pose === 'hold')
    return `<path d="M46 102Q36 122 52 132M94 102Q104 122 88 132" fill="none" stroke="${k.skin}" stroke-width="10" stroke-linecap="round"/>`;
  return `<path class="kid-arm-l" d="M46 102Q30 116 16 128" fill="none" stroke="${k.skin}" stroke-width="10" stroke-linecap="round"/><path class="kid-arm-r" d="M94 102Q110 116 124 128" fill="none" stroke="${k.skin}" stroke-width="10" stroke-linecap="round"/>`;
}

const torso = k =>
  `<path d="M46 96Q70 86 94 96L98 146H42Z" fill="${k.shirt}" stroke="${OUT}" stroke-width="2.5" stroke-linejoin="round"/>`;
const legs = k =>
  `<rect x="50" y="144" width="16" height="40" rx="6" fill="${k.pants}" stroke="${OUT}" stroke-width="2.5"/><rect x="74" y="144" width="16" height="40" rx="6" fill="${k.pants}" stroke="${OUT}" stroke-width="2.5"/><ellipse cx="57" cy="188" rx="12" ry="5" fill="${OUT}"/><ellipse cx="83" cy="188" rx="12" ry="5" fill="${OUT}"/>`;

function standing(k, pose, front = '', mood) {
  return `${legs(k)}${torso(k)}<rect x="62" y="84" width="16" height="12" fill="${k.skin}"/>${face(k, mood)}${arms(k, pose)}${front}`;
}

function extra(k) {
  switch (k.extra) {
    case 'wheelchair':
      // Seated: hips on the seat (y 140), legs bent over the front, feet on the footrest.
      return `<g class="kid-wheel"><circle cx="58" cy="160" r="32" fill="none" stroke="${OUT}" stroke-width="5"/><circle cx="58" cy="160" r="25" fill="none" stroke="#9aa8ad" stroke-width="2"/><path d="M58 128V192M26 160H90M35 137L81 183M81 137L35 183" stroke="#9aa8ad" stroke-width="2"/><circle cx="58" cy="160" r="5" fill="${OUT}"/></g><circle cx="112" cy="186" r="6" fill="${OUT}"/><path d="M38 96V142H102V180H116M102 142L112 180" fill="none" stroke="${OUT}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M36 92L26 86" stroke="${OUT}" stroke-width="5" stroke-linecap="round"/>`;
    case 'aac':
      return `<g class="kid-tablet"><rect x="46" y="110" width="48" height="34" rx="5" fill="#e9eef2" stroke="${OUT}" stroke-width="2.5"/><g class="kid-tablet-keys">${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${51 + (i % 3) * 14}" y="${115 + Math.floor(i / 3) * 13}" width="10" height="9" rx="2" fill="${['#f2b134', '#7cc4a4', '#ef8fb0', '#4f9fd9', '#e2675b', '#b98ad9'][i]}"/>`).join('')}</g></g>`;
    case 'ear':
      return `<path d="M38 56Q38 18 70 18Q102 18 102 56" fill="none" stroke="#3a7cc2" stroke-width="6" stroke-linecap="round"/><rect x="30" y="48" width="14" height="22" rx="7" fill="#3a7cc2" stroke="${OUT}" stroke-width="2"/><rect x="96" y="48" width="14" height="22" rx="7" fill="#3a7cc2" stroke="${OUT}" stroke-width="2"/>`;
    case 'glasses':
      return `<g fill="none" stroke="#8a4fbf" stroke-width="3"><circle cx="59" cy="58" r="9"/><circle cx="81" cy="58" r="9"/></g><path d="M68 58H72M50 56L40 54M90 56L100 54" stroke="#8a4fbf" stroke-width="3"/>`;
    case 'hearing':
      return `<path d="M38 54Q32 58 36 68Q40 72 42 66" fill="#f2c36b" stroke="${OUT}" stroke-width="1.5"/><path d="M102 54Q108 58 104 68Q100 72 98 66" fill="#f2c36b" stroke="${OUT}" stroke-width="1.5"/>`;
    case 'walker':
      // A small walker with wheels; its frame and wheels rest on the ground line.
      return `<path d="M18 124V184M122 124V184M18 124H122M18 150H32M108 150H122" fill="none" stroke="#7a8a8f" stroke-width="5" stroke-linecap="round"/><circle cx="18" cy="187" r="5" fill="${OUT}"/><circle cx="122" cy="187" r="5" fill="${OUT}"/>`;
    case 'cane':
      return `<path class="kid-cane" d="M124 128L134 190" stroke="#f4f4f4" stroke-width="5" stroke-linecap="round"/><path d="M131 172L134 190" stroke="#d64545" stroke-width="5" stroke-linecap="round"/><path d="M124 128L134 190" fill="none" stroke="${OUT}" stroke-width="1" opacity=".35"/><g fill="#2e3a3f"><circle cx="59" cy="58" r="8"/><circle cx="81" cy="58" r="8"/></g><path d="M67 58H73" stroke="${OUT}" stroke-width="3"/>`;
    case 'spinner':
      return `<g class="kid-spinner" transform-origin="124 126"><circle cx="124" cy="116" r="6" fill="#4f9fd9"/><circle cx="115" cy="131" r="6" fill="#e2675b"/><circle cx="133" cy="131" r="6" fill="#7cc4a4"/><circle cx="124" cy="126" r="4" fill="${OUT}"/></g>`;
    default:
      return '';
  }
}

/**
 * How a friend looks in each age group. 3–5: smaller, with a big round head. 8–12: taller, with longer
 * legs and body and a smaller head. `lift` lengthens the legs (the upper body moves up), `head` scales
 * the head about the neck, and `size` scales the whole friend about their feet.
 */
export const AGE_LOOK = {
  '3-5': { lift: 0, head: 1, size: 0.8 },
  '5-8': { lift: 12, head: 0.91, size: 0.9 },
  '8-12': { lift: 26, head: 0.82, size: 1 }
};
const headGroup = (inner, h) =>
  h === 1
    ? inner
    : `<g class="kid-head" transform="translate(70 90) scale(${h}) translate(-70 -90)">${inner}</g>`;

/**
 * One child as an SVG string, with a feeling on their face (happy by default). With an age group
 * ('3-5', '5-8' or '8-12') the friend is drawn younger or older; without one, the usual drawing.
 */
export function kidSvg(k, mood = 'happy', pose = '', age = '') {
  const look = AGE_LOOK[age];
  if (look) return agedKid(k, mood, pose, look, age);
  let body;
  if (pose === 'hold' && k.extra !== 'wheelchair' && k.extra !== 'aac') {
    // Both hands are busy holding: a cane or spinner would float, so only the glasses stay.
    const own =
      k.extra === 'spinner'
        ? ''
        : k.extra === 'cane'
          ? extra(k).slice(extra(k).indexOf('<g fill'))
          : extra(k);
    body = `${standing(k, 'hold', '', mood)}${own}`;
  } else if (k.extra === 'wheelchair') {
    // Seated figure in the chair: thighs forward along the seat, shins down to the footrest.
    body = `${extra(k)}<path d="M56 140H100V176" fill="none" stroke="${k.pants}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="104" cy="178" rx="10" ry="4.5" fill="${OUT}"/>${torso(k).replace('V146', '')}<rect x="62" y="84" width="16" height="12" fill="${k.skin}"/>${face(k, mood)}${arms(k, pose === 'hold' ? 'hold' : 'wave')}`;
  } else if (k.extra === 'aac') body = standing(k, 'hold', extra(k), mood);
  else body = `${standing(k, 'wave', '', mood)}${extra(k)}`;
  return `<svg viewBox="0 0 140 200" aria-hidden="true" class="kid-art kid-${k.extra} mood-${mood}"><ellipse cx="70" cy="194" rx="46" ry="5" fill="#2e3a3f" opacity=".12"/>${body}</svg>`;
}

/**
 * The same friend at an age: legs lengthen by `lift` (feet stay on the ground, everything above the
 * hips moves up), the head scales about the neck, and the whole friend scales about their feet.
 * Things that touch the ground and a hand (walker, cane) stretch so they still meet both.
 */
function agedKid(k, mood, pose, { lift: d, head: h, size }, age) {
  const hold = pose === 'hold' && k.extra !== 'wheelchair';
  const head = extras => headGroup(face(k, mood) + extras, h);
  const neck = `<rect x="62" y="84" width="16" height="12" fill="${k.skin}"/>`;
  let body;
  if (k.extra === 'wheelchair') {
    // Seated: the chair and legs stay; an older friend sits taller (a longer back) with a smaller head.
    const up = Math.round(d * 0.5);
    body = `${extra(k)}<path d="M56 140H100V176" fill="none" stroke="${k.pants}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="104" cy="178" rx="10" ry="4.5" fill="${OUT}"/><path d="M46 ${96 - up}Q70 ${86 - up} 94 ${96 - up}L98 140H42Z" fill="${k.shirt}" stroke="${OUT}" stroke-width="2.5" stroke-linejoin="round"/><g transform="translate(0 ${-up})">${neck}${head('')}${arms(k, pose === 'hold' ? 'hold' : 'wave')}</g>`;
  } else {
    const legsLong = `<rect x="50" y="${144 - d}" width="16" height="${40 + d}" rx="6" fill="${k.pants}" stroke="${OUT}" stroke-width="2.5"/><rect x="74" y="${144 - d}" width="16" height="${40 + d}" rx="6" fill="${k.pants}" stroke="${OUT}" stroke-width="2.5"/><ellipse cx="57" cy="188" rx="12" ry="5" fill="${OUT}"/><ellipse cx="83" cy="188" rx="12" ry="5" fill="${OUT}"/>`;
    // What sits on the head moves with the head; what is held moves with the upper body.
    const onHead = ['ear', 'glasses', 'hearing'].includes(k.extra)
      ? extra(k)
      : k.extra === 'cane'
        ? extra(k).slice(extra(k).indexOf('<g fill'))
        : '';
    const held = !hold && k.extra === 'spinner' ? extra(k) : '';
    const front = k.extra === 'aac' ? extra(k) : '';
    const armPose = hold || k.extra === 'aac' ? 'hold' : 'wave';
    let ground = '';
    if (!hold && k.extra === 'walker')
      // Top bar at the hands (y 124 before the lift), legs and wheels on the ground.
      ground = `<path d="M18 ${124 - d}V184M122 ${124 - d}V184M18 ${124 - d}H122M18 ${150 - d / 2}H32M108 ${150 - d / 2}H122" fill="none" stroke="#7a8a8f" stroke-width="5" stroke-linecap="round"/><circle cx="18" cy="187" r="5" fill="${OUT}"/><circle cx="122" cy="187" r="5" fill="${OUT}"/>`;
    if (!hold && k.extra === 'cane')
      // From the hand (y 128 before the lift) to the ground; the red tip stays at the bottom.
      ground = `<path class="kid-cane" d="M124 ${128 - d}L134 190" stroke="#f4f4f4" stroke-width="5" stroke-linecap="round"/><path d="M131 172L134 190" stroke="#d64545" stroke-width="5" stroke-linecap="round"/><path d="M124 ${128 - d}L134 190" fill="none" stroke="${OUT}" stroke-width="1" opacity=".35"/>`;
    body = `${legsLong}<g class="kid-upper" transform="translate(0 ${-d})">${torso(k)}${neck}${head(onHead)}${arms(k, armPose)}${front}${held}</g>${ground}`;
  }
  const scale =
    size === 1 ? body : `<g transform="translate(70 190) scale(${size}) translate(-70 -190)">${body}</g>`;
  return `<svg viewBox="0 0 140 200" aria-hidden="true" class="kid-art kid-${k.extra} mood-${mood} kid-age-${age}"><ellipse cx="70" cy="194" rx="${Math.round(46 * size)}" ry="5" fill="#2e3a3f" opacity=".12"/>${scale}</svg>`;
}

/**
 * A child sitting on a swing, front view: hips on the seat, legs hanging in front of it, both hands
 * holding the ropes. The frame stands still; the seat, ropes and child swing together (.kid-swing).
 */
export function kidOnSwing(k, mood = 'happy') {
  const ropes = `<path d="M26 -2V150M114 -2V150" stroke="#8a6a4a" stroke-width="3"/>`;
  const seat = `<rect x="20" y="146" width="100" height="9" rx="3" fill="#b8865a" stroke="${OUT}" stroke-width="2"/>`;
  const shins = `<rect x="50" y="150" width="16" height="34" rx="6" fill="${k.pants}" stroke="${OUT}" stroke-width="2.5"/><rect x="74" y="150" width="16" height="34" rx="6" fill="${k.pants}" stroke="${OUT}" stroke-width="2.5"/><ellipse cx="57" cy="188" rx="11" ry="5" fill="${OUT}"/><ellipse cx="83" cy="188" rx="11" ry="5" fill="${OUT}"/>`;
  const hands = `<path d="M46 102Q34 108 28 116M94 102Q106 108 112 116" fill="none" stroke="${k.skin}" stroke-width="10" stroke-linecap="round"/>`;
  const frame = `<path d="M-6 204L10 -8H130L146 204" fill="none" stroke="#6f7f86" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>`;
  return `<svg viewBox="-12 -14 164 222" aria-hidden="true" class="kid-art kid-on-swing mood-${mood}">${frame}<g class="kid-swing">${ropes}${torso(k)}${seat}${shins}<rect x="62" y="84" width="16" height="12" fill="${k.skin}"/>${face(k, mood)}${hands}</g></svg>`;
}

/**
 * A friend's head and shoulders, cut from their full drawing (at an age, the head sits higher and is a
 * little smaller, so the crop follows it). Used where a friend speaks next to a game, at any size.
 */
export function kidHead(k, age = '', cls = 'kid-head-pic', mood = 'happy') {
  const look = AGE_LOOK[age] || { lift: 0, size: 1 };
  const headY = 190 - (190 - (58 - look.lift)) * look.size;
  return kidSvg(k, mood, '', age).replace(
    /<svg viewBox="0 0 140 200" aria-hidden="true" class="/,
    `<svg viewBox="28 ${(headY - 38).toFixed(1)} 84 84" aria-hidden="true" class="${cls} `
  );
}
