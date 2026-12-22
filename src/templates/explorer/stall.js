// Market stall (ages 5–8): the child builds a request from word tiles (“Can I have two small green
// apples, please?”) by tapping a tile or dragging it into its gap, then asks Teddy the stall keeper.
// Teddy brings exactly what the words say. Two ways to play, chosen by the grown-up:
//  - My choice (default): the child asks for whatever they want. Teddy brings it and the child says
//    whether it is the one they wanted, or changes the words and asks again. Self-expression.
//  - Match the order: a friend’s bubble shows what they want, and the child asks for exactly that.
//    Accurate description.
// The words, their endings and their order in each language are in data/grammar.js.
// A missing word brings a question back (“Big or small?”). Requesting with describing words.
import { stallOrder, stallWord, stallArticle, stallMany, stallPhrase } from '../../data/grammar.js';
import { tr, localize, english } from '../../core/i18n.js';
import { html, raw } from '../../core/html.js';
import { pickTarget } from '../../engine/session.js';
import { rng } from '../../core/util.js';
import { teddy, TEDDY_FUR } from '../../art/scenes.js';
import { countTile, colourTile, svgTile } from '../../art/tokens.js';
import { KIDS, kidSvg, AGE_LOOK } from '../../art/children.js';
import { bandOf } from '../../core/age.js';

const O = '#2b2118';
export const GOODS = {
  apple: { colours: ['red', 'green'] },
  ball: { colours: ['yellow', 'blue'] },
  gift: { colours: ['purple', 'orange'] }
};
const PAINT = {
  red: '#e0483b',
  green: '#79b84a',
  yellow: '#f4c430',
  blue: '#3f86d6',
  purple: '#9061c2',
  orange: '#f08a2c'
};
/** The gaps of a round, in the order they stand in the sentence (no number in the first round). */
const kindsNow = round => stallOrder().filter(k => k !== 'noun' && (round || k !== 'n'));
/** The picture that goes with a word tile: dots for a number, the stall's own thing (big or small, in
 * grey, on a ground line: the same drawing as on the shelf) for a size, a colour blob for a colour. */
const wordPic = (t, k, v, cls = '') =>
  k === 'n'
    ? countTile(+v, cls)
    : k === 'size'
      ? svgTile(
          `<path d="M3 37.5H37" stroke="#2e3a3f" stroke-width="1.5"/>${good(t.thing, v, '#9aa6b2', 20, 37)}`,
          cls
        )
      : colourTile(PAINT[v], cls);

export const icon = `<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M4 18L12 6H52L60 18Z" fill="#e2675b" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><path d="M4 18Q12 26 20 18Q28 26 36 18Q44 26 52 18Q56 24 60 18" fill="#fff" stroke="${O}" stroke-width="2.5"/><rect x="8" y="40" width="48" height="18" fill="#c8935a" stroke="${O}" stroke-width="3"/><circle cx="22" cy="33" r="7" fill="#e0483b" stroke="${O}" stroke-width="2.5"/><circle cx="40" cy="35" r="5" fill="#79b84a" stroke="${O}" stroke-width="2.5"/></svg>`;

/** One thing resting on a surface at y = base, drawn at scale k (1 in small pictures, K in the scene).
 * Every place in the game uses this one drawing: the shelf, Teddy's tray, the friend's bubble, the
 * size tiles and the end picture. Big and small keep the same proportions in all of them. */
