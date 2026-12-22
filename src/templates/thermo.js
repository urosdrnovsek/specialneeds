// Feelings thermometer: something hard happens to a friend (a loud fire alarm, a lost teddy, a friend
// says no). How big would the feeling be? Put the marker on the thermometer (1 = calm, 5 = very big).
// Any answer is fine: feelings are not right or wrong. Then choose something that helps; a helpful
// choice is then acted out (breathe with the balloon, squeeze hands, count, walk to the calm corner,
// search for the lost teddy) and every go brings the thermometer down; an unhelpful one is explained. Talking about how big a feeling
// is and planning what to do is part of CBT programmes for anxiety, which have good support for
// autistic children; feelings scales on their own have little direct evidence.
import { tr, localize } from '../core/i18n.js';
import { html, raw } from '../core/html.js';
import { picture, label } from '../data/vocab.js';
import { pickTarget } from '../engine/session.js';
import { rng } from '../core/util.js';
import { KIDS, kidSvg } from '../art/children.js';
import { ICONS } from '../art/scenes.js';
import { copePic } from '../art/choices.js';
import { tile } from '../art/tokens.js';

export const LEVELS = [
  [1, 'Calm', '#7cc4a4'],
  [2, 'A little upset', '#b9d66a'],
  [3, 'Upset', '#f2c53d'],
  [4, 'Very upset', '#f2994a'],
  [5, 'Too big to think', '#e2675b']
];
localize(LEVELS, '*');
const HELPS = {
  breathe: ['🌬️', 'Breathe slowly'],
  ask: ['✋', 'Ask for help'],
  corner: ['🛋️', 'Go to the calm corner'],
  squeeze: ['🤲', 'Squeeze my hands'],
  tell: ['🗣️', 'Tell a grown-up'],
  count: ['🔢', 'Count to 10']
};
localize(HELPS, '*');
const HURTS = {
  hit: ['👊', 'Hit someone', 'Hitting hurts someone, and then two people are upset.'],
  shout: ['😠', 'Shout at someone', 'Shouting makes everyone upset, and the problem is still there.'],
  run: ['🏃', 'Run away', 'Running away is not safe, and nobody knows where you are.'],
  throw: ['💥', 'Throw things', 'Throwing things can hurt someone or break something.']
};
localize(HURTS, '*');

export const WORRIES = {
  alarm: {
    kid: 'lily',
    mood: 'scared',
    pic: 'bell',
    text: 'The fire alarm rings. It is very, very loud.',
    own: ['🙉', 'Cover my ears and walk out']
  },
  lost: {
    kid: 'mia',
    mood: 'sad',
    pic: 'teddy-bear',
    text: 'Mia cannot find a favourite teddy anywhere.',
    own: ['🔎', 'Look together with a grown-up']
  },
  no: {
    kid: 'leo',
    mood: 'sad',
    pic: 'ball',
    text: 'Leo asks to play ball, and a friend says “No”.',
    own: ['🤸', 'Find something else to play']
  },
  spill: {
    kid: 'sam',
    mood: 'angry',
    pic: 'juice',
    text: 'Sam spills juice all over a drawing.',
    own: ['📄', 'Get a new paper and start again']
  },
  new: {
    kid: 'noah',
    mood: 'scared',
    pic: 'book',
    text: 'There is a new teacher today, and everything is different.',
    own: ['🗓️', 'Look at my picture schedule']
  },
  wait: {
    kid: 'ava',
    mood: 'angry',
    pic: 'slide',
    text: 'Ava has to wait a long time for a turn on the slide.',
    own: ['🔢', 'Count while I wait']
  },
  // For older children (5–8 and 8–12).
  lose: {
    kid: 'leo',
    mood: 'angry',
    pic: 'game-board',
    text: 'Leo loses a game in front of the whole class.',
    own: ['🤝', 'Say “good game” and play again']
  },
  left: {
    kid: 'zara',
    mood: 'sad',
    pic: 'ball',
    text: 'At break the others pick teams, and Zara is not picked.',
    own: ['🙋', 'Ask to join the next game']
  },
  test: {
    kid: 'noah',
    mood: 'scared',
    pic: 'notebook',
    text: 'There is a spelling test tomorrow, and Noah’s tummy feels tight.',
    own: ['📝', 'Practise a little, then rest']
  },
  chat: {
    kid: 'mia',
    mood: 'sad',
    pic: 'tablet',
    text: 'Someone writes something unkind about Mia in the class group chat.',
    own: ['🧑‍🏫', 'Show a trusted grown-up']
  },
  mistake: {
    kid: 'ben',
    mood: 'angry',
    pic: 'pencil',
    text: 'Ben finds a big mistake in homework that took ages.',
    own: ['✏️', 'Fix one part at a time']
  }
};
localize(WORRIES, '*');

