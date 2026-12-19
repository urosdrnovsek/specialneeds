// One help system for every activity. Help comes in four steps, the same everywhere:
//   0 none · 1 glow (the right choice glows) · 2 point (a hand points to it) · 3 show (the answer is
//   shown and said; the child then does it). The highest step used is saved with every trial.
// Help style "least": no help at first; each try that does not fit, or a press of Help, adds a step.
// Help style "errorless": starts with help shown, and fades it as the child succeeds on that target.
// Step 0 means no in-game hint was used; a grown-up may still have tapped for the child.
import { localize } from '../core/i18n.js';
export const HELP_STEPS = localize(['No in-game hint', 'Glow', 'Point', 'Show'], ['']);

export function startingLevel(state, goalId, target) {
  if (state.child.help !== 'errorless') return 0;
  const past = state.trials.filter(t => t.g === goalId && t.x === target && t.ok).slice(-3);
  if (!past.length) return 2;
  if (past.length >= 2 && past.slice(-2).every(t => t.p === 0)) return 0;
  return Math.max(0, past[past.length - 1].p - 1);
}

// The pointing hand follows its choice when the game's size changes after it is drawn (a web font or
// picture arriving, a line wrapping), so it never hangs below the game and makes the frame scroll.
let watch = null;

function placeHand(stage, el, hand) {
  const s = stage.getBoundingClientRect(),
    r = el.getBoundingClientRect();
  // The stage may scroll inside its frame (a game taller than the screen): count that in.
  hand.style.left = r.left - s.left + stage.scrollLeft + r.width / 2 + 'px';
  hand.style.display = 'none';
  const height = stage.scrollHeight;
  hand.style.display = '';
  // ...but the hand never hangs below the game, where it would make the frame scroll: near the
  // bottom it points from a little higher, over the lower part of the choice. In a game that fits
  // its frame it is pinned to the bottom edge instead.
  const room = height - 80,
    top = r.top - s.top + stage.scrollTop + r.height * 0.6;
  const pin = top > room && height <= stage.clientHeight + 1;
  hand.style.top = pin ? '' : Math.max(0, Math.min(top, room)) + 'px';
  hand.style.bottom = pin ? '2px' : '';
}

/** Draws the help for the current level onto the stage: a glow, a pointing hand, or both. */
export function showHelp(stage, selector, level) {
  watch?.disconnect();
  watch = null;
  stage
    .querySelectorAll('.help-glow, .help-show')
    .forEach(el => el.classList.remove('help-glow', 'help-show'));
  stage.querySelector('.help-hand')?.remove();
  if (!level || !selector) return;
  const el = stage.querySelector(selector);
  if (!el) return;
  el.classList.add('help-glow');
  // The hint must be seen: in a game that scrolls inside its frame, bring the glowing choice into view.
  el.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
  if (level >= 3) el.classList.add('help-show');
  if (level >= 2) {
    const hand = document.createElement('span');
    hand.className = 'help-hand';
    hand.setAttribute('aria-hidden', 'true');
    hand.textContent = '👆';
    stage.append(hand);
    placeHand(stage, el, hand);
    // The hand follows its choice when the game's layout changes: when a box changes size, and when
    // an animation or transition ends (a turn's hop or slide can make the game taller for a moment,
    // and a hand placed then would hang below the game once it has settled).
    const again = () => hand.isConnected && el.isConnected && placeHand(stage, el, hand);
    const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(again) : null;
    if (ro) {
      ro.observe(stage);
      for (const child of stage.children) if (child !== hand) ro.observe(child);
    }
    stage.addEventListener('animationend', again);
    stage.addEventListener('transitionend', again);
    const later = setTimeout(again, 800);
    watch = {
      disconnect() {
        ro?.disconnect();
        stage.removeEventListener('animationend', again);
        stage.removeEventListener('transitionend', again);
        clearTimeout(later);
      }
    };
  }
}
