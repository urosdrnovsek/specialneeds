// Watch and do: Teddy shows an everyday routine one step at a time (wash hands, brush teeth, get
// ready to go out, set the table). The child watches each step, then does the routine for real and
// puts each step card in the "Done" row after doing it, in the order Teddy showed. Video modelling is
// an established practice for autistic children; this is a picture-by-picture model, not a video.
// The app cannot see the child do the steps: the grown-up watches.
import { tr, localize } from '../core/i18n.js';
import { actionLabel } from '../art/actions.js';
import { kept, keptTick } from '../engine/keep.js';
import { html, raw } from '../core/html.js';
import { picture } from '../data/vocab.js';
import { pickTarget } from '../engine/session.js';
import { rng } from '../core/util.js';
import { ICONS } from '../art/scenes.js';
import { arm, paw, pic, stage, OUT_LINE } from '../art/actor.js';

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
localize(SHOWS, '*');

// How Teddy acts out each step, in Teddy's own 140 x 200 drawing. Each arm turns at its shoulder
// (right 100,104; left 40,104) and is 34 long, so the paw rests at 106,138 / 34,138. Whatever a paw
// holds is drawn at the paw inside the arm, so it moves with the paw.
//   r / l: arm poses (degrees turned from resting, for the right arm; the left mirrors it)
//   hr / hl: what that paw holds;  motion: rub (paws rub together) or scrub (brushing)
//   tap: the tap is on the wall beside Teddy, with water falling onto the right paw
//   bubbles: soap bubbles on the paws;  hop: a little jump after putting something on
//   wear: what Teddy has on from this step onwards;  lay: put on the table from this step onwards
const POSE = { rest: 0, front: 59, pair: 45, mouth: 152, mouthLow: 144, tap: -113, table: -36 };
export const ACTS = {
  wash: [
    { r: 'tap', tap: true },
    { r: 'pair', l: 'pair', hr: 'soap' },
    { r: 'front', l: 'front', motion: 'rub', bubbles: true },
    { r: 'tap', tap: true, bubbles: true },
    { r: 'front', l: 'front', hr: 'towel', motion: 'rub' }
  ],
  teeth: [
    { r: 'pair', l: 'pair', hr: 'toothpaste', hl: 'toothbrush' },
    { r: 'mouth', hr: 'toothbrush', motion: 'scrub' },
    { r: 'mouthLow', hr: 'toothbrush', motion: 'scrub' },
    { r: 'mouth', hr: 'cup' }
  ],
  out: [
    { wear: 'shoes', hop: true },
    { wear: 'coat', hop: true },
    { wear: 'hat', hop: true },
    { wear: 'bag', hop: true }
  ],
  table: [
    { r: 'table', lay: 'plate' },
    { r: 'table', lay: 'fork' },
    { r: 'table', lay: 'spoon' },
    { r: 'table', lay: 'cup' }
  ]
};
const SPOT = { plate: [156, 26], fork: [130, 22], spoon: [186, 22], cup: [212, 26] }; // centre x, size
const TABLE_TOP = 150;
const COAT = '#d9534f';

const CLOTHES = {
  shoes: `<path d="M44 182Q46 178 58 178Q68 178 70 186V194H42Z" fill="#3d5a80" stroke="${OUT_LINE}" stroke-width="2"/><path d="M72 186Q72 178 84 178Q95 178 98 182V194H70Z" fill="#3d5a80" stroke="${OUT_LINE}" stroke-width="2"/>`,
  coat: `<path d="M38 98Q70 86 102 98L108 160H32Z" fill="${COAT}" stroke="${OUT_LINE}" stroke-width="2.5"/><path d="M70 92V160" stroke="${OUT_LINE}" stroke-width="2"/><circle cx="76" cy="112" r="3" fill="#fff"/><circle cx="76" cy="128" r="3" fill="#fff"/><circle cx="76" cy="144" r="3" fill="#fff"/>`,
  hat: `<path d="M37 40Q70 -6 103 40Z" fill="#f2b134" stroke="${OUT_LINE}" stroke-width="2.5"/><rect x="34" y="34" width="72" height="11" rx="5" fill="#e07a2f" stroke="${OUT_LINE}" stroke-width="2"/><circle cx="70" cy="9" r="7" fill="#fff" stroke="${OUT_LINE}" stroke-width="2"/>`,
  bagStraps: `<path d="M50 96Q48 120 50 142M90 96Q92 120 90 142" stroke="#8a4b1f" stroke-width="6" stroke-linecap="round" fill="none"/>`,
  bagBack: `<rect x="26" y="94" width="88" height="60" rx="14" fill="#e98b3a" stroke="${OUT_LINE}" stroke-width="2.5"/>`
};

