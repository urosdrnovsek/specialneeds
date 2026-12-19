// The goal library. A goal is what a grown-up wants to practise; it names an activity template, the
// default targets (words, letters, routines…) and plain-language guidance. Professionals can change the
// targets for each child.
import { bandOf } from '../core/age.js';
import { english, localize } from '../core/i18n.js';
import { BAND_GOALS } from './bandgoals.js';
import { FIRST_SOUNDS, DECODABLE, LETTERS, ROUTINES, GROUPS, CLUES, PLACES, SOUND_WORDS } from './words.js';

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
    evidence:
      'Teaching word meanings directly, with pictures, real things and repeated chances to use them, helps young children learn words (Marulis & Neuman, 2010, a review of 67 studies). The words still need to be used in everyday life.',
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
      'key'
    ]
  }),
  g({
    id: 'know-food',
    area: 'words',
    template: 'find',
    title: 'Knows foods',
    activity: 'Food shopping',
    why: 'Understands the names of everyday foods.',
    how: 'Name the food during snack time too. Offer real foods to touch and taste when it is safe.',
    away: 'Unpack the shopping together and name each food.',
    evidence:
      'Teaching word meanings directly, with pictures and real things, helps young children learn words (Marulis & Neuman, 2010). Name the real foods at snack time too.',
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
    evidence:
      'Teaching word meanings directly, with pictures and repeated use, helps young children learn words (Marulis & Neuman, 2010).',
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
    evidence:
      'Talking about what things are for and which group they belong to is a common part of vocabulary teaching; there is no study of this game itself.',
    targets: ['food|toys', 'clothes|food', 'bathroom|kitchen', 'toys|clothes'],
    groups: GROUPS
  }),
  g({
    id: 'in-on-under',
    area: 'words',
    template: 'place',
    trials: 5,
    title: 'Understands in, on, under, next to',
    activity: 'Hide the toy',
    why: 'Follows an instruction with a position word.',
    how: 'Start with “in” and “on”. Add “under” and “next to” when those are easy.',
    away: 'Play hide-and-find with a teddy: “Put teddy under the table.”',
    evidence:
      'Position words are often taught to children with language difficulties, but the research on how best to teach them is limited and indirect. Act them out with real toys too.',
    targets: Object.keys(PLACES)
  }),
  g({
    id: 'ask-want',
    area: 'talk',
    template: 'ask',
    title: 'Asks for things: “I want …”',
    activity: 'Ask Teddy',
    why: 'Builds a two-symbol request, like on an AAC device: “I want” + a thing. The toy the child asks for is the toy they get to play with, so asking has a real result. Once, Teddy gives the wrong toy, and the child practises saying “No, I want …”.',
    how: 'Model it first: tap “I want” and a toy while you say it. Any toy the child asks for is right. If Teddy gives the wrong toy, either answer is fine: “No” fixes it, “Yes” keeps it.',
    away: 'Keep favourite things in sight but out of reach, and wait for a request (spoken, signed or pointed).',
    evidence:
      'Grown-ups modelling on the child’s own picture board or device while they talk (aided language modelling) helps children use and understand symbols (Biggs et al., 2018; Sennott et al., 2016). Use the child’s real AAC system for real requests.',
    targets: ['ball', 'teddy-bear', 'toy-car', 'balloon', 'drum', 'apple', 'kite', 'puppet'],
    choices: 4
  }),
  g({
    id: 'ask-more',
    area: 'talk',
    template: 'ask',
    variant: 'more',
    title: 'Asks for “more”',
    activity: 'More, more, more!',
    why: 'Uses “more” to keep a game going, one of the most useful early words. Each “more” adds a block, a balloon or an apple until it is full, then the child knocks the tower down, lets Teddy float up or gives the apples away.',
    how: 'Pause the game and wait. Model “more” on the board while you say it. Wait a few seconds before helping.',
    away: 'At snack time, give a little and wait for “more”.',
    evidence:
      'Aided language modelling (pointing to symbols while you talk) helps children learn to use them (Sennott et al., 2016). Use the child’s real AAC system in real play.',
    targets: ['building-block', 'balloon', 'apple'],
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
    evidence:
      'Visual schedules and other visual supports are an established evidence-based practice for autistic children (NCAEP, 2020). The real routine at home or school matters more than the game.',
    targets: Object.keys(ROUTINES),
    routines: ROUTINES
  }),
  g({
    id: 'change-of-plan',
    area: 'think',
    template: 'changeplan',
    title: 'Understands a change of plan: what changed, what stays the same, what to choose',
    activity: 'Change of Plan',
    why: 'For a child who uses a picture schedule. The usual plan sits beside the teacher’s board for today. The child finds what changed (the library is closed, it is raining, music is cancelled…), sees that everything else stays the same, and changes their own plan to match: an activity that moved goes to its new room (it is kept, not lost), one that swapped places swaps, and one that is cancelled goes into “Not today” while the child chooses what to do instead. At any time the child can ask “Where do I go?” or say “I need a minute”.',
    how: 'In Goals, choose the change that is really happening today (for example Library closed), and play it with the child shortly before the change, then use their real schedule. Point to the two rows that differ and say “Different.” Point to the others and say “Same.” Answer “Where do I go?” every time it is asked, and honour “I need a minute”.',
    away: 'When something changes at home or school, show it on the real picture schedule: cross out or move the card, keep what stays the same, and offer a choice where there is one. Do it before the change, not during it.',
    evidence:
      'Visual supports, including picture schedules, are an established evidence-based practice for autistic children and young people (Hume et al., 2021, the NCAEP review). Preparing for a change with the schedule is a common use of them. We know of no trial of this game, and the app cannot tell how a child copes with a real change: it keeps which change was practised.',
    targets: ['library', 'rain', 'show', 'picnic', 'swap', 'music'],
    trials: 2
  }),
  g({
    id: 'spy-clues',
    area: 'think',
    template: 'spy',
    trials: 5,
    title: 'Finds things from a clue',
    activity: 'I spy',
    why: 'Understands what things are for (“something we drink from”).',
    how: 'Give the clue, wait, then the help button shows a picture.',
    away: 'Play I spy at home: “I spy something we sit on.”',
    evidence:
      'Talking about what things are for builds word knowledge (Marulis & Neuman, 2010); there is no study of this game itself.',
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
    evidence:
      'Knowing letters and their sounds is one of the strongest early predictors of reading, and systematic phonics teaching helps (National Reading Panel, 2000).',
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
    evidence:
      'Systematic phonics, including building words from letter sounds, helps children learn to read and spell (National Reading Panel, 2000). Use it alongside a full reading programme.',
    targets: null, // decodable words from the taught letters
    words: DECODABLE
  }),
  g({
    id: 'word-detective',
    area: 'read',
    template: 'worddetective',
    trials: 3,
    title: 'Builds a word from its sounds, reads it, and shows what it means',
    activity: 'Word Detective',
    why: 'For an early reader who needs clear practice linking sounds to letters and blending them. Teddy’s clue is in code: a picture for each sound (🍎 for “a”). The child builds the word with letter tiles, touches each letter to say its sound and slides along the arrow to blend it, then uses the word: Teddy is stuck, and the child gives him the thing the word names (a map, to find the way), from things whose words differ by one sound. On the next turn one sound changes (map → mat → hat), so the child changes just that letter.',
    how: 'In Settings, tick only the letters your child has already been taught: only those are used, in the words and the spare tiles. Say each sound as a letter goes in, and blend with them as they slide. The grown-up page shows two things apart: built the word without a wrong letter, and chose what it means first time. They are different achievements.',
    away: 'Make the same words with magnetic letters, then change one letter: “map … now make it mat.” Read the word, then use the real thing: find the map, put on the hat.',
    evidence:
      'Teaching children to link sounds with letters, to blend them, and to read words in use is recommended with strong evidence in the What Works Clearinghouse foundational reading guide (Foorman et al., 2016). Building words that change one sound at a time is a common way to practise this. We know of no trial of this game, and taps on a screen are not a reading test: the app keeps what happened, and the grown-up judges the reading.',
    targets: [
      'map',
      'net',
      'cap',
      'pen',
      'fan',
      'log',
      'rug',
      'box',
      'pot',
      'bed',
      'jam',
      'tub',
      'lid',
      'bus',
      'nest',
      'lamp',
      'tent',
      'drum',
      'flag',
      'frog',
      'crab'
    ]
  }),
  g({
    id: 'remember-plan',
    area: 'focus',
    template: 'follow',
    title: 'Remembers and follows instructions',
    activity: 'Teddy says',
    why: 'Listens to an instruction with 1, 2 or 3 steps, keeps it in mind and does it in order (working memory for classroom instructions).',
    how: 'Say the instruction once, then wait. Start with 1 or 2 steps. If the child is stuck, the help button shows the steps as pictures, then shows the way.',
    away: 'Give real two-step jobs and show them while you say them: “Put your cup in the sink, then get your shoes.”',
    evidence:
      'Children remember spoken instructions better when they carry them out or see them shown (Waterman et al., 2017). Computer memory training improves the trained game but has not been shown to improve following instructions in class (Gathercole et al., 2019; Cortese et al., 2015), so practise with real classroom instructions too.',
    targets: ['1', '2', '3']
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
    evidence:
      'Slow breathing can lower stress in the moment, but studies show short-term effects only and mixed results for children. Never insist; watching is fine.',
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
    why: 'Tells a grown-up what helps when feelings are big. Something hard happens to Teddy; the child chooses what would help, gives it to Teddy, and breathes slowly with Teddy until Teddy’s feeling meter is back to calm.',
    how: 'Any choice is fine: talk about what helps the child. Breathe along slowly. Offer the chosen thing for real when you can.',
    away: 'Keep a small calm-choice card on the fridge.',
    evidence:
      'Visual supports help children communicate and cope (NCAEP, 2020). A chosen calm item only helps if it is really available when feelings are big.',
    targets: ['choose'],
    trials: 2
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
    evidence:
      'Counting games that practise one number for each thing and “the last number says how many” are part of early maths programmes such as Building Blocks, which improved maths in trials (Clements & Sarama, 2008).',
    targets: ['1', '2', '3', '4', '5'],
    bands: { '5-8': ['3+2', '4+3', '5+2', '2+4', '6+3'], '8-12': ['8+5', '9+4', '7+6', '6+7', '11+5'] },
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
    activity: 'Count to 10',
    why: 'Counts larger groups accurately, up to 10.',
    how: 'Move each thing as you count it, so nothing is counted twice.',
    away: 'Count stairs, buttons or grapes together.',
    evidence:
      'Counting practice is part of early maths programmes such as Building Blocks, which improved maths in trials (Clements & Sarama, 2008).',
    targets: ['6', '7', '8', '9', '10'],
    bands: { '5-8': ['5+4', '6+4', '7+3', '4+5', '8+4'], '8-12': ['12+5', '9+8', '14+4', '11+7', '10+9'] },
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
    evidence:
      'Pattern activities are part of early maths programmes such as Building Blocks (Clements & Sarama, 2008); there is no study of this game itself.',
    targets: ['AB', 'AAB', 'ABB', 'ABC'],
    bands: { '5-8': ['ABB', 'ABC', 'AABB', 'ABBC'], '8-12': ['ABCD', 'AABBC', 'ABCB', 'AABC'] }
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
    evidence:
      'Memory games make children better at memory games; studies of memory and attention training show little improvement in schoolwork or attention in class (Cortese et al., 2015). Play it for fun and turn-taking.',
    targets: ['2', '3', '4', '6'],
    bands: { '5-8': ['4', '5', '6'], '8-12': ['6', '7', '8'] },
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
    evidence:
      'Teaching children to recognise feelings improves recognising feelings in pictures, but it carries over to real life only a little (review, 2022). Talk about real feelings when they happen.',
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
    evidence:
      'A listening and turn-taking game; there is no study of this game itself. Play it with a real ball too.',
    targets: ['leo', 'mia', 'sam', 'ava', 'noah', 'zara', 'ben', 'lily']
  }),
  g({
    id: 'catch-clues',
    area: 'feel',
    template: 'catch',
    variant: 'clue',
    title: 'Knows how friends are different',
    activity: 'Catch the clue',
    why: 'Finds a friend from a clue about them (“who uses a walker”): listening and learning about difference.',
    how: 'Talk about what each thing helps with: the cane helps Ben find the way, the tablet helps Mia talk.',
    away: 'Notice glasses, wheelchairs and hearing aids out and about, and talk about how they help.',
    evidence:
      'A game for talking about difference and the aids friends use; there is no study of this game itself.',
    targets: ['leo', 'mia', 'sam', 'ava', 'noah', 'zara', 'ben', 'lily']
  })
);

