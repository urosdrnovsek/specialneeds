// The app shell: mounts one screen at a time into #root and routes every interaction to it.
//   view = { title, render() -> html, on: { act(arg, el, event) }, drop?(drag, drop), mounted?(root), unmount?() }
// Buttons carry data-act="name" data-arg="value"; form fields carry data-change="name". Draggable things carry data-drag, drop places data-drop.
// Every drag has a tap path: the same buttons work with a tap, Enter/Space, a switch or dwell.
import { $$ } from './html.js';
import { getState } from './store.js';

let root = null,
  view = null;

export function start(element) {
  root = element;
  root.addEventListener('click', onClick);
  root.addEventListener('pointerdown', onPointerDown);
  document.addEventListener('keydown', onKey, true);
  root.addEventListener('change', onChange);
  root.addEventListener('pointerover', onDwellOver);
  root.addEventListener('pointerout', onDwellOut);
  document.addEventListener('pointerdown', () => (pointerDown = true), true);
  document.addEventListener('pointerup', endPress, true);
  document.addEventListener('pointercancel', endPress, true);
}

export function mount(next) {
  view?.unmount?.();
  stopScan();
  view = next;
  render(true);
}

/** Re-renders the current screen, keeping keyboard focus on the same control. */
export function render(fresh = false) {
  if (!view || !root) return;
  if (holdRender && !fresh) return heldLater();
  renders++;
  const active = document.activeElement,
    key = !fresh && active && root.contains(active) ? focusKey(active) : null;
  // A game that scrolls inside its frame keeps its place when the screen is redrawn after a tap.
  const kept = fresh ? null : root.querySelector('.stage')?.scrollTop;
  const was = fresh ? null : animTimes();
  root.innerHTML = String(view.render());
  keepAnimations(was);
  if (kept) {
    const stage = root.querySelector('.stage');
    if (stage) stage.scrollTop = kept;
  }
  answerWay();
  if (view.title) document.title = view.title + ' · Spot & Match';
  if (key) {
    // The control that had focus may have gone (a word tile moved into its gap), or a new turn may have
    // begun: the view names the next useful control, so the keyboard follows the game instead of
    // falling back to the page.
    const prefer = view.focusPrefer?.(),
      next =
        (prefer && focusable(root, prefer)) || focusable(root, key) || focusable(root, view.focusLost?.());
    next?.focus({ preventScroll: true });
  } else if (fresh) {
    window.scrollTo(0, 0);
    root.querySelector('[autofocus], h1')?.focus?.({ preventScroll: true });
  }
  view.mounted?.(root);
  startScan();
}

// A redraw replaces the whole screen, which would start every CSS animation again: each counter on a
// ten-frame would drop in again whenever another one is added. So an animation on a thing that was
// already there (same place, class, animation and label) carries on from where it was, and only new
// things animate in. Feedback that should play again on every tap (a wrong-answer shake, a splash, a
// drum hit, a spinner, Teddy or the puppets showing an action again) is left to start afresh.
const REPLAY =
  /^(nope|splash|wobble|help-wobble|drum-hit|music-jump|note-up|burst|spin|rh-|halo|ripple|t-|pup-)/;
let started = [];
function animKey(a) {
  const el = a.effect?.target;
  if (!el || !root.contains(el)) return null;
  let path = '';
  for (let n = el; n && n !== root; n = n.parentElement) {
    let i = 0;
    for (let s = n.previousElementSibling; s; s = s.previousElementSibling) i++;
    path = i + '>' + path;
  }
  const label = el.getAttribute('data-arg') ?? el.getAttribute('aria-label') ?? '';
  return [path, el.getAttribute('class'), a.effect.pseudoElement || '', a.animationName, label].join('|');
}
function animTimes() {
  const times = new Map();
  for (const a of started) {
    const key = animKey(a);
    if (key && a.currentTime !== null) times.set(key, a.currentTime);
  }
  return times;
}
function keepAnimations(was) {
  started = root.getAnimations
    ? root.getAnimations({ subtree: true }).filter(a => a.animationName && !REPLAY.test(a.animationName))
    : [];
  if (!was?.size) return;
  for (const a of started) {
    const t = was.get(animKey(a));
    if (t !== undefined) a.currentTime = t;
  }
}

/** The first element matching `selector` that can take keyboard focus (not a picture that only
 * repeats a button's action for pointer users). */
function focusable(root, selector) {
  if (!selector) return null;
  return [...root.querySelectorAll(selector)].find(el => el.tabIndex >= 0 && !el.disabled) || null;
}

function focusKey(el) {
  const act = el.closest('[data-act]');
  if (!act) return el.id ? '#' + CSS.escape(el.id) : null;
  const arg = act.dataset.arg;
  return (
    `[data-act="${CSS.escape(act.dataset.act)}"]` +
    (arg !== undefined ? `[data-arg="${CSS.escape(arg)}"]` : '')
  );
}

