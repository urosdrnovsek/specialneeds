// The session player. One loop runs every activity:
//   choose a reward → (activity → trials) × n → reward → finish.
// Each trial: the template makes a task, the player shows and says it, the child acts (tap, drag,
// keyboard, switch or dwell), and the help ladder steps in when needed. Every trial is saved with
// the most help used and the number of tries that did not fit.
import { html, raw } from '../core/html.js';
import { tr, trn, lowerFirst, computerVoice } from '../core/i18n.js';
import { getState, getMedia, update } from '../core/store.js';
import { say, stop as stopVoice, voiceKey, canBeHeard } from '../core/voice.js';
import { sound } from '../core/sound.js';
import { sleep, pause, reducedMotion } from '../core/util.js';
import { goalById, activityName } from '../data/goals.js';
import { SOURCES } from '../data/sources.js';
import {
  buildSession,
  trySession,
  courseSession,
  planBlocked,
  blockedPlan,
  insteadOf,
  availability,
  demoState
} from '../engine/session.js';
import { startingLevel, showHelp, HELP_STEPS } from '../engine/help.js';
import { kindOf } from '../engine/progress.js';
import { TEMPLATES } from '../templates/index.js';
import { REWARDS } from '../rewards/index.js';
import { KIDS, kidSvg, courseFor } from '../art/children.js';
import { bandOf } from '../core/age.js';
import { ANSWER_WAYS, TOOK_PART } from '../data/answer.js';
import { star, ICONS } from '../art/scenes.js';
import { actionPic, actionLabel } from '../art/actions.js';
import { render, mount, announce } from '../core/app.js';
import { homeOffer, homeActions, offerFor } from './homecard.js';
import { rehearsalOverlay, rehearsalActions, rehearsalButton, rehearsalOpen } from './rehearsal.js';

const go = hash => (location.hash = hash);

/** Speaks a phrase, using the grown-up's own recording of a word or phrase when there is one. */
function speak(text, word) {
  const media = getMedia();
  if (word && media[voiceKey(word)]) return say(word);
  return say(text);
}

/** Games for older children bring their own look: Explorer (5–8) or Mission lab (8–12). */
const lookOf = g => (g?.band ? ` look look-${g.band === '5-8' ? 'explorer' : 'lab'}` : '');

/** "m, a and p" */
const andList = list =>
  list.length < 2
    ? list.join('')
    : tr('{list} and {last}', { list: list.slice(0, -1).join(', '), last: list.at(-1) });

/** The state with one game's own list left aside, so it uses the library's words that fit the
 * taught letters (chosen by a grown-up while their own words wait for letters). */
const libraryState = (state, goalId) => ({
  ...state,
  goals: state.goals.map(e => (e.id === goalId ? { ...e, targets: null } : e))
});

/**
 * What cannot be played on this way in, as availability reports (see session.js). Every way a game
 * opens asks the same question, so a grown-up always knows which game will start: today's session,
 * Repeat this activity and one game from All games (#/game/…), a friend's game or course (#/with/…),
 * and a grown-up's try with this child's settings (#/try/…). Only a demonstration always plays.
 */
export function blockedOn(
  state,
  { tryGoal = null, kid = null, game = null, demo = false, words = false } = {}
) {
  const check = id => availability(words ? libraryState(state, id) : state, id);
  if (tryGoal) return demo ? [] : [check(tryGoal)].filter(Boolean);
  if (game) return [check(game)].filter(Boolean);
  const friend = kid ? KIDS.find(k => k.id === kid) : null;
  if (friend) {
    const ids = courseFor(friend, state.child).goals;
    const all = ids.map(check);
    return all.every(Boolean) ? all : [];
  }
  return planBlocked(state) ? blockedPlan(state).map(b => check(b.id)) : [];
}