GOALS.push(
  g({
    id: 'spot-diff',
    area: 'focus',
    template: 'spot',
    title: 'Compares carefully, place by place',
    activity: 'Spot the difference',
    why: 'Finds what has gone or changed between two pictures of Teddy’s shelves, checking one place at a time (careful looking and comparing). Later rounds have more differences.',
    how: 'Teach the strategy out loud: “Left, then right. Same? Next place.” Point along each shelf together. Praise careful checking, not speed. There is no timer.',
    away: 'Copy a short line of letters or a drawing, then check it place by place against the original.',
    evidence:
      'Spot-the-difference practises careful visual comparison. Attention games on their own mostly improve the game itself, not attention in class (Cortese et al., 2015); the useful part to carry into class is the checking routine, as in self-monitoring, which improves on-task behaviour for many children with attention difficulties (Bruhn et al., 2020 review).',
    targets: ['2', '3', '4'],
    trials: 3
  }),
  g({
    id: 'star-grid',
    area: 'focus',
    template: 'grid',
    title: 'Holds a picture in mind',
    activity: 'Remember the pattern',
    why: 'Looks at where the stars are for as long as needed, hides them, then puts them back (visual memory, and using a strategy such as naming the places). Later rounds have more stars and a bigger grid.',
    how: 'Before hiding, help the child say where the stars are (“top corner, middle, bottom”): naming helps remembering. The child chooses when to hide; there is no timer.',
    away: 'Hide 3 toys under cups and ask where each one is; or copy a short pattern of blocks from memory.',
    evidence:
      'Memory games like this improve the game itself; reviews find little or no transfer to attention or school work (Melby-Lervåg & Hulme, 2013; Cortese et al., 2015). Use it as a short, enjoyable practice of a strategy (naming where things are), not as a treatment.',
    targets: ['3', '4', '5'],
    trials: 3
  }),
  g({
    id: 'star-hunt',
    area: 'focus',
    template: 'hunt',
    title: 'Looks carefully and checks',
    activity: 'Star hunt',
    why: 'Finds every matching picture among look-alikes, then checks row by row before saying “finished” (careful looking and checking your own work).',
    how: 'Teach the check: “Did I look at every row?” Say it together. Praise the checking, not speed. There is no timer.',
    away: 'Use the same check on worksheets: point along each row before saying “finished”.',
    evidence:
      'Teaching children to check and record their own work (self-monitoring) improves on-task behaviour in class for many children with attention difficulties (Bruhn et al., 2020 review). Attention games on their own mostly improve the game itself, not attention in class (Cortese et al., 2015), so use the checking routine in real class work.',
    targets: ['9', '12', '16'],
    trials: 2
  }),
  g({
    id: 'pack-bag',
    area: 'focus',
    template: 'pack',
    title: 'Uses a checklist to get ready',
    activity: 'Pack my bag',
    why: 'Follows a picture checklist to pack for a trip, leaves out what is not needed, and checks the list before closing the bag (planning and organising).',
    how: 'Point to each picture on the list and say it. If the child closes the bag too soon, the game checks the list with them.',
    away: 'Make a real picture checklist for the school bag and check it together each evening.',
    evidence:
      'Visual supports such as picture checklists and schedules are an established evidence-based practice for autistic children (NCAEP, 2020). Checklists and self-management help organisation in class for children with attention difficulties; results are modest and depend on using them every day.',
    targets: ['school', 'swim', 'rain', 'picnic', 'snow', 'art'],
    trials: 2
  }),
  g({
    id: 'number-track',
    area: 'numbers',
    template: 'track',
    title: 'Counts on along a number track',
    activity: 'Number track',
    why: 'Plays a board game on a straight, numbered track: spin, move on and say the numbers on the squares (number order and size). Ages 3–5 race to 5 or 10 with a 1 or 2 spinner. Ages 5–8 race from 10 to 20 or 20 to 30 with a 1 to 3 spinner. Ages 8–12 race across zero (minus 5 to 5) or along tenths (0 to 1).',
    how: 'Say the numbers on the squares as the counter moves (“5, 6”, or “minus 1, 0, 1”, or “0.4, 0.5”), not “1, 2”. Play it as a real board game when you can.',
    away: 'Play snakes and ladders, or draw a track with chalk and hop along it: 1 to 10, 10 to 20, minus 5 to 5, or 0 to 1 in tenths.',
    evidence:
      'Playing a linear number board game for a few short sessions improved preschool children’s number line estimates, counting on and number comparison (Ramani & Siegler, 2008). Effects were measured soon after playing. The older tracks (teens, across zero, tenths) use the same design for older numbers; they have not been tested in their own trials.',
    targets: ['5', '10'],
    bands: { '5-8': ['20', '30'], '8-12': ['zero', 'tenths'] },
    trials: 1
  }),
  g({
    id: 'first-sounds',
    area: 'read',
    template: 'sounds',
    title: 'Hears the first sound in a word',
    activity: 'Sound match',
    why: 'Matches pictures that start with the same sound, with the letter in sight (s, like sun: sock).',
    how: 'Say the words slowly and stretch the first sound: “sss-un, sss-ock”. Only the letters already taught are used.',
    away: 'Play “I spy something that starts with sss” at home, with the letter written down.',
    evidence:
      'Teaching children to hear sounds in words, especially together with letters, helps early reading and spelling (National Reading Panel, 2000). It works best in short, regular sessions as part of a full reading programme.',
    targets: null, // the taught letters that have pictures
    trials: 3
  }),
  g({
    id: 'social-words',
    area: 'feel',
    template: 'social',
    title: 'Knows what to say to friends',
    activity: 'What could I say?',
    why: 'Chooses what to say in a playground moment (joining in, waiting for a turn, saying sorry) and sees how the friend feels.',
    how: 'Read the story together. Talk about the friend’s face after each choice. Then practise the same words in real play.',
    away: 'Before playtime, choose one sentence to try (“Can I play too?”), then talk about how it went.',
    evidence:
      'Social narratives and social skills training are established evidence-based practices for autistic children (NCAEP, 2020). Skills learned on a screen do not carry over to the playground by themselves, so practise them in real play with a grown-up nearby.',
    targets: ['join', 'turn', 'fall', 'drawing', 'bump'],
    bands: {
      '5-8': ['join', 'fall', 'bump', 'lose', 'rules', 'drawing'],
      '8-12': ['lose', 'rules', 'newkid', 'group', 'fall', 'bump']
    }
  }),
  g({
    id: 'move-plan',
    area: 'calm',
    template: 'move',
    title: 'Plans a movement, does it and checks',
    activity: 'Plan it, do it',
    why: 'Learns a real movement (throwing, balancing, jumping, catching, zipping a coat) with Goal, Plan, Do, Check: build the plan, do it for real while saying each step, then check and change the plan if it was tricky.',
    how: 'Have the things ready (a beanbag and a box, a soft ball, a coat). Stay close and do the moves together. The app cannot see the movement: “I did it” is the child’s own check, so watch and talk about it.',
    away: 'Use the same four words for any hard everyday task: “What’s the goal? What’s the plan? Do it. Check: did it work?”',
    evidence:
      'For children with coordination difficulties (DCD), practising the real task with a goal–plan–do–check strategy (CO-OP) and other task-oriented approaches are recommended over general exercises (international DCD recommendations; Blank et al., 2019). The real practice happens away from the screen; the game only guides it.',
    targets: ['throw', 'balance', 'jump', 'catch', 'coat'],
    trials: 2
  }),
  g({
    id: 'ask-help',
    area: 'talk',
    template: 'help',
    title: 'Asks for help instead of getting upset',
    activity: 'I need help',
    why: 'Something the child wants is stuck (a jar lid, a high shelf, a stuck zip). The child tries, finds it stuck, and gives Teddy the “Help please” card. Teddy helps right away.',
    how: 'Have a real “help” card or sign ready too. In daily life, set up small stuck moments on purpose and help quickly when the child asks, in any way (card, sign, word or device).',
    away: 'When the child gets upset at a stuck thing, calmly show the help sign, wait a moment for them to use it, and then help straight away.',
    evidence:
      'Teaching a child a quick, easy way to ask for help or a break instead of getting upset (functional communication training) is one of the best-supported practices for autistic children and children with challenging behaviour (NCAEP review, Hume et al., 2021). The asking has to work in real life every time.',
    targets: ['jar', 'shelf', 'zip', 'bottle', 'paint']
  }),
  g({
    id: 'ask-clarify',
    area: 'talk',
    template: 'clarify',
    title: 'Notices when a message is unclear and asks (say it again, which one, what is that)',
    activity: 'I didn’t understand',
    why: 'Teddy is cooking and asks the child to pass him things. Sometimes he mumbles, sometimes there are two of what he asks for, and sometimes he uses a word the child may not know. The child notices, asks (“Say it again”, “Which one?”, “What is that?”) and then passes the right thing. When Teddy is clear, the child just passes it.',
    how: 'Before playing, practise the three questions with real objects: mumble a word on purpose, ask for “the cup” when there are two, or use a new word. Praise the question itself, not only the right answer.',
    away: 'In everyday talk, now and then give an unclear message on purpose (too quiet, “which one?”, a new word) and wait. When your child asks, answer warmly and straight away. In class, agree with the teacher a simple way for the child to ask (a card or a word) and that asking is always welcome.',
    evidence:
      'Children with language difficulties often do not notice when they have not understood, or do not ask. Teaching them to spot unclear messages and ask for clarification has been shown to work in small studies (Dollaghan & Kaston, 1986), and it is a common part of speech and language therapy. The evidence base is small: watch whether your child asks in real situations.',
    targets: ['pancakes', 'salad', 'cookies'],
    trials: 2
  }),
  g({
    id: 'ask-break',
    area: 'talk',
    template: 'breakcard',
    title: 'Asks for a break instead of getting upset, then comes back',
    activity: 'I need a break',
    why: 'Something gets too much for Teddy (loud music, a long puzzle, a noisy lunch hall). The child gives Teddy the “Break please” card, takes him to the quiet corner, chooses what helps him rest and breathes with him until he is calm. Then the break is over: the child brings Teddy back and they finish what he was doing.',
    how: 'Have a real “break” card or sign ready too, and a quiet place the child knows. Agree what a break looks like (where, what helps, how they know it is over) and practise it when the child is calm, not only when things are already too much.',
    away: 'When you see signs that something is getting too much, show the break card and wait a moment for the child to use it. Honour every request: give the break straight away, keep it short and calm, then come back together to a small, easy part of the task.',
    evidence:
      'Teaching a quick, easy way to ask for a break instead of becoming upset, and honouring it every time, is functional communication training, one of the best-supported practices for autistic children and children with behaviour that challenges (NCAEP review, Hume et al., 2021; Tiger, Hanley & Bruzek, 2008). Coming back to the task after the break matters as much as the asking.',
    targets: ['music', 'puzzle', 'lunch', 'writing', 'shop'],
    trials: 2
  }),
  g({
    id: 'story-time',
    area: 'words',
    template: 'story',
    title: 'Shares a picture book and talks about it',
    activity: 'Story time',
    why: 'A short picture book read together. On each page the child answers a question with a picture, guesses what happens next, or talks about their own life.',
    how: 'Read the words aloud (or let the voice read). After the child answers, add a little more: “Yes, a duck! The duck is swimming.” Wait for the child; then praise and repeat what they said.',
    away: 'With any book: ask “What’s that?”, “What happens next?” and “Have you done that?”, and add a few words to each answer.',
    evidence:
      'Shared reading where the grown-up asks questions, expands answers and lets the child do more of the talking (dialogic reading) improves young children’s spoken vocabulary, less so for children at greatest risk (National Early Literacy Panel, 2008; Mol et al., 2008). The talk with the grown-up is the active part.',
    targets: ['rain', 'picnic', 'birthday', 'bedtime', 'beach'],
    trials: 1
  }),
  g({
    id: 'watch-do',
    area: 'calm',
    template: 'model',
    title: 'Watches a routine step by step, then does it',
    activity: 'Watch and do',
    why: 'Teddy shows an everyday routine (washing hands, brushing teeth, getting ready to go out, setting the table) one step at a time. Then the child does it for real and moves each card into the Done row.',
    how: 'Do the “Watch” part on the screen, then go to the sink, the door or the table and do the routine. Keep the device nearby so the child can tick off each step after doing it.',
    away: 'Film yourself or the child doing a routine in short steps on your phone and watch it together before trying it.',
    evidence:
      'Video modelling (watching someone do a skill, then doing it) is an evidence-based practice for autistic children (NCAEP review, Hume et al., 2021). This game models with pictures, step by step, rather than with video; a short video of the real routine can be even better.',
    targets: ['wash', 'teeth', 'out', 'table'],
    trials: 2
  }),
  g({
    id: 'ten-frame',
    area: 'numbers',
    template: 'tenframe',
    title: 'Makes 10 on a ten-frame',
    activity: 'Ten-frame',
    why: 'Put a number of red counters in the ten-frame, check, fill the rest with blue, and find how many more make 10: “7 and 3 make 10.”',
    how: 'Count out loud together as each counter goes in. Point out the full row of five: “That’s 5, and 2 more is 7.” Use a real egg box or ice-cube tray as a ten-frame too.',
    away: 'Make 10 with real things: 6 spoons on the table, how many more for 10?',
    evidence:
      'Early maths programmes that teach seeing amounts in structured patterns (such as five- and ten-frames) and part–whole relations have good trial evidence for young children, including those at risk of maths difficulties (Building Blocks; Jordan et al., 2012).',
    targets: ['3', '4', '5', '6', '7', '8', '9']
  }),
  g({
    id: 'tell-my-day',
    area: 'talk',
    template: 'myday',
    title: 'Tells someone about something that really happened',
    activity: 'Tell Me About My Day',
    why: 'A personal story. The child chooses something that really happened today (the playground, lunch, a bus ride…) and builds the story with picture cards in a story strip: who was there, what happened and, from age 5, how it ended. Then they tell the whole story, pointing to each picture in turn. A friend who was not there asks one follow-up question, and the child answers with a card or in their own way: speech, signing, pointing or their communication aid. Every story is the child’s own, so no answer is wrong.',
    how: 'Tell a short story of your own first with the same three cards (“I was at the shop with Grandma. I dropped the eggs. In the end, we laughed.”). Choose an event your child really did today; you can add a photo of the real place to each event in Goals. While they tell, wait and point to the next picture rather than telling it for them. The listener should be someone who missed it.',
    away: 'At home time or tea time, ask someone who was not there to listen. Let your child show two or three photos or drawings from the day and tell who was there, what happened and how it ended. The listener asks one question.',
    evidence:
      'For school-age pupils who can name things but find it hard to tell a connected account, narrative intervention with adult modelling, a visual story structure and chances to tell whole stories has the best support (reviews of school-age narrative intervention, e.g. Favot, Carter & Stephenson, 2021). Personal stories are a common target in these programmes. We know of no trial of this game. The app cannot hear the story; it keeps which event was told, not how well.',
    targets: ['slide', 'sandwich', 'bus', 'cake', 'paint', 'book', 'bicycle', 'bucket'],
    trials: 2
  }),
  g({
    id: 'story-retell',
    area: 'talk',
    template: 'retell',
    title: 'Retells a story: who, where, problem, ending',
    activity: 'Tell the story',
    why: 'Listen to a short story told in five picture cards, put each card in the story map (who, where, problem, what they did, ending) and then tell the story to the grown-up.',
    how: 'Read each card aloud. During the retell, point to the cards in order and let the child use their own words. Help with “What was the problem?” rather than telling it for them.',
    away: 'After a trip or a day at school, tell it with the same five questions: who, where, what went wrong, what did you do, how did it end?',
    evidence:
      'Teaching story structure with visual story-grammar cards and practising retelling (narrative intervention) is promising for children with language disorders, but the evidence is still emerging (Petersen, 2011). The retelling is done to a person, not to the device.',
    targets: ['kite', 'sock', 'hat', 'cake', 'bus'],
    trials: 1
  }),
  g({
    id: 'sound-boxes',
    area: 'read',
    template: 'soundbox',
    title: 'Hears each sound in a word, then spells it',
    activity: 'Sound boxes',
    why: 'One box for each sound in a picture word. First push a counter into a box for each sound while saying it (“s … u … n”), then put the letters in the boxes.',
    how: 'Say the word slowly, stretching each sound, and push a counter for each one together. Some words have letters that go together for one sound (“sh”, “ck”, “ll”). Only words with taught letters are used.',
    away: 'Use three cups or squares on paper and some coins to push for the sounds in words at home.',
    evidence:
      'Teaching children to split words into their sounds, especially together with letters (for example with Elkonin sound boxes), helps early reading and spelling (National Reading Panel, 2000). It works best in short, regular sessions as part of a full reading programme.',
    targets: null // words with taught letters
  }),
  g({
    id: 'feelings-scale',
    area: 'feel',
    template: 'thermo',
    title: 'Rates how big a feeling is and picks what helps',
    activity: 'Feelings thermometer',
    why: 'Something hard happens to a friend (a loud alarm, a lost teddy, a friend says no). The child shows how big the feeling would be on the thermometer, then chooses something that helps; the thermometer goes down.',
    how: 'Every rating is fine: talk about why. Practise the helpful choices together when calm (breathe, squeeze hands, ask for help), so they are ready when needed.',
    away: 'Put a simple 1–5 thermometer and the child’s own “what helps” cards on the wall, and use them at calm times first.',
    evidence:
      'Recognising how strong a feeling is and planning what to do are parts of CBT programmes for anxiety, which help autistic children in trials (Sukhodolsky et al., 2013; later reviews found smaller effects). Feelings scales on their own are widely used but have little direct research.',
    targets: ['alarm', 'lost', 'no', 'spill', 'new', 'wait'],
    bands: {
      '5-8': ['alarm', 'lose', 'left', 'test', 'spill', 'new'],
      '8-12': ['lose', 'left', 'test', 'chat', 'mistake', 'alarm']
    },
    trials: 2
  }),
  g({
    id: 'take-turns',
    area: 'feel',
    template: 'turns',
    title: 'Takes turns with a grown-up',
    activity: 'My turn, your turn',
    why: 'The child and a grown-up build a tower or a train together, one piece each. Whoever has the star adds a piece and passes the star; after the grown-up’s turn the child shows which piece is new.',
    how: 'Sit side by side and really play. Say “My turn… your turn” and wait. When the child shows the new piece, look at it together and talk about it.',
    away: 'Take turns with real blocks, a ball or a toy car, and use the same words: “My turn… your turn.”',
    evidence:
      'Play where a grown-up follows the child’s lead and builds turn-taking and shared attention (for example JASPER) has good support for young autistic children (Kasari et al., 2006, 2014; NCAEP review, Hume et al., 2021). The help comes from the grown-up playing along; the app only gives the structure.',
    targets: ['tower', 'train'],
    trials: 1
  })
);

