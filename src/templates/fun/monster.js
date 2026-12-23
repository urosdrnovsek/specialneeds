// Monster workshop (words & understanding): an order card describes a monster (“a green monster with
// three eyes and no horns”). The child builds it from parts (tap a part, or drag it onto the monster;
// a new part swaps the old one), then wakes the monster up. The monster checks itself against the
// order and says what does not match yet; when everything matches it dances. Parts the order does
// not mention are free to choose. Ages 3–5 follow one describing word, 5–8 two, 8–12 three, with
// “no” (no horns, no hat). Understanding describing words, numbers and “no”.
import { term } from '../../data/terms.js';
import { tr, localize, lowerFirst, english, N } from '../../core/i18n.js';
import { html, raw } from '../../core/html.js';
import { pickTarget } from '../../engine/session.js';
import { rng } from '../../core/util.js';
import { bandStep } from '../../core/age.js';
import { svgTile, colourTile, countTile } from '../../art/tokens.js';

const O = '#2e3a3f';
const PAINT = { red: '#e2675b', blue: '#5b8fd9', green: '#6cbf6a', purple: '#9b6bd1', grey: '#b9c2c8' };
const NUM = ['', 'one', 'two', 'three'];
localize(NUM, ['']);
// Each feature: its values and how the order says them. Whole phrases, because other languages change the
// words in them (sl "s tremi očmi", "brez rogov").
(N('one eye'), N('two eyes'), N('three eyes'), N('short legs'), N('long legs'));
(N('a red body'), N('a blue body'), N('a green body'), N('a purple body'), N('a grey body'));
export const PARTS = {
  colour: { values: ['red', 'blue', 'green', 'purple'], say: v => tr(`a ${v} body`) },
  eyes: { values: ['1', '2', '3'], say: v => tr(['', 'one eye', 'two eyes', 'three eyes'][v]) },
  legs: { values: ['short', 'long'], say: v => tr(`${v} legs`) },
  horns: { values: ['none', 'horns'], say: v => (v === 'none' ? tr('no horns') : tr('horns')) },
  mouth: { values: ['smile', 'teeth'], say: v => (v === 'smile' ? tr('a big smile') : tr('sharp teeth')) },
  hat: { values: ['none', 'hat'], say: v => (v === 'none' ? tr('no hat') : tr('a hat')) }
};
localize(PARTS, '*');
const PART_NAME = {
  colour: 'Colour',
  eyes: 'Eyes',
  legs: 'Legs',
  horns: 'Horns',
  mouth: 'Mouth',
  hat: 'Hat'
};
localize(PART_NAME, '*');
const valueName = (f, v) =>
  f === 'colour'
    ? term(v)
    : f === 'eyes'
      ? NUM[v]
      : v === 'none' || (f === 'legs' && !english())
        ? PARTS[f].say(v)
        : term(v);

/** What the half-awake monster says when a part does not match the order. */
export const complaintFor = (order, f) => tr`Yawn… The order says ${PARTS[f].say(order[f])}.`;

/** The order as a sentence: “Make a green monster with three eyes and no horns.” */
export function orderText(order) {
  const colour = order.colour && term(order.colour);
  const [a, b, c] = Object.entries(order)
    .filter(([f]) => f !== 'colour')
    .map(([f, v]) => PARTS[f].say(v));
  if (colour)
    return b
      ? tr`Make a ${colour} monster with ${a} and ${b}.`
      : a
        ? tr`Make a ${colour} monster with ${a}.`
        : tr`Make a ${colour} monster.`;
  return c
    ? tr`Make a monster with ${a}, ${b} and ${c}.`
    : b
      ? tr`Make a monster with ${a} and ${b}.`
      : tr`Make a monster with ${a}.`;
}

/** The monster, standing on the ground line (y = 190): its feet always touch the ground. Its state is
 * the class: asleep (eyes closed but still countable, z's, slow breathing), drowsy (woken while it does
 * not match the order: eyes half open while it says what is wrong) or dance (awake: eyes wide, arms up,
 * roaring). Only the body moves; the ground line stays where it is. */
