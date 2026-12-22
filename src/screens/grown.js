// The grown-ups area: Today · Child · Goals · Progress · Library · Help, and the first-time setup.
// Plain words, big targets, everything saved on this device only.
import { term } from '../data/terms.js';
import { BANDS, bandOf } from '../core/age.js';
import { html, raw } from '../core/html.js';
import {
  tr,
  trn,
  lang,
  LANGS,
  english,
  localize,
  privacyHref,
  langInfo,
  setLang,
  lowerFirst,
  computerVoice
} from '../core/i18n.js';
import {
  getState,
  getMedia,
  update,
  setMedia,
  saving,
  exportData,
  importData,
  resetAll
} from '../core/store.js';
import { say, record, voiceKey, canSpeak, localVoices, bestVoiceName } from '../core/voice.js';
import { render } from '../core/app.js';
import { AREAS, GOALS, goalById, targetsFor, waitingTargets, offered } from '../data/goals.js';
import { picture, label, search, photoKey, hasPhoto, exists } from '../data/vocab.js';
import {
  LETTERS,
  LETTER_WORD,
  ROUTINES,
  GROUPS,
  CLUES,
  PLACES,
  DECODABLE,
  FIRST_SOUNDS,
  SOUND_WORDS
} from '../data/words.js';
import { planGoals, chosenGoals, todaysExtras, blockedPlan, planBlocked } from '../engine/session.js';
import { BAND_GAMES } from '../data/bandgoals.js';
import { HOME_CARDS } from '../data/homecards.js';
import { homeCard, homeActions } from './homecard.js';
import { rehearsalOverlay, rehearsalActions } from './rehearsal.js';
import { targetStats, daily, suggestions, kindCounts, kindWords, communication } from '../engine/progress.js';
import { HELP_STEPS } from '../engine/help.js';
import { TEMPLATES } from '../templates/index.js';
import { REWARDS } from '../rewards/index.js';
import { KIDS, FEELINGS } from '../art/children.js';
import { CLUES as KID_CLUES } from '../templates/catch.js';
import { TRIPS } from '../templates/pack.js';
import { raceName } from '../templates/track.js';
import { SCENES } from '../templates/social.js';
import { MOVES } from '../templates/move.js';
import { STUCK } from '../templates/help.js';
import { BOOKS } from '../templates/story.js';
import { SHOWS } from '../templates/model.js';
import { TALES } from '../templates/retell.js';
import { WORRIES } from '../templates/thermo.js';
import { FEARS } from '../templates/more/brave.js';
import { BUILDS } from '../templates/turns.js';
import { EVENTS as MYDAY } from '../templates/myday.js';
import { CHANGES } from '../templates/changeplan.js';
import { ACCESS, ANSWER_AIDS, TOOK_PART } from '../data/answer.js';

const TABS = () => [
  ['today', tr('Today')],
  ['child', tr('Child')],
  ['goals', tr('Goals')],
  ['progress', tr('Progress')],
  ['library', tr('Library')],
  ['help', tr('Help')]
];
const LEVEL_COLOURS = ['#2f8f5b', '#8cc56e', '#f0b54a', '#d9765b'];
const LEVEL_NAMES = () => [tr('No in-game hint'), tr('Glow hint'), tr('Pointing hint'), tr('Answer shown')];
const HINT_USED = () => [
  tr('no in-game hint used'),
  tr('glow hint used'),
  tr('pointing hint used'),
  tr('answer shown by the game')
];
/** One plain line per game played in a session, e.g. "Market stall · 1 turn · glow hint used ·
 * stopped during round 2", with a button to play that game again. */
