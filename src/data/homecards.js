import { localize } from '../core/i18n.js';
// Try it at home: one short card per game, for a parent to read once and then try with the child away
// from the screen. Each card says what to have ready, the words to use, how to recognise the child's
// answer (whatever way they communicate) and what to do if nothing happens yet. A card never claims
// that the game or the activity improves anything.
export const HOME_CARDS = {
  'market-stall': {
    when: 'At snack time',
    aim: 'Practise making a choice',
    need: 'Two snacks your child likes and can have now.',
    steps:
      'Put two available snacks where your child can see them. Ask once, “Which would you like?” Give them time to respond. They can look, point, sign, speak, or use their communication device. Give them the one they choose. If they change their mind, you can honour that too.',
    say: '“Which would you like?” (once, then wait)',
    answer:
      'A long look at one snack, a reach or point, a sign, a word or sound, or a button on their device. Any of these is a choice.',
    stuck:
      'Hold one snack up in each hand and ask once more. If they are not interested today, that is fine: try again another time.'
  },
  'backpack-hunt': {
    when: 'Getting ready to go out',
    aim: 'Practise packing two things',
    need: 'Their bag, and two real things they need for the trip (for example a water bottle and a hat).',
    steps:
      'Put the bag down where you both can reach it. Name the two things once: “We need your water bottle and your hat.” Give them time to find each one and put it in the bag. Then look in the bag together and check: “Water bottle, yes. Hat, yes. All packed.”',
    say: '“We need your … and your …” Then, when checking: “… yes. … yes. All packed.”',
    answer:
      'They fetch, point to or name one of the things, or put it in the bag. One thing at a time is fine, in either order.',
    stuck:
      'Point to where the thing is, or hold it up, then let them be the one who puts it in the bag. Next time, try just one thing.'
  },
  'barrier-build': {
    when: 'Playing at a table',
    aim: 'Practise telling and listening',
    need: 'Two sets of the same few blocks (start with two each), and a book standing up between you.',
    steps:
      'Build something small with your blocks behind the book, where your child cannot see it. Tell them how to build the same thing, one block at a time: the colour, then “on top” or “next to”. Lift the book away and compare together. Then swap: your child builds one in secret and tells you. Build exactly what you understood. Once a game, put in two blocks of the same colour, a long one and a short one. When your child says just “red”, ask “The long one or the short one?” and wait for the detail.',
    say: '“Red at the bottom. Blue on top.” … “The long one or the short one?” Then, when comparing: “Same?” or “What is different?”',
    answer:
      'Pointing to a block or a picture, a sign, a word, a button on their device, or showing with their hands. Any of these is telling.',
    stuck:
      'Use just two blocks, or let the book be lower so they can peek at the first one. If a building does not match, that is fine: talk about what is different and change it together.'
  },
  'word-detective': {
    when: 'At the table, or with things around the house',
    aim: 'Practise building, reading and using a short word',
    need: 'Letter tiles or magnetic letters (only the ones your child has been taught), and two or three real things: a map, a hat, a cup.',
    steps:
      'Say a word slowly, one sound at a time. Your child finds a letter for each sound. Touch each letter together and say its sound, then slide your finger along and say the word. Then use it: “Give me the map.” Next, change one letter: “Now make it mat.”',
    say: '“m … a … p. map!” … “Which letter do we change to make mat?”',
    answer:
      'Putting the letters in, pointing to each letter while you say the sound, saying or signing the word, or handing over the real thing. Building the word and knowing what it means are two different things: notice each.',
    stuck:
      'Show two letters to choose from, not all of them. Say the first sound again and stretch it. If the meaning is the hard part, put the real thing next to its word.'
  },
  'change-of-plan': {
    when: 'Before a change, such as a closed room, a visitor or a cancelled outing',
    aim: 'Practise understanding a change of plan',
    need: 'Your child’s picture schedule (or quick drawings of today’s activities), and a card or sticky note that says “Not today”.',
    steps:
      'Before the change, sit with the schedule. Show what is different: move the card, or put it on “Not today”. Point to the rest and say “Same.” If something is cancelled, offer two choices for instead. Then go through the day with the new plan.',
    say: '“Different: we choose a book in the classroom today.” … “Same: snack, then play.” … “No music today. Painting or building?”',
    answer:
      'Pointing to the card that changed, moving it themselves, signing or saying “different” or “same”, or choosing on their device. Asking “Where do I go?” or “I need a minute” is a good answer too.',
    stuck:
      'Show just two cards: the one that changed and one that stays the same. Answer every “Where?” and let them take a minute before the change.'
  },
  'tell-my-day': {
    when: 'At home time or tea time',
    aim: 'Practise telling someone about the day',
    need: 'Two or three photos from today (or quick drawings), and a listener who was not there.',
    steps:
      'Lay the pictures out in order: who was there, what happened, how it ended. Tell one of your own first. Then let your child tell theirs, pointing to each picture. The listener asks one question, such as “What was the best bit?”, and waits for the answer.',
    say: '“Tell Dad about the playground.” … (point to the next picture and wait) … “What was the best bit?”',
    answer:
      'Words, signs, pointing to each picture, or their communication aid. A whole story in any of these counts.',
    stuck:
      'Point to the next picture and wait. If needed, start the sentence (“I went down…”) and let them finish it in their own way.'
  },
  'enough-for-everyone': {
    when: 'At lunch or snack time',
    aim: 'Practise giving one to each person',
    need: 'Real cups (or plates, or spoons), a few more than there are people.',
    steps:
      'Set the first places yourself, saying “One for you, one for you.” Then let your child give out the rest: one for each person sitting down. Ask “Does everyone have one?” and let them check by looking or pointing at each person. When someone new sits down, ask again.',
    say: '“One for you.” … “Does everyone have one?” … “Who still needs one?”',
    answer:
      'Putting a cup in front of each person, pointing at each person in turn, saying or signing “one”, or showing on their device who still needs one. Any of these counts.',
    stuck:
      'Point to the next person without a cup and wait. If two cups land at one place, ask that person “How many do you have?” and let your child take one back.'
  },
  'something-missing': {
    when: 'At craft time (or snack time)',
    aim: 'Practise solving a small problem',
    need: 'Real art materials with one thing left out: paint and paper without the brush, and a sponge nearby. (At snack time: a yoghurt without a spoon.)',
    steps:
      'Put everything out except the one thing. Say “Here you are” and wait, without hinting. If they ask for it, give it straight away. If they find something else that works, let them use it. If they come to you for help, look for it together. If they say they are finished, accept it and tidy up. Otherwise, enjoy the painting.',
    say: '“Here you are.” (then wait) Afterwards: “You asked for the brush!” or “You found another way!”',
    answer:
      'Looking at you or at the missing thing, reaching, pointing, a sign, a word, their device, fetching something else, pulling you along to help, or showing “finished”. Any of these is an answer.',
    stuck:
      'Wait a little longer, then hold up the missing thing and say its name once. Keep it light: the point is a small problem with a happy ending, not a test.'
  },
  'take-turns': {
    when: 'Playing together',
    aim: 'Practise taking turns',
    need: 'About ten blocks (or cups or boxes to stack), on the floor or a table between you.',
    steps:
      'Sit near your child. Put one block down and say “My turn.” Slide the next block towards them and say “Your turn.” Wait. Keep going, one block each, until the tower falls or they have had enough. Knocking it down together can be the fun ending.',
    say: '“My turn.” … “Your turn.” (then wait)',
    answer:
      'They add the block, push it towards the tower, hand it back for you to place, or look at where it should go. Any of these is their turn.',
    stuck:
      'Slide the block a little closer, point to the tower and wait again. If they take two turns or want to build alone, that is fine: join in with “My turn” next time. If they lose interest, stop and try another day.'
  }
};

export const homeCardFor = goalId => HOME_CARDS[goalId] || null;

localize(HOME_CARDS, ['when', 'aim', 'need', 'steps', 'say', 'answer', 'stuck']);
