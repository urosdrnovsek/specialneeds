// Worry jars (ages 5–8): a worry arrives on a card. The child puts it in one of two jars: “I can do
// something” or “I can’t change it: let it float away”. A worry they can do something about then needs
// a helpful plan (one of two cards); a worry they cannot change gets a balloon, and two slow breaths
// out float it away. The worry meter goes down as the child acts. Telling apart problems we can solve
// from worries we let go of is part of CBT programmes for children's anxiety.
import { tr, localize } from '../../core/i18n.js';
import { html, raw } from '../../core/html.js';
import { picture } from '../../data/vocab.js';
import { pickTarget } from '../../engine/session.js';
import { rng } from '../../core/util.js';

const O = '#2b2118';
export const WORRIES = {
  homework: {
    pic: 'notebook',
    text: 'I forgot my homework at home.',
    kind: 'do',
    plans: [
      { text: 'Tell my teacher and bring it tomorrow', ok: true, pic: 'backpack' },
      {
        text: 'Hide under the desk all day',
        why: 'Hiding keeps the worry. Telling helps fix it.',
        pic: 'desk'
      }
    ]
  },
  rain: {
    pic: 'umbrella',
    text: 'What if it rains on sports day?',
    kind: 'float',
    why: 'Nobody can stop the rain.'
  },
  jumper: {
    pic: 'sweater',
    text: 'I can’t find my jumper.',
    kind: 'do',
    plans: [
      { text: 'Look in lost property', ok: true, pic: 'box' },
      { text: 'Never look for it again', why: 'Then it stays lost. Looking can fix it.', pic: 'eyeglasses' }
    ]
  },
  bus: {
    pic: 'bus',
    text: 'What if the bus is a bit late?',
    kind: 'float',
    why: 'We can’t make the bus come faster.'
  },
  test: {
    pic: 'pencil',
    text: 'There is a spelling test tomorrow.',
    kind: 'do',
    plans: [
      { text: 'Practise my words tonight', ok: true, pic: 'notebook' },
      {
        text: 'Stay awake all night worrying',
        why: 'Worrying all night makes you tired. Practising helps.',
        pic: 'pillow'
      }
    ]
  },
  dino: {
    pic: 'dinosaur',
    text: 'What if a dinosaur comes to school?',
    kind: 'float',
    why: 'That can’t really happen, so there is nothing to do.'
  },
  laces: {
    pic: 'shoelace',
    text: 'My shoelace keeps coming undone.',
    kind: 'do',
    plans: [
      { text: 'Ask someone to show me a double knot', ok: true, pic: 'shoe' },
      {
        text: 'Never wear shoes again',
        why: 'That would hurt your feet! Learning a knot fixes it.',
        pic: 'sock'
      }
    ]
  }
};
localize(WORRIES, '*');

export const icon = `<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M14 22H50V54Q50 60 44 60H20Q14 60 14 54Z" fill="#cfeaf5" stroke="${O}" stroke-width="3"/><rect x="12" y="14" width="40" height="9" rx="3" fill="#e08a3c" stroke="${O}" stroke-width="3"/><path d="M24 44Q26 34 32 38Q38 32 40 44Q34 50 24 44Z" fill="#9b7fd1" stroke="${O}" stroke-width="2.5"/><circle cx="29" cy="41" r="1.8" fill="${O}"/><circle cx="35" cy="41" r="1.8" fill="${O}"/></svg>`;

const jarArt = (kind, n) => {
  const top =
    kind === 'do'
      ? `<path d="M50 6L62 18L56 24L44 12Z" fill="#9aa6ad" stroke="${O}" stroke-width="2.5"/><path d="M48 16L30 34" stroke="#8a5a2b" stroke-width="6" stroke-linecap="round"/>`
      : `<ellipse cx="52" cy="14" rx="11" ry="13" fill="#ef8fb0" stroke="${O}" stroke-width="2.5"/><path d="M52 27Q48 32 52 36" fill="none" stroke="${O}" stroke-width="2"/>`;
  const inside = Array.from(
    { length: Math.min(n, 4) },
    (_, i) =>
      `<rect x="${26 + (i % 2) * 22}" y="${84 - Math.floor(i / 2) * 16}" width="18" height="12" rx="2" fill="#fff" stroke="${O}" stroke-width="2"/>`
  ).join('');
  return `<svg viewBox="0 0 96 104" aria-hidden="true" class="jar-art"><rect x="14" y="30" width="68" height="70" rx="12" fill="#e6f5fb" stroke="${O}" stroke-width="3"/><rect x="10" y="24" width="76" height="12" rx="4" fill="#e08a3c" stroke="${O}" stroke-width="3"/>${inside}${top}</svg>`;
};

const balloonArt = `<svg viewBox="0 0 60 120" aria-hidden="true"><ellipse cx="30" cy="30" rx="24" ry="28" fill="#ef8fb0" stroke="${O}" stroke-width="3"/><path d="M26 58L30 64L34 58Z" fill="#ef8fb0" stroke="${O}" stroke-width="2"/><path d="M30 64Q24 80 32 94Q38 106 30 120" fill="none" stroke="${O}" stroke-width="2"/><ellipse cx="22" cy="20" rx="6" ry="9" fill="#fff" opacity=".6"/></svg>`;

