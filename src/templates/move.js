// Plan it, do it: a real movement task (throw a beanbag into a box, stand on one foot, jump, catch,
// do up a coat) practised the way task-oriented therapy for coordination difficulties does it:
// Goal, Plan, Do, Check. The child builds the plan from step cards (drag or tap, in order), then does
// the movement for real away from the screen, step by step, saying each step. Then they check: did
// it work? If it was tricky they change the plan (stand closer, hold a chair) and try again.
// The app cannot see the movement: "I did it" is the child's own check, never a measurement.
import { tr, localize } from '../core/i18n.js';
import { html, raw } from '../core/html.js';
import { kept, keptTick } from '../engine/keep.js';
import { pickTarget } from '../engine/session.js';
import { rng } from '../core/util.js';
import { ICONS } from '../art/scenes.js';
import { arm, legs, paw, pic, stage, OUT_LINE } from '../art/actor.js';

export const MOVES = {
  throw: {
    name: 'Throw into the box',
    goal: 'Throw a beanbag into a box.',
    props: ['beanbag', 'box'],
    steps: [
      ['👀', 'Look at the box'],
      ['💪', 'Swing your arm back'],
      ['🎯', 'Throw, and point at the box']
    ],
    tips: [
      ['👣', 'Stand closer to the box'],
      ['📦', 'Use a bigger box']
    ]
  },
  balance: {
    name: 'Stand on one foot',
    goal: 'Stand on one foot and count to 5.',
    props: [],
    steps: [
      ['👀', 'Look at one spot'],
      ['✋', 'Put your arms out'],
      ['🦶', 'Lift one foot and count']
    ],
    tips: [
      ['🪑', 'Hold the back of a chair'],
      ['3️⃣', 'Count to 3 first']
    ]
  },
  jump: {
    name: 'Jump over the rope',
    goal: 'Jump over a rope on the floor, feet together.',
    props: ['rope'],
    steps: [
      ['🦶', 'Feet together'],
      ['🔽', 'Bend your knees, arms back'],
      ['🙌', 'Swing your arms and jump'],
      ['🪶', 'Land softly, knees bent']
    ],
    tips: [
      ['🤝', 'Hold a grown-up’s hand'],
      ['〰️', 'Jump over a line first']
    ]
  },
  catch: {
    name: 'Catch a ball',
    goal: 'Catch a soft ball that a grown-up throws.',
    props: ['ball'],
    steps: [
      ['👐', 'Hands out, ready'],
      ['👀', 'Watch the ball'],
      ['🤗', 'Squeeze it to your tummy']
    ],
    tips: [
      ['🎈', 'Use a big, soft ball'],
      ['👣', 'Stand closer together']
    ]
  },
  coat: {
    name: 'Zip up a coat',
    goal: 'Put on your coat and zip it up.',
    props: ['coat'],
    steps: [
      ['🧥', 'Arms in the sleeves'],
      ['🔗', 'Push the zip ends together'],
      ['⬆️', 'Hold the bottom, pull the zip up']
    ],
    tips: [
      ['🪑', 'Sit down to do it'],
      ['🪞', 'Watch in a mirror']
    ]
  }
};
localize(MOVES, '*');

// Teddy shows each step of the move. Scene units: Teddy stands at 0-140, the floor is at y 196.
const look = (x, y) =>
  `<path class="t-look" d="M82 54L${x} ${y}" stroke="#7aa6c9" stroke-width="2.5" stroke-dasharray="5 6" stroke-linecap="round" fill="none"/>`;
const fly = (id, [x0, y0], [x, y], size, lift = 40) =>
  `<g class="t-fly" style="--dx:${Math.round(x0 - x)}px;--dy:${Math.round(y0 - y)}px;--lift:${-lift}px">${pic(id, x - size / 2, y - size / 2, size)}</g>`;
