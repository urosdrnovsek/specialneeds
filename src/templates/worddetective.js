// Word Detective: build it, read it, use it (reading).
//  1. Build it. Teddy the detective has a clue in code: one box for each sound, each with a picture
//     whose first sound it is (🍎 for /a/). The child puts a letter tile in each box: tap a tile (it
//     goes into the chosen or the first empty box) or drag it to a box. Only letters the grown-up has
//     marked as taught are used, in the word and as spare tiles.
//  2. Read it. The child touches each letter in order, saying its sound, then sweeps the arrow to
//     blend the sounds into the word.
//  3. Use it. Teddy is stuck (lost at a fork in the path, a stream in the way…). The note says what
//     will help. The child gives Teddy the thing the word names (tap it, or drag it to Teddy), chosen
//     from things whose words differ by one sound. Teddy uses it, and the case moves on.
//  On the next turn the clue changes one sound (map → mat → hat): the old letters stay, the child
//  finds the box whose picture changed, takes that letter out and puts the new one in.
// The grown-up sees two things apart, because they are different achievements: whether the child
// built the word with no wrong letter and no help, and whether they chose what it means first time
// with no help. Each part starts without the help glow of the last. Neither is a test of reading.
// Ages 3–5 and 5–8: three-sound words (3–5 with the changed box shown); 8–12: four-sound words too.
import { html, raw } from '../core/html.js';
import { pickTarget } from '../engine/session.js';
import { rng } from '../core/util.js';
import { bandStep } from '../core/age.js';
import { tile } from '../art/tokens.js';
import { teddy } from '../art/scenes.js';
import { kept, keptTick } from '../engine/keep.js';

// ---------- a picture for each sound (its first sound), with spares when one is the clue word ----------
const KEYS = {
  a: ['apple', '🐜'],
  b: ['bus', 'bed', '🍌'],
  c: ['cup', 'cap', '🐄'],
  d: ['duck', 'drum', '🦕'],
  e: ['egg', '🐘'],
  f: ['fan', 'flag', '🐟'],
  g: ['gate', '🦍'],
  h: ['hat', '🐴', '🏠'],
  i: ['ink', '🦎'],
  j: ['jam', '🧃'],
  k: ['kite', '🦘'],
  l: ['lemon', 'lamp', '🦁'],
  m: ['mug', 'map', '🐒'],
  n: ['net', '👃', '🍜'],
  o: ['🐙', '🦦'],
  p: ['pen', 'pan', '🐷'],
  r: ['rug', '🌈', '🤖'],
  s: ['sun', '🧦', '🐍'],
  t: ['tent', 'tub', '🐯'],
  u: ['umbrella', '🦄'],
  v: ['🚐', '🎻'],
  w: ['🕸️', '🍉']
};
// Names for the pictures, for screen readers and for the grown-up (never shown to the child).
const KEY_NAMES = {
  '🐜': 'ant',
  '🐘': 'elephant',
  '🦍': 'gorilla',
  '🐴': 'horse',
  '🦎': 'lizard',
  '🧃': 'juice',
  '🦘': 'kangaroo',
  '👃': 'nose',
  '🐙': 'octopus',
  '🦦': 'otter',
  '🌈': 'rainbow',
  '🧦': 'sock',
  '🦄': 'unicorn',
  '🚐': 'van',
  '🎻': 'violin',
  '🕸️': 'web',
  '🍉': 'watermelon',
  '🍌': 'banana',
  '🐄': 'cow',
  '🦕': 'dinosaur',
  '🐟': 'fish',
  '🏠': 'house',
  '🦁': 'lion',
  '🐒': 'monkey',
  '🍜': 'noodles',
  '🐷': 'pig',
  '🤖': 'robot',
  '🐍': 'snake',
  '🐯': 'tiger'
};
const keyName = k => KEY_NAMES[k] || k;