// How each helping idea is acted out: [kind, how many goes, the button's words].
const DOIT = {
  breathe: ['breathe', 3, 'Breathe in… and out'],
  squeeze: ['squeeze', 3, 'Squeeze… and let go'],
  count: ['count', 3, 'Count'],
  corner: ['walk', 3, 'Take a step', '🛋️'],
  ask: ['walk', 3, 'Take a step', '🧑‍🏫'],
  tell: ['walk', 3, 'Take a step', '🧑‍🏫'],
  alarm: ['walk', 3, 'Take a step', '🚪'],
  lost: ['search', 3, 'Look here'],
  no: ['pick', 2, 'Choose a toy'],
  spill: ['draw', 3, 'Draw'],
  new: ['plan', 3, 'Next picture'],
  wait: ['count', 3, 'Count'],
  lose: ['shake', 1, 'Shake hands'],
  left: ['walk', 3, 'Take a step', '⚽'],
  test: ['draw', 3, 'Practise'],
  chat: ['walk', 3, 'Take a step', '🧑‍🏫'],
  mistake: ['draw', 3, 'Fix a part']
};
localize(DOIT, '*');
const doOf = t => DOIT[t.chosen === 'own' ? t.target : t.chosen] || DOIT.breathe;
const COUNTS = ['1 2 3', '4 5 6', '7 8 9 10'];
const SPOTS = ['bed', 'box', 'basket'];
const TOYS = ['kite', 'puzzle', 'toy-car'];
const PLAN = [
  ['book', 'First: story'],
  ['paint', 'Then: painting'],
  ['sandwich', 'Last: lunch']
];
localize(PLAN, '*');

const name = l => LEVELS[l - 1][1].toLowerCase();
/** A face for each level, from calm to too big to think. */
const FACES = { 1: '😌', 2: '😕', 3: '😟', 4: '😣', 5: '😫' };

