// Pack my bag: get ready for a trip with a picture checklist. Put each thing on the list into the bag
// (drag it, or tap it), leave out what is not needed, then check the list and close the bag. The list
// ticks itself as things go in, so the child learns to use a checklist, a common classroom support for
// planning and organising. Closing the bag too soon starts a check of the list, item by item.
import { tr, localize } from '../core/i18n.js';
import { html, raw } from '../core/html.js';
import { kept, keptTick } from '../engine/keep.js';
import { picture, label } from '../data/vocab.js';
import { pickTarget } from '../engine/session.js';
import { rng } from '../core/util.js';
import { ICONS } from '../art/scenes.js';
import { bandStep } from '../core/age.js';

export const TRIPS = {
  school: { name: 'School day', for: 'a school day', need: ['lunchbox', 'water-bottle', 'book', 'pencil'] },
  swim: { name: 'Swimming', for: 'swimming lessons', need: ['swimsuit', 'towel', 'goggles'] },
  rain: { name: 'Rainy walk', for: 'a rainy walk', need: ['raincoat', 'umbrella', 'boot'] },
  picnic: { name: 'Picnic', for: 'a picnic', need: ['sandwich', 'apple', 'water-bottle', 'blanket'] },
  snow: { name: 'Snowy day', for: 'a snowy day', need: ['coat', 'scarf', 'mitten'] },
  art: { name: 'Art club', for: 'art club', need: ['crayon', 'scissors', 'glue', 'paintbrush'] }
};
localize(TRIPS, '*');
const EXTRAS = ['ball', 'teddy-bear', 'drum', 'kite', 'toy-car', 'sun-hat', 'sunglasses'];

const bagBack = `<svg viewBox="0 0 200 170" aria-hidden="true" class="bag-back"><path d="M70 40Q70 12 100 12Q130 12 130 40" fill="none" stroke="#2e3a3f" stroke-width="7" stroke-linecap="round"/><rect x="20" y="36" width="160" height="128" rx="26" fill="#3f6fb5" stroke="#2e3a3f" stroke-width="4"/></svg>`;
const bagFront = closed =>
  `<svg viewBox="0 0 200 170" aria-hidden="true" class="bag-front"><path d="M20 ${closed ? 50 : 84}H180V138Q180 164 154 164H46Q20 164 20 138Z" fill="#5b8fd9" stroke="#2e3a3f" stroke-width="4" stroke-linejoin="round"/><rect x="58" y="${closed ? 92 : 108}" width="84" height="40" rx="10" fill="#86aee8" stroke="#2e3a3f" stroke-width="3"/>${closed ? '<path d="M28 50H172" stroke="#e0b23a" stroke-width="5" stroke-dasharray="6 5"/><circle cx="170" cy="50" r="7" fill="#e0b23a" stroke="#2e3a3f" stroke-width="2.5"/>' : ''}</svg>`;

export default {
  id: 'pack',
  icon: ICONS.pack,
  make({ goal, state, entry, round, seed, activity }) {
    const target = pickTarget(state, entry, goal, round, seed, activity.bag);
    activity.bag.push(target);
    const r = rng(seed + round * 67);
    const trip = TRIPS[target] || TRIPS.school;
    const pool = [
      ...EXTRAS,
      ...Object.values(TRIPS)
        .flatMap(x => x.need)
        .filter(id => !trip.need.includes(id))
    ].filter((id, i, all) => all.indexOf(id) === i);
    const extras = r.shuffle(pool).slice(0, state.child.calm ? 1 : 3 + bandStep(state.child));
    return {
      target,
      name: trip.name,
      for: trip.for,
      need: trip.need,
      shelf: r.shuffle([...trip.need, ...extras]),
      packed: [],
      check: null, // the list item being checked after closing too soon
      closed: false
    };
  },
  say: t =>
    t.packed.length
      ? tr`Look at your list. What else do we need for ${t.for}?`
      : tr`${t.name}! Look at the list and pack the bag. Then close the bag.`,
  model: t => {
    const left = t.need.find(id => !t.packed.includes(id));
    return left
      ? tr`The list says ${label(left)}. Put the ${label(left)} in the bag.`
      : tr('Everything is in. Close the bag.');
  },
  cue(t) {
    const left = t.need.find(id => !t.packed.includes(id));
    return left ? `[data-act="pack"][data-arg="${left}"]` : '[data-act="close"]';
  },
  view(t, st) {
    return html`<div class="pack">
      <div class="pack-list" role="list" aria-label="${tr`My list for ${t.name}`}">
        <b class="pack-title">${t.name}</b>
        ${t.need.map(
          id =>
            html`<span
              role="listitem"
              class="pack-need ${t.packed.includes(id) ? 'ticked' : ''} ${t.check === id ? 'checking' : ''}"
              aria-label="${label(id)}${t.packed.includes(id) ? tr(', packed') : ''}"
              >${picture(id)}<i aria-hidden="true">${t.packed.includes(id) ? '✔' : ''}</i></span
            >`
        )}
      </div>
      <div class="pack-room">
        <div class="pack-shelf" role="group" aria-label="${tr`Things to pack`}">
          ${t.shelf.map(
            id =>
              html`<button
                ${kept(t.packed.includes(id), 'gap')}
                class="thing pack-thing ${st.wrongId === id ? 'nope' : ''}"
                data-act="pack"
                data-arg="${id}"
                data-drag="${id}"
                aria-label="${label(id)}"
              >
                ${picture(id)} ${keptTick(t.packed.includes(id))}
              </button>`
          )}
        </div>
        <div
          class="pack-bag ${t.closed ? 'closed' : ''}"
          data-drop="bag"
          role="img"
          aria-label="${tr`The bag${t.packed.length ? tr(', with ') + t.packed.map(label).join(', ') : tr(', empty')}`}"
        >
          ${raw(bagBack)}
          <span class="bag-items"
            >${t.closed ? '' : t.packed.map(id => html`<span class="bag-item">${picture(id)}</span>`)}</span
          >
          ${raw(bagFront(t.closed))}
        </div>
      </div>
      ${t.closed
        ? ''
        : html`<button class="big-btn go pack-close" data-act="close">${tr`🎒 Close the bag`}</button>`}
    </div>`;
  },
  act: {
    pack(t, st, id) {
      if (t.closed || t.packed.includes(id)) return;
      if (!t.need.includes(id)) {
        st.wrongId = id;
        st.wrongSay = tr`The ${label(id)} is not on the list.`;
        return 'wrong';
      }
      t.packed.push(id);
      if (t.check) t.check = t.need.find(x => !t.packed.includes(x)) || null;
      st.sayNow = tr`The ${label(id)}: tick!`;
      return 'step';
    },
    close(t, st) {
      if (t.closed) return;
      const left = t.need.find(id => !t.packed.includes(id));
      if (!left) {
        t.closed = true;
        return 'right';
      }
      // Too soon: check the list together, one picture at a time. This is help, not a mistake.
      t.check = left;
      st.level = Math.max(st.level, 1);
      st.used = Math.max(st.used, st.level);
      st.sayNow = tr`Let’s check the list. Is the ${label(left)} in the bag?`;
      return 'step';
    }
  },
  drop(t, st, drag, drop) {
    return drop === 'bag' ? this.act.pack(t, st, drag) : undefined;
  },
  praise: t => tr`The bag is ready for ${t.for}. You checked your list!`
};
