// I need help: something the child wants is stuck (the cookie jar lid, a toy on a high shelf, a stuck
// zip). Try it first and see that it is stuck, then give Teddy the "Help please" card (drag or tap).
// Teddy really helps (twists the lid with both paws, reaches up to the shelf), then the child uses the
// thing: the cookie goes on a plate, the juice is poured, the ball is thrown to Teddy. Asking for help or a break instead of getting upset is
// functional communication training, one of the best-supported practices. Other talking-board words
// get a natural answer, not a "wrong": Teddy just does not know that help is needed.
import { tr, localize } from '../core/i18n.js';
import { html, raw } from '../core/html.js';
import { picture, label } from '../data/vocab.js';
import { pickTarget } from '../engine/session.js';
import { rng } from '../core/util.js';
import { teddy, ICONS } from '../art/scenes.js';
import { arm, pic, stage, OUT_LINE } from '../art/actor.js';

export const STUCK = {
  jar: {
    name: 'The cookie jar',
    thing: 'jar',
    prize: 'cookie',
    want: 'Get a cookie from the jar.',
    tryIt: 'Open the jar',
    stuck: 'The lid is stuck tight!',
    fixed: 'Teddy twists the lid. Pop! Here is your cookie.',
    act: 'twist',
    pop: 'Pop!',
    use: ['plate', 'Put the cookie on your plate.', 'Crunch! A yummy cookie.']
  },
  shelf: {
    name: 'The high shelf',
    thing: 'shelf',
    prize: 'ball',
    want: 'Get the ball from the high shelf.',
    tryIt: 'Reach for the ball',
    stuck: 'The shelf is too high!',
    fixed: 'Teddy reaches up and lifts it down. Here is your ball.',
    act: 'reach',
    use: ['teddy', 'Throw the ball to Teddy!', 'Teddy catches the ball!']
  },
  zip: {
    name: 'The stuck zip',
    thing: 'backpack',
    prize: 'book',
    want: 'Get your book out of the bag.',
    tryIt: 'Open the bag',
    stuck: 'The zip is stuck!',
    fixed: 'Teddy wiggles the zip. It opens. Here is your book.',
    act: 'twist',
    pop: 'Zzzip!',
    use: ['teddy', 'Give the book to Teddy and read it together.', 'Teddy opens the book. Story time!']
  },
  bottle: {
    name: 'The tight bottle',
    thing: 'bottle',
    prize: 'juice',
    want: 'Have a drink from the bottle.',
    tryIt: 'Open the bottle',
    stuck: 'The cap is too tight!',
    fixed: 'Teddy turns the cap. It opens. Here is your drink.',
    act: 'twist',
    pop: 'Click!',
    use: ['cup', 'Pour the juice into the cup.', 'Glug, glug! A cup of juice.']
  },
  paint: {
    name: 'The paint pot',
    thing: 'paint',
    prize: 'paintbrush',
    want: 'Open the paint and start painting.',
    tryIt: 'Open the paint pot',
    stuck: 'The lid will not come off!',
    fixed: 'Teddy pulls off the lid. Now you can paint.',
    act: 'twist',
    pop: 'Pop!',
    use: ['paper', 'Paint on the paper!', 'What a lovely painting!']
  }
};
localize(STUCK, '*');
const WORDS = {
  help: ['✋', 'Help please', ''],
  more: ['➕', 'More', 'More? Teddy does not know what you need. {stuck}'],
  done: ['🏁', 'All done', 'All done? Teddy puts the {t} away… but you still want it!'],
  look: ['👀', 'Look', 'Teddy looks. “Yes, I see it.” {stuck}']
};
localize(WORDS, '*');

// Teddy helping: the stuck thing held in both paws and twisted, or a paw up at the high shelf.
// When `done`, Teddy holds what the child gave him (the ball or the book).
function teddyScene(t) {
  const thing = t.s.thing,
    prize = t.s.prize;
  if (t.used && t.s.use[0] === 'teddy')
    return stage({
      arms: arm('l', 59) + arm('r', 59),
      holding: pic(prize, 48, 102, 44),
      box: '-10 -14 160 214'
    });
  if (t.s.act === 'reach')
    return stage({
      arms: arm('l') + arm('r', -150),
      // The shelf, up beside Teddy's head; the ball sits on it, at Teddy's paw.
      back: `<rect x="104" y="72" width="44" height="7" rx="2" fill="#b8865a" stroke="${OUT_LINE}" stroke-width="1.5"/>`,
      front: t.phase === 'helping' ? `<g class="help-ball">${pic(prize, 103, 50, 22)}</g>` : '',
      box: '-10 -14 170 214'
    });
  return stage({
    arms: arm('l', 59, { motion: 'rub' }) + arm('r', 59, { motion: 'rub' }),
    holding:
      pic(thing, 46, 96, 48) +
      `<text class="help-pop" x="96" y="92" font-size="16" font-weight="800" fill="#e2675b">${t.s.pop || tr('Pop!')}</text>`,
    box: '-10 -14 160 214'
  });
}

