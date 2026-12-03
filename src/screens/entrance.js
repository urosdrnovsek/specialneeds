// The welcome circle: eight children holding hands in a ring around a big Play button. Each child
// lives with something of their own — a wheelchair, a talker, ear defenders, glasses, hearing aids,
// a walker, a white cane, a fidget spinner. Tap a friend and they wave, say hello and sing a note.
// When every friend has been greeted the whole circle dances. Then: Play.
import { html, raw } from '../core/html.js';
import { getState } from '../core/store.js';
import { say } from '../core/voice.js';
import { sound } from '../core/sound.js';
import { KIDS, kidSvg } from '../art/children.js';

const SKY = `<svg class="sky-art" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs><radialGradient id="sun" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff6c9"/><stop offset="1" stop-color="#ffd76a"/></radialGradient></defs>
  <circle class="sun" cx="1040" cy="130" r="70" fill="url(#sun)"/>
  <g class="cloud c1" fill="#fff"><ellipse cx="180" cy="140" rx="90" ry="34"/><ellipse cx="230" cy="118" rx="60" ry="40"/><ellipse cx="140" cy="124" rx="46" ry="30"/></g>
  <g class="cloud c2" fill="#fff" opacity=".85"><ellipse cx="820" cy="250" rx="70" ry="26"/><ellipse cx="860" cy="232" rx="46" ry="30"/></g>
  <path d="M0 640Q300 560 600 620T1200 600V800H0Z" fill="#bfe3a8"/>
  <path d="M0 700Q320 640 640 690T1200 670V800H0Z" fill="#a6d68d"/>
  ${[90, 260, 980, 1120, 420, 760].map((x, i) => `<g class="flowerlet" transform="translate(${x} ${700 + (i % 3) * 26})"><path d="M0 0V-26" stroke="#5f9e5f" stroke-width="4"/><circle cy="-30" r="9" fill="${['#ef8fb0', '#ffd76a', '#b98ad9'][i % 3]}"/><circle cy="-30" r="3.5" fill="#fff6c9"/></g>`).join('')}
</svg>`;

export function entranceView() {
  const greeted = new Set();
  let bubbleTimer = null;

  return {
    title: 'Welcome',
    render() {
      const { child } = getState();
      const hi = child.name ? `Hi, ${child.name}!` : 'Hello, friend!';
      return html`<section class="entrance">
        ${raw(SKY)}
        <header class="entrance-top">
          <p class="brand"><span class="brand-dot" aria-hidden="true"></span>Spot &amp; Match</p>
          <button class="grown-btn ${child.setUp ? '' : 'first'}" data-act="grown" aria-label="Grown-ups">
            <span aria-hidden="true">🔑</span> ${child.setUp ? 'Grown-ups' : 'Grown-ups: set up'}
          </button>
        </header>
        <div class="circle-wrap scan-zone">
          <h1 class="hello" tabindex="-1">${hi}</h1>
          <div class="ring" role="group" aria-label="Friends in the circle">
            <svg class="ring-path" viewBox="0 0 100 100" aria-hidden="true">
              <circle
                cx="50"
                cy="50"
                r="38"
                fill="none"
                stroke="#fff"
                stroke-width="1.2"
                stroke-dasharray="1.5 3"
                opacity=".8"
              />
            </svg>
            ${KIDS.map(
              (k, i) =>
                html`<button
                  class="ring-kid"
                  style="--i:${i}"
                  data-act="kid"
                  data-arg="${k.id}"
                  aria-label="Say hello to ${k.name}"
                >
                  ${raw(kidSvg(k))}<span class="kid-name">${k.name}</span>
                </button>`
            )}
            <button class="play-btn" data-act="play" aria-label="Play">
              <span class="play-glow" aria-hidden="true"></span>
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <path
                  d="M38 28L74 50L38 72Z"
                  fill="#fff"
                  stroke="#fff"
                  stroke-width="6"
                  stroke-linejoin="round"
                />
              </svg>
              <b>Play</b>
            </button>
            <p class="kid-bubble" aria-live="polite" hidden></p>
          </div>
          <p class="entrance-hint">Tap a friend to say hello — then press Play!</p>
        </div>
      </section>`;
    },
    on: {
      kid(id, el) {
        const k = KIDS.find(x => x.id === id),
          i = KIDS.indexOf(k);
        sound.note(i + 1);
        el.classList.remove('hello-anim');
        void el.offsetWidth;
        el.classList.add('hello-anim', 'met');
        greeted.add(id);
        const bubble = el.parentElement.querySelector('.kid-bubble');
        bubble.textContent = k.hello;
        bubble.hidden = false;
        bubble.style.setProperty('--i', i);
        clearTimeout(bubbleTimer);
        bubbleTimer = setTimeout(() => (bubble.hidden = true), 3200);
        if (greeted.size === KIDS.length) {
          const ring = el.closest('.ring');
          ring.classList.add('party');
          bubble.textContent = 'Everyone is here! Let’s play!';
          sound.finish();
          say('Everyone is here! Let’s play!');
          setTimeout(() => ring.classList.remove('party'), 4200);
          greeted.clear();
        } else say(k.hello);
      },
      play() {
        sound.right();
        location.hash = '#/play';
      },
      grown() {
        // The router asks the grown-up question when the lock is on.
        location.hash = getState().child.setUp ? '#/grown/today' : '#/setup';
      }
    },
    unmount() {
      clearTimeout(bubbleTimer);
    }
  };
}
