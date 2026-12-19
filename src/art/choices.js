// Small comic pictures for the choices in What could I say?: under each choice the child sees what
// that choice looks like, with the two friends from the story. They are a bit silly on purpose (a
// crash, a halo, a dust cloud), but each one shows the action and how the friend feels.
// One SVG per picture (160 × 100): the ground is at y 96, so feet, puddles and fallen things touch it.
import { tr } from '../core/i18n.js';
import { esc } from '../core/html.js';
import { kidSvg, kidOnSwing, KIDS } from './children.js';
import { teddy } from './scenes.js';
import { pictureUrl } from '../data/vocab.js';

const GY = 96;
const OUT = '#2e3a3f';
const A = 34,
  B = 126,
  S = 0.36;

// A child, scaled, with feet on the ground at x (the shadow is dropped: the ground strip is enough).
const inner = svg =>
  svg
    .replace(/^<svg[^>]*>/, '')
    .replace(/<\/svg>$/, '')
    .replace(/<ellipse cx="70" cy="194"[^>]*\/>/, '');
const kid = (k, mood, x, pose = '', s = S) =>
  `<g transform="translate(${x - 70 * s} ${GY - 194 * s}) scale(${s})">${inner(kidSvg(k, mood, pose))}</g>`;
// Where the hands of a 'hold' child meet: a held thing is centred there, a little narrower than the
// gap, so both hands touch its sides.
const held = (id, x, s = S, size = 17) => img(id, x, GY - 62 * s - 1, size);
// The top of a child's head (for bubbles and halos).
const top = (s = S) => GY - 172 * s;

const img = (id, x, y, size, rot = 0) =>
  `<image href="${pictureUrl(id)}" x="${x - size / 2}" y="${y - size / 2}" width="${size}" height="${size}"${
    rot ? ` transform="rotate(${rot} ${x} ${y})"` : ''
  }/>`;

function bubble(x, y, text, { to = [x, y + 16], w = text.length * 6.4 + 12, shout = false } = {}) {
  // Kept inside the picture; the tail still points at the speaker.
  x = Math.min(160 - w / 2 - 2, Math.max(w / 2 + 2, x));
  const h = 17,
    l = x - w / 2,
    t = y - h / 2;
  const tail = `<path d="M${x - 4} ${y + h / 2 - 1}L${to[0]} ${to[1]}L${x + 5} ${y + h / 2 - 1}Z" fill="#fff" stroke="${OUT}" stroke-width="1.6" stroke-linejoin="round"/>`;
  const box = shout
    ? `<path d="${jag(l, t, w, h)}" fill="#fff4c2" stroke="#d64545" stroke-width="1.8" stroke-linejoin="round"/>`
    : `<rect x="${l}" y="${t}" width="${w}" height="${h}" rx="8" fill="#fff" stroke="${OUT}" stroke-width="1.6"/>`;
  // The tail is drawn first, the box over its top edge, so the join is clean.
  return `${tail}${box}<text x="${x}" y="${y + 4}" text-anchor="middle" font-size="11" font-weight="800" fill="${shout ? '#c03a3a' : OUT}">${esc(text)}</text>`;
}
// A spiky shout bubble around a box.
function jag(l, t, w, h) {
  const pts = [];
  const n = Math.max(4, Math.round(w / 9));
  for (let i = 0; i <= n; i++) pts.push([l + (w * i) / n, i % 2 ? t - 4 : t]);
  pts.push([l + w + 4, t + h / 2]);
  for (let i = n; i >= 0; i--) pts.push([l + (w * i) / n, i % 2 ? t + h + 4 : t + h]);
  pts.push([l - 4, t + h / 2]);
  return 'M' + pts.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L') + 'Z';
}
const heart = (x, y, s = 1, c = '#ef6f8f') =>
  `<path transform="translate(${x} ${y}) scale(${s})" d="M0 4C-6 -2 -10 2 -6 6L0 11L6 6C10 2 6 -2 0 4Z" fill="${c}" stroke="${OUT}" stroke-width="1"/>`;
