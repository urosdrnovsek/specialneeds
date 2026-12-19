// A light grown-up check before the grown-ups area (only when the lock is on in Child settings):
// a sum with three answers. It keeps small hands out; it is not security.
import { html } from '../core/html.js';
import { tr } from '../core/i18n.js';
import { rng } from '../core/util.js';

export function parentGate(onPass) {
  const r = rng(Date.now()),
    a = 4 + r.int(6),
    b = 3 + r.int(6),
    sum = a + b;
  const answers = r.shuffle([sum, sum + 2, sum - 3]);
  const box = document.createElement('div');
  box.className = 'gate';
  box.innerHTML = String(
    html`<div class="gate-card" role="dialog" aria-modal="true" aria-labelledby="gate-q">
      <h2 id="gate-q">${tr('For grown-ups: what is {a} + {b}?', { a, b })}</h2>
      <div class="gate-answers">
        ${answers.map(n => html`<button class="gate-answer" data-n="${n}">${n}</button>`)}
      </div>
      <button class="soft-btn gate-cancel">${tr('Cancel')}</button>
    </div>`
  );
  const back = document.activeElement;
  const close = () => {
    box.remove();
    document.removeEventListener('keydown', onKey, true);
    back?.focus?.();
  };
  const onKey = e => e.key === 'Escape' && close();
  box.addEventListener('click', e => {
    const btn = e.target.closest('button');
    if (!btn && e.target === box) return close();
    if (!btn) return;
    if (btn.classList.contains('gate-cancel')) return close();
    if (Number(btn.dataset.n) === sum) {
      close();
      onPass();
    } else {
      btn.classList.add('nope');
      btn.disabled = true;
    }
  });
  document.addEventListener('keydown', onKey, true);
  document.body.append(box);
  box.querySelector('.gate-answer').focus();
}
