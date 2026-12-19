// I didn't understand: Teddy is cooking and asks the child to pass him things. Some requests are clear;
// some are not: he mumbles the word, there are two of the thing he asks for, or he uses a word the child
// may not know. The child notices and asks (“Say it again”, “Which one?”, “What is that?”), then passes
// the right thing by tapping it or dragging it to Teddy. Each thing goes into the bowl (or Teddy uses
// it) until the food is made. Asking when a message is unclear, and not when it is clear, is comprehension
// monitoring (Dollaghan & Kaston, 1986). Guessing is never marked wrong: a guess gets a natural answer.
import { tr, localize } from '../core/i18n.js';
import { html, raw } from '../core/html.js';
import { picture, pictureUrl, label } from '../data/vocab.js';
import { pickTarget } from '../engine/session.js';
import { rng } from '../core/util.js';
import { ICONS, teddy } from '../art/scenes.js';
import { OUT_LINE } from '../art/actor.js';

/** What goes into the bowl, drawn inside it (bowl inside spans x 34–146, the surface is at y 130). */
const FOOD = {
  egg: '<ellipse cx="72" cy="128" rx="20" ry="7" fill="#fff" stroke="#e6dccb" stroke-width="2"/><circle cx="72" cy="127" r="7" fill="#f2b632"/>',
  milk: '<ellipse cx="90" cy="130" rx="50" ry="8" fill="#fbfaf4" stroke="#e6dccb" stroke-width="2"/>',
  butter:
    '<rect x="96" y="118" width="26" height="14" rx="3" fill="#f7dc6f" stroke="#d9b94a" stroke-width="2"/>',
  lettuce:
    '<path d="M44 132Q52 112 66 128Q74 110 88 128Q98 112 110 130" fill="#7cbf5a" stroke="#4f8f3a" stroke-width="2"/>',
  tomato:
    '<circle cx="102" cy="124" r="9" fill="#e2675b" stroke="#b84a40" stroke-width="2"/><circle cx="120" cy="128" r="7" fill="#e2675b" stroke="#b84a40" stroke-width="2"/>',
  cucumber:
    '<circle cx="62" cy="126" r="7" fill="#bfe3a5" stroke="#4f8f3a" stroke-width="3"/><circle cx="80" cy="129" r="6" fill="#bfe3a5" stroke="#4f8f3a" stroke-width="3"/>',
  carrot:
    '<path d="M96 132L120 116M104 134L126 122" stroke="#ef8f3b" stroke-width="6" stroke-linecap="round"/>',
  cheese: '<path d="M56 132L70 116L80 132Z" fill="#f5c84c" stroke="#d29b2a" stroke-width="2"/>'
};
/** Mixed, finished contents of the bowl. */
const MIXED = {
  batter: '<ellipse cx="90" cy="130" rx="54" ry="9" fill="#f3d58a" stroke="#d9b45e" stroke-width="2"/>',
  salad:
    '<path d="M38 134Q46 104 64 124Q72 100 90 122Q104 100 116 124Q132 106 142 134Z" fill="#7cbf5a" stroke="#4f8f3a" stroke-width="2"/><circle cx="70" cy="122" r="7" fill="#e2675b"/><circle cx="110" cy="120" r="7" fill="#e2675b"/><circle cx="90" cy="126" r="6" fill="#bfe3a5" stroke="#4f8f3a" stroke-width="2"/>',
  dough: '<ellipse cx="90" cy="128" rx="40" ry="11" fill="#ecd3a3" stroke="#c9a46a" stroke-width="2"/>'
};
/** Kitchen tools, with how each one looks (what the child reads and hears before knowing its name). */
export const TOOLS = {
  whisk: ['wire loops on a handle', 'A whisk is for mixing. It has wire loops on a handle.'],
  tongs: ['two arms that pinch', 'Tongs pick food up. They have two arms that pinch, like a beak.'],
  'rolling-pin': ['a long round roller', 'A rolling pin makes dough flat. It is a long round roller.'],
  spoon: ['a little bowl on a handle'],
  fork: ['points on a handle'],
  ladle: ['a deep cup on a long handle'],
  spatula: ['a flat lifter on a handle'],
  sieve: ['a net bowl with tiny holes'],
  grater: ['a box with sharp holes']
};
localize(TOOLS, '*');
/** What Teddy makes: two things go in, then the special tool finishes it. */
export const RECIPES = {
  pancakes: {
    name: 'pancakes',
    food: ['egg', 'milk'],
    tool: 'whisk',
    mixed: 'batter',
    dish: 'pancake',
    done: 'Ta-da! The batter is mixed, and here are the pancakes.'
  },
  salad: {
    name: 'a salad',
    food: ['lettuce', 'tomato', 'cucumber'],
    tool: 'tongs',
    mixed: 'salad',
    dish: null,
    done: 'Ta-da! Teddy mixes the salad with the tongs. Salad for everyone!'
  },
  cookies: {
    name: 'cookies',
    food: ['butter', 'egg'],
    tool: 'rolling-pin',
    mixed: 'dough',
    dish: 'cookie',
    done: 'Ta-da! The dough is rolled flat, and here are the cookies.'
  }
};
localize(RECIPES, '*');
const ASKS = {
  again: ['🔁', 'Say it again'],
  which: ['👆', 'Which one?'],
  what: ['🤔', 'What is that?']
};
localize(ASKS, '*');
/** Which ask answers which kind of unclear request. */
const FIX = { quiet: 'again', which: 'which', word: 'what' };
const name = id => label(id);
const SIZED = ['egg', 'tomato', 'cucumber', 'carrot', 'lettuce'];

