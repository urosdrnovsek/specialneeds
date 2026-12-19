// The rewards a child chooses before the session ("first work, then bubbles").
// Both are open-ended, untimed play that ends when the child or grown-up taps "All done".
// They change the page directly (no full re-render), so floating bubbles and dancing children
// keep moving smoothly while the child plays.
import { html, raw } from '../core/html.js';
import { tr, trn, localize } from '../core/i18n.js';
import { sound, soundsOn, SCALE } from '../core/sound.js';
import { rng, reducedMotion } from '../core/util.js';
import { KIDS, kidSvg } from '../art/children.js';
import { ICONS } from '../art/scenes.js';
import { actionLabel } from '../art/actions.js';

const HUES = ['#bfe6fb', '#e3d4ff', '#c8f2d8', '#ffe3b8', '#ffd0dc'];

function bubbleHtml(r, i) {
  const size = 9 + r.int(9),
    left = 4 + r.int(84),
    delay = -(r.next() * 9).toFixed(2),
    dur = 9 + r.int(6);
  return `<button class="bubble" data-act="pop" data-arg="${i}" aria-label="${tr('Bubble')}" style="--size:${size}vmin;left:${left}%;--delay:${delay}s;--dur:${dur}s;--hue:${HUES[i % HUES.length]}"><span></span></button>`;
}

