// Post office switch (thinking flexibly): parcels come along the belt, each with a colour and a shape.
// Two mail bags: one red with a star, one blue with a moon. The sign on the wall says how to sort:
// by COLOUR or by SHAPE. A red parcel with a moon goes in the red bag by colour, but in the moon bag by
// shape. Part way through, the bell rings and the sign changes, and the child has to switch rules.
// Tap the first parcel, then a bag (or drag it). When every parcel is posted, the van drives off.
// Switching sorting rules is the Dimensional Change Card Sort (Zelazo, 2006), a classic measure of
// cognitive flexibility; practising executive skills with growing challenge is what helped in reviews
// (Diamond & Lee, 2011), though gains in a game may not carry over to other tasks. Ages 3–5 switch
// once; 5–8 switch twice; 8–12 use the border rule: parcels with a gold border go by shape, others by
// colour, mixed together.
import { term } from '../../data/terms.js';
import { tr, N } from '../../core/i18n.js';
import { html, raw } from '../../core/html.js';
import { pickTarget } from '../../engine/session.js';
import { rng } from '../../core/util.js';
import { bandStep } from '../../core/age.js';

const O = '#2e3a3f';
export const BAGS = [
  { colour: 'red', shape: 'star', fill: '#e2675b' },
  { colour: 'blue', shape: 'moon', fill: '#5b8fd9' }
];
// Whole phrases: the colour's ending goes with the shape in most languages.
N('red star');
N('blue star');
N('red moon');
N('blue moon');
N('the red star bag.');
N('the blue moon bag.');
const picture = q => tr(`${q.colour} ${q.shape}`);
const SHAPES = {
  star: 'M20 6L24 15L34 16L26.5 22.5L29 32L20 27L11 32L13.5 22.5L6 16L16 15Z',
  moon: 'M26 6A14 14 0 1 0 26 34A11 11 0 1 1 26 6Z'
};
const FILL = { red: '#e2675b', blue: '#5b8fd9' };
const parcelSvg = (p, size = 40) =>
  `<svg viewBox="0 0 40 40" width="${size}" height="${size}" aria-hidden="true"><rect x="2" y="2" width="36" height="36" rx="5" fill="#f3e1c2" stroke="${p.gold ? '#d4a017' : O}" stroke-width="${p.gold ? 5 : 2.5}"/><path d="${SHAPES[p.shape]}" fill="${FILL[p.colour]}" stroke="${O}" stroke-width="1.5"/></svg>`;
/** Which bag a parcel goes in under a rule ('colour', 'shape', or 'border'). */
export function bagFor(p, rule) {
  const r = rule === 'border' ? (p.gold ? 'shape' : 'colour') : rule;
  return BAGS.findIndex(b => b[r] === p[r]);
}
/** The rules over the parcels: when the sign changes. */
export function rules(step, first, n) {
  const other = first === 'colour' ? 'shape' : 'colour';
  if (step === 2) return Array(n).fill('border');
  if (step === 1) {
    const a = Math.ceil(n / 3);
    return Array.from({ length: n }, (_, i) => (i < a ? first : i < 2 * a ? other : first));
  }
  return Array.from({ length: n }, (_, i) => (i < n / 2 ? first : other));
}

export const icon = `<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="6" y="8" width="52" height="16" rx="4" fill="#fff8d6" stroke="${O}" stroke-width="3"/><path d="M16 12L18 16L22 16.5L19 19L20 23L16 21L12 23L13 19L10 16.5L14 16Z" fill="#e2675b"/><path d="M44 11A5 5 0 1 0 44 21A4 4 0 1 1 44 11Z" fill="#5b8fd9"/><path d="M8 34H28L26 58H10Z" fill="#e2675b" stroke="${O}" stroke-width="3"/><path d="M36 34H56L54 58H38Z" fill="#5b8fd9" stroke="${O}" stroke-width="3"/></svg>`;

