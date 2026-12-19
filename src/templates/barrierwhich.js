// Barrier Builders, “Which one did you mean?” turn: saying enough for a listener who cannot see.
// The child sees a small tower. Teddy, behind the barrier, builds exactly what he is told, with his own
// blocks. He has two red blocks, a long one and a short one (for ages 8–12, two blue ones too), so
// “red” is not enough: Teddy asks, “The long one or the short one?” The child adds the detail in their
// usual way: the talking board, pointing at one of the two blocks Teddy holds up, dragging it onto his
// tower, or saying/signing it while the grown-up taps the word. Teddy acts on what he understood. Saying
// the detail before he asks (“short”, “red”) works too. When Teddy's tower is as tall as the child's,
// they compare. Not the same? “Change it” takes a block off, and the child tells again. The turn ends
// when the towers match: the two of them understood each other.
// The app never judges a word as wrong: Teddy just builds what he was told.
import { term } from '../data/terms.js';
import { tr, localize } from '../core/i18n.js';
import { html, raw } from '../core/html.js';
import { bandOf } from '../core/age.js';
import { rng } from '../core/util.js';
import { teddy } from '../art/scenes.js';

const O = '#2b2118';
// The block colours, shared with the rest of Barrier Builders. Each colour also has its own mark, so
// colours differ by more than hue: red a ring, blue a stripe, yellow a zigzag, green two dots.
export const PAINT = { red: '#e0483b', blue: '#3f86d6', yellow: '#f4c430', green: '#4f9e3a' };
/** The second feature of a block of this colour, centred on the block's face (x, w, top y, height h). */
export const blockMark = (colour, x, w, y, h) => `<g class="bb-mark">${markBody(colour, x, w, y, h)}</g>`;
function markBody(colour, x, w, y, h) {
  const cx = x + w / 2,
    cy = y + h / 2 + 1;
  if (colour === 'blue')
    return `<path d="M${x + 7} ${cy}H${x + w - 7}" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/>`;
  if (colour === 'green')
    return `<circle cx="${cx - 9}" cy="${cy}" r="3.8" fill="#fff" opacity=".85"/><circle cx="${cx + 9}" cy="${cy}" r="3.8" fill="#fff" opacity=".85"/>`;
  if (colour === 'red')
    return `<circle cx="${cx}" cy="${cy}" r="6.5" fill="none" stroke="#fff" stroke-width="3" opacity=".85"/>`;
  // Yellow: a zigzag in a darker yellow.
  const z = Math.min(16, (w - 16) / 2);
  return `<path d="M${cx - z} ${cy + 3}L${cx - z / 2} ${cy - 4}L${cx} ${cy + 3}L${cx + z / 2} ${cy - 4}L${cx + z} ${cy + 3}" fill="none" stroke="#a87a00" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
}
/** Light along a block's top face and shade along its bottom, so two blocks that touch read as two. */
export const blockJoin = (x, w, y, h) =>
  `<rect x="${x + 3}" y="${y + 2.5}" width="${w - 6}" height="4" rx="2" fill="#fff" opacity=".4"/><rect x="${x + 3}" y="${y + h - 5}" width="${w - 6}" height="3" rx="1.5" fill="#000" opacity=".14"/>`;
const COLOURS = Object.keys(PAINT);
const BH = 30, // a block's height in the drawings
  LONG = 92,
  SHORT = 46;

/** One block, centred at cx, its bottom face resting at y = base. Studs on top are covered by a block
 * put on it (it is drawn later); a short block on a long one leaves the outer studs showing. */
function sblock(colour, long, cx, base) {
  const w = long ? LONG : SHORT,
    x = cx - w / 2,
    y = base - BH,
    c = PAINT[colour];
  const studs = (long ? [8, 30, 52, 72] : [8, 26])
    .map(
      s =>
        `<rect x="${x + s}" y="${y - 6}" width="12" height="8" rx="2" fill="${c}" stroke="${O}" stroke-width="2"/>`
    )
    .join('');
  const mark = blockMark(colour, x, w, y, BH);
  return `${studs}<rect x="${x}" y="${y}" width="${w}" height="${BH}" rx="4" fill="${c}" stroke="${O}" stroke-width="2.5"/>${blockJoin(x, w, y, BH)}${mark}`;
}
const MAX = 4;
/** A tower on a table: each block rests on the one below (bottom first), all centred. */
export function towerSvg(list, cls = 'bw-tower-pic') {
  const base = MAX * BH + 16;
  const blocks = list
    .map((b, j) => `<g class="bw-block">${sblock(b.c, b.long, 60, base - j * BH)}</g>`)
    .join('');
  return `<svg viewBox="0 0 120 ${base + 12}" class="${cls}" aria-hidden="true"><rect x="4" y="${base}" width="112" height="9" rx="3" fill="#c8935a" stroke="${O}" stroke-width="2.5"/>${blocks}</svg>`;
}
/** One block on its own, at its real size (a long one is twice as wide), for Teddy's two choices. */
const blockPic = b =>
  `<svg viewBox="0 0 100 44" class="bw-block-pic" aria-hidden="true">${sblock(b.c, b.long, 50, 40)}</svg>`;
const sizeWord = b => (b.long ? 'long' : 'short');
const name = b => tr('{size} {colour}', { size: term(sizeWord(b)), colour: term(b.c) });
export const describeTower = list =>
  list.length
    ? [...list]
        .reverse()
        .map(name)
        .join(' ' + tr('on top of') + ' ')
    : tr('nothing yet');

// Board pictures for the two size words and for “change it”.
const pic = body => `<svg viewBox="0 0 64 64" class="bb-pic" aria-hidden="true">${body}</svg>`;
const WORD_PICS = {
  long: pic(
    `<rect x="4" y="26" width="56" height="16" rx="3" fill="#c9ced6" stroke="${O}" stroke-width="2.5"/><path d="M8 14H56M14 9L8 14L14 19M50 9L56 14L50 19" fill="none" stroke="${O}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`
  ),
  short: pic(
    `<rect x="18" y="24" width="28" height="20" rx="3" fill="#c9ced6" stroke="${O}" stroke-width="2.5"/><path d="M20 12H44M26 7L20 12L26 17M38 7L44 12L38 17" fill="none" stroke="${O}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`
  ),
  'change it': pic(
    `<path d="M12 24H46M38 14L48 24L38 34" fill="none" stroke="#c4613f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M52 42H18M26 32L16 42L26 52" fill="none" stroke="#c4613f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`
  )
};
const colourPic = c =>
  `<svg viewBox="0 0 64 64" class="bb-pic" aria-hidden="true">${sblock(c, false, 32, 52)}</svg>`;