export function monsterSvg(m, cls = '') {
  const leg = m.legs === 'long' ? 52 : 22;
  const cy = 190 - 6 - leg - 46; // body centre: legs reach from the body down to the feet
  const fill = PAINT[m.colour] || PAINT.grey;
  const eyes = +m.eyes || 2;
  const ex = eyes === 1 ? [100] : eyes === 2 ? [82, 118] : [72, 100, 128];
  const hornY = cy - 46 * 0.84;
  const asleep = /\basleep\b/.test(cls),
    drowsy = /\bdrowsy\b/.test(cls),
    awake = /\bdance\b/.test(cls);
  const eye = x => {
    const y = cy - 12;
    // Closed: a lid line where each eye is, so the number of eyes can still be counted.
    if (asleep)
      return `<path d="M${x - 10} ${y - 1}Q${x} ${y + 8} ${x + 10} ${y - 1}" fill="none" stroke="${O}" stroke-width="3" stroke-linecap="round"/>`;
    const white = `<circle cx="${x}" cy="${y}" r="11" fill="#fff" stroke="${O}" stroke-width="2.5"/>`;
    // Half open: the lid (in the body colour) covers the top of the eye; the pupil looks down.
    if (drowsy)
      return `${white}<circle cx="${x + 1}" cy="${y + 5}" r="4.5" fill="${O}"/><path d="M${x - 11} ${y + 1}A11 11 0 0 1 ${x + 11} ${y + 1}Z" fill="${fill}" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/>`;
    return `${white}<circle cx="${x + (awake ? 0 : 2)}" cy="${y + (awake ? 0 : 2)}" r="${awake ? 6 : 5}" fill="${O}"/>`;
  };
  // Arms hang down; awake, they are raised for the roar.
  const arm = side => {
    const k = side === 'l' ? -1 : 1,
      x0 = 100 + k * 52;
    const d = awake
      ? `M${x0} ${cy - 4}Q${100 + k * 76} ${cy - 14} ${100 + k * 74} ${cy - 40}`
      : `M${x0} ${cy + 4}Q${100 + k * 74} ${cy + 14} ${100 + k * 70} ${cy + 34}`;
    return `<path d="${d}" fill="none" stroke="${O}" stroke-width="12" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${fill}" stroke-width="7" stroke-linecap="round"/>`;
  };
  const roar = awake
    ? [-1, 1]
        .map(k =>
          [
            [cy + 4, cy - 2],
            [cy + 18, cy + 18],
            [cy + 32, cy + 38]
          ]
            .map(
              ([y1, y2]) =>
                `<path d="M${100 + k * 60} ${y1}L${100 + k * 80} ${y2}" stroke="#e2675b" stroke-width="3.5" stroke-linecap="round"/>`
            )
            .join('')
        )
        .join('')
    : '';
  const zs = asleep
    ? `<g class="mon-z" fill="#5b6b8a" font-family="inherit" font-weight="800"><text x="158" y="${cy - 34}" font-size="14">z</text><text x="170" y="${cy - 50}" font-size="18">z</text><text x="184" y="${cy - 70}" font-size="22">Z</text></g>`
    : '';
  return `<svg viewBox="0 0 200 200" aria-hidden="true" class="monster ${cls}"><path d="M10 192H190" stroke="${O}" stroke-width="3" stroke-linecap="round"/><g class="mon-body">${
    m.horns === 'horns'
      ? `<path d="M64 ${hornY + 8}L58 ${hornY - 26}L80 ${hornY + 2}Z" fill="#f4e3b5" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><path d="M136 ${hornY + 8}L142 ${hornY - 26}L120 ${hornY + 2}Z" fill="#f4e3b5" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>`
      : ''
  }<rect x="76" y="${cy + 30}" width="16" height="${190 - cy - 34}" rx="7" fill="${fill}" stroke="${O}" stroke-width="3"/><rect x="108" y="${cy + 30}" width="16" height="${190 - cy - 34}" rx="7" fill="${fill}" stroke="${O}" stroke-width="3"/><ellipse cx="80" cy="186" rx="15" ry="6" fill="${fill}" stroke="${O}" stroke-width="3"/><ellipse cx="120" cy="186" rx="15" ry="6" fill="${fill}" stroke="${O}" stroke-width="3"/>${arm('l')}${arm('r')}<ellipse cx="100" cy="${cy}" rx="55" ry="46" fill="${fill}" stroke="${O}" stroke-width="3"/>${ex
    .map(eye)
    .join('')}${
    m.mouth === 'teeth'
      ? `<path d="M76 ${cy + 16}H124L118 ${cy + 26}H82Z" fill="${O}"/><path d="M80 ${cy + 16}L85 ${cy + 23}L90 ${cy + 16}L95 ${cy + 23}L100 ${cy + 16}L105 ${cy + 23}L110 ${cy + 16}L115 ${cy + 23}L120 ${cy + 16}Z" fill="#fff"/>`
      : `<path d="M76 ${cy + 14}Q100 ${cy + 34} 124 ${cy + 14}" fill="#fff" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>`
  }${
    m.hat === 'hat'
      ? `<rect x="78" y="${cy - 52}" width="44" height="8" rx="3" fill="#2b2b3a" stroke="${O}" stroke-width="2"/><rect x="86" y="${cy - 80}" width="28" height="30" rx="3" fill="#2b2b3a" stroke="${O}" stroke-width="2"/><rect x="86" y="${cy - 60}" width="28" height="6" fill="#e2675b"/>`
      : ''
  }${roar}</g>${zs}</svg>`;
}