function sessionLines(state, x) {
  if (!Array.isArray(x.a))
    return html`<li>
      ${trn(x.of, '{done} of {n} game finished', '{done} of {n} games finished', { done: x.n })}${x.stopped
        ? ' ' + tr('(stopped early)')
        : ''}
    </li>`;
  return x.a
    .filter(p => goalById(p.g))
    .map(p => {
      const g = goalById(p.g),
        kid = x.k && KIDS.some(k => k.id === x.k) ? x.k : null;
      // Newer records say how each turn went (on their own, after a hint, together…); older ones only
      // kept the most in-game help used.
      const how = p.k ? kindWords(p.k) : '';
      const parts = [
        g.activity,
        trn(p.d | 0, '{n} turn', '{n} turns') + (how ? `: ${how}` : ''),
        how ? '' : HINT_USED()[Math.max(0, Math.min(3, p.p | 0))],
        p.b ? trn(p.b, 'asked for {n} break', 'asked for {n} breaks') : '',
        p.dn ? trn(p.dn, 'said “not this one” once', 'said “not this one” {n} times') : '',
        p.at ? tr('stopped during round {n}', { n: p.at }) : p.d >= p.of ? 'finished' : ''
      ].filter(Boolean);
      return html`<li class="session-line">
        <span>${parts.join(' · ')}</span>
        <a class="soft-btn small-btn" href="${kid ? `#/with/${kid}/${g.id}` : `#/game/${g.id}`}"
          ><span aria-hidden="true">🔁</span> ${tr('Repeat this activity')}</a
        >
      </li>`;
    });
}
const langName = () => langInfo().name;

function recentSessions(state) {
  const recent = state.sessions.slice(-5).reverse();
  if (!recent.length) return '';
  return html`<div class="card recent-sessions">
    <h2>${tr('Recent sessions')}</h2>
    <ul class="session-list">
      ${recent.map(
        x =>
          html`<li>
            <b
              >${fmtDate(x.t)}${x.k && KIDS.find(k => k.id === x.k)
                ? ' · ' + tr('with {name}', { name: KIDS.find(k => k.id === x.k).name })
                : ''}</b
            >
            <ul>
              ${sessionLines(state, x)}
            </ul>
            ${TOOK_PART.some(([k]) => k === x.part)
              ? html`<p class="small took-part-note">
                  ${tr('You noted: {answer}.', {
                    answer: lowerFirst(TOOK_PART.find(([k]) => k === x.part)[1])
                  })}
                </p>`
              : ''}
          </li>`
      )}
    </ul>
    <p class="small honest">
      ${tr(
        '“On their own” and the hints describe the game only; a grown-up may still have helped. “Together with a grown-up” is what you marked in Grown-up controls; “You noted” is your answer at the end of a session. Breaks and stopping early are your child telling you something, not failures.'
      )}
    </p>
  </div>`;
}
const fmtDate = t => (t ? new Date(t).toLocaleDateString(lang(), { day: 'numeric', month: 'short' }) : '—');
const entryFor = (state, id) => state.goals.find(e => e.id === id);
const areaOf = goal => AREAS.find(a => a.id === goal.area);

/** Every target a grown-up may pick for a goal (null = search the whole picture library). */
function optionsFor(goal) {
  switch (goal.template) {
    case 'sort':
      return Object.keys(GROUPS).flatMap((a, i, all) => all.slice(i + 1).map(b => `${a}|${b}`));
    case 'place':
      return Object.keys(PLACES);
    case 'spy':
      return Object.keys(CLUES);
    case 'build':
      return DECODABLE;
    case 'calm':
      return [];
    case 'count':
      return goal.targets;
    case 'pairs':
      return ['2', '3', '4', '6'];
    case 'pattern':
      return ['AB', 'AAB', 'ABB', 'ABC'];
    case 'feel':
      return FEELINGS;
    case 'catch':
      return KIDS.map(k => k.id);
    case 'sequence':
      return Object.keys(ROUTINES);
    case 'follow':
      return ['1', '2', '3'];
    case 'hunt':
      return ['9', '12', '16'];
    case 'track':
      return ['5', '10'];
    case 'sounds':
      return Object.keys(FIRST_SOUNDS);
    case 'pack':
      return Object.keys(TRIPS);
    case 'social':
      return Object.keys(SCENES);
    case 'move':
      return Object.keys(MOVES);
    case 'help':
      return Object.keys(STUCK);
    case 'story':
      return Object.keys(BOOKS);
    case 'model':
      return Object.keys(SHOWS);
    case 'tenframe':
      return ['3', '4', '5', '6', '7', '8', '9'];
    case 'retell':
      return Object.keys(TALES);
    case 'soundbox':
      return Object.keys(SOUND_WORDS);
    case 'thermo':
      return Object.keys(WORRIES);
    case 'turns':
      return Object.keys(BUILDS);
    case 'barrier':
      return Object.keys(BARRIER_KINDS);
    case 'missing':
      return Object.keys(MISSING_SCENES);
    case 'enough':
      return Object.keys(ENOUGH_THINGS);
    case 'myday':
      return Object.keys(MYDAY);
    case 'changeplan':
      return Object.keys(CHANGES);
    case 'worddetective':
      return goal.targets;
    case 'find':
      return goal.variant === 'letter' ? LETTERS : null;
    default:
      return null;
  }
}
// Barrier Builders: what kind of building the models are, so a grown-up can choose which words to practise.
const BARRIER_KINDS = localize(
  {
    tower: 'Towers (on top)',
    row: 'Rows (next to)',
    mixed: 'Both (on top and next to)',
    which: 'Which one did you mean? (long or short)'
  },
  ['tower', 'row', 'mixed', 'which']
);
// Something's Missing: which problem the child solves.
const MISSING_SCENES = localize(
  { paint: 'Painting: the brush is missing', water: 'Watering: the can is missing' },
  ['paint', 'water']
);
// Make Enough for Everyone: what goes on the table.
const ENOUGH_THINGS = localize({ cup: 'Cups', plate: 'Plates', spoon: 'Spoons' }, ['cup', 'plate', 'spoon']);
function targetName(goal, x) {
  if (goal.template === 'sort')
    return x
      .split('|')
      .map(g => GROUPS[g]?.name || g)
      .join(' / ');
  if (goal.template === 'place') return PLACES[x] || term(x);
  if (goal.template === 'sequence') return ROUTINES[x]?.name || term(x);
  if (goal.template === 'follow') return trn(+x, '{n} step', '{n} steps');
  if (goal.template === 'hunt') return trn(+x, '{n} picture', '{n} pictures');
  if (goal.template === 'track') return raceName(x);
  if (goal.template === 'sounds')
    return tr('{letter} (like {word})', { letter: x, word: FIRST_SOUNDS[x]?.[0] || '' });
  if (goal.template === 'pack') return TRIPS[x]?.name || term(x);
  if (goal.template === 'social') return SCENES[x]?.name || term(x);
  if (goal.template === 'move') return MOVES[x]?.name || term(x);
  if (goal.template === 'help') return STUCK[x]?.name || term(x);
  if (goal.template === 'story') return BOOKS[x]?.title || term(x);
  if (goal.template === 'model') return SHOWS[x]?.name || term(x);
  if (goal.template === 'tenframe') return tr('{a} and {b} make 10', { a: x, b: 10 - x });
  if (goal.template === 'retell') return TALES[x]?.title || term(x);
  if (goal.template === 'soundbox') return `${x} (${(SOUND_WORDS[x] || []).join('-')})`;
  if (goal.template === 'brave') return FEARS[x]?.fear || term(x);
  if (goal.template === 'thermo') return WORRIES[x]?.text || term(x);
  if (goal.template === 'turns') return tr('Build: {thing}', { thing: BUILDS[x]?.name || x });
  if (goal.template === 'barrier') return BARRIER_KINDS[x] || term(x);
  if (goal.template === 'missing') return MISSING_SCENES[x] || term(x);
  if (goal.template === 'enough') return ENOUGH_THINGS[x] || term(x);
  if (goal.template === 'myday') return MYDAY[x]?.name || term(x);
  if (goal.template === 'changeplan') return CHANGES[x]?.name || term(x);
  if (goal.template === 'worddetective') return x;
  if (goal.variant === 'letter') return `${x} (${LETTER_WORD[x]})`;
  if (goal.template === 'build') return x;
  // 6+7: Teddy already has 6 (ages 5–12)
  if (goal.template === 'count' && String(x).includes('+')) return String(x).replace('+', ' + ');
  if (goal.template === 'count') return trn(+x, '{n} thing', '{n} things');
  if (goal.template === 'pairs') return trn(+x, '{n} pair', '{n} pairs');
  if (goal.template === 'pattern') return tr('{pattern} pattern', { pattern: x.split('').join('-') });

  if (goal.template === 'feel') return term(x);
  if (goal.template === 'catch') {
    const k = KIDS.find(k => k.id === x);
    return goal.variant === 'clue' ? `${k?.name || x} (${KID_CLUES[x]})` : k?.name || term(x);
  }
  return exists(x) ? label(x) : term(x);
}
const hasPicture = goal =>
  ['find', 'spy', 'ask', 'build', 'myday'].includes(goal.template) && goal.variant !== 'letter';

// ---------- the area shell ----------
export function grownView(tab = 'today', focusGoal = '') {
  if (!TABS().some(([id]) => id === tab)) tab = 'today';
  const ui = { open: null, query: '', message: '', recording: null, confirmReset: false, progressGoal: null };

  const view = {
    get title() {
      return tr('Grown-ups');
    },
    render() {
      const state = getState();
      return html`<section class="grown">
        <header class="grown-top">
          <a class="back-play" href="#/"><span aria-hidden="true">←</span> ${tr('Back to the circle')}</a>
          <a class="privacy-link" href="${privacyHref()}">${tr('Privacy')}</a>
          <h1 tabindex="-1">
            ${tr('Grown-ups')}${state.child.name
              ? html` · <span class="child-name">${state.child.name}</span>`
              : ''}
          </h1>
        </header>
        <nav class="tabs" aria-label="${tr('Grown-ups sections')}">
          ${TABS().map(
            ([id, name]) =>
              html`<a
                href="#/grown/${id}"
                class="tab ${id === tab ? 'on' : ''}"
                ${id === tab ? html`aria-current="page"` : ''}
                >${name}</a
              >`
          )}
        </nav>
        ${savingNotice()}
        ${ui.message
          ? html`<p class="notice ${ui.warn ? 'warn' : 'ok'}" role="status">${ui.message}</p>`
          : ''}
        <div class="grown-body">${PAGES[tab](state, ui)}</div>
        ${rehearsalOverlay()}
      </section>`;
    },
    mounted() {
      ui.message = '';
      ui.warn = false;
      // #/grown/goals/<goal> (from a grown-up check): open that goal's card and move to it.
      if (tab === 'goals' && focusGoal) {
        const card = document.getElementById('goal-' + focusGoal);
        if (card) {
          card.classList.add('goal-focus');
          card.scrollIntoView({ block: 'start' });
          const h = card.querySelector('h3');
          h.tabIndex = -1;
          h.focus({ preventScroll: true });
        }
        focusGoal = '';
      }
    },
    on: {
      ...actions(ui),
      ...homeActions,
      ...rehearsalActions,
      field(value, el) {
        const key = el.dataset.key;
        update(s => {
          s.child[key] = el.type === 'range' || key === 'activities' ? Number(value) : value;
        });
        render();
      },
      band(id) {
        update(s => {
          s.child.band = id || '';
        });
        render();
      },
      check(value, el) {
        update(s => {
          s.child[el.dataset.key] = !!value;
          if (el.dataset.key === 'voice') s.child.voiceChosen = true;
        });
        render();
      },
      progressGoal(value) {
        ui.progressGoal = value || null;
        render();
      },
      query(value) {
        ui.query = value;
        render();
      },
      importFile(files) {
        const file = files?.[0];
        if (!file) return;
        file.text().then(text => {
          try {
            const r = importData(text);
            ui.message =
              (r.media
                ? trn(
                    r.media,
                    'Practice file restored, with 1 photo or recording.',
                    'Practice file restored, with {n} photos and recordings.'
                  )
                : tr('Practice file restored.')) +
              (r.mediaSkipped
                ? ' ' + tr('Its photos and recordings were too large for this browser and were left out.')
                : '') +
              (r.device
                ? ' ' +
                  tr(
                    'Its course notes are restored separately, in the classic library: My practice → Keep your practice safe.'
                  )
                : '');
          } catch (e) {
            ui.message = e.message || tr('That file could not be read.');
          }
          render();
        });
      },
      photo(files, el) {
        const file = files?.[0];
        if (!file) return;
        shrinkPhoto(file).then(url => {
          setMedia(photoKey(el.dataset.target), url);
          ui.message = tr('Photo saved on this device.');
          render();
        });
      }
    }
  };
  return view;
}

function savingNotice() {
  const s = saving();
  if (s.persistent && !s.damaged?.length) return '';
  return html`<p class="notice warn" role="status">
    ${s.persistent
      ? tr(
          'Some saved practice could not be read and was kept aside safely. New practice is saving normally.'
        )
      : tr(
          'This browser is not saving right now (private mode or blocked storage). Practice works, but it will be forgotten when the page closes. Use Child → Save a copy to keep it.'
        )}
  </p>`;
}

// ---------- actions shared by the pages ----------
function actions(ui) {
  const toggleIn = (list, x) => (list.includes(x) ? list.filter(y => y !== x) : [...list, x]);
  const withEntry = (s, id) => {
    let e = s.goals.find(g => g.id === id);
    if (!e) s.goals.push((e = { id, on: false, targets: null, learned: [] }));
    return e;
  };
  return {
    goalOn(id) {
      update(s => {
        const e = withEntry(s, id);
        e.on = !e.on;
        // A grown-up chose it: it leads today's session (see planGoals).
        if (e.on) e.picked = Date.now();
      });
      render();
    },
    // Adds a game to today's session only (the plan stays as it is); tap again to take it out.
    todayAdd(id) {
      if (!goalById(id)) return;
      update(s => {
        const d = new Date().toDateString(),
          cur = s.child.todayAdd?.d === d ? s.child.todayAdd.ids || [] : [];
        s.child.todayAdd = { d, ids: cur.includes(id) ? cur.filter(x => x !== id) : [...cur, id] };
      });
      render();
    },
    openTarget(key) {
      ui.open = ui.open === key ? null : key;
      render();
    },
    addTarget(arg) {
      const [id, x] = arg.split('::');
      update(s => {
        const e = withEntry(s, id),
          goal = goalById(id),
          list = e.targets?.length ? e.targets : [...targetsFor(goal, null, s.child)];
        if (!list.includes(x)) list.push(x);
        e.targets = list;
      });
      ui.query = '';
      render();
    },
    removeTarget(arg) {
      const [id, x] = arg.split('::');
      update(s => {
        const e = withEntry(s, id),
          goal = goalById(id),
          list = (e.targets?.length ? e.targets : [...targetsFor(goal, null, s.child)]).filter(y => y !== x);
        e.targets = list.length ? list : null;
      });
      ui.open = null;
      render();
    },
    resetTargets(id) {
      update(s => {
        withEntry(s, id).targets = null;
      });
      render();
    },
    learned(arg) {
      const [id, x] = arg.split('::');
      update(s => {
        const e = withEntry(s, id);
        e.learned = toggleIn(e.learned || [], x);
      });
      render();
    },
    real(arg) {
      update(s => {
        if (s.real[arg]) delete s.real[arg];
        else s.real[arg] = Date.now();
      });
      render();
    },
    removePhoto(id) {
      setMedia(photoKey(id), null);
      render();
    },
    async rec(text) {
      ui.recording = text;
      render();
      try {
        const url = await record(3);
        setMedia(voiceKey(text), url);
        ui.message = tr('Recorded “{text}”.', { text });
      } catch {
        ui.message = tr('The microphone is not available. Check the browser’s permission for this page.');
      }
      ui.recording = null;
      render();
    },
    listen(text) {
      say(text, { force: true });
    },
    unrecord(text) {
      setMedia(voiceKey(text), null);
      render();
    },
    access(value) {
      update(s => {
        s.child.access = value;
      });
      render();
    },
    helpStyle(value) {
      update(s => {
        s.child.help = value;
      });
      render();
    },
    reward(id) {
      update(s => {
        const next = toggleIn(s.child.rewards, id);
        s.child.rewards = next.length ? next : s.child.rewards;
      });
      render();
    },
    letter(l) {
      update(s => {
        s.child.taught = LETTERS.filter(x => toggleIn(s.child.taught, l).includes(x));
      });
      render();
    },
    exportFile() {
      const blob = new Blob([exportData()], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `spot-and-match-practice-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      ui.message = tr('A copy of the practice, with its photos and recordings, was saved to your downloads.');
      render();
    },
    askReset() {
      ui.confirmReset = !ui.confirmReset;
      render();
    },
    reset() {
      const ok = resetAll();
      ui.confirmReset = false;
      ui.warn = !ok;
      ui.message = ok
        ? tr(
            'Everything was cleared from this browser: this app and the classic library. Copies you downloaded are not affected; delete those files yourself.'
          )
        : tr(
            'This browser would not let the app remove everything. To be sure, clear this site’s data in the browser’s settings.'
          );
      render();
    },
    print() {
      window.print();
    },
    // The app's language: saved with the child's settings, used at once.
    setLanguage(code) {
      if (!LANGS.some(l => l.code === code)) return;
      update(s => {
        s.child.lang = code;
      });
      setLang(code);
    },
    tryVoice() {
      say(tr('Hello. Shall we play together? Can you find the cup?'), { force: true });
    }
  };
}

