// Barrier Builders: a barrier game for one phone and a handful of real blocks. The child and a grown-up
// have the same blocks, with something standing between them (a book or a box lid) so neither can see
// the other's building.
//  1. “Your turn to tell me”: the child sees a model of 2–4 blocks on the screen. The grown-up cannot
//     see it. The child tells them how to build it by pointing to the pictures, using the talking
//     board or their own communication device, signing or speaking. The grown-up builds exactly what
//     they understood, with real blocks.
//  2. They compare: the phone is turned round and the grown-up puts their tower next to the picture.
//     A difference is a real reason to talk (“What is different?”), not a mistake.
//  3. Roles swap. “My turn to tell you”: the child looks away while the grown-up looks at a second
//     model and builds it, hidden behind the barrier, with their real blocks.
//  4. “Your turn to build”: the grown-up tells, the child builds on the screen (tap a block, then tap
//     where it goes, or drag it there). Then they compare: the model appears beside the child's
//     building. Not the same yet? They talk about what is different and change it.
// A large turn card marks each handoff, and either person can tap Ready. Nothing is timed, and the app
// never judges what the child said: only the grown-up knows that.
import { term } from '../data/terms.js';
import { tr } from '../core/i18n.js';
import { html, raw } from '../core/html.js';
import { kept } from '../engine/keep.js';
import { pickTarget } from '../engine/session.js';
import { bandOf } from '../core/age.js';
import { rng } from '../core/util.js';
import { actionPic } from '../art/actions.js';
import { targetsFor } from '../data/goals.js';
import { PAINT, WHICH, makeWhich, blockMark, blockJoin } from './barrierwhich.js';

const O = '#2b2118';
export { PAINT };
const COLOURS = Object.keys(PAINT);
const BW = 60, // a block's width and height in the drawings
  BH = 34,
  GAP = 8, // the space between two columns that stand next to each other
  COLS = 3, // the child's building area has three places on the table
  TALL = 4, // at most four blocks in one tower
  COLW = 64, // one place on the table (a block and a little room each side)
  SIDE = 12, // room beside a model on its table
  PLANK = 10, // the table top, the same in every picture
  AREA_H = TALL * BH + 20, // the building area above the table
  TABLE_W = COLS * COLW + (COLS - 1) * 4 + 16; // three places, the gaps between them, and the ends

/** One block whose bottom face rests at y = base. Studs on top are covered by a block put on it. Each
 * colour has its own mark (see blockMark), and light and shade on the faces separate touching blocks. */
function block(colour, x, base) {
  const y = base - BH,
    c = PAINT[colour];
  return `<g class="bb-block" data-colour="${colour}"><rect x="${x + 10}" y="${y - 6}" width="12" height="8" rx="2" fill="${c}" stroke="${O}" stroke-width="2"/><rect x="${x + BW - 22}" y="${y - 6}" width="12" height="8" rx="2" fill="${c}" stroke="${O}" stroke-width="2"/><rect x="${x}" y="${y}" width="${BW}" height="${BH}" rx="4" fill="${c}" stroke="${O}" stroke-width="2.5"/>${blockJoin(x, BW, y, BH)}${blockMark(colour, x, BW, y, BH)}</g>`;
}
/** A column of blocks standing on the table at y = base, bottom block first (each rests on the one below). */
const column = (list, x, base) => list.map((c, j) => block(c, x, base - j * BH)).join('');

/** The columns that have blocks, left to right: two buildings are the same when these are the same
 * (so “a red block next to a blue one” matches wherever on the table it stands). */
export const shape = cols => cols.filter(c => c.length);
export const same = (a, b) => JSON.stringify(shape(a)) === JSON.stringify(shape(b));

/** The table top: the same wood, thickness and shade in the model and in the building area. */
const plank = (x, y, w) =>
  `<rect class="bb-plank" x="${x}" y="${y}" width="${w}" height="${PLANK}" rx="3" fill="#c8935a"/><path d="M${x + 2} ${y + PLANK - 1.5}H${x + w - 2}" stroke="#a8743f" stroke-width="3"/>`;