const star = (x, y, r = 4, c = '#ffd34d') =>
  `<path d="M${x} ${y - r}L${x + r * 0.3} ${y - r * 0.3}L${x + r} ${y}L${x + r * 0.3} ${y + r * 0.3}L${x} ${y + r}L${x - r * 0.3} ${y + r * 0.3}L${x - r} ${y}L${x - r * 0.3} ${y - r * 0.3}Z" fill="${c}" stroke="${OUT}" stroke-width=".8"/>`;
// Speed lines trailing behind something that moves (dir -1: it moves left, lines on its right).
const lines = (x, y, dir = 1, len = 10) =>
  [-5, 0, 5]
    .map(
      (d, i) =>
        `<path d="M${x - dir * (3 + i * 2)} ${y + d}H${x - dir * (3 + i * 2 + len)}" stroke="${OUT}" stroke-width="1.6" stroke-linecap="round" opacity=".55"/>`
    )
    .join('');
const dust = (x, y) =>
  [
    [0, 0, 6],
    [7, 2, 5],
    [-7, 2, 4.5],
    [3, -5, 4]
  ]
    .map(
      ([dx, dy, r]) =>
        `<circle cx="${x + dx}" cy="${y + dy}" r="${r}" fill="#e6e1d8" stroke="#b9b1a4" stroke-width="1"/>`
    )
    .join('');
const scribble = (x, y) =>
  `<path d="M${x - 7} ${y}q3 -6 6 0t6 0t6 0" fill="none" stroke="#d64545" stroke-width="2" stroke-linecap="round"/><path d="M${x - 3} ${y - 6}l-3 -4M${x + 3} ${y - 6}l3 -4" stroke="#d64545" stroke-width="2" stroke-linecap="round"/>`;
const notes = (x, y) =>
  `<text x="${x}" y="${y}" font-size="11" font-weight="800" fill="#6b5bd2">♪</text><text x="${x + 8}" y="${y - 6}" font-size="9" font-weight="800" fill="#6b5bd2">♫</text>`;
const drops = (x, y, c = '#7cc4e8') =>
  [0, 6, 12]
    .map(
      (d, i) =>
        `<path d="M${x + d} ${y + (i % 2) * 4}q-2 4 0 5q2 -1 0 -5Z" fill="${c}" stroke="${OUT}" stroke-width=".6"/>`
    )
    .join('');
const block = (x, y, c, rot = 0) =>
  `<rect x="${x - 7}" y="${y - 6}" width="14" height="12" rx="2" fill="${c}" stroke="${OUT}" stroke-width="1.4"${
    rot ? ` transform="rotate(${rot} ${x} ${y})"` : ''
  }/>`;
const COLORS = ['#e2675b', '#4f9fd9', '#f2b134', '#7cc4a4'];
// A tower standing on the ground: each block sits on the one below.
const tower = (x, n = 3) =>
  Array.from({ length: n }, (_, i) => block(x + (i % 2 ? 1 : 0), GY - 6 - i * 12, COLORS[i])).join('');
// The juice puddle lies flat on the ground, the cup on its side in it.
const spill = x =>
  `<ellipse cx="${x}" cy="${GY - 1}" rx="17" ry="3.5" fill="#f5a83a" stroke="${OUT}" stroke-width="1.2"/>${img('cup', x - 12, GY - 6, 13, -90)}`;
// A scrape on the friend's knee (the left knee of a standing child).
const knee = x =>
  `<circle cx="${x - 3.9}" cy="${GY - 29 * S}" r="2.2" fill="#e2675b" stroke="${OUT}" stroke-width=".6"/>`;
// The swing on its own (when nobody sits on it), swaying.
const emptySwing = x =>
  `<path d="M${x - 30} ${GY}L${x - 24} ${GY - 76}H${x + 24}L${x + 30} ${GY}" fill="none" stroke="#6f7f86" stroke-width="2.4" stroke-linejoin="round"/><g transform="rotate(14 ${x} ${GY - 76})"><path d="M${x - 15} ${GY - 76}V${GY - 22}M${x + 15} ${GY - 76}V${GY - 22}" stroke="#8a6a4a" stroke-width="1.4"/><rect x="${x - 18}" y="${GY - 23}" width="36" height="4" rx="1.5" fill="#b8865a" stroke="${OUT}" stroke-width="1"/></g>${lines(x + 22, GY - 26, -1, 7)}`;
