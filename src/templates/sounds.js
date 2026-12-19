// Sound match: hearing the first sound of a word, with the letter in sight ("s, like sun. Find the
// others that start like sun"). Phonemic awareness taught together with letters helps early reading. Every word
// here starts with the plain sound of its letter (no "sh", "ch" or silent letters), and the pictures are
// named aloud so the child knows which word each one is. Drag the picture to the letter, or tap it.
import { tr } from '../core/i18n.js';
import { html } from '../core/html.js';
import { kept, keptTick } from '../engine/keep.js';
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
  // A sound hunt: the letter's sack shows one picture that starts with the sound (s, like sun). Find
  // every other picture that starts the same way and put it in the sack. Later rounds have more to find.
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const r = rng(seed + round * 61);
    const words = FIRST_SOUNDS[target] || FIRST_SOUNDS.s;
    const anchor = words[0];
    const calm = state.child.calm;
    const level = Math.min(round, 2);
    const answers = r.shuffle(words.slice(1)).slice(0, calm ? 2 : 2 + level);
    const others = Object.keys(FIRST_SOUNDS).filter(l => l !== target && SAME[target] !== l);
    const wrong = r
      .shuffle(others)
      .slice(0, calm ? 2 : 3 + level)
      .map(l => r.pick(FIRST_SOUNDS[l]));
    return { target, anchor, answers, choices: r.shuffle([...answers, ...wrong]), found: [] };
  },
  say: t =>
    t.found.length
      ? tr`${t.answers.length - t.found.length} more!`
      : tr`${t.target}, like ${label(t.anchor)}. Find ${t.answers.length} more that start with ${t.target}.`,
  model: t => {
    const next = t.answers.find(a => !t.found.includes(a));
    return tr`${cap(label(t.anchor))}, ${label(next)}. They both start with ${t.target}.`;
  },
  cue: t => `[data-act="pick"][data-arg="${t.answers.find(a => !t.found.includes(a))}"]`,
  view(t, st) {
    return html`<div class="sounds hunt-sounds">
      <div
        class="sound-home"
        data-drop="letter"
        role="group"
        aria-label="${tr`Letter ${t.target}, like ${label(t.anchor)}. ${t.found.length} of ${
          t.answers.length
        } found.`}"
      >
        <b class="sound-letter">${t.target}</b>
        <span class="sound-pics">
          <span class="sound-pic">${picture(t.anchor)}<i>${label(t.anchor)}</i></span>
          ${t.answers.map((_, i) =>
            t.found[i]
              ? html`<span class="sound-pic new">${picture(t.found[i])}<i>${label(t.found[i])}</i></span>`
              : html`<span class="sound-pic empty" aria-hidden="true">?</span>`
          )}
        </span>
      </div>
      <div class="sound-choices">
        ${t.choices.map(
          id =>
            html`<button
              ${kept(t.found.includes(id), 'card')}
              class="thing sound-choice ${st.wrongId === id ? 'nope' : ''}"
              data-act="pick"
              data-arg="${id}"
              data-drag="${id}"
              aria-label="${label(id)}"
            >
              ${picture(id)}<b>${label(id)}</b> ${keptTick(t.found.includes(id))}
            </button>`
        )}
      </div>
    </div>`;
  },
  act: {
    pick(t, st, id) {
      if (t.found.length === t.answers.length || t.found.includes(id)) return;
      if (!t.answers.includes(id)) {
        st.wrongId = id;
        st.wrongSay = tr`${cap(label(id))} starts with ${id[0]}.`;
        return 'wrong';
      }
      t.found.push(id);
      if (t.found.length === t.answers.length) return 'right';
      st.sayNow = `${cap(label(id))}!`;
      return 'step';
    }
  },
  drop(t, st, drag, drop) {
    return drop === 'letter' ? this.act.pick(t, st, drag) : undefined;
  },
  praise: t =>
    tr`You found them all! ${[t.anchor, ...t.answers].map(label).join(', ')}: they all start with ${t.target}.`
};
