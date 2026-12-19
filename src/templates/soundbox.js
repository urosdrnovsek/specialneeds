// Sound boxes (Elkonin boxes): one box for each sound in a picture word. First push a counter into a
// box for each sound while saying it ("s … u … n"); then put the letters in the boxes in the same
// order. Hearing the separate sounds in words, taught together with letters, supports early reading
// and spelling (National Reading Panel, 2000). The app cannot hear the child: the grown-up listens.
import { tr } from '../core/i18n.js';
import { html } from '../core/html.js';
import { picture, label } from '../data/vocab.js';
import { pickTarget } from '../engine/session.js';
import { rng } from '../core/util.js';
import { SOUND_WORDS, LETTERS } from '../data/words.js';
import { ICONS } from '../art/scenes.js';

const slow = sounds => sounds.map(s => `/${s}/`).join(' … ');

export default {
  id: 'soundbox',
  icon: ICONS.soundbox,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const r = rng(seed + round * 97);
    const sounds = SOUND_WORDS[target] || SOUND_WORDS.sun;
    const taught = state.child.taught?.length ? state.child.taught : LETTERS.slice(0, 12);
    const others = r.shuffle(taught.filter(l => !sounds.includes(l))).slice(0, state.child.calm ? 1 : 2);
    return { target, sounds, phase: 'push', filled: 0, tiles: r.shuffle([...sounds, ...others]), used: [] };
  },
  say(t) {
    const word = label(t.target);
    if (t.phase === 'push')
      return t.filled
        ? tr`Next sound. Push a counter into the next box. (${slow(t.sounds)})`
        : tr`${word[0].toUpperCase()}${word.slice(1)}. How many sounds? Say each sound as you push a counter into a box: ${slow(t.sounds)}.`;
    return tr`Now the letters. Which letter makes the ${t.used.length === 0 ? 'first' : t.used.length === t.sounds.length - 1 ? 'last' : 'next'} sound in “${word}”?`;
  },
  model(t) {
    if (t.phase === 'push') return tr`Say it slowly: ${slow(t.sounds)}. One counter for each sound.`;
    return tr`The next sound is /${t.sounds[t.used.length]}/.`;
  },
  cue(t) {
    if (t.phase === 'push') return '[data-act="push"]';
    const want = t.sounds[t.used.length];
    const i = t.tiles.findIndex((s, k) => s === want && !t.used.includes(k));
    return `[data-act="tile"][data-arg="${i}"]`;
  },
  view(t, st) {
    const n = t.sounds.length;
    return html`<div class="soundbox">
      <div class="sb-word">
        <span class="sb-pic">${picture(t.target)}</span>
        <b>${label(t.target)}</b>
      </div>
      <div class="sb-boxes" data-drop="boxes" role="group" aria-label="${tr`${n} sound boxes`}">
        ${t.sounds.map(
          (s, i) =>
            html`<span
              class="sb-box ${t.phase === 'push' && i === t.filled ? 'next' : ''} ${t.phase === 'letters' &&
              i === t.used.length
                ? 'next'
                : ''}"
            >
              ${t.phase === 'push'
                ? i < t.filled
                  ? html`<span class="sb-counter" aria-label="${tr`counter`}"></span>`
                  : ''
                : i < t.used.length
                  ? html`<b class="sb-letter">${s}</b>`
                  : html`<span class="sb-counter faint" aria-hidden="true"></span>`}
            </span>`
        )}
      </div>
      ${t.phase === 'push'
        ? html`<button class="sb-pot" data-act="push" data-drag="counter" aria-label="${tr`Push a counter`}">
            ${Array.from({ length: n - t.filled }, () => html`<span class="sb-counter"></span>`)}
          </button>`
        : html`<div class="sb-tiles">
            ${t.tiles.map((s, i) =>
              t.used.includes(i)
                ? html`<span class="sb-tile gone" aria-hidden="true"></span>`
                : html`<button
                    class="sb-tile ${st.wrongId === String(i) ? 'nope' : ''}"
                    data-act="tile"
                    data-arg="${i}"
                    data-drag="${i}"
                  >
                    ${s}
                  </button>`
            )}
          </div>`}
    </div>`;
  },
  act: {
    push(t, st) {
      if (t.phase !== 'push') return;
      const s = t.sounds[t.filled];
      t.filled++;
      if (t.filled === t.sounds.length) {
        t.phase = 'letters';
        st.sayNow = tr`/${s}/. ${t.sounds.length} sounds in “${label(t.target)}”! Now the letters.`;
      } else st.sayNow = `/${s}/`;
      return 'step';
    },
    tile(t, st, arg) {
      if (t.phase !== 'letters') return;
      const i = Number(arg),
        s = t.tiles[i];
      if (s === undefined || t.used.includes(i)) return;
      if (s !== t.sounds[t.used.length]) {
        st.wrongId = arg;
        st.wrongSay = tr`That says /${s}/. Listen: ${slow(t.sounds)}.`;
        return 'wrong';
      }
      t.used.push(i);
      if (t.used.length === t.sounds.length) return 'right';
      st.sayNow = `/${s}/`;
      return 'step';
    }
  },
  drop(t, st, drag, drop) {
    if (drop !== 'boxes') return;
    return drag === 'counter' ? this.act.push(t, st) : this.act.tile(t, st, drag);
  },
  praise(t) {
    const word = label(t.target);
    const pairs = t.sounds.filter(s => s.length > 1).map(s => `“${s}”`);
    const note = pairs.length
      ? tr` ${t.sounds.length} sounds, ${word.length} letters: ${pairs.join(' and ')} ${pairs.length > 1 ? tr('are one sound each') : tr('is one sound')}.`
      : '';
    return `${t.sounds.join(' – ')}: ${word}!${note}`;
  }
};