export const REWARDS = {
  bubbles: {
    id: 'bubbles',
    name: 'Bubbles',
    icon: ICONS.bubbles,
    intro: 'Pop the bubbles!',
    view() {
      const r = rng(Date.now());
      return html`<div
        class="reward bubbles ${reducedMotion() ? 'still' : ''}"
        role="group"
        aria-label="${tr('Bubbles to pop')}"
      >
        <p class="pop-count" aria-live="polite">${tr('{count} popped', { count: raw('<b>0</b>') })}</p>
        ${raw(Array.from({ length: 12 }, (_, i) => bubbleHtml(r, i)).join(''))}
      </div>`;
    },
    pop(el, root) {
      if (el.classList.contains('popped')) return;
      el.classList.add('popped');
      el.setAttribute('aria-hidden', 'true');
      el.disabled = true;
      sound.pop();
      const count = root.querySelector('.pop-count b');
      if (count) count.textContent = String(Number(count.textContent) + 1);
      // A new bubble rises somewhere else, so there is always something to pop.
      setTimeout(() => {
        if (!el.isConnected) return;
        const r = rng(Date.now() + Number(el.dataset.arg));
        const tmp = document.createElement('div');
        tmp.innerHTML = bubbleHtml(r, Number(el.dataset.arg));
        el.replaceWith(tmp.firstChild);
      }, 600);
    }
  },
  music: {
    id: 'music',
    name: 'Music circle',
    icon: ICONS.music,
    intro: 'Tap your friends to make music!',
    // Two ways to play: everyone plays together (each friend has an instrument), or "Copy the song":
    // the friends play a short tune, one at a time, and the child plays it back at their own pace.
    // The song grows by one note each time it is copied. A slip simply plays the song again.
    view() {
      song = { mode: 'free', seq: [], pos: 0, busy: false, level: 2 };
      return html`<div class="reward music" role="group" aria-label="${tr('Music circle')}">
        <div class="music-modes" role="group" aria-label="${tr('How to play')}">
          <button class="soft-btn music-mode on" data-act="musicMode" data-arg="free" aria-pressed="true">
            🎶 ${tr('Play together')}
          </button>
          <button class="soft-btn music-mode" data-act="musicMode" data-arg="song" aria-pressed="false">
            👂 ${tr('Copy the song')}
          </button>
        </div>
        ${soundsOn()
          ? ''
          : html`<p class="music-off" role="status">
              🔇 ${tr('Sounds are turned off. A grown-up can turn them on in Settings.')}
            </p>`}
        <div class="ring small music-ring">
          ${KIDS.map(
            (k, i) =>
              html`<button
                class="ring-kid"
                style="--i:${i};--c:${k.shirt}"
                data-act="note"
                data-arg="${i}"
                aria-label="${tr('{name} plays the {instrument}', { name: k.name, instrument: BAND[i] })}"
              >
                ${raw(kidSvg(k))}<span class="band-tag" aria-hidden="true">${BAND_SIGN[i]}</span
                ><span class="note-float" aria-hidden="true"><i>♪</i><i>♫</i><i>♪</i></span>
              </button>`
          )}
          <div class="ring-centre music-centre" aria-live="polite">
            <span class="music-icon">${raw(ICONS.music)}</span>
            <p class="song-status"></p>
            <button
              class="soft-btn song-again"
              data-act="songAgain"
              aria-label="${tr('Again: hear the song again')}"
              hidden
            >
              ${actionLabel('again')}
            </button>
          </div>
        </div>
      </div>`;
    },
    note(el, root) {
      const i = Number(el.dataset.arg);
      if (song.busy) return;
      sing(el, i);
      if (song.mode !== 'song' || !song.seq.length) return;
      if (song.seq[song.pos] !== i) {
        status(root, tr('Oops! Listen again.'));
        song.pos = 0;
        setTimeout(() => playSong(root), 700);
        return;
      }
      song.pos++;
      if (song.pos < song.seq.length) {
        status(root, tr('Your turn: {done} of {n}', { done: song.pos, n: song.seq.length }));
        return;
      }
      song.busy = true;
      status(root, tr('You copied the song!') + ' ' + '⭐'.repeat(song.seq.length - 1));
      setTimeout(() => {
        sound.finish();
        root.querySelectorAll('.music-ring .ring-kid').forEach((k, n) => setTimeout(() => bounce(k), n * 60));
      }, 350);
      setTimeout(() => {
        song.level = Math.min(6, song.level + 1);
        newSong(root);
      }, 2200);
    },
    mode(mode, root) {
      song.mode = mode === 'song' ? 'song' : 'free';
      root.querySelectorAll('.music-mode').forEach(b => {
        const on = b.dataset.arg === song.mode;
        b.classList.toggle('on', on);
        b.setAttribute('aria-pressed', String(on));
      });
      root.querySelector('.music-ring')?.classList.toggle('song-mode', song.mode === 'song');
      const again = root.querySelector('.song-again');
      if (song.mode === 'free') {
        song.seq = [];
        song.busy = false;
        status(root, '');
        if (again) again.hidden = true;
        return;
      }
      song.level = 2;
      newSong(root);
    },
    replay(root) {
      if (song.mode === 'song' && !song.busy) {
        song.pos = 0;
        playSong(root);
      }
    }
  },
  garden: {
    id: 'garden',
    name: 'Flower garden',
    icon: ICONS.garden,
    intro: 'Plant the seeds and water them!',
    view() {
      plot = { tool: '', stage: [0, 0, 0, 0, 0] };
      return html`<div class="reward garden" role="group" aria-label="${tr('Flower garden')}">
        <p class="garden-status" aria-live="polite">${tr('Take the seeds and plant one in each pot.')}</p>
        <div class="garden-tools">
          <button
            class="garden-tool"
            data-act="gardenTool"
            data-arg="seeds"
            data-drag="seeds"
            aria-pressed="false"
          >
            ${raw(SEEDS)}<b>${tr('Seeds')}</b>
          </button>
          <button
            class="garden-tool"
            data-act="gardenTool"
            data-arg="water"
            data-drag="water"
            aria-pressed="false"
          >
            ${raw(CAN)}<b>${tr('Water')}</b>
          </button>
        </div>
        <div class="garden-pots">
          ${[0, 1, 2, 3, 4].map(
            i =>
              html`<button
                class="garden-pot"
                data-act="pot"
                data-arg="${i}"
                data-drop="pot-${i}"
                aria-label="${tr('Pot {n}: {state}', { n: i + 1, state: 'empty' })}"
              >
                ${raw(potSvg(0, i))}
              </button>`
          )}
        </div>
      </div>`;
    },
    tool(name, root) {
      plot.tool = plot.tool === name ? '' : name;
      root.querySelectorAll('.garden-tool').forEach(b => {
        const on = b.dataset.arg === plot.tool;
        b.classList.toggle('held', on);
        b.setAttribute('aria-pressed', String(on));
      });
      sound.tap();
    },
    pot(i, root, tool = plot.tool) {
      const pot = root.querySelector(`.garden-pot[data-arg="${i}"]`);
      const say = text => {
        const el = root.querySelector('.garden-status');
        if (el) el.textContent = text;
      };
      if (!pot) return;
      const stage = plot.stage[i];
      if (stage === 3) return say(tr('That one is in flower!'));
      if (!tool) return say(stage ? tr('Take the water can.') : tr('Take the seeds first.'));
      if (tool === 'seeds' && stage > 0) return say(tr('This pot has a seed. It needs water.'));
      if (tool === 'water' && stage === 0) return say(tr('Plant a seed first.'));
      plot.stage[i] = stage + 1;
      pot.innerHTML = potSvg(plot.stage[i], i) + (tool === 'water' ? WATER : '');
      pot.setAttribute(
        'aria-label',
        tr('Pot {n}: {state}', {
          n: i + 1,
          state: ['empty', tr('a seed'), tr('a shoot'), tr('a flower')][plot.stage[i]]
        })
      );
      if (tool === 'water') sound.note(i + plot.stage[i] * 2, 'marimba');
      else sound.tap();
      if (plot.stage[i] === 3) sound.right();
      const left = plot.stage.filter(x => x < 3).length;
      if (!left) {
        say(tr('Your garden is full of flowers!') + ' 🦋');
        root.querySelector('.garden')?.classList.add('bloomed');
        sound.finish();
        return;
      }
      say(
        plot.stage.some(x => x === 0)
          ? tool === 'seeds'
            ? tr('Planted! Plant the next one, or water it.')
            : tr('It’s growing! Water it again.')
          : tr('Water them until they all flower.')
      );
    },
    drop(drag, drop, root) {
      const m = /^pot-(\d)$/.exec(drop || '');
      if (m && (drag === 'seeds' || drag === 'water')) this.pot(Number(m[1]), root, drag);
    }
  }
};

