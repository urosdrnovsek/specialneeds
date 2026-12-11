// Market stall (ages 5–8): the child builds a request from word tiles (“Can I have two small green
// apples, please?”) by tapping a tile or dragging it into its gap, then asks Teddy the stall keeper.
// Teddy brings exactly what the words say. Two ways to play, chosen by the grown-up:
//  - My choice (default): the child asks for whatever they want. Teddy brings it and the child says
//    whether it is the one they wanted, or changes the words and asks again. Self-expression.
//  - Match the order: a friend’s bubble shows what they want, and the child asks for exactly that.
//    Accurate description.
// A missing word brings a question back (“Big or small?”). Requesting with describing words.
import { html, raw } from '../../core/html.js';
import { pickTarget } from '../../engine/session.js';
import { rng } from '../../core/util.js';
import { teddy } from '../../art/scenes.js';
import { countTile, sizeTile, colourTile } from '../../art/tokens.js';

const O = '#2b2118';
export const GOODS = {
  apple: { one: 'apple', many: 'apples', colours: ['red', 'green'] },
  ball: { one: 'ball', many: 'balls', colours: ['yellow', 'blue'] },
  gift: { one: 'present', many: 'presents', colours: ['purple', 'orange'] }
};
const PAINT = {
  red: '#e0483b',
  green: '#79b84a',
  yellow: '#f4c430',
  blue: '#3f86d6',
  purple: '#9061c2',
  orange: '#f08a2c'
};
const NUM = ['', 'one', 'two', 'three'];
const KINDS = ['n', 'size', 'colour'];
/** The picture that goes with a word tile: dots for a number, a big or small ball, a colour blob. */
const wordPic = (k, v, cls = '') =>
  k === 'n' ? countTile(+v, cls) : k === 'size' ? sizeTile(v, cls) : colourTile(PAINT[v], cls);

export const icon = `<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M4 18L12 6H52L60 18Z" fill="#e2675b" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><path d="M4 18Q12 26 20 18Q28 26 36 18Q44 26 52 18Q56 24 60 18" fill="#fff" stroke="${O}" stroke-width="2.5"/><rect x="8" y="40" width="48" height="18" fill="#c8935a" stroke="${O}" stroke-width="3"/><circle cx="22" cy="33" r="7" fill="#e0483b" stroke="${O}" stroke-width="2.5"/><circle cx="40" cy="35" r="5" fill="#79b84a" stroke="${O}" stroke-width="2.5"/></svg>`;

/** One thing resting on a surface at y = base. */
function good(thing, size, colour, x, base) {
  const big = size === 'big',
    c = PAINT[colour];
  if (thing === 'apple') {
    const r = big ? 15 : 9;
    return `<circle cx="${x}" cy="${base - r}" r="${r}" fill="${c}" stroke="${O}" stroke-width="2.5"/><path d="M${x} ${base - 2 * r}V${base - 2 * r - 6}" stroke="#6b4423" stroke-width="3"/><path d="M${x} ${base - 2 * r - 3}Q${x + 7} ${base - 2 * r - 9} ${x + 9} ${base - 2 * r - 3}Z" fill="#5a9a3a"/>`;
  }
  if (thing === 'ball') {
    const r = big ? 15 : 9;
    return `<circle cx="${x}" cy="${base - r}" r="${r}" fill="${c}" stroke="${O}" stroke-width="2.5"/><path d="M${x - r} ${base - r}Q${x} ${base - r + r / 2} ${x + r} ${base - r}" fill="none" stroke="#fff" stroke-width="2.5"/>`;
  }
  const w = big ? 28 : 18;
  return `<rect x="${x - w / 2}" y="${base - w}" width="${w}" height="${w}" fill="${c}" stroke="${O}" stroke-width="2.5"/><path d="M${x} ${base - w}V${base}M${x - w / 2} ${base - w / 2}H${x + w / 2}" stroke="#fff" stroke-width="3"/>`;
}
const row = (thing, size, colour, n, cx, base) => {
  const gap = size === 'big' ? 34 : 24;
  return Array.from({ length: n }, (_, i) =>
    good(thing, size, colour, cx + (i - (n - 1) / 2) * gap, base)
  ).join('');
};

