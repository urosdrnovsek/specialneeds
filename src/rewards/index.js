// The rewards a child chooses before the session ("first work, then bubbles").
// Both are open-ended, untimed play that ends when the child or grown-up taps "All done".
// They change the page directly (no full re-render), so floating bubbles and dancing children
// keep moving smoothly while the child plays.
import { html, raw } from '../core/html.js';
import { sound } from '../core/sound.js';
import { rng, reducedMotion } from '../core/util.js';
import { KIDS, kidSvg } from '../art/children.js';
import { ICONS } from '../art/scenes.js';

const HUES = ['#bfe6fb', '#e3d4ff', '#c8f2d8', '#ffe3b8', '#ffd0dc'];

function bubbleHtml(r, i) {
  const size = 9 + r.int(9),
    left = 4 + r.int(84),
    delay = -(r.next() * 9).toFixed(2),
    dur = 9 + r.int(6);
  return `<button class="bubble" data-act="pop" data-arg="${i}" aria-label="Bubble" style="--size:${size}vmin;left:${left}%;--delay:${delay}s;--dur:${dur}s;--hue:${HUES[i % HUES.length]}"><span></span></button>`;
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
        aria-label="Bubbles to pop"
      >
        <p class="pop-count" aria-live="polite"><b>0</b> popped</p>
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
    view() {
      return html`<div class="reward music" role="group" aria-label="Music circle">
        <div class="ring small">
          ${KIDS.map(
            (k, i) =>
              html`<button
                class="ring-kid"
                style="--i:${i}"
                data-act="note"
                data-arg="${i}"
                aria-label="${k.name} sings a note"
              >
                ${raw(kidSvg(k))}<span class="note-float" aria-hidden="true">♪</span>
              </button>`
          )}
          <div class="ring-centre"><span class="music-icon">${raw(ICONS.music)}</span></div>
        </div>
      </div>`;
    },
    note(el) {
      const i = Number(el.dataset.arg);
      sound.note(i + 2);
      el.classList.remove('sing');
      void el.offsetWidth; // restart the little jump
      el.classList.add('sing');
    }
  }
};
