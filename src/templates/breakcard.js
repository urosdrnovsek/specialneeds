// I need a break: something gets too much for Teddy (loud music, a long puzzle, a noisy lunch hall…).
// The child gives Teddy the "Break please" card (drag or tap). Teddy may rest: the child takes him to
// the quiet corner, gives him what helps (a drink of water, a book, a soft ball, a blanket) and
// breathes with him until he is calm. Then the break is over: the child brings Teddy back and they
// finish what he was doing together. Asking for a break instead of getting upset, and then coming back,
// is functional communication training. Other talking-board words get a natural answer, not a "wrong".
import { tr, localize, lowerFirst } from '../core/i18n.js';
import { html, raw } from '../core/html.js';
import { picture } from '../data/vocab.js';
import { pickTarget } from '../engine/session.js';
import { rng } from '../core/util.js';
import { ICONS } from '../art/scenes.js';
import { arm, pic, stage, OUT_LINE } from '../art/actor.js';

export const BUSY = {
  music: {
    name: 'Music class',
    thing: 'drum',
    busy: 'Music class is very loud today.',
    goal: 'play the drum',
    finish: 'Play one soft beat on the drum.',
    finished: 'Boom! One soft beat. Teddy played the drum.',
    act: 'Play the drum'
  },
  puzzle: {
    name: 'The big puzzle',
    thing: 'jigsaw-puzzle',
    piece: 'puzzle-piece',
    busy: 'The puzzle is long and tricky.',
    goal: 'finish the puzzle',
    finish: 'Put the last piece in the puzzle.',
    finished: 'Click! The last piece is in. Teddy finished the puzzle.',
    act: 'Put in the last piece'
  },
  lunch: {
    name: 'The lunch hall',
    thing: 'sandwich',
    busy: 'The lunch hall is noisy and busy.',
    goal: 'eat his lunch',
    finish: 'Give Teddy his sandwich.',
    finished: 'Munch! Teddy eats his sandwich.',
    act: 'Give Teddy the sandwich'
  },
  writing: {
    name: 'Writing time',
    thing: 'notebook',
    busy: 'The writing is getting hard.',
    goal: 'finish his writing',
    finish: 'Help Teddy write the last word.',
    finished: 'Done! Teddy wrote the last word.',
    act: 'Write the last word'
  },
  shop: {
    name: 'The busy shop',
    thing: 'shopping-cart',
    piece: 'apple',
    busy: 'The shop is busy and bright.',
    goal: 'finish the shopping',
    finish: 'Put the apple in the trolley.',
    finished: 'In it goes! Teddy finished the shopping.',
    act: 'Put the apple in the trolley'
  }
};
localize(BUSY, '*');
/** What helps Teddy rest in the quiet corner. Every one is a good choice. */
export const RESTS = {
  'water-cup': ['a drink of water', 'Teddy has a slow drink of water.'],
  book: ['a quiet book', 'Teddy looks at a quiet book.'],
  'plush-ball': ['a soft ball to squeeze', 'Teddy squeezes the soft ball.'],
  blanket: ['a soft blanket', 'Teddy holds the soft blanket.']
};
localize(RESTS, '*');
const WORDS = {
  break: ['🛑', 'Break please'],
  more: ['➕', 'More'],
  done: ['🏁', 'All done'],
  help: ['✋', 'Help']
};
localize(WORDS, '*');
const BREATHS = 3;

/** Teddy, upset or calm, with lines round his head for "too much" (fewer as he calms), holding what
 * helps him rest in both paws. Standing on the floor (no sitting, so no seat is needed). */