// Round 15: one more game for every area. Each one grows with the child's age group (more friends to
// help, longer plans, bigger windows) instead of having a separate version.
GOALS.push(
  g({
    id: 'kind-cafe',
    area: 'feel',
    template: 'kindcafe',
    title: 'Notices what a friend needs and helps',
    activity: 'The Kindness Café',
    why: 'Friends come into the café and say what happened (cold, hungry, a birthday, a scary storm). The child works out what each one needs and gives it; a friend’s face changes only when the help fits. Little children see a clear picture with each sentence; older ones read hints instead of plain statements.',
    how: 'Read what each friend says together and ask: “How does Mia feel? What would help?” Praise the noticing, not only the right answer.',
    away: 'When someone in a story, on TV or at home looks upset, stop and wonder together what they need.',
    evidence:
      'Teaching social skills directly, with practice and real situations, is an evidence-based practice for autistic children (NCAEP review, Hume et al., 2021). This game practises noticing needs; it cannot tell how a child responds to real people.',
    targets: [
      'cold',
      'icecream',
      'thirsty',
      'hurt',
      'crying',
      'rain',
      'hungry',
      'lonely',
      'birthday',
      'thunder'
    ]
  }),
  g({
    id: 'robo-chef',
    area: 'talk',
    template: 'robochef',
    title: 'Builds a clear request from word cards',
    activity: 'Robo-Chef’s kitchen',
    why: 'The child tells Robo-Chef what a friend ordered by building a message from word cards (“I want 2 apples”). Robo-Chef cooks exactly what the message says, so a missing or wrong word shows up on the plate. Ages 3–5 use “I want” and a food, 5–8 add how many, 8–12 order two things with “and”.',
    how: 'Point to each card as the message is read out. If the plate is wrong, ask: “What did the message say?” Then use the same words at snack time.',
    away: 'At snack time, wait for a full request (with a talker, signs, cards or words) and give exactly what was asked, in a playful way.',
    evidence:
      'Aided language (AAC) interventions, where a partner models core words and the child builds requests, have good support (Biggs, Carter & Gilson, 2018). Real requests to real people matter most; the app only practises building the message.',
    targets: ['apple', 'banana', 'pizza', 'cookie', 'egg', 'toast', 'carrot', 'juice', 'strawberry', 'cheese']
  }),
  g({
    id: 'body-clues',
    area: 'calm',
    template: 'bodyclues',
    title: 'Notices body clues of a big feeling',
    activity: 'Body clues',
    why: 'Something happens to Sam (losing a race, a loud fire alarm). The child puts each body clue where Sam feels it (a hot face, tight fists, a fast heartbeat), then helps each clue cool down: slow breaths for the heart, stretching the fingers for tight fists. Sam’s body turns from red to cool blue.',
    how: 'Ask: “Where do you feel it when you are cross?” Try each calming idea together for real, slowly. The pairs in the game are examples; let the child find what helps them.',
    away: 'Make a body outline on paper and mark where the child feels big feelings. Practise one calming idea when the child is already calm.',
    evidence:
      'Learning to notice body signs of anger or worry is part of CBT programmes with good support for older children (Sukhodolsky et al., 2013). Body-awareness teaching for young children has little controlled research. The game is pretend and never measures how calm a child is.',
    targets: ['race', 'alarm', 'test', 'line', 'party']
  }),
  g({
    id: 'fair-share',
    area: 'numbers',
    template: 'fairshare',
    title: 'Shares things out fairly',
    activity: 'Fair share picnic',
    older: 'Fair share café',
    why: 'Treats in a basket are dealt onto friends’ plates until everyone has the same, then the bell rings to eat. A friend with fewer says so. Ages 3–5 share between two, 5–8 between up to three, and 8–12 also meet leftovers, which go to the birds.',
    how: 'Deal out loud: “One for you, one for you…” Count each plate together before ringing the bell.',
    away: 'Share real snacks, toys or cards fairly between family members and count them.',
    evidence:
      'Number skills grow with clear teaching and lots of practice with real things (Building Blocks, What Works Clearinghouse). Sharing out by dealing is an early way into division.',
    targets: ['2', '4', '6'],
    bands: { '5-8': ['6', '8', '9', '10', '12'], '8-12': ['7', '9', '10', '11', '13', '14'] }
  }),
  g({
    id: 'monster-maker',
    area: 'words',
    template: 'monster',
    title: 'Follows describing words',
    activity: 'Monster workshop',
    why: 'An order card describes a monster (“a green monster with three eyes and no horns”). The child builds it from parts and wakes it up; the monster checks itself and says which part does not match the order. Ages 3–5 follow one describing word, 5–8 two, 8–12 three, including “no”.',
    how: 'Read the order together and point to each word as the part goes on. Let the child make up an order for you, too.',
    away: 'Play “draw what I say” with paper and pens, or build a toy from a spoken description.',
    evidence:
      'Teaching word meanings directly and using them in play helps vocabulary (Marulis & Neuman, 2010). Following describing words is part of everyday language understanding.',
    targets: ['colour', 'eyes', 'legs', 'horns', 'mouth', 'hat']
  }),
  g({
    id: 'rhyme-pond',
    area: 'read',
    template: 'frogs',
    title: 'Hears and finds rhyming words',
    activity: 'Rhyme pond',
    older: 'Rhyme lyrics',
    why: 'Frogs whose words rhyme with the big lily pad’s word hop on; a frog that does not rhyme stays on the bank, and the game says why. Ages 3–5 hear and see pictures, 5–8 see a word family in print (cat, hat, mat), and 8–12 meet rhymes spelled differently (bear, chair, hair) and look-alikes that do not rhyme (bear, ear). At 8–12 the game is a friend’s song (Rhyme lyrics): rhyming word cards become the next lines, and the friend sings the finished verse.',
    how: 'Say the words aloud slowly and stretch the ends: “c-at, h-at”. With voice off, read each frog’s word aloud.',
    away: 'Play rhyming games in the car or at bedtime: “I spy something that rhymes with hat.”',
    evidence:
      'Phonological awareness, including rhyme, supports early reading when it is taught clearly and linked to letters (National Reading Panel). The app records taps, not reading skill.',
    targets: ['cat', 'star', 'cake', 'goat', 'frog', 'bee'],
    bands: {
      '5-8': ['hat', 'sun', 'sock', 'ring', 'moon', 'bed'],
      '8-12': ['bear', 'kite', 'shoe', 'toast', 'house', 'tree']
    }
  }),
  g({
    id: 'garden-robot',
    area: 'think',
    template: 'robot',
    title: 'Plans a sequence of steps',
    activity: 'Garden robot',
    why: 'The child plans the robot’s way to a thirsty plant with arrow cards, then presses Go. The robot follows the plan exactly and leaves a trail, so a wrong arrow shows where the plan went wrong. Ages 3–5 plan a straight line, 5–8 turn a corner, 8–12 go round rocks.',
    how: 'Before pressing Go, trace the plan together with a finger: “Up, up, right…” After a bump, ask which arrow went wrong.',
    away: 'Play “robot” at home: the child gives step-by-step directions to a grown-up who follows them exactly.',
    evidence:
      'Planning step by step and checking a plan are parts of executive function. Programming toys are popular in classrooms, but there is little controlled research on them for children with additional needs, so use this as a fun way to talk about plans.',
    targets: ['a', 'b', 'c', 'd'],
    bands: { '5-8': ['e', 'f', 'g', 'h'], '8-12': ['i', 'j', 'k', 'l'] }
  }),
  g({
    id: 'window-mosaic',
    area: 'focus',
    template: 'mosaic',
    title: 'Copies a pattern carefully',
    activity: 'Window mosaic',
    why: 'The child copies a small coloured card into a big window, square by square, then lets the sun in: squares that do not match are marked. Every colour also has its own shape. Ages 3–5 copy 2 × 2 squares, 5–8 3 × 3, and 8–12 4 × 4.',
    how: 'Encourage checking row by row: “Look at the card, then the window.” Praise careful checking more than speed; there is no timer.',
    away: 'Copy simple bead, block or sticker patterns from a picture.',
    evidence:
      'Copying and checking a pattern practises careful looking. Computer attention and memory training on its own transfers little to everyday attention (Melby-Lervåg & Hulme, 2013; Cortese et al., 2015).',
    targets: ['stripes', 'checks', 'diagonal', 'frame', 'cross']
  })
);