const onSwing = (k, mood, x) => {
  const s = 0.34;
  return `<g transform="translate(${x - 70 * s} ${GY - 204 * s}) scale(${s})">${inner(kidOnSwing(k, mood))}</g>`;
};

const SCENES = {
  join: [
    (a, b) =>
      `${tower(80)}${kid(a, 'happy', A)}${kid(b, 'happy', B, 'hold')}${held('building-block', B)}${bubble(A + 6, 12, tr('Can I play?'), { to: [A + 2, top() - 2] })}${heart(80, 38, 0.9)}`,
    (a, b) =>
      `${block(64, GY - 6, COLORS[0], 20)}${block(92, GY - 5, COLORS[1], -35)}${block(76, 30, COLORS[2], 50)}${block(100, 42, COLORS[3], -20)}${lines(76, 30, 1, 6)}${lines(100, 42, -1, 6)}<text x="80" y="18" text-anchor="middle" font-size="15" font-weight="900" fill="#e2675b" stroke="${OUT}" stroke-width=".8" transform="rotate(-8 80 18)">CRASH!</text>${kid(a, 'surprised', A)}${kid(b, 'angry', B)}${scribble(B, top() - 6)}`,
    (a, b) =>
      `${tower(92, 2)}${kid(a, 'scared', 24, '', 0.3)}${bubble(26, 22, tr('…'), { to: [24, top(0.3) - 2], w: 22 })}${kid(b, 'happy', B, 'hold')}${held('building-block', B)}${notes(108, 26)}`
  ],
  turn: [
    (a, b) =>
      `${onSwing(b, 'happy', B)}${kid(a, 'happy', A)}${bubble(A + 10, 12, tr('Me next?'), { to: [A + 3, top() - 2] })}${heart(84, 40, 0.8)}`,
    (a, b) =>
      `${onSwing(b, 'angry', B)}${kid(a, 'angry', A)}${bubble(A + 12, 12, tr('MINE!'), { to: [A + 4, top() - 2], shout: true })}${scribble(B, 14)}`,
    (a, b) =>
      `${emptySwing(B)}${dust(86, GY - 4)}${kid(b, 'scared', 86)}${drops(62, 40)}${kid(a, 'angry', A, 'hold')}${lines(A + 30, 74, -1, 8)}`
  ],
  fall: [
    (a, b) =>
      `${img('ball', 82, GY - 7, 14)}${kid(b, 'sad', B)}${knee(B)}${kid(a, 'happy', 58, 'hold')}${held('first-aid-kit', 58, S, 18)}${lines(34, 76, 1, 9)}${bubble(62, 12, tr('Are you OK?'), { to: [60, top() - 2] })}`,
    (a, b) =>
      `${img('ball', 82, GY - 7, 14)}${kid(a, 'happy', A)}${bubble(A + 6, 12, tr('HA HA!'), { to: [A + 2, top() - 2], shout: true })}${kid(b, 'sad', B)}${knee(B)}${drops(B - 18, 46)}`,
    (a, b) =>
      `${img('ball', 10, 52, 14)}${lines(10, 52, -1, 10)}${kid(a, 'happy', 46)}${lines(72, 70, -1, 8)}${kid(b, 'sad', B)}${knee(B)}<text x="${B}" y="${top() - 4}" text-anchor="middle" font-size="14" font-weight="900" fill="#5d6b72">?</text>`
  ],
  drawing: [
    (a, b) =>
      `${kid(b, 'happy', B, 'hold')}${held('picture', B, S, 19)}${kid(a, 'happy', A)}${bubble(A + 10, 12, tr('I like it!'), { to: [A + 3, top() - 2] })}${heart(80, 36)}${heart(92, 24, 0.7)}${star(70, 28)}`,
    (a, b) =>
      `${kid(a, 'angry', A)}${bubble(A + 6, 12, tr('Ugly!'), { to: [A + 2, top() - 2], shout: true })}${kid(b, 'sad', B)}${img('picture', 98, GY - 4, 15, 80)}`,
    (a, b) =>
      `${kid(a, 'happy', 20, '', 0.3)}${notes(30, 30)}${lines(44, 70, -1, 8)}${kid(b, 'sad', B, 'hold')}${held('picture', B, S, 19)}<text x="${B - 22}" y="${top() + 2}" text-anchor="middle" font-size="13" font-weight="900" fill="#5d6b72">?</text>`
  ],
  bump: [
    (a, b) =>
      `${spill(90)}${kid(b, 'happy', B)}${kid(a, 'happy', 62, 'hold')}${held('sponge', 62)}${lines(74, 77, -1, 6)}${star(98, 74, 3)}${star(84, 82, 2.5)}${bubble(64, 12, tr('Sorry!'), { to: [62, top() - 2] })}`,
    (a, b) =>
      `${spill(88)}${kid(b, 'angry', B)}${drops(B - 6, 72, '#f5a83a')}${kid(a, 'happy', A)}<ellipse cx="${A}" cy="${top() - 7}" rx="12" ry="3" fill="none" stroke="#f2b134" stroke-width="2.4"/>${bubble(A + 30, 20, tr('Not me!'), { to: [A + 10, top() + 8] })}`,
    (a, b) =>
      `${spill(96)}${kid(b, 'angry', B)}${drops(B - 6, 72, '#f5a83a')}${scribble(B, top() - 6)}${kid(a, 'scared', 26)}${lines(50, 66, -1, 12)}${dust(60, GY - 5)}`
  ],
  // Older children's stories.
  lose: [
    (a, b) =>
      `${img('game-board', 80, GY - 8, 26)}${kid(a, 'happy', A)}${kid(b, 'happy', B)}${bubble(A + 10, 12, tr('Good game!'), { to: [A + 3, top() - 2] })}${heart(80, 40, 0.9)}${star(92, 30, 3)}`,
    (a, b) =>
      `${img('game-board', 80, 34, 26, 35)}${lines(80, 34, 1, 8)}${[
        [62, 70, '#e2675b'],
        [96, 60, '#4f9fd9'],
        [74, 84, '#f2b134'],
        [104, 86, '#7cc4a4']
      ]
        .map(
          ([x, y, c]) => `<circle cx="${x}" cy="${y}" r="3.2" fill="${c}" stroke="${OUT}" stroke-width="1"/>`
        )
        .join(
          ''
        )}${word(80, 14, tr('CRASH!'), '#e2675b', 14, -8)}${kid(a, 'angry', A)}${kid(b, 'surprised', B)}`,
    (a, b) =>
      `${img('game-board', 80, GY - 8, 26)}${kid(a, 'angry', A)}${bubble(A + 10, 12, tr('CHEAT!'), { to: [A + 3, top() - 2], shout: true })}${kid(b, 'angry', B)}${scribble(B, top() - 6)}`
  ],
  rules: [
    (a, b) =>
      `${img('ball', 80, GY - 7, 14)}${kid(a, 'happy', A)}${kid(b, 'happy', B)}${bubble(A + 14, 12, tr('Yours first!'), { to: [A + 3, top() - 2] })}${heart(80, 46, 0.9)}`,
    (a, b) =>
      `${img('ball', 80, GY - 7, 14)}${kid(a, 'angry', A)}${bubble(A + 16, 12, tr('MY GAME!'), { to: [A + 4, top() - 2], shout: true })}${kid(b, 'angry', B)}${scribble(B, top() - 6)}`,
    (a, b) =>
      `${kid(a, 'sad', 24, '', 0.3)}<g fill="#c9d3d8" stroke="${OUT}" stroke-width="1"><circle cx="18" cy="${top(0.3) - 10}" r="6"/><circle cx="26" cy="${top(0.3) - 12}" r="7"/><circle cx="33" cy="${top(0.3) - 9}" r="5"/></g>${drops(17, top(0.3) - 3)}${lines(42, 70, -1, 8)}${img('ball', 104, GY - 7, 14)}${kid(b, 'sad', B)}`
  ],
  newkid: [
    (a, b) =>
      `${kid(b, 'happy', B, 'hold')}${held('lunchbox', B, S, 17)}${kid(a, 'happy', A)}${bubble(A + 18, 12, tr('Sit with us?'), { to: [A + 3, top() - 2] })}${heart(84, 44, 0.9)}`,
    (a, b) =>
      `${kid(a, 'happy', A)}${bubble(A + 4, 14, tr('psst…'), { to: [A + 2, top() - 2] })}${kid(b, 'sad', B, 'hold')}${held('lunchbox', B, S, 17)}${drops(B - 22, 44)}`,
    (a, b) =>
      `${kid(a, 'happy', 30)}${lines(54, 70, -1, 10)}${kid(b, 'sad', B, 'hold')}${held('lunchbox', B, S, 17)}<text x="${B}" y="${top() - 4}" text-anchor="middle" font-size="14" font-weight="900" fill="#5d6b72">?</text>`
  ],
  group: [
    (a, b) =>
      `${img('notebook', 80, GY - 9, 20)}${kid(a, 'happy', A)}${kid(b, 'happy', B)}${bulb(A + 20, top() + 4)}${bulb(B - 20, top() + 4)}${bubble(80, 12, tr('Try both!'), { to: [70, 24] })}`,
    (a, b) =>
      `${img('notebook', 80, GY - 9, 20)}${kid(a, 'angry', A)}${bubble(A + 14, 12, tr('Bad idea!'), { to: [A + 3, top() - 2], shout: true })}${kid(b, 'sad', B)}${bulb(B - 20, top() + 4, true)}`,
    (a, b) =>
      `${kid(a, 'happy', A, 'hold')}${held('notebook', A, S, 17)}${kid(b, 'angry', B)}${bubble(B - 10, 12, tr('Mine too!'), { to: [B - 3, top() - 2] })}`
  ]
};
// An idea: a light bulb (crossed out when the idea is pushed away).
function bulb(x, y, crossed = false) {
  return `<circle cx="${x}" cy="${y}" r="6" fill="#ffe27a" stroke="${OUT}" stroke-width="1.2"/><rect x="${x - 3}" y="${y + 5}" width="6" height="4" rx="1" fill="#9aa8ad" stroke="${OUT}" stroke-width="1"/>${
    crossed
      ? `<path d="M${x - 8} ${y - 8}L${x + 8} ${y + 10}" stroke="#d64545" stroke-width="2.2" stroke-linecap="round"/>`
      : ''
  }`;
}