// ---------- the things a word can name, what Teddy needs, and what he does with it ----------
export const ITEMS = {
  map: ['map', 'The path splits in two. Which way now?', 'reads the map and finds the way'],
  mat: ['mat', 'Muddy boots! We can’t go inside like this.', 'wipes his boots on the mat'],
  hat: ['hat', 'The sun is so hot!', 'puts on the hat and keeps cool'],
  hut: ['🛖', 'Rain is coming!', 'shelters in the hut until the rain stops'],
  net: ['net', 'The clue blew away on the wind!', 'catches the clue with the net'],
  nut: [
    '🥜',
    'A squirrel knows the way, but it is hungry.',
    'gives the squirrel a nut, and it shows the way'
  ],
  cap: ['cap', 'The sun is in my eyes. I can’t read the sign!', 'puts on the cap and reads the sign'],
  cup: ['cup', 'I’m so thirsty!', 'drinks some water from the cup'],
  pup: ['🐕', 'We lost the trail. Who can sniff it out?', 'follows the pup, who sniffs out the trail'],
  pen: ['pen', 'Quick, a clue! I must write it down.', 'writes the clue down with the pen'],
  pin: ['pin', 'The clue keeps falling off the board.', 'pins the clue to the board'],
  bin: ['bin', 'There is rubbish all over the path.', 'puts the rubbish in the bin'],
  fan: ['fan', 'It is too hot to think!', 'cools down with the fan'],
  can: ['can', 'I’m hungry. Lunch is in here somewhere.', 'opens the can of beans for lunch'],
  pan: ['pan', 'I need to cook these eggs.', 'cooks the eggs in the pan'],
  van: ['🚐', 'The next clue is far away.', 'drives the van to the next clue'],
  log: ['log', 'A stream is in the way!', 'walks across the stream on the log'],
  dog: ['🐶', 'Which way did the thief go?', 'follows the dog, who sniffs out the way'],
  rug: ['rug', 'My feet are so cold on the floor.', 'sits on the warm rug'],
  mug: ['mug', 'Brr! A hot drink would help.', 'drinks hot cocoa from the mug'],
  box: ['box', 'Where can I keep the clues safe?', 'locks the clues in the box'],
  fox: ['🦊', 'Who knows the way through the dark wood?', 'follows the fox through the wood'],
  bed: ['bed', 'I’m so sleepy after all that.', 'goes to sleep in the bed'],
  bus: ['bus', 'The clue is in town, far away.', 'takes the bus to town'],
  tub: ['tub', 'The dog is all muddy!', 'washes the dog in the tub'],
  jam: ['jam', 'This toast is so dry.', 'spreads jam on the toast'],
  lid: ['lid', 'The pot is bubbling over!', 'puts the lid on the pot'],
  pot: ['pot', 'Time to make some soup.', 'makes soup in the pot'],
  lamp: ['lamp', 'The cave is so dark!', 'lights up the cave with the lamp'],
  tent: ['tent', 'It is night. Where can I sleep?', 'sleeps in the tent'],
  drum: ['drum', 'My friends are far away. How can they hear me?', 'bangs the drum, and his friends come'],
  flag: ['flag', 'A boat is going past. How can they see me?', 'waves the flag, and the boat stops'],
  nest: ['🪺', 'An egg fell out of the tree!', 'puts the egg back in the nest'],
  frog: ['🐸', 'The pond is too wide to jump.', 'follows the frog across the stepping stones'],
  crab: ['🦀', 'The rope is tied in a tight knot.', 'asks the crab to snip the rope with its claw']
};
/** "goes to sleep in the bed" → "go to sleep in the bed". The finished picture shows Teddy with the
 * thing (beside him or in his paw), not yet using it, so the words say what he can do now. */
const canDo = s =>
  s
    .replace(/^(\w+)/, w =>
      w === 'goes' ? 'go' : /(ch|sh)es$/.test(w) ? w.slice(0, -2) : w.replace(/s$/, '')
    )
    .replace(/ and (finds|keeps|reads) /, (m, v) => ` and ${v.slice(0, -1)} `);
