// All games: every game as a big picture card, grouped by age group and kind, one tap to play. A game played from
// here is real practice (it is saved like any other turn) and ends with the child's treat.
import { html, raw } from '../core/html.js';
import { tr, localize } from '../core/i18n.js';
import { getState } from '../core/store.js';
import { sound } from '../core/sound.js';
import { say } from '../core/voice.js';
import { AREAS, GOALS, targetsFor } from '../data/goals.js';
import { TEMPLATES } from '../templates/index.js';
import { bandOf } from '../core/age.js';

/** A few games share a name; a short extra word tells them apart. */
const EXTRA = localize(
  {
    'know-things': 'Things at home',
    'know-food': 'Food',
    'count-5': 'Up to 5',
    'count-10': 'Up to 10',
    'catch-names': 'Names',
    'catch-clues': 'Clues'
  },
  ['know-things', 'know-food', 'count-5', 'count-10', 'catch-names', 'catch-clues']
);

/** Games that can be played now (letter games need letters the grown-up has taught). */
export function playableGames(state = getState()) {
  return GOALS.filter(
    g =>
      targetsFor(
        g,
        state.goals.find(e => e.id === g.id),
        state.child
      ).length > 0
  );
}

export function gamesView() {
  return {
    get title() {
      return tr('All games');
    },
    render() {
      const games = playableGames();
      const band = bandOf(getState().child);
      const card = g =>
        html`<button
          class="game-card ${g.band ? 'band-' + g.band : ''}"
          style="--area:${AREAS.find(a => a.id === g.area).colour}"
          data-act="game"
          data-arg="${g.id}"
        >
          <span class="game-icon" aria-hidden="true">${raw(TEMPLATES[g.template].icon)}</span>
          <b>${g.activity}</b>${EXTRA[g.id] ? html`<small>${EXTRA[g.id]}</small>` : ''}
        </button>`;
      // Each age group's own games are together, with their own look; the child's group comes first.
      const groups = [
        { id: '5-8', title: tr('Explorer games · ages 5–8'), list: games.filter(g => g.band === '5-8') },
        { id: '8-12', title: tr('Mission lab · ages 8–12'), list: games.filter(g => g.band === '8-12') },
        {
          id: '3-5',
          title: band === '3-5' ? tr('Games') : tr('Games for everyone'),
          list: AREAS.flatMap(area => games.filter(g => !g.band && g.area === area.id))
        }
      ].sort((a, b) => (b.id === band) - (a.id === band));
      return html`<section class="games scan-zone">
        <header class="games-top">
          <button class="soft-btn" data-act="home">🏠 ${tr('Home')}</button>
          <h1 tabindex="-1">${tr('Choose a game')}</h1>
        </header>
        ${groups.map(
          grp =>
            html`<section class="games-group group-${grp.id}" aria-labelledby="games-${grp.id}">
              <h2 id="games-${grp.id}">${grp.title}</h2>
              <div class="games-grid">${grp.list.map(card)}</div>
            </section>`
        )}
      </section>`;
    },
    on: {
      game(id) {
        sound.right();
        location.hash = '#/game/' + id;
      },
      home() {
        location.hash = '#/';
      }
    },
    mounted() {
      say(tr('Choose a game.'));
    }
  };
}
