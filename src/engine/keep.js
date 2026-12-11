// Stable choices: once a child uses a choice, the others never move. A card that was chosen stays
// where it was (dimmed, with a tick), like a word tile in Market stall; an object that moved somewhere
// (a frog that hopped, a thing that was packed) leaves an empty outline of itself. A child who looks
// towards a place, or a grown-up reading that look, can keep using the same place.
import { html } from '../core/html.js';

/** Attributes for a choice that has been used: 'card' stays visible, 'gap' leaves an outline. */
export const kept = (used, kind = 'card') =>
  used
    ? kind === 'gap'
      ? html`disabled aria-hidden="true" data-kept="gap"`
      : html`disabled data-kept="card"`
    : '';

/** The tick on a used card. */
export const keptTick = used => (used ? html`<i class="kept-tick" aria-hidden="true">✓</i>` : '');