// The open box for the throw, in two layers so the beanbag lands inside it: the back (open flaps,
// the dark inside and the right side) is behind the beanbag, the front panel in front of it.
const BOX_BACK = `<path d="M180 156H224L221 141H184Z" fill="#c08850" stroke="${OUT_LINE}" stroke-width="2.5" stroke-linejoin="round"/><path d="M170 164L180 156L171 145L161 152Z" fill="#c08850" stroke="${OUT_LINE}" stroke-width="2.5" stroke-linejoin="round"/><path d="M170 164L180 156H224L214 164Z" fill="#6e4a2a" stroke="${OUT_LINE}" stroke-width="2.5" stroke-linejoin="round"/><path d="M214 164L224 156V188L214 196Z" fill="#c08850" stroke="${OUT_LINE}" stroke-width="2.5" stroke-linejoin="round"/>`;
const BOX_FRONT = `<rect x="170" y="164" width="44" height="32" fill="#d9a066" stroke="${OUT_LINE}" stroke-width="2.5" stroke-linejoin="round"/><path d="M192 166V194" stroke="#b37a3e" stroke-width="2"/>`;
const ROPE = `<path d="M110 193q5 -5 10 0t10 0t10 0" fill="none" stroke="#d9534f" stroke-width="5" stroke-linecap="round"/>`;
const COAT = '#3f8f5f';
const coat = (open, zip) =>
  open
    ? `<path d="M38 98Q54 92 62 92L60 158H32Z" fill="${COAT}" stroke="${OUT_LINE}" stroke-width="2.5"/><path d="M102 98Q86 92 78 92L80 158H108Z" fill="${COAT}" stroke="${OUT_LINE}" stroke-width="2.5"/>`
    : `<path d="M38 98Q70 86 102 98L108 158H32Z" fill="${COAT}" stroke="${OUT_LINE}" stroke-width="2.5"/><path class="${zip ? 't-zip' : ''}" d="M70 156V92" stroke="#d9e3e8" stroke-width="3" stroke-dasharray="3 2"/>`;

export const SHOW = {
  throw: [
    () => ({ arms: arm('l') + arm('r', 0, { hold: 'beanbag', size: 30 }), back: look(196, 160) }),
    () => ({ arms: arm('l') + arm('r', -160, { hold: 'beanbag', size: 30 }) }),
    () => ({
      arms: arm('l') + arm('r', -78, { from: -160 }),
      back: fly('beanbag', paw('r', -160), [194, 163], 26, 60)
    })
  ],
  balance: [
    () => ({
      arms: arm('l') + arm('r'),
      back: `<circle cx="214" cy="40" r="9" fill="#ffc93c"/>` + look(206, 42)
    }),
    () => ({ arms: arm('l', -80) + arm('r', -80) }),
    () => ({
      arms: arm('l', -80) + arm('r', -80),
      legs: legs({ lift: 32 }),
      front: [1, 2, 3, 4, 5]
        .map(
          n =>
            `<text class="t-count" style="--i:${n}" x="${140 + n * 16}" y="40" font-size="18" font-weight="800" fill="#3f8f5f">${n}</text>`
        )
        .join('')
    })
  ],
  jump: [
    () => ({ arms: arm('l') + arm('r'), legs: legs({ close: 4 }), back: ROPE }),
    () => ({ arms: arm('l', -35) + arm('r', -35), legs: legs({ close: 4 }), back: ROPE, cls: 'crouch' }),
    () => ({ arms: arm('l', -125) + arm('r', -125), legs: legs({ close: 4 }), back: ROPE, cls: 'jump' }),
    () => ({ arms: arm('l', -35) + arm('r', -35), legs: legs({ close: 4 }), back: ROPE, cls: 'landed' })
  ],
  catch: [
    () => ({ arms: arm('l', 45) + arm('r', 45) }),
    () => ({
      arms: arm('l', 45) + arm('r', 45),
      back: look(206, 64),
      front: fly('ball', [224, 40], [70, 112], 30, 30)
    }),
    () => ({ arms: arm('l', 59) + arm('r', 59), holding: pic('ball', 54, 104, 32) })
  ],
  coat: [
    () => ({ arms: arm('l', 0, { sleeve: COAT }) + arm('r', 0, { sleeve: COAT }), wear: coat(true) }),
    () => ({ arms: arm('l', 59, { sleeve: COAT }) + arm('r', 59, { sleeve: COAT }), wear: coat(false) }),
    () => ({
      arms: arm('l', 59, { sleeve: COAT }) + arm('r', 125, { sleeve: COAT, from: 59 }),
      wear: coat(false, true)
    })
  ]
};

/** Teddy showing step `i` of a move (the step being planned or done now). */
export function moveActor(target, i) {
  const steps = SHOW[target] || SHOW.throw;
  // Before the plan has a step, Teddy just stands ready (holding the beanbag for the throw).
  const spec =
    i < 0
      ? { arms: arm('l') + arm('r', 0, target === 'throw' ? { hold: 'beanbag', size: 30 } : {}) }
      : steps[Math.min(steps.length - 1, i)]();
  const box = target === 'throw';
  return stage({
    ...spec,
    back: (box ? BOX_BACK : '') + (spec.back || ''),
    front: (spec.front || '') + (box ? BOX_FRONT : ''),
    cls: spec.cls || ''
  });
}