/** The picture under choice `i` of a scene (i is the choice's place in SCENES, 0 = the helpful one). */
export function choicePic(scene, i, a, b) {
  const draw = SCENES[scene]?.[i];
  if (!draw) return '';
  return `<svg viewBox="0 0 160 100" class="choice-pic" aria-hidden="true"><rect x="0" y="${GY - 2}" width="160" height="8" rx="3" fill="#d8edc9"/>${draw(a, b)}</svg>`;
}

// ---- Feelings thermometer: what could help (or not)? One bigger comic per card, with the friend from
// the story doing it. ----
const S2 = 0.42;
// Local kid coordinates (140 × 200 box) to picture coordinates, for a child at x with scale s.
const P = (x, lx, ly, s = S2) => [x - 70 * s + lx * s, GY - 194 * s + ly * s];
const ARMS = {
  // One hand up high (asking, counting, holding a kite string).
  raise: 'M94 102Q114 84 112 50',
  // Pointing straight out to the right.
  point: 'M94 102Q114 98 134 94',
  // A fist pushed out.
  fist: 'M94 102Q114 100 128 94',
  // Arm back over the shoulder, throwing.
  throw: 'M94 102Q118 84 110 56',
  // Reaching out to shake a hand on the right.
  shake: 'M94 102Q116 104 134 110'
};
const HAND = { raise: [112, 50], point: [134, 94], fist: [128, 94], throw: [110, 56] };
// A child with their own arms: the drawn arms (and anything only a hand can hold, like a cane or a
// spinner) are taken off, and new arms drawn. 'ears': both hands over the ears.
function kidPose(k, mood, x, pose, s = S2) {
  let svg = inner(kidSvg(k, mood))
    .replace(/<path(?: class="kid-arm-[lr]")? d="M(?:46|94) 102[^"]*"[^>]*\/>/g, '')
    .replace(/<g class="kid-spinner"[\s\S]*?<\/g>/, '')
    .replace(/<path class="kid-cane"[^>]*\/>(<path[^>]*\/>){2}/, '');
  const arm = d => `<path d="${d}" fill="none" stroke="${k.skin}" stroke-width="10" stroke-linecap="round"/>`;
  let arms;
  if (pose === 'ears') arms = arm('M46 102Q24 94 38 64') + arm('M94 102Q116 94 102 64');
  // Reaching out to shake a hand on the left.
  else if (pose === 'shakeL') arms = arm('M46 102Q24 104 6 110') + arm('M94 102Q110 116 122 130');
  else {
    // The tablet stays in the left hand; otherwise the left arm hangs relaxed.
    const left = k.extra === 'aac' ? 'M46 102Q36 122 52 132' : 'M46 102Q30 116 18 130';
    arms = arm(left) + arm(ARMS[pose]);
    if (pose === 'fist')
      arms += `<circle cx="130" cy="93" r="8" fill="${k.skin}" stroke="${OUT}" stroke-width="2"/>`;
  }
  return `<g transform="translate(${x - 70 * s} ${GY - 194 * s}) scale(${s})">${svg}${arms}</g>`;
}
const big = (k, mood, x, pose = '') => kid(k, mood, x, pose, S2);
const helper = (x, s = 0.36, mood = 'happy') =>
  `<g transform="translate(${x - 70 * s} ${GY - 196 * s}) scale(${s})">${inner(teddy({ mood })).replace(
    /<ellipse cx="70" cy="196"[^>]*\/>/,
    ''
  )}</g>`;
