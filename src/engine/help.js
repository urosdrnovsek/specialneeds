// One help system for every activity. Help comes in four steps, the same everywhere:
//   0 none · 1 glow (the right choice glows) · 2 point (a hand points to it) · 3 show (the answer is
//   shown and said; the child then does it). The highest step used is saved with every trial.
// Help style "least": no help at first; each try that does not fit, or a press of Help, adds a step.
// Help style "errorless": starts with help shown, and fades it as the child succeeds on that target.
// Step 0 means no in-game hint was used; a grown-up may still have tapped for the child.
export const HELP_STEPS = ['No in-game hint', 'Glow', 'Point', 'Show'];

export function startingLevel(state, goalId, target) {
  if (state.child.help !== 'errorless') return 0;
  const past = state.trials.filter(t => t.g === goalId && t.x === target && t.ok).slice(-3);
  if (!past.length) return 2;
  if (past.length >= 2 && past.slice(-2).every(t => t.p === 0)) return 0;
  return Math.max(0, past[past.length - 1].p - 1);
}

/** Draws the help for the current level onto the stage: a glow, a pointing hand, or both. */
export function showHelp(stage, selector, level) {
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
    const s = stage.getBoundingClientRect(),
      r = el.getBoundingClientRect(),
      hand = document.createElement('span');
    hand.className = 'help-hand';
    hand.setAttribute('aria-hidden', 'true');
    hand.textContent = '👆';
    // The stage may scroll inside its frame (a game taller than the screen): count that in.
    hand.style.left = r.left - s.left + stage.scrollLeft + r.width / 2 + 'px';
    // ...but the hand never hangs below the game, where it would make the frame scroll: near the
    // bottom it points from a little higher, over the lower part of the choice.
    const room = stage.scrollHeight - 80;
    hand.style.top = Math.max(0, Math.min(r.top - s.top + stage.scrollTop + r.height * 0.6, room)) + 'px';
    stage.append(hand);
  }
}