// Things too big to hold, or that walk: they stand on the ground beside Teddy. The rest are in his hand.
const GROUND = [
  'mat',
  'hut',
  'pup',
  'bin',
  'van',
  'log',
  'dog',
  'rug',
  'fox',
  'bed',
  'bus',
  'tub',
  'tent',
  'frog',
  'crab'
];
// A case: one word, then words made by changing one sound at a time.
const CHAINS = [
  ['map', 'mat', 'hat', 'hut'],
  ['net', 'nut', 'hut'],
  ['cap', 'cup', 'pup'],
  ['pen', 'pin', 'bin'],
  ['fan', 'can', 'pan', 'van'],
  ['log', 'dog'],
  ['rug', 'mug'],
  ['box', 'fox'],
  ['pot'],
  ['bed'],
  ['jam'],
  ['tub'],
  ['lid'],
  ['bus']
];
const BIG = [['nest'], ['lamp'], ['tent'], ['drum'], ['flag'], ['frog'], ['crab']];
export const STARTS = [...CHAINS, ...BIG].map(c => c[0]).filter((w, i, a) => a.indexOf(w) === i);
const chainOf = (w, big) => [...(big ? BIG : []), ...CHAINS].find(c => c[0] === w) || [w];
/** A word whose every letter has been taught (one letter for each sound; no digraphs). */
const readable = (w, taught) => [...w].every(l => taught.includes(l) && KEYS[l]);
/** Words that differ from w by one letter (the same length), for the things to choose from. */
const near = w =>
  Object.keys(ITEMS).filter(
    x => x !== w && x.length === w.length && [...x].filter((l, i) => l !== w[i]).length === 1
  );

/** The picture for a sound in this word: not the clue word itself, and not one of the things. */
function keyFor(l, avoid) {
  return KEYS[l].find(k => !avoid.includes(k)) || KEYS[l][KEYS[l].length - 1];
}

export const icon = `<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="4" y="34" width="16" height="18" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="2.5"/><rect x="24" y="34" width="16" height="18" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="2.5"/><rect x="44" y="34" width="16" height="18" rx="3" fill="#ffe08a" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="26" cy="18" r="11" fill="#e8f4fb" stroke="#2e3a3f" stroke-width="3"/><path d="M34 26L44 34" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round"/><path d="M8 58H56" stroke="#2e3a3f" stroke-width="2.5" stroke-linecap="round" marker-end=""/><path d="M50 54L56 58L50 62" fill="none" stroke="#2e3a3f" stroke-width="2.5" stroke-linecap="round"/></svg>`;

