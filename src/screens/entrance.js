// The welcome circle: eight different children in a ring around a big Play button. Each child
// lives with something of their own — a wheelchair, a talker, ear defenders, glasses, hearing aids,
// a walker, a white cane, a fidget spinner. Tap a friend and they wave, say hello and sing a note.
// They throw a ball to each other: tap a friend and the ball flies to them, they catch it, say hello
// and offer their own short course. When every friend has been greeted the whole circle dances and the
// ball goes all the way round. The page is about difference: we are all different, and we all play.
import { html, raw } from '../core/html.js';
import { tr } from '../core/i18n.js';
import { getState, update } from '../core/store.js';
import { say, stop as stopVoice, canBeHeard } from '../core/voice.js';
import { sound } from '../core/sound.js';
import { reducedMotion } from '../core/util.js';
import { KIDS, kidSvg, courseFor } from '../art/children.js';
import { goalById, activityName, offered } from '../data/goals.js';
import { TEMPLATES } from '../templates/index.js';
import { BANDS, bandOf } from '../core/age.js';

const SKY = `<svg class="sky-art" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs><radialGradient id="sun" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff6c9"/><stop offset="1" stop-color="#ffd76a"/></radialGradient></defs>
  <circle class="sun" cx="1040" cy="130" r="70" fill="url(#sun)"/>
  <g class="cloud c1" fill="#fff"><ellipse cx="180" cy="140" rx="90" ry="34"/><ellipse cx="230" cy="118" rx="60" ry="40"/><ellipse cx="140" cy="124" rx="46" ry="30"/></g>
  <g class="cloud c2" fill="#fff" opacity=".85"><ellipse cx="820" cy="250" rx="70" ry="26"/><ellipse cx="860" cy="232" rx="46" ry="30"/></g>
  <path d="M0 640Q300 560 600 620T1200 600V800H0Z" fill="#bfe3a8"/>
  <path d="M0 700Q320 640 640 690T1200 670V800H0Z" fill="#a6d68d"/>
  ${[90, 260, 980, 1120, 420, 760].map((x, i) => `<g class="flowerlet" transform="translate(${x} ${700 + (i % 3) * 26})"><path d="M0 0V-26" stroke="#5f9e5f" stroke-width="4"/><circle cy="-30" r="9" fill="${['#ef8fb0', '#ffd76a', '#b98ad9'][i % 3]}"/><circle cy="-30" r="3.5" fill="#fff6c9"/></g>`).join('')}
</svg>`;

/** The age buttons at the top of every friend's card. */
const ageButtons = band =>
  BANDS.map(
    b =>
      html`<button
        class="age-btn"
        data-act="ageBand"
        data-arg="${b.id}"
        aria-pressed="${band === b.id ? 'true' : 'false'}"
        title="${b.about}"
      >
        ${b.name}
      </button>`
  );

/** The card a friend shows after hello: what is hard for them at school, and the games that help. */
function offerCard(k) {
  const band = bandOf(getState().child);
  const course = courseFor(k, getState().child);
  // In other languages the English-only reading games are left out of the friend's list.
  const goals = course.goals.map(goalById).filter(g => g && offered(g));
  return html`<div class="offer-card ${band !== '3-5' ? 'band-' + band : ''}" data-kid="${k.id}">
    <div
      class="offer-age"
      role="group"
      aria-label="${tr('How old is the player? {name}’s games change', { name: k.name })}"
    >
      <span class="offer-age-label">${tr('Ages')}</span>${ageButtons(band)}
    </div>
    <span class="offer-kid" aria-hidden="true">${raw(kidSvg(k, 'happy', '', band))}</span>
    <div class="offer-text">
      <p class="offer-hello">${k.hello}</p>
      <p class="offer-problem"><span class="offer-at">${tr('At school:')}</span> “${k.problem}”</p>
      <p>
        <b>${tr('{name}’s games:', { name: k.name })}</b> ${course.title}${band !== '3-5'
          ? html` <span class="offer-band"
              >${band === '5-8' ? tr('Explorer games') : tr('Mission lab')} ·
              ${tr('ages {band}', { band: BANDS.find(b => b.id === band).name })}</span
            >`
          : ''}
        <small class="offer-tip">${tr('Tap a game to play just that one.')}</small>
        ${goals.length < course.goals.length
          ? html`<small class="offer-tip"
              >${tr('Some of {name}’s games are in English only for now.', { name: k.name })}</small
            >`
          : ''}
      </p>
      <ul class="offer-steps" aria-label="${tr('{name}’s games: tap one to play it now', { name: k.name })}">
        ${goals.map(
          g =>
            html`<li>
              <button
                class="offer-game"
                data-act="kidGame"
                data-arg="${k.id}/${g.id}"
                aria-label="${tr('Play {game} with {name}', {
                  game: activityName(g, getState().child),
                  name: k.name
                })}"
              >
                <span class="offer-icon" aria-hidden="true">${raw(TEMPLATES[g.template].icon)}</span
                ><span>${activityName(g, getState().child)}</span
                ><span class="offer-play" aria-hidden="true">▶</span>
              </button>
            </li>`
        )}
      </ul>
    </div>
    <button class="big-btn go offer-go" data-act="withKid" data-arg="${k.id}">
      ▶ ${tr('Play all with {name}', { name: k.name })}
    </button>
  </div>`;
}

