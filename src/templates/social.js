// What could I say?: a short playground story (a friend is building a tower and the child wants to join
// in). Choose what to say or do by giving the speech bubble to the child in the story (drag it, or tap
// it), and see what happens next on the friend's face. Kind, clear words get a friendly answer; the
// other choices show the friend's feelings, and the child tries again. Short picture stories like these
// (social narratives) are a recognised support; practising the same words in real play matters most.
// After the kind words, the child acts the story out: builds the tower together, pushes the swing,
// brings the first aid box, hangs up the drawing, wipes up the spilled juice.
import { tr, localize } from '../core/i18n.js';
import { html, raw } from '../core/html.js';
import { picture } from '../data/vocab.js';
import { pickTarget } from '../engine/session.js';
import { rng } from '../core/util.js';
import { KIDS, kidSvg, kidOnSwing } from '../art/children.js';
import { ICONS } from '../art/scenes.js';
import { choicePic } from '../art/choices.js';

// Each scene: the story, a picture, and three choices [words, the friend's feeling, what happens].
// The first choice is the helpful one.
export const SCENES = {
  join: {
    name: 'Joining in',
    story: '{b} is building a tower. {a} wants to play too.',
    prop: 'building-block',
    choices: [
      ['“Can I play too?”', 'happy', '“Yes! You can put the next block on.”'],
      ['Knock the tower down', 'angry', '“Hey! That was my tower!”'],
      ['Stand and watch, say nothing', 'happy', '{b} does not know that {a} wants to play.']
    ]
  },
  turn: {
    name: 'Waiting for a turn',
    story: '{b} is on the swing. {a} wants a turn.',
    prop: 'swing',
    choices: [
      ['“Can I have a turn next?”', 'happy', '“OK! Five more swings, then it’s your turn.”'],
      ['“Get off! It’s mine!”', 'angry', '“No! I was here first!”'],
      ['Pull {b} off the swing', 'scared', '{b} is scared and starts to cry.']
    ]
  },
  fall: {
    name: 'A friend gets hurt',
    story: 'While playing ball, {b} tripped and hurt a knee.',
    prop: 'ball',
    choices: [
      ['“Are you OK? I’ll get help.”', 'happy', '“Thank you. That helps.”'],
      ['Laugh', 'sad', '{b} feels sad and alone.'],
      ['Keep playing', 'sad', '{b} is still hurting, all alone.']
    ]
  },
  drawing: {
    name: 'Saying something kind',
    story: '{b} drew a picture and shows it to {a}.',
    prop: 'picture',
    choices: [
      ['“I like your picture!”', 'happy', '“Thanks! I drew my dog.”'],
      ['“That’s ugly.”', 'sad', '{b} puts the drawing away, sad.'],
      ['Look the other way', 'sad', '{b} thinks {a} does not care.']
    ]
  },
  bump: {
    name: 'Saying sorry',
    story: '{a} bumped into {b} by accident. The juice spilled.',
    prop: 'cup',
    choices: [
      ['“Sorry! Let me help.”', 'happy', '“That’s OK. Thanks for helping.”'],
      ['“It wasn’t me!”', 'angry', '“Yes it was! I saw you!”'],
      ['Run away', 'angry', '{b} is cross and wet.']
    ]
  },
  // Stories for older children (5–8 and 8–12).
  lose: {
    name: 'Losing a game',
    story: '{a} loses a board game against {b}.',
    prop: 'game-board',
    choices: [
      ['“Good game! Again?”', 'happy', '“Yes! You can start this time.”'],
      ['Throw the game on the floor', 'angry', '“Hey! The pieces are everywhere!”'],
      ['“You cheated!”', 'angry', '“I did not! That’s not fair.”']
    ]
  },
  rules: {
    name: 'Choosing what to play',
    story: '{a} wants to play tag. {b} wants to play football.',
    prop: 'ball',
    choices: [
      ['“Let’s play yours first, then mine.”', 'happy', '“Deal! Football, then tag.”'],
      ['“We play MY game or I’m going!”', 'angry', '“That’s bossy!”'],
      ['Walk off and sulk', 'sad', '{b} plays alone, and {a} is alone too.']
    ]
  },
  newkid: {
    name: 'Including someone new',
    story: '{b} is new at school and sits alone at lunch.',
    prop: 'lunchbox',
    choices: [
      ['“Do you want to sit with us?”', 'happy', '“Yes, please! Thank you.”'],
      ['Whisper about {b} with friends', 'sad', '{b} sees the whispering and feels left out.'],
      ['Walk past', 'sad', '{b} eats lunch alone again.']
    ]
  },
  group: {
    name: 'Working in a team',
    story: 'In a class project, {b} has a different idea from {a}.',
    prop: 'notebook',
    choices: [
      ['“Let’s try both ideas and choose.”', 'happy', '“Good plan! Let’s test them.”'],
      ['“Your idea is stupid.”', 'sad', '{b} goes quiet and stops helping.'],
      ['Do the whole project alone', 'angry', '{b} is cross: “It’s my project too!”']
    ]
  }
};
localize(SCENES, '*');
// What the child then does in the story: the tool to give (or none: tap the swing), how many times.
export const DO = {
  join: {
    tool: 'building-block',
    say: 'Put a block on the tower. Then {b} puts one on.',
    need: 3,
    done: 'What a tall tower you built together!'
  },
  turn: {
    tool: '',
    say: 'Push the swing. Count {b}’s five swings!',
    need: 5,
    done: 'Five! Now it is {a}’s turn on the swing.'
  },
  fall: {
    tool: 'first-aid-kit',
    say: 'Give the first aid box to {b}.',
    need: 1,
    done: 'A plaster on the knee. {b} feels better.'
  },
  drawing: {
    tool: 'picture',
    say: 'Hang {b}’s picture on the wall.',
    need: 1,
    done: 'Now everyone can see the picture!'
  },
  bump: {
    tool: 'sponge',
    say: 'Wipe up the juice. Rub three times.',
    need: 3,
    done: 'All clean! {b} smiles.'
  },
  lose: {
    tool: 'dice',
    say: 'Roll the dice to start a new game. Roll three times.',
    need: 3,
    done: 'A new game! {a} and {b} are laughing.'
  },
  rules: {
    tool: 'timer',
    say: 'Set the timer, so you both get a turn to choose.',
    need: 1,
    done: 'Ten minutes each. Fair for both!'
  },
  newkid: {
    tool: 'chair',
    say: 'Bring a chair to the table for {b}.',
    need: 1,
    done: 'Now {b} sits with friends.'
  },
  group: {
    tool: 'pencil',
    say: 'Write both ideas on the list. Two ideas, two goes.',
    need: 2,
    done: 'Both ideas are on the list. Now choose together!'
  }
};
localize(DO, '*');
const fill = (s, t) => s.replace(/\{a\}/g, t.a.name).replace(/\{b\}/g, t.b.name);