const wordPic = w => (PAINT[w] ? colourPic(w) : WORD_PICS[w] || '');

/** Makes the turn: the child's tower, and Teddy's blocks (both sizes of each colour that needs a detail). */
export function makeWhich({ state, round, seed }) {
  const r = rng(seed + round * 41),
    band = bandOf(state.child),
    calm = state.child.calm;
  const unclear = band === '8-12' && !calm ? ['red', 'blue'] : ['red'];
  const n = calm || band === '3-5' ? 2 : band === '8-12' ? 4 : 3;
  const others = r.shuffle(COLOURS.filter(c => !unclear.includes(c))).slice(0, n - unclear.length);
  const model = r.shuffle([...unclear, ...others]).map(c => ({ c, long: r.int(2) === 1 }));
  // Teddy's blocks: one of each other colour (the same as the child's), and both sizes where it is unclear.
  const have = model.flatMap(b =>
    unclear.includes(b.c)
      ? [
          { c: b.c, long: true },
          { c: b.c, long: false }
        ]
      : [b]
  );
  have.forEach(b => (b.id = `${b.c}-${b.long ? 'long' : 'short'}`));
  // The board: the child's colours (5–8 also has one colour Teddy does not have), then the detail words.
  const spare = band === '5-8' && !calm ? COLOURS.filter(c => !model.some(b => b.c === c)).slice(0, 1) : [];
  const words = [...COLOURS.filter(c => model.some(b => b.c === c) || spare.includes(c)), 'long', 'short'];
  return {
    which: true,
    target: 'which',
    kind: 'which',
    colours: model.map(b => b.c),
    unclear,
    model,
    have,
    words,
    built: [], // ids of Teddy's blocks, bottom first
    ask: null, // the colour Teddy is asking about
    size: null, // a size said before a colour
    said: [],
    asked: 0, // times Teddy had to ask which one
    ahead: 0, // times the child said which one before he asked
    checked: false
  };
}