const voiceLabel = on =>
  on
    ? tr('Voice on. Turn it off so a grown-up can read aloud')
    : tr('Voice off: a grown-up reads. Turn the voice on');
const voiceInner = on =>
  String(
    html`<span aria-hidden="true">${on ? '🔊' : '🔇'}</span
      ><span class="wide-only"> ${on ? tr('Voice on') : tr('Voice off')}</span>`
  );

/** An SVG string as a node, to swap one picture without re-rendering the page. */

function svgNode(svg) {
  const t = document.createElement('template');
  t.innerHTML = svg;
  return t.content.firstElementChild;
}

// A beach ball the friends throw to each other.
const BALL = `<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#fff" stroke="#2e3a3f" stroke-width="2"/><path d="M20 2A18 18 0 0 1 36 12L20 20Z" fill="#e2675b"/><path d="M36 12A18 18 0 0 1 34 31L20 20Z" fill="#ffd76a"/><path d="M34 31A18 18 0 0 1 14 37L20 20Z" fill="#4f9fd9"/><path d="M14 37A18 18 0 0 1 3 22L20 20Z" fill="#7cc4a4"/><path d="M3 22A18 18 0 0 1 9 6L20 20Z" fill="#b98ad9"/><circle cx="20" cy="20" r="18" fill="none" stroke="#2e3a3f" stroke-width="2"/><circle cx="20" cy="20" r="3.5" fill="#fff" stroke="#2e3a3f" stroke-width="1.5"/></svg>`;