function shrinkPhoto(file, size = 360) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas'),
        s = Math.min(img.width, img.height);
      c.width = c.height = size;
      c.getContext('2d').drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, size, size);
      URL.revokeObjectURL(img.src);
      resolve(c.toDataURL('image/jpeg', 0.82));
    };
    img.onerror = reject;
    img.src = URL.createObjectURL(file);
  });
}

// Try it at home: saved cards in full, the others one tap away.
function homeSection(state) {
  const saved = (state.home?.saved || []).filter(id => HOME_CARDS[id]);
  const others = Object.keys(HOME_CARDS).filter(id => !saved.includes(id));
  return html`<div class="card home-section">
    <h2>${tr('Try it at home')}</h2>
    <p class="small">
      ${tr(
        'Short cards for trying a game’s idea away from the screen, with real things. Read one, put the device down, and try it when it suits you both.'
      )}
    </p>
    ${saved.length ? saved.map(id => homeCard(id, 'today')) : html`<p>${tr('No saved cards yet.')}</p>`}
    ${others.length
      ? html`<details
          class="home-more"
          ${others.some(id => state.home?.done?.[id] === new Date().toDateString()) ? 'open' : ''}
        >
          <summary>
            ${saved.length ? tr('More home cards') : tr('See the home cards')} (${others.length})
          </summary>
          ${others.map(id => homeCard(id, 'today'))}
        </details>`
      : ''}
  </div>`;
}