/** A small picture for one part value, for the part buttons. */
function partTile(f, v) {
  if (f === 'colour') return colourTile(PAINT[v], 'sm');
  if (f === 'eyes') return countTile(+v, 'sm');
  const shapes = {
    'legs:short': `<path d="M14 14V30M26 14V30" stroke="${O}" stroke-width="5" stroke-linecap="round"/>`,
    'legs:long': `<path d="M14 4V36M26 4V36" stroke="${O}" stroke-width="5" stroke-linecap="round"/>`,
    'horns:horns': `<path d="M8 32L10 8L20 28ZM32 32L30 8L20 28Z" fill="#f4e3b5" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/>`,
    'horns:none': `<path d="M8 32L10 8L20 28ZM32 32L30 8L20 28Z" fill="#f4e3b5" stroke="${O}" stroke-width="2" opacity=".45"/><path d="M6 6L34 34" stroke="#b3364a" stroke-width="4" stroke-linecap="round"/>`,
    'mouth:smile': `<path d="M8 16Q20 34 32 16Z" fill="#fff" stroke="${O}" stroke-width="2.5"/>`,
    'mouth:teeth': `<path d="M6 14H34L30 26H10Z" fill="${O}"/><path d="M9 14L12 20L15 14L18 20L21 14L24 20L27 14L30 20L33 14Z" fill="#fff"/>`,
    'hat:hat': `<rect x="8" y="28" width="24" height="5" fill="#2b2b3a"/><rect x="12" y="10" width="16" height="19" fill="#2b2b3a"/><rect x="12" y="22" width="16" height="4" fill="#e2675b"/>`,
    'hat:none': `<rect x="8" y="28" width="24" height="5" fill="#2b2b3a" opacity=".45"/><rect x="12" y="10" width="16" height="19" fill="#2b2b3a" opacity=".45"/><path d="M6 6L34 34" stroke="#b3364a" stroke-width="4" stroke-linecap="round"/>`
  };
  return svgTile(shapes[`${f}:${v}`] || '', 'sm');
}

export const icon = `<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M18 20L16 6L26 16ZM46 20L48 6L38 16Z" fill="#f4e3b5" stroke="${O}" stroke-width="2.5"/><ellipse cx="32" cy="32" rx="20" ry="17" fill="#6cbf6a" stroke="${O}" stroke-width="3"/><circle cx="24" cy="28" r="5" fill="#fff" stroke="${O}" stroke-width="2"/><circle cx="32" cy="24" r="5" fill="#fff" stroke="${O}" stroke-width="2"/><circle cx="40" cy="28" r="5" fill="#fff" stroke="${O}" stroke-width="2"/><path d="M24 38Q32 45 40 38" fill="none" stroke="${O}" stroke-width="2.5"/><path d="M26 48V58M38 48V58" stroke="${O}" stroke-width="5" stroke-linecap="round"/></svg>`;