/** A model's size in drawing units: width, and height from the tallest stud to the bottom of the table. */
export const modelSize = cols => {
  const list = shape(cols);
  return [
    list.length * BW + (list.length - 1) * GAP + 2 * SIDE,
    Math.max(2, ...list.map(c => c.length)) * BH + 18 + PLANK
  ];
};
/** A picture of a building: the columns next to each other on a table top, seen from the front. It is
 * drawn at the screen's one scale (--px per unit), the same as the child's building area. */
export function modelSvg(cols, cls = 'bb-model') {
  const list = shape(cols),
    [width, height] = modelSize(cols),
    base = height - PLANK;
  const blocks = list.map((c, i) => column(c, SIDE + i * (BW + GAP), base)).join('');
  return `<svg viewBox="0 0 ${width} ${height}" class="${cls}" style="--w:${width};--h:${height}" aria-hidden="true">${plank(0, base, width)}${blocks}</svg>`;
}

/** Words for a building, for screen readers and the grown-up's notes: “red on blue, next to yellow”. */
export function describe(cols) {
  return shape(cols)
    .map(c =>
      c.length === 1
        ? term(c[0])
        : [...c]
            .reverse()
            .map(term)
            .join(' ' + tr('on top of') + ' ')
    )
    .join(', ' + tr('next to') + ' ');
}

/** A model of n blocks: one tower, a row next to each other, or a mix of both. */
export function makeModel(kind, colours, r) {
  const n = colours.length;
  if (n < 2 || kind === 'tower') return [colours];
  if (kind === 'row' && n <= COLS) return colours.map(c => [c]);
  // A mix: at least one block on top of another and at least two columns.
  const sizes =
    n === 2
      ? r.next() < 0.5
        ? [2]
        : [1, 1]
      : n === 3
        ? r.pick([
            [2, 1],
            [1, 2]
          ])
        : r.pick([
            [2, 2],
            [3, 1],
            [1, 3],
            [2, 1, 1],
            [1, 2, 1],
            [1, 1, 2]
          ]);
  let k = 0;
  return sizes.map(s => colours.slice(k, (k += s)));
}

// ---------- pictures for the cards and buttons ----------
const svg = (body, view = '0 0 64 64', cls = 'bb-pic') =>
  `<svg viewBox="${view}" class="${cls}" aria-hidden="true">${body}</svg>`;
/** Two hands lowering a block onto a short tower: the hands hold the block's sides (they overlap its
 * edges), and a small gap above the tower shows it is on its way down. */
