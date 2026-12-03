// All games: every game as a big picture card, grouped by kind, one tap to play. A game played from
// here is real practice (it is saved like any other turn) and ends with the child's treat.
import { html, raw } from '../core/html.js';
import { getState } from '../core/store.js';
import { sound } from '../core/sound.js';
import { say } from '../core/voice.js';
import { AREAS, GOALS, targetsFor } from '../data/goals.js';
import { TEMPLATES } from '../templates/index.js';

/** A few games share a name; a short extra word tells them apart. */
const EXTRA = {
  'know-things': 'Things at home',
  'know-food': 'Food',
  'count-5': 'Up to 5',
  'count-10': 'Up to 10',
  'catch-names': 'Names',
  'catch-clues': 'Clues'
};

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
    title: 'All games',
    render() {
      const games = playableGames();
      return html`<section class="games scan-zone">
        <header class="games-top">
          <button class="soft-btn" data-act="home">🏠 Home</button>
          <h1 tabindex="-1">Choose a game</h1>
        </header>
        <div class="games-grid">
          ${AREAS.flatMap(area =>
            games
              .filter(g => g.area === area.id)
              .map(
                g =>
                  html`<button
                    class="game-card"
                    style="--area:${area.colour}"
                    data-act="game"
                    data-arg="${g.id}"
                  >
                    <span class="game-icon" aria-hidden="true">${raw(TEMPLATES[g.template].icon)}</span>
                    <b>${g.activity}</b>${EXTRA[g.id] ? html`<small>${EXTRA[g.id]}</small>` : ''}
                  </button>`
              )
          )}
        </div>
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
      say('Choose a game.');
    }
  };
}