// Round 16: eight more games, each built on a well-studied way of teaching (see docs/evidence.md).
GOALS.push(
  g({
    id: 'snail-race',
    area: 'numbers',
    template: 'snail',
    title: 'Counts on along a number line',
    activity: 'Snail race',
    trials: 2,
    why: 'A snail races along a straight, numbered track to the lettuce. The child spins, then moves the snail square by square while counting on (or taps where it lands). Ages 3–5 race to 10, 5–8 to 20. Ages 8–12 race along an empty number line to 100: a card says how far (+34), and the child makes jumps of ten and steps of one, then stops where the snail lands.',
    how: 'Count out loud together as the snail moves: “4… 5, 6!” For older children ask: “How many tens in 34? And ones?”',
    away: 'Play a simple board game with numbered squares in a line, and say the numbers as the counter moves.',
    evidence:
      'Playing a straight, numbered board game improved young children’s number sense, counting and number reading in randomised trials (Siegler & Ramani, 2009; rated by the What Works Clearinghouse), though not every outcome improved in every study. The empty number line is a well-tested model for adding and subtracting to 100 (Klein, Beishuizen & Treffers, 1998).',
    targets: ['a', 'b', 'c']
  }),
  g({
    id: 'word-chain',
    area: 'read',
    template: 'wordchain',
    title: 'Changes one sound to make a new word',
    activity: 'Wizard word chain',
    why: 'The wizard turns one thing into another by changing one sound: cat → hat → mat. The child sees the next picture, finds which sound changes and puts the new letter in its place; only then does the picture change. Ages 3–5 change the first sound; 5–8 any sound, with sh and ch; 8–12 add or take away a magic e and change vowel spellings (ai, oa).',
    how: 'Say both words slowly together: “c-a-t… h-a-t. Which sound changed?” Point to each letter as you say it.',
    away: 'Make word chains with magnetic letters on the fridge: change one letter and read the new word.',
    evidence:
      'Changing one letter at a time and reading the new word is the heart of Word Building, which improved decoding for children with poor reading skills in a randomised trial (McCandliss et al., 2003). Systematic phonics teaching is well supported (National Reading Panel). A game is practice; it does not replace teaching.',
    targets: ['cat', 'pan', 'hen', 'pin'],
    bands: { '5-8': ['bus', 'pen', 'ship', 'log', 'net'], '8-12': ['tap', 'cub', 'not', 'pail', 'coat'] }
  }),
  g({
    id: 'puppet-show',
    area: 'talk',
    template: 'puppets',
    title: 'Builds sentences that say who did what',
    activity: 'Puppet show',
    why: 'A picture shows what happened (the dog chases the cat). The child builds the sentence from cards in coloured places: orange for who does it, green for the doing word, blue for who it happens to. Then the puppets act out exactly that sentence, so swapping the animals makes the cat chase the dog. Ages 3–5 build “who + doing”, 5–8 “who + doing + who”, and 8–12 also passives (“The cat is chased by the dog”).',
    how: 'Point to each colour as you read the sentence. If the puppets do the wrong thing, ask: “Who is chasing in the picture? Which place is for the one who does it?”',
    away: 'Act out sentences with toys: “The bear tickles the duck.” Then swap: “The duck tickles the bear!”',
    evidence:
      'Colour-and-shape coding of sentence parts has helped children with developmental language disorder understand and use sentences, including passives, in small trials, mostly by the approach’s developers (reviewed by Balthazar, Ebbels & Zwitserlood, 2020). This game borrows the visual idea; it is not that therapy.',
    targets: ['sleeps', 'jumps', 'dances', 'sings'],
    bands: {
      '5-8': ['chases', 'pushes', 'tickles', 'hugs', 'splashes', 'washes'],
      '8-12': ['chases', 'pushes', 'tickles', 'hugs', 'splashes', 'washes']
    }
  }),
  g({
    id: 'teddy-look',
    area: 'feel',
    template: 'teddylook',
    title: 'Works out what someone else knows and thinks',
    activity: 'Where will Teddy look?',
    older: 'Where will they look?',
    why: 'Teddy put his toy in a box and went out. The child moves the toy, then puts Teddy’s thought bubble where Teddy will look first. Teddy looks where HE thinks it is: if he did not see the move, he looks in the old place, and the child shows him where it is now. Sometimes Teddy watches through the window, and then he knows. At 8–12 the toy moves twice and Teddy sees only the first move.',
    how: 'Ask: “Did Teddy see? What does Teddy think?” Point to the thought bubble: “This is what is in Teddy’s head.”',
    away: 'Play hide-and-seek with a toy: “Daddy was not here when we moved it. Where will he look?”',
    evidence:
      'Drawing thoughts as thought bubbles helped autistic children pass false-belief tasks in small studies (Wellman et al., 2002). A Cochrane review found that theory-of-mind skills can be taught, but there is little evidence that they carry over to everyday life, so use the same words in real situations.',
    targets: ['away', 'peek'],
    bands: { '5-8': ['away', 'peek'], '8-12': ['twice', 'away', 'peek'] }
  }),
  g({
    id: 'brave-steps',
    area: 'calm',
    template: 'brave',
    title: 'Plans small brave steps to face a fear',
    activity: 'Brave steps',
    why: 'A friend is scared of something (dogs, the dark, the loud hand dryer…). The child builds a brave ladder from the smallest step at the bottom to the biggest at the top. Then the friend climbs: on each rung the child helps them stay and breathe until the worry meter goes down, then moves them up. Ages 3–5 build three rungs, 5–8 four, 8–12 five.',
    how: 'Talk about how the worry gets smaller when we stay a little while. Ask: “What would a small first step be for you?” Never push a child up their own ladder: they choose the pace.',
    away: 'If a child has a fear, make a ladder together on paper, with the child choosing the steps. For strong fears, ask a professional for help.',
    evidence:
      'Facing a fear in small planned steps (graded exposure) is the active part of CBT for anxiety; in programmes adapted for autistic children, such as Facing Your Fears, more exposure work went with bigger reductions in anxiety. This game only models the idea with a story; it is not treatment.',
    targets: ['dog', 'dark', 'water', 'food'],
    bands: {
      '5-8': ['dog', 'dark', 'dryer', 'water', 'food'],
      '8-12': ['dryer', 'class', 'dog', 'dark', 'food']
    }
  }),
  g({
    id: 'switch-sort',
    area: 'think',
    template: 'sorter',
    title: 'Switches rules when the sign changes',
    activity: 'Post office switch',
    why: 'Parcels have a colour and a shape. The sign says how to sort them into the mail bags: by colour or by shape. When the bell rings the sign changes, and the child has to switch rules (a red moon goes to the red bag by colour, but to the moon bag by shape). Ages 3–5 switch once, 5–8 twice; 8–12 follow two rules at once: gold-bordered parcels by shape, the others by colour.',
    how: 'When the sign changes, pause and say the new rule out loud together before posting.',
    away: 'Sort socks or toys one way, then say “Now let’s sort them a different way!”',
    evidence:
      'This is the Dimensional Change Card Sort, a classic task for flexible thinking (Zelazo, 2006). Reviews found that practising thinking skills with steadily growing challenge helps, but gains in one game may not carry over to other tasks (Diamond & Lee, 2011).',
    targets: ['colour', 'shape']
  }),
  g({
    id: 'word-web',
    area: 'words',
    template: 'wordweb',
    title: 'Knows what words mean: group, place, use, parts',
    activity: 'Spider’s word web',
    why: 'A word sits in the middle of a spider’s web. On each thread the child puts what we know about it: its group, what you do with it, where you find it, what it has. A card that does not fit is explained (“Can you ride in a banana? Not really!”). When the web is done, the spider says everything the child found. Ages 3–5 fill two threads, 5–8 three, 8–12 four, including the first sound.',
    how: 'When the web is done, say the whole description together. Then try it with a real object in the room.',
    away: 'Play “What do we know about…?” with things at home: group, where it lives, what we do with it, what it has.',
    evidence:
      'Building webs of meaning around words (semantic features and categories) helped children and young people with word-finding difficulties in a randomised trial (Ebbels et al., 2012) and a group study (Best et al., 2021); gains were on the practised words and did not always spread to everyday talk.',
    targets: ['apple', 'car', 'duck', 'ball', 'bed'],
    bands: {
      '5-8': ['banana', 'coat', 'chair', 'bus', 'spoon'],
      '8-12': ['shoe', 'spoon', 'duck', 'chair', 'car']
    }
  }),
  g({
    id: 'light-toys',
    area: 'focus',
    template: 'lights',
    title: 'Stops and checks before acting',
    activity: 'Traffic light toys',
    older: 'Traffic light workshop',
    why: 'Teddy asks for a toy to be tidied away (“Put the car on the top shelf”). A traffic light says what to do: green means do it, red means stop and keep still, and for 8–12 purple means do the opposite (top ↔ bottom, box ↔ mat). There is no clock: the skill is stopping to check the light before moving.',
    how: 'Before each move, ask: “What colour is the light?” Praise stopping on red as much as moving on green.',
    away: 'Play Red light, green light (and purple light: do the opposite!) when walking or tidying up.',
    evidence:
      'Red Light, Purple Light circle-time games, with rules that change and get harder, improved preschool children’s self-regulation in a randomised trial (Tominey & McClelland, 2011); a later trial found gains in the same direction that were not statistically significant (McClelland et al., 2019). Results in a game may not show in class.',
    targets: ['a', 'b', 'c']
  }),
  g({
    id: 'barrier-build',
    area: 'talk',
    template: 'barrier',
    title: 'Tells and listens so we build the same thing',
    activity: 'Barrier Builders',
    why: 'A barrier game for one phone and a handful of real blocks. The child sees a model of 2–4 blocks that the grown-up cannot see, and tells them how to build it: by pointing to the pictures, using the talking board or their own communication device, signing or speaking. Then they compare, and swap: the grown-up builds a second model behind the barrier and tells, and the child builds it on the screen. The child is the expert, so a building that does not match is a real reason to say more (“the red one goes on top”), not a mistake. Ages 3–5 use two blocks, 5–8 three, 8–12 up to four. The second turn is “Which one did you mean?”: Teddy, behind the barrier, has two red blocks, a long one and a short one, so “red” is not enough. He asks “The long one or the short one?”, the child adds the detail in their usual way (the board, pointing at one, dragging it, saying or signing it), and Teddy builds exactly what he understood. The turn ends when the two towers match.',
    how: 'Stand a book or box lid between you, both with the same blocks. Build exactly what you understood, even if you can guess what was meant, then compare together. If they differ, ask “What is different?” and let the child tell you what to change. When it is your turn to tell, use the same few words: the colour, “on top”, “next to”. In the “Which one did you mean?” turn you can be Teddy’s voice: ask “The long one or the short one?” and wait. If your child says or signs the answer, tap the word for them.',
    away: 'Play it anywhere with two sets of the same things: blocks, cups, pasta shapes or toy cars. Take turns being the one who tells.',
    evidence:
      'Barrier games are a long-standing speech and language therapy activity for practising describing and asking for more information (referential communication). We know of no strong trial evidence for barrier games on their own, and a description that works in the game may not carry over to everyday talk. The app only sees taps: whether the child’s message was clear is for the grown-up to judge. The “Which one did you mean?” turn practises adding a detail when a listener asks. Conversation and repair work like this is part of broader social communication interventions, which have some trial evidence (the Social Communication Intervention Project, Adams et al., 2012, with mixed results). The evidence for this exact game is indirect.',
    targets: ['tower', 'row', 'mixed', 'which'],
    trials: 3
  }),
  g({
    id: 'something-missing',
    area: 'talk',
    template: 'missing',
    title: 'Solves a problem: asks for it, finds another way, asks for help or says “finished”',
    activity: 'Something’s Missing',
    why: 'Everything is ready to paint, but the brush is missing (or the watering can, when the plants need water). The child decides what to do: ask for it (“Brush, please”), find another way (the sponge on the table, or a cup), or ask for help (Teddy comes and they look for it together). They can also say they are finished, and that is respected. Then they paint the picture or water the plants with what they chose, and the picture shows it: a brush makes strokes and a sponge makes prints. Every answer is a good one. Ages 3–5 have two parts to paint or water, older children three.',
    how: 'Let the child choose, and wait before helping. Asking, finding another way and asking for help all count. Afterwards, name what they did: “You asked for the brush!” or “You found another way!” If they say “finished”, accept it: saying no is communicating too. You can see which way they chose in Progress.',
    away: 'Then offer the same chance with real art materials: paint and paper with the brush left out, and a sponge nearby. Wait. Asking for the brush, using the sponge, asking for help or saying “finished” all count. The same works at snack time: a yoghurt without a spoon.',
    evidence:
      'Setting up a small, friendly problem, such as a missing item, is a common way for speech and language therapists and AAC practitioners to give a child a reason to communicate. It is often called a communication temptation. We know of no trial of this game. The app does not judge which answer is better. It records which way the child chose, not whether they understood or would do the same in real life.',
    targets: ['paint', 'water'],
    trials: 2
  }),
  g({
    id: 'enough-for-everyone',
    area: 'numbers',
    template: 'enough',
    title: 'Gives one to each person (one-to-one)',
    activity: 'Make Enough for Everyone',
    why: 'Snack time. Teddy shows first: one cup for each person at his table. Then the child sets the next table, one cup for each person sitting there (an empty chair gets none), and checks: “Does everyone have one?” Anyone still without one says so. Only then does another person sit down, and they need one too. Each turn uses a new thing: cups, then plates, then spoons. Ages 3–5 start with two people, 5–8 with three, 8–12 with four; ages 8–12 count first and take that many from the cupboard. This is an early, simpler step before Fair share picnic.',
    how: 'Show it first with real cups: “One for you, one for you.” Point to each person as the cup goes down. Then let the child do the next table, and ask: “Does everyone have one?” Repeat with real cups at lunch.',
    away: 'At lunch or snack, let the child give out the cups (or plates, or spoons): one for each person at the table. When someone new sits down, ask: “Does everyone have one?”',
    evidence:
      'One-to-one correspondence (matching one thing to each person) is an early number skill. For pupils who find maths hard, reviews support explicit teaching: the adult models first, then small steps with real objects, then a new example after practice (What Works Clearinghouse practice guide on assisting students struggling with mathematics). We know of no trial of this game. The app records taps and checks; it cannot tell whether the child can do this at a real table.',
    targets: ['cup', 'plate', 'spoon'],
    trials: 3
  })
);