export default {
  id: 'sorter',
  icon,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const r = rng(seed + round * 67);
    const step = bandStep(state.child);
    const n = state.child.calm ? 6 : [6, 9, 8][step];
    const first = target === 'shape' ? 'shape' : 'colour';
    // Mostly mixed parcels (a red moon, a blue star), where the two rules give different bags.
    const parcels = Array.from({ length: n }, (_, i) => {
      const colour = r.pick(['red', 'blue']);
      const match = i % 4 === 3;
      const shape = match ? (colour === 'red' ? 'star' : 'moon') : colour === 'red' ? 'moon' : 'star';
      return { colour, shape, gold: step === 2 && r.int(2) === 1 };
    });
    if (step === 2 && !parcels.some(p => p.gold)) parcels[1].gold = true;
    return {
      target,
      step,
      parcels,
      rule: rules(step, first, n),
      at: 0,
      bags: [[], []],
      held: false,
      switched: false
    };
  },
  say(t) {
    if (t.at >= t.parcels.length) return '';
    const rule = t.rule[t.at];
    if (rule === 'border')
      return tr('Gold border: sort by SHAPE. No gold border: sort by COLOUR. Post the first parcel.');
    const change = t.at > 0 && t.rule[t.at - 1] !== rule;
    return (
      (change ? tr('Ding! The sign changed. ') : '') +
      (rule === 'colour'
        ? tr('Sort by COLOUR. Post the first parcel in the right bag.')
        : tr('Sort by SHAPE. Post the first parcel in the right bag.'))
    );
  },
  model(t) {
    const p = t.parcels[t.at];
    if (!p) return '';
    const rule = t.rule[t.at] === 'border' ? (p.gold ? 'shape' : 'colour') : t.rule[t.at];
    const b = BAGS[bagFor(p, t.rule[t.at])];
    return tr`${t.rule[t.at] === 'border' ? (p.gold ? tr('It has a gold border, so shape. ') : tr('No gold border, so colour. ')) : ''}${rule === 'colour' ? tr('This parcel is {colour}', { colour: term(p.colour) }) : tr('This parcel is a {shape}', { shape: term(p.shape) })}: ${tr(`the ${b.colour} ${b.shape} bag.`)}`;
  },
  cue(t) {
    const p = t.parcels[t.at];
    if (!p) return '';
    return t.held ? `[data-act="bag"][data-arg="${bagFor(p, t.rule[t.at])}"]` : '[data-act="parcel"]';
  },
  view(t, st) {
    const p = t.parcels[t.at];
    const rule = t.rule[Math.min(t.at, t.rule.length - 1)];
    const done = !p;
    return html`<div class="post ${done ? 'gone' : ''}">
      <div
        class="post-sign ${t.flash ? 'flash' : ''}"
        role="status"
        aria-label="${tr`The sign: ${
          rule === 'border'
            ? tr('gold border by shape, others by colour')
            : rule === 'colour'
              ? tr('sort by colour')
              : tr('sort by shape')
        }`}"
      >
        ${rule === 'border'
          ? html`<span class="post-rule"><i class="gold-chip"></i>➜ 🔷 ${tr('shape')}</span
              ><span class="post-rule"><i class="plain-chip"></i>➜ 🎨 ${tr('colour')}</span>`
          : rule === 'colour'
            ? html`<span class="post-rule big">${tr('🎨 Sort by COLOUR')}</span>`
            : html`<span class="post-rule big">${tr('🔷 Sort by SHAPE')}</span>`}
      </div>
      <div class="post-belt" aria-label="${tr`${t.parcels.length - t.at} parcels to post`}">
        ${t.parcels
          .slice(t.at, t.at + 4)
          .map((q, i) =>
            i === 0
              ? html`<button
                  class="post-parcel first ${t.held ? 'held' : ''}"
                  data-act="parcel"
                  data-drag="parcel"
                  aria-pressed="${t.held ? 'true' : 'false'}"
                  aria-label="${tr`Parcel: ${picture(q)}${q.gold ? tr(', gold border') : ''}`}"
                >
                  ${raw(parcelSvg(q, 64))}<span>${picture(q)}</span>
                </button>`
              : raw(`<span class="post-parcel wait" aria-hidden="true">${parcelSvg(q, 34)}</span>`)
          )}
        <span class="post-left">${tr`${t.parcels.length - t.at} left`}</span>
      </div>
      <div class="post-bags">
        ${BAGS.map(
          (b, i) =>
            html`<button
              class="post-bag ${st.wrongId === i ? 'nope' : ''} ${t.held ? 'ready' : ''}"
              data-act="bag"
              data-arg="${i}"
              data-drop="bag${i}"
              aria-label="${b.colour === 'red'
                ? tr`The red star bag: ${t.bags[i].length} parcels`
                : tr`The blue moon bag: ${t.bags[i].length} parcels`}"
            >
              <svg viewBox="0 0 80 70" aria-hidden="true" class="post-bag-svg">
                <path d="M10 14H70L64 66H16Z" fill="${b.fill}" stroke="${O}" stroke-width="3" />
                <path
                  transform="translate(20 22)"
                  d="${SHAPES[b.shape]}"
                  fill="#fff"
                  stroke="${O}"
                  stroke-width="1.5"
                />
              </svg>
              <span class="post-in" aria-hidden="true"
                >${t.bags[i].slice(-4).map(q => raw(parcelSvg(q, 22)))}</span
              >
              <b>${term(b.colour)} · ${term(b.shape)}</b>
            </button>`
        )}
      </div>
      ${done ? raw('<span class="post-van" aria-hidden="true">🚚💨</span>') : ''}
    </div>`;
  },
  act: {
    parcel(t) {
      if (t.at >= t.parcels.length) return;
      t.held = !t.held;
      t.flash = false;
      return 'say';
    },
    bag(t, st, i) {
      i = +i;
      const p = t.parcels[t.at];
      if (!p || !BAGS[i]) return;
      if (!t.held) {
        st.sayNow = tr('First pick up the parcel.');
        return 'step';
      }
      const rule = t.rule[t.at];
      const right = bagFor(p, rule);
      t.held = false;
      if (i !== right) {
        st.wrongId = i;
        const use = rule === 'border' ? (p.gold ? 'shape' : 'colour') : rule;
        st.wrongSay =
          rule === 'border'
            ? p.gold
              ? tr('This parcel has a gold border: sort by shape. Its shape: {shape}.', {
                  shape: term(p.shape)
                })
              : tr('No gold border: sort by colour. Its colour: {colour}.', { colour: term(p.colour) })
            : use === 'colour'
              ? tr('The sign says colour. This parcel is {colour}.', { colour: term(p.colour) })
              : tr('The sign says shape. This parcel has the shape: {shape}.', { shape: term(p.shape) });
        return 'wrong';
      }
      t.bags[i].push(p);
      t.at++;
      if (t.at >= t.parcels.length) {
        st.sayNow = tr('All posted! Off goes the van.');
        return 'right';
      }
      t.flash = t.rule[t.at] !== rule;
      if (t.flash) {
        st.sayNow =
          t.rule[t.at] === 'colour'
            ? tr('Ding! New sign: sort by COLOUR.')
            : tr('Ding! New sign: sort by SHAPE.');
        return 'step';
      }
      return 'step';
    }
  },
  drop(t, st, drag, drop) {
    if (drag !== 'parcel' || !/^bag\d$/.test(drop)) return;
    t.held = true;
    return this.act.bag(t, st, drop.slice(3));
  },
  linger: () => 900,
  praise: t =>
    t.step === 2
      ? tr('You kept both rules in mind and switched every time.')
      : tr('You switched when the sign changed. Flexible thinking!')
};
