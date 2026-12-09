// Games made for older children: the Explorer games (ages 5–8) and the Mission lab games (ages 8–12).
// Each has its own look and its own template; `band` says which age group it is for. They join the
// goal library like any other goal, so grown-ups can switch them on, edit targets and see progress.
const g = (band, goal) => ({ choices: 3, trials: 3, band, ...goal });
const e = goal => g('5-8', goal);
const m = goal => g('8-12', goal);

export const BAND_GOALS = [
  // ---------- Explorer games (5–8) ----------
  e({
    id: 'backpack-hunt',
    area: 'focus',
    template: 'scout',
    title: 'Looks carefully for shapes (5–8)',
    activity: 'Explorer’s backpack',
    why: 'Finds three listed things, shown only as shapes, in a busy scene where some things are half hidden: careful visual search and matching.',
    how: 'Let the child look for a while before helping. Talk about how they found it: “You looked for the round shape.”',
    away: 'Hide three things in a room and give a list of drawn outlines to find them.',
    evidence:
      'Searching for targets among distractors practises careful looking. Computer attention and memory training on its own transfers little to everyday attention (Melby-Lervåg & Hulme, 2013; Cortese et al., 2015), so practise looking with real things too.',
    targets: ['camp', 'beach', 'jungle', 'attic']
  }),
  e({
    id: 'build-plan',
    area: 'focus',
    template: 'raft',
    title: 'Follows a picture plan (5–8)',
    activity: 'Build it, step by step',
    why: 'Builds a raft, a tree house or a go-kart by following a numbered picture plan. A part added too early does not fit, and the game says why.',
    how: 'Point to the plan, not the part: “What does step 3 say?” Praise checking the plan.',
    away: 'Use a picture plan for a real job: making a sandwich, building a model, getting dressed.',
    evidence:
      'Visual supports and task analysis (breaking a job into ordered steps) are evidence-based practices for autistic children (NCAEP review, Hume et al., 2021). The benefit comes from using plans in real tasks.',
    targets: ['raft', 'treehouse', 'kart']
  }),
  e({
    id: 'worry-jars',
    area: 'calm',
    template: 'worries',
    title: 'Sorts worries: act or let go (5–8)',
    activity: 'Worry jars',
    why: 'Decides whether a worry is something to act on or something to let float away, then makes a plan or breathes it away.',
    how: 'Use the child’s own worries too. Accept that some worries are mixed; talk about what part they could do something about.',
    away: 'Keep two real jars, or two pockets in a notebook: “I can do something” and “Let it float away.”',
    evidence:
      'Problem solving and learning to let go of worries we cannot change are parts of CBT programmes for anxiety, which help autistic children in trials (Sukhodolsky et al., 2013; later reviews found smaller effects). This game is practice, not treatment.',
    targets: ['homework', 'rain', 'jumper', 'bus', 'test', 'dino', 'laces']
  }),
  e({
    id: 'comic-chat',
    area: 'feel',
    template: 'comic',
    title: 'Stays on topic in a chat (5–8)',
    activity: 'Comic chat',
    why: 'Fills Leo’s speech bubbles in a comic: answers that stay on the topic keep the chat going; off-topic or unkind answers show how the friend feels.',
    how: 'Read the comic aloud together and act it out. Ask: “How does the friend feel now?”',
    away: 'Draw a quick comic of a real chat from the day, with stick figures and speech bubbles.',
    evidence:
      'Comic strip conversations are widely used with autistic children but have little controlled research. Teaching social skills directly, with practice, has evidence (NCAEP review, Hume et al., 2021).',
    targets: ['puppy', 'seaside', 'match', 'dragon', 'tooth'],
    trials: 2
  }),
  e({
    id: 'market-stall',
    area: 'talk',
    template: 'stall',
    title: 'Asks with describing words (5–8)',
    activity: 'Market stall',
    why: 'Builds a request with size, colour and later number words, and gets exactly what the words say from the stall keeper. In My choice the child asks for the one they want and checks what Teddy brought; in Match the order they ask for what a friend wants.',
    how: 'Offer two real objects. Wait for the child to point, sign, speak or use their communication device. Give them the one they chose. In the game, read the finished request aloud together; the child can answer with their usual way of communicating, and a grown-up may tap the tiles for them.',
    away: 'Play shop with real things that differ in size and colour. Hand over exactly what is asked for, however it is asked (pointing, signing, a device or speech), and let the child change their mind.',
    evidence:
      'Teaching requests in play, with natural results, is part of naturalistic interventions with good support (NCAEP review, Hume et al., 2021). Describing-word games are common in speech and language therapy but have little direct research.',
    targets: ['apple', 'ball', 'gift']
  }),
  e({
    id: 'coin-shop',
    area: 'numbers',
    template: 'coins',
    title: 'Pays exact amounts up to 20 (5–8)',
    activity: 'Coin shop',
    why: 'Makes an exact price with 1, 2, 5 and 10 coins, counting on and checking the total before paying.',
    how: 'Encourage starting with the biggest coin that fits. Count on together: “10… 15, 16, 17.”',
    away: 'Use real coins to pay for small things, or play shop at home with price tags.',
    evidence:
      'Number skills grow with concrete materials and clear teaching (Building Blocks, What Works Clearinghouse). Money skills learnt in a game still need practice with real coins in real shops.',
    targets: ['7', '9', '12', '13', '15', '18', '20']
  }),
  e({
    id: 'treasure-map',
    area: 'words',
    template: 'map',
    title: 'Understands left, right, above, below, between (5–8)',
    activity: 'Treasure map',
    why: 'Follows a position clue on a map to dig up the treasure; wrong squares show just sand.',
    how: 'Point to the landmark first, then talk through the clue: “The hut… left of the hut.”',
    away: 'Hide a treat and give a clue: “It’s between the two cushions.”',
    evidence:
      'Position words are taught directly in early language programmes. There is little research on games like this one; practise with real objects and moving the body too.',
    targets: ['between', 'left', 'right', 'above', 'below']
  }),
  e({
    id: 'sound-bridge',
    area: 'read',
    template: 'bridge',
    title: 'Spells words with sh, ch, ck, ng and blends (5–8)',
    activity: 'Sound bridge',
    why: 'Hears a word and fills a bridge with its sounds in order, including two-letter sounds and blends.',
    how: 'Say the word slowly together and tap a finger for each sound. Let the child hear the word again with the picture button.',
    away: 'Write the words on paper with a line for each sound; read them back together.',
    evidence:
      'Systematic phonics teaching helps children learn to read and spell (National Reading Panel). The app saves taps, not reading: check reading with books and with a teacher.',
    targets: [
      'ship',
      'shell',
      'chest',
      'chips',
      'flag',
      'drum',
      'tent',
      'swing',
      'duck',
      'clock',
      'brick',
      'sled',
      'bench',
      'sock'
    ]
  }),

  // ---------- Mission lab games (8–12) ----------
  m({
    id: 'signal-scan',
    area: 'focus',
    template: 'scanner',
    title: 'Scans by a rule and checks (8–12)',
    activity: 'Signal scanner',
    why: 'Tags every signal that fits a two- or three-part rule among near misses, then runs a check and fixes misses and wrong tags.',
    how: 'Ask the child to say the rule before starting, and to check before pressing the button.',
    away: 'Use the same habit for homework: do it, then check it against the rule or the instructions.',
    evidence:
      'Self-monitoring (checking one’s own work) is an evidence-based practice for autistic children and teenagers (NCAEP review, Hume et al., 2021). Attention training on a screen alone transfers little to everyday life (Melby-Lervåg & Hulme, 2013).',
    targets: [
      'amber-triangle-up',
      'teal-circle',
      'pink-diamond',
      'teal-triangle-down',
      'amber-square',
      'pink-triangle-up'
    ]
  }),
  m({
    id: 'day-planner',
    area: 'focus',
    template: 'planner',
    title: 'Plans an afternoon (8–12)',
    activity: 'Afternoon planner',
    why: 'Fits tasks with lengths and rules around fixed events on a timeline; early poor choices can leave no room, so the child moves things.',
    how: 'Talk about which task is hardest to fit and place it first. Use real times from the child’s week.',
    away: 'Plan a real afternoon on paper with the child, then check together how it went.',
    evidence:
      'Visual schedules and self-management are evidence-based practices (NCAEP review, Hume et al., 2021). Planning learnt in a game needs to be used with real schedules to help.',
    targets: ['football', 'swim', 'party', 'library'],
    trials: 2
  }),
  m({
    id: 'thought-detective',
    area: 'calm',
    template: 'detective',
    title: 'Checks the evidence for a worried thought (8–12)',
    activity: 'Thought detective',
    why: 'Sorts clues for and against a hot thought, then picks a balanced thought that fits all the clues.',
    how: 'Use the child’s own situations too. The aim is a fairer thought, not a falsely happy one.',
    away: 'When a worried thought comes up, ask: “What are the clues? Is there another explanation?”',
    evidence:
      'Checking the evidence for thoughts is part of CBT, which has helped anxious autistic children in trials when adapted for them (Sukhodolsky et al., 2013; later reviews found smaller effects). This game is practice, not treatment.',
    targets: ['wave', 'quiz', 'team', 'reply', 'frown'],
    trials: 2
  }),
  m({
    id: 'group-chat',
    area: 'feel',
    template: 'chat',
    title: 'Replies kindly and includes others online (8–12)',
    activity: 'Group chat',
    why: 'Picks replies in a class group chat; kind, on-topic replies are sent, others are held back by a “think first” check. The second turn asks the child to include or help someone.',
    how: 'Talk about how messages can be read differently from how they were meant.',
    away: 'If the child uses group chats, read some together and talk about replies that help.',
    evidence:
      'Teaching conversation skills directly, with practice, has evidence for autistic teenagers (for example the PEERS programme; NCAEP review, Hume et al., 2021). There is little research on online chat practice.',
    targets: ['match', 'project', 'film', 'newkid'],
    trials: 2
  }),
  m({
    id: 'lost-desk',
    area: 'talk',
    template: 'lostdesk',
    title: 'Describes precisely so a listener can find it (8–12)',
    activity: 'Lost property desk',
    why: 'Fills in a lost-property report so that it fits only their own thing; a vague report brings back the wrong one.',
    how: 'Ask: “Could anything else fit what you said?” Praise adding a detail.',
    away: 'Play a describing game: describe one thing in a room until the other person can find it.',
    evidence:
      'Describing games where the listener must find the right object are used in speech and language therapy; they have little direct research. Asking for help with clear details is taught in many social-communication programmes (NCAEP review, Hume et al., 2021).',
    targets: ['bottle', 'backpack', 'cap']
  }),
  m({
    id: 'party-budget',
    area: 'numbers',
    template: 'budget',
    title: 'Plans a party within a budget (8–12)',
    activity: 'Party budget',
    why: 'Picks one thing from each kind on the list, keeps a running total and pays only when the plan fits the budget.',
    how: 'Ask the child to estimate before adding up, then check with the till.',
    away: 'Give a small real budget for a snack or a gift and plan it together.',
    evidence:
      'Number skills grow with clear teaching and practice (Building Blocks, What Works Clearinghouse). Money skills need real practice in shops as well as games.',
    targets: ['10', '12', '18']
  }),
  m({
    id: 'word-files',
    area: 'words',
    template: 'wordcase',
    title: 'Works out new words from context (8–12)',
    activity: 'Word detective files',
    why: 'Uses clues in a sentence to work out a new word’s meaning, then picks a sentence that uses the word correctly.',
    how: 'Ask the child to point to the clue before choosing. Use the word again later in the day.',
    away: 'When reading together, stop at a new word and look for clues in the sentence.',
    evidence:
      'Teaching word meanings directly and using them helps vocabulary (Marulis & Neuman, 2010). Learning to use context clues is a common part of reading teaching.',
    targets: ['narrow', 'exhausted', 'fragile', 'ancient', 'reluctant', 'soggy', 'furious', 'vanish']
  }),
  m({
    id: 'word-lab',
    area: 'read',
    template: 'wordlab',
    title: 'Builds words with prefixes and suffixes (8–12)',
    activity: 'Word lab',
    why: 'Builds a word from a prefix, a root and a suffix to fit a meaning; the machine shows what the built word really means.',
    how: 'Say each part aloud: “un… happy… unhappy, not happy.” Find more words with the same parts.',
    away: 'Collect words with un-, re- or -less from books and sort them.',
    evidence:
      'Teaching how words are built from parts (morphology) helps reading and spelling, especially for children who find reading hard (National Reading Panel; later reviews of morphology teaching). The app saves taps, not reading.',
    targets: [
      'unhappy',
      'hopeless',
      'careful',
      'refill',
      'preheat',
      'misspell',
      'disagree',
      'kindness',
      'fearless',
      'reread',
      'player',
      'unhelpful'
    ]
  })
];

/** The games for each age group, in the order friends offer them. */
export const BAND_GAMES = {
  '5-8': BAND_GOALS.filter(x => x.band === '5-8').map(x => x.id),
  '8-12': BAND_GOALS.filter(x => x.band === '8-12').map(x => x.id)
};