export default {
  id: 'worries',
  icon,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const w = WORRIES[target] || WORRIES.homework;
    activity.jars ||= { do: 0, float: 0 };
    const r = rng(seed + round * 31);
    return { target, ...w, plans: w.plans ? r.shuffle(w.plans) : null, phase: 'sort', puffs: 0, size: 3 };
  },
  say(t) {
    if (t.phase === 'plan') return tr('What could you do? Choose the plan that helps.');
    if (t.phase === 'float') return tr('Let it float away: tap the balloon and breathe out slowly.');
    return tr`“${t.text}” Can you do something about it, or let it float away?`;
  },
  model(t) {
    if (t.phase === 'plan') return tr`This plan helps: ${t.plans.find(p => p.ok).text}.`;
    if (t.phase === 'float')
      return tr('Tap the balloon. Breathe out slowly, like blowing it up into the sky.');
    return t.kind === 'do' ? tr('You can do something about this one.') : tr`${t.why} Let it float away.`;
  },
  cue(t) {
    if (t.phase === 'plan') return `[data-act="plan"][data-arg="${t.plans.findIndex(p => p.ok)}"]`;
    if (t.phase === 'float') return '[data-act="puff"]';
    return `[data-act="jar"][data-arg="${t.kind}"]`;
  },
  view(t, st, activity) {
    const card = html`<div
      class="worry-card ${t.phase !== 'sort' ? 'sorted' : ''} ${st.wrongId === 'card' ? 'nope' : ''}"
      ${t.phase === 'sort' ? html`data-drag="worry"` : ''}
    >
      ${picture(t.pic)}<span>${t.text}</span>
    </div>`;
    return html`<div class="worries phase-${t.phase}">
      <div class="worry-meter" role="img" aria-label="${tr`Worry size: ${t.size} of 3`}">
        <b>${tr`Worry size`}</b>
        <span class="worry-bars"
          >${[3, 2, 1].map(i => html`<i class="${t.size >= i ? 'on' : ''}"></i>`)}</span
        >
      </div>
      <div
        class="worry-middle puff-${t.puffs} ${t.phase === 'float' && st.done ? 'away' : ''}"
        data-drop="sky"
      >
        ${t.phase === 'float'
          ? html`<button
              class="worry-balloon"
              data-act="puff"
              data-drag="balloon"
              aria-label="${tr`The balloon: tap and breathe out slowly`}"
            >
              ${raw(balloonArt)}
            </button>`
          : ''}
        ${card}
      </div>
      ${t.phase === 'plan'
        ? html`<div class="worry-plans" role="group" aria-label="${tr`Plans`}">
            ${t.plans.map(
              (p, i) =>
                html`<button
                  class="worry-plan ${st.wrongId === 'p' + i ? 'nope' : ''} ${st.done && p.ok
                    ? 'chosen'
                    : ''}"
                  data-act="plan"
                  data-arg="${i}"
                  data-drag="plan-${i}"
                >
                  ${picture(p.pic)}<span>${p.text}</span>
                </button>`
            )}
          </div>`
        : html`<div class="worry-jars">
            ${['do', 'float'].map(
              k =>
                html`<button
                  class="worry-jar ${st.wrongId === k ? 'nope' : ''}"
                  data-act="jar"
                  data-arg="${k}"
                  data-drop="${k}"
                  ${t.phase !== 'sort' ? 'disabled' : ''}
                >
                  ${raw(jarArt(k, activity.jars[k]))}<b
                    >${k === 'do' ? tr('I can do something') : tr('I can’t change it: let it float away')}</b
                  >
                </button>`
            )}
          </div>`}
    </div>`;
  },
  act: {
    jar(t, st, k, activity) {
      if (t.phase !== 'sort') return;
      if (k !== t.kind) {
        st.wrongId = k;
        st.wrongSay =
          t.kind === 'do'
            ? tr('Hmm, you can do something about this one.')
            : tr`${t.why} This one can float away.`;
        return 'wrong';
      }
      activity.jars[k]++;
      t.size = 2;
      t.phase = t.kind === 'do' ? 'plan' : 'float';
      st.sayNow =
        t.kind === 'do'
          ? tr('Yes, you can do something. What could you do?')
          : tr('Yes. Tap the balloon and breathe out slowly.');
      return 'step';
    },
    plan(t, st, i) {
      if (t.phase !== 'plan' || st.done) return;
      const p = t.plans[+i];
      if (!p) return;
      if (!p.ok) {
        st.wrongId = 'p' + i;
        st.wrongSay = p.why;
        return 'wrong';
      }
      t.size = 0;
      st.sayNow = tr`Good plan: ${p.text}.`;
      return 'right';
    },
    puff(t, st) {
      if (t.phase !== 'float' || st.done) return;
      t.puffs++;
      t.size = Math.max(0, 2 - t.puffs);
      if (t.puffs >= 2) {
        st.sayNow = tr('Whoosh. Bye-bye, worry.');
        return 'right';
      }
      st.sayNow = tr('Breathe out slowly… once more.');
      return 'step';
    }
  },
  drop(t, st, drag, drop, activity) {
    if (drag === 'worry' && (drop === 'do' || drop === 'float')) return this.act.jar(t, st, drop, activity);
    if (drag.startsWith('plan-')) return this.act.plan(t, st, drag.slice(5));
    if (drag === 'balloon' && drop === 'sky') return this.act.puff(t, st);
  },
  praise: t =>
    t.kind === 'do' ? tr('You made a plan. The worry got smaller.') : tr('You let the worry float away.'),
  linger: () => 900
};