export default {
  id: 'thermo',
  icon: ICONS.thermo,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const r = rng(seed + round * 103);
    const w = WORRIES[target] || WORRIES.alarm;
    const helps = r.shuffle(Object.keys(HELPS).filter(k => HELPS[k][1] !== w.own[1])).slice(0, 2);
    const hurt = r.pick(Object.keys(HURTS));
    const cards = r.shuffle(['own', ...helps, hurt]);
    return { target, w, kid: KIDS.find(k => k.id === w.kid) || KIDS[0], level: 0, calmed: 0, cards };
  },
  say(t) {
    if (t.doing) return `${doOf(t)[2]}.`;
    if (!t.level) return tr`${t.w.text} How big would the feeling be? Put the marker on the thermometer.`;
    return tr`${t.level === 1 ? tr('Calm, even so') : `${LEVELS[t.level - 1][1]}`}. What could ${t.kid.name} do that helps?`;
  },
  model: t =>
    t.level
      ? tr`Something that helps: ${t.w.own[1].toLowerCase()}.`
      : tr('Any number is fine. Choose how big it would feel for you.'),
  cue: t =>
    t.doing
      ? '.th-do [data-act="calm"]'
      : t.level
        ? '[data-act="cope"][data-arg="own"]'
        : '[data-act="rate"]',
  view(t, st) {
    const shown = t.calmed || t.cur || t.level;
    return html`<div class="thermo ${t.level ? 'rated' : ''}">
      <div class="thermo-scene" data-drop="kid">
        <span class="thermo-kid">${raw(kidSvg(t.kid, t.calmed ? 'happy' : t.w.mood))}</span>
        <span class="thermo-pic">${picture(t.w.pic)}</span>
        <p class="thermo-text">${t.w.text}</p>
      </div>
      <div class="thermo-meter" data-drop="meter" role="group" aria-label="${tr`Feelings thermometer`}">
        ${[...LEVELS]
          .reverse()
          .map(
            ([n, words, colour]) =>
              html`<button
                class="thermo-step ${shown && n <= shown ? 'lit' : ''} ${shown === n ? 'here' : ''}"
                style="--c:${colour}"
                data-act="rate"
                data-arg="${n}"
                data-drop="level-${n}"
                aria-pressed="${shown === n ? 'true' : 'false'}"
                ${t.level ? 'disabled' : ''}
              >
                <b>${n}</b>${raw(tile(FACES[n], 'sm'))}<span>${words}</span>
              </button>`
          )}
        ${t.level ? '' : html`<span class="thermo-marker" data-drag="marker" aria-hidden="true">👉</span>`}
      </div>
      ${t.doing ? doView(t) : ''}
      ${t.level && !t.doing
        ? html`<div class="thermo-cards" role="group" aria-label="${tr`What could help?`}">
            ${t.cards.map(c => {
              const [sign, words] = c === 'own' ? t.w.own : HELPS[c] || HURTS[c];
              return html`<button
                class="thermo-card ${st.wrongId === c ? 'nope' : ''} ${t.calmed && c === t.chosen
                  ? 'chosen'
                  : ''}"
                data-act="cope"
                data-arg="${c}"
                data-drag="${c}"
              >
                ${raw(
                  copePic(c === 'own' ? t.target : c, t.kid) || `<span aria-hidden="true">${sign}</span>`
                )}<b>${words}</b>
              </button>`;
            })}
          </div>`
        : ''}
    </div>`;
  },
  act: {
    rate(t, st, arg) {
      if (t.level) return;
      const n = Math.max(1, Math.min(5, Number(arg) || 3));
      t.level = n;
      st.sayNow =
        n >= 4
          ? tr`${n}: ${name(n)}. That is a big feeling. Lots of people would feel like that.`
          : n === 1
            ? tr('1: calm. Some people stay calm. Others would feel bigger.')
            : tr`${n}: ${name(n)}. That makes sense.`;
      return 'step';
    },
    cope(t, st, c) {
      if (!t.level || t.calmed) return;
      if (HURTS[c]) {
        st.wrongId = c;
        st.wrongSay = tr`${HURTS[c][2]} What else could help?`;
        return 'wrong';
      }
      if (c !== 'own' && !HELPS[c]) return;
      t.chosen = c;
      t.doing = true;
      t.did = 0;
      t.cur = t.level;
      st.sayNow = `${doOf(t)[2]}.`;
      return 'step';
    },
    calm(t, st, arg) {
      if (!t.doing || t.calmed) return;
      const [kind, need] = doOf(t);
      if (kind === 'pick' && t.did === 0) t.toy = TOYS[Number(arg)] || TOYS[0];
      t.did++;
      // Every go brings the feeling down a step, ending at calm.
      t.cur = Math.max(1, t.level - Math.ceil(((t.level - 1) * t.did) / need));
      if (t.did < need) {
        st.sayNow =
          kind === 'pick'
            ? tr`The ${label(t.toy)}! Play with it.`
            : kind === 'plan'
              ? PLAN[t.did - 1][1] + '.'
              : kind === 'count'
                ? COUNTS[t.did - 1]
                : kind === 'search'
                  ? tr('Not here.')
                  : kind === 'breathe'
                    ? tr('In… and out.')
                    : '';
        return 'step';
      }
      t.calmed = 1;
      return 'right';
    }
  },
  drop(t, st, drag, drop) {
    if (t.doing) return drop === 'calm' ? this.act.calm(t, st, '0') : undefined;
    if (drag === 'marker' && drop.startsWith('level-')) return this.act.rate(t, st, drop.slice(6));
    return this.act.cope(t, st, drag);
  },
  praise(t) {
    const [, words] = t.chosen === 'own' ? t.w.own : HELPS[t.chosen];
    const own =
      t.chosen === 'own'
        ? { test: tr('Practised! '), mistake: tr('All fixed! '), lose: tr('Good game! ') }
        : {};
    const found =
      own[t.target] ||
      { search: tr('Found it! '), draw: tr('A new picture! '), plan: tr('Now I know what comes next. ') }[
        doOf(t)[0]
      ] ||
      '';
    return tr`${found}${words}. That helps! ${t.kid.name} feels calm again.`;
  }
};

