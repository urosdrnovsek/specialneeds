// A "Try it at home" card: shown after a game (one optional card) and in Grown-ups → Today (saved cards).
// Save keeps the card for later, Print prints only the card, Done for today puts it away until tomorrow.
// Nothing here records how the child did: a card being done says only that a grown-up marked it done.
import { html } from '../core/html.js';
import { tr, lowerFirst } from '../core/i18n.js';
import { getState, update } from '../core/store.js';
import { render } from '../core/app.js';
import { goalById, offered } from '../data/goals.js';
import { HOME_CARDS } from '../data/homecards.js';
import { hasRehearsal } from './rehearsal.js';

const today = () => new Date().toDateString();
const home = () => getState().home || { saved: [], done: {} };
export const isSaved = id => home().saved.includes(id);
export const doneToday = id => home().done[id] === today();

/** The card itself. `place` is 'offer' (after a game) or 'today' (Grown-ups → Today). */
export function homeCard(id, place) {
  const c = HOME_CARDS[id];
  // A card for a game that is only in English for now is not shown in other languages.
  if (!c || !offered(goalById(id))) return '';
  const done = doneToday(id),
    saved = isSaved(id);
  return html`<article class="home-card" id="home-card-${id}" aria-labelledby="home-card-${id}-h">
    <header class="home-card-head">
      <p class="home-when">${c.when}</p>
      <h3 id="home-card-${id}-h">${c.aim}</h3>
    </header>
    <p class="home-steps">${c.steps}</p>
    <dl class="home-facts">
      <div>
        <dt>${tr('You need')}</dt>
        <dd>${c.need}</dd>
      </div>
      <div>
        <dt>${tr('Words to use')}</dt>
        <dd>${c.say}</dd>
      </div>
      <div>
        <dt>${tr('Their answer can be')}</dt>
        <dd>${c.answer}</dd>
      </div>
      <div>
        <dt>${tr('If nothing happens yet')}</dt>
        <dd>${c.stuck}</dd>
      </div>
    </dl>
    <p class="home-game small">${tr('Goes with the game {game}.', { game: goalById(id)?.activity || '' })}</p>
    <div class="home-actions">
      ${hasRehearsal(id)
        ? html`<button class="soft-btn" data-act="rehearse" data-arg="${id}">
            <span aria-hidden="true">▶</span> ${tr('Show me one turn')}
          </button>`
        : ''}
      <button class="soft-btn" data-act="homeSave" data-arg="${id}" aria-pressed="${saved}">
        <span aria-hidden="true">${saved ? '✓' : '💾'}</span> ${saved ? tr('Saved') : tr('Save')}
      </button>
      <button class="soft-btn" data-act="homePrint" data-arg="${id}">
        <span aria-hidden="true">🖨</span> ${tr('Print')}
      </button>
      <button class="soft-btn" data-act="homeDone" data-arg="${id}" aria-pressed="${done}">
        <span aria-hidden="true">✓</span> ${tr('Done for today')}
      </button>
    </div>
    <p class="home-status small" role="status">
      ${done
        ? tr('Marked done for today.')
        : saved
          ? place === 'offer'
            ? tr('Saved. You can find it again in Grown-ups → Today.')
            : tr('Saved on this device.')
          : ''}
    </p>
  </article>`;
}

/** Which card to offer after a game: the first game played that has a card not already done today. */
export const offerFor = goalIds => goalIds.find(g => HOME_CARDS[g] && !doneToday(g)) || null;

/** The optional card offered after a game. Closed, it is one line; `open` shows the whole card. */
export function homeOffer(id, open) {
  if (!HOME_CARDS[id]) return '';
  const c = HOME_CARDS[id];
  return html`<section class="home-offer" aria-label="${tr('Try it at home')}">
    <button
      class="home-offer-btn"
      data-act="homeOpen"
      aria-expanded="${!!open}"
      aria-controls="home-offer-card"
    >
      <span aria-hidden="true">🏡</span>
      <span
        ><b>${tr('Try it at home')}</b> <span class="small">${tr('(optional, for a grown-up)')}</span
        ><br />${c.when} · ${lowerFirst(c.aim)}</span
      >
    </button>
    <div id="home-offer-card" ${open ? '' : 'hidden'}>${open ? homeCard(id, 'offer') : ''}</div>
  </section>`;
}

export const homeActions = {
  homeSave(id) {
    if (!HOME_CARDS[id]) return;
    update(s => {
      s.home ||= { saved: [], done: {} };
      s.home.saved = s.home.saved.includes(id) ? s.home.saved.filter(x => x !== id) : [...s.home.saved, id];
    });
    render();
  },
  homeDone(id) {
    if (!HOME_CARDS[id]) return;
    update(s => {
      s.home ||= { saved: [], done: {} };
      if (s.home.done[id] === today()) delete s.home.done[id];
      else s.home.done[id] = today();
    });
    render();
  },
  // Prints only this card: the page is marked so the print stylesheet hides everything else.
  homePrint(id) {
    const card = document.getElementById('home-card-' + id);
    if (!card) return;
    document.documentElement.classList.add('printing-card');
    card.classList.add('print-me');
    const done = () => {
      document.documentElement.classList.remove('printing-card');
      card.classList.remove('print-me');
      removeEventListener('afterprint', done);
    };
    addEventListener('afterprint', done);
    try {
      window.print();
    } catch {
      done();
    }
  }
};