function good(thing, size, colour, x, base, k = 1) {
  return `<g class="stall-thing" data-size="${size}" data-colour="${colour}">${drawGood(thing, size, colour, x, base, k)}</g>`;
}
function drawGood(thing, size, colour, x, base, k) {
  const big = size === 'big',
    c = PAINT[colour] || colour,
    sw = k > 1.4 ? 3 : 2.5;
  if (thing === 'apple') {
    const r = (big ? 15 : 9) * k,
      cy = base - 0.92 * r,
      top = cy - 0.75 * r;
    const P = (dx, dy) => `${(x + dx * r).toFixed(1)} ${(cy + dy * r).toFixed(1)}`;
    const body = `M${P(0, -0.75)}C${P(0.5, -1.1)} ${P(1.05, -0.8)} ${P(1, -0.05)}C${P(0.95, 0.7)} ${P(0.45, 1)} ${P(0, 0.88)}C${P(-0.45, 1)} ${P(-0.95, 0.7)} ${P(-1, -0.05)}C${P(-1.05, -0.8)} ${P(-0.5, -1.1)} ${P(0, -0.75)}Z`;
    return `<path d="M${x} ${top + 2}Q${x + 0.05 * r} ${top - 0.3 * r} ${x + 0.18 * r} ${top - 0.48 * r}" fill="none" stroke="#6b4423" stroke-width="${Math.max(2.5, 0.2 * r)}" stroke-linecap="round"/><path d="${body}" fill="${c}" stroke="${O}" stroke-width="${sw}" stroke-linejoin="round"/><path d="M${x + 0.08 * r} ${top - 0.22 * r}Q${x + 0.5 * r} ${top - 0.7 * r} ${x + 0.75 * r} ${top - 0.3 * r}Q${x + 0.4 * r} ${top - 0.05 * r} ${x + 0.08 * r} ${top - 0.22 * r}Z" fill="#5a9a3a" stroke="${O}" stroke-width="${sw * 0.6}" stroke-linejoin="round"/><ellipse cx="${x - 0.45 * r}" cy="${cy - 0.3 * r}" rx="${0.16 * r}" ry="${0.26 * r}" fill="#fff" opacity=".45"/>`;
  }
  if (thing === 'ball') {
    const r = (big ? 15 : 9) * k,
      cy = base - r;
    return `<circle cx="${x}" cy="${cy}" r="${r}" fill="${c}" stroke="${O}" stroke-width="${sw}"/><path d="M${x - r} ${cy}Q${x} ${cy + r * 0.55} ${x + r} ${cy}" fill="none" stroke="#fff" stroke-width="${Math.max(2.5, 0.16 * r)}"/><path d="M${x - r * 0.25} ${cy - r * 0.97}Q${x + r * 0.2} ${cy - r * 0.3} ${x - r * 0.1} ${cy + r * 0.27}" fill="none" stroke="#fff" stroke-width="${Math.max(2, 0.12 * r)}" opacity=".8"/><ellipse cx="${x - 0.45 * r}" cy="${cy - 0.45 * r}" rx="${0.14 * r}" ry="${0.2 * r}" fill="#fff" opacity=".5"/>`;
  }
  // A present: box, lid, ribbon and a bow that sits on the lid.
  const w = (big ? 28 : 18) * k,
    h = w * 0.82,
    lid = w * 0.2,
    lt = base - h - lid;
  return `<rect x="${x - w / 2}" y="${base - h}" width="${w}" height="${h}" fill="${c}" stroke="${O}" stroke-width="${sw}"/><rect x="${x - w * 0.56}" y="${lt}" width="${w * 1.12}" height="${lid}" fill="${c}" stroke="${O}" stroke-width="${sw}"/><path d="M${x} ${lt}V${base - sw / 2}" stroke="#fff" stroke-width="${Math.max(3, w * 0.14)}"/><path d="M${x} ${lt}C${x - w * 0.12} ${lt - w * 0.26} ${x - w * 0.42} ${lt - w * 0.2} ${x - w * 0.3} ${lt}ZM${x} ${lt}C${x + w * 0.12} ${lt - w * 0.26} ${x + w * 0.42} ${lt - w * 0.2} ${x + w * 0.3} ${lt}Z" fill="#fff" stroke="${O}" stroke-width="${sw * 0.7}" stroke-linejoin="round"/>`;
}
/** How wide one thing is at scale k (for spacing things side by side). */
const wide = (thing, size, k = 1) =>
  (thing === 'gift' ? 1.12 * (size === 'big' ? 28 : 18) : size === 'big' ? 30 : 18) * k;
/** n things side by side, centred on cx, resting on y = base. */
function row(thing, size, colour, n, cx, base, k = 1, gap = 8) {
  const w = wide(thing, size, k),
    span = n * w + (n - 1) * gap;
  return Array.from({ length: n }, (_, i) =>
    good(thing, size, colour, cx - span / 2 + w / 2 + i * (w + gap), base, k)
  ).join('');
}

// The scene is 400 wide. K is the one scale every thing is drawn at in it (shelf, tray and bubble).
const K = 1.8,
  W = 400,
  H = 310,
  SHELF = 92, // the shelf top: everything on it stands on this line
  TOP = 258, // the counter top (level with the bottom of Teddy's shirt)
  TRAY = 236; // the top of the tray Teddy holds out, above the counter
const FUR = TEDDY_FUR;

