// I spy: things sit around a room. Teddy gives a clue ("something we drink from"); the child finds it.
import { tr } from '../core/i18n.js';
import { html, raw } from '../core/html.js';
import { picture, label } from '../data/vocab.js';
import { pickTarget } from '../engine/session.js';
import { targetsFor } from '../data/goals.js';
import { rng } from '../core/util.js';
import { roomScene, ROOM_SPOTS, ICONS } from '../art/scenes.js';
import { bandStep } from '../core/age.js';

export default {
  id: 'spy',
  icon: ICONS.spy,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const r = rng(seed + round * 37),
      n = state.child.calm ? 3 : Math.min(ROOM_SPOTS.length, 5 + bandStep(state.child));
    const things = r.shuffle([
      target,
      ...r
        .shuffle(targetsFor(goal, entry, state.child).filter(t => t !== target && goal.clues[t]))
        .slice(0, n - 1)
    ]);
    const spots = r.shuffle(ROOM_SPOTS.map((_, i) => i)).slice(0, things.length);
    return {
      target,
      clue: goal.clues[target] || tr('is here'),
      things: things.map((id, i) => ({ id, spot: ROOM_SPOTS[spots[i]] })),
      found: false
    };
  },
  say: t => tr`I spy something that ${t.clue}.`,
  model: t => tr`It is the ${label(t.target)}. The ${label(t.target)} ${t.clue}.`,
  cue: t => `[data-act="spy"][data-arg="${t.target}"]`,
  view(t, st) {
    return html`<div class="spy">
      <div class="spy-clue" data-drop="clue">
        <span class="spy-glass" aria-hidden="true">🔍</span
        ><span>${tr`I spy something that ${html`<b>${t.clue}</b>`}`}.</span>
        ${st.level >= 3 && !t.found ? html`<span class="clue-pic">${picture(t.target)}</span>` : ''}
        ${t.found
          ? html`<span class="spy-answer"
              ><span class="clue-pic">${picture(t.target)}</span><b>${label(t.target)}</b></span
            >`
          : ''}
      </div>
      <div class="spy-room">
        ${raw(roomScene)}
        ${t.things.map(({ id, spot }) => {
          const w = ((spot.w * 1.3) / 600) * 100;
          return html`<button
            class="spy-thing ${st.wrongId === id ? 'nope' : ''} ${t.found && id === t.target ? 'found' : ''}"
            style="left:${(spot.x / 600) * 100 - w / 2}%;bottom:${100 - (spot.y / 380) * 100}%;width:${w}%"
            data-act="spy"
            data-arg="${id}"
            data-drag="${id}"
            aria-label="${label(id)}"
          >
            ${picture(id)}
          </button>`;
        })}
      </div>
    </div>`;
  },
  act: {
    spy(t, st, id) {
      if (t.found) return;
      if (id !== t.target) {
        st.wrongId = id;
        st.wrongSay = tr`That is the ${label(id)}. I spy something that ${t.clue}.`;
        return 'wrong';
      }
      t.found = true;
      return 'right';
    }
  },
  drop(t, st, drag, drop) {
    return drop === 'clue' ? this.act.spy(t, st, drag) : undefined;
  },
  praise: t => tr`Yes! The ${label(t.target)} is something that ${t.clue}.`
};
