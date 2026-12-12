// Word Detective's finished scenes: Teddy using the thing the child gave him (wearing the hat, drinking
// from the cup, standing on the log over the stream, asleep in the bed…), so the end of a case shows
// what the word did. Every thing is the same drawing as on its choice card (library pictures, or the
// emoji for animals and things the library does not have).
// Placement uses each picture's drawn edges (BOX, measured from the library drawings as fractions of
// the picture), so things stand on the ground, rest on what holds them and sit in Teddy's paws.
// Scenes are 300 × 220 with the ground at y 206. Teddy is drawn at 0.9 of his 140 × 200 size; his paws
// and head are found with the actor's arm geometry, drawn here without animation so the still is exact.
import { pictureUrl } from '../data/vocab.js';
import { teddy, TEDDY_FUR } from './scenes.js';
import { OUT_LINE as OUT } from './actor.js';

const G = 206;
const K = 0.9;
/** Drawn edges [left, top, right, bottom] of each library picture, as fractions of its size. */
const BOX = {
  map: [0.08, 0.15, 0.92, 0.85],
  mat: [0.09, 0.28, 0.9, 0.76],
  hat: [0.08, 0.22, 0.92, 0.78],
  net: [0.14, 0.13, 0.86, 0.84],
  cap: [0.16, 0.15, 0.92, 0.71],
  cup: [0.09, 0.2, 0.93, 0.88],
  pen: [0.23, 0.1, 0.71, 0.76],
  pin: [0.15, 0.15, 0.84, 0.89],
  bin: [0.2, 0.12, 0.8, 0.89],
  fan: [0.18, 0.08, 0.81, 0.9],
  can: [0.26, 0.13, 0.73, 0.91],
  pan: [0.09, 0.3, 0.94, 0.81],
  log: [0.12, 0.18, 0.88, 0.82],
  rug: [0.07, 0.26, 0.9, 0.81],
  mug: [0.21, 0.22, 0.94, 0.84],
  box: [0.16, 0.15, 0.84, 0.8],
  bed: [0.09, 0.24, 0.9, 0.92],
  bus: [0.1, 0.28, 0.9, 0.84],
  tub: [0.1, 0.25, 0.9, 0.86],
  jam: [0.25, 0.18, 0.74, 0.84],
  lid: [0.08, 0.29, 0.91, 0.73],
  pot: [0.07, 0.19, 0.93, 0.83],
  lamp: [0.18, 0.22, 0.81, 0.92],
  tent: [0.08, 0.17, 0.95, 0.86],
  drum: [0.08, 0.2, 0.8, 0.86],
  flag: [0.2, 0.06, 0.87, 0.91],
  puppy: [0.21, 0.17, 0.85, 0.92],
  sailboat: [0.1, 0.12, 0.91, 0.81],
  signpost: [0.13, 0.14, 0.85, 0.9],
  key: [0.34, 0.14, 0.88, 0.72],
  stove: [0.08, 0.23, 0.89, 0.86],
  toast: [0.13, 0.14, 0.87, 0.78],
  cloud: [0.08, 0.17, 0.94, 0.76],
  sun: [0.06, 0.06, 0.93, 0.93],
  moon: [0.12, 0.1, 0.73, 0.88],
  spoon: [0.28, 0.07, 0.65, 0.91]
};

const img = (id, x, y, size, extra = '') =>
  `<image href="${pictureUrl(id)}" x="${+x.toFixed(1)}" y="${+y.toFixed(1)}" width="${size}" height="${size}"${extra}/>`;
/** A picture whose drawn bottom edge rests on y, centred on cx. */
const put = (id, cx, y, size, extra = '') => {
  const b = BOX[id];
  return img(id, cx - ((b[0] + b[2]) / 2) * size, y - b[3] * size, size, extra);
};
/** A picture centred (by its drawing) on cx, cy. */
const at = (id, cx, cy, size, extra = '') => {
  const b = BOX[id];
  return img(id, cx - ((b[0] + b[2]) / 2) * size, cy - ((b[1] + b[3]) / 2) * size, size, extra);
};
/** The same, flipped left to right (the pan's handle towards Teddy). */
const putFlipped = (id, cx, y, size) => {
  const b = BOX[id];
  const x = cx - (1 - (b[0] + b[2]) / 2) * size;
  return `<g transform="translate(${+(2 * x + size).toFixed(1)} 0) scale(-1 1)">${img(id, x, y - b[3] * size, size)}</g>`;
};
/** An emoji standing on y (its glyph's lower edge a little below the text baseline). */
const emoji = (e, cx, y, size, extra = '') =>
  `<text x="${cx}" y="${+(y - size * 0.1).toFixed(1)}" font-size="${size}" text-anchor="middle"${extra}>${e}</text>`;