/** The request as Teddy says it now (unclear until the child asks, then clear). */
function request(t) {
  const s = t.steps[t.i];
  if (!s) return '';
  if (s.kind === 'quiet' && !s.fixed) return tr('Pass me the mm-mm, please.');
  if (s.kind === 'which' && s.fixed)
    return s.size === 'big'
      ? tr('The big {thing}, please.', { thing: name(s.id) })
      : tr('The small {thing}, please.', { thing: name(s.id) });
  return tr`Pass me the ${name(s.id)}, please.`;
}

/** The kitchen: Teddy (in an apron) behind the counter, the bowl on it, the food once it is made. */
function kitchen(t) {
  const r = t.r;
  const done = t.i >= t.steps.length;
  const inBowl = done
    ? MIXED[r.mixed]
    : t.steps
        .slice(0, t.i)
        .filter(s => FOOD[s.id])
        .map(s => FOOD[s.id])
        .join('');
  // Placed from each picture's drawn edges, so things rest on what holds them. The whisk (loops down)
  // and the tongs (ends down) stand in the bowl: drawn before the bowl's front, which hides their ends.
  // The rolling pin lies across the bowl's rim, on top of it.
  const img = (id, x, y, size, extra = '') =>
    `<image href="${pictureUrl(id)}" x="${x}" y="${y}" width="${size}" height="${size}"${extra}/>`;
  const inside = !done
    ? ''
    : r.tool === 'whisk'
      ? img('whisk', 53, 66, 84, ' transform="rotate(195 95 108)"')
      : r.tool === 'tongs'
        ? img('tongs', 53, 66, 84, ' transform="rotate(-12 95 108)"')
        : '';
  const across = done && r.tool === 'rolling-pin' ? img('rolling-pin', 40, 62, 100) : '';
  const apron = `<path d="M50 102H90L94 154H46Z" fill="#fff" stroke="${OUT_LINE}" stroke-width="2"/><path d="M58 126H82" stroke="#e2675b" stroke-width="3" stroke-linecap="round"/>`;
  const bear = teddy({ mood: t.oops ? 'ok' : 'happy', wear: apron }).replace(
    '<svg viewBox="0 0 140 200" class="teddy"',
    '<svg x="262" y="18" width="133" height="190" overflow="visible" viewBox="0 0 140 200" class="teddy"'
  );
  // The food that was made. The pancakes picture has its own plate, standing on the counter; the cookies
  // (drawn face on) are squashed flat and stacked on a plate, so they lie on it.
  const flat = (x, cy) =>
    img('cookie', x - 25, cy - 25, 50, ` transform="translate(0 ${cy}) scale(1 .4) translate(0 ${-cy})"`);
  const dish = !done
    ? ''
    : r.dish === 'pancake'
      ? img('pancake', 170, 93, 84)
      : r.dish === 'cookie'
        ? `<ellipse cx="212" cy="158" rx="44" ry="8" fill="#fff" stroke="${OUT_LINE}" stroke-width="2.5"/>${flat(206, 151)}${flat(214, 145)}${flat(209, 139)}`
        : '';
  return `<svg class="actor clr-art" viewBox="0 0 420 250" role="img" aria-label="${
    done
      ? r.done
      : tr`Teddy's kitchen. In the bowl: ${
          t.steps
            .slice(0, t.i)
            .map(s => name(s.id))
            .join(', ') || tr('nothing yet')
        }.`
  }"><rect width="420" height="250" rx="22" fill="#fbf3e6"/><rect x="20" y="22" width="120" height="70" rx="10" fill="#e7f1f6"/><path d="M80 22V92M20 57H140" stroke="#d6c4a6" stroke-width="4"/>${bear}<rect x="0" y="166" width="420" height="12" fill="#c99a68"/><rect x="0" y="178" width="420" height="72" fill="#e3c39b"/><path d="M140 178V250M280 178V250" stroke="#d1ad80" stroke-width="3"/><ellipse cx="90" cy="130" rx="58" ry="12" fill="#c46f52"/>${inBowl}${inside}<path d="M30 130Q34 166 90 166Q146 166 150 130Q120 140 90 140Q60 140 30 130Z" fill="#e88c6a" stroke="${OUT_LINE}" stroke-width="2.5"/>${across}${dish}</svg>`;
}