/** Where the child uses the thing, and how it looks afterwards. */
function useSpot(t) {
  const [to] = t.s.use;
  if (to === 'teddy') return '';
  const done = t.used;
  let body = picture(to);
  if (done && to === 'plate')
    body = html`${picture('plate')}<span class="on-plate">${picture(t.s.prize)}</span>`;
  if (done && to === 'cup')
    body = html`<span class="pour">${picture(t.s.prize)}</span
      ><span class="pour-stream" aria-hidden="true"></span>${picture('cup')}`;
  if (done && to === 'paper')
    body = html`${picture('paper')}${raw(
      `<svg class="painted" viewBox="0 0 100 100" aria-hidden="true"><path d="M20 60Q35 30 50 55T80 45" fill="none" stroke="#e2675b" stroke-width="7" stroke-linecap="round"/><circle cx="34" cy="38" r="9" fill="#f2c53d"/><path d="M24 74H76" stroke="#5fb0e8" stroke-width="6" stroke-linecap="round"/></svg>`
    )}`;
  return html`<div
    class="help-use ${done ? 'done' : ''}"
    data-drop="use"
    data-act="use"
    role="button"
    tabindex="0"
    aria-label="${t.s.use[1]}"
  >
    ${body}
  </div>`;
}

export default {
  id: 'help',
  icon: ICONS.help,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const r = rng(seed + round * 79);
    const s = STUCK[target] || STUCK.jar;
    const words = ['help', ...r.shuffle(['more', 'done', 'look']).slice(0, state.child.calm ? 1 : 2)];
    return { target, s, words: r.shuffle(words), tried: false, helped: false };
  },
  say: t =>
    t.helped
      ? t.s.use[1]
      : t.tried
        ? tr`${t.s.stuck} What can you say to Teddy?`
        : `${t.s.want} ${t.s.tryIt}.`,
  model: t => (t.helped ? t.s.use[1] : tr('Give Teddy the “Help please” card.')),
  cue: t =>
    t.helped
      ? t.s.use[0] === 'teddy'
        ? '[data-act="give"]'
        : '[data-act="use"]'
      : t.tried
        ? '[data-act="word"][data-arg="help"]'
        : '[data-act="tryit"]',
  view(t, st) {
    if (t.helped) {
      const toTeddy = t.s.use[0] === 'teddy';
      return html`<div class="help-game helped">
        <p class="help-want done">✔ ${t.s.fixed}</p>
        <div class="help-scene">
          <div
            class="help-teddy actor-wrap"
            ${toTeddy && !t.used
              ? html`data-drop="use" data-act="give" role="button" tabindex="0" aria-label="${t.s.use[1]}"`
              : html`role="img" aria-label="${tr`Teddy`}"`}
          >
            ${raw(teddyScene(t))}
          </div>
          ${useSpot(t)}
        </div>
        ${t.used
          ? ''
          : html`<button
              class="help-prize-btn"
              data-act="${toTeddy ? 'give' : 'use'}"
              data-drag="prize"
              aria-label="${t.s.use[1]}"
            >
              ${picture(t.s.prize)}<b>${tr`Your ${label(t.s.prize)}`}</b>
            </button>`}
      </div>`;
    }
    return html`<div class="help-game">
      ${t.helped
        ? ''
        : html`<p class="help-want">
            <span class="help-want-pic">${picture(t.s.prize)}</span
            >${tr`You want: ${html`<b>${tr`the ${label(t.s.prize)}`}</b>`}`}
          </p>`}
      <div class="help-scene">
        <button
          class="help-thing ${t.tried && !t.helped ? 'stuck' : ''} ${t.helped ? 'open' : ''} ${st.wobble
            ? 'wobble'
            : ''}"
          data-act="tryit"
          aria-label="${t.s.tryIt}"
        >
          ${picture(t.s.thing)} ${t.tried && !t.helped ? html`<b class="help-stuck">${t.s.stuck}</b>` : ''}
        </button>
        <div class="help-teddy" data-drop="teddy" role="img" aria-label="${tr`Teddy`}">${raw(teddy())}</div>
      </div>
      <div class="help-board" role="group" aria-label="${tr`Talking board`}">
        ${t.words.map(
          w =>
            html`<button
              class="aac help-word ${w === 'help' ? 'core' : ''} ${st.wrongId === w ? 'nope' : ''}"
              data-act="word"
              data-arg="${w}"
              data-drag="${w}"
            >
              <span class="help-icon" aria-hidden="true">${WORDS[w][0]}</span><b>${WORDS[w][1]}</b>
            </button>`
        )}
      </div>
    </div>`;
  },
  act: {
    tryit(t, st) {
      if (t.helped) return;
      t.tried = true;
      st.wobble = true;
      st.sayNow = `${t.s.stuck}`;
      return 'step';
    },
    word(t, st, w) {
      if (t.helped || !WORDS[w]) return;
      st.wobble = false;
      if (w !== 'help') {
        st.wrongId = w;
        st.sayNow = !t.tried
          ? tr`${WORDS[w][1]}? First try it yourself: ${t.s.tryIt.toLowerCase()}.`
          : WORDS[w][2].replace('{t}', label(t.s.thing)).replace('{stuck}', t.s.stuck);
        return 'miss';
      }
      t.tried = true;
      t.helped = true;
      t.phase = 'helping';
      st.sayNow = tr`“Help please!” ${t.s.fixed}`;
      return 'step';
    },
    use(t, st) {
      if (!t.helped || t.used) return;
      t.used = true;
      t.phase = 'done';
      st.sayNow = t.s.use[2];
      return 'right';
    },
    give(t, st) {
      if (!t.helped || t.used || t.s.use[0] !== 'teddy') return;
      return this.use(t, st);
    }
  },
  drop(t, st, drag, drop) {
    if (drop === 'teddy') return this.act.word(t, st, drag);
    if (drop === 'use' && drag === 'prize') return this.act.use(t, st);
  },
  praise: () => tr('You asked for help, and it worked!')
};