export const HANDS = svg(
  `${plank(6, 112, 148)}${column(['red', 'blue'], 50, 112)}<path d="M4 76Q18 44 44 26M156 76Q142 44 116 26" stroke="#5b7fbf" stroke-width="14" stroke-linecap="round" fill="none"/>${block('yellow', 50, 32)}<rect x="38" y="10" width="17" height="28" rx="7" fill="#f2c7a5" stroke="${O}" stroke-width="2.5"/><rect x="105" y="10" width="17" height="28" rx="7" fill="#f2c7a5" stroke="${O}" stroke-width="2.5"/><path d="M49 18H55M49 25H55M49 32H55M111 18H105M111 25H105M111 32H105" stroke="${O}" stroke-width="2" stroke-linecap="round"/>`,
  '0 -12 160 136',
  'bb-pic bb-hands'
);
/** A building on the table, and a book standing up beside it as the barrier. */
const barrierPic = cols => {
  const list = shape(cols),
    wide = list.length * BW + (list.length - 1) * GAP,
    book = 14 + wide + 22;
  return svg(
    `${plank(4, 112, book + 34)}<g transform="translate(14 0)">${list
      .map((c, i) => column(c, i * (BW + GAP), 112))
      .join(
        ''
      )}</g><path d="M${book} 112V26L${book + 14} 18V104Z" fill="#7a5fb0" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/><path d="M${book + 14} 18L${book + 26} 22V108L${book + 14} 104Z" fill="#efe6cf" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/>`,
    `0 0 ${book + 42} 128`,
    'bb-pic bb-barrier'
  );
};
/** The grown-up's side before comparing: a book standing up as the barrier. */
const BOOK = svg(
  `<path d="M18 104V22L34 12V96Z" fill="#7a5fb0" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/><path d="M34 12L52 18V102L34 96Z" fill="#efe6cf" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/><path d="M38 30L48 33M38 42L48 45M38 54L48 57" stroke="#c9bd9e" stroke-width="2.5" stroke-linecap="round"/>`,
  '0 0 70 110',
  'bb-pic bb-book'
);
/** A speech bubble: someone is telling. */
const TELLING = svg(
  `<path d="M8 12H56Q60 12 60 16V40Q60 44 56 44H26L14 56V44H8Q4 44 4 40V16Q4 12 8 12Z" fill="#fff" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><circle cx="20" cy="28" r="4" fill="${O}"/><circle cx="32" cy="28" r="4" fill="${O}"/><circle cx="44" cy="28" r="4" fill="${O}"/>`
);
/** Eyes closed: look away for now. */
const LOOK_AWAY = svg(
  `<circle cx="32" cy="32" r="26" fill="#f2c7a5" stroke="${O}" stroke-width="2.5"/><path d="M18 30Q23 35 28 30M36 30Q41 35 46 30" fill="none" stroke="${O}" stroke-width="2.8" stroke-linecap="round"/><path d="M24 44Q32 48 40 44" fill="none" stroke="${O}" stroke-width="2.5" stroke-linecap="round"/>`
);
const READY = svg(
  `<circle cx="32" cy="32" r="27" fill="#4f7fd1" stroke="${O}" stroke-width="2.5"/><path d="M24 18L44 32L24 46Z" fill="#fff" stroke="${O}" stroke-width="2" stroke-linejoin="round"/>`,
  '0 0 64 64',
  'bb-btn-pic'
);
const SHOW = svg(
  `<rect x="20" y="6" width="24" height="44" rx="5" fill="#fff" stroke="${O}" stroke-width="3"/><rect x="25" y="14" width="14" height="10" fill="${PAINT.red}"/><rect x="25" y="24" width="14" height="10" fill="${PAINT.blue}"/><path d="M8 40Q8 58 32 58Q50 58 54 46M48 52L54 46L58 53" fill="none" stroke="${O}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
  '0 0 64 64',
  'bb-btn-pic'
);
const HIDE = svg(
  `<path d="M6 32Q32 8 58 32Q32 56 6 32Z" fill="#fff" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><circle cx="32" cy="32" r="8" fill="${O}"/><path d="M10 54L54 10" stroke="#d1453b" stroke-width="5" stroke-linecap="round"/>`,
  '0 0 64 64',
  'bb-btn-pic'
);
const SAME = svg(
  `<rect x="6" y="6" width="52" height="52" rx="10" fill="#e3f2dc" stroke="${O}" stroke-width="2.5"/><path d="M16 33L28 45L49 20" fill="none" stroke="#3d8a3a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,
  '0 0 64 64',
  'bb-btn-pic'
);
const CHANGE = svg(
  `<path d="M12 24H46M38 14L48 24L38 34" fill="none" stroke="#c4613f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M52 42H18M26 32L16 42L26 52" fill="none" stroke="#c4613f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
  '0 0 64 64',
  'bb-btn-pic'
);
const CLEAR = svg(
  `<path d="M10 40L34 16L50 32L30 52H18Z" fill="#f3b6c6" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><path d="M22 28L38 44M30 52H54" stroke="${O}" stroke-width="3" stroke-linecap="round"/>`,
  '0 0 64 64',
  'bb-btn-pic'
);
const COMPARE = svg(
  `<rect x="4" y="30" width="22" height="16" rx="2" fill="${PAINT.red}" stroke="${O}" stroke-width="2.5"/><rect x="4" y="46" width="22" height="16" rx="2" fill="${PAINT.blue}" stroke="${O}" stroke-width="2.5"/><rect x="38" y="30" width="22" height="16" rx="2" fill="${PAINT.red}" stroke="${O}" stroke-width="2.5"/><rect x="38" y="46" width="22" height="16" rx="2" fill="${PAINT.blue}" stroke="${O}" stroke-width="2.5"/><path d="M26 16H38M30 10L24 16L30 22M34 10L40 16L34 22" fill="none" stroke="${O}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
  '0 0 64 64',
  'bb-btn-pic'
);