// Teddy stands in the middle at 1.1 times his usual size (140 × 200 → 154 × 220). His arms are drawn
// the way teddy() draws them (a furry stroke 13 wide, scaled), so they match his other pictures.
const TS = 1.1,
  TX = W / 2 - 70 * TS,
  TY = 86.5;
const at = (x, y) => [+(TX + x * TS).toFixed(1), +(TY + y * TS).toFixed(1)];
const ARM = 13 * TS;
const armTo = ([sx, sy], [mx, my], [px, py]) =>
  `<path class="stall-arm" d="M${sx} ${sy}Q${mx} ${my} ${px} ${py}" fill="none" stroke="${FUR}" stroke-width="${ARM}" stroke-linecap="round"/>`;

/** Teddy's stall, 400 × 310. One shelf across the top shows everything there is: each colour as a big
 * and a small one side by side on the same shelf line. Teddy stands in the middle behind his counter.
 * Before anyone asks, his paws rest on the counter; when he brings something, he holds it out on a
 * tray in both paws, above the counter, drawn at the same size as on the shelf. */
function stallArt(t, given) {
  const g = GOODS[t.thing];
  // Shelf: [big, small] of the first colour, a wider gap, then [big, small] of the second.
  const pair = 14,
    apart = 44;
  const ws = ['big', 'small'].map(s => wide(t.thing, s, K));
  const span = 2 * (ws[0] + ws[1] + pair) + apart;
  let x = W / 2 - span / 2;
  const shelf = `<g class="stall-shelf">${g.colours
    .map((colour, ci) =>
      ['big', 'small']
        .map((size, si) => {
          const cx = x + ws[si] / 2;
          x += ws[si] + (si === 0 ? pair : ci === 0 ? apart : 0);
          return good(t.thing, size, colour, cx, SHELF, K);
        })
        .join('')
    )
    .join('')}</g>`;
  // Teddy: drawn without arms or legs (the counter hides his legs; arms are drawn over the counter).
  // Before he brings anything his arms hang at his sides as usual, paws above the counter. Holding the
  // tray, the same arms reach forward and down: shoulder to paw stays about as long as his usual arm.
  const bear = teddy({ mood: t.puzzled ? 'ok' : 'happy', legs: '', ...(given ? { arms: '' } : {}) }).replace(
    '<svg viewBox="0 0 140 200"',
    `<svg x="${TX}" y="${TY}" width="${140 * TS}" height="${200 * TS}" viewBox="0 0 140 200"`
  );
  let front = '';
  if (given) {
    const w = wide(t.thing, given.size, K),
      tw = Math.max(112, given.n * w + (given.n - 1) * 8 + 24);
    // The paws hold the tray from below at its front edge, inside its ends, at the same place for one,
    // two or three things, so Teddy's arms keep the same length.
    const paw = TRAY + 6;
    front = `<g class="stall-held">${armTo(at(40, 104), [148, 222], [156, paw])}${armTo(at(100, 104), [252, 222], [244, paw])}<rect class="stall-tray" x="${W / 2 - tw / 2}" y="${TRAY}" width="${tw}" height="8" rx="3" fill="#b98552" stroke="${O}" stroke-width="2.5"/>${row(t.thing, given.size, given.colour, given.n, W / 2, TRAY, K)}<circle class="stall-paw" cx="156" cy="${paw}" r="${ARM / 2}" fill="${FUR}"/><circle class="stall-paw" cx="244" cy="${paw}" r="${ARM / 2}" fill="${FUR}"/></g>`;
  }
  const wonder = t.puzzled
    ? `<g class="stall-wonder"><circle cx="276" cy="116" r="17" fill="#fff" stroke="${O}" stroke-width="2.5"/><circle cx="258" cy="140" r="5" fill="#fff" stroke="${O}" stroke-width="2"/><text x="276" y="125" text-anchor="middle" font-size="26" font-weight="900" fill="${O}">?</text></g>`
    : '';
  // Scenery is soft: no ink outlines, fewer details. Things and Teddy keep their strong outlines.
  const awning = Array.from({ length: 10 }, (_, i) => {
    const fill = i % 2 ? '#fff6e8' : '#ec8f7c',
      x0 = i * 40;
    return `<rect x="${x0}" width="40" height="12" fill="${fill}"/><ellipse cx="${x0 + 20}" cy="12" rx="20" ry="8" fill="${fill}"/>`;
  }).join('');
  return `<svg viewBox="0 0 ${W} ${H}" class="stall-art" aria-hidden="true"><rect width="${W}" height="${H}" fill="#fbefd6"/>${awning}<rect class="stall-board" x="20" y="${SHELF}" width="360" height="9" rx="3" fill="#cf9f68"/><path d="M20 ${SHELF + 9}H380" stroke="#b07f4b" stroke-width="2"/><path d="M52 ${SHELF + 9}V${SHELF + 26}L72 ${SHELF + 9}ZM348 ${SHELF + 9}V${SHELF + 26}L328 ${SHELF + 9}Z" fill="#c4935c"/>${shelf}${bear}${wonder}${front}<rect class="stall-counter" x="22" y="${TOP}" width="356" height="12" rx="4" fill="#f2dbb0"/><rect x="30" y="${TOP + 12}" width="340" height="${H - TOP - 12}" fill="#a8cfae"/><path d="M30 ${TOP + 12}H370" stroke="#8dbb95" stroke-width="3"/>${[1, 2, 3, 4, 5].map(i => `<path d="M${30 + i * 56.7} ${TOP + 16}V${H}" stroke="#94c09b" stroke-width="2"/>`).join('')}</svg>`;
}

