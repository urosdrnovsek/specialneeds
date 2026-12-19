// Spot the difference: two pictures of Teddy's shelves that are nearly the same. Something has gone or
// changed in a few places; the child finds each one by tapping it (in either picture). The strategy
// taught is careful, place-by-place comparison: look at one place on the left, then the same place on
// the right. Help lights up the shelf to check. There is no timer.
import { tr } from '../core/i18n.js';
import { html, raw } from '../core/html.js';
import { picture, label } from '../data/vocab.js';
import { pickTarget } from '../engine/session.js';
import { rng } from '../core/util.js';
import { ICONS } from '../art/scenes.js';
import { bandStep } from '../core/age.js';

const OUT = '#2e3a3f';
// Two shelves (400 × 250). Things stand on the shelf tops at y 112 and y 232.
const SHELVES = `<svg viewBox="0 0 400 250" aria-hidden="true" class="shelf-art"><rect width="400" height="250" rx="18" fill="#f6eedd"/><rect x="14" y="112" width="372" height="12" rx="4" fill="#b8865a" stroke="${OUT}" stroke-width="2"/><rect x="14" y="232" width="372" height="12" rx="4" fill="#b8865a" stroke="${OUT}" stroke-width="2"/><path d="M28 124V136M372 124V136" stroke="#8f6a43" stroke-width="6" stroke-linecap="round"/></svg>`;
const SPOTS = [62, 154, 246, 338]
  .flatMap(x => [112, 232].map(y => ({ x, y })))
  .sort((a, b) => a.y - b.y || a.x - b.x);
const THINGS = [
  'cup',
  'book',
  'ball',
  'apple',
  'banana',
  'clock',
  'lamp',
  'plant',
  'shoe',
  'hat',
  'jar',
  'drum',
  'bell',
  'key',
  'duck',
  'car',
  'boat',
  'train',
  'teddy-bear',
  'doll',
  'pear',
  'vase',
  'candle',
  'bucket',
  'box',
  'sock',
  'cake',
  'bird',
  'rocket',
  'guitar',
  'trumpet',
  'basket'
];
const where = i => (i < 4 ? tr('top shelf') : tr('bottom shelf'));

export default {
  id: 'spot',
  icon: ICONS.spot,
  make({ goal, state, entry, round, seed }) {
    pickTarget(state, entry, goal, round, seed);
    const r = rng(seed + round * 97);
    // Each round has one more difference to find: 2, then 3, then 4 (always 2 in calm mode).
    // Older children start with more differences (at most four).
    const n = state.child.calm ? 2 : Math.min(4, 2 + Math.min(round, 2) + bandStep(state.child));
    const pool = r.shuffle(THINGS);
    const left = pool.slice(0, SPOTS.length);
    const spare = pool.slice(SPOTS.length);
    const diffs = r.shuffle(SPOTS.map((_, i) => i)).slice(0, n);
    const right = left.slice();
    diffs.forEach((i, k) => (right[i] = k % 3 === 1 ? '' : spare[k]));
    return { target: String(n), left, right, diffs, found: [] };
  },
  say: t =>
    t.found.length
      ? tr`${t.diffs.length - t.found.length} more!`
      : tr`Find ${t.diffs.length} things that are different.`,
  model: t => {
    const i = t.diffs.find(d => !t.found.includes(d));
    return tr`Look at the ${where(i)}. Check one place at a time: left, then right.`;
  },
  cue: t => `.spot-right [data-arg="${t.diffs.find(d => !t.found.includes(d))}"]`,
  view(t, st) {
    const panel = (things, side) =>
      html`<div
        class="spot-pic spot-${side}"
        role="group"
        aria-label="${side === 'left' ? tr('First picture') : tr('Second picture')}"
      >
        ${raw(SHELVES)}
        ${SPOTS.map(({ x, y }, i) => {
          const id = things[i];
          return html`<button
            class="spot-place ${t.found.includes(i) ? 'circled' : ''} ${st.wrongId === String(i)
              ? 'nope'
              : ''}"
            style="left:${((x - 44) / 400) * 100}%;top:${((y - 80) / 250) * 100}%"
            data-act="look"
            data-arg="${i}"
            aria-label="${tr`${where(i)}, place ${(i % 4) + 1}: ${id ? label(id) : tr('nothing')}`}"
          >
            ${id ? picture(id) : ''}
          </button>`;
        })}
      </div>`;
    return html`<div class="spotdiff">
      <p class="spot-count" aria-live="polite">
        ${t.diffs.map(
          (_, i) => html`<span class="spot-dot ${i < t.found.length ? 'on' : ''}" aria-hidden="true"></span>`
        )}
        <b>${tr`${t.found.length} of ${t.diffs.length} found`}</b>
      </p>
      <div
        class="spot-pair ${st.level >= 2
          ? 'hint-' + (t.diffs.find(d => !t.found.includes(d)) < 4 ? 'top' : 'bottom')
          : ''}"
      >
        ${panel(t.left, 'left')} ${panel(t.right, 'right')}
      </div>
    </div>`;
  },
  act: {
    look(t, st, arg) {
      const i = Number(arg);
      if (t.found.includes(i) || t.found.length === t.diffs.length) return;
      if (!t.diffs.includes(i)) {
        st.wrongId = String(i);
        st.wrongSay = tr('Those look the same. Look again.');
        return 'wrong';
      }
      t.found.push(i);
      if (t.found.length === t.diffs.length) return 'right';
      st.sayNow = tr`Yes! ${t.diffs.length - t.found.length} more.`;
      return 'step';
    }
  },
  praise: t => tr`You found all ${t.diffs.length}! Careful looking.`
};