export default {
  id: 'worddetective',
  icon,
  make({ goal, state, entry, round, seed, activity }) {
    const r = rng(seed + round * 53),
      step = bandStep(state.child),
      taught = state.child.taught || [],
      calm = state.child.calm;
    // Carry on with the case (change one sound), or start a new one.
    let prev = null,
      word;
    const c = activity.case;
    const next = c && c.list[c.at + 1];
    if (next && readable(next, taught)) {
      prev = c.list[c.at];
      word = next;
      c.at++;
    } else {
      word = pickTarget(state, entry, goal, round, seed, activity.bag);
      // A word the game cannot show falls back to a start word made of taught letters only.
      if (!ITEMS[word])
        word =
          STARTS.find(w => readable(w, taught)) || Object.keys(ITEMS).find(w => readable(w, taught)) || 'map';
      activity.bag.push(word);
      activity.case = { list: chainOf(word, step === 2), at: 0 };
    }
    const letters = [...word];
    // The things to choose from: words one sound away first (map: mat, cap), then others.
    const others = Object.keys(ITEMS).filter(x => x !== word && !near(word).includes(x));
    const things = [word, ...r.shuffle(near(word)), ...r.shuffle(others)].slice(0, calm ? 2 : 3);
    // No sound picture shows the clue word or one of the things.
    const avoid = [...things, ...things.map(x => ITEMS[x][0])];
    const keys = letters.map(l => keyFor(l, avoid));
    // The tiles: the letters needed now, and spare taught letters.
    const need = prev ? letters.filter((l, i) => l !== prev[i]) : letters;
    const spares = r
      .shuffle(taught.filter(l => KEYS[l] && !letters.includes(l)))
      .slice(0, calm ? 0 : [1, 2, 3][step]);
    const tiles = r.shuffle([...need, ...spares]).map((l, k) => ({ l, k }));
    // A change of one sound starts with the old word in the boxes.
    const slots = prev ? [...prev].map(l => ({ l, k: null })) : letters.map(() => null);
    return {
      target: word,
      step,
      prev,
      letters,
      keys,
      tiles,
      slots,
      changed: prev ? letters.findIndex((l, i) => l !== prev[i]) : -1,
      sel: null,
      placed: [],
      phase: 'build',
      read: 0,
      things: r.shuffle(things),
      buildWrong: 0,
      meaningWrong: 0,
      buildHelp: 0,
      useHelp: 0,
      given: null
    };
  },
  say(t) {
    if (t.phase === 'build')
      return t.prev
        ? `New clue! One sound changed. Find the letter that does not match its picture, and change it.`
        : `Teddy’s clue is in code. Each picture starts with a sound. Find its letter.`;
    if (t.phase === 'read')
      return t.read < t.letters.length
        ? 'Read it: touch each letter and say its sound.'
        : 'Now slide along the arrow and say the word.';
    return `Teddy says: “${ITEMS[t.target][1]}” The note says what will help. Give it to Teddy.`;
  },
  doneSay: t => `Now Teddy can ${canDo(ITEMS[t.target][2])}!`,
  donePic: t => tile(ITEMS[t.target][0], 'lg'),
  // What the grown-up sees: built (no wrong letter) and meaning (first choice), kept apart.
  // Each counts only with no wrong try and no help in that part.
  marks: t => ({ b: t.buildWrong || t.buildHelp ? 0 : 1, m: t.meaningWrong || t.useHelp ? 0 : 1 }),
  model(t) {
    if (t.phase === 'build') {
      const i = nextSlot(t);
      if (i < 0) return '';
      if (t.slots[i]) return `This picture changed: ${keyName(t.keys[i])}. Take out its letter.`;
      return `${keyName(t.keys[i])} starts with ${t.letters[i]}. Find the letter ${t.letters[i]}.`;
    }
    if (t.phase === 'read')
      return t.read < t.letters.length
        ? `Touch ${t.letters[t.read]} and say its sound.`
        : `Slide along the arrow: ${t.letters.join('-')}, ${t.target}.`;
    return `The note says “${t.target}”. Give Teddy the ${t.target}.`;
  },
  cue: t => cueOf(t),
  focus: t => cueOf(t),
  // Toolbar: Change my answer takes the last letter put in back out.
  undo(t, st) {
    if (st.done || t.phase !== 'build' || !t.placed.length) return null;
    const k = t.placed[t.placed.length - 1];
    return ['wdSlot', String(t.slots.findIndex(s => s?.k === k))];
  },
  view(t, st) {
    const boxes = t.letters.map((l, i) => {
      const s = t.slots[i],
        show = t.step === 0 && t.prev && i === t.changed && s && s.l !== l;
      if (t.phase !== 'build')
        return html`<li class="wd-box">
          <span class="wd-key">${raw(tile(t.keys[i]))}</span>
          ${t.phase === 'read'
            ? html`<button
                class="wd-letter ${i < t.read ? 'said' : ''} ${st.wrongId === 'r' + i ? 'nope' : ''}"
                data-act="wdSound"
                data-arg="${i}"
                aria-label="Letter ${l}${i < t.read ? ' (said)' : ''}"
              >
                ${l}<i class="wd-dot" aria-hidden="true"></i>
              </button>`
            : html`<span class="wd-letter said">${l}</span>`}
        </li>`;
      return html`<li class="wd-box">
        <span class="wd-key ${show ? 'wd-new' : ''}">${raw(tile(t.keys[i]))}</span>
        <button
          class="wd-slot ${s ? 'full' : ''} ${t.sel === i ? 'sel' : ''} ${st.wrongId === 's' + i
            ? 'nope'
            : ''}"
          data-act="wdSlot"
          data-arg="${i}"
          data-drop="slot:${i}"
          aria-label="Sound ${i + 1}: the first sound in ${keyName(t.keys[i])}${s
            ? ', letter ' + s.l
            : ', empty'}"
        >
          ${s ? s.l : ''}
        </button>
      </li>`;
    });
    const code = html`<ol class="wd-code" aria-label="The clue">
      ${boxes}
    </ol>`;
    if (t.phase === 'build')
      return html`<div class="wd wd-build">
        ${code}
        <div class="wd-tiles" role="group" aria-label="Letter tiles">
          ${t.tiles.map(
            x =>
              html`<button
                class="wd-tile ${st.wrongId === 't' + x.k ? 'nope' : ''}"
                data-act="wdTile"
                data-arg="${x.k}"
                data-drag="tile:${x.k}"
                ${kept(t.placed.includes(x.k), 'gap')}
                aria-label="Letter ${x.l}"
              >
                ${x.l}
              </button>`
          )}
        </div>
      </div>`;
    if (t.phase === 'read')
      return html`<div class="wd wd-read">
        ${code}
        <button
          class="wd-blend ${t.read < t.letters.length ? 'wait' : ''}"
          data-act="wdBlend"
          aria-label="Blend the sounds into a word"
        >
          <span aria-hidden="true">${t.letters.map(() => '•').join(' ')} ➜</span>
        </button>
      </div>`;
    // Use it: Teddy, what he needs, the note, and the things.
    const given = st.done ? t.target : null;
    return html`<div class="wd wd-use">
      <div class="wd-case">
        <div class="wd-teddy ${given ? 'happy' : ''}" data-drop="teddy">
          ${raw(teddy({ mood: given ? 'happy' : 'ok' }))}
          ${given
            ? html`<span class="wd-given ${GROUND.includes(given) ? 'ground' : 'held'}"
                >${raw(tile(ITEMS[given][0], 'lg'))}</span
              >`
            : ''}
        </div>
        <div class="wd-talk">
          <p class="wd-need">“${ITEMS[t.target][1]}”</p>
          <p class="wd-note" aria-label="The note says ${t.target}">${t.target}</p>
        </div>
      </div>
      <div class="wd-things" role="group" aria-label="Things to give Teddy">
        ${t.things.map(
          x =>
            html`<button
              class="wd-thing ${st.wrongId === 'g' + x ? 'nope' : ''}"
              data-act="wdGive"
              data-arg="${x}"
              data-drag="thing:${x}"
              ${kept(given === x, 'card')}
              aria-label="${x}"
            >
              ${raw(tile(ITEMS[x][0], 'lg'))}${keptTick(given === x)}
            </button>`
        )}
      </div>
    </div>`;
  },
  act: {
    // A tile goes into the chosen box, or the first empty one.
    wdTile(t, st, k) {
      if (t.phase !== 'build') return;
      const x = t.tiles[+k];
      if (!x || t.placed.includes(x.k)) return;
      const i = t.sel !== null && !t.slots[t.sel] ? t.sel : t.slots.findIndex(s => !s);
      if (i < 0) {
        st.sayNow = 'Every box has a letter. Tap the one whose picture changed to take it out.';
        return 'step';
      }
      return place(t, st, x, i);
    },
    // A box: choose it (empty), or take its letter out (full).
    wdSlot(t, st, i) {
      if (t.phase !== 'build') return;
      i = +i;
      const s = t.slots[i];
      if (!s) {
        t.sel = t.sel === i ? null : i;
        return 'step';
      }
      // A letter that already matches its picture stays (in a change of one sound, only one changes).
      if (s.l === t.letters[i] && s.k === null) {
        st.wrongId = 's' + i;
        st.wrongSay = `${keyName(t.keys[i])} starts with ${s.l}: that sound did not change.`;
        t.buildWrong++;
        return 'wrong';
      }
      t.slots[i] = null;
      if (s.k !== null) t.placed = t.placed.filter(k => k !== s.k);
      t.sel = i;
      st.sayNow = s.k === null ? `Out comes ${s.l}. Which letter now?` : null;
      return 'step';
    },
    // Read it: each sound in order, then blend.
    wdSound(t, st, i) {
      if (t.phase !== 'read') return;
      i = +i;
      if (i < t.read) {
        st.sayNow = t.letters[i];
        return 'step';
      }
      if (i !== t.read) {
        st.wrongId = 'r' + i;
        st.sayNow = 'Start at the left, and go one by one.';
        return 'miss';
      }
      t.read++;
      st.sayNow = t.letters[i];
      return 'step';
    },
    wdBlend(t, st) {
      if (t.phase !== 'read') return;
      if (t.read < t.letters.length) {
        st.sayNow = 'First touch each letter and say its sound.';
        return 'step';
      }
      t.phase = 'use';
      st.level = st.start || 0; // what the word means is its own question: no glow carried over from building it
      st.sayNow = `${t.letters.join('-')}: ${t.target}!`;
      return 'step';
    },
    // Use it: give Teddy the thing the word names.
    wdGive(t, st, x) {
      if (t.phase !== 'use' || !ITEMS[x]) return;
      if (x !== t.target) {
        t.meaningWrong++;
        st.wrongId = 'g' + x;
        st.wrongSay = `That is a ${x}. The note says “${t.target}”.`;
        return 'wrong';
      }
      t.given = x;
      t.useHelp = st.level || 0;
      return 'right';
    }
  },
  drop(t, st, drag, drop) {
    if (drag.startsWith('tile:') && drop.startsWith('slot:')) {
      if (t.phase !== 'build') return;
      const x = t.tiles[+drag.slice(5)],
        i = +drop.slice(5);
      if (!x || t.placed.includes(x.k)) return;
      if (t.slots[i]) {
        st.sayNow = 'That box has a letter. Take it out first.';
        return 'step';
      }
      return place(t, st, x, i);
    }
    if (drag.startsWith('thing:') && drop === 'teddy') return this.act.wdGive(t, st, drag.slice(6));
  },
  praise: () => 'Case solved!'
};

