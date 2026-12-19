// Explorer's backpack (ages 5–8): a luggage tag tied to the backpack shows the shapes of three things
// lost at the camp, the beach, the jungle or the attic, each turned the way it lies in the scene. The child looks through a busy scene, where leaves and rocks
// half-hide some things, and puts each listed thing into the backpack (tap it, or drag it there).
// Things not on the list stay where they are. Careful looking and matching shapes: visual attention.
import { tr, localize } from '../../core/i18n.js';
import { html, raw } from '../../core/html.js';
import { picture, label } from '../../data/vocab.js';
import { pickTarget } from '../../engine/session.js';
import { rng } from '../../core/util.js';

export const SCENES = {
  jungle: {
    name: 'the jungle',
    things: [
      'navigation-compass',
      'flashlight',
      'map',
      'rope',
      'water-bottle',
      'sun-hat',
      'camera',
      'headlamp',
      'shovel',
      'banana',
      'feather',
      'pinecone'
    ]
  },
  beach: {
    name: 'the beach',
    things: [
      'shell',
      'bucket',
      'shovel',
      'sunglasses',
      'beach-ball',
      'flip-flop',
      'sand-mold',
      'sun-hat',
      'kite',
      'tiny-crab-shell',
      'umbrella',
      'water-bottle'
    ]
  },
  camp: {
    name: 'the camp',
    things: [
      'lantern',
      'sleeping-bag',
      'pinecone',
      'marshmallow',
      'flashlight',
      'kettle',
      'map',
      'acorn',
      'log',
      'mug',
      'navigation-compass',
      'rope'
    ]
  },
  attic: {
    name: 'the attic',
    things: [
      'teddy-bear',
      'clock',
      'book',
      'lamp',
      'photo-album',
      'suitcase',
      'hat',
      'key',
      'candle',
      'drum',
      'doll',
      'puzzle-box'
    ]
  }
};
localize(SCENES, '*');
// What half-hides a thing in each scene (drawn in front of it).
const COVER = { jungle: 'leaf', beach: 'rock', camp: 'leaf', attic: 'cloth' };

export const icon = `<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M16 22Q16 8 32 8Q48 8 48 22" fill="none" stroke="#2b2118" stroke-width="4"/><rect x="10" y="20" width="44" height="38" rx="10" fill="#e08a3c" stroke="#2b2118" stroke-width="3.5"/><rect x="20" y="34" width="24" height="14" rx="4" fill="#f4c27a" stroke="#2b2118" stroke-width="3"/><circle cx="50" cy="16" r="9" fill="#fff" stroke="#2b2118" stroke-width="3"/><path d="M56 22L61 27" stroke="#2b2118" stroke-width="4" stroke-linecap="round"/></svg>`;

/** The backpack the tag is tied to (a ring at its lower right holds the string). */
const BAG = `<svg viewBox="0 0 120 120" aria-hidden="true" class="scout-bag-art"><path d="M42 26Q42 8 60 8Q78 8 78 26" fill="none" stroke="#2b2118" stroke-width="6" stroke-linecap="round"/><path d="M24 40Q24 24 42 22H78Q96 24 96 40V104Q96 114 86 114H34Q24 114 24 104Z" fill="#e08a3c" stroke="#2b2118" stroke-width="3.5" stroke-linejoin="round"/><path d="M24 52Q60 62 96 52" fill="none" stroke="#b86a28" stroke-width="3"/><rect x="36" y="68" width="48" height="34" rx="9" fill="#f4c27a" stroke="#2b2118" stroke-width="3"/><path d="M36 80H84" stroke="#2b2118" stroke-width="2.5"/><circle cx="60" cy="80" r="3.5" fill="#2b2118"/><circle cx="96" cy="96" r="6" fill="none" stroke="#8a6a3a" stroke-width="3"/></svg>`;

const coverArt = (kind, flip) => {
  const t = flip ? ' transform="scale(-1 1) translate(-60 0)"' : '';
  if (kind === 'rock')
    return `<svg viewBox="0 0 60 40" class="scout-cover" aria-hidden="true"><path${t} d="M4 40Q2 22 16 16Q24 4 38 10Q56 12 58 40Z" fill="#a39886" stroke="#2b2118" stroke-width="3"/></svg>`;
  if (kind === 'cloth')
    return `<svg viewBox="0 0 60 40" class="scout-cover" aria-hidden="true"><path${t} d="M0 40Q6 8 28 6Q48 4 60 30V40Z" fill="#c9b8e6" stroke="#2b2118" stroke-width="3"/><path${t} d="M14 38Q20 18 30 12M34 38Q38 22 46 16" fill="none" stroke="#9c86c4" stroke-width="3"/></svg>`;
  return `<svg viewBox="0 0 60 40" class="scout-cover" aria-hidden="true"><path${t} d="M2 40Q8 10 40 4Q36 24 58 22Q44 40 20 40Z" fill="#4f9d4a" stroke="#2b2118" stroke-width="3"/><path${t} d="M10 38Q26 24 44 10" fill="none" stroke="#2f6b2c" stroke-width="3"/></svg>`;
};