// The talking board: a picture for every colour and for the two place words, plus yes and change it.
const WORDS = {
  'on top': svg(
    `<rect x="4" y="60" width="56" height="3" fill="${O}"/><rect x="16" y="40" width="32" height="20" rx="3" fill="#c9ced6" stroke="${O}" stroke-width="2.5"/><rect x="16" y="20" width="32" height="20" rx="3" fill="#fff" stroke="${O}" stroke-width="2.5"/><path d="M32 4V14M27 9L32 14L37 9" fill="none" stroke="${O}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`
  ),
  'next to': svg(
    `<rect x="2" y="56" width="60" height="3" fill="${O}"/><rect x="4" y="34" width="26" height="22" rx="3" fill="#c9ced6" stroke="${O}" stroke-width="2.5"/><rect x="34" y="34" width="26" height="22" rx="3" fill="#fff" stroke="${O}" stroke-width="2.5"/><path d="M20 20H44M38 14L44 20L38 26" fill="none" stroke="${O}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`
  ),
  yes: svg(
    `<path d="M12 33L26 47L52 18" fill="none" stroke="#3d8a3a" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`
  ),
  'change it': CHANGE.replace('bb-btn-pic', 'bb-pic')
};
const colourPic = c => svg(block(c, 2, 58).replace(/<g class="bb-block">/, '<g>'), '0 0 64 64');
const wordPic = w => (PAINT[w] ? colourPic(w) : WORDS[w]);

const phases = ['card1', 'tell', 'compare', 'card2', 'look', 'card3', 'build'];
const tray = t => t.colours.filter(c => !t.built.some(col => col.includes(c)));

/** The next move that makes the child's building more like the model (for the help glow). */
function nextMove(t) {
  for (let i = 0; i < COLS; i++) {
    const want = t.second[i] || [],
      have = t.built[i];
    if (have.some((c, j) => want[j] !== c)) return { take: i };
  }
  for (let i = 0; i < COLS; i++) {
    const want = t.second[i] || [],
      have = t.built[i];
    if (have.length < want.length) {
      const c = want[have.length];
      return t.picked === c ? { put: i } : { pick: c };
    }
  }
  return null;
}