// ---------- pages ----------
const PAGES = {
  today(state) {
    // When none of the planned games can be played, Play asks the grown-up; nothing else is planned.
    const plan = planBlocked(state) ? [] : planGoals(state),
      chosen = chosenGoals(state),
      extras = todaysExtras(state),
      band = bandOf(state.child);
    // Games the grown-up can add for today: the same areas as the plan first, then the age group's games.
    const areas = new Set(plan.map(e => goalById(e.id).area));
    const offer = [
      ...GOALS.filter(g => areas.has(g.area) && (!g.band || g.band === band)),
      ...(BAND_GAMES[band] || []).map(goalById)
    ]
      .filter((g, i, all) => g && all.indexOf(g) === i && !plan.some(e => e.id === g.id))
      .slice(0, 4);
    const last = state.sessions.slice(-1)[0];
    const tips = suggestions(state);
    const calmChoice = state.trials.filter(t => t.g === 'calm-choose').slice(-1)[0];
    const todayCount = state.trials.filter(
      t => new Date(t.t).toDateString() === new Date().toDateString()
    ).length;
    return html` <div class="card hero-card">
        <h2>${tr('Today’s session')}</h2>
        <p ${plan.length ? '' : 'hidden'}>
          ${trn(plan.length, '{n} short activity, then {treats}.', '{n} short activities, then {treats}.', {
            treats: state.child.rewards
              .map(r => lowerFirst(REWARDS[r]?.name))
              .filter(Boolean)
              .join(' ' + 'or' + ' ')
          })}
          ${tr('About {min}–{max} minutes.', { min: plan.length * 2, max: plan.length * 3 })}
        </p>
        <ol class="plan-list">
          ${plan.map(e => {
            const g = goalById(e.id),
              added = extras.includes(e.id);
            return html`<li>
              <span class="plan-icon">${raw(TEMPLATES[g.template].icon)}</span
              ><span
                ><b>${g.activity}</b
                ><small>${g.title}${added ? ' · ' + tr('added for today') : ''}</small></span
              >
              ${added
                ? html`<button class="soft-btn small-btn" data-act="todayAdd" data-arg="${g.id}">
                    ${tr('Take out')}
                  </button>`
                : ''}
            </li>`;
          })}
        </ol>
        ${(() => {
          // Planned games that cannot be played now are named, never silently swapped for others.
          const blocked = blockedPlan(state);
          if (!blocked.length) return '';
          return html`<p class="notice warn plan-note" role="status">
            ${planBlocked(state)
              ? html`<b>${tr('None of the planned games can be played now.')}</b> `
              : ''}${tr('Not in today’s session:')}
            ${blocked.map((b, i) => html`${i ? '; ' : ''}<b>${goalById(b.id).activity}</b> ${tr(b.why)}`)}.
            ${blocked.some(b => b.why === 'needs more taught letters')
              ? html`<a href="#/grown/child">${tr('Review taught letters')}</a>`
              : ''}
            ${planBlocked(state) ? tr('Play will ask what to do instead.') : ''}
          </p>`;
        })()}
        ${chosen.length
          ? ''
          : html`<p class="small">
              ${tr(
                'No goals chosen yet, so these are games for your child’s age. Choose goals in {goals} and they will lead every session.',
                { goals: html`<a href="#/grown/goals">${tr('Goals')}</a>` }
              )}
            </p>`}
        ${offer.length
          ? html`<details class="today-add">
              <summary>${tr('Add a game for today only')}</summary>
              <div class="today-add-list">
                ${offer.map(
                  g =>
                    html`<button class="pick-goal" data-act="todayAdd" data-arg="${g.id}">
                      <span class="pg-icon">${raw(TEMPLATES[g.template].icon)}</span
                      ><span><b>+ ${g.activity}</b><small>${g.title}</small></span>
                    </button>`
                )}
              </div>
            </details>`
          : ''}
        <a class="big-btn go" href="#/play">▶ ${tr('Start the session')}</a>
        <p class="small">
          ${tr(
            'Sit with your child. Say each instruction once, then wait. The Help button gives more help step by step.'
          )}
        </p>
      </div>
      <div class="grid2">
        <div class="card">
          <h2>${tr('So far')}</h2>
          <p>
            ${todayCount ? trn(todayCount, '{n} turn today.', '{n} turns today.') : tr('No turns yet today.')}
            ${last
              ? last.stopped
                ? tr('Last session: {date}, {done} of {n} activities (stopped early, which is fine).', {
                    date: fmtDate(last.t),
                    done: last.n,
                    n: last.of
                  })
                : tr('Last session: {date}, {done} of {n} activities.', {
                    date: fmtDate(last.t),
                    done: last.n,
                    n: last.of
                  })
              : ''}
          </p>
          ${calmChoice
            ? html`<p class="calm-note">
                ${picture(calmChoice.x)}
                ${tr('Last calm choice: {choice} ({date}). Offer it for real when feelings are big.', {
                  choice: html`<b>${label(calmChoice.x)}</b>`,
                  date: fmtDate(calmChoice.t)
                })}
              </p>`
            : ''}
          <a href="#/grown/progress">${tr('See progress →')}</a>
        </div>
        <div class="card">
          <h2>${tr('Carry it into the day')}</h2>
          <ul class="away">
            ${plan.map(e => html`<li><b>${goalById(e.id).activity}:</b> ${goalById(e.id).away}</li>`)}
          </ul>
        </div>
      </div>
      ${homeSection(state)}
      ${tips.length
        ? html`<div class="card">
            <h2>${tr('Worth a look')}</h2>
            <ul class="tips">
              ${tips.map(t => html`<li class="tip-${t.kind}">${t.text}</li>`)}
            </ul>
          </div>`
        : ''}`;
  },

  child(state, ui) {
    const c = state.child;
    const media = getMedia();
    const phrases = [tr('well done'), tr('try again'), tr('lets play')];
    return html`${LANGS.length > 1 ? html`<div class="card">${langPicker()}</div>` : ''}
      <div class="card">
        <h2>${tr('About your child')}</h2>

        <div class="fields">
          <label class="field"
            >${tr('Name or nickname (shown on the circle)')}<input
              id="f-name"
              data-change="field"
              data-key="name"
              value="${c.name}"
              maxlength="30"
              autocomplete="off"
          /></label>
          <label class="field"
            >${tr('Age')}<input
              id="f-age"
              data-change="field"
              data-key="age"
              value="${c.age}"
              maxlength="10"
              inputmode="numeric"
              autocomplete="off"
          /></label>
        </div>
      </div>
      <section class="settings-group" aria-labelledby="g-answer">
        <h2 id="g-answer" class="group-title">
          <span aria-hidden="true">✋</span> ${tr('How does the child answer?')}
        </h2>
        <p class="hint">
          ${tr(
            'These change the controls, not the game: your child keeps the same activity for their age and the same level. Speech, signing, pointing, looking and a communication aid all count as answers.'
          )}
        </p>
        <div class="card">
          <h3>${tr('Way to answer')}</h3>
          <div class="options">
            ${ACCESS.map(
              ([id, name, about]) =>
                html`<button
                  class="option ${c.access === id ? 'on' : ''}"
                  data-act="access"
                  data-arg="${id}"
                  aria-pressed="${String(!!(c.access === id))}"
                >
                  <b>${name}</b><small>${about}</small>
                </button>`
            )}
          </div>
          <h3>${tr('Make answering easier')}</h3>

          ${ANSWER_AIDS.map(
            ([key, name]) =>
              html`<label class="check"
                ><input
                  type="checkbox"
                  id="f-${key}"
                  data-change="check"
                  data-key="${key}"
                  ${c[key] ? 'checked' : ''}
                />
                ${name}</label
              >`
          )}
        </div>
      </section>
      <section class="settings-group" aria-labelledby="g-practise">
        <h2 id="g-practise" class="group-title">
          <span aria-hidden="true">🎯</span> ${tr('What are we practising?')}
        </h2>
        <p class="hint">
          ${tr(
            'These change the learning: which games, how hard they are and how help is given. Choose the skills themselves in {goals}.',
            { goals: html`<a href="#/grown/goals">${tr('Goals')}</a>` }
          )}
        </p>
        <div class="card">
          <h3>${tr('Games for ages')}</h3>
          <p class="hint">
            ${tr(
              'Older children get harder versions of the same games (more to find and remember, counting on and adding) and their own stories (losing a game, a new pupil at lunch, a test tomorrow). The child can also choose on the welcome screen.'
            )}
          </p>
          <div class="options">
            ${[
              [
                '',
                tr('Follow the age'),
                c.age ? tr('Now: {band}', { band: bandOf(c).replace('-', '–') }) : tr('Without an age: 3–5')
              ],
              ...BANDS.map(b => [b.id, b.name, b.about])
            ].map(
              ([id, name, about]) =>
                html`<button
                  class="option ${(c.band || '') === id ? 'on' : ''}"
                  data-act="band"
                  data-arg="${id}"
                  aria-pressed="${String((c.band || '') === id)}"
                >
                  <b>${name}</b><small>${about}</small>
                </button>`
            )}
          </div>
        </div>
        <div class="card">
          <h3>${tr('How help is given')}</h3>
          <div class="options two">
            <button
              class="option ${c.help === 'least' ? 'on' : ''}"
              data-act="helpStyle"
              data-arg="least"
              aria-pressed="${String(!!(c.help === 'least'))}"
            >
              <b>${tr('Try first, then help')}</b
              ><small
                >${tr(
                  'No help at first. Each try that does not fit, or a press of Help, adds a little more.'
                )}</small
              >
            </button>
            <button
              class="option ${c.help === 'errorless' ? 'on' : ''}"
              data-act="helpStyle"
              data-arg="errorless"
              aria-pressed="${String(!!(c.help === 'errorless'))}"
            >
              <b>${tr('Show first, then fade')}</b
              ><small
                >${tr(
                  'Help is shown straight away, and fades as your child succeeds. Good for new skills and for children who find mistakes upsetting.'
                )}</small
              >
            </button>
          </div>
        </div>
      </section>
      <div class="card">
        <h2>${tr('Session and treats')}</h2>
        <div class="fields">
          <label class="field"
            >${tr('Activities before the treat')}
            <select id="f-acts" data-change="field" data-key="activities">
              ${[1, 2, 3, 4, 5].map(
                n => html`<option value="${n}" ${c.activities === n ? 'selected' : ''}>${n}</option>`
              )}
            </select></label
          >
        </div>
        <p class="label">${tr('Treats to choose from at the end')}</p>
        <div class="chips">
          ${Object.values(REWARDS).map(
            r =>
              html`<button
                class="chip ${c.rewards.includes(r.id) ? 'on' : ''}"
                data-act="reward"
                data-arg="${r.id}"
                aria-pressed="${String(!!c.rewards.includes(r.id))}"
              >
                ${r.name}
              </button>`
          )}
        </div>
      </div>
      <div class="card">
        <h2>${tr('Voice and sound')}</h2>
        <label class="check"
          ><input
            type="checkbox"
            id="f-voice"
            data-change="check"
            data-key="voice"
            ${c.voice ? 'checked' : ''}
          />
          ${tr('Speak instructions and words')}</label
        >
        <label class="field"
          >${tr('How much the voice says')}
          <select id="f-talk" data-change="field" data-key="talk">
            <option value="short" ${c.talk !== 'all' ? 'selected' : ''}>
              ${tr('Only instructions and short words (recommended)')}
            </option>
            <option value="all" ${c.talk === 'all' ? 'selected' : ''}>
              ${tr('Everything, including feedback')}
            </option>
          </select></label
        >
        <label class="check"
          ><input
            type="checkbox"
            id="f-sounds"
            data-change="check"
            data-key="sounds"
            ${c.sounds ? 'checked' : ''}
          />
          ${tr('Soft sounds')}</label
        >
        ${computerVoice()
          ? html`<label class="field"
                >${tr('Speaking speed')}
                <input
                  id="f-rate"
                  type="range"
                  min="0.6"
                  max="1.1"
                  step="0.05"
                  value="${c.rate}"
                  data-change="field"
                  data-key="rate"
              /></label>
              ${voicePicker(c)}
              <button class="soft-btn" data-act="tryVoice">🔊 ${tr('Try the voice')}</button>
              ${canSpeak()
                ? ''
                : html`<p class="small">
                    ${tr('This browser has no built-in voice. Your own recordings still play.')}
                  </p>`}`
          : html`<p class="small no-computer-voice">
              ${tr(
                'In {language} the app does not use a computer voice: the voices that browsers offer for it do not sound good enough yet. The words stay on the screen for a grown-up to read aloud. Words you record in your own voice (below) are played when the voice is on.',
                { language: langName() }
              )}
            </p>`}
        <h3>${tr('Your own voice')}</h3>
        <p class="small">
          ${tr(
            'Record these in your voice; they are used instead of the computer voice. Words for each target can be recorded in Goals.'
          )}
        </p>
        <ul class="rec-list">
          ${phrases.map(p => recRow(p, media, ui))}
        </ul>
      </div>
      ${english()
        ? html`<div class="card">
            <h2>${tr('Letters taught so far')}</h2>
            <p class="small">
              ${tr(
                'Letter and word games only use these letters. Add a letter when it has been taught away from the screen.'
              )}
            </p>
            ${(() => {
              const all = GOALS.map(g => ({ g, list: waiting(state, g, entryFor(state, g.id)) })).filter(
                x => x.list.length
              );
              return all.length
                ? html`<p class="notice warn wait-note" role="status">
                    ${tr('Some of your own words need letters not taught yet, so they wait:')}
                    ${all.map(
                      ({ g, list }, i) =>
                        html`${i ? '; ' : ''}${g.activity}: ${list.map(x => x.w).join(', ')}`
                    )}.
                  </p>`
                : '';
            })()}
            <div class="chips letters">
              ${LETTERS.map(
                l =>
                  html`<button
                    class="chip letter ${c.taught.includes(l) ? 'on' : ''}"
                    data-act="letter"
                    data-arg="${l}"
                    aria-pressed="${String(!!c.taught.includes(l))}"
                  >
                    ${l}
                  </button>`
              )}
            </div>
          </div>`
        : ''}
      <div class="card">
        <h2>${tr('Grown-ups lock')}</h2>
        <label class="check"
          ><input
            type="checkbox"
            id="f-lock"
            data-change="check"
            data-key="lock"
            ${c.lock ? 'checked' : ''}
          />
          ${tr('Ask a grown-up question (a small sum) before opening this area')}</label
        >
      </div>
      <div class="card">
        <h2>${tr('Your data')}</h2>
        <p class="small">
          ${tr(
            'Everything is saved only in this browser on this device. The app has no accounts and does not send your child’s data anywhere; speech uses only voices that run on this device.'
          )}
          <a href="${privacyHref()}">${tr('Privacy notice')}</a>.
        </p>
        <p class="small">
          ${tr(
            'A copy holds the profile, goals, practice records, photos and recordings. Restoring a copy replaces this device’s practice and adds its photos and recordings. The classic library’s device backup (My practice → Keep your practice safe) holds this practice too, together with the classic course notes, and can be restored here or there.'
          )}
        </p>
        <div class="row">
          <button class="soft-btn" data-act="exportFile">⬇ ${tr('Save a copy')}</button>
          <label class="soft-btn file-btn"
            >⬆ ${tr('Restore a copy')}<input
              type="file"
              accept="application/json,.json"
              data-change="importFile"
              class="visually-hidden"
          /></label>
          <button class="soft-btn danger" data-act="askReset">${tr('Clear everything…')}</button>
        </div>
        ${ui.confirmReset
          ? html`<p class="notice warn">
              ${tr(
                'This removes everything this app saved in this browser: the profile, goals, practice, photos and recordings, and the classic library’s notes, progress and settings. Downloaded copies are not affected.'
              )}
              <button class="soft-btn danger" data-act="reset">${tr('Yes, clear everything')}</button>
            </p>`
          : ''}
      </div>`;
  },

  goals(state, ui) {
    return html` <p class="intro">
        ${tr(
          'Choose what to practise. Each session picks the goals practised least recently. Tap a target to see its numbers, add a photo or record the word.'
        )}
      </p>
      ${englishOnlyNote()}
      ${AREAS.filter(area => offered(area)).map(area => {
        const goals = GOALS.filter(g => g.area === area.id && offered(g));

        return html`<section class="area" style="--area:${area.colour}">
          <h2 class="area-name">${area.name}</h2>
          ${goals.map(g => goalCard(state, ui, g))}
        </section>`;
      })}`;
  },

  progress(state, ui) {
    const goalId = ui.progressGoal;
    const days = daily(state, 14, goalId);
    // Every game that has been played, whether or not it is in the plan (a friend's game, for example).
    const entries = [...new Set(state.trials.map(t => t.g))]
      .filter(id => goalById(id))
      .map(id => entryFor(state, id) || { id, on: false, targets: null, learned: [] });
    return html`${recentSessions(state)}
      <div class="card">
        <h2>${tr('The last two weeks')}</h2>
        <label class="field inline"
          >${tr('Show')}
          <select id="f-pg" data-change="progressGoal">
            <option value="">${tr('all goals')}</option>
            ${GOALS.filter(g => offered(g) || g.id === goalId).map(
              g => html`<option value="${g.id}" ${goalId === g.id ? 'selected' : ''}>${g.title}</option>`
            )}
          </select></label
        >
        ${chart(days)}
        <p class="legend">
          ${LEVEL_NAMES().map(
            (n, i) => html`<span><i style="background:${LEVEL_COLOURS[i]}"></i>${n}</span>`
          )}
        </p>
        <p class="small honest">
          ${tr(
            'These numbers show what happened on the screen. Only you can tell whether your child uses a word or skill in everyday life, so “learned” is always your decision.'
          )}
        </p>
        <button class="soft-btn" data-act="print">🖨 ${tr('Print or save as PDF')}</button>
      </div>
      ${entries.length
        ? entries.map(e => progressCard(state, e))
        : state.sessions.length
          ? ''
          : html`<div class="card">
              <p>
                ${tr('No practice yet. Start a session from {today}.', {
                  today: html`<a href="#/grown/today">${tr('Today')}</a>`
                })}
              </p>
            </div>`}`;
  },

  library(state) {
    const whose = state.child.name
      ? tr('{name}’s settings', { name: state.child.name })
      : tr('this child’s settings');
    return html` <p class="intro">
        ${tr(
          'Every activity uses the same help button, the same stars and the same treat at the end. Try one with your child (trying does not change progress), or add it to the plan.'
        )}
        ${tr(
          '{try} uses {whose} (taught letters, own words, age and access), so you see what they would see. {demo} shows the game’s example content instead.',
          { try: html`<b>${tr('Try')}</b>`, whose, demo: html`<b>${tr('Demo')}</b>` }
        )}
      </p>
      ${englishOnlyNote()}
      ${AREAS.filter(area => offered(area)).map(
        area =>
          html`<section class="area" style="--area:${area.colour}">
            <h2 class="area-name">${area.name}</h2>
            <div class="lib-grid">
              ${GOALS.filter(g => g.area === area.id && offered(g)).map(g => {
                const on = entryFor(state, g.id)?.on;
                return html`<article class="lib-card">
                  <span class="lib-icon">${raw(TEMPLATES[g.template].icon)}</span>
                  <h3>${g.activity}</h3>
                  <p>${g.title}</p>
                  <div class="row">
                    <a
                      class="soft-btn"
                      href="#/try/${g.id}"
                      aria-label="${tr('Try {game} with {whose}', { game: g.activity, whose })}"
                      >▶ ${tr('Try')}</a
                    >
                    <a
                      class="soft-btn"
                      href="#/try/${g.id}/demo"
                      aria-label="${tr('See a demonstration of {game}', { game: g.activity })}"
                      >👁 ${tr('Demo')}</a
                    >
                    <button
                      class="soft-btn ${on ? 'on' : ''}"
                      data-act="goalOn"
                      data-arg="${g.id}"
                      aria-pressed="${String(!!!!on)}"
                    >
                      ${on ? '✓ ' + tr('In the plan') : '+ ' + tr('Add to plan')}
                    </button>
                  </div>
                </article>`;
              })}
            </div>
          </section>`
      )}
      <div class="card classic-card">
        <h2>${tr('The classic library')}</h2>
        <p>
          ${tr(
            'All the earlier games, courses, reading adventures and the research notes are still here, unchanged.'
          )}
          ${english() ? '' : tr('The classic library is in English only for now.')}
        </p>
        <a class="soft-btn" href="classic.html">${tr('Open the classic library →')}</a>
      </div>`;
  },

  help() {
    return html`<div class="card prose">
      <h2>${tr('How a session works')}</h2>
      <p>
        ${tr(
          'Your child chooses a treat, sees the picture plan at the top, and does a few short activities. Each turn earns a star. At the end comes the treat. There is no timer anywhere: take as long as you need, and use {break} whenever it helps.',
          { break: html`<b>${tr('Break')}</b>` }
        )}
      </p>
      <h2>${tr('The help button')}</h2>
      <p>
        ${tr('Help comes in the same steps everywhere:')}
        ${HELP_STEPS.map((s, i) => html`<b>${i}. ${s}</b>${i < 3 ? ' → ' : ''}`)}.
        ${tr(
          'With {try}, a try that does not fit adds a step. With {show}, help starts high and fades as your child succeeds. The most help used is saved with every turn, so progress shows which turns needed an in-game hint. “No in-game hint” describes the game only: a grown-up may still have tapped or pointed for the child.',
          {
            try: html`<b>${tr('Try first, then help')}</b>`,
            show: html`<b>${tr('Show first, then fade')}</b>`
          }
        )}
      </p>
      <h2>${tr('Ways to play')}</h2>
      <p>
        ${tr(
          'Everything works with a tap. Things that can be dragged can also be tapped: tap the thing, then tap where it goes (or just tap where it goes). Keyboards work with Tab and Enter, and the arrow keys move to the next thing in a game in that direction. For a single switch, choose {switch} in Child settings; choices light up in turn and the switch (Space or Enter) chooses. {look} suits eye-gaze and head pointers.',
          { switch: html`<b>${tr('One switch')}</b>`, look: html`<b>${tr('Look or rest to choose')}</b>` }
        )}
      </p>
      <h2>${tr('Your photos and your voice')}</h2>
      <p>
        ${tr(
          'Children often understand their own cup better than a drawing of a cup. In Goals, tap a target to add a photo; the shop then shows your photo every other turn. Record a word in your own voice and it is used instead of the computer voice.'
        )}
      </p>
      <h2>${tr('What this app is, and what it is not')}</h2>
      <p>
        ${tr(
          'It is a practice tool for a grown-up and child to use together, built around everyday words, routines, asking, letters and calm. It does not diagnose, and the numbers do not prove that a skill is learned or that the practice helps. Talk to your child’s speech and language therapist, teacher or other professionals about goals; they can set the targets here.'
        )}
      </p>
      <h2>${tr('Privacy')}</h2>
      <p>
        ${tr(
          'No account and no tracking. The profile, practice, photos and recordings are kept in this browser only. Use {save} in Child settings to keep a backup or move to another device.',
          { save: html`<b>${tr('Save a copy')}</b>` }
        )}
      </p>
      ${english()
        ? ''
        : html`<h2>${tr('Languages')}</h2>
            <p>
              ${tr('The translations are new and are still being checked by native speakers.')}
              ${tr(
                'The letter-sound, word-building, rhyme and word-meaning games are offered in English only for now: they are built on English spelling and sounds, and proper versions need content made for each language.'
              )}
            </p>`}
      <p>
        ${tr('{classic} has the earlier games and the research notes behind them.', {
          classic: html`<a href="classic.html">${tr('The classic library')}</a>`
        })}
        ${english() ? '' : tr('The classic library is in English only for now.')}
      </p>
    </div>`;
  }
};

