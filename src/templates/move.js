// Plan it, do it: a real movement task (throw a beanbag into a box, stand on one foot, jump, catch,
// do up a coat) practised the way task-oriented therapy for coordination difficulties does it:
// Goal, Plan, Do, Check. The child builds the plan from step cards (drag or tap, in order), then does
// the movement for real away from the screen, step by step, saying each step. Then they check: did
// it work? If it was tricky they change the plan (stand closer, hold a chair) and try again.
// The app cannot see the movement: "I did it" is the child's own check, never a measurement.
import { html, raw } from '../core/html.js';
import { picture } from '../data/vocab.js';
import { pickTarget } from '../engine/session.js';
import { rng } from '../core/util.js';
import { teddy, ICONS } from '../art/scenes.js';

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
      return t.plan.length
        ? 'What comes next in the plan?'
        : `Goal: ${t.m.goal} Let’s make a plan. What do we do first?`;
    if (t.phase === 'do') return `Now do it for real! ${stepList(t)[t.doing]}. Tap “Done” when you have.`;
    if (t.phase === 'check') return 'Check: did it work?';
    return 'What could make it easier? Choose one thing to change in the plan.';
  },
  model(t) {
    if (t.phase === 'plan') return `First: ${t.m.steps[t.plan.length]?.[1] || ''}.`;
    if (t.phase === 'do') return `${stepList(t)[t.doing]}. Then tap Done.`;
    if (t.phase === 'check') return 'Tap how it went.';
    return `Try this: ${t.m.tips.find(x => !t.tips.includes(x[1]))?.[1] || ''}.`;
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
      <div class="move-goal">
        <span class="move-teddy">${raw(teddy())}</span>
        <span class="move-props"
          >${t.m.props.map(id => html`<span class="move-prop">${picture(id)}</span>`)}</span
        >
        <p><b>Goal:</b> ${t.m.goal}</p>
      </div>
      <div class="move-steps">
        <span class="move-phases" aria-label="Goal, plan, do, check">
          ${['Goal', 'Plan', 'Do', 'Check'].map(
            (p, i) =>
              html`<b
                class="${i === { plan: 1, do: 2, check: 3, tip: 3 }[t.phase] ? 'now' : ''} ${i <
                { plan: 1, do: 2, check: 3, tip: 3 }[t.phase]
                  ? 'past'
                  : ''}"
                >${p}</b
              >`
          )}
        </span>
        <ol class="move-plan" ${t.phase === 'tip' ? html`data-drop="plan"` : ''} aria-label="My plan">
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
          ? t.order
              .filter(i => !t.plan.includes(i))
              .map(
                i =>
                  html`<button
                    class="move-card ${st.wrongId === String(i) ? 'nope' : ''}"
                    data-act="card"
                    data-arg="${i}"
                    data-drag="${i}"
                  >
                    <span class="move-icon" aria-hidden="true">${t.m.steps[i][0]}</span>${t.m.steps[i][1]}
                  </button>`
              )
          : t.phase === 'do'
            ? html`<p class="move-now">
                  Get up and do step ${t.doing + 1}:
                  <b>${steps[t.doing][1]}</b>
                </p>
                <button class="big-btn go" data-act="did">✔ Done</button>`
            : t.phase === 'check'
              ? html`<p class="move-now">Did you reach the goal?</p>
                  <button class="big-btn go" data-act="worked">😀 Yes, I did it!</button>
                  <button class="soft-btn move-tricky" data-act="tricky">🤔 Not yet, it was tricky</button>`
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
        st.wrongSay = `Not yet. First: ${t.m.steps[t.plan.length][1]}.`;
        return 'wrong';
      }
      t.plan.push(i);
      st.sayNow = t.m.steps[i][1] + '.';
      if (t.plan.length === t.m.steps.length) {
        t.phase = 'do';
        t.doing = 0;
        st.sayNow = `That’s the plan! Now do it for real. Step 1: ${stepList(t)[0]}.`;
      }
      return 'step';
    },
    did(t, st) {
      if (t.phase !== 'do') return;
      const list = stepList(t);
      t.doing++;
      if (t.doing < list.length) {
        st.sayNow = `Step ${t.doing + 1}: ${list[t.doing]}.`;
        return 'step';
      }
      t.phase = 'check';
      t.tries++;
      st.sayNow = 'Check: did it work?';
      return 'step';
    },
    worked(t) {
      if (t.phase !== 'check') return;
      return 'right';
    },
    tricky(t, st) {
      if (t.phase !== 'check') return;
      // Every tip is already in the plan: that is fine. Practising is how it gets easier.
      if (t.tips.length >= t.m.tips.length) {
        st.sayNow = 'Good trying. Practise this plan again another day.';
        t.gaveUp = true;
        return 'right';
      }
      t.phase = 'tip';
      st.sayNow = 'That’s OK. What could make it easier? Choose one thing to change.';
      return 'step';
    },
    tip(t, st, arg) {
      if (t.phase !== 'tip') return;
      const tip = t.m.tips[Number(arg)];
      if (!tip || t.tips.includes(tip[1])) return;
      t.tips.push(tip[1]);
      t.phase = 'do';
      t.doing = 0;
      st.sayNow = `New plan: ${tip[1]}. Then try again, step by step.`;
      return 'step';
    }
  },
  drop(t, st, drag, drop) {
    if (drop === 'slot') return this.act.card(t, st, drag);
    if (drop === 'plan') return this.act.tip(t, st, drag);
  },
  praise: t =>
    t.gaveUp
      ? 'You made a plan, tried it and checked it. That is how moves get easier.'
      : `Goal, plan, do, check: you did it! ${t.m.name}!`
};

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