const word = (x, y, text, c = '#6b5bd2', size = 11, rot = 0) =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="900" fill="${c}"${
    rot ? ` transform="rotate(${rot} ${x} ${y})"` : ''
  }>${esc(text)}</text>`;
const burst = (x, y, r, c = '#ffd34d') => {
  const pts = Array.from({ length: 16 }, (_, i) => {
    const a = (Math.PI * 2 * i) / 16,
      rr = i % 2 ? r * 0.55 : r;
    return `${(x + Math.cos(a) * rr).toFixed(1)} ${(y + Math.sin(a) * rr).toFixed(1)}`;
  });
  return `<path d="M${pts.join('L')}Z" fill="${c}" stroke="${OUT}" stroke-width="1.4" stroke-linejoin="round"/>`;
};
const friendOf = k => KIDS[(KIDS.indexOf(k) + 3) % KIDS.length];

const COPE = {
  breathe: k => {
    const [mx, my] = P(46, 70, 74),
      [hx, hy] = P(46, 124, 128);
    return `${big(k, 'happy', 46)}<circle cx="${mx - 9}" cy="${my - 4}" r="4" fill="#f08a8a" opacity=".6"/><circle cx="${mx + 9}" cy="${my - 4}" r="4" fill="#f08a8a" opacity=".6"/><path d="M${hx} ${hy}Q100 70 116 56" fill="none" stroke="${OUT}" stroke-width="1.2"/><circle cx="118" cy="34" r="21" fill="#ef6f8f" stroke="${OUT}" stroke-width="1.6"/><path d="M110 24q4 -5 10 -4" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/><path d="M116 55l2 -3 2 3Z" fill="#ef6f8f" stroke="${OUT}" stroke-width="1"/><path d="M${mx + 8} ${my}q8 -6 16 0t16 0t14 -4" fill="none" stroke="#7cc4e8" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="5 4"/>${word(112, 72, tr('in… out…'), '#3a7cc2', 10)}`;
  },
  ask: k => {
    const [hx, hy] = P(46, 112, 50);
    return `${kidPose(k, 'happy', 46, 'raise')}${star(hx + 8, hy - 6, 4)}${star(hx - 2, hy - 12, 3)}${helper(128)}${bubble(108, 12, tr('Help, please!'), { to: [64, 24] })}`;
  },
  corner: k =>
    `${img('sofa', 116, GY - 24, 58)}${big(k, 'happy', 50, 'hold')}${held('pillow', 50, S2, 22)}${heart(118, 26, 1.1)}${word(92, 22, tr('ahh…'), '#3a7cc2', 11)}`,
  squeeze: k => {
    const [cx, cy] = P(46, 70, 132);
    return `${big(k, 'happy', 46, 'hold')}<ellipse cx="${cx}" cy="${cy}" rx="10" ry="6" fill="#f2994a" stroke="${OUT}" stroke-width="1.4"/>${lines(cx - 16, cy, -1, 6)}${lines(cx + 16, cy, 1, 6)}${word(112, 46, tr('squish!'), '#c0559a', 15, -8)}${word(122, 70, tr('and let go'), '#3a7cc2', 10)}`;
  },
  tell: k =>
    `${big(k, 'sad', 44)}${helper(124, 0.4)}${bubble(52, 12, tr('I feel upset.'), { to: [48, 22] })}${heart(126, 6, 1)}`,
  count: k => {
    const nums = Array.from({ length: 10 }, (_, i) => {
      const a = Math.PI * (1.05 - (i / 9) * 1.1);
      return word(112 + Math.cos(a) * 40, 64 - Math.sin(a) * 46, i + 1, COLORS[i % 4], 12);
    }).join('');
    return `${kidPose(k, 'happy', 40, 'raise')}${nums}`;
  },
  hit: k => {
    const f = friendOf(k),
      [fx, fy] = P(52, 130, 93);
    return `${big(f, 'sad', 128)}${drops(108, 40)}${kidPose(k, 'angry', 52, 'fist')}${burst(fx + 10, fy, 15)}${word(fx + 10, fy + 4, tr('POW!'), '#d64545', 9)}`;
  },
  shout: k => {
    const f = friendOf(k);
    return `${kidPose(f, 'scared', 130, 'ears')}${big(k, 'angry', 40)}${bubble(70, 14, tr('AAARGH!'), { to: [46, 26], shout: true })}<path d="M70 50q6 8 0 16M78 46q8 12 0 24M86 42q10 16 0 32" fill="none" stroke="#d64545" stroke-width="2" stroke-linecap="round"/>`;
  },
  run: k =>
    `${big(k, 'scared', 34)}${lines(58, 60, -1, 14)}${dust(62, GY - 5)}${helper(126, 0.38, 'sad')}${bubble(126, 12, tr('Where?'), { to: [126, 22] })}`,
  throw: k =>
    `${kidPose(k, 'angry', 40, 'throw')}${block(92, 26, COLORS[1], 30)}${lines(92, 26, 1, 8)}${img('cup', 118, 46, 18, 60)}${lines(118, 46, 1, 8)}${burst(140, 78, 16, '#ffb3a7')}${word(140, 82, tr('CRASH!'), '#d64545', 8)}`,
  // The friend's own idea for each worry.
  alarm: k =>
    `${img('bell', 22, 24, 30)}<path d="M40 14q5 10 0 20M46 10q7 14 0 28" fill="none" stroke="#d64545" stroke-width="2" stroke-linecap="round"/>${word(22, 52, tr('RING!'), '#d64545', 10)}${img('door', 138, GY - 26, 52)}${kidPose(k, 'happy', 86, 'ears')}${lines(66, 66, 1, 10)}`,
  lost: k => {
    const [cx, cy] = P(44, 70, 132);
    return `${img('teddy-bear', 124, GY - 34, 30)}${img('box', 124, GY - 16, 36)}${star(142, 52, 4)}${big(k, 'happy', 44, 'hold')}<path d="M${cx} ${cy}L${cx + 8} ${cy - 10}" stroke="#7a5a3a" stroke-width="3" stroke-linecap="round"/><circle cx="${cx + 13}" cy="${cy - 16}" r="9" fill="#d8f0ff" fill-opacity=".7" stroke="${OUT}" stroke-width="2"/>${word(100, 26, tr('Look!'), '#3a7cc2', 12)}`;
  },
  no: k => {
    const [hx, hy] = P(44, 112, 50);
    return `${img('ball', 12, GY - 6, 13)}${kidPose(k, 'happy', 44, 'raise')}<path d="M${hx} ${hy}Q100 50 122 26" fill="none" stroke="${OUT}" stroke-width="1"/>${img('kite', 132, 20, 30, -15)}${notes(96, 70)}`;
  },
  spill: k =>
    `<ellipse cx="128" cy="${GY - 1}" rx="14" ry="3" fill="#f5a83a" stroke="${OUT}" stroke-width="1"/><path d="M120 ${GY - 2}l3 -9 6 2 4 -5 5 7 -2 5Z" fill="#e8e3da" stroke="${OUT}" stroke-width="1.2" stroke-linejoin="round"/>${big(k, 'happy', 50, 'hold')}${held('paper', 50, S2, 24)}${star(70, 56, 4)}${star(30, 50, 3)}${word(118, 40, tr('Again!'), '#3a7cc2', 12)}`,
  new: k =>
    `<path d="M104 ${GY}L112 56M148 ${GY}L140 56" stroke="#8a6a4a" stroke-width="3" stroke-linecap="round"/><rect x="90" y="12" width="68" height="46" rx="4" fill="#fff" stroke="${OUT}" stroke-width="2"/>${['book', 'paint', 'sandwich'].map((p, i) => `${img(p, 102 + i * 22, 32, 18)}${word(102 + i * 22, 52, i + 1, OUT, 8)}`).join('')}${kidPose(k, 'happy', 44, 'point')}`,
  lose: k =>
    `${img('game-board', 80, GY - 7, 24)}${kidPose(k, 'happy', 50, 'shake')}${kidPose(friendOf(k), 'happy', 104, 'shakeL')}${star(77, 50, 4)}${bubble(80, 12, tr('Good game!'), { to: [56, 22] })}`,
  left: k => {
    const f = friendOf(k),
      g = KIDS[(KIDS.indexOf(k) + 5) % KIDS.length];
    return `${kidPose(k, 'happy', 36, 'raise')}${bubble(36, 12, tr('Next game?'), { to: [30, 22] })}${kid(f, 'happy', 104, '', 0.32)}${kid(g, 'happy', 140, '', 0.32)}${img('ball', 122, GY - 6, 12)}`;
  },
  test: k =>
    `${big(k, 'happy', 44, 'hold')}${held('notebook', 44, S2, 22)}${word(96, 40, tr('A B C ✓'), '#3a7cc2', 12)}<path d="M138 18a10 10 0 1 0 8 16a8 8 0 1 1 -8 -16Z" fill="#ffe27a" stroke="${OUT}" stroke-width="1.2"/>${star(118, 16, 3)}${word(132, 66, tr('z z z'), '#6b5bd2', 12)}`,
  chat: k =>
    `${big(k, 'sad', 44, 'hold')}${k.extra === 'aac' ? '' : held('tablet', 44, S2, 20)}${helper(124, 0.4)}${bubble(70, 12, tr('Look at this.'), { to: [50, 22] })}${heart(126, 6, 1)}`,
  mistake: k =>
    `<path d="M104 ${GY}L112 56M148 ${GY}L140 56" stroke="#8a6a4a" stroke-width="3" stroke-linecap="round"/><rect x="90" y="12" width="68" height="46" rx="4" fill="#fff" stroke="${OUT}" stroke-width="2"/>${[
      0, 1, 2
    ]
      .map(
        i =>
          `${word(104, 26 + i * 12, i + 1 + '.', OUT, 9)}<path d="M112 ${23 + i * 12}H136" stroke="#9aa8ad" stroke-width="2"/>${i < 2 ? word(146, 27 + i * 12, tr('✓'), '#2f8a57', 11) : ''}`
      )
      .join('')}${kidPose(k, 'happy', 44, 'point')}`,
  wait: k =>
    `${img('slide', 124, GY - 30, 62)}${kidPose(k, 'happy', 42, 'raise')}${bubble(88, 14, tr('1, 2, 3…'), { to: [70, 26] })}`
};

/** The picture on a feelings-thermometer card: `id` is a help, a hurt or the worry's own idea. */
export function copePic(id, k) {
  const draw = COPE[id];
  if (!draw) return '';
  return `<svg viewBox="0 0 160 100" class="cope-pic" aria-hidden="true"><rect x="0" y="${GY - 2}" width="160" height="8" rx="3" fill="#d8edc9"/>${draw(k)}</svg>`;
}