function teddyArt(t) {
  const lines = t.phase === 'busy' || t.phase === 'choose' ? 3 : Math.max(0, BREATHS - t.breaths);
  const mood = lines >= 3 ? 'upset' : lines ? 'ok' : 'happy';
  const zig = (x, flip) =>
    `<path d="M${x} 20l${flip ? -8 : 8} 6l${flip ? 8 : -8} 6l${flip ? -8 : 8} 6" fill="none" stroke="#e2675b" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
  const busy = [
    zig(8, false),
    zig(132, true),
    `<path d="M58 -6l6 8l6 -8l6 8" fill="none" stroke="#e2675b" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`
  ]
    .slice(0, lines)
    .join('');
  const holding = t.rest && t.where === 'corner';
  return stage({
    mood,
    arms: holding ? arm('l', 59) + arm('r', 59) : undefined,
    holding: holding ? pic(t.rest, 48, 102, 44) : '',
    front: `<g class="brk-lines">${busy}</g>`,
    box: '-10 -14 160 214'
  });
}

/** What Teddy was doing, before and after he finished it. */
function taskArt(t) {
  const b = t.b;
  if (!t.finished)
    return html`<span class="brk-thing">${picture(b.thing)}</span>${b.piece
        ? html`<span class="brk-piece-gap" aria-hidden="true"></span>`
        : ''}`;
  if (t.target === 'puzzle')
    return html`<span class="brk-thing done"
      >${picture(b.thing)}<span class="brk-in">${picture(b.piece)}</span></span
    >`;
  if (t.target === 'shop')
    return html`<span class="brk-thing done"
      >${picture(b.thing)}<span class="brk-in in-cart">${picture(b.piece)}</span></span
    >`;
  if (t.target === 'writing')
    return html`<span class="brk-thing done"
      >${picture(b.thing)}${raw(
        `<svg class="brk-written" viewBox="0 0 100 40" aria-hidden="true"><path d="M6 26Q14 8 22 26T38 26T54 26" fill="none" stroke="${OUT_LINE}" stroke-width="4" stroke-linecap="round"/><path d="M66 22l8 8l18 -20" fill="none" stroke="#2f8f5b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`
      )}</span
    >`;
  if (t.target === 'music')
    return html`<span class="brk-thing done"
      >${picture(b.thing)}<b class="brk-boom" aria-hidden="true">${tr`Boom!`}</b></span
    >`;
  return html`<span class="brk-thing done bitten">${picture(b.thing)}</span>`;
}

export default {
  id: 'breakcard',
  icon: ICONS.calm,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const r = rng(seed + round * 83);
    const b = BUSY[target] || BUSY.music;
    const words = r.shuffle([
      'break',
      ...r.shuffle(['more', 'done', 'help']).slice(0, state.child.calm ? 1 : 2)
    ]);
    const rests = r.shuffle(Object.keys(RESTS)).slice(0, state.child.calm ? 2 : 3);
    // phase: busy (ask) → choose (to the quiet corner, pick what helps) → rest (breathe) → back → done
    return { target, b, words, rests, phase: 'busy', where: 'task', rest: null, breaths: 0, finished: false };
  },
  say(t) {
    if (t.phase === 'busy') return tr`${t.b.busy} It is too much for Teddy. What can Teddy say?`;
    if (t.phase === 'choose')
      return t.where === 'corner'
        ? tr('What helps Teddy rest? Give him one.')
        : tr('Take Teddy to the quiet corner.');
    if (t.phase === 'rest') return tr('Breathe slowly with Teddy: tap Teddy for each breath.');
    if (t.phase === 'back')
      return t.where === 'corner' ? tr`Teddy feels calm. Break over: bring Teddy back.` : t.b.finish;
    return t.b.finished;
  },
  model: t => (t.phase === 'busy' ? tr('Give Teddy the “Break please” card.') : null),
  cue(t) {
    if (t.phase === 'busy') return '[data-act="word"][data-arg="break"]';
    if (t.phase === 'choose') return t.where === 'corner' ? '[data-act="rest"]' : '[data-act="corner"]';
    if (t.phase === 'rest') return '[data-act="breathe"]';
    if (t.phase === 'back') return t.where === 'corner' ? '[data-act="back"]' : '[data-act="finish"]';
    return null;
  },
  view(t, st) {
    const inCorner = t.where === 'corner';
    const canMove = (t.phase === 'choose' && !inCorner) || (t.phase === 'back' && inCorner);
    const teddyEl = html`<div
      class="brk-teddy actor-wrap ${t.phase === 'rest' ? 'breathing' : ''}"
      ${canMove ? html`data-drag="teddy"` : ''}
      ${t.phase === 'rest'
        ? html`data-act="breathe" role="button" tabindex="0"
          aria-label="${tr`Breathe with Teddy (${t.breaths} of ${BREATHS})`}"`
        : html`role="img" aria-label="${tr`Teddy`}"`}
      ${t.phase === 'busy' ? html`data-drop="teddy"` : ''}
      ${t.phase === 'choose' && inCorner ? html`data-drop="teddy"` : ''}
    >
      ${raw(teddyArt(t))}
    </div>`;
    const breathDots =
      t.phase === 'rest' || (inCorner && t.phase === 'back')
        ? html`<p class="brk-breaths" aria-hidden="true">
            ${Array.from({ length: BREATHS }, (_, i) => html`<i class="${i < t.breaths ? 'on' : ''}"></i>`)}
          </p>`
        : '';
    const finishing = t.phase === 'back' && !inCorner;
    return html`<div class="brk is-${t.phase}">
      <div class="brk-places">
        <div
          class="brk-place brk-task ${finishing ? 'ready' : ''}"
          ${t.phase === 'back' && inCorner
            ? html`data-drop="task" data-act="back" role="button" tabindex="0"
              aria-label="${tr`Back to ${lowerFirst(t.b.name)}`}"`
            : ''}
          ${finishing ? html`data-drop="finish"` : ''}
        >
          <b class="brk-name">${t.b.name}</b>
          <div class="brk-task-art">${taskArt(t)}</div>
          ${inCorner ? '' : teddyEl}
        </div>
        <div
          class="brk-place brk-corner ${inCorner ? 'here' : ''}"
          ${t.phase === 'choose' && !inCorner
            ? html`data-drop="corner" data-act="corner" role="button" tabindex="0"
              aria-label="${tr`The quiet corner`}"`
            : ''}
        >
          <b class="brk-name">${tr`Quiet corner`}</b>
          <span class="brk-rug" aria-hidden="true"></span>
          ${inCorner ? html`${teddyEl}${breathDots}` : ''}
        </div>
      </div>
      ${t.phase === 'busy'
        ? html`<div class="brk-board" role="group" aria-label="${tr`Talking board`}">
            ${t.words.map(
              w =>
                html`<button
                  class="aac brk-word ${w === 'break' ? 'core' : ''} ${st.wrongId === w ? 'nope' : ''}"
                  data-act="word"
                  data-arg="${w}"
                  data-drag="${w}"
                >
                  <span class="help-icon" aria-hidden="true">${WORDS[w][0]}</span><b>${WORDS[w][1]}</b>
                </button>`
            )}
          </div>`
        : t.phase === 'choose' && inCorner
          ? html`<div class="brk-rests" role="group" aria-label="${tr`What helps Teddy rest`}">
              ${t.rests.map(
                id =>
                  html`<button class="brk-rest" data-act="rest" data-arg="${id}" data-drag="rest:${id}">
                    ${picture(id)}<b>${RESTS[id][0]}</b>
                  </button>`
              )}
            </div>`
          : finishing
            ? html`<div class="brk-rests">
                <button
                  class="brk-rest brk-go"
                  data-act="finish"
                  ${t.b.piece ? html`data-drag="piece"` : ''}
                  aria-label="${t.b.act}"
                >
                  ${picture(t.b.piece || t.b.thing)}<b>${t.b.act}</b>
                </button>
              </div>`
            : ''}
    </div>`;
  },
  act: {
    word(t, st, w) {
      if (t.phase !== 'busy' || !WORDS[w]) return;
      if (w !== 'break') {
        st.wrongId = w;
        st.sayNow =
          w === 'more'
            ? tr('More? Teddy does not want more noise and fuss. It is already too much.')
            : w === 'done'
              ? tr`All done? Teddy still wants to ${t.b.goal}. He only needs a short rest first.`
              : tr`Help? Teddy can do it. It is just too much right now.`;
        return 'miss';
      }
      t.phase = 'choose';
      st.sayNow = tr('“Break please!” Yes, Teddy can have a break. Take him to the quiet corner.');
      return 'step';
    },
    corner(t, st) {
      if (t.phase !== 'choose' || t.where === 'corner') return;
      t.where = 'corner';
      st.sayNow = tr('Teddy is in the quiet corner. What helps him rest?');
      return 'step';
    },
    rest(t, st, id) {
      if (t.phase !== 'choose' || t.where !== 'corner') return;
      if (!RESTS[id]) id = t.rests[0];
      t.rest = id;
      t.phase = 'rest';
      st.sayNow = tr`${RESTS[id][1]} Now breathe slowly with him.`;
      return 'step';
    },
    breathe(t, st) {
      if (t.phase !== 'rest') return;
      t.breaths++;
      if (t.breaths < BREATHS) {
        st.sayNow =
          t.breaths === 1
            ? tr('Breathe in… and out. Teddy feels a little calmer.')
            : tr('In… and out. Nearly calm.');
        return 'step';
      }
      t.phase = 'back';
      st.sayNow = tr('Teddy feels calm. Break over! Bring Teddy back.');
      return 'step';
    },
    back(t, st) {
      if (t.phase !== 'back' || t.where !== 'corner') return;
      t.where = 'task';
      st.sayNow = tr`Teddy is back. ${t.b.finish}`;
      return 'step';
    },
    finish(t, st) {
      if (t.phase !== 'back' || t.where !== 'task' || t.finished) return;
      t.finished = true;
      t.phase = 'done';
      return 'right';
    }
  },
  drop(t, st, drag, drop) {
    if (drop === 'teddy' && WORDS[drag]) return this.act.word(t, st, drag);
    if (drop === 'teddy' && drag.startsWith('rest:')) return this.act.rest(t, st, drag.slice(5));
    if (drop === 'corner' && drag === 'teddy') return this.act.corner(t, st);
    if (drop === 'task' && drag === 'teddy') return this.act.back(t, st);
    if (drop === 'finish' && drag === 'piece') return this.act.finish(t, st);
  },
  doneSay: t => tr`${t.b.finished} A break, then back to it!`,
  praise: () => tr('You asked for a break, rested, and came back!')
};
