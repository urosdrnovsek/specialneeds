// Build it, step by step (ages 5–8): a picture plan shows four numbered steps for a raft, a tree house
// or a go-kart. The child adds each part to the build (tap it, or drag it onto the build) in the
// order of the plan. A part added too early does not fit and the build says why (“the sail needs the
// mast first”). When the last part is on, the raft sails, the tree house lights up, the kart rolls.
// Following a multi-step visual plan: planning and sequencing (executive function).
import { tr, localize } from '../../core/i18n.js';
import { html, raw } from '../../core/html.js';
import { picture, label } from '../../data/vocab.js';
import { pickTarget } from '../../engine/session.js';
import { rng } from '../../core/util.js';

const O = '#2b2118';
export const BUILDS = {
  raft: {
    name: 'raft',
    end: 'Off it sails!',
    steps: [
      { part: 'log', words: 'Lay the logs' },
      { part: 'rope', words: 'Tie them together', needs: 'The rope needs logs to tie together.' },
      { part: 'stick', words: 'Stand up the mast', needs: 'The mast needs a raft that is tied together.' },
      { part: 'sail', words: 'Hang the sail', needs: 'The sail needs the mast to hang on.' }
    ]
  },
  treehouse: {
    name: 'tree house',
    end: 'The tree house is ready. Lights on!',
    steps: [
      { part: 'wooden-board', words: 'Put in the floor' },
      { part: 'wall', words: 'Build the walls', needs: 'The walls need a floor to stand on.' },
      { part: 'toy-roof', words: 'Put on the roof', needs: 'The roof needs walls to sit on.' },
      {
        part: 'ladder',
        words: 'Lean the ladder',
        needs: 'Finish the house first, then lean the ladder up to it.'
      }
    ]
  },
  kart: {
    name: 'go-kart',
    end: 'Down the hill it rolls!',
    steps: [
      { part: 'wooden-board', words: 'Lay the base' },
      { part: 'wheel', words: 'Fix the wheels', needs: 'The wheels go under the base.' },
      { part: 'seat', words: 'Add the seat', needs: 'The kart needs wheels before the seat.' },
      {
        part: 'steering-wheel',
        words: 'Add the steering',
        needs: 'The steering goes on last, in front of the seat.'
      }
    ]
  }
};
localize(BUILDS, '*');
const EXTRAS = ['hammer', 'paintbrush', 'bucket', 'kite', 'pillow', 'umbrella'];

export const icon = `<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect y="44" width="64" height="20" fill="#5aa9d6"/><rect x="8" y="38" width="48" height="8" rx="4" fill="#b07a45" stroke="${O}" stroke-width="3"/><path d="M30 38V8" stroke="${O}" stroke-width="4"/><path d="M32 10L52 34H32Z" fill="#fff4d6" stroke="${O}" stroke-width="3" stroke-linejoin="round"/></svg>`;