export function entranceView() {
  const greeted = new Set();
  let bubbleTimer = null,
    holder = KIDS[Math.floor(Math.random() * KIDS.length)].id,
    flight = null,
    observer = null;

  /** Where the ball sits for a friend: in their hands, in ring coordinates. */
  function spot(kidEl) {
    const ring = kidEl.closest('.ring').getBoundingClientRect(),
      r = kidEl.getBoundingClientRect();
    return { x: r.left - ring.left + r.width / 2, y: r.top - ring.top + r.height * 0.6 };
  }
  function place(ball, p) {
    ball.style.left = p.x + 'px';
    ball.style.top = p.y + 'px';
  }
  function kidEl(root, id) {
    return root.querySelector(`.ring-kid[data-arg="${id}"]`);
  }
  /** Throws the ball from whoever holds it to this friend, then calls caught(). */
  function throwTo(target, caught) {
    const ring = target.closest('.ring'),
      ball = ring.querySelector('.ball'),
      from = kidEl(ring, holder),
      id = target.dataset.arg;
    if (!ball || !from) return caught();
    flight?.finish();
    const a = spot(from),
      b = spot(target),
      lift = Math.max(40, Math.hypot(b.x - a.x, b.y - a.y) * 0.45);
    holder = id;
    if (reducedMotion() || from === target) {
      place(ball, b);
      if (from === target && !reducedMotion())
        ball.animate(
          [
            { transform: 'translate(-50%,-50%)' },
            { transform: 'translate(-50%,-120%)' },
            { transform: 'translate(-50%,-50%)' }
          ],
          { duration: 420, easing: 'ease-out' }
        );
      return caught();
    }
    const mid = { x: (a.x + b.x) / 2, y: Math.min(a.y, b.y) - lift };
    flight = ball.animate(
      [
        { left: a.x + 'px', top: a.y + 'px', transform: 'translate(-50%,-50%) rotate(0deg)' },
        {
          left: mid.x + 'px',
          top: mid.y + 'px',
          transform: 'translate(-50%,-50%) rotate(200deg) scale(1.15)',
          offset: 0.5
        },
        { left: b.x + 'px', top: b.y + 'px', transform: 'translate(-50%,-50%) rotate(400deg)' }
      ],
      { duration: 650, easing: 'ease-in-out' }
    );
    place(ball, b);
    flight.onfinish = () => {
      flight = null;
      sound.pop();
      caught();
    };
  }
  /** Everyone greeted: the ball goes once around the whole circle. */
  function passAround(ring, start) {
    if (reducedMotion()) return;
    let n = 0;
    const next = () => {
      if (!ring.isConnected || n++ >= KIDS.length) return;
      const el = kidEl(ring, KIDS[(start + n) % KIDS.length].id);
      throwTo(el, () => setTimeout(next, 60));
    };
    next();
  }

  return {
    get title() {
      return tr('Welcome');
    },
    render() {
      const { child } = getState();
      return html`<section class="entrance">
        ${raw(SKY)}
        <header class="entrance-top">
          <p class="brand"><span class="brand-dot" aria-hidden="true"></span>Spot &amp; Match</p>
          <button class="games-btn" data-act="games">
            <span aria-hidden="true">🎲</span> ${tr('All games')}
          </button>
          ${canBeHeard()
            ? html`<button
                class="games-btn voice-switch ${child.voice ? '' : 'off'}"
                data-act="voiceSwitch"
                aria-pressed="${child.voice ? 'true' : 'false'}"
                aria-label="${voiceLabel(child.voice)}"
              >
                ${raw(voiceInner(child.voice))}
              </button>`
            : ''}
          <button
            class="grown-btn ${child.setUp ? '' : 'first'}"
            data-act="grown"
            aria-label="${tr('Grown-ups')}"
          >
            <span aria-hidden="true">🔑</span> ${tr('Grown-ups')}${child.setUp
              ? ''
              : html`<span class="wide-only">: ${tr('set up')}</span>`}
          </button>
        </header>
        <div class="circle-wrap scan-zone">
          <h1 class="hello" tabindex="-1">${tr('Circle of friends')}</h1>
          <p class="motto">${tr('We are all different — and we all play together.')}</p>
          <div class="ring" role="group" aria-label="${tr('Friends in the circle')}">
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
                  class="ring-kid ${i >= 1 && i <= 3 ? 'side-r' : i >= 5 ? 'side-l' : ''}"
                  style="--i:${i}"
                  data-act="kid"
                  data-arg="${k.id}"
                  aria-label="${tr('Say hello to {name}.', { name: k.name })} ${k.gain}."
                >
                  ${raw(kidSvg(k, 'happy', '', bandOf(child)))}<span class="kid-name">${k.name}</span>
                  <span class="kid-gain" aria-hidden="true"
                    ><b>${tr('With {name}:', { name: k.name })}</b> ${k.gain}</span
                  >
                </button>`
            )}
            <button class="play-btn" data-act="play" aria-label="${tr('Play')}">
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
              <b>${tr('Play')}</b>
            </button>
            <span class="ball" aria-hidden="true">${raw(BALL)}</span>
            <p class="kid-bubble" aria-live="polite" hidden></p>
          </div>
          <div class="entrance-offer" aria-live="polite">
            <p class="entrance-hint">
              ${tr('Tap a friend: they catch the ball and show you their games. Or press Play!')}
            </p>
          </div>
        </div>
      </section>`;
    },
    on: {
      kid(id, el) {
        const k = KIDS.find(x => x.id === id),
          i = KIDS.indexOf(k);
        greeted.add(id);
        const offerEl = el.closest('.circle-wrap').querySelector('.entrance-offer');
        offerEl.innerHTML = String(offerCard(k));
        // On smaller screens the card is below the circle: bring it into view once the ball is caught.
        setTimeout(() => {
          const card = offerEl.querySelector('.offer-card');
          const r = card?.getBoundingClientRect();
          if (r && r.bottom > innerHeight)
            card.scrollIntoView({ block: 'nearest', behavior: reducedMotion() ? 'auto' : 'smooth' });
        }, 900);
        throwTo(el, () => {
          sound.note(i + 1);
          el.classList.remove('hello-anim');
          void el.offsetWidth;
          el.classList.add('hello-anim', 'met');
        });
        if (greeted.size === KIDS.length) {
          greeted.clear();
          const ring = el.closest('.ring'),
            bubble = ring.querySelector('.kid-bubble');
          bubble.textContent = tr('Everyone is here! We are all different, and we all play together!');
          bubble.hidden = false;
          clearTimeout(bubbleTimer);
          bubbleTimer = setTimeout(() => (bubble.hidden = true), 5200);
          setTimeout(() => {
            if (!ring.isConnected) return;
            ring.classList.add('party');
            sound.finish();
            passAround(ring, i);
          }, 800);
          setTimeout(() => ring.classList.remove('party'), 5200);
          say(tr('Everyone is here! We are all different, and we all play together!'));
        } else say(`${k.hello} ${k.problem} ${k.offer}`);
      },
      play() {
        sound.right();
        location.hash = '#/play';
      },
      voiceSwitch(arg, el) {
        const on = !getState().child.voice;
        stopVoice();
        update(s => {
          s.child.voice = on;
          s.child.voiceChosen = true;
        });
        // Only this button changes (a re-render would close a friend's open card).
        el.classList.toggle('off', !on);
        el.setAttribute('aria-pressed', String(on));
        el.setAttribute('aria-label', voiceLabel(on));
        el.innerHTML = voiceInner(on);
        if (on) say(tr('Voice on.'));
      },
      ageBand(id, el) {
        update(s => (s.child.band = id));
        sound.right();
        // Only the friends' pictures and the open card change (no full re-render), so the card stays open.
        const wrap = el.closest('.circle-wrap');
        // The friends grow up or get younger with the age group.
        wrap?.querySelectorAll('.ring-kid').forEach(b => {
          const k = KIDS.find(x => x.id === b.dataset.arg);
          b.querySelector('.kid-art')?.replaceWith(svgNode(kidSvg(k, 'happy', '', id)));
        });
        // An open friend's card now shows that friend's games for the new age group.
        const card = wrap?.querySelector('.offer-card');
        const k = card && KIDS.find(x => x.id === card.dataset.kid);
        if (k) {
          const focusInCard = card.contains(document.activeElement);
          card.outerHTML = String(offerCard(k));
          if (focusInCard) wrap.querySelector(`.offer-age .age-btn[data-arg="${id}"]`)?.focus();
        }
        wrap
          ?.querySelectorAll('.age-btn')
          .forEach(b => b.setAttribute('aria-pressed', String(b.dataset.arg === id)));
        const band = BANDS.find(b => b.id === id);
        say(
          tr('Games for ages {from} to {to}.', { from: band.name.split('–')[0], to: band.name.split('–')[1] })
        );
      },
      games() {
        sound.right();
        location.hash = '#/games';
      },
      withKid(id) {
        sound.right();
        location.hash = '#/with/' + id;
      },
      kidGame(arg) {
        sound.right();
        location.hash = '#/with/' + arg;
      },
      grown() {
        // The router asks the grown-up question when the lock is on.
        location.hash = getState().child.setUp ? '#/grown/today' : '#/setup';
      }
    },
    mounted(root) {
      const ring = root.querySelector('.ring'),
        ball = ring?.querySelector('.ball');
      if (!ball) return;
      const settle = () => place(ball, spot(kidEl(ring, holder)));
      settle();
      observer = new ResizeObserver(settle);
      observer.observe(ring);
    },
    unmount() {
      observer?.disconnect();
      flight?.cancel();
      clearTimeout(bubbleTimer);
    }
  };
}
