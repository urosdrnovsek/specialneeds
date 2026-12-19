// Bead patterns: a string of beads repeats a pattern; the child adds the next beads. Every bead has
// its own colour and shape and a name, so colour is never the only clue.
import { term } from '../data/terms.js';
import { tr } from '../core/i18n.js';
import { html, raw } from '../core/html.js';
import { pickTarget } from '../engine/session.js';
import { rng } from '../core/util.js';
import { ICONS } from '../art/scenes.js';

const BEADS = {
  red: { fill: '#e2675b', shape: 'circle' },
  blue: { fill: '#4f9fd9', shape: 'square' },
  yellow: { fill: '#f2c032', shape: 'triangle' },
  green: { fill: '#5fb36f', shape: 'heart' },
  purple: { fill: '#9b6fd1', shape: 'star' }
};
function bead(name) {
  const b = BEADS[name];
  const body = {
    circle: `<circle cx="30" cy="30" r="22"/>`,
    square: `<rect x="9" y="9" width="42" height="42" rx="8"/>`,
    triangle: `<path d="M30 6L54 50H6Z" stroke-linejoin="round"/>`,
    heart: `<path d="M30 52C8 36 6 20 16 13C23 8 29 13 30 18C31 13 37 8 44 13C54 20 52 36 30 52Z"/>`,
    star: `<path d="M30 5L37 22L55 23L41 35L46 53L30 43L14 53L19 35L5 23L23 22Z" stroke-linejoin="round"/>`
  }[b.shape];
  return `<svg viewBox="0 0 60 60" aria-hidden="true" class="bead-art"><g fill="${b.fill}" stroke="#2e3a3f" stroke-width="3">${body}</g><circle cx="30" cy="30" r="4" fill="#fff" stroke="#2e3a3f" stroke-width="2"/></svg>`;
}

export default {
  id: 'pattern',
  icon: ICONS.pattern,
  make({ goal, state, entry, round, seed }) {
    const target = pickTarget(state, entry, goal, round, seed);
    const r = rng(seed + round * 53);
    const colours = r.shuffle(Object.keys(BEADS));
    const kinds = [...new Set(target)];
    const unit = [...target].map(ch => colours[kinds.indexOf(ch)]);
    // At least two whole repeats show before the gap (longer units for older children).
    const length = unit.length === 2 ? 8 : Math.max(9, unit.length * 2 + 2);
    const beads = Array.from({ length }, (_, i) => unit[i % unit.length]);
    const used = [...new Set(unit)];
    const options = r.shuffle(state.child.calm ? used : [...used, colours.find(c => !used.includes(c))]);
    return { target, beads, shown: length - 2, options };
  },
  say: t => tr`${t.beads.slice(0, t.shown).map(term).join(', ')}. What comes next?`,
  model: t => tr`Next comes ${term(t.beads[t.shown])}.`,
  cue: t => `[data-act="bead"][data-arg="${t.beads[t.shown]}"]`,
  view(t, st) {
    return html`<div class="pattern">
      <div class="string" role="list" aria-label="${tr`The bead string`}">
        <span class="string-line" aria-hidden="true"></span>
        ${t.beads.map(
          (name, i) =>
            html`<span
              class="string-bead ${i >= t.shown ? 'empty' : ''} ${i === t.shown ? 'next' : ''} ${i ===
                t.shown - 1 && st.lastAdded
                ? 'added'
                : ''}"
              role="listitem"
              ${i === t.shown ? html`data-drop="string"` : ''}
              aria-label="${i < t.shown ? term(name) : term('empty')}"
            >
              ${i < t.shown ? raw(bead(name)) : '?'}
            </span>`
        )}
      </div>
      <div class="bead-box">
        ${t.options.map(
          name =>
            html`<button
              class="bead-choice ${st.wrongId === name ? 'nope' : ''}"
              data-act="bead"
              data-arg="${name}"
              data-drag="${name}"
            >
              ${raw(bead(name))}<b>${term(name)}</b>
            </button>`
        )}
      </div>
    </div>`;
  },
  act: {
    bead(t, st, name) {
      if (name !== t.beads[t.shown]) {
        st.wrongId = name;
        st.wrongSay = tr`Not ${term(name)}. Say the pattern: ${t.beads.slice(0, t.shown).map(term).join(', ')}, …`;
        return 'wrong';
      }
      t.shown++;
      st.lastAdded = true;
      return t.shown === t.beads.length ? 'right' : 'step';
    }
  },
  drop(t, st, drag, drop) {
    return drop === 'string' ? this.act.bead(t, st, drag) : undefined;
  },
  stepSay: t => term(t.beads[t.shown - 1]),
  praise: t => tr`${t.beads.map(term).join(', ')}. You finished the pattern!`
};
