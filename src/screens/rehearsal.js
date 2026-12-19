// "Show me one turn": the grown-up's rehearsal, shown over the Grown-up panel during play, over the end
// screen and over Grown-ups → Today. One rehearsal is open at a time; it closes when the page changes.
import { html, raw } from '../core/html.js';
import { tr } from '../core/i18n.js';
import { render } from '../core/app.js';
import { picture } from '../data/vocab.js';
import { KIDS, kidSvg } from '../art/children.js';
import { REHEARSALS } from '../data/rehearsals.js';

let open = null; // { id, step, t: seconds waited, timer, hash, from: the control that opened it }

export const hasRehearsal = id => !!REHEARSALS[id];
export const rehearsalOpen = () => !!open && open.hash === location.hash;

const kidOf = r => KIDS.find(k => k.id === r.kid) || KIDS[0];

function stopClock() {
  if (open?.timer) clearInterval(open.timer);
  if (open) open.timer = null;
}

// The waiting clock: one second at a time, until the child in the example answers. The scene and the
// status line are updated in place, so the grown-up's focus is not disturbed.
function startClock() {
  stopClock();
  open.t = 0;
  open.timer = setInterval(() => {
    if (!rehearsalOpen()) return close(false);
    open.t++;
    if (open.t >= REHEARSALS[open.id].answerAt) stopClock();
    const scene = document.querySelector('.rh-scene'),
      status = document.querySelector('.rh-status');
    if (scene) scene.innerHTML = String(sceneView());
    if (status) status.textContent = waitStatus();
  }, 1000);
}

function waitStatus() {
  const r = REHEARSALS[open.id],
    kid = kidOf(r);
  if (open.t >= r.answerAt)
    return tr('{name} pointed after {n} seconds. Stop counting and answer the point.', {
      name: kid.name,
      n: r.answerAt
    });
  return open.t
    ? tr('{n}… {name} is looking at the snacks.', { n: open.t, name: kid.name })
    : tr('Start counting now.');
}

function sceneView() {
  const r = REHEARSALS[open.id],
    step = r.steps[open.step],
    kid = kidOf(r),
    s = step.scene;
  const answered = s === 'answer' || (s === 'wait' && open.t >= r.answerAt);
  // Where each snack is: near you on the table, or moved across the table to the child.
  const given = s === 'give' ? r.chosen : s === 'change' ? 1 - r.chosen : -1;
  return html`<div class="rh-room">
    <div class="rh-kid">${raw(kidSvg(kid, 'happy'))}</div>
    <div class="rh-table"></div>
    ${r.items.map(
      (id, i) =>
        html`<div
          class="rh-item rh-item-${i} ${i === given ? 'given' : ''} ${s === 'change' && i === r.chosen
            ? 'back'
            : ''} ${answered && i === r.chosen ? 'chosen' : ''}"
        >
          ${picture(id)}
          ${answered && i === r.chosen
            ? html`<span class="rh-tag"
                ><span aria-hidden="true">👉</span> ${tr('{name} points', { name: kid.name })}</span
              >`
            : ''}
        </div>`
    )}
    ${step.you ? html`<p class="rh-you"><small>${tr('You:')}</small> “${step.you}”</p>` : ''}
    ${s === 'wait'
      ? html`<div class="rh-clock ${open.t >= r.answerAt ? 'stopped' : ''}" style="--p:${open.t / r.wait}">
          <b>${open.t}</b><small>of ${r.wait} s</small>
        </div>`
      : ''}
  </div>`;
}

/** The rehearsal dialog, or nothing when none is open. */
export function rehearsalOverlay() {
  if (!open) return '';
  if (!rehearsalOpen()) {
    close(false);
    return '';
  }
  const r = REHEARSALS[open.id],
    step = r.steps[open.step],
    last = open.step === r.steps.length - 1;
  return html`<div class="break rh" role="dialog" aria-modal="true" aria-labelledby="rh-title">
    <div class="break-card rh-card">
      <p class="why-for">${tr('For grown-ups · about a minute')}</p>
      <h2 id="rh-title" tabindex="-1">${tr('Show me one turn')}</h2>
      <p class="rh-sub">${r.title}</p>
      <div class="rh-scene" aria-hidden="true">${sceneView()}</div>
      <p class="rh-step-n">${tr('Step {n} of {all}', { n: open.step + 1, all: r.steps.length })}</p>
      <p class="rh-caption" aria-live="polite">${step.caption}</p>
      ${step.scene === 'wait' ? html`<p class="rh-status" role="status">${waitStatus()}</p>` : ''}
      <div class="rh-nav">
        <button class="soft-btn" data-act="rhBack" ${open.step ? '' : 'disabled'}>← ${tr('Back')}</button>
        ${step.scene === 'wait'
          ? html`<button class="soft-btn" data-act="rhWait">↻ ${tr('Watch the wait again')}</button>`
          : ''}
        ${last
          ? html`<button class="big-btn go" data-act="rhClose">✓ ${tr('Done')}</button>`
          : html`<button class="big-btn go" data-act="rhNext">${tr('Next')} →</button>`}
      </div>
      ${last ? '' : html`<button class="soft-btn rh-close" data-act="rhClose">${tr('Close')}</button>`}
    </div>
  </div>`;
}

function onKey(event) {
  if (event.key === 'Escape' && open) {
    event.preventDefault();
    close(true);
  }
}

function show(step) {
  open.step = step;
  open.t = 0;
  stopClock();
  render();
  if (REHEARSALS[open.id].steps[step].scene === 'wait') startClock();
  // Focus stays on the button just used; if it is gone (Next became Done), the main button.
  if (!document.activeElement?.closest('.rh-card'))
    document.querySelector('.rh-card [data-act="rhNext"], .rh-card [data-act="rhClose"]')?.focus();
}

function close(refocus) {
  if (!open) return;
  const from = open.from;
  stopClock();
  removeEventListener('keydown', onKey, true);
  open = null;
  if (!refocus) return;
  render();
  // Back to the button that opened it (a folded section around it is opened again).
  const back = document.querySelector(from);
  back?.closest('details')?.setAttribute('open', '');
  back?.focus();
}

export const rehearsalActions = {
  rehearse(id) {
    if (!REHEARSALS[id]) return;
    open = {
      id,
      step: 0,
      t: 0,
      timer: null,
      hash: location.hash,
      from: `[data-act="rehearse"][data-arg="${id}"]`
    };
    addEventListener('keydown', onKey, true);
    render();
    document.getElementById('rh-title')?.focus();
  },
  rhNext() {
    if (open) show(Math.min(open.step + 1, REHEARSALS[open.id].steps.length - 1));
  },
  rhBack() {
    if (open) show(Math.max(open.step - 1, 0));
  },
  rhWait() {
    if (open) show(open.step);
  },
  rhClose() {
    close(true);
  }
};

/** The button that opens the rehearsal for a game, with a one-line reason. */
export function rehearsalButton(id, note = true) {
  if (!REHEARSALS[id]) return '';
  return html`<p class="rh-open">
    <button class="soft-btn" data-act="rehearse" data-arg="${id}">
      <span aria-hidden="true">▶</span> ${tr('Show me one turn')}
    </button>
    ${note
      ? html`<span class="small">
          ${tr(
            'A one-minute example: what to say, how long to wait, and what to do when your child points instead of speaking.'
          )}</span
        >`
      : ''}
  </p>`;
}