localize(REWARDS, ['name', 'intro']);

// The music circle: each friend's instrument and note. The drum is rhythm, the rest are notes
// of a pentatonic scale, so anything played together sounds pleasant.
// ---------- Flower garden ----------
// Five pots: a seed, then water twice, and each one flowers. Done when every pot is in flower.
const PETALS = ['#ef8fb0', '#f2c53d', '#8a7be0', '#ef7d57', '#5fb0e8'];
let plot = { tool: '', stage: [0, 0, 0, 0, 0] };
const SEEDS = `<svg viewBox="0 0 60 60" aria-hidden="true"><rect x="14" y="8" width="32" height="44" rx="4" fill="#f6e7c1" stroke="#2e3a3f" stroke-width="3"/><circle cx="30" cy="26" r="8" fill="#ef8fb0"/><circle cx="30" cy="26" r="3" fill="#f2c53d"/><path d="M30 34V44" stroke="#4f9a5a" stroke-width="3"/></svg>`;
const CAN = `<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M14 24H40V50H14Z" fill="#5fb0e8" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M40 30L54 18" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round"/><path d="M18 24Q27 8 36 24" fill="none" stroke="#2e3a3f" stroke-width="3"/></svg>`;
const WATER = `<svg class="garden-water" viewBox="0 0 100 120" aria-hidden="true"><ellipse cx="42" cy="30" rx="3" ry="5" fill="#5fb0e8"/><ellipse cx="52" cy="22" rx="3" ry="5" fill="#5fb0e8"/><ellipse cx="60" cy="34" rx="3" ry="5" fill="#5fb0e8"/></svg>`;
function potSvg(stage, i) {
  // The soil is at y 72; everything that grows comes up out of the soil.
  const grow = [
    '',
    '',
    '<path d="M50 74V56" stroke="#4f9a5a" stroke-width="4" stroke-linecap="round"/><path d="M50 64Q38 56 36 62Q42 68 50 66M50 60Q62 52 64 58Q58 64 50 62" fill="#6dbb6d" stroke="#3f7f45" stroke-width="1.5"/>',
    `<path d="M50 74V34" stroke="#4f9a5a" stroke-width="4" stroke-linecap="round"/><path d="M50 62Q36 54 34 60Q40 68 50 64M50 54Q64 46 66 52Q60 60 50 56" fill="#6dbb6d" stroke="#3f7f45" stroke-width="1.5"/><g class="bloom">${[
      0, 72, 144, 216, 288
    ]
      .map(
        a =>
          `<ellipse cx="50" cy="20" rx="8" ry="12" fill="${PETALS[i % PETALS.length]}" stroke="#2e3a3f" stroke-width="1.5" transform="rotate(${a} 50 32)"/>`
      )
      .join('')}<circle cx="50" cy="32" r="7" fill="#f2c53d" stroke="#2e3a3f" stroke-width="1.5"/></g>`
  ][stage];
  // Soil heaped in the pot, above the rim; a planted seed is a little mound with seeds showing.
  const soil = '<ellipse cx="50" cy="72" rx="27" ry="5" fill="#6b4a2c" stroke="#2e3a3f" stroke-width="2"/>';
  const seed =
    stage === 1
      ? '<ellipse cx="50" cy="68" rx="10" ry="5" fill="#7d5634"/><ellipse cx="46" cy="65" rx="2.4" ry="1.6" fill="#f0dca4"/><ellipse cx="53" cy="66" rx="2.4" ry="1.6" fill="#f0dca4"/>'
      : '';
  return `<svg viewBox="0 0 100 120" aria-hidden="true">${grow}<path d="M24 76H76L70 116H30Z" fill="#d9774a" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><rect x="20" y="72" width="60" height="10" rx="3" fill="#e58a5c" stroke="#2e3a3f" stroke-width="3"/>${soil}${seed}</svg>`;
}

