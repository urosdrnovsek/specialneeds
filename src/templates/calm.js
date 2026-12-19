// Calm activities. They are never marked right or wrong.
// Breathe: tap the flower to smell it (breathe in), then tap the candle to blow it out (breathe out).
// Three slow breaths, at the child's own pace: nothing moves on until the child taps.
// Choose: something hard happens and Teddy's feelings get big. The child chooses what would help (any
// choice is fine: it is personal), gives it to Teddy, and Teddy uses it (headphones on, wrapped in the
// blanket, a hug from the teddy). Then they take slow breaths together and Teddy's feeling meter goes
// down, step by step, until Teddy is calm. At the end, the child's choice is shown as a card to tell
// the grown-up: "The headphones help me."
import { tr, localize } from '../core/i18n.js';
import { html, raw } from '../core/html.js';
import { picture, label } from '../data/vocab.js';
import { ICONS, teddy } from '../art/scenes.js';

// Where Teddy uses each calm thing: on the head, wrapped around the body, or held in the arms.
export const CALM_THINGS = {
  headphones: { at: 'head', use: 'Teddy puts on the headphones. The noise is quieter now.' },
  blanket: { at: 'wrap', use: 'Teddy wraps up in the blanket. Cosy and warm.' },
  'teddy-bear': { at: 'arms', use: 'Teddy hugs the teddy bear tight.' },
  'water-bottle': { at: 'paw', use: 'Teddy has a slow drink of water.' },
  book: { at: 'arms', use: 'Teddy looks at a favourite book.' },
  pillow: { at: 'arms', use: 'Teddy squeezes the soft pillow.' }
};
localize(CALM_THINGS, '*');
const WORRIES = [
  ['drum', 'It is very noisy in the classroom.'],
  ['ball', 'Teddy lost the game.'],
  ['clock', 'Teddy has to wait a long, long time.'],
  ['puzzle', 'The puzzle is too hard.']
];
localize(WORRIES, '*');
const MOOD = ['happy', 'ok', 'upset', 'upset'];
// The blanket is drawn into Teddy's picture: over both shoulders and arms, down to the knees.
const BLANKET =
  '<path d="M30 104Q70 84 110 104L116 170Q70 180 24 170Z" fill="#e2675b" stroke="#2e3a3f" stroke-width="2.5"/><path d="M40 112L36 166M56 104L54 174M84 104L86 174M100 112L104 166" stroke="#f6c1b9" stroke-width="3"/><path d="M58 96Q70 104 82 96" fill="none" stroke="#2e3a3f" stroke-width="2"/>';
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
  make({ goal, round, seed }) {
    if (goal.variant === 'choose') {
      const [pic, worry] = WORRIES[(seed + round) % WORRIES.length];
      return {
        choose: true,
        target: 'choose',
        picked: null,
        held: false,
        given: false,
        level: 3,
        pic,
        worry
      };
    }
    return { choose: false, target: 'flower', breath: 0, phase: 'in' };
  },
  say: t =>
    t.choose
      ? t.given
        ? tr('Breathe slowly with Teddy: tap the breath bubble.')
        : t.picked
          ? tr`Give the ${label(t.picked)} to Teddy.`
          : tr`${t.worry} Teddy’s feelings are big. What would help Teddy?`
      : t.phase === 'in'
        ? tr('Tap the flower and smell it. Breathe in slowly.')
        : tr('Now tap the candle and blow it out. Breathe out slowly.'),
  model: t =>
    t.choose
      ? t.given
        ? tr('In … and out. Tap the bubble for each slow breath.')
        : t.picked
          ? tr`Move the ${label(t.picked)} to Teddy.`
          : tr('Choose any one. What helps you?')
      : t.phase === 'in'
        ? tr('Smell the flower.')
        : tr('Blow out the candle.'),
  cue: t =>
    t.choose
      ? t.given
        ? '[data-act="breath"]'
        : t.picked
          ? '[data-act="give"]'
          : '[data-act="calm"]'
      : t.phase === 'in'
        ? '[data-act="smell"]'
        : '[data-act="blow"]',
  view(t, st) {
    if (t.choose) return chooseView(t, st);
    const open = t.phase === 'out';
    return html`<div class="breathe">
      <div class="breath-dots" role="img" aria-label="${tr`${t.breath} of ${BREATHS} breaths`}">
        ${Array.from(
          { length: BREATHS },
          (_, i) => html`<span class="dot ${i < t.breath ? 'on' : ''}"></span>`
        )}
      </div>
      <div class="breathe-row">
        <button
          class="breathe-btn ${t.phase === 'in' ? 'now' : ''} ${st.busy ? 'slow' : ''}"
          data-act="smell"
          aria-label="${tr`Smell the flower`}"
          ${t.phase === 'in' ? '' : 'disabled'}
        >
          ${raw(flower(open))}<b>${tr`Smell`}</b>
        </button>
        <button
          class="breathe-btn ${t.phase === 'out' ? 'now' : ''}"
          data-act="blow"
          aria-label="${tr`Blow out the candle`}"
          ${t.phase === 'out' ? '' : 'disabled'}
        >
          ${raw(candle(t.phase === 'out'))}<b>${tr`Blow`}</b>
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
      if (!t.choose || t.given || !CALM_THINGS[id]) return;
      t.picked = id;
      t.held = true;
      st.sayNow = tr`The ${label(id)}. Now give it to Teddy.`;
      return 'step';
    },
    give(t, st) {
      if (!t.picked || t.given) return;
      t.given = true;
      t.target = t.picked;
      st.sayNow = tr`${CALM_THINGS[t.picked].use} Now breathe slowly together.`;
      return 'step';
    },
    breath(t, st) {
      if (!t.given || t.level <= 0) return;
      t.level--;
      if (!t.level) return 'right';
      st.sayNow = t.level === 2 ? tr('In … and out. A bit calmer.') : tr('In … and out. Nearly calm.');
      return 'step';
    }
  },
  drop(t, st, drag, drop) {
    if (!t.choose || drop !== 'teddy') return;
    if (CALM_THINGS[drag] && !t.given) {
      t.picked = drag;
      return this.act.give(t, st);
    }
  },
  stepSay: t =>
    t.choose ? null : t.phase === 'out' ? tr('Breathe in… smell the flower.') : tr('Breathe out… whoosh.'),
  praise: t =>
    t.choose
      ? tr`Teddy is calm again. The ${label(t.picked)} and slow breaths helped. Show your grown-up what helps you.`
      : tr('Three slow breaths. Well done.')
};

function chooseView(t, st) {
  const use = t.given ? CALM_THINGS[t.picked] : null;
  const meter = html`<div class="calm-meter" role="img" aria-label="${tr`Teddy’s feelings: ${t.level} of 3`}">
    ${[3, 2, 1].map(n => html`<span class="${n <= t.level ? `on l${n}` : ''}"></span>`)}
    <b
      >${t.level >= 3
        ? tr('Big')
        : t.level === 2
          ? tr('Smaller')
          : t.level === 1
            ? tr('Small')
            : tr('Calm')}</b
    >
  </div>`;
  const bear = html`<span class="calm-teddy ${use ? `uses at-${use.at}` : ''}">
    ${raw(teddy({ mood: MOOD[t.level], holding: use?.at === 'wrap' ? BLANKET : '' }))}
    ${use && use.at !== 'wrap' ? html`<span class="calm-used">${picture(t.picked)}</span>` : ''}
  </span>`;
  return html`<div class="calm-choose">
    <div class="calm-room">
      <p class="calm-worry"><span class="calm-worry-pic">${picture(t.pic)}</span>${t.worry}</p>
      <div class="calm-stage">
        ${t.given
          ? bear
          : html`<button
              class="calm-target ${t.picked ? 'ready' : ''}"
              data-act="give"
              data-drop="teddy"
              aria-label="${tr`Teddy`}"
              ${t.picked ? '' : 'disabled'}
            >
              ${bear}
            </button>`}
        ${meter}
      </div>
    </div>
    ${t.given
      ? html`<div class="calm-breaths">
          <button class="breath-bubble ${t.level < 3 ? `b${t.level % 2}` : ''}" data-act="breath">
            <span aria-hidden="true">🫧</span><b>${tr`Slow breath`}</b>
          </button>
          <p>${use.use}</p>
        </div>`
      : html`<div class="calm-grid">
          ${Object.keys(CALM_THINGS).map(
            id =>
              html`<button
                class="calm-card ${t.picked === id ? 'chosen' : ''}"
                data-act="calm"
                data-arg="${id}"
                data-drag="${id}"
              >
                ${picture(id)}<b>${label(id)}</b>
              </button>`
          )}
        </div>`}
  </div>`;
}
