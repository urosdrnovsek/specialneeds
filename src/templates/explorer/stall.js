// Market stall (ages 5–8): the thought bubble shows what the child wants (two small green apples). The
// child builds the request from word tiles (“Can I have two small green apples, please?”) by tapping a
// tile or dragging it into its gap, then asks Teddy the stall keeper (tap Teddy). Teddy brings exactly what the words say, so a missing or wrong word brings the wrong
// thing, or a question back. Asking with describing words: expressive language and requesting.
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

function stallArt(t, given) {
  const g = GOODS[t.thing];
  // The shelf behind Teddy shows every kind there is; Teddy stands behind the counter (only the top half shows).
  const shelf = ['big', 'small']
    .flatMap((s, si) => g.colours.map((c, ci) => good(t.thing, s, c, 44 + (si * 2 + ci) * 32, 58)))
    .join('');
  const bear = teddy({ mood: t.puzzled ? 'ok' : 'happy' }).replace(
    '<svg viewBox="0 0 140 200"',
    '<svg x="104" y="60" width="98" height="140" viewBox="0 0 140 200"'
  );
  const onCounter = given ? row(t.thing, given.size, given.colour, given.n, 160, 150) : '';
  return `<svg viewBox="0 0 320 210" class="stall-art" aria-hidden="true"><rect x="-400" width="1120" height="210" fill="#fbecc8"/><path d="M0 22L18 0H302L320 22Z" fill="#e2675b" stroke="${O}" stroke-width="3"/><path d="M0 22Q20 34 40 22T80 22T120 22T160 22T200 22T240 22T280 22T320 22" fill="#fff" stroke="${O}" stroke-width="2.5"/><rect x="20" y="58" width="134" height="7" fill="#a86f3c" stroke="${O}" stroke-width="2"/>${shelf}${bear}<rect x="10" y="150" width="300" height="60" fill="#c8935a" stroke="${O}" stroke-width="3"/><path d="M10 162H310" stroke="#a86f3c" stroke-width="3"/>${onCounter}</svg>`;
}

export default {
  id: 'stall',
  icon,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const thing = GOODS[target] ? target : 'apple';
    const r = rng(seed + round * 37);
    const want = {
      n: round ? 1 + r.int(3) : 1,
      size: r.pick(['big', 'small']),
      colour: r.pick(GOODS[thing].colours)
    };
    const tiles = r.shuffle([
      ...(round ? [1, 2, 3].map(n => ({ kind: 'n', v: n, w: NUM[n] })) : []),
      ...['big', 'small'].map(v => ({ kind: 'size', v, w: v })),
      ...GOODS[thing].colours.map(v => ({ kind: 'colour', v, w: v }))
    ]);
    return {
      target,
      thing,
      want,
      kinds: round ? KINDS : KINDS.slice(1),
      tiles,
      put: {},
      given: null,
      puzzled: false
    };
  },
  say: t =>
    t.given
      ? 'Is that what you wanted? Change the words and ask again.'
      : 'Look at the bubble: what do you want? Put the words in the gaps, then ask Teddy.',
  model(t) {
    const missing = t.kinds.find(k => t.put[k] !== t.want[k]);
    if (!missing) return 'Now ask Teddy: tap Teddy.';
    return `Put “${missing === 'n' ? NUM[t.want.n] : t.want[missing]}” in the gap.`;
  },
  cue(t) {
    const missing = t.kinds.find(k => t.put[k] !== t.want[k]);
    if (!missing) return '[data-act="ask"]';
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
    return html`<div class="stall">
      <div
        class="stall-want"
        role="img"
        aria-label="I want ${NUM[t.want.n]} ${t.want.size} ${t.want.colour} ${t.want.n > 1 ? g.many : g.one}"
      >
        <b>I want…</b>
        ${raw(
          `<svg viewBox="0 4 120 52" aria-hidden="true">${row(t.thing, t.want.size, t.want.colour, t.want.n, 60, 52)}</svg>`
        )}
      </div>
      <button class="stall-scene ${st.wrongId === 'ask' ? 'nope' : ''}" data-act="ask" aria-label="Ask Teddy">
        ${raw(stallArt(t, t.given))}
      </button>
      <p class="stall-sentence">Can I have ${t.kinds.map(k => slot(k))} ${n > 1 ? g.many : g.one}, please?</p>
      <div class="stall-tiles" role="group" aria-label="Word tiles">
        ${t.tiles
          .filter(x => t.put[x.kind] !== x.v)
          .map(
            x =>
              html`<button
                class="stall-tile k-${x.kind}"
                data-act="tile"
                data-arg="${x.kind}:${x.v}"
                data-drag="${x.kind}:${x.v}"
              >
                ${raw(wordPic(x.kind, x.v))}<span>${x.w}</span>
              </button>`
          )}
      </div>
    </div>`;
  },
  act: {
    tile(t, st, arg) {
      if (st.done) return;
      const [k, v] = arg.split(':');
      t.put[k] = k === 'n' ? +v : v;
      t.given = null;
      t.puzzled = false;
      return 'step';
    },
    clear(t, st, k) {
      if (st.done) return;
      delete t.put[k];
      t.given = null;
      return 'step';
    },
    ask(t, st) {
      if (st.done) return;
      const missing = t.kinds.find(k => t.put[k] === undefined);
      if (missing) {
        t.puzzled = true;
        t.given = null;
        st.wrongId = 'ask';
        st.wrongSay =
          missing === 'n'
            ? 'Teddy asks: “How many?”'
            : missing === 'size'
              ? 'Teddy asks: “Big or small?”'
              : 'Teddy asks: “Which colour?”';
        return 'wrong';
      }
      const g = GOODS[t.thing];
      t.given = { n: t.put.n || 1, size: t.put.size, colour: t.put.colour };
      t.puzzled = false;
      const ok = t.kinds.every(k => t.put[k] === t.want[k]);
      const said = `${NUM[t.given.n]} ${t.given.size} ${t.given.colour} ${t.given.n > 1 ? g.many : g.one}`;
      if (!ok) {
        st.wrongId = 'ask';
        st.wrongSay = `Teddy gives you ${said}. Is that what you wanted?`;
        return 'wrong';
      }
      st.sayNow = `Here you are: ${said}.`;
      return 'right';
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
  praise: () => 'You asked clearly, so Teddy brought just what you wanted!'
};