export function playView({ tryGoal = null, kid = null, game = null, demo = false, words = false } = {}) {
  const state = getState();
  const blocked = blockedOn(state, { tryGoal, kid, game, demo, words });
  // A friend from the circle brings their own activity; it counts as real practice.
  const friend = !tryGoal && kid ? KIDS.find(k => k.id === kid) || null : null;
  const from = words && game ? libraryState(state, game) : state;
  const session = tryGoal
    ? trySession(tryGoal)
    : friend
      ? courseSession(from, game ? [game] : courseFor(friend, state.child).goals)
      : game
        ? courseSession(from, [game])
        : buildSession(state);
  const rewards = (state.child.rewards || []).filter(id => REWARDS[id]);
  // A friend's course starts straight away with the first game (the treat comes at the end); the
  // planned session lets the child choose the treat first, while showing the games that come before it.
  // Try it at home: the card offered after the game (chosen when the game ends) and whether it is open.
  let homeId = null,
    homeOpen = false;
  let phase = tryGoal || friend || game || rewards.length < 2 ? 'task' : 'choose';
  // The game (or every planned game) cannot be played now, for example Word Detective with too few
  // letters taught: ask the grown-up rather than quietly starting other games.
  if (blocked.length) phase = 'blocked';
  // Treats take turns: the one after the treat of the last session, so play does not always end the same way.
  if (!tryGoal && rewards.length && phase === 'task') {
    const last = [...state.sessions].reverse().find(x => x.r)?.r;
    session.reward = rewards[(rewards.indexOf(last) + 1) % rewards.length] || rewards[0];
  }
  let task = null,
    st = null,
    busy = false,
    paused = false,
    whyOpen = false,
    alive = true,
    refocus = false,
    rootEl = null,
    // The turn finished last in this session, so a grown-up can mark afterwards that it was done
    // together (kind: how it is counted now; orig: how it went on the screen).
    lastTurn = null,
    // When this session's record was saved (at the end), so the grown-up's answer joins that record.
    savedAt = null;

  const activity = () => session.activities[session.index];
  const goal = () => goalById(activity().goalId);
  const tpl = () => TEMPLATES[goal().template];
  const entry = () => {
    const e = getState().goals.find(e => e.id === activity().goalId) || {
      id: activity().goalId,
      targets: null,
      learned: []
    };
    // A demonstration, or the library's words chosen while the grown-up's own words wait for letters,
    // leaves the grown-up's own list aside (it stays saved).
    const own = demo || words ? { ...e, targets: null } : e;
    // A grown-up trying a game can switch its way to play without changing the child's settings.
    return session.mode ? { ...own, mode: session.mode } : own;
  };
  const tryName = () =>
    getState().child.name
      ? tr('{name}’s settings', { name: getState().child.name })
      : tr('this child’s settings');
  /** The state a game is made from: the child's, or for a demonstration the game's example content. */
  const playState = () => {
    const s = getState(),
      id = activity().goalId;
    return demo ? demoState(s, id) : words ? libraryState(s, id) : s;
  };

  function newTrial() {
    const a = activity(),
      g = goal();
    // "Practise this level again" holds the difficulty of the last turn: same structure, a new object.
    const held = a.hold != null;
    a.cur = held ? a.hold : a.done;
    task = tpl().make({
      goal: g,
      state: playState(),
      entry: entry(),
      round: a.cur,
      // A turn the child said "not this one" to is followed by a different one.
      seed: (held ? a.seed + (a.done + 1) * 101 : a.seed) + (a.dn || 0) * 7919,
      activity: a,
      friend: friend?.name || ''
    });
    refocus = true;
    const level = startingLevel(getState(), g.id, task.target);
    // start: the help a turn begins with (errorless help starts higher); a game with parts restarts each part there.
    st = { level, start: level, used: level, wrong: 0, wrongId: null, wrongSay: '', done: false };
    busy = false;
  }

  function instruct() {
    if (!task || paused) return;
    if (st?.done && st.doneSay) return say(st.doneSay);
    speak(tpl().say(task, st), tpl().id === 'find' && !task.letter ? task.target : null);
  }
  /** What is written above the game: the instruction, or once the turn is finished, one message
   * that says what happened (the same words are spoken). */
  const sayLine = () => (st?.done && st.doneSay ? st.doneSay : tpl().say(task, st));

  function startActivity() {
    phase = 'task';
    newTrial();
    render(true);
    instruct();
  }

  function record(ok) {
    const a = activity();
    a.help = Math.max(a.help || 0, st.used);
    // How each turn went (on their own, after a hint, together…), for the plain session record.
    const kind = kindOf({ ok, p: st.used, w: st.wrong, pa: session.together ? 1 : 0 });
    a.kinds = { ...a.kinds, [kind]: (a.kinds?.[kind] || 0) + 1 };
    const t = Date.now();
    lastTurn = {
      a,
      kind,
      orig: kindOf({ ok, p: st.used, w: st.wrong }),
      g: goal().id,
      t: tryGoal ? null : t
    };
    if (tryGoal) return; // a grown-up trying an activity does not change the child's progress
    const g = goal();
    update(s => {
      const trial = { t, g: g.id, x: String(task.target ?? ''), ok, p: st.used, w: st.wrong };
      // A grown-up marked that they are doing the turns together with the child (hand over hand,
      // pointing together, shared play): kept apart from what the child did on their own.
      if (session.together) trial.pa = 1;
      // Games where every answer is good can keep which way the child chose (Something's Missing).
      const how = tpl().how?.(task);
      if (how) trial.how = how;
      // Games that score two achievements apart (Word Detective: built it, knew what it means).
      const marks = tpl().marks?.(task);
      if (marks) Object.assign(trial, marks);
      s.trials.push(trial);
    });
  }

  /** Shows what was just said as a short caption over the game (for children who cannot hear it,
   * or when the sound is off). It takes no space in the layout and goes away by itself. */
  let captionTimer = null;
  const voiceOn = () => !!getState().child.voice;
  // Instructions are spoken aloud only with the voice on in a language that has a computer voice; otherwise
  // they are captions for a grown-up to read (the grown-up's own recordings still play where they exist).
  const spokenAloud = () => voiceOn() && computerVoice();
  // "Short" voice (the default): only the instructions and short words such as counting are spoken;
  // feedback sentences are written as captions and marked with a sound. A robotic voice reading every
  // sentence aloud tires children (and grown-ups) quickly.
  const chatty = () => getState().child.talk === 'all';
  const brief = words => chatty() || String(words).trim().split(/\s+/).length <= 4;
  // `spoken`: the voice says the same words, so a screen reader is not sent them as well.
  function caption(text, force = false, spoken = false) {
    const stage = rootEl?.querySelector('.stage');
    if (!stage || !text) return;
    let el = stage.querySelector('.say-caption');
    // Words already written in the bar above the game are not shown a second time.
    const bar = rootEl.querySelector('.say-text')?.textContent || '';
    if (!force && bar.includes(text.trim())) {
      el?.classList.add('gone');
      return;
    }
    if (!el) {
      el = document.createElement('p');
      el.className = 'say-caption';
      el.setAttribute('aria-hidden', 'true'); // its words reach screen readers through announce() below
      stage.append(el);
    }
    el.textContent = text;
    el.classList.remove('gone');
    // The caption itself is hidden from screen readers (it comes and goes); its words go to the page's
    // one lasting announcement region instead whenever the voice does not say them.
    if (!spoken || !spokenAloud()) announce(text);
    clearTimeout(captionTimer);
    // With the voice off, the words arrive only as text: the caption stays long enough to read
    // aloud (it never takes taps, and the instruction itself stays in the bar above the game).
    const wait = spokenAloud() ? 4500 : Math.max(6000, 2500 + text.length * 70);
    captionTimer = setTimeout(() => el.classList.add('gone'), wait);
  }

  async function onResult(result) {
    if (!result || !st || st.done) return;
    const t = tpl();
    if (result === 'say') {
      render();
      instruct();
      return;
    }
    if (result === 'step') {
      sound.tap();
      st.wrongId = null;
      render();
      const words = st.sayNow || t.stepSay?.(task, st);
      st.sayNow = null;
      if (words) {
        caption(words, false, brief(words));
        if (brief(words)) say(words);
      }
      return;
    }
    if (result === 'miss') {
      // Part of the game (two memory cards that do not match): counted, but no extra help.
      st.wrong++;
      sound.again();
      render();
      const words = st.sayNow;
      st.sayNow = null;
      if (words) {
        caption(words, false, brief(words));
        if (brief(words)) say(words);
      }
      return;
    }
    if (result === 'wrong') {
      st.wrong++;
      sound.again();
      st.level = Math.min(3, st.level + 1);
      st.used = Math.max(st.used, st.level);
      render();
      const again = st.wrongSay || tr('Not that one.');
      st.wrongSay = '';
      // The caption carries the hint; the instruction itself is always on the line above the game.
      // The hint and the shown answer can say the same thing ("You can do something about this one"):
      // then it is written and said once.
      const both = (a, b) => (a.toLowerCase().includes(b.trim().toLowerCase()) ? a : `${a} ${b}`);
      caption(st.level >= 3 ? both(again, t.model(task, st)) : again, false, chatty());
      if (chatty()) await say(st.level >= 3 ? both(again, t.model(task, st)) : both(again, t.say(task, st)));
      else if (st.level >= 3) await say(t.model(task, st));
      return;
    }
    if (result === 'right') {
      st.done = true;
      st.wrongId = null;
      busy = true;
      t.after?.(task, st, activity());
      record(true);
      activity().done++;
      sound.right();
      // One clear message for a finished turn: written in the bar above the game (which replaces the
      // instruction, so it never asks for more after success) and spoken in the same words.
      const first = st.sayNow;
      st.sayNow = null;
      st.doneSay = t.doneSay ? t.doneSay(task, st) : first ? `${first} ${t.praise(task)}` : t.praise(task);
      render();
      rootEl?.querySelector('.stage')?.classList.add('cheer');
      await say(st.doneSay);
      // A grown-up's own recording of "well done" follows, when there is one.
      if (getMedia()[voiceKey(tr('well done'))]) await speak('', tr('well done'));
      // Give a reader time to see the message and the finished scene before the next round.
      // With the voice off, a grown-up reads it aloud, so longer messages stay a little longer.
      // Reduced motion removes movement, not looking time: the still result stays just as long.
      if (!spokenAloud()) await pause(Math.max(1400, Math.min(3000, st.doneSay.length * 35)));
      else if (!chatty()) await pause(1400);
      await pause(700);
      // Extra time (how the child answers): a longer look at what happened before the next turn.
      if (getState().child.slow) await pause(1500);
      // Some games finish with something to watch (Teddy eating what was counted): let it finish.
      // With reduced motion the same scene is shown at once as a still, and stays a moment longer.
      if (t.linger) await (reducedMotion() ? pause(Math.min(1200, t.linger(task))) : sleep(t.linger(task)));
      if (!alive) return;
      next();
    }
  }

  function next() {
    const a = activity();
    if (a.done < a.trials) {
      newTrial();
      render();
      instruct();
      return;
    }
    sound.token();
    session.index++;
    if (session.index < session.activities.length) {
      phase = 'between';
      render(true);
      say(tr('Next: {game}.', { game: activityName(goal(), getState().child) }));
      pause(2200 + (getState().child.slow ? 2000 : 0)).then(
        () => alive && phase === 'between' && !paused && startActivity()
      );
      return;
    }
    finishWork();
  }

  function finishWork() {
    if (tryGoal || !session.reward) return finish();
    phase = 'reward';
    render(true);
    sound.finish();
    say(
      tr('All done! Now it’s time for {treat}.', { treat: lowerFirst(REWARDS[session.reward].name) }) +
        ' ' +
        REWARDS[session.reward].intro
    );
  }

  /** A plain record of each game played this session: turns finished, the most in-game hint used,
   * and (when stopped early) the round it stopped in. It says nothing about what a grown-up did. */
  function playedRecord(stopped) {
    return session.activities.slice(0, session.index + 1).map((a, i) => {
      const current = stopped && i === session.index && a.done < a.trials && phase === 'task';
      return {
        g: a.goalId,
        d: a.done,
        of: a.trials,
        p: Math.max(a.help || 0, current && st ? st.used : 0),
        ...(a.kinds ? { k: a.kinds } : {}),
        ...(a.breaks ? { b: a.breaks } : {}),
        ...(a.dn ? { dn: a.dn } : {}),
        ...(current ? { at: a.done + 1 } : {})
      };
    });
  }

  function finish() {
    phase = 'end';
    homeId = offerFor(session.activities.filter(a => a.done > 0).map(a => a.goalId));
    savedAt = tryGoal ? null : Date.now();
    if (!tryGoal)
      update(s => {
        s.sessions.push({
          t: savedAt,
          n: session.activities.filter(a => a.done > 0 && a.done >= a.trials).length,
          of: session.activities.length,
          r: session.reward,
          a: playedRecord(false),
          ...(friend ? { k: friend.id } : {})
        });
      });
    render(true);
    sound.finish();
    const name = getState().child.name;
    say(
      tryGoal
        ? tr('Finished.')
        : (name ? tr('You did it, {name}! Well done!', { name }) : tr('You did it! Well done!')) +
            (friend ? ' ' + tr('Thank you for playing with {friend}.', { friend: friend.name }) : '')
    );
  }

  /** A template hook returns [action, argument] for the toolbar's Change my answer or Something else. */
  function runHook(hook) {
    if (phase !== 'task' || busy || paused || !task || st.done) return;
    const [name, arg] = hook?.(task, st) || [];
    const fn = name && tpl().act?.[name];
    if (fn) onResult(fn.call(tpl().act, task, st, arg, activity(), goal()));
  }

  function stopEarly() {
    const a = session.activities.slice(0, session.index + 1);
    // Saved when anything was played, even a turn that was not finished.
    if (!tryGoal && (a.some(x => x.done) || (phase === 'task' && st)))
      update(s => {
        s.sessions.push({
          t: Date.now(),
          n: session.activities.filter(x => x.done > 0 && x.done >= x.trials).length,
          of: session.activities.length,
          r: null,
          stopped: true,
          a: playedRecord(true),
          ...(friend ? { k: friend.id } : {})
        });
      });
    go(tryGoal ? '#/grown/library' : '#/');
  }

  // ---------- screens ----------
  function schedule() {
    const items = session.activities.map((a, i) => {
      const g = goalById(a.goalId),
        state =
          i < session.index
            ? 'done'
            : i === session.index && phase !== 'reward' && phase !== 'end'
              ? 'now'
              : 'later';
      return html`<li
        class="sched ${state}"
        aria-label="${activityName(g, getState().child)}${state === 'done'
          ? ', ' + 'done'
          : state === 'now'
            ? ', ' + 'now'
            : ''}"
      >
        <span class="sched-icon">${raw(state === 'done' ? ICONS.done : TEMPLATES[g.template].icon)}</span
        ><span class="sched-name">${activityName(g, getState().child)}</span>
      </li>`;
    });
    if (session.reward)
      items.push(
        html`<li
          class="sched reward-step ${phase === 'reward' ? 'now' : 'later'}"
          aria-label="${tr('Then: {treat}', { treat: REWARDS[session.reward].name })}"
        >
          <span class="sched-icon">${raw(REWARDS[session.reward].icon)}</span
          ><span class="sched-name">${REWARDS[session.reward].name}</span>
        </li>`
      );
    return html`<ol class="schedule" aria-label="${tr('Today’s plan')}">
      ${items}
    </ol>`;
  }

  function tokens() {
    const a = activity();
    if (!a) return '';
    return html`<div
      class="tokens"
      role="img"
      aria-label="${trn(a.trials, '{done} of {n} star', '{done} of {n} stars', { done: a.done })}"
    >
      ${Array.from(
        { length: a.trials },
        (_, i) =>
          html`<span class="token ${i < a.done ? 'got' : ''} ${i === a.done - 1 && st?.done ? 'new' : ''}"
            >${raw(star(i < a.done))}</span
          >`
      )}
    </div>`;
  }

  /** One game that cannot be played now, explained in a grown-up's words: whose words need which
   * letters, and what the child can already practise with the letters marked as taught. */
  function blockedItem(b, name) {
    const g = goalById(b.id),
      taught = getState().child.taught || [],
      only = taught.length ? taught.join(', ') : tr('the letters taught so far (none are marked)');
    if (b.own?.length) {
      const shown = b.own.slice(0, 6),
        more = b.own.length - shown.length;
      return html`<div class="blocked-item">
        <p><b>${tr('Your word list for {game} needs more taught letters.', { game: g.activity })}</b></p>
        <ul class="blocked-words">
          ${shown.map(
            o =>
              html`<li>
                ${tr('{word} needs {letters}', { word: html`<b>${o.w}</b>`, letters: andList(o.need) })}
              </li>`
          )}
          ${more > 0 ? html`<li>${tr('and {n} more', { n: more })}</li>` : ''}
        </ul>
        ${b.library.length
          ? html`<p>
              ${tr(
                '{name} can already practise {words} from the app’s own list, using the letters marked as taught ({letters}).',
                {
                  name,
                  words: html`<b>${andList(b.library.slice(0, 4))}</b>${b.library.length > 4
                      ? ' ' + trn(b.library.length - 4, 'and 1 more word', 'and {n} more words')
                      : ''}`,
                  letters: only
                }
              )}
            </p>`
          : html`<p>
              ${tr('No word in the app’s own list uses only {letters} yet either.', { letters: only })}
            </p>`}
        <p class="small">
          ${tr('Your words stay saved and come back by themselves once their letters are taught.')}
        </p>
      </div>`;
    }
    if (b.why === 'needs more taught letters')
      return html`<div class="blocked-item">
        <p><b>${g.activity}</b> ${tr('needs more taught letters')}.</p>
        <p>
          ${tr(
            'There are no words yet that use only {letters}. You can add taught letters or choose another activity.',
            { letters: only }
          )}
        </p>
      </div>`;
    return html`<div class="blocked-item">
      <p><b>${g.activity}</b> ${tr(b.why)}. ${tr('You can choose another activity.')}</p>
    </div>`;
  }

  /** For the grown-up: the game (or every planned game) cannot be played now. They decide what
   * happens instead; nothing else starts by itself. */
  function blockedScreen() {
    const state = getState(),
      name = state.child.name || tr('Your child'),
      letters = blocked.some(b => b.why === 'needs more taught letters'),
      own = blocked.find(b => b.own?.length),
      withWords = blocked.find(b => b.library?.length),
      first = goalById(blocked[0].id),
      instead = tryGoal ? null : insteadOf(state, first.id);
    return html`<section class="play plan-blocked">
      <div class="card">
        <h1 tabindex="-1">${tryGoal ? tr('Before you try this') : tr('A grown-up check before playing')}</h1>
        ${tryGoal
          ? html`<p class="small">
              ${tr('Trying uses {whose}, so you see what they would see.', { whose: tryName() })}
            </p>`
          : ''}
        ${blocked.map(b => blockedItem(b, name))}
        <div class="plan-blocked-choices">
          ${withWords
            ? html`<button class="big-btn go" data-act="blockedLibrary" data-arg="${withWords.id}">
                ${tr('Practise the available words')}
              </button>`
            : ''}
          ${own
            ? html`<button
                class="big-btn ${withWords ? '' : 'go'}"
                data-act="blockedOwn"
                data-arg="${own.id}"
              >
                ${tr('Edit my word list')}
              </button>`
            : ''}
          ${letters
            ? html`<button class="big-btn ${withWords || own ? '' : 'go'}" data-act="blockedLetters">
                ${tr('Review taught letters')}
              </button>`
            : ''}
          ${tryGoal
            ? html`<button class="big-btn" data-act="blockedDemo" data-arg="${tryGoal}">
                  ${tr('See a demonstration')}
                </button>
                <button class="big-btn" data-act="library">${tr('Back to the library')}</button>`
            : html`<button class="big-btn" data-act="blockedGoals">${tr('Choose another activity')}</button>`}
          ${instead
            ? html`<button class="big-btn" data-act="blockedInstead" data-arg="${instead.id}">
                ${tr('Play {game} instead', { game: instead.activity })}
              </button>`
            : ''}
        </div>
        <button class="soft-btn home-btn" data-act="home">🏠 ${tr('Home')}</button>
      </div>
    </section>`;
  }

  function chooseScreen() {
    return html`<section class="play choose-reward scan-zone">
      <h1 tabindex="-1">${tr('First we play')}</h1>
      <ol class="choose-games" aria-label="${tr('The games')}">
        ${session.activities.map(a => {
          const g = goalById(a.goalId);
          return html`<li>
            <span class="choose-game-icon" aria-hidden="true">${raw(TEMPLATES[g.template].icon)}</span
            >${activityName(g, getState().child)}
          </li>`;
        })}
      </ol>
      <p class="lead">${tr('Then a treat. Which one?')}</p>
      <div class="reward-choices small">
        ${rewards.map(
          id =>
            html`<button class="reward-choice" data-act="reward" data-arg="${id}">
              ${raw(REWARDS[id].icon)}<b>${REWARDS[id].name}</b>
            </button>`
        )}
      </div>
      <button class="soft-btn home-btn" data-act="home">🏠 ${tr('Home')}</button>
    </section>`;
  }

  function betweenScreen() {
    const g = goal();
    return html`<section class="play between scan-zone${lookOf(g)}">
      ${schedule()}
      <div class="between-card">
        <p>${tr('Next')}</p>
        <span class="between-icon">${raw(TEMPLATES[g.template].icon)}</span>
        <h1 tabindex="-1">${activityName(g, getState().child)}</h1>
        <button class="big-btn go" data-act="startNext">${tr('Let’s go')}</button>
      </div>
    </section>`;
  }

  function taskScreen() {
    const g = goal(),
      t = tpl();
    return html`<section class="play task scan-zone${lookOf(g)}" data-template="${t.id}">
      <header class="play-top">
        ${friend
          ? html`<span
              class="buddy ${st.done ? 'cheer' : ''}"
              aria-label="${tr('Playing with {friend}', { friend: friend.name })}"
              >${raw(kidSvg(friend, 'happy', '', bandOf(getState().child)))}<b>${friend.name}</b></span
            >`
          : ''}
        ${tryGoal
          ? html`<p class="trying ${demo ? 'is-demo' : ''}">
              <span class="wide-only">${demo ? tr('Demonstration') : tr('Trying')}: </span
              ><b>${activityName(g, getState().child)}</b
              ><span class="wide-only"
                >${demo
                  ? ' ' + tr('(example content, not this child’s settings; not saved)')
                  : ' ' + tr('({whose}; not saved to progress)', { whose: tryName() })}</span
              >
            </p>`
          : schedule()}
        <span class="grown-tools">
          ${canBeHeard()
            ? html`<button
                class="top-tool voice-switch ${voiceOn() ? '' : 'off'}"
                data-act="voiceSwitch"
                aria-pressed="${voiceOn() ? 'true' : 'false'}"
                aria-label="${voiceOn()
                  ? tr('Voice on. Turn it off so a grown-up can read aloud')
                  : tr('Voice off: a grown-up reads. Turn the voice on')}"
              >
                ${voiceOn()
                  ? html`<span aria-hidden="true">🔊</span><span class="wide-only"> ${tr('Voice on')}</span>`
                  : html`<span aria-hidden="true">🔇</span
                      ><span class="wide-only"> ${tr('Voice off')}</span>`}
              </button>`
            : ''}
          <button class="top-tool why-btn" data-act="why" aria-label="${tr('Grown-up notes and controls')}">
            <span aria-hidden="true">📖</span><span class="wide-only"> ${tr('Grown-up')}</span>
          </button>
        </span>
        ${tokens()}
      </header>
      <h1 class="visually-hidden" tabindex="-1">${activityName(g, getState().child)}</h1>
      <p class="say-line" ${spokenAloud() ? '' : html`aria-live="polite"`}>
        <span class="say-tag" aria-hidden="true"
          >${st.done && st.doneSay
            ? t.donePic
              ? raw(t.donePic(task, st))
              : actionPic('finished')
            : '💬'}</span
        ><span class="say-text">${sayLine()}</span>
      </p>
      <div class="stage ${st.done ? 'cheer' : ''}" data-help="${st.level}">
        ${t.view(task, st, activity(), g)}
      </div>
      <footer class="play-tools ${t.undo || t.other ? 'has-choice' : ''}">
        <button class="tool help-btn" data-act="help" ${st.level >= 3 || st.done ? 'disabled' : ''}>
          ${actionLabel('help')}
        </button>
        <button
          class="tool"
          data-act="again"
          aria-label="${spokenAloud()
            ? tr('Again: say the instruction again')
            : tr('Again: show the instruction again')}"
        >
          ${actionLabel('again')}
        </button>
        <button class="tool" data-act="pause">${actionLabel('break')}</button>
        <button class="tool stop" data-act="stop" aria-label="${tr('Finished: stop playing for now')}">
          ${actionLabel('finished')}
        </button>
        ${t.undo || t.other ? choiceTools(t) : ''}
        ${st.level
          ? html`<span class="help-level" aria-live="polite"
              >${tr('Help: {step}', { step: HELP_STEPS[st.level] })}</span
            >`
          : ''}
      </footer>
      ${paused ? (rehearsalOpen() ? rehearsalOverlay() : whyOpen ? whyOverlay() : breakOverlay()) : ''}
    </section>`;
  }

  // Change my answer (when the last choice can be taken back) and Something else (when the game asks
  // what the child would like). Games that have them always show them, greyed when not available, so
  // nothing moves on the screen.
  function choiceTools(t) {
    const can = hook => !st.done && !busy && !!hook?.(task, st);
    return html`<span class="choice-tools">
      ${t.undo
        ? html`<button class="tool change-btn" data-act="changeAnswer" ${can(t.undo) ? '' : 'disabled'}>
            ${actionLabel('change')}
          </button>`
        : ''}
      ${t.other
        ? html`<button class="tool else-btn" data-act="somethingElse" ${can(t.other) ? '' : 'disabled'}>
            ${actionLabel('else')}
          </button>`
        : ''}
    </span>`;
  }

  // For grown-ups: why this game, what the research says (with the studies), how to help, and what
  // the app cannot tell. The game waits while it is open.
  function whyOverlay() {
    const g = goal(),
      sources = SOURCES[g.id] || [];
    return html`<div class="break why" role="dialog" aria-modal="true" aria-labelledby="why-title">
      <div class="break-card why-card">
        <p class="why-for">${tr('For grown-ups')}</p>
        <h2 id="why-title">${tr('Why “{game}”?', { game: activityName(g, getState().child) })}</h2>
        <section>
          <h3>${tr('How to help')}</h3>
          <p>${g.how}</p>
          ${rehearsalButton(g.id)}
        </section>
        ${controls()}
        <section>
          <h3>${tr('What it practises')}</h3>
          <p>${g.why}</p>
        </section>
        <section>
          <h3>${tr('Away from the screen')}</h3>
          <p>${g.away}</p>
        </section>
        <section>
          <h3>${tr('What the research says')}</h3>
          <p>${g.evidence}</p>
          ${sources.length
            ? html`<ul class="why-sources">
                ${sources.map(
                  ([name, url]) =>
                    html`<li><a href="${url}" target="_blank" rel="noopener noreferrer">${name}</a></li>`
                )}
              </ul>`
            : ''}
        </section>
        <p class="why-limits">
          ${tr(
            'The app only sees taps and drags. It cannot tell whether a child has learned a skill or whether a game helps them; that is for you and the child’s teacher or therapist to judge.'
          )}
        </p>
        <button class="big-btn go" data-act="resume" autofocus>${tr('Back to play')}</button>
      </div>
    </div>`;
  }

  // How the child answers, changed while the game waits: the same turn carries on afterwards.
  function answerControls() {
    const c = getState().child;
    return html`<fieldset class="why-modes why-answer">
      <legend>${tr('How does the child answer?')}</legend>
      ${ANSWER_WAYS.map(
        ([id, name]) =>
          html`<label class="why-mode ${c.access === id ? 'on' : ''}"
            ><input
              type="radio"
              name="answer-way"
              value="${id}"
              data-act="answerWay"
              data-arg="${id}"
              ${c.access === id ? 'checked' : ''}
            /><b>${name}</b></label
          >`
      )}
      ${[
        ['big', tr('Large targets')],
        ['slow', tr('Extra time')]
      ].map(
        ([key, name]) =>
          html`<label class="why-mode ${c[key] ? 'on' : ''}"
            ><input type="checkbox" data-act="answerAid" data-arg="${key}" ${c[key] ? 'checked' : ''} /><b
              >${name}</b
            ></label
          >`
      )}
      <small>${tr('Your child keeps the same turn and the same level.')}</small>
    </fieldset>`;
  }

  // Grown-up controls while the game waits: how to play (for games with two ways) and holding the level.
  function controls() {
    const t = tpl(),
      a = activity(),
      mode = entry().mode || t.modes?.[0]?.[0];
    return html`<section class="why-controls">
      <h3>${tr('Grown-up controls')}</h3>
      ${answerControls()}
      ${t.modes
        ? html`<fieldset class="why-modes">
            <legend>${tr('How to play')}</legend>
            ${t.modes.map(
              ([id, name, about]) =>
                html`<label class="why-mode ${mode === id ? 'on' : ''}"
                  ><input
                    type="radio"
                    name="play-mode"
                    value="${id}"
                    data-act="mode"
                    data-arg="${id}"
                    ${mode === id ? 'checked' : ''}
                  /><b>${tr(name)}</b><small>${tr(about)}</small></label
                >`
            )}
          </fieldset>`
        : ''}
      <p class="why-level">
        <button class="soft-btn" data-act="hold" aria-pressed="${String(a.hold != null)}">
          <span aria-hidden="true">${a.hold != null ? '✓' : '⏸'}</span> ${tr('Keep this difficulty')}
        </button>
        <button class="soft-btn" data-act="addTurn">
          <span aria-hidden="true">➕</span> ${tr('Add one more turn')}
        </button>
      </p>
      <p class="why-hold-note small">
        ${a.hold != null
          ? tr('Difficulty held: the remaining turns stay like this one, each with a new object.')
          : tr(
              'Keep this difficulty: the remaining turns stay like this one, with new objects (the number of turns does not change).'
            )}
        ${tr('Add one more turn: one extra turn in this game (now {n} in all).', { n: a.trials })}
      </p>
      <p class="why-level">
        <button class="soft-btn" data-act="together" aria-pressed="${String(!!session.together)}">
          <span aria-hidden="true">${session.together ? '✓' : '🤝'}</span> ${tr('We are doing this together')}
        </button>
      </p>
      <p class="why-hold-note small">
        ${session.together
          ? tr('On: the turns from now on are saved as “together with a grown-up”, not as done on their own.')
          : tr(
              'Switch this on when you guide the turns yourself (hand over hand, pointing together). It stays on for this session.'
            )}
      </p>
      ${lastTurn
        ? html`<p class="why-level">
              <button
                class="soft-btn"
                data-act="lastTogether"
                aria-pressed="${String(lastTurn.kind === 'together')}"
              >
                <span aria-hidden="true">${lastTurn.kind === 'together' ? '✓' : '🤝'}</span> ${tr(
                  'The last turn was done together'
                )}
              </button>
            </p>
            <p class="why-hold-note small">
              ${lastTurn.kind === 'together'
                ? tr('Only the turn finished last changes: it is saved as “together with a grown-up”.')
                : tr('Only the turn finished last changes, for example when you helped with that one.')}
            </p>`
        : ''}
    </section>`;
  }

  function breakOverlay() {
    return html`<div class="break" role="dialog" aria-modal="true" aria-label="${tr('Break')}">
      <div class="break-card">
        <div class="break-cloud" aria-hidden="true">${actionPic('break')}</div>
        <h2>${tr('Break')}</h2>
        <p>${tr('Rest for as long as you need.')}</p>
        <button class="big-btn go" data-act="resume" autofocus>${tr('Back to play')}</button>
        ${phase === 'task' && st && !st.done
          ? html`<button class="soft-btn decline-btn" data-act="decline">
              <span aria-hidden="true">⏭</span> ${tr('Not this one')}
            </button>`
          : ''}
        <button class="soft-btn" data-act="stop">${tr('Stop for today')}</button>
      </div>
    </div>`;
  }

  function rewardScreen() {
    return html`<section class="play reward-screen scan-zone">
      ${schedule()}
      <h1 tabindex="-1">${REWARDS[session.reward].intro}</h1>
      ${REWARDS[session.reward].view()}
      <button class="big-btn go all-done" data-act="allDone">${actionLabel('finished')}</button>
    </section>`;
  }

  /** For the grown-up, optional: how the child took part. Kept with this session's record only. */
  function tookPart() {
    const rec = getState().sessions.find(x => x.t === savedAt),
      name = getState().child.name;
    if (!rec) return '';
    return html`<details class="took-part" ${rec.part || getState().child.access === 'adult' ? 'open' : ''}>
      <summary>
        ${tr('For the grown-up: how did {name} take part today?', { name: name || tr('your child') })}
        <small>${tr('(optional)')}</small>
      </summary>
      <div
        class="took-part-choices"
        role="group"
        aria-label="${tr('How {name} took part', { name: name || tr('your child') })}"
      >
        ${TOOK_PART.map(
          ([id, words]) =>
            html`<button
              class="soft-btn ${rec.part === id ? 'on' : ''}"
              data-act="tookPart"
              data-arg="${id}"
              aria-pressed="${String(rec.part === id)}"
            >
              ${rec.part === id ? '✓ ' : ''}${words}
            </button>`
        )}
      </div>
      <p class="small">
        ${rec.part
          ? tr('Saved with this session in Progress. Press it again to take it back.')
          : tr(
              'It helps tell apart help with reaching the screen and help with the thinking. It does not change the turns.'
            )}
      </p>
    </details>`;
  }

  function endScreen() {
    const name = getState().child.name;
    const done = session.activities.reduce((n, a) => n + a.done, 0);
    return html`<section class="play end scan-zone">
      <div class="end-ring" aria-hidden="true">
        ${KIDS.map((k, i) => html`<span class="end-kid" style="--i:${i}">${raw(kidSvg(k))}</span>`)}
      </div>
      <h1 tabindex="-1">
        ${actionPic('finished')}
        ${tryGoal
          ? tr('Finished')
          : name
            ? tr('Finished! You did it, {name}!', { name })
            : tr('Finished! You did it!')}
      </h1>
      <p class="end-stars" role="img" aria-label="${trn(done, '{n} star', '{n} stars')}">
        ${Array.from({ length: Math.min(done, 12) }, () => raw(star(true)))}
      </p>
      <div class="end-actions">
        ${tryGoal
          ? html`<button class="big-btn go" data-act="library">${tr('Back to the library')}</button>`
          : html`<button class="big-btn go" data-act="home">🏠 ${tr('Home')}</button
              ><button class="soft-btn" data-act="again-session">${tr('Play again')}</button>`}
      </div>
      ${tryGoal || !savedAt ? '' : tookPart()} ${homeId ? homeOffer(homeId, homeOpen) : ''}
      ${rehearsalOverlay()}
    </section>`;
  }

  return {
    get title() {
      return phase === 'task' ? activityName(goal(), getState().child) : tr('Play');
    },
    render() {
      if (phase === 'blocked') return blockedScreen();
      if (phase === 'choose') return chooseScreen();
      if (phase === 'between') return betweenScreen();
      if (phase === 'reward') return rewardScreen();
      if (phase === 'end') return endScreen();
      if (!task) newTrial();
      return taskScreen();
    },
    mounted(root) {
      rootEl = root;
      if (phase === 'task' && st && !st.done)
        showHelp(root.querySelector('.stage'), tpl().cue(task, st), st.level);
    },
    unmount() {
      alive = false;
      stopVoice();
    },
    // Where keyboard focus goes when the focused control disappears: the game's next useful control
    // (never one that gives the answer away), else the first control in the game.
    focusLost() {
      if (phase !== 'task' || !task) return null;
      return (!st.done && tpl().focus?.(task, st)) || '.stage [data-act]';
    },
    // At the start of a new turn, keyboard focus moves to that turn's first useful control.
    // A game can ask for the same after a move whose control stays on screen (a word tile chosen in
    // place): `task.moveFocus` sends the keyboard on to the next useful control.
    focusPrefer() {
      if (phase !== 'task' || !task || !(refocus || task.moveFocus)) return null;
      refocus = false;
      task.moveFocus = false;
      return tpl().focus?.(task, st) || '.stage [data-act]';
    },
    on: new Proxy(
      {
        reward(id) {
          session.reward = id;
          sound.tap();
          say(tr('{treat} at the end. Let’s play!', { treat: REWARDS[id].name }));
          startActivity();
        },
        startNext() {
          startActivity();
        },
        help() {
          if (!st || st.done) return;
          st.level = Math.min(3, st.level + 1);
          st.used = Math.max(st.used, st.level);
          render();
          if (st.level >= 3) {
            caption(tpl().model(task, st), false, true);
            say(tpl().model(task, st));
          }
        },
        again() {
          if (!spokenAloud() && task) caption(sayLine(), true);
          instruct();
        },
        // A grown-up can switch the voice off and read the words aloud instead (all text stays).
        voiceSwitch() {
          const on = !voiceOn();
          update(s => {
            s.child.voice = on;
            s.child.voiceChosen = true;
          });
          stopVoice();
          render();
          if (on) instruct();
          else if (task) caption(tr('Voice off. A grown-up can read the words aloud.'), true);
        },
        pause() {
          // Asking for a break during a game is counted for the grown-up (it is communication).
          if (phase === 'task' && activity()) activity().breaks = (activity().breaks || 0) + 1;
          paused = true;
          whyOpen = false;
          stopVoice();
          render();
        },
        why() {
          paused = true;
          whyOpen = true;
          stopVoice();
          render();
        },
        resume() {
          paused = false;
          whyOpen = false;
          render();
          instruct();
        },
        // The toolbar's Change my answer and Something else run the game's own action for them.
        changeAnswer() {
          runHook(tpl().undo);
        },
        somethingElse() {
          runHook(tpl().other);
        },
        // How the child answers: changing it keeps the current turn exactly as it is.
        answerWay(arg) {
          if (!ANSWER_WAYS.some(([id]) => id === arg)) return;
          update(s => {
            s.child.access = arg;
          });
          render();
        },
        answerAid(arg) {
          if (arg !== 'big' && arg !== 'slow') return;
          update(s => {
            s.child[arg] = !s.child[arg];
          });
          render();
        },
        // Switches between a game's two ways to play (saved for this game); the current turn restarts.
        mode(arg) {
          const t = tpl();
          if (!t.modes?.some(([id]) => id === arg)) return;
          const id = goal().id;
          if (!tryGoal)
            update(s => {
              let e = s.goals.find(x => x.id === id);
              if (!e) s.goals.push((e = { id, on: false, targets: null, learned: [] }));
              e.mode = arg;
            });
          else session.mode = arg;
          if (!st.done) newTrial();
          render();
        },
        // Keeps the remaining turns at the level of this turn (new objects); tap again to let it grow.
        // It does not change how many turns there are.
        hold() {
          const a = activity();
          a.hold = a.hold != null ? null : (a.cur ?? a.done);
          render();
        },
        // The grown-up is doing the turns together with the child: until switched off, turns are saved
        // as "together with a grown-up" and never count as done on the child's own.
        together() {
          session.together = !session.together;
          render();
        },
        // The turn just finished was done together after all (or was not): only that turn changes.
        lastTogether() {
          const L = lastTurn;
          if (!L) return;
          const now = L.kind === 'together' ? L.orig : 'together';
          L.a.kinds[L.kind]--;
          if (!L.a.kinds[L.kind]) delete L.a.kinds[L.kind];
          L.a.kinds[now] = (L.a.kinds[now] || 0) + 1;
          L.kind = now;
          if (L.t)
            update(s => {
              const trial = s.trials.find(x => x.t === L.t && x.g === L.g);
              if (!trial) return;
              if (now === 'together') trial.pa = 1;
              else delete trial.pa;
            });
          render();
        },
        // The child says "not this one" (from the break card): this turn is left out, the game goes on
        // with a different one (or to the next game when it was the last). It is saved for the grown-up
        // as the child's choice, not as a wrong answer or a break.
        decline() {
          if (phase !== 'task' || !st || st.done) return;
          const a = activity();
          if (a.breaks) a.breaks--;
          a.dn = (a.dn || 0) + 1;
          a.trials--;
          paused = false;
          whyOpen = false;
          stopVoice();
          next();
          if (phase === 'task' && task) caption(tr('Not this one. Here is another.'), true);
        },
        // One more turn in this game; the difficulty follows its usual course unless it is held.
        addTurn() {
          activity().trials++;
          render();
        },
        stop() {
          stopEarly();
        },
        pop(arg, el) {
          REWARDS.bubbles.pop(el, rootEl);
        },
        note(arg, el) {
          REWARDS.music.note(el, rootEl);
        },
        musicMode(arg) {
          REWARDS.music.mode(arg, rootEl);
        },
        songAgain() {
          REWARDS.music.replay(rootEl);
        },
        gardenTool(arg) {
          REWARDS.garden.tool(arg, rootEl);
        },
        pot(arg) {
          REWARDS.garden.pot(Number(arg), rootEl);
        },
        allDone() {
          finish();
        },
        ...homeActions,
        ...rehearsalActions,
        homeOpen() {
          homeOpen = !homeOpen;
          render();
        },
        home() {
          go('#/');
        },
        blockedLetters() {
          go('#/grown/child');
        },
        blockedGoals() {
          go('#/grown/goals');
        },
        blockedInstead(id) {
          go('#/game/' + id);
        },
        // Play this game once with the library's words that fit the taught letters (the grown-up's own
        // list stays saved): the same way in as before, so a friend's game stays with that friend.
        blockedLibrary(id) {
          go((tryGoal ? `#/try/${id}` : friend ? `#/with/${friend.id}/${id}` : `#/game/${id}`) + '/library');
        },
        tookPart(id) {
          if (!TOOK_PART.some(([k]) => k === id)) return;
          update(s => {
            const rec = s.sessions.find(x => x.t === savedAt);
            if (rec) rec.part = rec.part === id ? undefined : id;
            if (rec && !rec.part) delete rec.part;
          });
          render();
          announce(getState().sessions.find(x => x.t === savedAt)?.part ? tr('Saved.') : tr('Taken back.'));
        },
        blockedOwn(id) {
          go('#/grown/goals/' + id);
        },
        blockedDemo(id) {
          go(`#/try/${id}/demo`);
        },
        library() {
          go('#/grown/library');
        },
        'again-session'() {
          mount(playView({ kid, game, words }));
        }
      },
      {
        // Anything else is an action of the current activity's template.
        get(target, name) {
          if (name in target) return target[name];
          return (arg, el) => {
            if (phase !== 'task' || busy || paused || !task) return;
            const fn = tpl().act?.[name];
            if (fn) onResult(fn.call(tpl().act, task, st, arg, activity(), goal()));
          };
        }
      }
    ),
    drop(drag, drop) {
      if (phase === 'reward' && REWARDS[session.reward]?.drop)
        return REWARDS[session.reward].drop(drag, drop, rootEl);
      if (phase !== 'task' || busy || paused || !task || !tpl().drop) return;
      onResult(tpl().drop(task, st, drag, drop, activity(), goal()));
    }
  };
}