export default {
  id: 'move',
  icon: ICONS.move,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const r = rng(seed + round * 73);
    const m = MOVES[target] || MOVES.throw;
    let order = m.steps.map((_, i) => i);
    for (let k = 0; k < 6 && order.every((v, i) => v === i); k++) order = r.shuffle(order);
    return {
      target,
      m,
      order,
      plan: [], // step indexes placed in the plan so far
      tips: [], // tips added after a tricky try
      phase: 'plan', // plan → do → check (→ tip → do …)
      doing: 0, // the step being done for real
      tries: 0
    };
  },
  say(t) {
    if (t.phase === 'plan')
      return t.plan.length ? tr('What comes next in the plan?') : tr`${t.m.goal} What do we do first?`;
    if (t.phase === 'do') return tr`Your turn: ${stepList(t)[t.doing]}.`;
    if (t.phase === 'check') return tr('Did it work?');
    return tr('What could make it easier?');
  },
  model(t) {
    if (t.phase === 'plan') return tr`First: ${t.m.steps[t.plan.length]?.[1] || ''}.`;
    if (t.phase === 'do') return tr`${stepList(t)[t.doing]}. Then tap Done.`;
    if (t.phase === 'check') return tr('Tap how it went.');
    return tr`Try this: ${t.m.tips.find(x => !t.tips.includes(x[1]))?.[1] || ''}.`;
  },
  cue(t) {
    if (t.phase === 'plan') return `[data-act="card"][data-arg="${t.plan.length}"]`;
    if (t.phase === 'do') return '[data-act="did"]';
    if (t.phase === 'check') return '[data-act="worked"]';
    const i = t.m.tips.findIndex(x => !t.tips.includes(x[1]));
    return `[data-act="tip"][data-arg="${Math.max(0, i)}"]`;
  },
  view(t, st) {
    const steps = stepList(t, true);
    return html`<div class="move">
      <div class="move-goal ${t.reached ? 'reached' : ''}">
        <span class="move-teddy actor-wrap" data-step="${t.phase}-${shownStep(t)}-${t.tries}"
          >${raw(moveActor(t.target, shownStep(t)))}</span
        >
        <p><b>${tr`Goal:`}</b> ${t.m.goal}</p>
        ${t.reached ? html`<span class="move-stamp">${tr`✓ I did it!`}</span>` : ''}
      </div>
      <div class="move-steps">
        <span class="move-phases" aria-label="${tr`Goal, plan, do, check`}">
          ${[tr('Goal'), tr('Plan'), tr('Do'), tr('Check')].map(
            (p, i) =>
              html`<b
                class="${!t.reached && i === { plan: 1, do: 2, check: 3, tip: 3 }[t.phase]
                  ? 'now'
                  : ''} ${t.reached || i < { plan: 1, do: 2, check: 3, tip: 3 }[t.phase] ? 'past' : ''}"
                >${p}</b
              >`
          )}
        </span>
        <ol class="move-plan" ${t.phase === 'tip' ? html`data-drop="plan"` : ''} aria-label="${tr`My plan`}">
          ${t.phase === 'plan'
            ? t.m.steps.map(
                ([icon, words], i) =>
                  html`<li
                    class="move-slot ${i < t.plan.length ? 'filled' : ''} ${i === t.plan.length
                      ? 'next'
                      : ''}"
                    ${i === t.plan.length ? html`data-drop="slot"` : ''}
                  >
                    <span class="move-num">${i + 1}</span>
                    ${i < t.plan.length
                      ? html`<span class="move-icon" aria-hidden="true">${icon}</span>${words}`
                      : html`<span class="slot-empty" aria-hidden="true">?</span>`}
                  </li>`
              )
            : steps.map(
                ([icon, words, tip], i) =>
                  html`<li
                    class="move-slot filled ${tip ? 'tip' : ''} ${t.phase === 'do' && i === t.doing
                      ? 'doing'
                      : ''} ${t.phase === 'do' && i < t.doing ? 'did' : ''}"
                  >
                    <span class="move-num">${i + 1}</span
                    ><span class="move-icon" aria-hidden="true">${icon}</span>${words}
                  </li>`
              )}
        </ol>
      </div>
      <div class="move-act">
        ${t.phase === 'plan'
          ? t.order.map(
              i =>
                html`<button
                  ${kept(t.plan.includes(i), 'card')}
                  class="move-card ${st.wrongId === String(i) ? 'nope' : ''}"
                  data-act="card"
                  data-arg="${i}"
                  data-drag="${i}"
                >
                  <span class="move-icon" aria-hidden="true">${t.m.steps[i][0]}</span>${t.m.steps[i][1]}
                  ${keptTick(t.plan.includes(i))}
                </button>`
            )
          : t.phase === 'do'
            ? html`<p class="move-now">
                  ${tr`Get up and do step ${t.doing + 1}:`}
                  <b>${steps[t.doing][1]}</b>
                </p>
                <button class="big-btn go" data-act="did">${tr`✔ Done`}</button>`
            : t.phase === 'check'
              ? html`<p class="move-now">${tr`Did you reach the goal?`}</p>
                  <button
                    class="big-btn go ${t.reached ? 'chosen' : ''}"
                    data-act="worked"
                    aria-pressed="${t.reached ? 'true' : 'false'}"
                    ${t.reached ? 'disabled' : ''}
                  >
                    ${tr`😀 Yes, I did it!`}
                  </button>
                  <button class="soft-btn move-tricky" data-act="tricky" ${t.reached ? 'disabled' : ''}>
                    ${tr`🤔 Not yet, it was tricky`}
                  </button>`
              : t.m.tips
                  .map((tip, i) => [tip, i])
                  .filter(([tip]) => !t.tips.includes(tip[1]))
                  .map(
                    ([[icon, words], i]) =>
                      html`<button class="move-card tip" data-act="tip" data-arg="${i}" data-drag="${i}">
                        <span class="move-icon" aria-hidden="true">${icon}</span>${words}
                      </button>`
                  )}
      </div>
    </div>`;
  },
  act: {
    card(t, st, arg) {
      if (t.phase !== 'plan') return;
      const i = Number(arg);
      if (i !== t.plan.length) {
        st.wrongId = arg;
        st.wrongSay = tr`Not yet. First: ${t.m.steps[t.plan.length][1]}.`;
        return 'wrong';
      }
      t.plan.push(i);
      st.sayNow = t.m.steps[i][1] + '.';
      if (t.plan.length === t.m.steps.length) {
        t.phase = 'do';
        t.doing = 0;
        st.sayNow = tr`Your turn: ${stepList(t)[0]}.`;
      }
      return 'step';
    },
    did(t, st) {
      if (t.phase !== 'do') return;
      const list = stepList(t);
      t.doing++;
      if (t.doing < list.length) {
        st.sayNow = `${list[t.doing]}.`;
        return 'step';
      }
      t.phase = 'check';
      t.tries++;
      st.sayNow = tr('Did it work?');
      return 'step';
    },
    worked(t) {
      if (t.phase !== 'check' || t.reached) return;
      // The child's own check, shown as theirs ("I did it!"): the app cannot see the movement.
      t.reached = true;
      return 'right';
    },
    tricky(t, st) {
      if (t.phase !== 'check') return;
      // Every tip is already in the plan: that is fine. Practising is how it gets easier.
      if (t.tips.length >= t.m.tips.length) {
        st.sayNow = tr('Good trying. Practise this plan again another day.');
        t.gaveUp = true;
        return 'right';
      }
      t.phase = 'tip';
      st.sayNow = tr('That’s OK. What could make it easier?');
      return 'step';
    },
    tip(t, st, arg) {
      if (t.phase !== 'tip') return;
      const tip = t.m.tips[Number(arg)];
      if (!tip || t.tips.includes(tip[1])) return;
      t.tips.push(tip[1]);
      t.phase = 'do';
      t.doing = 0;
      st.sayNow = tr`New plan: ${tip[1]}.`;
      return 'step';
    }
  },
  drop(t, st, drag, drop) {
    if (drop === 'slot') return this.act.card(t, st, drag);
    if (drop === 'plan') return this.act.tip(t, st, drag);
  },
  praise: t =>
    t.gaveUp
      ? tr('You made a plan, tried it and checked it. That is how moves get easier.')
      : tr`Goal, plan, do, check: you did it! ${t.m.name}!`
};

/** The step Teddy shows: the last one put in the plan, the one being done, or the whole move done. */
function shownStep(t) {
  if (t.phase === 'plan') return t.plan.length - 1;
  if (t.phase === 'do') return Math.max(0, t.doing - t.tips.length);
  return t.m.steps.length - 1;
}

/** The plan as it is now: the chosen changes first, then the steps. [icon, words, isTip] */
function stepList(t, full = false) {
  const list = [
    ...t.tips.map(w => {
      const tip = t.m.tips.find(x => x[1] === w);
      return [tip[0], w, true];
    }),
    ...t.m.steps.map(([i, w]) => [i, w, false])
  ];
  return full ? list : list.map(x => x[1]);
}