/** One arm, turned `deg` (right-arm convention: positive swings the paw towards Teddy's middle),
 * holding `hold` (SVG drawn with the paw at 106/34, 138; the paw grips in front of it), without animation. */
export function armStill(side, deg, hold = '') {
  const [sx, cx, px] = side === 'r' ? [100, 116, 106] : [40, 24, 34];
  const turn = side === 'r' ? deg : -deg;
  return `<g transform="rotate(${turn} ${sx} 104)">${
    hold ? `<g transform="rotate(${-turn} ${px} 138)">${hold}</g>` : ''
  }<path d="M${sx} 104Q${cx} 122 ${px} 138" fill="none" stroke="${TEDDY_FUR}" stroke-width="13" stroke-linecap="round"/></g>`;
}
/** Where a paw is (Teddy's own coordinates) when its arm is turned `deg`. */
function pawAt(side, deg) {
  const [sx, rest] = side === 'r' ? [100, Math.atan2(34, 6)] : [40, Math.atan2(34, -6)];
  const a = rest + ((side === 'r' ? deg : -deg) * Math.PI) / 180;
  return [sx + 34.5 * Math.cos(a), 104 + 34.5 * Math.sin(a)];
}

/** Teddy (k times his own size) with his left edge at x and his feet `lift` above the ground. Returns the drawing and a
 * function that turns a point in Teddy's own drawing into a point in the scene. */
function bear(x, { lift = 0, arms, holding = '', wear = '', legs, mood = 'happy', k = K } = {}) {
  const top = G - lift - 190 * k;
  const svg = teddy({ mood, arms, holding, wear, legs }).replace(
    '<svg viewBox="0 0 140 200" class="teddy"',
    `<svg x="${+x.toFixed(1)}" y="${+top.toFixed(1)}" width="${+(140 * k).toFixed(1)}" height="${+(200 * k).toFixed(1)}" overflow="visible" viewBox="0 0 140 200" class="teddy"`
  );
  return { svg, p: (tx, ty) => [x + tx * k, top + ty * k] };
}

// ---------- small pieces of scenery ----------
const ground = (fill = '#e4efd9') =>
  `<rect x="0" y="${G}" width="300" height="${220 - G}" fill="${fill}"/><path d="M0 ${G}H300" stroke="#c6d9b6" stroke-width="2"/>`;
const paper = (x, y, w, h, rot = 0) =>
  `<g transform="rotate(${rot} ${x + w / 2} ${y + h / 2})"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="#fff" stroke="${OUT}" stroke-width="2"/><text x="${x + w / 2}" y="${y + h * 0.68}" font-size="${h * 0.55}" font-weight="900" text-anchor="middle" fill="#e2675b">?</text></g>`;
const lines = (pts, colour = '#8fb7d6') =>
  pts
    .map(d => `<path d="${d}" fill="none" stroke="${colour}" stroke-width="3" stroke-linecap="round"/>`)
    .join('');
const prints = (xs, y = G + 7) =>
  xs.map(x => `<ellipse cx="${x}" cy="${y}" rx="4" ry="2.4" fill="#8a6a4a" opacity=".55"/>`).join('');
const zzz = (x, y) =>
  `<g fill="#5b6f9a" font-weight="900"><text x="${x}" y="${y}" font-size="16">z</text><text x="${x + 12}" y="${y - 14}" font-size="20">z</text><text x="${x + 26}" y="${y - 32}" font-size="24">Z</text></g>`;
const steam = (cx, y) =>
  lines([`M${cx - 8} ${y}q-5 -8 0 -16t0 -16`, `M${cx + 4} ${y - 2}q-5 -8 0 -16t0 -16`], '#b9c3c9');