export default {
  id: 'social',
  icon: ICONS.social,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const r = rng(seed + round * 71);
    const [a, b] = r.shuffle(KIDS);
    const scene = SCENES[target] || SCENES.join;
    const choices = r.shuffle(scene.choices.map((c, i) => ({ i, words: c[0], mood: c[1], then: c[2] })));
    return { target, a, b, scene, choices, chosen: null, good: false, did: 0, task: DO[target] || DO.join };
  },
  say: t => (t.good ? fill(t.task.say, t) : tr`${fill(t.scene.story, t)} What could ${t.a.name} say or do?`),
  model: t =>
    t.good ? fill(t.task.say, t) : tr`${t.a.name} could say: ${t.scene.choices[0][0].replace(/[“”]/g, '')}`,
  cue: t =>
    t.good
      ? t.task.tool
        ? '[data-act="doit"].social-tool'
        : '[data-act="doit"]'
      : '[data-act="choose"][data-arg="0"]',
  view(t, st) {
    if (t.good) return doView(t);
    const picked = t.chosen === null ? null : t.choices.find(c => c.i === t.chosen);
    return html`<div class="social">
      <p class="social-story">${fill(t.scene.story, t)}</p>
      <div class="social-scene">
        <div class="social-kid me" data-drop="say" role="img" aria-label="${t.a.name}">
          ${picked ? html`<span class="social-said">${fill(picked.words, t)}</span>` : ''}
          ${raw(kidSvg(t.a, picked && !t.good ? 'surprised' : 'happy'))}<b>${t.a.name}</b>
        </div>
        <span class="social-prop">${picture(t.scene.prop)}</span>
        <div
          class="social-kid them"
          role="img"
          aria-label="${t.b.name}${picked ? tr(', feels ') + picked.mood : ''}"
        >
          ${picked
            ? html`<span class="social-then ${t.good ? 'good' : ''}">${fill(picked.then, t)}</span>`
            : ''}
          ${raw(kidSvg(t.b, picked ? picked.mood : t.target === 'fall' ? 'sad' : 'happy'))}<b>${t.b.name}</b>
        </div>
      </div>
      ${picked
        ? html`<p class="social-result ${t.good ? 'good' : ''}" role="status">
            <b>${t.a.name}:</b> ${fill(picked.words, t)} → ${fill(picked.then, t)}
          </p>`
        : ''}
      <p class="social-q">${tr`What could ${html`<b>${t.a.name}</b>`} say or do?`}</p>
      <div class="social-choices">
        ${t.choices.map(
          c =>
            html`<button
              class="social-choice ${st.wrongId === String(c.i) ? 'nope' : ''} ${t.good && c.i === 0
                ? 'chosen'
                : ''}"
              data-act="choose"
              data-arg="${c.i}"
              data-drag="${c.i}"
            >
              <span class="social-words">${fill(c.words, t)}</span>
              ${raw(choicePic(t.target, c.i, t.a, t.b))}
            </button>`
        )}
      </div>
    </div>`;
  },
  act: {
    choose(t, st, arg) {
      if (t.good) return;
      const i = Number(arg),
        c = t.choices.find(x => x.i === i);
      if (!c) return;
      t.chosen = i;
      if (i !== 0) {
        st.wrongId = arg;
        st.wrongSay = tr`${fill(c.then, t).replace(/[“”]/g, '')} Let’s try something else.`;
        return 'wrong';
      }
      t.good = true;
      st.sayNow = `${fill(c.then, t).replace(/[“”]/g, '')} ${fill(t.task.say, t)}`;
      return 'step';
    },
    doit(t, st) {
      if (!t.good || t.did >= t.task.need) return;
      t.did++;
      if (t.did < t.task.need) {
        st.sayNow = t.target === 'turn' ? `${t.did}!` : '';
        return 'step';
      }
      st.sayNow = fill(t.task.done, t);
      return 'right';
    }
  },
  drop(t, st, drag, drop) {
    if (drop === 'say') return this.act.choose(t, st, drag);
    if (drop === 'do' && drag === 'tool') return this.act.doit(t, st);
  },
  praise: t => tr`Kind words, kind help. ${t.a.name} and ${t.b.name} are happy.`
};