// The build, drawn after `n` parts. Side view, everything resting on the water, the ground or a branch.
function buildArt(id, n, done) {
  let s = '';
  if (id === 'raft') {
    s += `<rect x="-400" y="128" width="1120" height="52" fill="#5aa9d6"/><path d="M-400 132Q-380 124 -360 132T-320 132T-280 132T-240 132T-200 132T-160 132T-120 132T-80 132T-40 132T0 132T40 132T80 132T120 132T160 132T200 132T240 132T280 132T320 132T360 132T400 132T440 132T480 132T520 132T560 132T600 132T640 132T680 132T720 132" fill="none" stroke="#e6f5ff" stroke-width="3"/>`;
    let r = '';
    if (n === 0)
      r += `<rect x="70" y="112" width="180" height="20" rx="10" fill="none" stroke="#2b2118" stroke-width="3" stroke-dasharray="8 7" opacity=".5"/>`;
    if (n >= 1)
      r += `<rect x="70" y="112" width="180" height="20" rx="10" fill="#b07a45" stroke="${O}" stroke-width="3"/><path d="M76 122H244" stroke="#8a5a2b" stroke-width="3"/>`;
    if (n >= 2)
      r += [100, 160, 220]
        .map(
          x =>
            `<path d="M${x} 110V134" stroke="#e4c27a" stroke-width="7"/><path d="M${x} 110V134" stroke="${O}" stroke-width="1.5" stroke-dasharray="3 3"/>`
        )
        .join('');
    if (n >= 3)
      r += `<rect x="156" y="30" width="8" height="82" fill="#8a5a2b" stroke="${O}" stroke-width="2.5"/>`;
    if (n >= 4)
      r += `<path d="M164 36L232 104H164Z" fill="#fff4d6" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><path d="M164 30L184 24L164 20" fill="#e2675b" stroke="${O}" stroke-width="2"/>`;
    s += `<g class="${done ? 'build-go' : ''}">${r}</g>`;
  } else if (id === 'treehouse') {
    s += `<rect x="-400" y="160" width="1120" height="20" fill="#8bc26a"/><rect x="146" y="40" width="28" height="122" fill="#8a5a2b" stroke="${O}" stroke-width="3"/><path d="M174 104Q200 100 214 112" fill="none" stroke="#8a5a2b" stroke-width="9" stroke-linecap="round"/><path d="M146 104Q120 100 106 112" fill="none" stroke="#8a5a2b" stroke-width="9" stroke-linecap="round"/><ellipse cx="160" cy="34" rx="96" ry="30" fill="#5fae55" stroke="${O}" stroke-width="3"/>`;
    if (n === 0)
      s += `<rect x="96" y="104" width="128" height="10" fill="none" stroke="${O}" stroke-width="3" stroke-dasharray="8 7" opacity=".5"/>`;
    if (n >= 1)
      s += `<rect x="96" y="104" width="128" height="10" rx="2" fill="#c8935a" stroke="${O}" stroke-width="3"/>`;
    if (n >= 2)
      s += `<rect x="106" y="64" width="108" height="40" fill="#e6b877" stroke="${O}" stroke-width="3"/><rect x="${done ? 120 : 120}" y="74" width="24" height="20" fill="${done ? '#ffe27a' : '#9ccbe6'}" stroke="${O}" stroke-width="2.5"/><rect x="172" y="76" width="22" height="28" fill="#8a5a2b" stroke="${O}" stroke-width="2.5"/>`;
    if (n >= 3)
      s += `<path d="M98 64L160 36L222 64Z" fill="#d9644e" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>`;
    if (n >= 4)
      s += `<g stroke="${O}" stroke-width="3"><path d="M70 160L98 106M88 160L114 112" stroke="#8a5a2b" stroke-width="5"/><path d="M76 148H94M82 136H100M88 124H106"/></g>`;
  } else {
    s += `<path d="M-400 117.5L720 208.5V240H-400Z" fill="#8bc26a"/><path d="M-400 117.5L720 208.5" stroke="${O}" stroke-width="2.5"/>`;
    // Inside the tilted group the slope is level at y 163. The base rests on two blocks until the
    // wheels go on, then sits on the wheel axles.
    let k = '';
    if (n < 2)
      k += `<rect x="96" y="147" width="20" height="16" fill="#9a8f7e" stroke="${O}" stroke-width="2.5"/><rect x="190" y="147" width="20" height="16" fill="#9a8f7e" stroke="${O}" stroke-width="2.5"/>`;
    let b = '';
    if (n === 0)
      b += `<rect x="80" y="126" width="150" height="10" fill="none" stroke="${O}" stroke-width="3" stroke-dasharray="8 7" opacity=".5"/>`;
    if (n >= 1)
      b += `<rect x="80" y="126" width="150" height="10" rx="3" fill="#c8935a" stroke="${O}" stroke-width="3"/>`;
    if (n >= 2)
      b += `<circle cx="104" cy="148" r="15" fill="#3b3b3b" stroke="${O}" stroke-width="3"/><circle cx="104" cy="148" r="5" fill="#ccc"/><circle cx="206" cy="148" r="15" fill="#3b3b3b" stroke="${O}" stroke-width="3"/><circle cx="206" cy="148" r="5" fill="#ccc"/>`;
    if (n >= 3)
      b += `<path d="M170 126V100Q170 94 176 94H186V126Z" fill="#e2675b" stroke="${O}" stroke-width="3"/>`;
    if (n >= 4)
      b += `<path d="M118 126L132 102" stroke="${O}" stroke-width="5"/><ellipse cx="134" cy="99" rx="6" ry="11" fill="none" stroke="${O}" stroke-width="4" transform="rotate(30 134 99)"/>`;
    k += `<g transform="translate(0 ${n < 2 ? 11 : 0})"><g class="${done ? 'build-roll' : ''}">${b}</g></g>`;
    k = `<g transform="rotate(4.6 160 150)">${k}</g>`;
    s += k;
  }
  return `<svg viewBox="0 0 320 180" class="build-art" aria-hidden="true">${s}</svg>`;
}