/** A clean pot (its own lid left off): the picture cut just below the lid. */
const potBody = (cx, y, size, id) => {
  const b = BOX.pot,
    x = cx - ((b[0] + b[2]) / 2) * size,
    top = y - b[3] * size,
    cut = top + 0.36 * size;
  return `<clipPath id="${id}"><rect x="${x}" y="${cut}" width="${size}" height="${size}"/></clipPath>${img('pot', x, top, size, ` clip-path="url(#${id})"`)}`;
};
const stoveAt = (cx, size) => put('stove', cx, G, size);
/** The stove's top surface (where a pan or pot stands), for a stove put at size. */
const stoveTop = size => G - (BOX.stove[3] - BOX.stove[1]) * size + 3;
const boots = `<rect x="45" y="170" width="24" height="22" rx="7" fill="#6b4a2f" stroke="${OUT}" stroke-width="2.5"/><rect x="71" y="170" width="24" height="22" rx="7" fill="#6b4a2f" stroke="${OUT}" stroke-width="2.5"/>`;
const sittingLegs = `<ellipse cx="54" cy="164" rx="14" ry="11" fill="${TEDDY_FUR}" stroke="${OUT}" stroke-width="2.5"/><ellipse cx="86" cy="164" rx="14" ry="11" fill="${TEDDY_FUR}" stroke="${OUT}" stroke-width="2.5"/><ellipse cx="54" cy="166" rx="7" ry="5" fill="#efd2b0"/><ellipse cx="86" cy="166" rx="7" ry="5" fill="#efd2b0"/>`;
const sun = at('sun', 38, 36, 52);
/** Teddy's head asleep (eyes shut), r its radius. */
const sleepyHead = (cx, cy, r = 22) => {
  const e = r * 0.9,
    k = r / 22;
  return `<circle cx="${cx - e}" cy="${cy - e}" r="${9 * k}" fill="${TEDDY_FUR}" stroke="${OUT}" stroke-width="2"/><circle cx="${cx + e}" cy="${cy - e}" r="${9 * k}" fill="${TEDDY_FUR}" stroke="${OUT}" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="${TEDDY_FUR}" stroke="${OUT}" stroke-width="2"/><ellipse cx="${cx}" cy="${cy + 8 * k}" rx="${11 * k}" ry="${8 * k}" fill="#efd2b0"/><path d="M${cx - 12 * k} ${cy - 4 * k}q${4 * k} ${4 * k} ${8 * k} 0M${cx + 4 * k} ${cy - 4 * k}q${4 * k} ${4 * k} ${8 * k} 0" fill="none" stroke="${OUT}" stroke-width="2" stroke-linecap="round"/><path d="M${cx - 3 * k} ${cy + 4 * k}h${6 * k}l${-3 * k} ${3 * k}z" fill="${OUT}"/>`;
};