/** Things on one shared baseline, big ones next to small ones, so size can be judged by comparison.
 * `want` items are drawn in full; `ghost` items are faint outlines for reference. */
function lineUp(thing, items, base = 58) {
  let x = 8;
  const parts = items.map(({ size, colour, ghost }) => {
    const w = size === 'big' ? 34 : 22;
    x += w / 2;
    const svg = good(thing, size, colour, x, base);
    x += w / 2 + 8;
    return ghost ? `<g class="stall-ghost" opacity="0.28">${svg}</g>` : svg;
  });
  return { svg: parts.join(''), width: x };
}

/** Teddy's stall. The shelf is the one place that shows what there is: every kind, big beside small,
 * on one baseline, drawn large. Teddy stands behind the counter (only the top half shows); what he
 * brings is put on the counter, also drawn large. */
function stallArt(t, given) {
  const g = GOODS[t.thing];
  const order = g.colours.flatMap(colour => ['big', 'small'].map(size => ({ size, colour })));
  let x = 26;
  const shelf = order
    .map(({ size, colour }) => {
      const w = (size === 'big' ? 32 : 20) * 1.7;
      const cx = x + w / 2;
      x += w + 16;
      return `<g transform="translate(${cx} 118) scale(1.7) translate(${-cx} -118)">${good(t.thing, size, colour, cx, 118)}</g>`;
    })
    .join('');
  const bear = teddy({ mood: t.puzzled ? 'ok' : 'happy' }).replace(
    '<svg viewBox="0 0 140 200"',
    '<svg x="286" y="40" width="108" height="154" viewBox="0 0 140 200"'
  );
  const onCounter = given
    ? `<g transform="translate(150 182) scale(1.7) translate(-150 -182)">${row(t.thing, given.size, given.colour, given.n, 150, 182)}</g>`
    : '';
  return `<svg viewBox="0 0 400 236" class="stall-art" aria-hidden="true"><rect x="-400" width="1200" height="236" fill="#fbecc8"/><path d="M0 22L18 0H382L400 22Z" fill="#e2675b" stroke="${O}" stroke-width="3"/><path d="M0 22Q20 34 40 22T80 22T120 22T160 22T200 22T240 22T280 22T320 22T360 22T400 22" fill="#fff" stroke="${O}" stroke-width="2.5"/><rect x="14" y="118" width="${x - 4}" height="8" fill="#a86f3c" stroke="${O}" stroke-width="2"/>${shelf}${bear}<rect x="6" y="182" width="388" height="54" fill="#c8935a" stroke="${O}" stroke-width="3"/><path d="M6 194H394" stroke="#a86f3c" stroke-width="3"/>${onCounter}</svg>`;
}