const BAND = localize(['piano', 'drum', 'bells', 'guitar', 'trumpet', 'saxophone', 'violin', 'banjo'], ['']);

const BAND_SIGN = ['🎹', '🥁', '🔔', '🎸', '🎺', '🎷', '🎻', '🪕'];
const INST = ['piano', 'drum', 'bell', 'guitar', 'trumpet', 'sax', 'violin', 'banjo'];
const PITCH = [2, 0, 5, 3, 6, 4, 1, 7];
let song = { mode: 'free', seq: [], pos: 0, busy: false, level: 2 };

function bounce(el) {
  el.classList.remove('sing');
  void el.offsetWidth; // restart the jump
  el.classList.add('sing');
}
function sing(el, i) {
  sound.instrument(INST[i], SCALE[PITCH[i]]);
  bounce(el);
}
function status(root, text) {
  const s = root.querySelector('.song-status');
  if (s) s.textContent = text;
}
function newSong(root) {
  // Different friends one after another (never the same friend twice in a row).
  const r = rng(Date.now());
  const seq = [];
  while (seq.length < song.level) {
    const k = r.int(KIDS.length);
    if (k !== seq.at(-1)) seq.push(k);
  }
  song.seq = seq;
  song.pos = 0;
  playSong(root);
}
function playSong(root) {
  song.busy = true;
  const again = root.querySelector('.song-again');
  if (again) again.hidden = true;
  status(root, tr('Listen and watch…'));
  const kids = root.querySelectorAll('.music-ring .ring-kid');
  const step = reducedMotion() ? 900 : 750;
  song.seq.forEach((k, n) =>
    setTimeout(
      () => {
        if (!kids[k]?.isConnected || song.mode !== 'song') return;
        kids[k].classList.add('lead');
        sing(kids[k], k);
        setTimeout(() => kids[k].classList.remove('lead'), step - 150);
      },
      400 + n * step
    )
  );
  setTimeout(
    () => {
      if (song.mode !== 'song') return;
      song.busy = false;
      status(
        root,
        trn(song.seq.length, 'Your turn! Play the song: 1 note.', 'Your turn! Play the song: {n} notes.')
      );
      if (again) again.hidden = false;
    },
    400 + song.seq.length * step
  );
}