export default {
  id: 'monster',
  icon,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const r = rng(seed + round * 79);
    const step = bandStep(state.child);
    const n = state.child.calm ? 1 : step + 1;
    // The target names the first feature to ask for; the others are picked at random.
    const first = PARTS[target] ? target : 'eyes';
    let feats = [first, ...r.shuffle(Object.keys(PARTS).filter(f => f !== first))].slice(0, n);
    // Older children always meet a “no”.
    if (step === 2 && n === 3 && !feats.some(f => f === 'horns' || f === 'hat'))
      feats[2] = r.pick(['horns', 'hat']);
    const order = {},
      start = {};
    for (const f of Object.keys(PARTS)) start[f] = f === 'colour' ? 'grey' : r.pick(PARTS[f].values);
    for (const f of feats) {
      const v =
        step === 2 && (f === 'horns' || f === 'hat')
          ? 'none'
          : r.pick(PARTS[f].values.filter(x => x !== start[f]));
      order[f] = v;
      if (start[f] === v) start[f] = PARTS[f].values.find(x => x !== v);
    }
    // The parts on offer: what the order asks about, plus one more to choose freely.
    const free = r.pick(Object.keys(PARTS).filter(f => !feats.includes(f)));
    return {
      target,
      order,
      monster: start,
      groups: [...Object.keys(PARTS).filter(f => feats.includes(f) || f === free)],
      awake: false,
      complaint: ''
    };
  },
  say: t => tr`${orderText(t.order)} Then wake it up.`,
  model(t) {
    const f = Object.keys(t.order).find(x => t.monster[x] !== t.order[x]);
    return f
      ? tr`The order says ${PARTS[f].say(t.order[f])}. Change the ${lowerFirst(PART_NAME[f])}.`
      : tr('It matches the order. Wake it up!');
  },
  cue(t) {
    if (t.awake) return '';
    const f = Object.keys(t.order).find(x => t.monster[x] !== t.order[x]);
    return f ? `[data-act="part"][data-arg="${f}:${t.order[f]}"]` : '[data-act="wake"]';
  },
  view(t, st) {
    return html`<div class="mon">
      <p class="mon-order"><span class="mon-order-tag" aria-hidden="true">📋</span>${orderText(t.order)}</p>
      <div class="mon-main">
        <div
          class="mon-stage ${t.awake ? 'awake' : ''} ${st.wrongId === 'wake' ? 'nope' : ''}"
          data-drop="monster"
        >
          ${raw(monsterSvg(t.monster, t.awake ? 'dance' : t.complaint ? 'drowsy' : 'asleep'))}
          ${t.complaint ? html`<p class="mon-says" role="status">${t.complaint}</p>` : ''}
          <button class="big-btn go mon-wake" data-act="wake" ${t.awake ? 'disabled' : ''}>
            ${tr`⚡ Wake up!`}
          </button>
        </div>
        <div class="mon-parts" role="group" aria-label="${tr`Monster parts`}">
          ${t.groups.map(
            f =>
              html`<div class="mon-group">
                <b>${PART_NAME[f]}</b>
                ${PARTS[f].values.map(
                  v =>
                    html`<button
                      class="mon-part ${t.monster[f] === v ? 'on' : ''}"
                      data-act="part"
                      data-arg="${f}:${v}"
                      data-drag="${f}:${v}"
                      aria-pressed="${t.monster[f] === v ? 'true' : 'false'}"
                      aria-label="${PART_NAME[f]}: ${valueName(f, v)}"
                      ${t.awake ? 'disabled' : ''}
                    >
                      ${raw(partTile(f, v))}<span>${valueName(f, v)}</span>
                    </button>`
                )}
              </div>`
          )}
        </div>
      </div>
    </div>`;
  },
  act: {
    part(t, st, arg) {
      const [f, v] = String(arg).split(':');
      if (t.awake || !PARTS[f]?.values.includes(v)) return;
      t.monster[f] = v;
      t.complaint = '';
      return 'step';
    },
    wake(t, st) {
      if (t.awake) return;
      const f = Object.keys(t.order).find(x => t.monster[x] !== t.order[x]);
      if (f) {
        st.wrongId = 'wake';
        // The bubble says what the order wants (short, so it fits above the monster); the caption also
        // says what it has instead.
        t.complaint = complaintFor(t.order, f);
        st.wrongSay = tr`${t.complaint} I have ${PARTS[f].say(t.monster[f])}.`;
        return 'wrong';
      }
      t.awake = true;
      t.complaint = tr('ROAR! Just like the order!');
      st.sayNow = tr('ROAR! Just like the order!');
      return 'right';
    }
  },
  drop(t, st, drag, drop) {
    if (drop === 'monster') return this.act.part(t, st, drag);
  },
  linger: () => 800,
  praise: () => tr('Your monster matches every word of the order.')
};
