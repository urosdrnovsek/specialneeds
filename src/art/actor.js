// Teddy as an actor: arms and legs that move, and things held in a paw. Used by Watch and do and by
// Plan it, do it, so Teddy really shows each step instead of just standing there.
// Teddy's drawing is 140 x 200. Each arm turns at its shoulder (right 100,104; left 40,104) and is
// 34 long, so a resting paw is at 106,138 / 34,138. Turns are in degrees for the right arm (positive
// swings the paw towards Teddy's middle); the left arm mirrors them. Whatever a paw holds is drawn at
// the paw inside the arm, so it moves with the paw (and is turned back so it stays upright).
import { pictureUrl } from '../data/vocab.js';
import { teddy, TEDDY_FUR } from './scenes.js';

export const OUT_LINE = '#2e3a3f';

export const pic = (id, x, y, size, cls = '') =>
  `<image class="${cls}" href="${pictureUrl(id)}" x="${x}" y="${y}" width="${size}" height="${size}"/>`;

const turnOf = (side, deg) => (side === 'r' ? deg : -deg);

/** Where a paw is after the arm turns `deg` (right-arm convention). */
export function paw(side, deg) {
  const [sx, rest] = side === 'r' ? [100, Math.atan2(34, 6)] : [40, Math.atan2(34, -6)];
  const a = rest + (turnOf(side, deg) * Math.PI) / 180;
  return [sx + 34.5 * Math.cos(a), 104 + 34.5 * Math.sin(a)];
}

/** One arm, turned `deg`, holding `hold` (a picture id or raw SVG), with an optional loop motion. */
export function arm(side, deg = 0, { hold = '', motion = '', sleeve = '', size = 38, from = 0 } = {}) {
  const [sx, cx, px] = side === 'r' ? [100, 116, 106] : [40, 24, 34];
  const turn = turnOf(side, deg);
  const thing =
    hold && !hold.startsWith('<') ? pic(hold, px - size / 2, 138 - size / 2, size, 't-held') : hold;
  const held = thing ? `<g class="t-hold" style="transform-origin:${px}px 138px">${thing}</g>` : '';
  return `<g class="t-arm t-arm-${side} ${turn ? motion : ''}" style="--rot:${turn}deg;--back:${-turn}deg;--from:${turnOf(side, from)}deg;--from-back:${-turnOf(side, from)}deg"><path d="M${sx} 104Q${cx} 122 ${px} 138" fill="none" stroke="${sleeve || TEDDY_FUR}" stroke-width="13" stroke-linecap="round"/>${sleeve ? `<circle cx="${px}" cy="138" r="6.5" fill="${TEDDY_FUR}"/>` : ''}${held}</g>`;
}

/** Both legs; `lift` raises the right leg (degrees, outwards), `close` moves the feet together. */
export function legs({ lift = 0, close = 0 } = {}) {
  const leg = (x, cls, rot) =>
    `<g class="t-leg ${cls}" style="--rot:${rot}deg;transform-origin:${x + 9}px 152px"><rect x="${x}" y="150" width="18" height="40" rx="8" fill="${TEDDY_FUR}" stroke="${OUT_LINE}" stroke-width="2.5"/></g>`;
  return leg(48 + close, 't-leg-l', 0) + leg(74 - close, `t-leg-r ${lift ? 'lift' : ''}`, -lift);
}

/** Teddy in a wider scene: `back` is drawn behind Teddy, `front` in front of the scene. */
export function stage({
  arms,
  legs: legSvg,
  wear = '',
  behind = '',
  holding = '',
  back = '',
  front = '',
  cls = '',
  mood,
  box = '-10 -14 250 214'
}) {
  const bear = teddy({ arms, legs: legSvg, wear, behind, holding, ...(mood ? { mood } : {}) }).replace(
    '<svg viewBox="0 0 140 200" class="teddy"',
    '<svg x="0" y="0" width="140" height="200" overflow="visible" viewBox="0 0 140 200" class="teddy"'
  );
  return `<svg class="actor ${cls}" viewBox="${box}" aria-hidden="true">${back}<g class="actor-bear">${bear}</g>${front}</svg>`;
}