export default {
  id: 'raft',
  icon,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const b = BUILDS[target] || BUILDS.raft;
    const r = rng(seed + round * 29);
    const parts = b.steps.map(s => s.part);
    const extras = r.shuffle(EXTRAS.filter(x => !parts.includes(x))).slice(0, 2);
    return { target, name: b.name, end: b.end, steps: b.steps, tray: r.shuffle([...parts, ...extras]), n: 0 };
  },
  say: t =>
    t.n
      ? tr`Step ${t.n + 1}: what does the plan say now?`
      : tr`Let’s build a ${t.name}! Follow the plan: step 1, 2, 3, 4.`,
  model: t => tr`Step ${t.n + 1}: ${t.steps[t.n].words}. Use the ${label(t.steps[t.n].part)}.`,
  cue: t => `[data-act="part"][data-arg="${t.steps[t.n]?.part}"]`,
  view(t, st) {
    const done = t.n >= t.steps.length;
    return html`<div class="raft">
      <ol class="raft-plan" aria-label="${tr`The plan`}">
        ${t.steps.map(
          (s, i) =>
            html`<li class="${i < t.n ? 'done' : ''} ${i === t.n ? 'now' : ''}">
              <b class="raft-num">${i < t.n ? '✔' : i + 1}</b>${picture(s.part)}<span>${s.words}</span>
            </li>`
        )}
      </ol>
      <div
        class="raft-build ${done ? 'finished' : ''}"
        data-drop="build"
        role="img"
        aria-label="${tr`The ${t.name}, ${t.n} of ${t.steps.length} steps done`}"
      >
        ${raw(buildArt(t.target, t.n, done))}
      </div>
      <div class="raft-tray" role="group" aria-label="${tr`Parts`}">
        ${t.tray
          .filter(p => !t.steps.slice(0, t.n).some(s => s.part === p))
          .map(
            p =>
              html`<button
                class="thing raft-part ${st.wrongId === p ? 'nope' : ''}"
                data-act="part"
                data-arg="${p}"
                data-drag="${p}"
                ${done ? 'disabled' : ''}
                aria-label="${label(p)}"
              >
                ${picture(p)}
              </button>`
          )}
      </div>
    </div>`;
  },
  act: {
    part(t, st, p) {
      if (t.n >= t.steps.length) return;
      const step = t.steps[t.n];
      if (p !== step.part) {
        st.wrongId = p;
        const later = t.steps.find(s => s.part === p);
        st.wrongSay = later
          ? later.needs || tr('Not yet.')
          : tr`We don’t need the ${label(p)} for the ${t.name}.`;
        return 'wrong';
      }
      t.n++;
      if (t.n === t.steps.length) {
        st.sayNow = t.end;
        return 'right';
      }
      st.sayNow = tr`${step.words}: done!`;
      return 'step';
    }
  },
  drop(t, st, drag, drop) {
    return drop === 'build' ? this.act.part(t, st, drag) : undefined;
  },
  praise: t => tr`You followed the plan and built the ${t.name}.`,
  linger: () => 1400
};