// When a drag ends, the browser may send a click as well; that click is not a tap. Only that one is
// ignored: a pointer click (detail > 0) right after the drag ends. A key press (Enter on Teddy) or a
// later tap always counts, also when the browser runs timers late (a busy or background page).
let dragEndedAt = null;
function onClick(event) {
  if (dragEndedAt !== null) {
    const dragClick = event.detail > 0 && event.timeStamp - dragEndedAt < 400;
    dragEndedAt = null;
    if (dragClick) {
      event.preventDefault();
      return;
    }
  }
  const el = event.target.closest('[data-act]');
  if (!el || !root.contains(el) || el.disabled || el.getAttribute('aria-disabled') === 'true') return;
  const fn = view?.on?.[el.dataset.act];
  if (fn) {
    event.preventDefault();
    fn(el.dataset.arg, el, event);
  }
}

// Form fields carry data-change="name": view.on[name](value, el) runs when they change.
function onChange(event) {
  const el = event.target.closest('[data-change]');
  if (!el || !root.contains(el)) return;
  const value = el.type === 'checkbox' ? el.checked : el.type === 'file' ? el.files : el.value;
  // A typed field reports its change when it loses focus, often because a button is being pressed
  // (type an age, then press Next). Redrawing now would replace that button mid-press and the press
  // would be lost, so the value is saved at once and the redraw waits until the press is over.
  const typed =
    el.tagName === 'TEXTAREA' || (el.tagName === 'INPUT' && !/^(checkbox|radio|file|range)$/.test(el.type));
  if (!typed) return view?.on?.[el.dataset.change]?.(value, el, event);
  holdRender = true;
  try {
    view?.on?.[el.dataset.change]?.(value, el, event);
  } finally {
    holdRender = false;
  }
}

// Redraws asked for while a typed field reports its change wait until no pointer is pressed, and
// then one more turn, so the click that ends the press reaches the button it started on.
let holdRender = false,
  heldRender = false,
  pointerDown = false,
  renders = 0;
function heldLater() {
  if (heldRender) return;
  heldRender = true;
  const seen = renders;
  const flush = () => {
    heldRender = false;
    if (renders === seen) render(); // the press itself may already have redrawn the screen
  };
  if (pointerDown) pressEnded = () => setTimeout(flush, 0);
  else setTimeout(flush, 0);
}
let pressEnded = null;
const endPress = () => {
  pointerDown = false;
  const f = pressEnded;
  pressEnded = null;
  f?.();
};

// ---------- dragging (an optional second way; every drag also works as tap, then tap) ----------
let drag = null;
function onPointerDown(event) {
  const el = event.target.closest('[data-drag]');
  if (!el || !view?.drop || el.disabled || event.button > 0) return;
  drag = { el, x: event.clientX, y: event.clientY, id: event.pointerId, ghost: null };
  el.setPointerCapture?.(event.pointerId);
  el.addEventListener('pointermove', onPointerMove);
  el.addEventListener('pointerup', onPointerUp, { once: true });
  el.addEventListener('pointercancel', cancelDrag, { once: true });
}
function onPointerMove(event) {
  if (!drag) return;
  const dx = event.clientX - drag.x,
    dy = event.clientY - drag.y;
  if (!drag.ghost && Math.hypot(dx, dy) < 10) return;
  if (!drag.ghost) {
    const r = drag.el.getBoundingClientRect();
    drag.ghost = drag.el.cloneNode(true);
    drag.ghost.classList.add('drag-ghost');
    drag.ghost.removeAttribute('data-act');
    Object.assign(drag.ghost.style, {
      width: r.width + 'px',
      height: r.height + 'px',
      left: r.left + 'px',
      top: r.top + 'px'
    });
    document.body.append(drag.ghost);
    drag.el.classList.add('drag-source');
    drag.offset = { x: drag.x - r.left, y: drag.y - r.top };
  }
  drag.ghost.style.transform = `translate(${dx}px, ${dy}px)`;
  const over = dropAt(event.clientX, event.clientY);
  $$('[data-drop].drop-over', root).forEach(d => d !== over && d.classList.remove('drop-over'));
  over?.classList.add('drop-over');
}
function dropAt(x, y) {
  if (drag?.ghost) drag.ghost.style.visibility = 'hidden';
  const target = document.elementFromPoint(x, y)?.closest('[data-drop]');
  if (drag?.ghost) drag.ghost.style.visibility = '';
  return target && root.contains(target) ? target : null;
}
function onPointerUp(event) {
  if (!drag) return;
  const moved = !!drag.ghost,
    target = moved ? dropAt(event.clientX, event.clientY) : null,
    from = drag.el.dataset.drag;
  cancelDrag();
  if (moved) {
    const at = (dragEndedAt = event.timeStamp);
    setTimeout(() => dragEndedAt === at && (dragEndedAt = null), 0);
    if (target) view?.drop?.(from, target.dataset.drop, target);
  }
}
function cancelDrag() {
  if (!drag) return;
  drag.el.removeEventListener('pointermove', onPointerMove);
  drag.el.classList.remove('drag-source');
  drag.ghost?.remove();
  $$('.drop-over', root).forEach(d => d.classList.remove('drop-over'));
  drag = null;
}