// The story acted out: what is in the middle of the scene, and what the child gives or taps.
function doView(t) {
  const { need, tool } = t.task,
    did = t.did,
    over = did >= need,
    k = t.target;
  const nm = html`<b>${t.a.name}</b>`;
  let middle = '',
    friend = raw(kidSvg(t.b, over || k !== 'fall' ? 'happy' : 'sad')),
    friendDrop = false;
  if (k === 'join') {
    // The tower grows two blocks a go: the child's block, then the friend's (it lands a moment later).
    const blocks = [0, 1, ...Array.from({ length: did * 2 }, (_, i) => i + 2)];
    middle = html`<div
      class="social-tower"
      data-drop="do"
      data-act="doit"
      role="img"
      aria-label="${tr`Tower, ${blocks.length} blocks`}"
    >
      ${blocks.map(
        i =>
          html`<span
            class="tb ${i > 1 ? (i % 2 ? 'theirs' : 'mine') : ''} ${i >= did * 2 && i > 1 ? 'new' : ''}"
          ></span>`
      )}
    </div>`;
  } else if (k === 'turn') {
    middle = html`<div class="social-count" aria-live="polite"><b>${Math.min(did, 5)}</b> / 5</div>`;
    friend = '';
  } else if (k === 'fall') {
    friendDrop = true;
    middle = picture('ball');
  } else if (k === 'drawing') {
    middle = html`<div
      class="social-wall ${over ? 'hung' : ''}"
      data-drop="do"
      data-act="doit"
      role="button"
      tabindex="0"
      aria-label="${tr`Hang the picture here`}"
    >
      ${over ? picture('picture') : html`<span class="social-pin" aria-hidden="true"></span>`}
    </div>`;
  } else if (k === 'bump') {
    const left = need - did;
    middle = html`<div
      class="social-spill"
      data-drop="do"
      data-act="doit"
      role="button"
      tabindex="0"
      aria-label="${tr`Spilled juice`}"
    >
      <span class="social-cup">${picture('cup')}</span>
      <svg viewBox="0 0 120 50" aria-hidden="true">
        <ellipse
          class="puddle"
          cx="60"
          cy="28"
          rx="${8 + left * 16}"
          ry="${4 + left * 6}"
          fill="#f2a33a"
          opacity="${left ? 0.85 : 0}"
        />
        ${left ? '' : '<path d="M44 26l4-8 4 8-8-4 8 0z M70 22l3-6 3 6-6-3 6 0z" fill="#f2c53d"/>'}
      </svg>
    </div>`;
  } else if (!middle) {
    // The older stories: give the thing to the prop (roll the dice on the board, set the timer, bring
    // the chair, write on the list); every go shows on it.
    const marks = { lose: ['⚀', '⚃', '⚅'], group: [tr('Idea 1'), tr('Idea 2')] }[k] || [];
    middle = html`<div
      class="social-generic ${over ? 'done' : ''}"
      data-drop="do"
      data-act="doit"
      role="button"
      tabindex="0"
      aria-label="${fill(t.task.say, t)}"
    >
      ${picture(t.scene.prop)}${over && !marks.length
        ? html`<span class="social-placed">${picture(tool)}</span>`
        : ''}
      ${marks.length
        ? html`<span class="social-marks">${marks.slice(0, did).map(m => html`<b>${m}</b>`)}</span>`
        : ''}
    </div>`;
  }
  const said = t.choices.find(c => c.i === 0);
  return html`<div class="social doing social-${k}">
    <p class="social-result good">✔ <b>${t.a.name}:</b> ${fill(said.words, t)} → ${fill(said.then, t)}</p>
    <p class="social-story">${fill(t.task.say, t)}</p>
    <div class="social-scene">
      ${k === 'turn' && over
        ? html`<div class="social-kid them" role="img" aria-label="${t.b.name}">
              ${raw(kidSvg(t.b, 'happy'))}<b>${t.b.name}</b>
            </div>
            <div class="social-swing push1" role="img" aria-label="${tr`${t.a.name} on the swing`}">
              ${raw(kidOnSwing(t.a, 'happy'))}${nm}
            </div>`
        : html`<div class="social-kid me" role="img" aria-label="${t.a.name}">
            ${raw(kidSvg(t.a, 'happy'))}${nm}
          </div>`}
      ${k === 'turn' && !over
        ? html`<button
            class="social-swing ${did ? 'push' + (did % 2) : ''}"
            data-act="doit"
            aria-label="${tr`Push ${t.b.name} on the swing`}"
          >
            ${raw(kidOnSwing(t.b, 'happy'))}<b>${t.b.name}</b>
          </button>`
        : ''}
      ${k === 'turn' ? '' : html`<span class="social-prop">${middle}</span>`}
      ${friend
        ? html`<div
            class="social-kid them"
            ${friendDrop ? html`data-drop="do" data-act="doit"` : ''}
            role="img"
            aria-label="${t.b.name}"
          >
            ${friend}${k === 'fall' && over
              ? html`<span class="social-plaster" aria-hidden="true"></span>`
              : ''}<b>${t.b.name}</b>
          </div>`
        : middle}
    </div>
    ${over ? html`<p class="social-result good" role="status">${fill(t.task.done, t)}</p>` : ''}
    ${tool && !over
      ? html`<button class="social-tool" data-act="doit" data-drag="tool" aria-label="${fill(t.task.say, t)}">
          ${picture(tool)}
        </button>`
      : ''}
  </div>`;
}