// Small drawn icons for the action buttons (every button with words also has a picture).
const ASK_PIC = `<svg viewBox="0 0 32 32" aria-hidden="true" class="stall-btn-pic"><path d="M5 6H27Q29 6 29 8V20Q29 22 27 22H14L8 28V22H5Q3 22 3 20V8Q3 6 5 6Z" fill="#fff" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="10" cy="14" r="2" fill="${O}"/><circle cx="16" cy="14" r="2" fill="${O}"/><circle cx="22" cy="14" r="2" fill="${O}"/></svg>`;
const YES_PIC = `<svg viewBox="0 0 32 32" aria-hidden="true" class="stall-btn-pic"><circle cx="16" cy="16" r="13" fill="#4f9d4a" stroke="${O}" stroke-width="2.5"/><path d="M9 16L14 21L23 11" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const CHANGE_PIC = `<svg viewBox="0 0 32 32" aria-hidden="true" class="stall-btn-pic"><path d="M6 26L8 19L22 5L27 10L13 24Z" fill="#f4c430" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/><path d="M6 26L8 19L13 24Z" fill="#f1c6a6" stroke="${O}" stroke-width="2"/><path d="M19 8L24 13" stroke="${O}" stroke-width="2.5"/></svg>`;

export const MODES = [
  ['choice', 'My choice', 'The child asks for the one they want; Teddy brings it and they check.'],
  ['match', 'Match the order', 'A friend’s bubble shows what they want; the child asks for exactly that.']
];
const said = (t, x) =>
  `${NUM[x.n]} ${x.size} ${x.colour} ${x.n > 1 ? GOODS[t.thing].many : GOODS[t.thing].one}`;
const ready = t => t.kinds.every(k => t.put[k] !== undefined);
const who = t => t.friend || 'Your friend';

export default {
  id: 'stall',
  icon,
  modes: MODES,
  make({ goal, state, entry, round, seed, activity, friend }) {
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
      ...(round ? [1, 2, 3].map(n => ({ kind: 'n', v: n, w: NUM[n] })) : []),
      ...['big', 'small'].map(v => ({ kind: 'size', v, w: v })),
      ...GOODS[thing].colours.map(v => ({ kind: 'colour', v, w: v }))
    ];
    return {
      target,
      thing,
      mode,
      friend: friend || '',
      want: mode === 'match' ? want : null,
      kinds: round ? KINDS : KINDS.slice(1),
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
      if (t.given) return `Teddy brought ${said(t, t.given)}. Is that the one you wanted?`;
      if (ready(t)) return t.changes ? 'Change a word if you like, then ask Teddy.' : 'Now ask Teddy.';
      return t.changes
        ? 'Change the words, then ask Teddy again.'
        : 'What would you like from Teddy’s stall? Choose the words, then ask Teddy.';
    }
    if (t.given) return `Is that what ${who(t)} wanted? Change a word and ask again.`;
    return `${who(t)} wants this one. Can you ask Teddy?`;
  },
  doneSay: t =>
    t.mode === 'choice'
      ? `Teddy brought the ${said(t, t.given).replace(/^one /, '')} you asked for.`
      : `Teddy brought ${t.friend ? t.friend + '’s' : 'your friend’s'} ${said(t, t.given).replace(/^one /, '')}.`,
  donePic(t) {
    const g = t.given;
    return `<svg viewBox="0 0 ${g.n * 36 + 8} 40" aria-hidden="true">${row(t.thing, g.size, g.colour, g.n, (g.n * 36 + 8) / 2, 38)}</svg>`;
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
  focus(t) {
    const missing = t.kinds.find(k => t.put[k] === undefined);
    if (t.mode === 'choice' && t.given) return '[data-act="keep"]';
    if (t.given || t.justChanged) return '.stall-tile:not(.on)';
    if (missing) return `[data-act="tile"][data-arg^="${missing}:"]`;
    return '.stall-ask';
  },
  model(t) {
    if (t.mode === 'choice') {
      if (t.given) return 'Is it the one you wanted? Tap “Yes, that one” or “Change my words”.';
      const missing = t.kinds.find(k => t.put[k] === undefined);
      if (!missing) return 'Now ask Teddy: tap “Ask Teddy”.';
      return missing === 'n'
        ? 'Choose how many.'
        : missing === 'size'
          ? 'Choose big or small.'
          : 'Choose a colour.';
    }
    const missing = t.kinds.find(k => t.put[k] !== t.want[k]);
    if (!missing) return 'Now ask Teddy: tap “Ask Teddy”.';
    return `Put “${missing === 'n' ? NUM[t.want.n] : t.want[missing]}” in the gap.`;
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
    const g = GOODS[t.thing],
      n = t.put.n ?? (t.kinds.includes('n') ? 2 : 1);
    const slot = k =>
      t.put[k] !== undefined
        ? html`<button
            class="stall-slot full"
            data-act="clear"
            data-arg="${k}"
            data-drop="slot-${k}"
            aria-label="${k === 'n' ? NUM[t.put[k]] : t.put[k]}: tap to take it out"
          >
            ${raw(wordPic(k, t.put[k], 'sm'))}${k === 'n' ? NUM[t.put[k]] : t.put[k]}
          </button>`
        : html`<span class="stall-slot" data-drop="slot-${k}" aria-label="An empty gap">?</span>`;
    // My choice: the shelf alone shows what there is. Match the order: the friend’s bubble shows what
    // they want (different information), with the other size faint on the same baseline to compare.
    let panel = '';
    if (t.mode === 'match') {
      const w = t.want,
        other = w.size === 'big' ? 'small' : 'big',
        items = [
          ...Array.from({ length: w.n }, () => ({ size: w.size, colour: w.colour })),
          { size: other, colour: w.colour, ghost: true }
        ];
      const { svg, width } = lineUp(t.thing, items);
      panel = html`<div class="stall-want" role="img" aria-label="${who(t)} wants ${said(t, w)}">
        <b>${who(t)} wants…</b>
        ${raw(`<svg viewBox="0 18 ${width} 44" aria-hidden="true">${svg}</svg>`)}
        <small>Faint: the other size, to compare</small>
      </div>`;
    }
    return html`<div class="stall stall-${t.mode}">
      ${panel}
      <div class="stall-scene ${st.wrongId === 'ask' ? 'nope' : ''}">
        <p class="visually-hidden">
          Teddy’s shelf has big and small ${g.many}: ${g.colours.join(' and ')}.
          ${t.given ? `On the counter: ${said(t, t.given)}.` : ''}
        </p>
        <div class="stall-tap" data-act="ask" aria-hidden="true">${raw(stallArt(t, t.given))}</div>
        ${ready(t) && !t.given
          ? html`<button class="stall-ask" data-act="ask">${raw(ASK_PIC)} Ask Teddy</button>`
          : ''}
      </div>
      ${t.mode === 'choice' && t.given && !st.done
        ? html`<div class="stall-check" role="group" aria-label="Is that the one you wanted?">
            <button class="stall-yes" data-act="keep">${raw(YES_PIC)} Yes, that one</button>
            <button class="stall-change" data-act="change">${raw(CHANGE_PIC)} Change my words</button>
          </div>`
        : ''}
      <p class="stall-sentence">Can I have ${t.kinds.map(k => slot(k))} ${n > 1 ? g.many : g.one}, please?</p>
      <div class="stall-tiles" role="group" aria-label="Word tiles">
        ${t.tiles.map(x => {
          const on = t.put[x.kind] === x.v;
          return html`<button
            class="stall-tile k-${x.kind} ${on ? 'on' : ''}"
            data-act="tile"
            data-arg="${x.kind}:${x.v}"
            data-drag="${x.kind}:${x.v}"
            aria-pressed="${on}"
          >
            ${raw(wordPic(x.kind, x.v))}<span>${x.w}</span>
            ${on ? html`<i class="stall-tick" aria-hidden="true">✓</i>` : ''}
          </button>`;
        })}
      </div>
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
        return { kind: 'colour', v, w: v };
      });
      t.put = {};
      t.order = [];
      t.given = null;
      st.sayNow = `Something else? Teddy has ${GOODS[t.thing].many} too.`;
      return 'step';
    },
    ask(t, st) {
      if (st.done || t.given) return;
      const missing = t.kinds.find(k => t.put[k] === undefined);
      if (missing) {
        t.puzzled = true;
        const question =
          missing === 'n'
            ? 'Teddy asks: “How many?”'
            : missing === 'size'
              ? 'Teddy asks: “Big or small?”'
              : 'Teddy asks: “Which colour?”';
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
        st.wrongSay = `Teddy gives you ${said(t, t.given)}. Is that what ${who(t)} wanted?`;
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
            ? 'That is a number word. It goes in the number gap.'
            : k === 'size'
              ? 'That word tells the size.'
              : 'That word tells the colour.';
      }
      return this.act.tile(t, st, drag);
    }
  },
  praise: t =>
    t.mode === 'choice'
      ? 'You asked for the one you wanted, and Teddy brought it.'
      : 'You asked clearly, so Teddy brought just what your friend wanted!'
};