// Acting out the helping idea: one button to press (or the kid to drag along), and what it shows.
function doView(t) {
  const [kind, need, words, dest] = doOf(t);
  // Practising for a test or fixing homework: words and ticks appear on the paper, not a painting.
  const writing = t.chosen === 'own' && (t.target === 'test' || t.target === 'mistake');
  const did = t.did,
    over = did >= need;
  const dots = html`<span class="th-dots" aria-label="${tr`${did} of ${need}`}"
    >${Array.from({ length: need }, (_, i) => html`<i class="${i < did ? 'on' : ''}"></i>`)}</span
  >`;
  let show = '';
  if (kind === 'breathe')
    show = html`<span class="th-balloon ${did ? 'b' + (did % 2) : ''}" aria-hidden="true"></span>`;
  else if (kind === 'squeeze')
    show = html`<span class="th-hands ${did ? 's' + (did % 2) : ''}" aria-hidden="true">🤲</span>`;
  else if (kind === 'count')
    show = html`<span class="th-count">${COUNTS.slice(0, did).join(' ') || '…'}</span>`;
  else if (kind === 'walk')
    show = html`<span class="th-walk" aria-hidden="true"
      ><span class="th-walker" style="left:${(did / need) * 70}%"
        >${raw(kidSvg(t.kid, over ? 'happy' : t.w.mood))}</span
      ><span class="th-dest">${dest}</span></span
    >`;
  else if (kind === 'search')
    show = html`<span class="th-search"
      >${SPOTS.map(
        (p, i) =>
          html`<button
            class="th-spot ${i < did ? 'looked' : ''}"
            ${i < did ? 'disabled' : html`data-act="calm" data-drop="calm"`}
            aria-label="${tr`Look by the ${label(p)}`}"
          >
            ${picture(p)}${i < did
              ? i === need - 1
                ? html`<span class="th-found">${picture(t.w.pic)}</span>`
                : html`<b>✗</b>`
              : ''}
          </button>`
      )}</span
    >`;
  else if (kind === 'pick')
    show = !did
      ? html`<span class="th-search"
          >${TOYS.map(
            (p, i) =>
              html`<button class="th-spot" data-act="calm" data-arg="${i}" aria-label="${label(p)}">
                ${picture(p)}
              </button>`
          )}</span
        >`
      : html`<span class="th-play ${over ? 'did' : ''}"
          ><span class="th-walker-still">${raw(kidSvg(t.kid, over ? 'happy' : 'sad'))}</span
          ><span class="th-toy">${picture(t.toy)}</span></span
        >`;
  else if (kind === 'draw')
    show = html`<span
      class="th-paper"
      role="img"
      aria-label="${writing ? tr`${did} lines written` : tr`New paper, ${did} lines drawn`}"
      >${picture('paper')}${raw(
        `<svg viewBox="0 0 100 100" aria-hidden="true">${(writing
          ? [0, 1, 2].map(
              i =>
                `<path d="M22 ${34 + i * 20}q4 -8 8 0t8 0t8 0t8 0" fill="none" stroke="#3a5a8c" stroke-width="4" stroke-linecap="round"/><path d="M66 ${30 + i * 20}l5 6 9 -12" fill="none" stroke="#2f8a57" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`
            )
          : [
              '<path d="M24 66Q38 34 52 60T80 50" fill="none" stroke="#e2675b" stroke-width="7" stroke-linecap="round"/>',
              '<circle cx="34" cy="36" r="10" fill="#f2c53d"/>',
              '<path d="M24 78H78" stroke="#5fb0e8" stroke-width="6" stroke-linecap="round"/>'
            ]
        )
          .slice(0, did)
          .join('')}</svg>`
      )}</span
    >`;
  else if (kind === 'plan')
    show = html`<span class="th-plan"
      >${PLAN.map(
        ([p, words], i) =>
          html`<span class="th-step ${i < did ? 'seen' : ''} ${i === did - 1 ? 'now' : ''}"
            >${i < did ? picture(p) : html`<b>?</b>`}<small>${i < did ? words : ''}</small></span
          >`
      )}</span
    >`;
  else show = html`<span class="th-once ${over ? 'did' : ''}" aria-hidden="true">${t.w.own[0]}</span>`;
  const [sign, title] = t.chosen === 'own' ? t.w.own : HELPS[t.chosen];
  return html`<div class="th-do th-k-${kind}">
    <p class="th-do-title"><span aria-hidden="true">${sign}</span> ${title}</p>
    <div class="th-show">${show}</div>
    ${over || kind === 'search' || (kind === 'pick' && !did)
      ? ''
      : html`<button
          class="th-go"
          data-act="calm"
          data-drop="calm"
          aria-label="${kind === 'pick' ? tr('Play') : words}"
        >
          ${raw(tile(sign, 'sm'))}${kind === 'pick' ? tr('Play') : words}
        </button>`}
    ${need > 1 ? dots : ''}
  </div>`;
}
