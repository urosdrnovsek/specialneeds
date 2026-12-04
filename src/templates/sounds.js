// Sound match: hearing the first sound of a word, with the letter in sight ("s, like sun. Which one
// starts like sun?"). Phonemic awareness taught together with letters helps early reading. Every word
// here starts with the plain sound of its letter (no "sh", "ch" or silent letters), and the pictures are
// named aloud so the child knows which word each one is. Drag the picture to the letter, or tap it.
import { html } from '../core/html.js';
import { picture, label } from '../data/vocab.js';
import { pickTarget } from '../engine/session.js';
import { rng } from '../core/util.js';
import { ICONS } from '../art/scenes.js';
import { FIRST_SOUNDS } from '../data/words.js';

// Letters that make the same first sound must never be the wrong answer for each other.
const SAME = { c: 'k', k: 'c' };

const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

export default {
  id: 'sounds',
  icon: ICONS.sounds,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const r = rng(seed + round * 61);
    const words = FIRST_SOUNDS[target] || FIRST_SOUNDS.s;
    const anchor = words[0],
      answer = r.pick(words.slice(1));
    const others = Object.keys(FIRST_SOUNDS).filter(l => l !== target && SAME[target] !== l);
    const wrong = r
      .shuffle(others)
      .slice(0, state.child.calm ? 1 : 2)
      .map(l => r.pick(FIRST_SOUNDS[l]));
    return { target, anchor, answer, choices: r.shuffle([answer, ...wrong]), matched: false };
  },
  say: t =>
    `${t.target}, like ${label(t.anchor)}. Which one starts like ${label(t.anchor)}: ${t.choices
      .map(label)
      .join(', or ')}?`,
  model: t => `${cap(label(t.anchor))}, ${label(t.answer)}. They both start with ${t.target}.`,
  cue: t => `[data-act="pick"][data-arg="${t.answer}"]`,
  view(t, st) {
    return html`<div class="sounds">
      <div
        class="sound-home"
        data-drop="letter"
        role="group"
        aria-label="Letter ${t.target}, like ${label(t.anchor)}"
      >
        <b class="sound-letter">${t.target}</b>
        <span class="sound-pics">
          <span class="sound-pic">${picture(t.anchor)}<i>${label(t.anchor)}</i></span>
          ${t.matched
            ? html`<span class="sound-pic new">${picture(t.answer)}<i>${label(t.answer)}</i></span>`
            : html`<span class="sound-pic empty" aria-hidden="true">?</span>`}
        </span>
      </div>
      <div class="sound-choices">
        ${t.choices
          .filter(id => !(t.matched && id === t.answer))
          .map(
            id =>
              html`<button
                class="thing sound-choice ${st.wrongId === id ? 'nope' : ''}"
                data-act="pick"
                data-arg="${id}"
                data-drag="${id}"
                aria-label="${label(id)}"
              >
                ${picture(id)}<b>${label(id)}</b>
              </button>`
          )}
      </div>
    </div>`;
  },
  act: {
    pick(t, st, id) {
      if (t.matched) return;
      if (id !== t.answer) {
        st.wrongId = id;
        st.wrongSay = `${cap(label(id))} starts with ${id[0]}.`;
        return 'wrong';
      }
      t.matched = true;
      return 'right';
    }
  },
  drop(t, st, drag, drop) {
    return drop === 'letter' ? this.act.pick(t, st, drag) : undefined;
  },
  praise: t => `Yes! ${cap(label(t.anchor))}, ${label(t.answer)}. They both start with ${t.target}.`
};