export default {
  id: 'scout',
  icon,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const scene = SCENES[target] || SCENES.camp;
    const r = rng(seed + round * 41);
    const all = r.shuffle(scene.things);
    const need = all.slice(0, 3);
    const spread = r.shuffle(all.slice(0, 10)).map((id, i) => ({
      id,
      tilt: r.int(31) - 15,
      lift: r.int(3),
      // About a third are half-hidden, never so much that the shape cannot be seen.
      cover: i % 3 === 1 ? (r.int(2) ? 'l' : 'r') : ''
    }));
    return { target, name: scene.name, cover: COVER[target] || 'leaf', need, spread, found: [] };
  },
  say: t =>
    t.found.length
      ? tr`${3 - t.found.length} more to find. Look at the shapes on the list.`
      : tr`Explorer, we lost three things at ${t.name}! Find the shapes on the list and put them in the backpack.`,
  model(t) {
    const left = t.need.find(id => !t.found.includes(id));
    return tr`Find the ${label(left)}. Put it in the backpack.`;
  },
  cue(t) {
    const left = t.need.find(id => !t.found.includes(id));
    return `[data-act="scout"][data-arg="${left}"]`;
  },
  view(t, st) {
    return html`<div class="scout scene-${t.target}">
      <div class="scout-scene" role="group" aria-label="${tr`Things at ${t.name}`}">
        ${t.spread.map(
          s =>
            html`<span class="scout-spot lift-${s.lift}" style="--tilt:${s.tilt}deg"
              >${t.found.includes(s.id)
                ? html`<span class="scout-gone" aria-hidden="true"></span>`
                : html`<button
                      class="thing scout-thing ${st.wrongId === s.id ? 'nope' : ''}"
                      data-act="scout"
                      data-arg="${s.id}"
                      data-drag="${s.id}"
                      aria-label="${label(s.id)}"
                    >
                      ${picture(s.id)}</button
                    >${s.cover
                      ? html`<span class="scout-over ${s.cover}"
                          >${raw(coverArt(t.cover, s.cover === 'r'))}</span
                        >`
                      : ''}`}</span
            >`
        )}
      </div>
      <div
        class="scout-pack"
        data-drop="pack"
        role="img"
        aria-label="${tr`The backpack list: ${t.need
          .map(id => (t.found.includes(id) ? tr('{thing}: found', { thing: label(id) }) : label(id)))
          .join(', ')}`}"
      >
        <span class="scout-bag" aria-hidden="true">${raw(BAG)}</span>
        <span class="scout-tag">
          <span class="scout-hole" aria-hidden="true"></span>
          <b>${tr`Backpack list`}</b>
          <span class="scout-list">
            ${t.need.map(id => {
              // The shape is turned exactly as the thing lies in the scene. Once found, the same slot
              // keeps that outline, and the thing in its colours fills it, with a tick.
              const got = t.found.includes(id),
                tilt = t.spread.find(x => x.id === id)?.tilt || 0;
              return html`<span class="scout-need ${got ? 'got' : ''}" style="--tilt:${tilt}deg"
                ><span class="scout-shape">${picture(id, { cls: 'shape-only' })}</span>${got
                  ? html`<span class="scout-fill">${picture(id)}</span><i aria-hidden="true">✔</i>`
                  : ''}</span
              >`;
            })}
          </span>
        </span>
      </div>
    </div>`;
  },
  act: {
    scout(t, st, id) {
      if (t.found.includes(id)) return;
      if (!t.need.includes(id)) {
        st.wrongId = id;
        st.wrongSay = tr`The ${label(id)} is not on the list. Look at the shapes.`;
        return 'wrong';
      }
      t.found.push(id);
      if (t.found.length === t.need.length) return 'right';
      st.sayNow = tr`The ${label(id)}! Into the backpack.`;
      return 'step';
    }
  },
  drop(t, st, drag, drop) {
    return drop === 'pack' ? this.act.scout(t, st, drag) : undefined;
  },
  doneSay: t =>
    tr`All three are packed: the ${label(t.need[0])}, the ${label(t.need[1])} and the ${label(t.need[2])}.`,
  donePic: () => icon,
  praise: t => tr`All three found at ${t.name}. Great looking, explorer!`
};