/** Teddy acting out step `n` of a routine, wearing or having laid out what earlier steps left. */
export function actor(target, n) {
  const acts = ACTS[target] || [],
    a = acts[n] || {},
    upTo = acts.slice(0, n + 1);
  const worn = new Set(upTo.map(x => x.wear).filter(Boolean));
  const fresh = id => (a.wear === id ? 't-new' : '');
  let wear = '';
  if (worn.has('shoes')) wear += `<g class="${fresh('shoes')}">${CLOTHES.shoes}</g>`;
  if (worn.has('coat')) wear += `<g class="${fresh('coat')}">${CLOTHES.coat}</g>`;
  if (worn.has('bag')) wear += `<g class="${fresh('bag')}">${CLOTHES.bagStraps}</g>`;
  if (worn.has('hat')) wear += `<g class="t-hat ${fresh('hat')}">${CLOTHES.hat}</g>`;
  const sleeve = worn.has('coat') ? COAT : '';
  let extra = '';
  if (a.tap) {
    // A tap on the wall above the right paw; water falls from the spout onto the paw.
    const [x, y] = paw('r', POSE.tap);
    extra += `<path d="M${x + 22} ${y - 44}H${x + 2}Q${x - 6} ${y - 44} ${x - 6} ${y - 36}V${y - 30}" fill="none" stroke="#8d99a6" stroke-width="7" stroke-linecap="round"/><rect x="${x + 10}" y="${y - 54}" width="8" height="10" rx="3" fill="#8d99a6"/><rect x="${x + 22}" y="${y - 56}" width="10" height="26" rx="3" fill="#b9c2cc"/>`;
    extra += [0, 1, 2]
      .map(
        i =>
          `<ellipse class="t-drop" style="--i:${i}" cx="${x - 6 + (i - 1) * 3}" cy="${y - 24}" rx="2.6" ry="4" fill="#4fa8e0"/>`
      )
      .join('');
  }
  if (a.bubbles) {
    const [x, y] = a.tap ? paw('r', POSE.tap) : [70, 126];
    extra += [0, 1, 2, 3]
      .map(
        i =>
          `<circle class="t-bubble" style="--i:${i}" cx="${x - 12 + i * 8}" cy="${y - 2 + (i % 2) * 6}" r="${4 + (i % 2) * 2}" fill="#fff" fill-opacity=".85" stroke="#7fc3ec" stroke-width="1.5"/>`
      )
      .join('');
  }
  const arms =
    arm('l', POSE[a.l] || 0, { hold: a.hl, motion: a.motion, sleeve }) +
    arm('r', POSE[a.r] || 0, { hold: a.hr, motion: a.motion, sleeve });
  const behind = worn.has('bag') ? `<g class="${fresh('bag')}">${CLOTHES.bagBack}</g>` : '';
  let table = '';
  if (target === 'table') {
    const laid = upTo.map(x => x.lay).filter(Boolean);
    table =
      `<path d="M136 ${TABLE_TOP + 4}V196M220 ${TABLE_TOP + 4}V196" stroke="#94693f" stroke-width="6" stroke-linecap="round"/><rect x="118" y="${TABLE_TOP}" width="112" height="8" rx="3" fill="#b8865a" stroke="${OUT_LINE}" stroke-width="2"/>` +
      laid
        .map(id => {
          const [cx, size] = SPOT[id];
          if (id !== a.lay) return pic(id, cx - size / 2, TABLE_TOP - size + 2, size);
          // The new thing starts in Teddy's paw and slides to its place on the table.
          const [x, y] = paw('r', POSE.table);
          return `<g class="t-new t-laid" style="--dx:${Math.round(x - cx)}px;--dy:${Math.round(y - (TABLE_TOP - size / 2))}px">${pic(id, cx - size / 2, TABLE_TOP - size + 2, size)}</g>`;
        })
        .join('');
  }
  return stage({ arms, wear, behind, holding: extra, front: table, cls: a.hop ? 'hop' : '' });
}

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
    if (t.phase === 'watch') return `${t.seen ? '' : t.show.name + '. '}${steps[t.seen][1]}.`;
    return t.done.length
      ? tr('What did you do next? Do it, then put the card in the Done row.')
      : tr`Now you do it for real! Do the first step, then put its card in the Done row.`;
  },
  model: t =>
    t.phase === 'watch'
      ? tr('Tap “Next step” to watch the next one.')
      : tr`Next: ${t.show.steps[t.done.length]?.[1] || ''}.`,
  cue: t => (t.phase === 'watch' ? '[data-act="next"]' : `[data-act="did"][data-arg="${t.done.length}"]`),
  view(t, st) {
    const steps = t.show.steps;
    if (t.phase === 'watch') {
      const [id, words] = steps[t.seen];
      return html`<div class="model">
        <p class="model-title">${tr`${html`<b>${t.show.name}</b>`} · Teddy shows you`}</p>
        <div class="model-stage">
          <span class="model-teddy actor-wrap" data-step="${t.seen}-${t.replays || 0}"
            >${raw(actor(t.target, t.seen))}</span
          >
          <div class="model-step">
            <span class="model-num">${tr`Step ${t.seen + 1} of ${steps.length}`}</span>
            <span class="model-pic">${picture(id)}</span>
            <b>${words}</b>
          </div>
        </div>
        <div class="model-dots" aria-hidden="true">
          ${steps.map((_, i) => html`<span class="${i <= t.seen ? 'on' : ''}"></span>`)}
        </div>
        <div class="model-buttons">
          <button class="soft-btn" data-act="replay" aria-label="${tr`Again: watch Teddy again`}">
            ${actionLabel('again')}
          </button>
          <button class="big-btn go" data-act="next">
            ${t.seen < steps.length - 1 ? tr('▶ Next step') : tr('✔ Now my turn')}
          </button>
        </div>
      </div>`;
    }
    return html`<div class="model">
      <p class="model-title">${tr`${html`<b>${t.show.name}</b>`} · Your turn: do it for real`}</p>
      <ol class="model-done" data-drop="done" aria-label="${tr`Done`}">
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
        ${t.order.map(
          i =>
            html`<button
              ${kept(t.done.includes(i), 'card')}
              class="model-card ${st.wrongId === String(i) ? 'nope' : ''}"
              data-act="did"
              data-arg="${i}"
              data-drag="${i}"
            >
              ${picture(steps[i][0])}<span>${steps[i][1]}</span> ${keptTick(t.done.includes(i))}
            </button>`
        )}
      </div>
    </div>`;
  },
  act: {
    replay(t) {
      if (t.phase !== 'watch') return;
      t.replays = (t.replays || 0) + 1;
      return 'say';
    },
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
        st.wrongSay = tr`Teddy did “${t.show.steps[t.done.length][1]}” first.`;
        return 'wrong';
      }
      t.done.push(i);
      if (t.done.length === t.show.steps.length) return 'right';
      st.sayNow = tr`Done: ${t.show.steps[i][1]}.`;
      return 'step';
    }
  },
  drop(t, st, drag, drop) {
    return drop === 'done' ? this.act.did(t, st, drag) : undefined;
  },
  praise: t => tr`You did it, just like Teddy: ${t.show.name.toLowerCase()}!`
};