/** The friend’s speech bubble for Match the order, in the same 400-wide units and at the same scale as
 * the stall below it, so a big apple in the bubble is exactly as big as the big apple on the shelf. */
function wantArt(t, kid, age) {
  const w = t.want;
  const look = AGE_LOOK[age] || { lift: 0, size: 1 };
  const headY = 190 - (190 - (58 - look.lift)) * look.size;
  const face = kidSvg(kid, 'happy', '', age).replace(
    /<svg viewBox="0 0 140 200"/,
    `<svg x="0" y="2" width="92" height="92" viewBox="${70 - 42} ${(headY - 38).toFixed(1)} 84 84"`
  );
  const n = w.n,
    span = n * wide(t.thing, w.size, K) + (n - 1) * 8;
  const bw = Math.max(170, span + 48),
    bx = 250 - bw / 2;
  return `<svg viewBox="0 0 ${W} 96" class="stall-want-art" aria-hidden="true">${face}<path d="M${bx + 16} 4H${bx + bw - 16}Q${bx + bw} 4 ${bx + bw} 20V76Q${bx + bw} 92 ${bx + bw - 16} 92H${bx + 16}Q${bx} 92 ${bx} 76V60L${bx - 22} 50L${bx} 42V20Q${bx} 4 ${bx + 16} 4Z" fill="#fff" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/>${row(t.thing, w.size, w.colour, n, 250, 84, K)}</svg>`;
}