// ---------- one scene for each word ----------
const SCENES = {
  map() {
    const b = bear(150, { arms: armStill('l', 59) + armStill('r', 59), holding: at('map', 70, 122, 56) });
    return `${ground()}<path d="M40 ${G + 8}H140" stroke="#c9a46a" stroke-width="4" stroke-dasharray="8 7" stroke-linecap="round"/><path d="M48 ${G + 2}l-12 6l12 6" fill="none" stroke="#c9a46a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>${put('signpost', 70, G, 92)}${b.svg}`;
  },
  mat() {
    // Mud on the floor up to the mat; Teddy stands on the mat, his boots clean.
    const b = bear(88, { lift: 12, wear: boots });
    return `${ground('#efe6d6')}${prints([24, 44, 64, 84], G + 6).replace(/#8a6a4a/g, '#6b4a2f')}${put('mat', 151, G + 6, 124)}${b.svg}`;
  },
  hat() {
    const b = bear(110, { wear: img('hat', 24, -34, 92) });
    return `${ground()}${sun}${b.svg}`;
  },
  hut() {
    // The rain has stopped: the cloud moves off, the sun comes out, puddles on the ground.
    const b = bear(160);
    return `${ground()}${at('cloud', 238, 34, 70)}${at('sun', 210, 46, 40)}<ellipse cx="40" cy="${G + 8}" rx="22" ry="4" fill="#9cc7e6"/><ellipse cx="270" cy="${G + 9}" rx="18" ry="3.5" fill="#9cc7e6"/>${emoji('🛖', 82, G, 118)}${b.svg}`;
  },
  net() {
    // The clue blew away; Teddy has caught it in the net, held up high.
    const [px, py] = [106, 138];
    const net = `${at('net', px, py - 18, 66)}${paper(px - 10, py - 34, 22, 28, 12)}`;
    const b = bear(70, { arms: armStill('l', 0) + armStill('r', -150, net) });
    return `${ground()}${lines(['M262 70q-14 -4 -28 0', 'M268 92q-14 -4 -28 0'], '#b9c3c9')}${b.svg}`;
  },
  nut() {
    // The squirrel has its nut and shows the way.
    const b = bear(20);
    return `${ground()}<path d="M232 ${G + 8}H292" stroke="#c9a46a" stroke-width="4" stroke-dasharray="8 7" stroke-linecap="round"/><path d="M284 ${G + 2}l12 6l-12 6" fill="none" stroke="#c9a46a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>${emoji('🐿️', 196, G, 66)}${emoji('🥜', 150, G, 20)}${b.svg}`;
  },
  cap() {
    const b = bear(96, { wear: img('cap', 35, -20, 84) });
    return `${ground()}${sun}${put('signpost', 252, G, 86)}${b.svg}`;
  },
  cup() {
    // He lifts the cup to his mouth and drinks.
    const b = bear(110, {
      arms: armStill('l', 0) + armStill('r', 140, at('cup', 98, 134, 44, ' transform="rotate(-16 98 134)"'))
    });
    return `${ground()}${b.svg}`;
  },
  pup() {
    // Teddy follows the trail the puppy sniffed out.
    const b = bear(20);
    return `${ground()}${prints([150, 166, 182, 198, 214])}${put('puppy', 248, G, 76)}${lines(['M214 150q-6 -3 -12 0', 'M216 160q-6 -3 -12 0'], '#9aa5ab')}${b.svg}`;
  },
  pen() {
    // The clue written down: a note in one paw, the pen's tip on it in the other.
    const note = `<rect x="44" y="102" width="34" height="42" rx="3" fill="#fff" stroke="${OUT}" stroke-width="2"/><path d="M50 114H72M50 122H70M50 130H64" stroke="#5b6f9a" stroke-width="2.5" stroke-linecap="round"/>`;
    const b = bear(110, {
      arms: armStill('l', 59) + armStill('r', 59),
      holding: note + img('pen', 64, 106, 30, ' transform="rotate(10 79 121)"')
    });
    return `${ground()}${b.svg}`;
  },
  pin() {
    // The clue pinned to the board; Teddy's paw is on the board beside it.
    const b = bear(62, { arms: armStill('l', 0) + armStill('r', -95) });
    return `${ground()}<path d="M196 160V${G}M256 160V${G}" stroke="#8f6a43" stroke-width="7" stroke-linecap="round"/><rect x="180" y="86" width="92" height="76" rx="6" fill="#d9a86c" stroke="${OUT}" stroke-width="2.5"/>${paper(204, 102, 40, 50, -4)}${at('pin', 226, 104, 30, ' transform="rotate(-30 226 104)"')}${b.svg}`;
  },
  bin() {
    // Teddy's paw drops the last bit of rubbish into the bin; the path is clean.
    const b = bear(94, { arms: armStill('l', 0) + armStill('r', -62) });
    const [px, py] = b.p(...pawAt('r', -62));
    return `${ground()}${put('bin', 236, G, 84)}<circle cx="${px + 14}" cy="${py + 6}" r="7" fill="#f4f1ea" stroke="${OUT}" stroke-width="2"/><path d="M${px + 9} ${py + 3}l6 3M${px + 12} ${py + 9}l5 -4" stroke="#9aa5ab" stroke-width="1.5"/>${lines([`M${px + 14} ${py + 16}v8`, `M${px + 20} ${py + 14}v6`], '#9aa5ab')}${b.svg}`;
  },
  fan() {
    // Cool air from the fan blows on Teddy.
    const b = bear(48);
    return `${ground()}${put('fan', 240, G, 96)}${lines(['M206 112q-16 -8 -32 0t-32 0', 'M206 132q-16 -8 -32 0t-32 0', 'M206 152q-16 -8 -32 0'])}${b.svg}`;
  },
  can() {
    // The can is open: the lid bent back, beans inside.
    const open = `<ellipse cx="70" cy="107" rx="9" ry="3" fill="#e07a3a" stroke="${OUT}" stroke-width="1.5"/><circle cx="66" cy="106" r="1.6" fill="#b85a26"/><circle cx="73" cy="107" r="1.6" fill="#b85a26"/><ellipse cx="81" cy="98" rx="9" ry="3" fill="#cfd6da" stroke="${OUT}" stroke-width="1.5" transform="rotate(-50 81 98)"/>`;
    const b = bear(110, {
      arms: armStill('l', 59) + armStill('r', 59),
      holding: img('can', 50, 100, 40) + open
    });
    return `${ground()}${b.svg}`;
  },
  pan() {
    // Eggs cooking in the pan on the stove; Teddy holds the pan's handle.
    const size = 92,
      top = stoveTop(size);
    const b = bear(46, { arms: armStill('l', 0) + armStill('r', -92) });
    const [hx, hy] = b.p(...pawAt('r', -92));
    const pan = putFlipped('pan', 206, top, 80);
    const egg = x =>
      `<ellipse cx="${x}" cy="${top - 14}" rx="11" ry="5" fill="#fff" stroke="#e6dccb" stroke-width="1.5"/><circle cx="${x}" cy="${top - 15}" r="4" fill="#f2b632"/>`;
    return `${ground()}${stoveAt(206, size)}${pan}${egg(204)}${egg(226)}${b.svg}<circle cx="${hx}" cy="${hy}" r="1" fill="none"/>`;
  },
  van() {
    // The van has arrived at the next clue.
    const b = bear(4);
    return `${ground('#e3e3de')}<path d="M262 120V${G}" stroke="#8f6a43" stroke-width="6" stroke-linecap="round"/>${paper(244, 96, 36, 44, 4)}${emoji('🚐', 176, G, 110)}${b.svg}`;
  },
  log() {
    // The log, long enough to bridge the stream, rests with an end on each raised bank, open water
    // under it. The library log is drawn short and end-on, so it is stretched along its length and
    // turned until both of its lower ends rest on the banks; Teddy's feet go on its top at the middle.
    const size = 74,
      sx = 2.6,
      cx = 150,
      y = G - 12,
      left = [cx + (0.31 - 0.5) * size * sx, y],
      right = [cx + (0.8 - 0.5) * size * sx, y - (0.82 - 0.68) * size],
      turn = Math.atan2(y - right[1], right[0] - left[0]),
      [dx, dy] = [cx - left[0], -(0.82 - 0.24) * size],
      top = [
        left[0] + dx * Math.cos(turn) - dy * Math.sin(turn),
        y + dx * Math.sin(turn) + dy * Math.cos(turn)
      ];
    const b = bear(top[0] - 70 * 0.75, { lift: G - top[1], k: 0.75 });
    const deg = +((turn * 180) / Math.PI).toFixed(2);
    const [l, r] = [left[0] + 10, right[0] - 10].map(v => +v.toFixed(1));
    const bank = `<path d="M0 ${y}H${l}L${l + 5} 220H0Z" fill="#e4efd9"/><path d="M300 ${y}H${r}L${r - 5} 220H300Z" fill="#e4efd9"/><path d="M0 ${y}H${l}M300 ${y}H${r}" stroke="#c6d9b6" stroke-width="2"/><path d="M${l} ${y}L${l + 5} 220M${r} ${y}L${r - 5} 220" stroke="#b9a27a" stroke-width="3"/>`;
    return `<rect x="0" y="${G - 2}" width="300" height="${222 - G}" fill="#8fc3e6"/><path d="M${l + 18} ${G + 6}q7 -4 14 0t14 0t14 0" fill="none" stroke="#fff" stroke-width="2"/>${bank}<g transform="rotate(${deg} ${left[0].toFixed(1)} ${y}) translate(${cx} 0) scale(${sx} 1) translate(${-cx} 0)">${put('log', cx, y, size)}</g>${b.svg}`;
  },
  dog() {
    // Teddy follows the dog, who sniffs out the way.
    const b = bear(16);
    return `${ground()}${prints([150, 168, 186])}${emoji('🐕', 236, G, 84)}${lines(['M196 168q-6 -3 -12 0', 'M198 178q-6 -3 -12 0'], '#9aa5ab')}${b.svg}`;
  },
  rug() {
    // Teddy sits on the warm rug (his seat on the rug's top).
    const b = bear(88, { legs: sittingLegs, lift: -6 - 15 * K });
    return `${ground('#efe6d6')}${put('rug', 151, G + 8, 150)}${b.svg}`;
  },
  mug() {
    // A hot drink: he lifts the steaming mug to his mouth.
    const b = bear(110, {
      arms: armStill('l', 0) + armStill('r', 140, at('mug', 100, 134, 44, ' transform="rotate(-12 100 134)"'))
    });
    const [x, y] = b.p(92, 62);
    return `${ground()}${b.svg}${steam(x, y)}`;
  },
  box() {
    // The clues are locked in the box: a padlock on its front, the key in Teddy's paw.
    const size = 84,
      b0 = BOX.box,
      boxTop = G - (b0[3] - b0[1]) * size;
    const lockY = boxTop + 0.45 * (G - boxTop);
    const b = bear(70, { arms: armStill('l', 0) + armStill('r', -28, at('key', 106, 138, 26)) });
    return `${ground()}${put('box', 232, G, size)}<path d="M224 ${lockY - 4}v-6a8 8 0 0 1 16 0v6" fill="none" stroke="${OUT}" stroke-width="3"/><rect x="220" y="${lockY - 4}" width="24" height="18" rx="3" fill="#f2c53d" stroke="${OUT}" stroke-width="2.5"/>${b.svg}`;
  },
  fox() {
    // In the dark wood, the fox peeks out from behind a tree and leads the way.
    const tree = (x, s) =>
      `<path d="M${x} ${G}V${G - 70 * s}" stroke="#7a5a3a" stroke-width="${12 * s}"/><circle cx="${x}" cy="${G - 92 * s}" r="${34 * s}" fill="#4f7d52"/>`;
    const b = bear(24);
    return `<rect width="300" height="220" fill="#dfe8df"/>${ground('#cfdcc8')}${tree(180, 1)}${tree(276, 1.2)}${emoji('🦊', 206, G - 4, 48)}${prints([160, 176, 192])}${b.svg}`;
  },
  bed() {
    // Asleep in bed: Teddy's head on the pillows, the sheet turned down over him.
    const size = 168,
      x = 150 - ((BOX.bed[0] + BOX.bed[2]) / 2) * size,
      y = G + 4 - BOX.bed[3] * size;
    const hy = y + 0.36 * size,
      cx = 150;
    const head = sleepyHead(cx, hy);
    const sheet = `<path d="M${x + 0.12 * size} ${hy + 14}H${x + 0.87 * size}V${hy + 26}H${x + 0.12 * size}Z" fill="#d7ecf8" stroke="${OUT}" stroke-width="2"/>`;
    return `<rect width="300" height="220" fill="#e6e8f3"/>${ground('#d9d3e6')}${at('moon', 36, 34, 40)}${img('bed', x, y, size)}${head}${sheet}${zzz(cx + 30, hy - 20)}`;
  },
  bus() {
    // Teddy rides the bus to town: his face in a window.
    const size = 170,
      x = 130 - ((BOX.bus[0] + BOX.bus[2]) / 2) * size,
      y = G + 4 - BOX.bus[3] * size;
    const wx = x + 0.18 * size,
      wy = y + 0.33 * size,
      ww = 0.11 * size,
      wh = 0.12 * size;
    const face = `<clipPath id="wd-bus-win"><rect x="${wx}" y="${wy}" width="${ww}" height="${wh}"/></clipPath><g clip-path="url(#wd-bus-win)"><circle cx="${wx + ww / 2}" cy="${wy + wh * 0.7}" r="${ww * 0.42}" fill="${TEDDY_FUR}" stroke="${OUT}" stroke-width="1.5"/><circle cx="${wx + ww / 2 - 3}" cy="${wy + wh * 0.6}" r="1.4" fill="${OUT}"/><circle cx="${wx + ww / 2 + 3}" cy="${wy + wh * 0.6}" r="1.4" fill="${OUT}"/></g>`;
    return `${ground('#e3e3de')}${lines(['M20 140h30', 'M10 160h36', 'M24 180h26'], '#c3c9cc')}${img('bus', x, y, size)}${face}`;
  },
  tub() {
    // The dog stands in the tub, the tub's side hiding its legs; Teddy scrubs it with a sponge.
    const size = 116;
    const sponge = `<rect x="96" y="128" width="22" height="15" rx="4" fill="#f6d55c" stroke="${OUT}" stroke-width="2"/>`;
    const b = bear(44, { arms: armStill('l', 0) + armStill('r', -45, sponge) });
    const bubbles = [
      [150, 134],
      [160, 126],
      [214, 128],
      [226, 136],
      [206, 120]
    ]
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#fff" stroke="#9cc7e6" stroke-width="2"/>`)
      .join('');
    return `${ground()}${emoji('🐕', 190, G - 36, 74)}${put('tub', 190, G, size)}${bubbles}${b.svg}`;
  },
  jam() {
    // Toast with jam spread on it, the jar beside him.
    const toast = `${img('toast', 48, 100, 44)}<rect x="60" y="110" width="20" height="16" rx="4" fill="#c8384a" opacity=".9"/>`;
    const b = bear(104, { arms: armStill('l', 59) + armStill('r', 59), holding: toast });
    return `${ground()}${put('jam', 252, G, 56)}${b.svg}`;
  },
  lid() {
    // The lid is on the pot (resting on its rim): no more bubbling over.
    const size = 92,
      top = stoveTop(size),
      potSize = 78,
      rim = top - (BOX.pot[3] - 0.36) * potSize;
    const b = bear(30);
    return `${ground()}${stoveAt(206, size)}${potBody(206, top, potSize, 'wd-pot-lid')}${put('lid', 206, rim + 3, 66)}${b.svg}`;
  },
  pot() {
    // Soup in the pot on the stove, steaming; Teddy stirs it with a spoon.
    const size = 92,
      top = stoveTop(size),
      potSize = 78,
      rim = top - (BOX.pot[3] - 0.36) * potSize;
    const b = bear(40, { arms: armStill('l', 0) + armStill('r', -80) });
    const [px, py] = b.p(...pawAt('r', -80));
    return `${ground()}${stoveAt(206, size)}${potBody(206, top, potSize, 'wd-pot')}<ellipse cx="206" cy="${rim + 2}" rx="${0.36 * potSize}" ry="5" fill="#e88c3a" stroke="${OUT}" stroke-width="1.5"/>${img('spoon', px - 8, py - 6, 44, ` transform="rotate(-60 ${px} ${py})"`)}${steam(206, rim - 6)}${b.svg}`;
  },
  lamp() {
    // The dark cave lit up: the lamp stands on a rock, its glow round Teddy.
    const b = bear(60);
    return `<rect width="300" height="220" fill="#4a4540"/><defs><radialGradient id="wd-glow"><stop offset="0" stop-color="#ffe9a8"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient></defs><circle cx="200" cy="130" r="130" fill="url(#wd-glow)"/>${ground('#6d655b')}<ellipse cx="214" cy="${G - 8}" rx="34" ry="16" fill="#8e8a84" stroke="${OUT}" stroke-width="2"/>${put('lamp', 214, G - 22, 70)}${b.svg}`;
  },
  tent() {
    // Night: Teddy is asleep inside the tent, his head on a pillow in the doorway, under a blanket.
    // The doorway is the tent picture's dark triangle (apex 141,137; floor 115–171 at y 202).
    const door = 'M141 138L115 202H171Z';
    const inside = `<clipPath id="wd-tent-door"><path d="${door}"/></clipPath><g clip-path="url(#wd-tent-door)"><ellipse cx="142" cy="196" rx="20" ry="6" fill="#fff4d8"/>${sleepyHead(141, 182, 13)}<path d="M112 202Q141 190 172 202Z" fill="#e2675b" stroke="${OUT}" stroke-width="1.5"/></g>`;
    return `<rect width="300" height="220" fill="#2f3b63"/>${ground('#3e5b45')}${at('moon', 46, 40, 46)}<g fill="#fff"><circle cx="110" cy="30" r="2"/><circle cx="190" cy="22" r="2"/><circle cx="250" cy="48" r="2"/><circle cx="150" cy="56" r="1.6"/></g>${put('tent', 150, G + 2, 160)}${inside}${zzz(196, 112).replace('#5b6f9a', '#fff')}`;
  },
  drum() {
    // Boom! Teddy bangs the drum and his friends come running.
    const b = bear(40, { arms: armStill('l', 59) + armStill('r', 59), holding: at('drum', 70, 124, 52) });
    return `${ground()}<text x="180" y="96" font-size="26" font-weight="900" fill="#e2675b">BOOM!</text>${emoji('🐰', 230, G, 46)}${emoji('🐥', 272, G, 34)}${lines(['M206 150h-14', 'M210 170h-16', 'M258 180h-10'], '#9aa5ab')}${b.svg}`;
  },
  flag() {
    // Teddy waves the flag from the shore; the boat has stopped for him.
    const flag = img('flag', 106 - 0.25 * 64, 138 - 0.82 * 64, 64);
    const b = bear(20, { arms: armStill('l', 0) + armStill('r', -150, flag) });
    return `${ground()}<rect x="170" y="${G - 2}" width="130" height="${222 - G}" fill="#8fc3e6"/>${put('sailboat', 244, G + 8, 90)}${b.svg}`;
  },
  nest() {
    // The egg is back in the nest, on the branch.
    const b = bear(40, { arms: armStill('l', -150) + armStill('r', -150) });
    return `${ground()}<path d="M250 ${G}V40" stroke="#7a5a3a" stroke-width="16"/><path d="M250 110L176 104" stroke="#7a5a3a" stroke-width="8" stroke-linecap="round"/><circle cx="250" cy="44" r="40" fill="#7fb36a"/>${emoji('🪺', 196, 106, 44)}${b.svg}`;
  },
  frog() {
    // Stepping stones across the pond: the frog on the far one, Teddy on the first.
    const stone = (x, w = 26) =>
      `<ellipse cx="${x}" cy="${G - 2}" rx="${w}" ry="8" fill="#a3a7a8" stroke="${OUT}" stroke-width="2"/>`;
    const b = bear(-4, { lift: 6 });
    return `${ground()}<rect x="40" y="${G - 8}" width="260" height="${228 - G}" fill="#8fc3e6"/>${stone(60, 36)}${stone(150)}${stone(212)}${stone(268)}${emoji('🐸', 268, G - 6, 40)}${b.svg}`;
  },
  crab() {
    // The tight knot is cut: the rope lies in two pieces, the crab beside it.
    const b = bear(10);
    return `${ground()}<path d="M150 ${G - 30}Q170 ${G - 20} 196 ${G - 22}" fill="none" stroke="#c9a46a" stroke-width="6" stroke-linecap="round"/><path d="M216 ${G - 24}Q244 ${G - 26} 268 ${G - 40}" fill="none" stroke="#c9a46a" stroke-width="6" stroke-linecap="round"/><path d="M268 ${G - 40}V${G}M150 ${G - 30}V${G}" stroke="#8f6a43" stroke-width="7"/>${emoji('🦀', 206, G, 40)}${lines(['M196 140l8 8', 'M216 140l-8 8'], '#e2675b')}${b.svg}`;
  }
};

/** The finished scene for a word: Teddy using the thing. Null when there is no scene for it. */
export function useScene(word, label = '') {
  const s = SCENES[word];
  if (!s) return null;
  return `<svg class="actor wd-scene" viewBox="0 0 300 220" role="img" aria-label="${label}"><rect width="300" height="220" fill="#f3f7ee"/>${s()}</svg>`;
}
export const SCENE_WORDS = Object.keys(SCENES);
