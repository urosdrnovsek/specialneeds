// What could I say?: a short playground story (a friend is building a tower and the child wants to join
// in). Choose what to say or do by giving the speech bubble to the child in the story (drag it, or tap
// it), and see what happens next on the friend's face. Kind, clear words get a friendly answer; the
// other choices show the friend's feelings, and the child tries again. Short picture stories like these
// (social narratives) are a recognised support; practising the same words in real play matters most.
import { html, raw } from '../core/html.js';
import { picture } from '../data/vocab.js';
import { pickTarget } from '../engine/session.js';
import { rng } from '../core/util.js';
import { KIDS, kidSvg } from '../art/children.js';
import { ICONS } from '../art/scenes.js';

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
  }
};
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
    return { target, a, b, scene, choices, chosen: null, good: false };
  },
  say: t => `${fill(t.scene.story, t)} What could ${t.a.name} say or do?`,
  model: t => `${t.a.name} could say: ${t.scene.choices[0][0].replace(/[“”]/g, '')}`,
  cue: () => '[data-act="choose"][data-arg="0"]',
  view(t, st) {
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
          aria-label="${t.b.name}${picked ? ', feels ' + picked.mood : ''}"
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
      <p class="social-q">What could <b>${t.a.name}</b> say or do?</p>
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
              ${fill(c.words, t)}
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
        st.wrongSay = `${fill(c.then, t).replace(/[“”]/g, '')} Let’s try something else.`;
        return 'wrong';
      }
      t.good = true;
      st.sayNow = fill(c.then, t).replace(/[“”]/g, '');
      return 'right';
    }
  },
  drop(t, st, drag, drop) {
    return drop === 'say' ? this.act.choose(t, st, drag) : undefined;
  },
  praise: t => `That was kind and clear. ${t.a.name} and ${t.b.name} are happy.`
};