function voicePicker(c) {
  const voices = localVoices();
  if (!voices.length)
    return canSpeak()
      ? html`<p class="small">
          ${tr(
            'This browser shows no {language} voice that runs on this device, so the app stays silent and the words stay on the screen. (Online voices are not used: they would send the words to the voice provider.) Your own recordings still play.',
            { language: langName() }
          )}
        </p>`
      : '';
  const best = bestVoiceName();
  return html`<label class="field"
      >${tr('Voice')}
      <select id="f-voice-name" data-change="field" data-key="voiceName">
        <option value="" ${c.voiceName ? '' : 'selected'}>
          ${best
            ? tr('Calm woman’s voice (automatic: {name})', { name: best })
            : tr('Calm woman’s voice (automatic)')}
        </option>

        ${voices.map(
          v =>
            html`<option value="${v.name}" ${c.voiceName === v.name ? 'selected' : ''}>
              ${v.name} (${v.lang})
            </option>`
        )}
      </select></label
    >
    <p class="small">
      ${tr(
        'Only voices that run on this device are listed and used. Online voices that some browsers offer (for example Google voices in Chrome or “Online (Natural)” voices in Edge) send the words to the voice provider, so the app does not use them. Better voices are often called “Enhanced” or “Premium”; on iPhone and iPad more can be downloaded in Settings → Accessibility → Spoken Content → Voices. For the warmest sound, record your own voice below.'
      )}
    </p>`;
}

