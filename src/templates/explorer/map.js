// Treasure map (ages 5–8): an island map in squares, with a hut, a palm tree, a lake and two rocks. A
// clue says where the treasure is (“just to the left of the hut”, “between the two rocks”). The child
// sends the explorer to a square (tap the square, or drag the explorer there) and digs. Wrong squares
// leave a hole of sand; the right one shows the chest. Words for position and direction: left, right,
// above, below, between (receptive language, building on In, on, under).
import { tr, localize } from '../../core/i18n.js';
import { html, raw } from '../../core/html.js';
import { pickTarget } from '../../engine/session.js';
import { rng } from '../../core/util.js';

const O = '#2b2118';
const COLS = 5,
  ROWS = 4;
export const CLUES = {
  between: 'between the two rocks',
  left: 'just to the left of the hut',
  right: 'just to the right of the palm tree',
  above: 'just above the lake',
  below: 'just below the hut'
};
localize(CLUES, '*');

export const icon = `<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M6 10L22 4L42 10L58 4V54L42 60L22 54L6 60Z" fill="#f3dfae" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><path d="M22 4V54M42 10V60" stroke="#c9a96a" stroke-width="2"/><path d="M14 44Q24 30 34 36T48 22" fill="none" stroke="#e2675b" stroke-width="3" stroke-dasharray="4 4"/><path d="M44 18L52 26M52 18L44 26" stroke="#e2675b" stroke-width="4" stroke-linecap="round"/></svg>`;

const ART = {
  hut: `<path d="M14 58V34H50V58Z" fill="#e6b877" stroke="${O}" stroke-width="3"/><path d="M8 36L32 14L56 36Z" fill="#c9733e" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><rect x="26" y="42" width="12" height="16" fill="#8a5a2b" stroke="${O}" stroke-width="2.5"/>`,
  palm: `<path d="M30 58Q28 40 34 22" fill="none" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/><path d="M34 22Q20 12 8 20Q20 18 34 24Q46 10 58 16Q46 18 34 24Q38 8 30 4Q30 14 34 22Q48 26 54 36Q42 28 34 24Q22 26 14 36Q22 26 34 22" fill="#4f9d4a" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/>`,
  lake: `<ellipse cx="32" cy="40" rx="26" ry="16" fill="#5aa9d6" stroke="${O}" stroke-width="3"/><path d="M18 38Q24 34 30 38M34 44Q40 40 46 44" fill="none" stroke="#e6f5ff" stroke-width="2.5"/>`,
  rock: `<path d="M10 58Q8 42 20 36Q28 24 42 30Q56 34 54 58Z" fill="#a39886" stroke="${O}" stroke-width="3"/><path d="M24 44Q30 40 36 44" fill="none" stroke="#7d7363" stroke-width="2.5"/>`
};
const NAMES = { hut: 'the hut', palm: 'the palm tree', lake: 'the lake', rock: 'a rock' };
localize(NAMES, '*');
const hole = `<ellipse cx="32" cy="48" rx="18" ry="8" fill="#b8925a" stroke="${O}" stroke-width="2.5"/><ellipse cx="32" cy="48" rx="11" ry="4.5" fill="#7a5c33"/>`;
const chest = `<ellipse cx="32" cy="56" rx="22" ry="5" fill="#b8925a"/><rect x="12" y="34" width="40" height="22" rx="3" fill="#a8652d" stroke="${O}" stroke-width="3"/><path d="M12 34Q12 20 32 20Q52 20 52 34Z" fill="#c47a3a" stroke="${O}" stroke-width="3"/><rect x="28" y="32" width="8" height="10" fill="#f4c430" stroke="${O}" stroke-width="2"/><path d="M18 18L20 12M32 14V8M46 18L44 12" stroke="#f4c430" stroke-width="3" stroke-linecap="round"/>`;
// The explorer stands with both feet on the bottom of the square.
export const explorer = `<svg viewBox="0 0 64 64" aria-hidden="true" class="map-explorer-art"><path d="M26 44V60M38 44V60" stroke="#5a4632" stroke-width="6" stroke-linecap="round"/><path d="M22 30Q32 24 42 30L40 46H24Z" fill="#6aa86a" stroke="${O}" stroke-width="2.5"/><path d="M23 32L16 42M41 32L48 42" stroke="#f1c6a6" stroke-width="5" stroke-linecap="round"/><circle cx="32" cy="20" r="9" fill="#f1c6a6" stroke="${O}" stroke-width="2.5"/><path d="M18 15H46L40 12Q32 4 24 12Z" fill="#d8b46a" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="29" cy="21" r="1.5" fill="${O}"/><circle cx="35" cy="21" r="1.5" fill="${O}"/></svg>`;

