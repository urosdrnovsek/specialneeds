// Ask Teddy: build a request on a talking board, like an AAC device. "I want" + a thing, then Speak.
// Any thing the child asks for is right: Teddy gives it, and it is theirs to play with.
// "more" variant: Teddy builds a tower and waits; asking "more" adds the next block.
import { html, raw } from '../core/html.js';
import { picture, label } from '../data/vocab.js';
import { targetsFor } from '../data/goals.js';
import { rng } from '../core/util.js';
import { teddy, ICONS } from '../art/scenes.js';

const coreIcon = more =>
  more
    ? `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M10 40Q10 24 24 24H40Q54 24 54 40" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round"/><path d="M22 34L32 44L42 34" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" transform="rotate(180 32 39)"/></svg>`
    : `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="20" cy="18" r="9" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="3"/><path d="M8 52Q8 32 20 32Q30 32 32 40L50 34" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M46 28L54 34L46 40" fill="none" stroke="#2e3a3f" stroke-width="4" stroke-linecap="round"/></svg>`;

export default {
  id: 'ask',
  icon: ICONS.ask,
  make({ goal, state, entry, round, seed, activity }) {
    const more = goal.variant === 'more',
      all = targetsFor(goal, entry, state.child),
      r = rng(seed + round * 41);
    if (more) {
      activity.thing ||= all[Math.floor(seed / 7) % all.length];
      return { more, target: activity.thing, things: [activity.thing], strip: [] };
    }
    const n = state.child.calm ? Math.min(2, goal.choices) : goal.choices;
    return { more, target: null, things: r.shuffle(all).slice(0, n), strip: [] };
  },
  say: t =>
    t.more
      ? `Teddy stopped. Ask for more ${label(t.target)}s!`
      : 'What do you want? Tell Teddy with the board.',
  model: t => (t.more ? 'More. I want more.' : `I want … ${label(t.things[0])}.`),
  cue(t) {
    const hasCore = t.strip.some(x => x.core);
    if (!hasCore) return '[data-act="core"]';
    if (!t.more && !t.strip.some(x => !x.core)) return `[data-act="thing"]`;
    return '[data-act="speak"]';
  },
  view(t, st, activity) {
    const core = t.more ? 'more' : 'I want';
    const tower = t.more ? activity.bag : [];
    return html`<div class="ask">
      <div class="ask-teddy">
        <div class="teddy-wrap ${st.giving ? 'giving' : ''}">${raw(teddy())}</div>
        ${t.more
          ? html`<div class="tower" role="group" aria-label="${tower.length} in the tower">
              ${tower.map((id, i) => html`<span class="tower-block" style="--i:${i}">${picture(id)}</span>`)}
            </div>`
          : html`<div class="my-things" role="group" aria-label="Things Teddy gave you">
              ${activity.bag.map(id => html`<span class="my-thing">${picture(id)}</span>`)}
            </div>`}
      </div>
      <div class="ask-board">
        <div class="strip" role="group" data-drop="strip" aria-live="polite" aria-label="Your sentence">
          ${t.strip.length
            ? t.strip.map(
                x =>
                  html`<span class="strip-card ${x.core ? 'core' : ''}"
                    >${x.core ? raw(coreIcon(t.more)) : picture(x.id)}<b
                      >${x.core ? core : label(x.id)}</b
                    ></span
                  >`
              )
            : html`<span class="strip-empty">Tap the cards to make a sentence</span>`}
          <button
            class="speak"
            data-act="speak"
            aria-label="Speak the sentence"
            ${t.strip.length ? '' : 'disabled'}
          >
            🔊
          </button>
          ${t.strip.length
            ? html`<button class="clear" data-act="clear" aria-label="Clear the sentence">✕</button>`
            : ''}
        </div>
        <div class="board">
          <button class="aac core" data-act="core" data-drag="core">
            ${raw(coreIcon(t.more))}<b>${core}</b>
          </button>
          ${t.more
            ? ''
            : t.things.map(
                id =>
                  html`<button class="aac" data-act="thing" data-arg="${id}" data-drag="${id}">
                    ${picture(id)}<b>${label(id)}</b>
                  </button>`
              )}
        </div>
      </div>
    </div>`;
  },
  act: {
    core(t, st) {
      if (!t.strip.some(x => x.core)) t.strip.unshift({ core: true });
      return t.more ? this.speak(t, st) : 'step';
    },
    thing(t, st, id) {
      // One thing per request: a new choice replaces the old one.
      t.strip = [...t.strip.filter(x => x.core), { id }];
      return 'step';
    },
    clear(t) {
      t.strip = [];
      return 'step';
    },
    speak(t, st) {
      const hasCore = t.strip.some(x => x.core),
        thing = t.strip.find(x => !x.core)?.id;
      const words = [hasCore ? (t.more ? 'more' : 'I want') : '', thing ? label(thing) : '']
        .filter(Boolean)
        .join(' ');
      st.sayNow = words ? `${words[0].toUpperCase()}${words.slice(1)}.` : '';
      if (t.more ? hasCore : hasCore && thing) {
        if (!t.more) t.target = thing;
        st.giving = true;
        return 'right';
      }
      // Only half a sentence: say it, then show what is missing. Not a mistake.
      st.level = Math.max(st.level, 1);
      return 'step';
    }
  },
  drop(t, st, drag, drop) {
    if (drop !== 'strip') return;
    return drag === 'core' ? this.act.core(t, st) : this.act.thing(t, st, drag);
  },
  after(t, st, activity) {
    activity.bag.push(t.target);
  },
  praise: t =>
    t.more ? `Here are more ${label(t.target)}s!` : `You want the ${label(t.target)}. Here you are!`
};