// Device voices arrive a moment after the page loads; refresh the Child page when they do.
try {
  globalThis.speechSynthesis?.addEventListener?.('voiceschanged', () => {
    if (location.hash.startsWith('#/grown/child')) render();
  });
} catch {}

function recRow(text, media, ui) {
  const has = !!media[voiceKey(text)];
  const shown = text === tr('lets play') ? tr('Let’s play') : text[0].toUpperCase() + text.slice(1);
  return html`<li class="rec-row">
    <span>“${shown}”</span> ${ui.recording === text
      ? html`<span class="recording" role="status">● ${tr('Recording… speak now')}</span>`
      : html`<button class="soft-btn" data-act="rec" data-arg="${text}">
          🎙 ${has ? tr('Record again') : tr('Record')}
        </button>`}
    ${has
      ? html`<button class="soft-btn" data-act="listen" data-arg="${text}">▶ ${tr('Play')}</button
          ><button
            class="soft-btn danger"
            data-act="unrecord"
            data-arg="${text}"
            aria-label="${tr('Delete the recording of {phrase}', { phrase: shown })}"
          >
            ✕
          </button>`
      : ''}
  </li>`;
}

function goalCard(state, ui, goal) {
  const entry = entryFor(state, goal.id) || { id: goal.id, on: false, targets: null, learned: [] };
  const custom = !!entry.targets?.length;
  const targets = targetsFor(goal, entry, state.child);
  const stats = new Map(targetStats(state, entry).map(s => [s.target, s]));
  const options = optionsFor(goal);
  const media = getMedia();
  const openKey = ui.open?.startsWith(goal.id + '::') ? ui.open.split('::')[1] : null;
  return html`<article class="goal ${entry.on ? 'on' : ''}" id="goal-${goal.id}">
    <header class="goal-head">
      <span class="goal-icon">${raw(TEMPLATES[goal.template].icon)}</span>
      <div>
        <h3>${goal.title}</h3>
        <p class="small">${goal.activity} · ${goal.why}</p>
      </div>
      <button
        class="switch ${entry.on ? 'on' : ''}"
        role="switch"
        aria-checked="${String(!!!!entry.on)}"
        data-act="goalOn"
        data-arg="${goal.id}"
        aria-label="${tr('Practise “{goal}”', { goal: goal.title })}"
      >
        <span></span>
      </button>
    </header>
    <details class="goal-more">
      <summary>${tr('How to teach it')}</summary>
      <p>${goal.how}</p>
      <p><b>${tr('At home:')}</b> ${goal.away}</p>
      ${goal.evidence
        ? html`<p class="evidence"><b>${tr('What the research says:')}</b> ${goal.evidence}</p>`
        : ''}
    </details>
    ${goal.template === 'calm'
      ? ''
      : goal.variant === 'letter' && !custom
        ? html`<p class="small">
            ${tr('Uses the letters taught so far (Child settings): {letters}.', {
              letters: state.child.taught.join(' ')
            })}
          </p>`
        : html`<div class="targets">
            <p class="label">
              ${tr('Targets')}
              ${custom
                ? html`<button class="link" data-act="resetTargets" data-arg="${goal.id}">
                    ${tr('use the defaults')}
                  </button>`
                : html`<span class="small">${tr('(defaults)')}</span>`}
            </p>
            <div class="chips">
              ${targets.map(x => {
                const s = stats.get(x),
                  learned = entry.learned?.includes(x);
                return html`<button
                  class="chip target ${learned ? 'learned' : ''} ${s?.status === 'ready'
                    ? 'ready'
                    : ''} ${openKey === x ? 'open' : ''}"
                  data-act="openTarget"
                  data-arg="${goal.id}::${x}"
                  aria-expanded="${String(!!(openKey === x))}"
                >
                  ${learned ? '★ ' : ''}${targetName(goal, x)}${hasPhoto(x) && hasPicture(goal)
                    ? ' 📷'
                    : ''}${media[voiceKey(x)] ? ' 🎙' : ''}
                </button>`;
              })}
            </div>
            ${waitNote(state, goal, entry)}
            ${openKey ? targetPanel(state, ui, goal, entry, openKey, stats.get(openKey)) : ''}
            ${addTargets(ui, goal, targets, options)}
          </div>`}
  </article>`;
}

/** Saved targets set aside until their letters are taught, each with the letters it still needs. */
function waiting(state, goal, entry) {
  const taught = state.child.taught || [];
  return waitingTargets(goal, entry, state.child).map(w => ({
    w,
    need: [...new Set([...String(w)].filter(l => !taught.includes(l)))]
  }));
}
function waitNote(state, goal, entry) {
  const list = waiting(state, goal, entry);
  if (!list.length) return '';
  const none = !targetsFor(goal, entry, state.child).length;
  return html`<p class="notice warn wait-note" role="status">
    ${none ? html`<b>${tr('No words can be used yet.')}</b> ` : ''}${tr('Waiting for letters:')}
    ${list.map(
      ({ w, need }, i) =>
        html`${i ? ', ' : ''}<b>${w}</b> ${tr('(needs {letters})', { letters: need.join(', ') })}`
    )}.
    ${tr(
      'They stay saved and come back by themselves when those letters are marked as taught (Child settings).'
    )}
    ${none ? tr('Until then this game is not offered in a session.') : ''}
  </p>`;
}

function targetPanel(state, ui, goal, entry, x, s) {
  const learned = entry.learned?.includes(x);
  const key = `${goal.id}::${x}`;
  const media = getMedia();
  return html`<div class="target-panel">
    ${hasPicture(goal) && exists(x)
      ? html`<div class="tp-pics">${picture(x)}${hasPhoto(x) ? picture(x, { photo: true }) : ''}</div>`
      : ''}
    <div class="tp-body">
      <h4>${targetName(goal, x)}</h4>
      <p class="small">
        ${s?.tries
          ? trn(s.tries, '{n} turn.', '{n} turns.') +
            ' ' +
            tr('No in-game hint in {own} of the last {of}. Last: {date}.', {
              own: s.ownOfLastFive,
              of: s.lastFive,
              date: fmtDate(s.lastTime)
            })
          : tr('Not practised yet.')}
      </p>
      ${s?.status === 'ready'
        ? html`<p class="small ready-note">
            ${tr('Went well 3 times in a row on the screen. Does your child know it in real life too?')}
          </p>`
        : ''}
      <div class="row">
        <button
          class="soft-btn ${learned ? 'on' : ''}"
          data-act="learned"
          data-arg="${key}"
          aria-pressed="${String(!!!!learned)}"
        >
          ${learned ? '★ ' + tr('Learned (tap to undo)') : '☆ ' + tr('Mark as learned')}
        </button>
        ${hasPicture(goal) && exists(x)
          ? html`<label class="soft-btn file-btn"
                >📷 ${hasPhoto(x) ? tr('New photo') : tr('Add a photo')}<input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  data-change="photo"
                  data-target="${x}"
                  class="visually-hidden"
              /></label>
              ${hasPhoto(x)
                ? html`<button class="soft-btn danger" data-act="removePhoto" data-arg="${x}">
                    ${tr('Remove photo')}
                  </button>`
                : ''}`
          : ''}
        ${hasPicture(goal) ? recRow(x, media, ui) : ''}
        <button class="soft-btn danger" data-act="removeTarget" data-arg="${key}">
          ${tr('Remove from the list')}
        </button>
      </div>
    </div>
  </div>`;
}

function addTargets(ui, goal, targets, options) {
  if (options) {
    const left = options.filter(x => !targets.includes(x));
    if (!left.length) return '';
    return html`<details class="add">
      <summary>+ ${tr('Add targets')}</summary>
      <div class="chips">
        ${left.map(
          x =>
            html`<button class="chip add-chip" data-act="addTarget" data-arg="${goal.id}::${x}">
              + ${targetName(goal, x)}
            </button>`
        )}
      </div>
    </details>`;
  }
  const found =
    ui.query && ui.open === `search:${goal.id}` ? search(ui.query, 18).filter(x => !targets.includes(x)) : [];
  return html`<details class="add" ${ui.open === `search:${goal.id}` ? 'open' : ''}>
    <summary data-act="openTarget" data-arg="search:${goal.id}">+ ${tr('Add from 1,100 pictures')}</summary>
    <label class="field"
      >${tr('Search')}<input
        id="q-${goal.id}"
        type="search"
        data-change="query"
        value="${ui.open === `search:${goal.id}` ? ui.query : ''}"
        placeholder="${tr('e.g. cup, dog, slide')}"
        autocomplete="off"
    /></label>
    <div class="pick-grid">
      ${found.map(
        x =>
          html`<button class="pick" data-act="addTarget" data-arg="${goal.id}::${x}">
            ${picture(x)}<span>${label(x)}</span>
          </button>`
      )}
    </div>
    ${ui.query && !found.length
      ? html`<p class="small">${tr('No pictures found for “{query}”.', { query: ui.query })}</p>`
      : ''}
  </details>`;
}