/** A fresh island where the clue points to exactly one square. */
export function island(clue, r) {
  for (let tries = 0; tries < 200; tries++) {
    const c = r.int(COLS),
      row = r.int(ROWS);
    const place = {};
    const put = (name, x, y) => {
      if (x < 0 || y < 0 || x >= COLS || y >= ROWS) return false;
      const k = x + ',' + y;
      if (place[k] || k === c + ',' + row) return false;
      place[k] = name;
      return true;
    };
    let ok = true;
    if (clue === 'between') ok = put('rock', c - 1, row) && put('rock', c + 1, row);
    if (clue === 'left') ok = put('hut', c + 1, row);
    if (clue === 'right') ok = put('palm', c - 1, row);
    if (clue === 'above') ok = put('lake', c, row + 1);
    if (clue === 'below') ok = put('hut', c, row - 1);
    if (!ok) continue;
    const want = ['hut', 'palm', 'lake', 'rock', 'rock'];
    for (const v of Object.values(place)) want.splice(want.indexOf(v), 1);
    let guard = 0;
    while (want.length && guard++ < 200) if (put(want[0], r.int(COLS), r.int(ROWS))) want.shift();
    if (want.length) continue;
    // Keep the start square (top-left or bottom-left) free.
    const start =
      !place['0,0'] && '0,0' !== c + ',' + row ? 0 : !place['0,3'] && '0,3' !== c + ',' + row ? 3 : -1;
    if (start < 0) continue;
    return { place, treasure: c + ',' + row, me: '0,' + start };
  }
  return {
    place: { '0,1': 'rock', '2,1': 'rock', '3,0': 'hut', '4,3': 'palm', '2,3': 'lake' },
    treasure: '1,1',
    me: '0,0',
    clue: 'between'
  };
}

export default {
  id: 'map',
  icon,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const r = rng(seed + round * 53);
    const isl = island(CLUES[target] ? target : 'between', r);
    return { target: isl.clue || target, ...isl, dug: [] };
  },
  say: t => tr`The treasure is ${CLUES[t.target]}. Send the explorer there to dig.`,
  model: t => tr`Look: the treasure is ${CLUES[t.target]}. Dig on the glowing square.`,
  cue: t => `[data-act="dig"][data-arg="${t.treasure}"]`,
  view(t, st) {
    const cells = [];
    for (let y = 0; y < ROWS; y++)
      for (let x = 0; x < COLS; x++) {
        const k = x + ',' + y,
          thing = t.place[k],
          dug = t.dug.includes(k),
          found = st.done && k === t.treasure;
        const art = thing ? ART[thing] : found ? chest : dug ? hole : '';
        const name = thing
          ? NAMES[thing]
          : found
            ? tr('the treasure')
            : dug
              ? tr('a hole, just sand')
              : tr('sand');
        cells.push(
          thing
            ? html`<span class="map-cell land" role="img" aria-label="${name}"
                >${raw(`<svg viewBox="0 0 64 64" aria-hidden="true">${art}</svg>`)}</span
              >`
            : html`<button
                class="map-cell ${dug ? 'dug' : ''} ${found ? 'found' : ''} ${st.wrongId === k ? 'nope' : ''}"
                data-act="dig"
                data-arg="${k}"
                data-drop="${k}"
                aria-label="${tr`Row ${y + 1}, square ${x + 1}: ${name}`}"
              >
                ${art ? raw(`<svg viewBox="0 0 64 64" aria-hidden="true">${art}</svg>`) : ''}
                ${t.me === k ? html`<span class="map-me" data-drag="me">${raw(explorer)}</span>` : ''}
              </button>`
        );
      }
    return html`<div class="map">
      <p class="map-clue"><b>${tr`Clue:`}</b> ${tr`The treasure is ${CLUES[t.target]}.`}</p>
      <div class="map-grid" role="group" aria-label="${tr`The island map`}">${cells}</div>
    </div>`;
  },
  act: {
    dig(t, st, k) {
      if (st.done || t.place[k] || t.dug.includes(k)) return;
      t.me = k;
      if (k !== t.treasure) {
        t.dug.push(k);
        st.wrongId = k;
        st.wrongSay = tr`Just sand! Remember: ${CLUES[t.target]}.`;
        return 'wrong';
      }
      st.sayNow = tr('Treasure!');
      return 'right';
    }
  },
  drop(t, st, drag, drop) {
    return drag === 'me' ? this.act.dig(t, st, drop) : undefined;
  },
  praise: t => tr`You found it, ${CLUES[t.target]}!`
};