// Small drawn icons for the action buttons (every button with words also has a picture).
const ASK_PIC = `<svg viewBox="0 0 32 32" aria-hidden="true" class="stall-btn-pic"><path d="M5 6H27Q29 6 29 8V20Q29 22 27 22H14L8 28V22H5Q3 22 3 20V8Q3 6 5 6Z" fill="#fff" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="10" cy="14" r="2" fill="${O}"/><circle cx="16" cy="14" r="2" fill="${O}"/><circle cx="22" cy="14" r="2" fill="${O}"/></svg>`;
const YES_PIC = `<svg viewBox="0 0 32 32" aria-hidden="true" class="stall-btn-pic"><circle cx="16" cy="16" r="13" fill="#4f9d4a" stroke="${O}" stroke-width="2.5"/><path d="M9 16L14 21L23 11" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const CHANGE_PIC = `<svg viewBox="0 0 32 32" aria-hidden="true" class="stall-btn-pic"><path d="M6 26L8 19L22 5L27 10L13 24Z" fill="#f4c430" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/><path d="M6 26L8 19L13 24Z" fill="#f1c6a6" stroke="${O}" stroke-width="2"/><path d="M19 8L24 13" stroke="${O}" stroke-width="2.5"/></svg>`;

export const MODES = [
  ['choice', 'My choice', 'The child asks for the one they want; Teddy brings it and they check.'],
  ['match', 'Match the order', 'A friend’s bubble shows what they want; the child asks for exactly that.']
];
localize(MODES, '*');
const said = (t, x) => stallPhrase(t.thing, x);
/** “the big red apple you asked for”: English leaves “one” out; the other languages keep it. */
const saidThe = t => (english() ? said(t, t.given).replace(/^one /, '') : said(t, t.given));
/** How many the words agree with: the number chosen, or until then “more” in a round with numbers. */
const count = t => t.put.n ?? (t.kinds.includes('n') ? 2 : 1);
const wordFor = (t, k, v) => stallWord(t.thing, k, v, count(t));
const ready = t => t.kinds.every(k => t.put[k] !== undefined);
/** Who wants something in Match the order: the friend the child is playing with, otherwise Mia. */
const customer = t => KIDS.find(k => k.id === t.kid) || KIDS.find(k => k.id === 'mia');
const who = t => t.friend || customer(t).name;

export default {
  id: 'stall',
  icon,
  modes: MODES,
  make({ goal, state, entry, round, seed, activity, friend }) {
    const kid = KIDS.find(k => k.name === friend) || KIDS.find(k => k.id === 'mia');
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const thing = GOODS[target] ? target : 'apple';
    const r = rng(seed + round * 37);
    const mode = entry?.mode === 'match' ? 'match' : 'choice';
    const want = {
      n: round ? 1 + r.int(3) : 1,
      size: r.pick(['big', 'small']),
      colour: r.pick(GOODS[thing].colours)
    };
    // Word tiles in the order of the sentence, always in the same places: a chosen tile stays where it
    // is (with a tick), so a child who looks at a word and a grown-up who asks “This one?” see it stay put.
    const tiles = [
      ...(round ? [1, 2, 3].map(v => ({ kind: 'n', v })) : []),
      ...kindsNow(0).flatMap(kind =>
        (kind === 'size' ? ['big', 'small'] : GOODS[thing].colours).map(v => ({ kind, v }))
      )
    ];
    return {
      target,
      thing,
      mode,
      friend: friend || '',
      kid: kid.id,
      age: bandOf(state?.child),
      want: mode === 'match' ? want : null,
      kinds: kindsNow(round),
      tiles,
      put: {},
      order: [], // the words in the order they were chosen, for Change my answer
      given: null,
      puzzled: false,
      changes: 0
    };
  },
  say(t) {
    if (t.mode === 'choice') {
      if (t.given) return tr`Teddy brought ${said(t, t.given)}. Is that the one you wanted?`;
      if (ready(t))
        return t.changes ? tr('Change a word if you like, then ask Teddy.') : tr('Now ask Teddy.');
      return t.changes
        ? tr('Change the words, then ask Teddy again.')
        : tr('What would you like from Teddy’s stall? Choose the words, then ask Teddy.');
    }
    if (t.given) return tr`Is that what ${who(t)} wanted? Change a word and ask again.`;
    return tr`${who(t)} wants this one. Can you ask Teddy?`;
  },
  doneSay: t =>
    t.mode === 'choice'
      ? tr`Teddy brought the ${saidThe(t)} you asked for.`
      : tr`Teddy brought ${who(t)}’s ${saidThe(t)}.`,
  donePic(t) {
    const g = t.given,
      w = g.n * wide(t.thing, 'big') + (g.n - 1) * 8 + 8;
    return `<svg viewBox="0 0 ${w} 40" aria-hidden="true">${row(t.thing, g.size, g.colour, g.n, w / 2, 38)}</svg>`;
  },
  // Toolbar: Change my answer takes back the last word (or, after Teddy brings it, asks again);
  // Something else (My choice) shows another kind of thing.
  undo(t) {
    if (t.mode === 'choice' && t.given) return ['change'];
    const k = (t.order || []).at(-1);
    return k ? ['clear', k] : null;
  },
  other: t => (t.mode === 'choice' && !t.given ? ['stallOther'] : null),
  // Keyboard focus after a word moves into its gap, after asking or after changing one's mind: the next
  // useful control. In Match the order it never points at the right word (that would give the answer).
  // In My choice, once Teddy has brought something the word tiles step aside: the child looks at the
  // tray and answers Yes, that one or Change my words (which brings the tiles back, words in place).
  focus(t) {
    const missing = t.kinds.find(k => t.put[k] === undefined);
    if (t.mode === 'choice' && t.given) return '[data-act="keep"]';
    if (t.given || t.justChanged) return '.stall-tile:not(.on)';
    if (missing) return `[data-act="tile"][data-arg^="${missing}:"]`;
    return '.stall-ask';
  },
  model(t) {
    if (t.mode === 'choice') {
      if (t.given) return tr('Is it the one you wanted? Tap “Yes, that one” or “Change my words”.');
      const missing = t.kinds.find(k => t.put[k] === undefined);
      if (!missing) return tr('Now ask Teddy: tap “Ask Teddy”.');
      return missing === 'n'
        ? tr('Choose how many.')
        : missing === 'size'
          ? tr('Choose big or small.')
          : tr('Choose a colour.');
    }
    const missing = t.kinds.find(k => t.put[k] !== t.want[k]);
    if (!missing) return tr('Now ask Teddy: tap “Ask Teddy”.');
    return tr`Put “${stallWord(t.thing, missing, t.want[missing], t.want.n)}” in the gap.`;
  },
  cue(t) {
    if (t.mode === 'choice') {
      if (t.given) return '[data-act="keep"]';
      const missing = t.kinds.find(k => t.put[k] === undefined);
      return missing ? `[data-act="tile"][data-arg^="${missing}:"]` : '[data-act="ask"].stall-ask';
    }
    const missing = t.kinds.find(k => t.put[k] !== t.want[k]);
    if (!missing) return '[data-act="ask"].stall-ask';
    return `[data-act="tile"][data-arg="${missing}:${t.want[missing]}"]`;
  },
  view(t, st) {
    const slot = k =>
      t.put[k] !== undefined
        ? html`<button
            class="stall-slot full"
            data-act="clear"
            data-arg="${k}"
            data-drop="slot-${k}"
            aria-label="${tr`${wordFor(t, k, t.put[k])}: tap to take it out`}"
          >
            ${raw(wordPic(t, k, t.put[k], 'sm'))}${wordFor(t, k, t.put[k])}
          </button>`
        : html`<span class="stall-slot" data-drop="slot-${k}" aria-label="${tr`An empty gap`}">?</span>`;
    // Three places to look, each with one job: the shelf shows what there is; the friend's bubble (Match
    // the order only) shows what they want; Teddy's tray shows what he brought.
    const colours = GOODS[t.thing].colours
      .map(c => stallWord(t.thing, 'colour', c, 3))
      .join(english() ? ' and ' : ', ');
    const article = t.kinds.includes('n') ? '' : stallArticle(t.thing);
    const phrase = stallOrder().map(k =>
      k === 'noun' ? html` ${wordFor(t, 'noun')}` : t.kinds.includes(k) ? slot(k) : ''
    );
    const want =
      t.mode === 'match'
        ? html`<div class="stall-want" role="img" aria-label="${tr`${who(t)} wants ${said(t, t.want)}`}">
            ${raw(wantArt(t, customer(t), t.age))}
          </div>`
        : '';
    return html`<div class="stall stall-${t.mode} ${t.given ? 'given' : ''}">
      <div class="stall-main">
        ${want}
        <div class="stall-scene ${st.wrongId === 'ask' ? 'nope' : ''}">
          <p class="visually-hidden">
            ${tr`Teddy’s shelf has big and small ${stallMany(t.thing)}: ${colours}. ${t.given ? tr`Teddy holds out ${said(t, t.given)}.` : ''}`}
          </p>
          <div class="stall-tap" data-act="ask" aria-hidden="true">${raw(stallArt(t, t.given))}</div>
          ${ready(t) && !t.given
            ? html`<button class="stall-ask" data-act="ask">${tr`${raw(ASK_PIC)} Ask Teddy`}</button>`
            : ''}
        </div>
      </div>
      ${t.mode === 'choice' && t.given && !st.done
        ? html`<div class="stall-check" role="group" aria-label="${tr`Is that the one you wanted?`}">
            <button class="stall-yes" data-act="keep">${tr`${raw(YES_PIC)} Yes, that one`}</button>
            <button class="stall-change" data-act="change">${tr`${raw(CHANGE_PIC)} Change my words`}</button>
          </div>`
        : ''}
      <p class="stall-sentence">
        ${tr`Can I have ${html`${article ? article + ' ' : ''}${phrase}`}, please?`}
      </p>
      ${t.mode === 'choice' && t.given
        ? ''
        : html`<div class="stall-tiles" role="group" aria-label="${tr`Word tiles`}">
            ${t.tiles.map(x => {
              const on = t.put[x.kind] === x.v;
              return html`<button
                class="stall-tile k-${x.kind} ${on ? 'on' : ''}"
                data-act="tile"
                data-arg="${x.kind}:${x.v}"
                data-drag="${x.kind}:${x.v}"
                aria-pressed="${on}"
              >
                ${raw(wordPic(t, x.kind, x.v))}<span>${wordFor(t, x.kind, x.v)}</span>
                ${on ? html`<i class="stall-tick" aria-hidden="true">✓</i>` : ''}
              </button>`;
            })}
          </div>`}
    </div>`;
  },
  act: {
    tile(t, st, arg) {
      if (st.done) return;
      const [k, v] = arg.split(':');
      const value = k === 'n' ? +v : v;
      if (t.given) t.changes++;
      t.justChanged = false;
      // Tapping the chosen tile again takes the word out (the tile stays where it is).
      if (t.put[k] === value) {
        delete t.put[k];
        t.order = (t.order || []).filter(x => x !== k);
        t.given = null;
        return 'step';
      }
      t.put[k] = value;
      t.order = [...(t.order || []).filter(x => x !== k), k];
      t.given = null;
      t.puzzled = false;
      // The tile stays where it is, so keyboard focus moves on to the next word or to Ask Teddy.
      t.moveFocus = true;
      return 'step';
    },
    clear(t, st, k) {
      if (st.done) return;
      if (t.given) t.changes++;
      delete t.put[k];
      t.order = (t.order || []).filter(x => x !== k);
      t.given = null;
      return 'step';
    },
    // My choice: the child would like something else from the stall. Teddy shows the next kind of
    // thing, with its own colour words in the same places.
    stallOther(t, st) {
      if (st.done || t.mode !== 'choice') return;
      const kinds = Object.keys(GOODS);
      t.thing = kinds[(kinds.indexOf(t.thing) + 1) % kinds.length];
      t.tiles = t.tiles.map((x, i, all) => {
        if (x.kind !== 'colour') return x;
        const v = GOODS[t.thing].colours[all.slice(0, i).filter(y => y.kind === 'colour').length];
        return { kind: 'colour', v };
      });
      t.put = {};
      t.order = [];
      t.given = null;
      st.sayNow = tr`Something else? Teddy has ${stallMany(t.thing)} too.`;
      return 'step';
    },
    ask(t, st) {
      if (st.done || t.given) return;
      const missing = t.kinds.find(k => t.put[k] === undefined);
      if (missing) {
        t.puzzled = true;
        const question =
          missing === 'n'
            ? tr('Teddy asks: “How many?”')
            : missing === 'size'
              ? tr('Teddy asks: “Big or small?”')
              : tr('Teddy asks: “Which colour?”');
        // In My choice nothing is wrong: Teddy just needs another word.
        if (t.mode === 'choice') {
          st.sayNow = question;
          return 'step';
        }
        st.wrongId = 'ask';
        st.wrongSay = question;
        return 'wrong';
      }
      t.given = { n: t.put.n || 1, size: t.put.size, colour: t.put.colour };
      t.puzzled = false;
      // My choice: whatever was asked for is brought; the child then says whether it is what they wanted.
      if (t.mode === 'choice') return 'say';
      if (!t.kinds.every(k => t.put[k] === t.want[k])) {
        st.wrongId = 'ask';
        st.wrongSay = tr`Teddy gives you ${said(t, t.given)}. Is that what ${who(t)} wanted?`;
        return 'wrong';
      }
      return 'right';
    },
    // My choice: the child confirms that Teddy brought the one they wanted…
    keep(t, st) {
      if (st.done || !t.given) return;
      return 'right';
    },
    // …or changes their mind: the words stay so one can be swapped, and they ask again.
    change(t, st) {
      if (st.done || !t.given) return;
      t.given = null;
      t.changes++;
      t.justChanged = true;
      return 'say';
    }
  },
  drop(t, st, drag, drop) {
    if (drop.startsWith('slot-') && drag.includes(':')) {
      const [k] = drag.split(':');
      if (drop !== 'slot-' + k) {
        st.wrongId = null;
        st.sayNow =
          k === 'n'
            ? tr('That is a number word. It goes in the number gap.')
            : k === 'size'
              ? tr('That word tells the size.')
              : tr('That word tells the colour.');
      }
      return this.act.tile(t, st, drag);
    }
  },
  praise: t =>
    t.mode === 'choice'
      ? tr('You asked for the one you wanted, and Teddy brought it.')
      : tr('You asked clearly, so Teddy brought just what your friend wanted!')
};