// ---------- switch scanning: one switch (Space/Enter) chooses the highlighted control ----------
let scanTimer = null,
  scanIndex = -1;
const scanTargets = () =>
  $$('.scan-zone [data-act]:not([disabled]), .scan-zone .scan-extra', root).filter(
    el => el.offsetParent !== null
  );
function startScan() {
  stopScan();
  if (getState().child.access !== 'switch' || !root.querySelector('.scan-zone')) return;
  scanIndex = -1;
  const step = () => {
    const list = scanTargets();
    $$('.scan-on', root).forEach(el => el.classList.remove('scan-on'));
    if (!list.length) return;
    scanIndex = (scanIndex + 1) % list.length;
    list[scanIndex].classList.add('scan-on');
    // A game taller than its frame scrolls inside it: bring the highlighted control into view.
    list[scanIndex].scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
  };
  step();
  scanTimer = setInterval(step, getState().child.slow ? 3000 : 1800);
}
function stopScan() {
  clearInterval(scanTimer);
  scanTimer = null;
}
// ---------- arrow keys: move between the things in a game by where they are on screen ----------
const ARROWS = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] };
const FOCUSABLE = 'button:not([disabled]), [tabindex]:not([tabindex="-1"]), a[href]';

/** The nearest focusable thing in the game in the arrow's direction (or null: no wrapping). */
export function nextByArrow(from, key, stage) {
  const [dx, dy] = ARROWS[key];
  const box = r => ({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
  const at = box(from.getBoundingClientRect());
  let best = null,
    bestScore = Infinity;
  for (const el of stage.querySelectorAll(FOCUSABLE)) {
    if (el === from || el.contains(from) || el.closest('[inert], [aria-hidden="true"]')) continue;
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    const c = box(r);
    const along = (c.x - at.x) * dx + (c.y - at.y) * dy; // how far in the arrow's direction
    if (along <= 2) continue;
    const across = Math.abs((c.x - at.x) * dy) + Math.abs((c.y - at.y) * dx); // how far off to the side
    const score = along + 2 * across;
    if (score < bestScore) ((best = el), (bestScore = score));
  }
  return best;
}

function onArrow(event) {
  if (!ARROWS[event.key] || scanTimer || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey)
    return false;
  const from = document.activeElement;
  const stage = from?.closest?.('.stage');
  if (!stage || from.matches('input, textarea, select, [role="slider"]')) return false;
  const to = nextByArrow(from, event.key, stage);
  if (!to) return false;
  event.preventDefault();
  to.focus();
  return true;
}

function onKey(event) {
  if (onArrow(event)) return;
  if (![' ', 'Enter'].includes(event.key)) return;
  // A drawn object that works like a button (Teddy to breathe with, a place to go to) answers Enter and
  // Space the way a real button does.
  const own = event.target.closest?.('[role="button"][data-act]:not(button)');
  if (!scanTimer && own && !event.repeat && !event.target.matches('input, textarea, select')) {
    event.preventDefault();
    own.click();
    return;
  }
  if (!scanTimer) return;
  const on = root.querySelector('.scan-on');
  if (!on) return;
  event.preventDefault();
  event.stopPropagation();
  on.click();
}

// ---------- dwell: resting the pointer on a control for a moment chooses it ----------
let dwellTimer = null;
function onDwellOver(event) {
  if (getState().child.access !== 'dwell') return;
  const el = event.target.closest('.scan-zone [data-act]');
  if (!el || el.disabled) return;
  clearTimeout(dwellTimer);
  el.classList.add('dwell-on');
  dwellTimer = setTimeout(
    () => {
      el.classList.remove('dwell-on');
      el.click();
    },
    getState().child.slow ? 2200 : 1300
  );
}
function onDwellOut(event) {
  const el = event.target.closest('[data-act]');
  el?.classList.remove('dwell-on');
  clearTimeout(dwellTimer);
}

export const currentView = () => view;

/** How the child answers, on the page root for styling: the way (touch, switch, dwell or partner) and
 * large targets. Changing it never restarts a game. */
function answerWay() {
  const c = getState().child,
    d = document.documentElement.dataset;
  if (d.access !== c.access) d.access = c.access;
  if (c.big) d.big = 'on';
  else delete d.big;
}