// The Explorer games (5–8) and Mission lab games (8–12), each with its own look.
GOALS.push(...BAND_GOALS);

/**
 * Whether a goal (or an area) is offered in the app's language. The letter-sound, word-building,
 * rhyme and word-meaning games are built on English spelling and sounds, so they are offered in English
 * only for now; proper versions need reading content made for each language.
 */
// Games built on English words and grammar, offered in English only for now: the reading games, the
// word files (word parts) and the puppet show (English sentence order and the passive).
const ENGLISH_ONLY = ['word-files', 'puppet-show', 'market-stall'];
export const englishOnly = x => x?.id === 'read' || x?.area === 'read' || ENGLISH_ONLY.includes(x?.id);
export const offered = x => english() || !englishOnly(x);

// The grown-ups' names and notes in the app's language (the English-only games keep their English).
localize(AREAS, ['name']);
localize(GOALS, ['title', 'activity', 'older', 'why', 'how', 'away', 'evidence'], {
  skip: x => x.template && englishOnly(x)
});

export const goalById = id => GOALS.find(goal => goal.id === id);
/** A game's name as the child sees it: ages 8–12 see the name of their older setting where a game has
 * one (the club workshop, the club room, the school café). Grown-ups' lists keep the usual name. */
export const activityName = (goal, child) =>
  goal?.older && bandOf(child) === '8-12' ? goal.older : goal?.activity || '';
