// Calm activities. They are never marked right or wrong.
// Breathe: tap the flower to smell it (breathe in), then tap the candle to blow it out (breathe out).
// Three slow breaths, at the child's own pace: nothing moves on until the child taps.
// Choose: choose what helps when feelings are big, and give that card to Teddy (a real request).
import { html, raw } from '../core/html.js';
import { picture, label } from '../data/vocab.js';
import { ICONS, teddy } from '../art/scenes.js';

const CALM_THINGS = [
  'blanket',
  'headphones',
  'teddy-bear',
  'water-bottle',
  'book',
  'swing',
  'pillow',
  'tent'
];
const BREATHS = 3;

const flower = open =>
  `<svg viewBox="0 0 160 200" aria-hidden="true" class="flower ${open ? 'open' : ''}"><path d="M80 110V196" stroke="#5f9e5f" stroke-width="8" stroke-linecap="round"/><path d="M80 160Q50 140 40 156Q58 172 80 166M80 150Q112 128 122 146Q104 162 80 156" fill="#7cc47c" stroke="#3f7a3f" stroke-width="2.5"/><g class="petals">${[
    0, 60, 120, 180, 240, 300
  ]
    .map(
      a =>
        `<ellipse cx="80" cy="46" rx="20" ry="32" fill="#ef8fb0" stroke="#c45d82" stroke-width="2.5" transform="rotate(${a} 80 78)"/>`
    )
    .join('')}</g><circle cx="80" cy="78" r="18" fill="#f2b134" stroke="#c98a10" stroke-width="2.5"/></svg>`;
const candle = lit =>
  `<svg viewBox="0 0 120 200" aria-hidden="true" class="candle ${lit ? 'lit' : 'out'}"><rect x="38" y="86" width="44" height="104" rx="6" fill="#f5efe4" stroke="#2e3a3f" stroke-width="3"/><path d="M60 86V70" stroke="#2e3a3f" stroke-width="3"/>${lit ? '<path class="flame" d="M60 22Q78 46 70 60Q62 72 52 62Q44 50 60 22Z" fill="#ffb02e" stroke="#e0701b" stroke-width="2.5"/><path d="M60 42Q68 54 62 62Q56 64 56 56Q56 50 60 42Z" fill="#fff3b0"/>' : '<path class="smoke" d="M60 66Q50 54 60 44Q70 34 60 22" fill="none" stroke="#9aa8ad" stroke-width="4" stroke-linecap="round"/>'}<ellipse cx="60" cy="192" rx="42" ry="6" fill="#2e3a3f" opacity=".12"/></svg>`;

export default {
  id: 'calm',
  icon: ICONS.calm,
  make({ goal }) {
    if (goal.variant === 'choose')
      return { choose: true, target: 'choose', picked: null, given: false, things: CALM_THINGS };
    return { choose: false, target: 'flower', breath: 0, phase: 'in' };
  },
  say: t =>
    t.choose
      ? t.picked
        ? `Give the ${label(t.picked)} card to Teddy.`
        : 'When feelings are big, what helps you?'
      : t.phase === 'in'
        ? 'Tap the flower and smell it. Breathe in slowly.'
        : 'Now tap the candle and blow it out. Breathe out slowly.',
  model: t =>
    t.choose
      ? t.picked
        ? 'Give the card to Teddy.'
        : 'Choose one.'
      : t.phase === 'in'
        ? 'Smell the flower.'
        : 'Blow out the candle.',
  cue: t =>
    t.choose
      ? t.picked
        ? '[data-act="give"]'
        : '[data-act="calm"]'
      : t.phase === 'in'
        ? '[data-act="smell"]'
        : '[data-act="blow"]',
  view(t, st) {
    if (t.choose)
      return html`<div class="calm-choose">
        ${t.picked
          ? html`<div class="give-row">
                <button
                  class="calm-card chosen"
                  data-act="give"
                  data-drag="card"
                  aria-label="Give the ${label(t.picked)} card to Teddy"
                >
                  ${picture(t.picked)}<b>${label(t.picked)} helps me</b>
                </button>
                <div class="teddy-hands" role="img" data-drop="teddy" aria-label="Teddy">
                  ${raw(`<div class="teddy-wrap ${t.given ? 'giving' : ''}">${teddy()}</div>`)}
                </div>
              </div>
              <button class="soft-btn" data-act="unpick">Choose a different one</button>`
          : html`<div class="calm-grid">
              ${t.things.map(
                id =>
                  html`<button class="calm-card" data-act="calm" data-arg="${id}">
                    ${picture(id)}<b>${label(id)}</b>
                  </button>`
              )}
            </div>`}
      </div>`;
    const open = t.phase === 'out';
    return html`<div class="breathe">
      <div class="breath-dots" role="img" aria-label="${t.breath} of ${BREATHS} breaths">
        ${Array.from(
          { length: BREATHS },
          (_, i) => html`<span class="dot ${i < t.breath ? 'on' : ''}"></span>`
        )}
      </div>
      <div class="breathe-row">
        <button
          class="breathe-btn ${t.phase === 'in' ? 'now' : ''} ${st.busy ? 'slow' : ''}"
          data-act="smell"
          aria-label="Smell the flower"
          ${t.phase === 'in' ? '' : 'disabled'}
        >
          ${raw(flower(open))}<b>Smell</b>
        </button>
        <button
          class="breathe-btn ${t.phase === 'out' ? 'now' : ''}"
          data-act="blow"
          aria-label="Blow out the candle"
          ${t.phase === 'out' ? '' : 'disabled'}
        >
          ${raw(candle(t.phase === 'out'))}<b>Blow</b>
        </button>
      </div>
    </div>`;
  },
  act: {
    smell(t) {
      if (t.phase !== 'in') return;
      t.phase = 'out';
      return 'step';
    },
    blow(t) {
      if (t.phase !== 'out') return;
      t.breath++;
      t.phase = 'in';
      return t.breath >= BREATHS ? 'right' : 'step';
    },
    calm(t, st, id) {
      t.picked = id;
      return 'step';
    },
    unpick(t) {
      t.picked = null;
      return 'step';
    },
    give(t) {
      if (!t.picked) return;
      t.given = true;
      t.target = t.picked;
      return 'right';
    }
  },
  drop(t, st, drag, drop) {
    return drop === 'teddy' ? this.act.give(t) : undefined;
  },
  stepSay: t =>
    t.choose ? null : t.phase === 'out' ? 'Breathe in… smell the flower.' : 'Breathe out… whoosh.',
  praise: t =>
    t.choose
      ? `The ${label(t.picked)} helps you feel calm. Teddy will tell your grown-up.`
      : 'Three slow breaths. Well done.'
};