function chart(days) {
  const W = 640,
    H = 200,
    pad = 28,
    max = Math.max(4, ...days.map(d => d.levels.reduce((a, b) => a + b, 0)));
  const bw = (W - pad * 2) / days.length;
  const bars = days
    .map((d, i) => {
      let y = H - pad;
      const x = pad + i * bw + bw * 0.18;
      const parts = d.levels
        .map((n, lvl) => {
          if (!n) return '';
          const h = (n / max) * (H - pad * 2);
          y -= h;
          return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(bw * 0.64).toFixed(1)}" height="${h.toFixed(1)}" fill="${LEVEL_COLOURS[lvl]}"><title>${d.date.toLocaleDateString(lang())}: ${n} × ${lowerFirst(LEVEL_NAMES()[lvl])}</title></rect>`;
        })
        .join('');
      const lbl =
        i % 2 === 0 || days.length < 10
          ? `<text x="${(x + bw * 0.32).toFixed(1)}" y="${H - 8}" text-anchor="middle">${d.date.getDate()}</text>`
          : '';
      return parts + lbl;
    })
    .join('');
  const total = days.reduce((n, d) => n + d.levels.reduce((a, b) => a + b, 0), 0);
  const own = days.reduce((n, d) => n + d.levels[0], 0);
  return html`<figure class="chart">
    <svg
      viewBox="0 0 ${W} ${H}"
      role="img"
      aria-label="${trn(
        total,
        '{n} turn in two weeks, {own} with no in-game hint',
        '{n} turns in two weeks, {own} with no in-game hint',
        { own }
      )}"
    >
      <path d="M${pad} ${H - pad}H${W - pad}" stroke="currentColor" opacity=".3" />
      <text x="${pad - 6}" y="${pad + 4}" text-anchor="end">${max}</text>
      ${raw(bars)}
    </svg>
    <figcaption>
      ${total
        ? trn(
            total,
            '{n} turn in the last two weeks; {own} with no in-game hint.',
            '{n} turns in the last two weeks; {own} with no in-game hint.',
            { own }
          )
        : tr('No turns in the last two weeks yet.')}
    </figcaption>
  </figure>`;
}

/** How this game's last turns went, by kind of success, and the breaks and early stops: the
 * difference between "did it" and "did it on their own" stays visible. */
function howItWent(state, id) {
  const last = state.trials.filter(t => t.g === id && t.ok).slice(-10);
  const { breaks, stopped, declined } = communication(state, id);
  if (!last.length && !breaks && !stopped && !declined) return '';
  const counts = kindCounts(last);
  return html`<p class="how-went small">
    ${last.length
      ? html`<b>${trn(last.length, 'The last turn:', 'The last {n} turns:')}</b> ${kindWords(counts)}.`
      : ''}
    ${breaks || stopped || declined
      ? html`<span
          >${tr('In the last two weeks:')}
          ${[
            breaks ? trn(breaks, 'asked for {n} break', 'asked for {n} breaks') : '',
            declined
              ? trn(declined, 'said “not this one” to 1 turn', 'said “not this one” to {n} turns')
              : '',
            stopped ? trn(stopped, 'stopped once before the end', 'stopped {n} times before the end') : ''
          ]
            .filter(Boolean)
            .join(', ')}.</span
        >`
      : ''}
  </p>`;
}
function progressCard(state, entry) {
  const goal = goalById(entry.id);
  const rows = targetStats(state, entry).filter(s => s.tries);
  const STATUS = {
    new: tr('New'),
    learning: tr('Practising'),
    ready: tr('Check in real life'),
    learned: '★ ' + tr('Learned')
  };
  return html`<div class="card progress-goal" style="--area:${areaOf(goal).colour}">
    <h2>${goal.title} <small>${goal.activity}</small></h2>
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th scope="col">${tr('Target')}</th>
            <th scope="col">${tr('Turns')}</th>
            <th scope="col">${tr('On their own (last 5)')}</th>
            <th scope="col">${tr('Help last time')}</th>
            <th scope="col">${tr('Status')}</th>
            <th scope="col">${tr('Seen in real life')}</th>
          </tr>
        </thead>
        <tbody>
          ${rows.map(
            s =>
              html`<tr>
                <th scope="row">${targetName(goal, s.target)}</th>
                <td>${s.tries}</td>
                <td>
                  <span class="meter" aria-hidden="true"
                    ><i style="width:${(s.ownOfLastFive / Math.max(1, s.lastFive)) * 100}%"></i
                  ></span>
                  ${tr('{done} of {n}', { done: s.ownOfLastFive, n: s.lastFive })}
                </td>
                <td>${s.lastHelp === null ? '—' : HELP_STEPS[s.lastHelp]}</td>
                <td class="status-${s.status}">
                  ${goal.template === 'ask' || goal.template === 'calm'
                    ? tr('Chosen')
                    : goal.template === 'missing'
                      ? tr('Solved')
                      : STATUS[s.status]}
                </td>
                <td>
                  <label class="check small"
                    ><input
                      type="checkbox"
                      data-act="real"
                      data-arg="${entry.id}|${s.target}"
                      ${s.real ? 'checked' : ''}
                    />
                    ${s.real ? fmtDate(s.real) : tr('Not yet')}</label
                  >
                </td>
              </tr>`
          )}
        </tbody>
      </table>
    </div>
    ${howItWent(state, entry.id)}
    ${goal.template === 'ask'
      ? html`<p class="small">
          ${tr('Any request is right in Ask Teddy, so this shows what your child chose to ask for.')}
        </p>`
      : ''}
    ${goal.template === 'missing' ? solvedWays(state, entry.id) : ''}
    ${goal.template === 'worddetective' ? builtAndMeant(state, entry.id) : ''}
    ${goal.template === 'barrier' ? whichOne(state, entry.id) : ''}
    ${goal.template === 'clarify' ? askedOrGuessed(state, entry.id) : ''}
  </div>`;
}

/** Something's Missing: how the child solved the problem, turn by turn (every way is a good one). */
const WAYS = localize(
  {
    ask: 'Asked for it',
    other: 'Found another way',
    help: 'Asked for help',
    finish: 'Said “finished”'
  },
  ['ask', 'other', 'help', 'finish']
);
function solvedWays(state, id) {
  const ways = state.trials.filter(t => t.g === id && WAYS[t.how]).map(t => t.how);
  if (!ways.length) return '';
  const count = k => ways.filter(w => w === k).length;
  return html`<p class="small solved-ways">
    ${tr('How your child solved it:')}
    ${Object.keys(WAYS)
      .filter(k => k !== 'finish' || count(k))
      .map(k => `${WAYS[k]}: ${count(k)}`)
      .join(' · ')}.
    ${tr('Last time: {way}. Every way is a good one.', { way: lowerFirst(WAYS[ways[ways.length - 1]]) })}
  </p>`;
}

/** Barrier Builders, “Which one did you mean?”: whether the child said which one before Teddy asked. */
function whichOne(state, id) {
  const turns = state.trials.filter(t => t.g === id && t.x === 'which' && t.ok && t.how);
  if (!turns.length) return '';
  const n = k => turns.filter(t => t.how === k).length;
  return html`<p class="small which-one">
    ${tr(
      '“Which one did you mean?” turns finished: {n}. Said which one before Teddy asked: {ahead} · added it when Teddy asked: {asked}.',
      { n: turns.length, ahead: n('ahead'), asked: n('asked') }
    )}
    ${tr(
      'Both are good: the second is the repair this turn practises. This is what happened on the screen; whether your child does it in real talk is for you to notice.'
    )}
  </p>`;
}

/** I didn't understand: when Teddy was unclear, whether the child asked first or guessed. */
function askedOrGuessed(state, id) {
  const turns = state.trials.filter(t => t.g === id && t.ok && typeof t.ca === 'number');
  if (!turns.length) return '';
  const sum = k => turns.reduce((n, t) => n + (t[k] || 0), 0);
  return html`<p class="small asked-guessed">
    ${trn(
      turns.length,
      'When Teddy was not clear (over 1 turn):',
      'When Teddy was not clear (over {n} turns):'
    )}
    ${trn(sum('ca'), 'asked first once', 'asked first {n} times')} ·
    ${trn(sum('cg'), 'guessed once', 'guessed {n} times')}.
    ${tr(
      'A guess is not a mistake; asking is what this game practises. This is what happened on the screen; notice whether your child asks when they have not understood in real talk.'
    )}
  </p>`;
}

/** Word Detective: building the word and knowing what it means are different achievements, kept apart. */
function builtAndMeant(state, id) {
  const done = state.trials.filter(t => t.g === id && t.ok && (t.b === 0 || t.b === 1));
  if (!done.length) return '';
  const words = [...new Set(done.map(t => t.x))].slice(-8).join(', ');
  const n = k => done.filter(t => t[k] === 1).length;
  return html`<div class="small built-meant">
    <p>
      ${trn(
        done.length,
        'On the screen, over 1 word ({words}):',
        'On the screen, over {n} words ({words}):',
        {
          words
        }
      )}
    </p>
    <ul>
      <li>
        ${tr('Built the word with no wrong letter and no help: {done} of {n}', {
          done: n('b'),
          n: done.length
        })}
      </li>
      <li>
        ${tr('Chose what it means first time, with no help: {done} of {n}', { done: n('m'), n: done.length })}
      </li>
    </ul>
    <p>
      ${tr(
        'This is what happened on the screen, not a reading test. Listen to your child read the words to judge their reading.'
      )}
    </p>
  </div>`;
}

