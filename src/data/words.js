// Content for the reading, sequencing, sorting, I-spy and placing templates.
import { localize } from '../core/i18n.js';

// Short words a child can sound out, each with a picture from the library.
export const DECODABLE = [
  'cup',
  'hat',
  'bag',
  'pen',
  'bed',
  'sun',
  'box',
  'bus',
  'fan',
  'jam',
  'bun',
  'map',
  'pan',
  'pot',
  'cap',
  'net',
  'mug',
  'tap',
  'pin',
  'bin',
  'rug',
  'lid',
  'tub',
  'fig',
  'log',
  'mop'
];
// The letters, in a common teaching order, and a picture word for each.
export const LETTERS = 'satpinmdgockeurhbfljvwxyz'.split('');
export const LETTER_WORD = {
  s: 'sun',
  a: 'apple',
  t: 'tap',
  p: 'pen',
  i: 'ink',
  n: 'net',
  m: 'mug',
  d: 'drum',
  g: 'glove',
  o: 'orange',
  c: 'cup',
  k: 'kite',
  e: 'egg',
  u: 'umbrella',
  r: 'rug',
  h: 'hat',
  b: 'bag',
  f: 'fan',
  l: 'lemon',
  j: 'jam',
  v: 'violin',
  w: 'watch',
  x: 'box',
  y: 'yogurt',
  z: 'zucchini'
};

// Sound match: words that start with the plain sound of their letter (no “sh”, “ch” or silent letters).
// The first word of each list is the picture word shown with the letter.
export const FIRST_SOUNDS = {
  s: ['sun', 'sock', 'soap', 'sink', 'sofa', 'sandal'],
  a: ['apple', 'anchor', 'abacus', 'atlas'],
  t: ['tap', 'tent', 'tub', 'tie', 'table', 'toast'],
  p: ['pen', 'pan', 'pot', 'pear', 'pillow', 'pencil', 'puppy'],
  n: ['net', 'nail', 'napkin', 'necklace', 'notebook', 'newspaper'],
  m: ['mug', 'mop', 'map', 'moon', 'milk', 'monkey', 'mitten'],
  d: ['duck', 'drum', 'door', 'doll', 'dice', 'desk'],
  g: ['gate', 'goggles', 'guitar', 'grape', 'garlic', 'goal'],
  c: ['cup', 'cap', 'can', 'cake', 'carrot', 'coat', 'comb'],
  k: ['kite', 'key', 'kettle', 'kitten', 'kiwi', 'kayak'],
  e: ['egg', 'elephant', 'envelope', 'engine'],
  r: ['rug', 'ring', 'rope', 'rocket', 'rake', 'rose'],
  h: ['hat', 'hammer', 'hook', 'horn', 'helmet', 'hose'],
  b: ['bag', 'bed', 'box', 'book', 'bus', 'banana', 'bell', 'bucket'],
  f: ['fan', 'fork', 'fig', 'feather', 'fence', 'flag'],
  l: ['lemon', 'lamp', 'lid', 'log', 'lion', 'leaf', 'ladder', 'lock']
};

// Everyday routines: steps that have a real order.
export const ROUTINES = {
  'wash-hands': {
    name: 'Washing hands',
    steps: [
      ['tap', 'Turn on the water'],
      ['soap', 'Rub on the soap'],
      ['towel', 'Dry your hands']
    ]
  },
  'brush-teeth': {
    name: 'Brushing teeth',
    steps: [
      ['toothpaste', 'Put on toothpaste'],
      ['toothbrush', 'Brush, brush, brush'],
      ['cup', 'Rinse with water']
    ]
  },
  'get-dressed': {
    name: 'Getting ready to go out',
    steps: [
      ['sock', 'Socks on'],
      ['shoe', 'Shoes on'],
      ['coat', 'Coat on']
    ]
  },
  breakfast: {
    name: 'Breakfast',
    steps: [
      ['bowl', 'Get a bowl'],
      ['cereal', 'Pour the cereal'],
      ['milk', 'Add the milk'],
      ['spoon', 'Eat with a spoon']
    ]
  },
  bedtime: {
    name: 'Bedtime',
    steps: [
      ['bathtub', 'Bath time'],
      ['pajamas', 'Pyjamas on'],
      ['storybook', 'A story'],
      ['bed', 'Sleep tight']
    ]
  },
  garden: {
    name: 'Growing a flower',
    steps: [
      ['seed', 'Plant a seed'],
      ['watering-can', 'Give it water'],
      ['flower', 'It grows!']
    ]
  },
  rain: {
    name: 'A rainy day',
    steps: [
      ['raincoat', 'Raincoat on'],
      ['rain-boot', 'Boots on'],
      ['umbrella', 'Open the umbrella']
    ]
  }
};

