// The goal library. A goal is what a grown-up wants to practise; it names an activity template, the
// default targets (words, letters, routines…) and plain-language guidance. Professionals can change the
// targets for each child.
import { DECODABLE, LETTERS, ROUTINES, GROUPS, CLUES, PLACES } from './words.js';

export const AREAS = [
  { id: 'words', name: 'Words & understanding', colour: '#4f7fd1' },
  { id: 'talk', name: 'Asking & talking', colour: '#d9765b' },
  { id: 'think', name: 'Thinking & order', colour: '#7a9f4f' },
  { id: 'read', name: 'Letters & reading', colour: '#8c6bc4' },
  { id: 'focus', name: 'Attention & plans', colour: '#d1a23b' },
  { id: 'calm', name: 'Calm & body', colour: '#3f9e9a' },
  { id: 'numbers', name: 'Numbers & patterns', colour: '#c4613f' },
  { id: 'feel', name: 'Feelings & friends', colour: '#c4507f' }
];

const g = goal => ({ choices: 3, trials: 3, ...goal });

export const GOALS = [
  g({
    id: 'know-things',
    area: 'words',
    template: 'find',
    title: 'Knows everyday things',
    activity: 'Shopping',
    why: 'Finds a named object among others: understanding words (receptive vocabulary).',
    how: 'Say the word once, then wait. If the child is unsure, the help button shows the way, step by step.',
    away: 'At home, ask for the same things: “Can you give me the cup?”',
    targets: [
      'cup',
      'ball',
      'shoe',
      'apple',
      'spoon',
      'hat',
      'book',
      'sock',
      'teddy-bear',
      'banana',
      'toothbrush',
      'chair'
    ]
  }),
  g({
    id: 'know-food',
    area: 'words',
    template: 'find',
    title: 'Knows foods',
    activity: 'Shopping',
    why: 'Understands the names of everyday foods.',
    how: 'Name the food during snack time too. Offer real foods to touch and taste when it is safe.',
    away: 'Unpack the shopping together and name each food.',
    targets: [
      'apple',
      'banana',
      'bread',
      'cheese',
      'carrot',
      'egg',
      'orange',
      'milk',
      'cookie',
      'strawberry',
      'tomato',
      'pear'
    ]
  }),
  g({
    id: 'know-animals',
    area: 'words',
    template: 'find',
    title: 'Knows animals',
    activity: 'Toy shop',
    why: 'Understands the names of common animals (shown as soft toys).',
    how: 'Make the animal’s sound together after each find.',
    away: 'Find the same animals in a picture book or at the park.',
    targets: [
      'puppy',
      'kitten',
      'duck',
      'elephant',
      'monkey',
      'lion',
      'toy-cow',
      'toy-horse',
      'toy-sheep',
      'toy-frog'
    ]
  }),
  g({
    id: 'sort-groups',
    area: 'words',
    template: 'sort',
    title: 'Sorts things into groups',
    activity: 'Tidy up',
    why: 'Understands categories: food, toys, clothes, bath time, kitchen.',
    how: 'Name the group as each thing goes in: “Banana is food.”',
    away: 'Tidy toys and clothes into different boxes at home.',
    targets: ['food|toys', 'clothes|food', 'bathroom|kitchen', 'toys|clothes'],
    groups: GROUPS
  }),
  g({
    id: 'in-on-under',
    area: 'words',
    template: 'place',
    title: 'Understands in, on, under, next to',
    activity: 'Hide the toy',
    why: 'Follows an instruction with a position word.',
    how: 'Start with “in” and “on”. Add “under” and “next to” when those are easy.',
    away: 'Play hide-and-find with a teddy: “Put teddy under the table.”',
    targets: Object.keys(PLACES)
  }),
  g({
    id: 'ask-want',
    area: 'talk',
    template: 'ask',
    title: 'Asks for things: “I want …”',
    activity: 'Ask Teddy',
    why: 'Builds a two-symbol request, like on an AAC device: “I want” + a thing.',
    how: 'Model it first: tap “I want” and a toy while you say it. Any toy the child asks for is right.',
    away: 'Keep favourite things in sight but out of reach, and wait for a request (spoken, signed or pointed).',
    targets: ['ball', 'teddy-bear', 'toy-car', 'balloon', 'drum', 'apple', 'kite', 'puppet'],
    choices: 4
  }),
  g({
    id: 'ask-more',
    area: 'talk',
    template: 'ask',
    variant: 'more',
    title: 'Asks for “more”',
    activity: 'More blocks',
    why: 'Uses “more” to keep a game going, one of the most useful early words.',
    how: 'Pause the game and wait. Model “more” on the board while you say it.',
    away: 'At snack time, give a little and wait for “more”.',
    targets: ['building-block', 'ball', 'apple', 'balloon'],
    choices: 3
  }),
  g({
    id: 'routines',
    area: 'think',
    template: 'sequence',
    title: 'Puts a routine in order',
    activity: 'What comes next',
    why: 'Understands the order of everyday routines (first, next, last).',
    how: 'Say the steps with “first … then …”. Use the same words at home.',
    away: 'Take photos of a real routine and put them in order together.',
    targets: Object.keys(ROUTINES),
    routines: ROUTINES
  }),
  g({
    id: 'spy-clues',
    area: 'think',
    template: 'spy',
    title: 'Finds things from a clue',
    activity: 'I spy',
    why: 'Understands what things are for (“something we drink from”).',
    how: 'Give the clue, wait, then the help button shows a picture.',
    away: 'Play I spy at home: “I spy something we sit on.”',
    targets: Object.keys(CLUES),
    clues: CLUES
  }),
  g({
    id: 'letters',
    area: 'read',
    template: 'find',
    variant: 'letter',
    title: 'Knows letters',
    activity: 'Letter shop',
    why: 'Finds a letter by its name, with a picture word to help (s, like sun).',
    how: 'Choose the letters already taught in Settings. Say the letter’s sound as well as its name.',
    away: 'Find the same letters on signs and packets.',
    targets: null, // the taught letters
    letters: LETTERS
  }),
  g({
    id: 'build-words',
    area: 'read',
    template: 'build',
    title: 'Builds short words',
    activity: 'Word builder',
    why: 'Puts letters in order to make a short word (sounding out and spelling).',
    how: 'Only words made of taught letters are used. Say each sound as a letter goes in, then blend.',
    away: 'Make the same words with magnetic letters on the fridge.',
    targets: null, // decodable words from the taught letters
    words: DECODABLE
  }),
  g({
    id: 'remember-plan',
    area: 'focus',
    template: 'sequence',
    variant: 'memory',
    title: 'Remembers a short plan',
    activity: 'Remember',
    why: 'Holds a short picture plan in mind and follows it (working memory and planning).',
    how: 'Look at the plan together and say it. It hides when the child starts; “peek” is always allowed.',
    away: 'Give a two-step job with a picture plan: “Shoes, then coat.”',
    targets: ['2', '3'],
    pool: ['cup', 'ball', 'book', 'apple', 'shoe', 'hat', 'spoon', 'teddy-bear', 'sock', 'banana']
  }),
  g({
    id: 'calm-breathe',
    area: 'calm',
    template: 'calm',
    title: 'Calms down with the breathing flower',
    activity: 'Breathe',
    why: 'Practises a slow, comfortable breath with a picture to follow.',
    how: 'Breathe with the child. Stop if it feels uncomfortable; watching is fine too.',
    away: 'Use the same “smell the flower, blow the candle” breath before a hard moment.',
    targets: ['flower'],
    trials: 1
  }),
  g({
    id: 'calm-choose',
    area: 'calm',
    template: 'calm',
    variant: 'choose',
    title: 'Chooses what helps me feel calm',
    activity: 'My calm choice',
    why: 'Tells a grown-up what helps when feelings are big.',
    how: 'Offer the chosen thing for real when you can.',
    away: 'Keep a small calm-choice card on the fridge.',
    targets: ['choose'],
    trials: 1
  })
];