export default {
  id: 'clarify',
  icon: ICONS.ask,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const r0 = rng(seed + round * 89);
    const r = RECIPES[target] || RECIPES.pancakes;
    const food = r0.shuffle(r.food).slice(0, 2);
    // One of the two things is asked for clearly; the other is mumbled or there are two of it (a big
    // and a small one: only for things where size makes sense, so never “the big milk”).
    let unclear = r0.pick(['quiet', 'which']);
    let at = r0.pick([0, 1]);
    if (unclear === 'which' && !SIZED.includes(food[at])) {
      if (SIZED.includes(food[1 - at])) at = 1 - at;
      else unclear = 'quiet';
    }
    const kinds = [0, 1].map(n => (n === at ? unclear : 'clear'));
    const few = state.child.calm || state.child.band === '3-5';
    const otherFood = Object.keys(FOOD).filter(f => !food.includes(f));
    const otherTools = Object.keys(TOOLS).filter(x => !TOOLS[x][1]);
    const steps = food.map((id, n) => {
      const kind = kinds[n];
      const size = kind === 'which' ? r0.pick(['big', 'small']) : null;
      const others = r0.shuffle(otherFood).slice(0, few ? 1 : 2);
      const tray =
        kind === 'which'
          ? [`${id}:big`, `${id}:small`, ...others]
          : [id, ...others, ...(few ? [] : [r0.pick(otherFood.filter(o => !others.includes(o)))])];
      return { id, kind, size, fixed: false, tray: r0.shuffle(tray) };
    });
    steps.push({
      id: r.tool,
      kind: 'word',
      fixed: false,
      tray: r0.shuffle([r.tool, ...r0.shuffle(otherTools).slice(0, few ? 1 : 2)])
    });
    return { target, r, steps, i: 0, oops: false, asked: 0, guessed: 0 };
  },
  say(t) {
    if (t.i >= t.steps.length) return t.r.done;
    return tr`Teddy says: “${request(t)}”`;
  },
  model(t) {
    const s = t.steps[t.i];
    if (!s || s.fixed || s.kind === 'clear') return null;
    return tr`Tap “${ASKS[FIX[s.kind]][1]}”.`;
  },
  cue(t) {
    const s = t.steps[t.i];
    if (!s) return null;
    if (s.kind !== 'clear' && !s.fixed) return `[data-act="ask"][data-arg="${FIX[s.kind]}"]`;
    return `[data-act="give"][data-arg="${s.kind === 'which' ? `${s.id}:${s.size}` : s.id}"]`;
  },
  view(t, st) {
    const s = t.steps[t.i];
    const done = !s;
    const isTool = s?.kind === 'word';
    return html`<div class="clr ${done ? 'is-done' : ''}">
      <div class="clr-scene" data-drop="teddy">
        ${raw(kitchen(t))}
        ${done
          ? ''
          : html`<p class="clr-bubble" aria-hidden="true">
              ${s.kind === 'quiet' && !s.fixed
                ? tr`Pass me the ${html`<span class="clr-mumble">${tr`mm-mm`}</span>`}, please.`
                : request(t)}
            </p>`}
      </div>
      ${done
        ? ''
        : html`<div class="clr-tray" role="group" aria-label="${tr`Things on the counter`}">
              ${s.tray.map(arg => {
                const [id, size] = arg.split(':');
                const label = isTool
                  ? TOOLS[id][0]
                  : size
                    ? size === 'big'
                      ? tr('big {thing}', { thing: name(id) })
                      : tr('small {thing}', { thing: name(id) })
                    : name(id);
                return html`<button
                  class="clr-item ${size ? 'is-' + size : ''} ${st.wrongId === arg ? 'nope' : ''}"
                  data-act="give"
                  data-arg="${arg}"
                  data-drag="${arg}"
                  aria-label="${label}"
                >
                  <span class="clr-pic">${picture(id)}</span><b>${label}</b>
                </button>`;
              })}
            </div>
            <div class="clr-board" role="group" aria-label="${tr`Ask Teddy`}">
              ${Object.keys(ASKS).map(
                a =>
                  html`<button class="aac clr-ask" data-act="ask" data-arg="${a}">
                    <span class="help-icon" aria-hidden="true">${ASKS[a][0]}</span><b>${ASKS[a][1]}</b>
                  </button>`
              )}
            </div>`}
    </div>`;
  },
  act: {
    ask(t, st, a) {
      const s = t.steps[t.i];
      if (!s || !ASKS[a]) return;
      t.oops = false;
      const right = FIX[s.kind] === a;
      if (s.kind !== 'clear' && !s.fixed && right) {
        s.fixed = true;
        t.asked++;
        st.sayNow =
          s.kind === 'quiet'
            ? tr`Sorry, I mumbled! I said: “Pass me the ${name(s.id)}, please.”`
            : s.kind === 'which'
              ? s.size === 'big'
                ? tr('Good question! The big {thing}, please.', { thing: name(s.id) })
                : tr('Good question! The small {thing}, please.', { thing: name(s.id) })
              : TOOLS[s.id][1];
        return 'step';
      }
      if (a === 'again') {
        st.sayNow = tr`Of course: “${request(t)}”`;
        return 'step';
      }
      // Asking again about something already made clear is fine: Teddy just says it again.
      if (right) {
        st.sayNow =
          s.kind === 'word'
            ? TOOLS[s.id][1]
            : s.size === 'big'
              ? tr('The big one, like I said.')
              : tr('The small one, like I said.');
        return 'step';
      }
      if (a === 'which')
        st.sayNow = tr`There is only one ${name(s.id)}. ${s.kind === 'quiet' && !s.fixed ? tr('Did you hear me? You can ask me to say it again.') : ''}`;
      else
        st.sayNow =
          s.kind === 'quiet' && !s.fixed
            ? tr('What is what? Oh, you could not hear me. Ask me to say it again.')
            : tr`You know a ${name(s.id)}! It is right there on the counter.`;
      return 'miss';
    },
    give(t, st, arg) {
      const s = t.steps[t.i];
      if (!s || typeof arg !== 'string') return;
      const [id, size] = arg.split(':');
      t.oops = false;
      const unclear = s.kind !== 'clear' && !s.fixed;
      const isIt = id === s.id && (s.kind !== 'which' || size === s.size);
      if (!isIt) {
        st.wrongId = arg;
        t.oops = true;
        if (unclear) t.guessed++;
        st.sayNow =
          s.kind === 'quiet' && !s.fixed
            ? tr`A ${name(id)}? Hmm, that is not what I said. I mumbled: you can ask me to say it again.`
            : s.kind === 'which' && id === s.id
              ? (size === 'big'
                  ? tr('That {thing} is too big for my bowl.', { thing: name(id) })
                  : tr('That {thing} is too small for my bowl.', { thing: name(id) })) +
                (s.fixed
                  ? s.size === 'big'
                    ? tr(' I need the big one.')
                    : tr(' I need the small one.')
                  : tr(' Which one do you think I meant?'))
              : s.kind === 'word' && !s.fixed
                ? tr`That is not a ${name(s.id)}. If you don't know the word, you can ask me what it is.`
                : tr`That is the ${isTool(id) ? TOOLS[id][0] : name(id)}. I asked for the ${name(s.id)}.`;
        return 'miss';
      }
      if (unclear) t.guessed++;
      t.i++;
      if (t.i >= t.steps.length) return 'right';
      st.sayNow = unclear
        ? tr`Yes, that one, good guess! Next time you can ask “${ASKS[FIX[s.kind]][1]}”.`
        : tr`Thank you! In it goes. ${request(t) ? tr`Now: “${request(t)}”` : ''}`;
      return 'step';
    }
  },
  drop(t, st, drag, drop) {
    if (drop === 'teddy') return this.act.give(t, st, drag);
  },
  // Asked before acting, out of the unclear requests (kept for the grown-up; not a score).
  marks: t => ({ ca: t.asked, cg: t.guessed }),
  doneSay: t =>
    `${t.r.done} ${t.guessed ? tr('When something is not clear, you can ask Teddy.') : tr('You asked when you did not understand.')}`,
  praise: t =>
    t.guessed ? tr('Teddy’s food is ready!') : tr('You noticed when you did not understand, and asked!')
};

const isTool = id => !!TOOLS[id];