const byId = (t, id) => t.have.find(b => b.id === id);
const tower = t => t.built.map(id => byId(t, id));
const sameAt = (t, i) => {
  const b = byId(t, t.built[i]),
    m = t.model[i];
  return b && m && b.c === m.c && b.long === m.long;
};
/** How many blocks of Teddy's tower already match the child's, from the bottom. */
const good = t => {
  let i = 0;
  while (i < t.built.length && sameAt(t, i)) i++;
  return i;
};
const free = (t, c) => t.have.filter(b => b.c === c && !t.built.includes(b.id));

function place(t, st, id) {
  const b = byId(t, id);
  t.built.push(id);
  t.ask = null;
  t.size = null;
  t.checked = false;
  st.sayNow =
    t.built.length > 1
      ? tr('Teddy puts the {block} block on top.', { block: name(b) })
      : tr('Teddy puts the {block} block down.', { block: name(b) });
  if (t.built.length < t.model.length) return 'step';
  // As tall as the child's tower: compare.
  if (good(t) === t.model.length) return 'right';
  t.checked = true;
  st.wrongId = 'tower';
  st.wrongSay = tr(
    'Not the same yet. Which one did you mean? Use “change it” to take a block off, then tell Teddy again.'
  );
  return 'wrong';
}

export const WHICH = {
  say(t) {
    if (t.ask) return tr`Teddy has two ${term(t.ask)} blocks. “The long one or the short one?”`;
    if (t.checked)
      return tr(
        'Not the same yet. Which one did you mean? Use “change it” to take a block off, then tell Teddy again.'
      );
    return t.built.length
      ? tr('What goes on top? Tell Teddy.')
      : tr('Teddy can’t see your blocks. Tell him how to build them, from the bottom up.');
  },
  doneSay: () => tr('Same! Teddy understood which one you meant.'),
  donePic: t => towerSvg(t.model, 'bb-done-pic'),
  model(t) {
    const ok = good(t);
    if (ok < t.built.length) return tr('The top block is not the same. Tap “change it” to take it off.');
    const b = t.model[ok];
    if (!b) return '';
    if (!t.unclear.includes(b.c)) return tr`Say “${term(b.c)}”.`;
    if (t.ask === b.c) return tr`Say “${term(sizeWord(b))}”: the ${name(b)} one.`;
    return tr`Teddy has two ${term(b.c)} blocks. Say “${term(sizeWord(b))}” and “${term(b.c)}”.`;
  },
  cue(t) {
    const ok = good(t),
      w = a => `[data-act="bwSay"][data-arg="${a}"]`;
    if (ok < t.built.length) return w(tr('change it'));
    const b = t.model[ok];
    if (!b) return null;
    if (t.ask && t.ask !== b.c) return w(b.c);
    if (t.ask) return w(sizeWord(b));
    // Help shows the detail first, so Teddy does not need to ask.
    if (t.unclear.includes(b.c) && t.size !== sizeWord(b)) return w(sizeWord(b));
    return w(b.c);
  },
  focus: () => '[data-act="bwSay"]',
  // Toolbar: Change my answer forgets a half-said message, or takes Teddy's top block off.
  undo(t, st) {
    if (st.done) return null;
    if (t.ask || t.size) return ['bwCancel', ''];
    return t.built.length ? ['bwSay', tr('change it')] : null;
  },
  how: t => (t.asked ? 'asked' : 'ahead'),
  view(t, st) {
    const asking = t.ask ? free(t, t.ask) : [];
    const words = [...t.words, tr('change it')];
    return html`<div class="bb bw ${t.checked ? 'checked' : ''}">
      <div class="bw-sides">
        <figure class="bw-mine" role="img" aria-label="${tr`Your blocks: ${describeTower(t.model)}`}">
          ${raw(towerSvg(t.model))}
          <figcaption>${tr`Your blocks`}</figcaption>
        </figure>
        <div class="bw-wall" aria-hidden="true"></div>
        <div class="bw-his">
          <div class="bw-teddy">${raw(teddy({ mood: st.done ? 'happy' : 'ok' }))}</div>
          <div
            class="bw-tower ${st.wrongId === 'tower' ? 'nope' : ''}"
            data-drop="wtower"
            role="img"
            aria-label="${tr`Teddy’s tower: ${describeTower(tower(t))}`}"
          >
            ${raw(towerSvg(tower(t)))}
            <span class="bw-cap">${tr`Teddy’s tower`}</span>
          </div>
        </div>
      </div>
      ${t.ask
        ? html`<div class="bw-ask" role="group" aria-label="${tr`The long one or the short one?`}">
            <p>${tr`“The long one or the short one?”`}</p>
            <div class="bw-opts">
              ${asking.map(
                b =>
                  html`<button
                    class="bw-opt"
                    data-act="bwBlock"
                    data-arg="${b.id}"
                    data-drag="wb:${b.id}"
                    aria-label="${tr`This one: the ${name(b)} block`}"
                  >
                    ${raw(blockPic(b))}
                  </button>`
              )}
            </div>
          </div>`
        : html`<div class="bw-ask bw-listen"><p>${tr`Teddy is listening.`}</p></div>`}
      <div class="bb-board bw-board" role="group" aria-label="${tr`Talking board`}">
        ${words.map(
          w =>
            html`<button
              class="bb-word ${PAINT[w] ? 'is-colour' : ''} ${w === 'change it' ? 'bw-change' : ''}"
              data-act="bwSay"
              data-arg="${w}"
            >
              ${raw(wordPic(w))}<span>${term(w)}</span>
            </button>`
        )}
      </div>
      <div class="bb-strip" role="group" aria-label="${tr`What you said`}">
        ${t.said.length
          ? t.said.map(w => html`<span class="bb-said">${raw(wordPic(w))}<span>${term(w)}</span></span>`)
          : html`<span class="bb-strip-empty">${tr`Your words show here`}</span>`}
      </div>
    </div>`;
  },
  act: {
    // A word from the board (or what the child said or signed, tapped by the grown-up).
    bwSay(t, st, w) {
      if (st.done || !t.which) return;
      if (w === 'change it') {
        t.said = [...t.said, w].slice(-6);
        t.ask = null;
        t.size = null;
        const top = t.built.pop();
        if (!top) {
          st.sayNow = tr('Teddy has no blocks on his tower yet.');
          return 'step';
        }
        t.checked = false;
        st.sayNow = tr`Teddy takes the ${name(byId(t, top))} block off.`;
        return 'step';
      }
      if (!t.words.includes(w)) return;
      t.said = [...t.said, w].slice(-6);
      if (t.built.length >= t.model.length) {
        st.sayNow = tr('Teddy’s tower is as tall as yours. Use “change it” to take a block off.');
        return 'step';
      }
      if (w === 'long' || w === 'short') {
        if (t.ask) {
          const b = free(t, t.ask).find(x => sizeWord(x) === w);
          if (b) return place(t, st, b.id);
        }
        t.size = w;
        st.sayNow = tr`Teddy: “A ${term(w)} one. Which colour?”`;
        return 'step';
      }
      // A colour.
      const left = free(t, w);
      if (!t.have.some(b => b.c === w)) {
        st.sayNow = tr`Teddy: “I don’t have a ${term(w)} block.”`;
        t.size = null;
        return 'miss';
      }
      if (!left.length) {
        st.sayNow = t.unclear.includes(w)
          ? tr`Teddy: “I have used my ${term(w)} blocks.”`
          : tr`Teddy: “I have used my ${term(w)} block.”`;
        t.size = null;
        return 'step';
      }
      if (left.length === 1) return place(t, st, left[0].id);
      // Two blocks of this colour: enough detail already, or Teddy asks which one.
      const pick = t.size && left.find(b => sizeWord(b) === t.size);
      if (pick) {
        t.ahead++;
        return place(t, st, pick.id);
      }
      t.ask = w;
      t.asked++;
      st.sayNow = tr`Teddy: “The long one or the short one?”`;
      return 'step';
    },
    // Pointing at one of the two blocks Teddy holds up.
    bwBlock(t, st, id) {
      if (st.done || !t.which || !t.ask) return;
      const b = byId(t, id);
      if (!b || b.c !== t.ask || t.built.includes(id)) return;
      t.said = [...t.said, sizeWord(b)].slice(-6);
      return place(t, st, id);
    },
    bwCancel(t, st) {
      if (st.done || !t.which) return;
      t.ask = null;
      t.size = null;
      return 'step';
    }
  },
  drop(t, st, drag, drop) {
    if (drag.startsWith('wb:') && drop === 'wtower') return WHICH.act.bwBlock(t, st, drag.slice(3));
  }
};
localize(WHICH, '*');
