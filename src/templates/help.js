// I need help: something the child wants is stuck (the cookie jar lid, a toy on a high shelf, a stuck
// zip). Try it first and see that it is stuck, then give Teddy the "Help please" card (drag or tap).
// Teddy helps, and the child gets the thing. Asking for help or a break instead of getting upset is
// functional communication training, one of the best-supported practices. Other talking-board words
// get a natural answer, not a "wrong": Teddy just does not know that help is needed.
import { html, raw } from '../core/html.js';
import { picture, label } from '../data/vocab.js';
import { pickTarget } from '../engine/session.js';
import { rng } from '../core/util.js';
import { teddy, ICONS } from '../art/scenes.js';

export const STUCK = {
  jar: {
    name: 'The cookie jar',
    thing: 'jar',
    prize: 'cookie',
    want: 'Get a cookie from the jar.',
    tryIt: 'Open the jar',
    stuck: 'The lid is stuck tight!',
    fixed: 'Teddy twists the lid. Pop! Here is your cookie.'
  },
  shelf: {
    name: 'The high shelf',
    thing: 'shelf',
    prize: 'ball',
    want: 'Get the ball from the high shelf.',
    tryIt: 'Reach for the ball',
    stuck: 'The shelf is too high!',
    fixed: 'Teddy reaches up and lifts it down. Here is your ball.'
  },
  zip: {
    name: 'The stuck zip',
    thing: 'backpack',
    prize: 'book',
    want: 'Get your book out of the bag.',
    tryIt: 'Open the bag',
    stuck: 'The zip is stuck!',
    fixed: 'Teddy wiggles the zip. It opens. Here is your book.'
  },
  bottle: {
    name: 'The tight bottle',
    thing: 'bottle',
    prize: 'juice',
    want: 'Have a drink from the bottle.',
    tryIt: 'Open the bottle',
    stuck: 'The cap is too tight!',
    fixed: 'Teddy turns the cap. It opens. Here is your drink.'
  },
  paint: {
    name: 'The paint pot',
    thing: 'paint',
    prize: 'paintbrush',
    want: 'Open the paint and start painting.',
    tryIt: 'Open the paint pot',
    stuck: 'The lid will not come off!',
    fixed: 'Teddy pulls off the lid. Now you can paint.'
  }
};
const WORDS = {
  help: ['✋', 'Help please', ''],
  more: ['➕', 'More', 'More? Teddy does not know what you need. {stuck}'],
  done: ['🏁', 'All done', 'All done? Teddy puts the {t} away… but you still want it!'],
  look: ['👀', 'Look', 'Teddy looks. “Yes, I see it.” {stuck}']
};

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
    t.helped ? t.s.fixed : t.tried ? `${t.s.stuck} What can you say to Teddy?` : `${t.s.want} ${t.s.tryIt}.`,
  model: () => 'Give Teddy the “Help please” card.',
  cue: t => (t.tried ? '[data-act="word"][data-arg="help"]' : '[data-act="tryit"]'),
  view(t, st) {
    return html`<div class="help-game">
      ${t.helped
        ? ''
        : html`<p class="help-want">
            <span class="help-want-pic">${picture(t.s.prize)}</span>You want: <b>the ${label(t.s.prize)}</b>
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
        <div class="help-teddy" data-drop="teddy" role="img" aria-label="Teddy">
          ${raw(teddy())} ${t.helped ? html`<span class="help-prize">${picture(t.s.prize)}</span>` : ''}
        </div>
      </div>
      <div class="help-board" role="group" aria-label="Talking board">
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
          ? `${WORDS[w][1]}? First try it yourself: ${t.s.tryIt.toLowerCase()}.`
          : WORDS[w][2].replace('{t}', label(t.s.thing)).replace('{stuck}', t.s.stuck);
        return 'miss';
      }
      t.tried = true;
      t.helped = true;
      st.sayNow = '“Help please!”';
      return 'right';
    }
  },
  drop(t, st, drag, drop) {
    return drop === 'teddy' ? this.act.word(t, st, drag) : undefined;
  },
  praise: t => `${t.s.fixed} Asking for help works!`
};
