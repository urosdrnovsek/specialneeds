// Hide the toy: move a toy to where Teddy asks — in the basket, on the table, under the table,
// next to the basket. The toy moves there, so the child sees what the word means.
import { tr, localize } from '../core/i18n.js';
import { html, raw } from '../core/html.js';
import { picture, label } from '../data/vocab.js';
import { pickTarget } from '../engine/session.js';
import { targetsFor } from '../data/goals.js';
import { rng } from '../core/util.js';
import { placeScene, ICONS } from '../art/scenes.js';

// Each place: what it is called, its drop area on the 600 × 320 scene (left, top, width, height in %),
// and where the toy then stands (centre x, the surface line y, width, in %): on the table top (y 150),
// on the floor under the table or beside the basket (y 296), or inside the basket (its lower part hidden), whose front
// is drawn again over the toy so the toy is really in it.
const SPOTS = {
  on: { words: 'on the table', box: [10, 10, 36, 36], toy: [27, 46.9, 14] },
  under: { words: 'under the table', box: [14, 53, 28, 40], toy: [27, 92.5, 14] },
  in: { words: 'in the basket', box: [69, 44, 26, 49], toy: [81.7, 78, 15] },
  next: { words: 'next to the basket', box: [50, 55, 18, 39], toy: [60, 92.5, 13] }
};
localize(SPOTS, '*');
const basketFront = `<svg viewBox="0 0 600 320" class="place-front" aria-hidden="true"><path d="M420 214H560L546 296H434Z" fill="#d79a55" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M426 240H554M430 266H550M466 214L470 296M524 214L520 296" stroke="#b37a3e" stroke-width="3"/></svg>`;
const TOYS = ['ball', 'teddy-bear', 'toy-car', 'duck', 'doll', 'toy-train', 'toy-boat'];

export default {
  id: 'place',
  icon: ICONS.place,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed);
    const r = rng(seed + round * 31);
    let spots = targetsFor(goal, entry, state.child).filter(p => SPOTS[p]);
    if (spots.length < 2) spots = [...new Set([...spots, 'on', 'in'])].slice(0, 2);
    activity.toys ||= r.shuffle(TOYS);
    return { target, spots, toy: activity.toys[round % activity.toys.length], at: null };
  },
  say: t => tr`Put the ${label(t.toy)} ${SPOTS[t.target].words}.`,
  model: t => tr`${SPOTS[t.target].words}. Here.`,
  cue: t => `[data-act="spot"][data-arg="${t.target}"]`,
  view(t, st) {
    const toy = html`<span class="toy-pic">${picture(t.toy)}</span>`;
    return html`<div class="place">
      <div class="place-scene">
        ${raw(placeScene)}
        ${t.at
          ? html`<span
              class="placed"
              style="left:${SPOTS[t.at].toy[0] - SPOTS[t.at].toy[2] / 2}%;bottom:${100 -
              SPOTS[t.at].toy[1]}%;width:${SPOTS[t.at].toy[2]}%"
              >${toy}</span
            >`
          : ''}
        ${raw(basketFront)}
        ${t.spots.map(p => {
          const [x, y, w, h] = SPOTS[p].box;
          return html`<button
            class="spot spot-${p} ${st.wrongId === p ? 'nope' : ''}"
            style="left:${x}%;top:${y}%;width:${w}%;height:${h}%"
            data-act="spot"
            data-arg="${p}"
            data-drop="${p}"
            aria-label="${SPOTS[p].words}"
          ></button>`;
        })}
      </div>
      ${t.at
        ? ''
        : html`<div class="place-toy">
            <button
              class="thing big"
              data-drag="toy"
              data-act="hear"
              aria-label="${tr`${label(t.toy)}: tap where it goes`}"
            >
              ${toy}
            </button>
          </div>`}
    </div>`;
  },
  act: {
    spot(t, st, p) {
      if (t.at) return;
      if (p !== t.target) {
        st.wrongId = p;
        st.wrongSay = tr`That is ${SPOTS[p].words}. Put the ${label(t.toy)} ${SPOTS[t.target].words}.`;
        return 'wrong';
      }
      t.at = p;
      return 'right';
    },
    hear: () => 'say'
  },
  drop(t, st, drag, drop) {
    return this.act.spot(t, st, drop);
  },
  praise: t => tr`Yes! The ${label(t.toy)} is ${SPOTS[t.target].words}.`
};