export const STARTER_GOALS = ['know-things', 'sort-groups', 'ask-want', 'routines'];

/** For goals that use letters: whether a target only needs letters the child has been taught. Other
 * goals return null (any target fits). */
export function taughtCheck(goal, child) {
  const taught = child?.taught || [];
  const all = w => [...String(w)].every(l => taught.includes(l));
  if (goal.id === 'letters' || goal.id === 'first-sounds') return l => taught.includes(l);
  if (goal.id === 'sound-boxes') return w => (SOUND_WORDS[w] ? all(SOUND_WORDS[w].join('')) : all(w));
  if (goal.id === 'build-words' || goal.id === 'word-detective') return all;
  return null;
}

/** A grown-up's own targets that need letters not taught yet. They stay saved and come back by
 * themselves once those letters are marked as taught. */
export function waitingTargets(goal, entry, child) {
  const fits = taughtCheck(goal, child);
  return fits && entry?.targets?.length ? entry.targets.filter(t => !fits(t)) : [];
}

/** The targets for a child's goal: their own list, or the defaults (letters and words follow what is taught). */
export function targetsFor(goal, entry, child) {
  if (!offered(goal)) return [];
  // A grown-up's own list still follows what is taught: words with untaught letters wait.
  if (entry?.targets?.length) {
    const fits = taughtCheck(goal, child);
    return fits ? entry.targets.filter(fits) : entry.targets;
  }
  // Older children get their own stories and numbers where a goal has them.
  if (goal.bands?.[bandOf(child)]) return goal.bands[bandOf(child)];
  if (goal.id === 'letters') return goal.letters.filter(l => child.taught.includes(l));
  if (goal.id === 'first-sounds') return Object.keys(FIRST_SOUNDS).filter(l => child.taught.includes(l));
  if (goal.id === 'sound-boxes')
    return Object.keys(SOUND_WORDS).filter(w =>
      SOUND_WORDS[w]
        .join('')
        .split('')
        .every(l => child.taught.includes(l))
    );
  if (goal.id === 'build-words') return goal.words.filter(w => [...w].every(l => child.taught.includes(l)));
  // Word Detective: start words made only of taught letters; four-sound words from age 8.
  if (goal.id === 'word-detective')
    return goal.targets.filter(
      w => [...w].every(l => child.taught.includes(l)) && (w.length === 3 || bandOf(child) === '8-12')
    );
  return goal.targets;
}