/** Where help points next. */
function cueOf(t) {
  if (t.phase === 'build') {
    const i = nextSlot(t);
    if (i < 0) return null;
    if (t.slots[i]) return `[data-act="wdSlot"][data-arg="${i}"]`;
    const k = t.tiles.find(x => x.l === t.letters[i] && !t.placed.includes(x.k))?.k;
    return `[data-act="wdTile"][data-arg="${k}"]`;
  }
  if (t.phase === 'read')
    return t.read < t.letters.length ? `[data-act="wdSound"][data-arg="${t.read}"]` : '[data-act="wdBlend"]';
  return `[data-act="wdGive"][data-arg="${t.target}"]`;
}
/** The box to work on next: the changed one still holding its old letter, else the first empty one. */
function nextSlot(t) {
  const old = t.slots.findIndex((s, i) => s && s.l !== t.letters[i]);
  if (old >= 0) return old;
  return t.slots.findIndex(s => !s);
}
/** Put tile x in box i: the right letter stays; another letter says its own sound and comes back. */
function place(t, st, x, i) {
  if (x.l !== t.letters[i]) {
    t.buildWrong++;
    st.wrongId = 't' + x.k;
    st.wrongSay = `That is ${x.l}, like ${keyName(KEYS[x.l][0])}. Listen: ${keyName(t.keys[i])}.`;
    return 'wrong';
  }
  t.slots[i] = { l: x.l, k: x.k };
  t.placed.push(x.k);
  t.sel = null;
  if (t.slots.every((s, j) => s && s.l === t.letters[j])) {
    t.phase = 'read';
    t.buildHelp = st.level || 0;
    st.level = st.start || 0;
    st.sayNow = 'You built the word! Now read it.';
  }
  return 'step';
}
