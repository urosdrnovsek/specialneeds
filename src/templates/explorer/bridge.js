// Sound bridge (ages 5–8): the bridge over the river has a gap for each sound in a word (ship has three:
// sh, i, p). The child hears the word, says it slowly and fills the gaps with letter stones in order
// (tap a stone to put it in the next gap, or drag it into a gap). A stone that does not fit that sound
// splashes into the river and comes back. With the bridge whole, the explorer walks across. Words have
// two-letter sounds (sh, ch, ck, ng, ll) and two-consonant blends: segmenting and spelling (phonics).
import { tr } from '../../core/i18n.js';
import { html, raw } from '../../core/html.js';
import { kept, keptTick } from '../../engine/keep.js';
import { picture } from '../../data/vocab.js';
import { pickTarget } from '../../engine/session.js';
import { rng } from '../../core/util.js';
import { explorer } from './map.js';

const O = '#2b2118';
export const BRIDGE_WORDS = {
  ship: ['sh', 'i', 'p'],
  shell: ['sh', 'e', 'll'],
  chest: ['ch', 'e', 's', 't'],
  chips: ['ch', 'i', 'p', 's'],
  flag: ['f', 'l', 'a', 'g'],
  drum: ['d', 'r', 'u', 'm'],
  tent: ['t', 'e', 'n', 't'],
  swing: ['s', 'w', 'i', 'ng'],
  duck: ['d', 'u', 'ck'],
  clock: ['c', 'l', 'o', 'ck'],
  brick: ['b', 'r', 'i', 'ck'],
  sled: ['s', 'l', 'e', 'd'],
  bench: ['b', 'e', 'n', 'ch'],
  sock: ['s', 'o', 'ck']
};
const SPARE = ['sh', 'ch', 'ck', 'th', 'a', 'e', 'i', 'o', 'u', 'b', 'd', 'm', 'n', 'p', 's', 't', 'r', 'l'];

export const icon = `<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect y="42" width="64" height="22" fill="#5aa9d6"/><path d="M2 34H62" stroke="#8a5a2b" stroke-width="5"/><rect x="6" y="24" width="14" height="12" rx="2" fill="#d8c7a3" stroke="${O}" stroke-width="2.5"/><rect x="25" y="24" width="14" height="12" rx="2" fill="#d8c7a3" stroke="${O}" stroke-width="2.5"/><rect x="44" y="24" width="14" height="12" rx="2" fill="none" stroke="${O}" stroke-width="2.5" stroke-dasharray="3 3"/><text x="13" y="34" font-size="9" font-weight="900" text-anchor="middle" fill="${O}">sh</text><text x="32" y="34" font-size="10" font-weight="900" text-anchor="middle" fill="${O}">i</text></svg>`;

export default {
  id: 'bridge',
  icon,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const sounds = BRIDGE_WORDS[target] || BRIDGE_WORDS.ship;
    const r = rng(seed + round * 59);
    const spare = r.shuffle(SPARE.filter(s => !sounds.includes(s))).slice(0, 2);
    const stones = r.shuffle([...sounds, ...spare]).map((s, i) => ({ s, i }));
    return { target, sounds, stones, put: sounds.map(() => null), splash: null };
  },
  say(t) {
    const n = t.put.findIndex(p => p === null);
    return n <= 0
      ? tr`Build the word “${t.target}”. Say it slowly. Which sound comes first?`
      : tr`“${t.target}”: which sound comes next?`;
  },
  model(t) {
    const n = t.put.findIndex(p => p === null);
    return tr`“${t.target}”: ${t.sounds.join(' … ')}. Next the letters “${t.sounds[n]}”.`;
  },
  cue(t) {
    const n = t.put.findIndex(p => p === null);
    const stone = t.stones.find(x => x.s === t.sounds[n] && !t.put.includes(x.i));
    return stone ? `[data-act="stone"][data-arg="${stone.i}"]` : '';
  },
  view(t, st) {
    const done = t.put.every(p => p !== null);
    return html`<div class="bridge">
      <button class="bridge-word" data-act="hear" aria-label="${tr`Hear the word ${t.target}`}">
        ${picture(t.target)}<b>🔊</b>
      </button>
      <div class="bridge-river ${done ? 'crossed' : ''}">
        <span class="bridge-bank l"></span>
        <div class="bridge-gaps" role="group" aria-label="${tr`The bridge`}">
          ${t.sounds.map((s, i) =>
            t.put[i] !== null
              ? html`<span class="bridge-plank full" aria-label="${s}">${s}</span>`
              : html`<span class="bridge-plank" data-drop="gap-${i}" aria-label="${tr`An empty gap`}"
                  >?</span
                >`
          )}
        </div>
        <span class="bridge-bank r"></span>
        <span class="bridge-walker" aria-hidden="true">${raw(explorer)}</span>
      </div>
      <div class="bridge-stones" role="group" aria-label="${tr`Letter stones`}">
        ${t.stones.map(
          x =>
            html`<button
              ${kept(t.put.includes(x.i), 'gap')}
              class="bridge-stone ${st.wrongId === 'st' + x.i ? 'nope splash' : ''}"
              data-act="stone"
              data-arg="${x.i}"
              data-drag="st${x.i}"
              aria-label="${tr`Letters ${x.s.split('').join(' ')}`}"
            >
              ${x.s} ${keptTick(t.put.includes(x.i))}
            </button>`
        )}
      </div>
    </div>`;
  },
  act: {
    hear: () => 'say',
    stone(t, st, i, activity, goal, gap) {
      const x = t.stones.find(s => s.i === +i);
      if (!x || t.put.includes(x.i)) return;
      const n = gap ?? t.put.findIndex(p => p === null);
      if (n < 0 || t.put[n] !== null) return;
      if (t.sounds[n] !== x.s) {
        st.wrongId = 'st' + x.i;
        st.wrongSay = tr`Splash! “${x.s}” does not fit there. Say “${t.target}” slowly.`;
        return 'wrong';
      }
      t.put[n] = x.i;
      if (t.put.every(p => p !== null)) {
        st.sayNow = `${t.sounds.join(', ')}: ${t.target}!`;
        return 'right';
      }
      return 'step';
    }
  },
  drop(t, st, drag, drop, activity, goal) {
    if (drag.startsWith('st') && drop.startsWith('gap-'))
      return this.act.stone(t, st, drag.slice(2), activity, goal, +drop.slice(4));
  },
  praise: t => tr`The bridge is whole: ${t.target}. Across we go!`,
  linger: () => 1500
};