// Two groups to sort into. Each group: a name, a home picture and its members.
export const GROUPS = {
  food: {
    name: 'Food',
    home: 'basket',
    members: ['apple', 'banana', 'bread', 'cheese', 'carrot', 'orange', 'cookie', 'pear', 'tomato']
  },
  toys: {
    name: 'Toys',
    home: 'toy-box',
    members: ['ball', 'teddy-bear', 'toy-car', 'doll', 'kite', 'toy-train', 'puppet', 'balloon']
  },
  clothes: {
    name: 'Clothes',
    home: 'closet',
    members: ['sock', 'shoe', 'hat', 'coat', 'dress', 't-shirt', 'scarf', 'glove']
  },
  bathroom: {
    name: 'Bath time',
    home: 'bathtub',
    members: ['soap', 'towel', 'toothbrush', 'sponge', 'shampoo', 'washcloth']
  },
  kitchen: {
    name: 'Kitchen',
    home: 'cupboard',
    members: ['plate', 'bowl', 'spoon', 'fork', 'pan', 'kettle', 'mug']
  }
};

// I spy: what each thing is for.
export const CLUES = {
  cup: 'we drink from',
  book: 'we read',
  'teddy-bear': 'is soft to hug',
  clock: 'tells us the time',
  lamp: 'gives us light',
  ball: 'we kick and throw',
  apple: 'we can eat',
  umbrella: 'keeps us dry in the rain',
  toothbrush: 'cleans our teeth',
  spoon: 'we eat soup with',
  shoe: 'goes on our foot',
  key: 'opens a door',
  drum: 'makes a loud sound',
  pencil: 'we draw with',
  towel: 'dries us after a bath',
  hat: 'goes on our head'
};

export const PLACES = { in: 'in', on: 'on', under: 'under', next: 'next to' };

// Sound boxes: picture words split into their sounds (one box per sound, so "ship" has 3 boxes and
// "duck" has 3, although they have 4 letters). Only words whose letters are all taught are used.
export const SOUND_WORDS = {
  sun: ['s', 'u', 'n'],
  cup: ['c', 'u', 'p'],
  bed: ['b', 'e', 'd'],
  pen: ['p', 'e', 'n'],
  map: ['m', 'a', 'p'],
  hat: ['h', 'a', 't'],
  mug: ['m', 'u', 'g'],
  pin: ['p', 'i', 'n'],
  rug: ['r', 'u', 'g'],
  net: ['n', 'e', 't'],
  bus: ['b', 'u', 's'],
  jam: ['j', 'a', 'm'],
  pot: ['p', 'o', 't'],
  mop: ['m', 'o', 'p'],
  log: ['l', 'o', 'g'],
  ship: ['sh', 'i', 'p'],
  sock: ['s', 'o', 'ck'],
  duck: ['d', 'u', 'ck'],
  bell: ['b', 'e', 'll'],
  shell: ['sh', 'e', 'll'],
  drum: ['d', 'r', 'u', 'm'],
  flag: ['f', 'l', 'a', 'g'],
  lamp: ['l', 'a', 'm', 'p'],
  tent: ['t', 'e', 'n', 't'],
  desk: ['d', 'e', 's', 'k'],
  milk: ['m', 'i', 'l', 'k']
};

// Names, steps and clues in the app's language (the letter and sound lists stay English: the reading
// games that use them are offered in English only).
localize(ROUTINES, ['name', '#1']);
localize(GROUPS, ['name']);
localize(CLUES, Object.keys(CLUES));
localize(PLACES, Object.keys(PLACES));