GOALS.push(
  g({
    id: 'count-5',
    area: 'numbers',
    template: 'count',
    title: 'Counts things to 5',
    activity: 'Count for Teddy',
    why: 'Gives an exact number of things: counting with one number for each thing.',
    how: 'Count out loud together as each thing goes on the plate, touching each one. The last number says how many.',
    away: 'Lay the table together: “We need 3 spoons.”',
    targets: ['1', '2', '3', '4', '5'],
    things: [
      'apple',
      'strawberry',
      'cookie',
      'ball',
      'building-block',
      'orange',
      'carrot',
      'cupcake',
      'duck',
      'egg'
    ]
  }),
  g({
    id: 'count-10',
    area: 'numbers',
    template: 'count',
    title: 'Counts things to 10',
    activity: 'Count for Teddy',
    why: 'Counts larger groups accurately, up to 10.',
    how: 'Move each thing as you count it, so nothing is counted twice.',
    away: 'Count stairs, buttons or grapes together.',
    targets: ['6', '7', '8', '9', '10'],
    things: [
      'apple',
      'strawberry',
      'cookie',
      'ball',
      'building-block',
      'orange',
      'carrot',
      'cupcake',
      'duck',
      'egg'
    ]
  }),
  g({
    id: 'patterns',
    area: 'numbers',
    template: 'pattern',
    title: 'Continues a pattern',
    activity: 'Bead patterns',
    why: 'Sees what repeats and what comes next (early maths and reasoning).',
    how: 'Say the pattern out loud with a rhythm: “red, blue, red, blue…”. Clap it together.',
    away: 'Make bead strings, or patterns with spoons and forks on the table.',
    targets: ['AB', 'AAB', 'ABB', 'ABC']
  }),
  g({
    id: 'pairs',
    area: 'focus',
    template: 'pairs',
    title: 'Remembers where things are',
    activity: 'Memory pairs',
    why: 'Turns cards to find pairs: visual memory, attention and taking it step by step.',
    how: 'Start with 2 or 3 pairs. Name each picture as it turns over.',
    away: 'Play pairs with real socks or shoes.',
    targets: ['2', '3', '4', '6'],
    pool: [
      'apple',
      'ball',
      'cup',
      'duck',
      'teddy-bear',
      'banana',
      'hat',
      'drum',
      'flower',
      'star',
      'moon',
      'balloon'
    ]
  }),
  g({
    id: 'feelings',
    area: 'feel',
    template: 'feel',
    title: 'Knows feelings',
    activity: 'How do they feel?',
    why: 'Recognises happy, sad, angry, scared and surprised from a face and a little story, and learns what helps.',
    how: 'Make the face together in a mirror. Talk about a time you felt that way too.',
    away: 'Name feelings in the moment: “You look angry. The tower fell down.”',
    targets: ['happy', 'sad', 'angry', 'scared', 'surprised']
  }),
  g({
    id: 'catch-names',
    area: 'feel',
    template: 'catch',
    title: 'Plays catch with friends: names',
    activity: 'Catch!',
    why: 'Listens for a friend’s name and throws the ball to them (listening, turn-taking).',
    how: 'Play the same game with a real soft ball: say a name, then throw.',
    away: 'Roll a ball back and forth, saying “my turn, your turn”.',
    targets: ['leo', 'mia', 'sam', 'ava', 'noah', 'zara', 'ben', 'lily']
  }),
  g({
    id: 'catch-clues',
    area: 'feel',
    template: 'catch',
    variant: 'clue',
    title: 'Knows how friends are different',
    activity: 'Catch!',
    why: 'Finds a friend from a clue about them (“who uses a walker”): listening and learning about difference.',
    how: 'Talk about what each thing helps with: the cane helps Ben find the way, the tablet helps Mia talk.',
    away: 'Notice glasses, wheelchairs and hearing aids out and about, and talk about how they help.',
    targets: ['leo', 'mia', 'sam', 'ava', 'noah', 'zara', 'ben', 'lily']
  })
);

export const goalById = id => GOALS.find(goal => goal.id === id);
export const STARTER_GOALS = ['know-things', 'sort-groups', 'ask-want', 'routines'];

/** The targets for a child's goal: their own list, or the defaults (letters and words follow what is taught). */
export function targetsFor(goal, entry, child) {
  if (entry?.targets?.length) return entry.targets;
  if (goal.id === 'letters') return goal.letters.filter(l => child.taught.includes(l));
  if (goal.id === 'build-words') return goal.words.filter(w => [...w].every(l => child.taught.includes(l)));
  return goal.targets;
}