export default {
  id: 'barrier',
  icon: `<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="2" y="54" width="60" height="6" rx="2" fill="#c8935a" stroke="${O}" stroke-width="2.5"/><rect x="6" y="38" width="18" height="16" rx="2" fill="${PAINT.red}" stroke="${O}" stroke-width="2.5"/><rect x="6" y="22" width="18" height="16" rx="2" fill="${PAINT.blue}" stroke="${O}" stroke-width="2.5"/><path d="M30 54V14L36 10V50Z" fill="#7a5fb0" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/><rect x="40" y="38" width="18" height="16" rx="2" fill="${PAINT.red}" stroke="${O}" stroke-width="2.5"/><rect x="40" y="22" width="18" height="16" rx="2" fill="${PAINT.blue}" stroke="${O}" stroke-width="2.5"/></svg>`,
  make({ goal, state, entry, round, seed, activity }) {
    // “Which one did you mean?” is the second turn (or every turn, if it is the only one chosen).
    const list = targetsFor(goal, entry, state.child);
    if (list.includes('which') && (round === 1 || list.every(k => k === 'which'))) {
      activity.bag.push('which');
      return makeWhich({ state, round, seed });
    }
    let kind = pickTarget(state, entry, goal, round, seed, [...activity.bag, 'which']);
    if (!kind || kind === 'which') kind = list.find(k => k !== 'which') || 'tower';
    activity.bag.push(kind);
    const r = rng(seed + round * 37),
      band = bandOf(state.child);
    // Two blocks to start (ages 3–5 and calm mode), three for 5–8, then four for 8–12.
    const n = state.child.calm || band === '3-5' ? 2 : band === '8-12' && round > 0 ? 4 : 3;
    const colours = r.shuffle(COLOURS).slice(0, n);
    const first = makeModel(kind, colours, r);
    // The grown-up's model uses the same blocks but is never the same building as the child's.
    let second = first;
    for (let k = 0; k < 12 && same(second, first); k++)
      second = makeModel(k < 6 ? kind : r.pick(['tower', 'row', 'mixed']), r.shuffle(colours), r);
    if (same(second, first))
      second = makeModel(kind === 'tower' ? 'row' : 'tower', [...colours].reverse(), r);
    // The second model stands in the first places on the table (the help glow builds it there).
    return {
      target: kind, // saved with the turn, so the grown-up sees each kind of building apart
      kind,
      colours,
      first,
      second: shape(second),
      phase: 'card1',
      said: [],
      retell: 0,
      built: Array.from({ length: COLS }, () => []),
      picked: null,
      checked: false
    };
  },
  say(t, st) {
    if (t.which) return WHICH.say(t, st);
    switch (t.phase) {
      case 'card1':
        return tr('Your turn to tell me! You will see some blocks. Tell your grown-up how to build them.');
      case 'tell':
        return t.retell
          ? tr('What is different? Tell me what to change.')
          : tr('Tell your grown-up how to build it: point, sign, say it or use the board.');
      case 'compare':
        return tr('Turn the phone round. Is the grown-up’s building the same as the picture?');
      case 'card2':
        return tr('My turn to tell you. Look away while the grown-up looks at the picture.');
      case 'look':
        return tr('Grown-up: build this with your blocks behind the barrier, then hide the picture.');
      case 'card3':
        return tr('Your turn to build! Listen to your grown-up and build it here.');
      default:
        return t.checked
          ? tr('Not the same yet. Talk about what is different, then change it.')
          : tr('Listen and build. Tap a block, then tap where it goes. Then compare.');
    }
  },
  doneSay: t => (t.which ? WHICH.doneSay(t) : tr('Same! You told me, I built it. I told you, you built it.')),
  donePic: t => (t.which ? WHICH.donePic(t) : modelSvg(t.second, 'bb-done-pic')),
  // The which-one turn keeps whether the child said which one before Teddy asked, or when he asked.
  how: t => (t.which ? WHICH.how(t) : null),
  model(t) {
    if (t.which) return WHICH.model(t);
    switch (t.phase) {
      case 'card1':
      case 'card2':
      case 'card3':
        return tr('When you are both ready, tap Ready.');
      case 'tell': {
        const first = shape(t.first)[0];
        return tr`Start with the bottom block: “${first[0]}”. Then say what goes on top or next to it.`;
      }
      case 'compare':
        return tr('Look at both. If they match, tap Same. If not, tap Not yet and talk about it.');
      case 'look':
        return tr('Grown-up: build it, then tap Hide it.');
      default: {
        const m = nextMove(t);
        if (!m) return tr('Tap Compare.');
        if (m.take !== undefined) return tr('Tap the top block to take it off.');
        if (m.pick) return tr`Find the ${term(m.pick)} block.`;
        return tr('Now tap where it goes.');
      }
    }
  },
  cue(t) {
    if (t.which) return WHICH.cue(t);
    switch (t.phase) {
      case 'card1':
      case 'card2':
      case 'card3':
        return '[data-act="bbReady"]';
      case 'tell':
        return '[data-act="bbReveal"]';
      case 'compare':
        return '[data-act="bbSame"]';
      case 'look':
        return '[data-act="bbHide"]';
      default: {
        const m = nextMove(t);
        if (!m) return '[data-act="bbCheck"]';
        if (m.pick) return `[data-act="bbPick"][data-arg="${m.pick}"]`;
        return `[data-act="bbPut"][data-arg="${m.take ?? m.put}"]`;
      }
    }
  },
  // Keyboard focus after a move: the next useful control, never the answer.
  focus(t) {
    if (t.which) return WHICH.focus(t);
    if (/^card/.test(t.phase)) return '[data-act="bbReady"]';
    if (t.phase === 'tell') return '[data-act="bbSay"]';
    if (t.phase === 'compare') return '[data-act="bbSame"]';
    if (t.phase === 'look') return '[data-act="bbHide"]';
    if (t.picked) return '[data-act="bbPut"]';
    return tray(t).length ? '[data-act="bbPick"]' : '[data-act="bbCheck"]';
  },
  view(t, st) {
    if (t.which) return WHICH.view(t, st);
    const ready = html`<button class="bb-ready" data-act="bbReady">${tr`${raw(READY)} Ready`}</button>`;
    // A large card at each handoff: who does what now. Either person taps Ready.
    const card = (title, pic, who, whoPic, note) =>
      html`<div class="bb bb-card-wrap">
        <div class="bb-card" role="group" aria-label="${title}">
          <p class="bb-card-title">${title}</p>
          <div class="bb-card-pic">${raw(pic)}</div>
          <p class="bb-card-who">${raw(whoPic)}<span>${who}</span></p>
          ${note ? html`<p class="bb-card-note">${note}</p>` : ''} ${ready}
        </div>
      </div>`;
    if (t.phase === 'card1')
      return card(
        tr('Your turn to tell me'),
        barrierPic(t.first),
        tr('My turn to build'),
        HANDS,
        tr('Grown-up: sit behind a book or box lid with the same blocks.')
      );
    if (t.phase === 'card2')
      return card(
        tr('My turn to tell you'),
        LOOK_AWAY,
        tr('Look away until the next card'),
        '',
        tr('Grown-up: the next screen is for you.')
      );
    if (t.phase === 'card3')
      return card(
        tr('Your turn to build'),
        HANDS,
        tr('My turn to tell you'),
        TELLING,
        tr('Grown-up: look at your blocks and tell. Keep them behind the barrier.')
      );
    const model = (cols, label) =>
      html`<div class="bb-model-box" role="img" aria-label="${label}: ${describe(cols)}">
        ${raw(modelSvg(cols))}
      </div>`;
    // One scale per screen: the model on its own gets as large as the screen allows (up to 1.5px a unit).
    const scale = cols => {
      const [w, h] = modelSize(cols);
      return `--uw:${w};--uh:${h}`;
    };
    if (t.phase === 'tell') {
      const cells = [...t.colours, 'on top', 'next to', 'yes', 'change it'];
      return html`<div class="bb bb-tell" style="${scale(t.first)}">
        ${model(t.first, tr('Your blocks'))}
        <div class="bb-board" role="group" aria-label="${tr`Talking board`}">
          ${cells.map(
            w =>
              html`<button class="bb-word ${PAINT[w] ? 'is-colour' : ''}" data-act="bbSay" data-arg="${w}">
                ${raw(wordPic(w))}<span>${term(w)}</span>
              </button>`
          )}
        </div>
        <div class="bb-strip" role="group" aria-label="${tr`What you said`}">
          ${t.said.length
            ? t.said.map(w => html`<span class="bb-said">${raw(wordPic(w))}<span>${term(w)}</span></span>`)
            : html`<span class="bb-strip-empty">${tr`Your words show here`}</span>`}
          ${t.said.length
            ? html`<button class="bb-clear" data-act="bbClear" aria-label="${tr`Clear the words`}">
                ${raw(CLEAR)}<span>${tr`Clear`}</span>
              </button>`
            : ''}
        </div>
        <button class="bb-go" data-act="bbReveal">${tr`${raw(SHOW)} Built it? Show the grown-up`}</button>
      </div>`;
    }
    if (t.phase === 'compare')
      return html`<div class="bb bb-compare" style="${scale(t.first)}">
        ${model(t.first, tr('The picture'))}
        <p class="bb-note">${tr`Grown-up: put your building next to the picture.`}</p>
        <div class="bb-pair" role="group" aria-label="${tr`Is it the same?`}">
          <button class="bb-same" data-act="bbSame">${tr`${raw(SAME)} Same`}</button>
          <button class="bb-diff" data-act="bbDiff">${tr`${raw(CHANGE)} Not yet`}</button>
        </div>
      </div>`;
    if (t.phase === 'look')
      return html`<div class="bb bb-look" style="${scale(t.second)}">
        ${model(t.second, tr('Grown-up’s blocks'))}
        <p class="bb-note">${tr`Grown-up: build this with your blocks, behind the barrier.`}</p>
        <button class="bb-go" data-act="bbHide">${tr`${raw(HIDE)} Hide it`}</button>
      </div>`;
    // Build: the blocks to use, three places on the table, and Compare.
    const left = tray(t);
    // The grown-up's side is as wide as their building (and wide enough for its label), so it opens
    // without anything moving.
    const theirs = Math.max(130, modelSize(t.second)[0]);
    const colLabel = i => {
      const c = t.built[i],
        where = [tr('Left place'), tr('Middle place'), tr('Right place')][i];
      const has = c.length
        ? tr`${where}: ${[...c]
            .reverse()
            .map(term)
            .join(' ' + tr('on top of') + ' ')}.`
        : tr`${where}: empty.`;
      if (t.picked) return tr`${has} Put the ${term(t.picked)} block here.`;
      return c.length ? tr`${has} Take the ${term(c[c.length - 1])} block off.` : has;
    };
    return html`<div
      class="bb bb-build ${t.checked ? 'checked' : ''}"
      style="--uw:${TABLE_W + 24 + theirs + 12};--uh:${AREA_H + PLANK + 12};--tw:${theirs}"
    >
      <div class="bb-tray" data-drop="tray" role="group" aria-label="${tr`Your blocks`}">
        ${(left.length ? t.colours : []).map(
          c =>
            html`<button
              ${kept(!left.includes(c), 'gap')}
              class="bb-piece ${t.picked === c ? 'on' : ''}"
              data-act="bbPick"
              data-arg="${c}"
              data-drag="b:${c}"
              aria-pressed="${t.picked === c}"
              aria-label="${tr`${term(c)} block`}"
            >
              ${raw(colourPic(c))}
            </button>`
        )}
        ${left.length ? '' : html`<span class="bb-tray-empty">${tr`All your blocks are on the table`}</span>`}
      </div>
      <!-- Both buildings stand on the same table line, at the same scale, side by side. Until the
        child compares, the grown-up's side is a closed barrier of the same size. -->
      <div class="bb-table-row">
        <div class="bb-side">
          <b>${tr`Your building`}</b>
          <div class="bb-table" role="group" aria-label="${tr`Your building`}">
            ${t.built.map(
              (c, i) =>
                html`<button
                  class="bb-col ${st.wrongId === 'c' + i ? 'nope' : ''}"
                  data-act="bbPut"
                  data-arg="${i}"
                  data-drop="c${i}"
                  ${c.length ? html`data-drag="t${i}"` : ''}
                  aria-label="${colLabel(i)}"
                >
                  ${raw(
                    `<svg viewBox="0 0 ${COLW} ${AREA_H}" aria-hidden="true">${column(c, (COLW - BW) / 2, AREA_H)}</svg>`
                  )}
                </button>`
            )}
          </div>
        </div>
        <div class="bb-side bb-theirs">
          <b>${tr`Grown-up’s blocks`}</b>
          ${t.checked
            ? html`<div class="bb-reveal">${model(t.second, tr('Grown-up’s blocks'))}</div>`
            : html`<div class="bb-hidden" aria-hidden="true">${raw(BOOK)}</div>`}
        </div>
      </div>
      ${st.done ? '' : html`<button class="bb-go" data-act="bbCheck">${tr`${raw(COMPARE)} Compare`}</button>`}
    </div>`;
  },
  // Toolbar: Change my answer puts a picked block back, or takes the last placed block off the table.
  undo(t, st) {
    if (t.which) return WHICH.undo(t, st);
    if (st.done || t.phase !== 'build') return null;
    if (t.picked) return ['bbPick', t.picked];
    const c = (t.moves || []).filter(i => t.built[i]?.length).at(-1);
    return c === undefined ? null : ['bbPut', String(c)];
  },
  act: {
    ...WHICH.act,
    bbReady(t, st) {
      if (st.done || !/^card/.test(t.phase)) return;
      t.phase = phases[phases.indexOf(t.phase) + 1];
      return 'say';
    },
    // The talking board never has a wrong answer: each word is said aloud and added to the strip.
    bbSay(t, st, w) {
      if (st.done || t.phase !== 'tell') return;
      t.said = [...t.said, w].slice(-8);
      st.sayNow = w;
      return 'step';
    },
    bbClear(t, st) {
      if (st.done || t.phase !== 'tell') return;
      t.said = [];
      return 'step';
    },
    bbReveal(t, st) {
      if (st.done || t.phase !== 'tell') return;
      t.phase = 'compare';
      return 'say';
    },
    bbSame(t, st) {
      if (st.done || t.phase !== 'compare') return;
      t.phase = 'card2';
      return 'say';
    },
    // Not the same yet: a real reason to talk. Back to telling, with what to change.
    bbDiff(t, st) {
      if (st.done || t.phase !== 'compare') return;
      t.retell++;
      t.said = [];
      t.phase = 'tell';
      return 'say';
    },
    bbHide(t, st) {
      if (st.done || t.phase !== 'look') return;
      t.phase = 'card3';
      return 'say';
    },
    bbPick(t, st, c) {
      if (st.done || t.phase !== 'build' || !tray(t).includes(c)) return;
      t.picked = t.picked === c ? null : c;
      return 'step';
    },
    // A place on the table: put the chosen block on top, or take the top block back.
    bbPut(t, st, arg) {
      if (st.done || t.phase !== 'build') return;
      const col = t.built[+arg];
      if (!col) return;
      if (t.picked) {
        if (col.length >= TALL) {
          st.sayNow = tr('That tower is tall enough. Try another place.');
          return 'step';
        }
        col.push(t.picked);
        t.moves = [...(t.moves || []), +arg];
        t.picked = null;
        return 'step';
      }
      if (col.length) {
        col.pop();
        const at = (t.moves || []).lastIndexOf(+arg);
        if (at >= 0) t.moves.splice(at, 1);
        return 'step';
      }
      st.sayNow = tr('Tap a block first, then tap here.');
      return 'step';
    },
    bbCheck(t, st) {
      if (st.done || t.phase !== 'build') return;
      // The barrier opens either way, so "Same!" is said with both buildings side by side.
      t.checked = true;
      return same(t.built, t.second) ? 'right' : 'say';
    }
  },
  // Dragging works too: a block onto a place, a top block to another place, or back to the blocks.
  drop(t, st, drag, drop) {
    if (t.which) return st.done ? undefined : WHICH.drop(t, st, drag, drop);
    if (st.done || t.phase !== 'build') return;
    if (drag.startsWith('b:') && /^c\d$/.test(drop)) {
      t.picked = drag.slice(2);
      return this.act.bbPut(t, st, drop.slice(1));
    }
    if (/^t\d$/.test(drag)) {
      const from = t.built[+drag.slice(1)];
      if (!from?.length) return;
      if (drop === 'tray') {
        from.pop();
        t.picked = null;
        return 'step';
      }
      if (/^c\d$/.test(drop) && drop.slice(1) !== drag.slice(1)) {
        const to = t.built[+drop.slice(1)];
        if (to.length >= TALL) return;
        to.push(from.pop());
        return 'step';
      }
    }
  },
  praise: () => tr('Same! You listened and built it.')
};