/** The language buttons (each language in its own name), with the review note in other languages. */
function langPicker() {
  if (LANGS.length < 2) return '';
  const now = lang();
  return html`<div class="lang-pick">
    <p class="label" id="lang-label">${tr('Language')}${now === 'en' ? '' : ' · Language'}</p>
    <div class="chips" role="group" aria-labelledby="lang-label">
      ${LANGS.map(
        l =>
          html`<button
            class="chip lang-chip ${l.code === now ? 'on' : ''}"
            data-act="setLanguage"
            data-arg="${l.code}"
            lang="${l.code}"
            aria-pressed="${String(l.code === now)}"
          >
            ${l.name}
          </button>`
      )}
    </div>
    ${now === 'en'
      ? ''
      : html`<p class="small lang-note">
          ${tr('The translations are new and are still being checked by native speakers.')}
        </p>`}
  </div>`;
}

/** In other languages: why the reading games are not in the lists. */
function englishOnlyNote() {
  if (english()) return '';
  return html`<p class="notice english-only">
    ${tr(
      'The letter-sound, word-building, rhyme and word-meaning games are offered in English only for now: they are built on English spelling and sounds, and proper versions need content made for each language.'
    )}
  </p>`;
}

// ---------- first-time setup ----------
export function setupView() {
  let step = 0,
    area = '',
    all = false;
  // Planning starts empty: the grown-up chooses what to practise (if nothing is chosen, Finish falls
  // back to the starter games).
  if (!getState().child.setUp)
    update(s => {
      s.goals.forEach(e => (e.on = false));
    });
  const STEPS = () => [
    tr('About your child'),
    tr('How they answer'),
    tr('What to practise'),
    tr('The treat')
  ];
  const view = {
    get title() {
      return tr('Set up');
    },
    render() {
      const state = getState(),
        c = state.child;
      const body = [
        () =>
          html`${langPicker()}
            <p>
              ${tr(
                'This helps the app talk to your child. It is saved only in this browser on this device and is not sent anywhere. A first name or a nickname is enough; at school, use a nickname.'
              )}
              <a href="${privacyHref()}">${tr('Privacy notice')}</a>
            </p>
            <div class="fields">
              <label class="field"
                >${tr('Your child’s name or nickname (optional)')}<input
                  id="s-name"
                  data-change="field"
                  data-key="name"
                  value="${c.name}"
                  maxlength="30"
                  autocomplete="off"
              /></label>
              <label class="field"
                >${tr('Age (optional)')}<input
                  id="s-age"
                  data-change="field"
                  data-key="age"
                  value="${c.age}"
                  maxlength="10"
                  inputmode="numeric"
                  autocomplete="off"
              /></label>
            </div>`,
        () =>
          html`<div class="options">
              ${ACCESS.map(
                ([id, name, about]) =>
                  html`<button
                    class="option ${c.access === id ? 'on' : ''}"
                    data-act="access"
                    data-arg="${id}"
                    aria-pressed="${String(!!(c.access === id))}"
                  >
                    <b>${name}</b><small>${about}</small>
                  </button>`
              )}
            </div>
            ${computerVoice()
              ? html`<label class="check"
                  ><input
                    type="checkbox"
                    id="s-voice"
                    data-change="check"
                    data-key="voice"
                    ${c.voice ? 'checked' : ''}
                  />
                  ${tr('Speak the instructions out loud')}</label
                >`
              : ''}
            <p class="label">${tr('Make answering easier')}</p>
            ${ANSWER_AIDS.map(
              ([key, name]) =>
                html`<label class="check"
                  ><input
                    type="checkbox"
                    id="s-${key}"
                    data-change="check"
                    data-key="${key}"
                    ${c[key] ? 'checked' : ''}
                  />
                  ${name}</label
                >`
            )}`,
        () => {
          const band = bandOf(c),
            plan = GOALS.filter(g => entryFor(state, g.id)?.on && offered(g)),
            fits = g => (!g.band || g.band === band) && offered(g),
            short = area
              ? GOALS.filter(g => g.area === area && fits(g))
                  .sort((a, b) => (b.band === band) - (a.band === band))
                  .slice(0, 4)
              : [];
          const pick = g => {
            const on = !!entryFor(state, g.id)?.on;
            return html`<button
              class="pick-goal ${on ? 'on' : ''}"
              data-act="goalOn"
              data-arg="${g.id}"
              aria-pressed="${String(!!on)}"
            >
              <span class="pg-icon">${raw(TEMPLATES[g.template].icon)}</span
              ><span><b>${g.activity}</b><small>${g.title}</small></span>
            </button>`;
          };
          return html`<p class="setup-ask"><b>${tr('What would you like to practise today?')}</b></p>
            <div class="area-choose" role="group" aria-label="${tr('What to practise')}">
              ${AREAS.filter(a => offered(a)).map(
                a =>
                  html`<button
                    class="area-chip ${area === a.id ? 'on' : ''}"
                    style="--area:${a.colour}"
                    data-act="setupArea"
                    data-arg="${a.id}"
                    aria-pressed="${String(area === a.id)}"
                  >
                    ${a.name}
                  </button>`
              )}
            </div>
            ${area
              ? html`<fieldset class="area-pick" style="--area:${AREAS.find(a => a.id === area).colour}">
                  <legend>${tr('Games for: {area}', { area: AREAS.find(a => a.id === area).name })}</legend>
                  ${short.map(pick)}
                </fieldset>`
              : ''}
            <p class="small">
              ${tr('In the plan: {games}. You can change this any time in Goals.', {
                games: plan.length
                  ? plan.map(g => g.activity).join(', ')
                  : tr('nothing yet (choose one or two games)')
              })}
            </p>
            ${englishOnlyNote()}
            <button class="soft-btn" data-act="setupAll" aria-expanded="${String(all)}">
              ${all ? tr('Hide the full library') : tr('Show the full library')}
            </button>
            ${all
              ? AREAS.filter(a => offered(a)).map(
                  area =>
                    html`<fieldset class="area-pick" style="--area:${area.colour}">
                      <legend>${area.name}</legend>
                      ${GOALS.filter(g => g.area === area.id && offered(g)).map(g => {
                        const on = !!entryFor(state, g.id)?.on;
                        return html`<button
                          class="pick-goal ${on ? 'on' : ''}"
                          data-act="goalOn"
                          data-arg="${g.id}"
                          aria-pressed="${String(!!on)}"
                        >
                          <span class="pg-icon">${raw(TEMPLATES[g.template].icon)}</span
                          ><span><b>${g.title}</b><small>${g.activity}</small></span>
                        </button>`;
                      })}
                    </fieldset>`
                )
              : ''}`;
        },
        () =>
          html`<p>${tr('At the end of each session your child chooses a treat. Pick the ones to offer.')}</p>

            <div class="reward-choices">
              ${Object.values(REWARDS).map(
                r =>
                  html`<button
                    class="reward-choice ${c.rewards.includes(r.id) ? 'on' : ''}"
                    data-act="reward"
                    data-arg="${r.id}"
                    aria-pressed="${String(!!c.rewards.includes(r.id))}"
                  >
                    ${raw(r.icon)}<b>${r.name}</b>
                  </button>`
              )}
            </div>
            <label class="field"
              >${tr('Activities before the treat')}
              <select id="s-acts" data-change="field" data-key="activities">
                ${[1, 2, 3, 4, 5].map(
                  n => html`<option value="${n}" ${c.activities === n ? 'selected' : ''}>${n}</option>`
                )}
              </select></label
            >`
      ][step];
      return html`<section class="grown setup">
        <header class="grown-top">
          <a class="back-play" href="#/"><span aria-hidden="true">←</span> ${tr('Back to the circle')}</a>
          <a class="privacy-link" href="${privacyHref()}">${tr('Privacy')}</a>
          <h1 tabindex="-1">${tr('Set up for your child')}</h1>
        </header>
        <ol class="steps" aria-label="${tr('Steps')}">
          ${STEPS().map(
            (s, i) =>
              html`<li
                class="${i === step ? 'on' : i < step ? 'done' : ''}"
                ${i === step ? html`aria-current="step"` : ''}
              >
                ${s}
              </li>`
          )}
        </ol>
        <div class="card">
          <h2>${STEPS()[step]}</h2>
          ${body()}
          <div class="row wizard-nav">
            ${step ? html`<button class="soft-btn" data-act="back">← ${tr('Back')}</button>` : ''}
            ${step < STEPS().length - 1
              ? html`<button class="big-btn go" data-act="next">${tr('Next')} →</button>`
              : html`<button class="big-btn go" data-act="finish">${tr('Finish')}</button>`}
          </div>
        </div>
      </section>`;
    },
    on: {
      ...actions({}),
      field: grownView().on.field,
      check: grownView().on.check,
      next() {
        step++;
        render(true);
      },
      setupArea(id) {
        area = area === id ? '' : id;
        render();
      },
      setupAll() {
        all = !all;
        render();
      },
      back() {
        step--;
        render(true);
      },
      finish() {
        update(s => {
          s.child.setUp = true;
          if (!s.goals.some(e => e.on)) s.goals.forEach(e => (e.on = true));
        });
        location.hash = '#/grown/today';
      }
    }
  };
  return view;
}
