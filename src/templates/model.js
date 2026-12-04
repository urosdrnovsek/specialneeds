// Watch and do: Teddy shows an everyday routine one step at a time (wash hands, brush teeth, get
// ready to go out, set the table). The child watches each step, then does the routine for real and
// puts each step card in the "Done" row after doing it, in the order Teddy showed. Video modelling is
// an established practice for autistic children; this is a picture-by-picture model, not a video.
// The app cannot see the child do the steps: the grown-up watches.
import { html, raw } from '../core/html.js';
import { picture } from '../data/vocab.js';
import { pickTarget } from '../engine/session.js';
import { rng } from '../core/util.js';
import { teddy, ICONS } from '../art/scenes.js';

export const SHOWS = {
  wash: {
    name: 'Wash your hands',
    steps: [
      ['tap', 'Turn on the tap and wet your hands'],
      ['soap', 'Put on some soap'],
      ['sponge', 'Rub your hands, front and back'],
      ['sink', 'Rinse off the bubbles'],
      ['towel', 'Dry your hands on the towel']
    ]
  },
  teeth: {
    name: 'Brush your teeth',
    steps: [
      ['toothpaste', 'Put toothpaste on the brush'],
      ['toothbrush', 'Brush the top teeth'],
      ['toothbrush', 'Brush the bottom teeth'],
      ['cup', 'Rinse with water and spit']
    ]
  },
  out: {
    name: 'Get ready to go out',
    steps: [
      ['shoe', 'Put on your shoes'],
      ['coat', 'Put on your coat'],
      ['hat', 'Put on your hat'],
      ['backpack', 'Pick up your bag']
    ]
  },
  table: {
    name: 'Set the table',
    steps: [
      ['plate', 'Put a plate on the table'],
      ['fork', 'Put the fork next to the plate'],
      ['spoon', 'Put the spoon next to it'],
      ['cup', 'Put a cup by the plate']
    ]
  }
};

export default {
  id: 'model',
  icon: ICONS.model,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const r = rng(seed + round * 89);
    const show = SHOWS[target] || SHOWS.wash;
    let order = show.steps.map((_, i) => i);
    for (let k = 0; k < 6 && order.every((v, i) => v === i); k++) order = r.shuffle(order);
    return { target, show, phase: 'watch', seen: 0, done: [], order };
  },
  say(t) {
    const steps = t.show.steps;
    if (t.phase === 'watch') return `Watch Teddy: ${t.show.name}. Step ${t.seen + 1}: ${steps[t.seen][1]}.`;
    return t.done.length
      ? 'What did you do next? Do it, then put the card in the Done row.'
      : `Now you do it for real! Do the first step, then put its card in the Done row.`;
  },
  model: t =>
    t.phase === 'watch'
      ? 'Tap “Next step” to watch the next one.'
      : `Next: ${t.show.steps[t.done.length]?.[1] || ''}.`,
  cue: t => (t.phase === 'watch' ? '[data-act="next"]' : `[data-act="did"][data-arg="${t.done.length}"]`),
  view(t, st) {
    const steps = t.show.steps;
    if (t.phase === 'watch') {
      const [id, words] = steps[t.seen];
      return html`<div class="model">
        <p class="model-title"><b>${t.show.name}</b> · Teddy shows you</p>
        <div class="model-stage">
          <span class="model-teddy">${raw(teddy())}</span>
          <div class="model-step">
            <span class="model-num">Step ${t.seen + 1} of ${steps.length}</span>
            <span class="model-pic">${picture(id)}</span>
            <b>${words}</b>
          </div>
        </div>
        <div class="model-dots" aria-hidden="true">
          ${steps.map((_, i) => html`<span class="${i <= t.seen ? 'on' : ''}"></span>`)}
        </div>
        <button class="big-btn go" data-act="next">
          ${t.seen < steps.length - 1 ? '▶ Next step' : '✔ Now my turn'}
        </button>
      </div>`;
    }
    return html`<div class="model">
      <p class="model-title"><b>${t.show.name}</b> · Your turn: do it for real</p>
      <ol class="model-done" data-drop="done" aria-label="Done">
        ${steps.map(
          ([id, words], i) =>
            html`<li class="${i < t.done.length ? 'filled' : ''} ${i === t.done.length ? 'next' : ''}">
              <span class="move-num">${i + 1}</span>
              ${i < t.done.length
                ? html`${picture(id)}<span>${words}</span><i aria-hidden="true">✔</i>`
                : html`<span class="slot-empty" aria-hidden="true">?</span>`}
            </li>`
        )}
      </ol>
      <div class="model-cards">
        ${t.order
          .filter(i => !t.done.includes(i))
          .map(
            i =>
              html`<button
                class="model-card ${st.wrongId === String(i) ? 'nope' : ''}"
                data-act="did"
                data-arg="${i}"
                data-drag="${i}"
              >
                ${picture(steps[i][0])}<span>${steps[i][1]}</span>
              </button>`
          )}
      </div>
    </div>`;
  },
  act: {
    next(t) {
      if (t.phase !== 'watch') return;
      if (t.seen < t.show.steps.length - 1) {
        t.seen++;
        return 'say';
      }
      t.phase = 'do';
      return 'say';
    },
    did(t, st, arg) {
      if (t.phase !== 'do') return;
      const i = Number(arg);
      if (i !== t.done.length) {
        st.wrongId = arg;
        st.wrongSay = `Teddy did “${t.show.steps[t.done.length][1]}” first.`;
        return 'wrong';
      }
      t.done.push(i);
      if (t.done.length === t.show.steps.length) return 'right';
      st.sayNow = `Done: ${t.show.steps[i][1]}.`;
      return 'step';
    }
  },
  drop(t, st, drag, drop) {
    return drop === 'done' ? this.act.did(t, st, drag) : undefined;
  },
  praise: t => `You did it, just like Teddy: ${t.show.name.toLowerCase()}!`
};
