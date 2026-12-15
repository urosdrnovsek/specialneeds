'use strict';
// Reading sequence: the adult ticks the letter–sound links the child has been taught at school
// (Prefs.taught). The short-word course's rotating practice pools then draw only on picture words
// made from those spellings, and every teaching note says which words would still need an adult.
// This app is not a phonics programme: the groups below are an example order, and schools use their
// own. Nothing here judges what the child can read; it only narrows which words are offered.
const ReadingSequence = (() => {
  const GROUPS = [
    ['First letters', ['s', 'a', 't', 'p', 'i', 'n']],
    ['Next letters', ['m', 'd', 'g', 'o', 'c', 'k']],
    ['More letters', ['e', 'u', 'r', 'h', 'b', 'f', 'l']],
    ['Later letters', ['j', 'v', 'w', 'x', 'y', 'z']],
    ['Two letters, one sound', ['sh', 'ch', 'th', 'ck', 'ng', 'll', 'ss', 'ff']]
  ];
  // Short picture words whose picture shows the word itself (no verbs drawn as a character, no
  // made-up words), so a reading task always has a clear meaning check.
  const WORDS =
    'mat map tap pin pan cat cap cup pig bag bed hat sun mug dog log fan net mop pen rug jam bun fig'.split(
      ' '
    );
  const MIN = 4;
  const esc = s => senEscape(String(s ?? ''));
  const taught = () => (typeof Prefs !== 'undefined' ? Prefs.get('taught') || [] : []);
  const tiles = w => readingWord(w)?.tiles || w.split('');
  function missing(word, list = taught()) {
    const known = new Set(list);
    return [...new Set(tiles(word).filter(t => !known.has(t)))];
  }
  function ready(list = taught()) {
    return list.length ? WORDS.filter(w => !missing(w, list).length) : [];
  }
  // Practice pools in the authored formats: single words, three-word picture quilts and two-item lists.
  function pools(list = taught()) {
    const words = ready(list);
    if (words.length < MIN) return null;
    const n = words.length,
      at = i => words[i % n];
    return {
      words,
      pairs: words.map((_, i) => [at(i), at(i + 1), at(i + 2)].join('|')),
      lists: words.map((_, i) => [at(i), at(i + Math.max(1, Math.floor(n / 2)))].join('|'))
    };
  }
  // Items for one practice set, or null to keep the authored set.
  function pool(set) {
    return pools()?.[set] || null;
  }
  // Words in a list of game items that use spellings not yet ticked.
  function untaught(items, list = taught()) {
    if (!list.length) return [];
    const words = [...new Set(items.flatMap(s => String(s).split(/[|>]/)))];
    return words.map(w => [w, missing(w, list)]).filter(([, m]) => m.length);
  }
  // One sentence for teaching notes and the preparation card.
  function summary(items) {
    const list = taught();
    if (!list.length)
      return 'Spellings taught so far are not chosen yet. Choose them under More → Reading sequence; until then, model any spelling that is new.';
    const left = untaught(items, list);
    if (!left.length) return 'Every word here uses only the spellings ticked as taught.';
    return (
      'Not yet ticked as taught: ' +
      left.map(([w, m]) => w + ' (' + m.join(', ') + ')').join('; ') +
      '. Read these with the child or model the new spelling first.'
    );
  }
  // The course's four stages make the teaching pattern explicit.
  const STEPS = [
    ['Show first', 'An adult demonstrates blending and reading, then the child joins in.'],
    [
      'Practise with support',
      'The child reads with help nearby: models, fewer choices, an adult reading new words.'
    ],
    ['A new example', 'The same spellings in a new word, a new print style or a real label.'],
    ['Come back later', 'Revisit on another day and notice which supports are still useful.']
  ];
  function page(app, { hero, bindLinks }) {
    const c = studioPilots.find(c => c.id === 'short-words-v2');
    const render = () => {
      const list = taught(),
        words = ready(list),
        enough = words.length >= MIN;
      app.innerHTML =
        hero(
          'READING SEQUENCE',
          'Letters and sounds taught so far',
          'Tick the letter–sound links this child has been taught. The short-word activities then use only picture words made from them.'
        ) +
        '<section class="ds-panel rs-note"><p><b>Follow the school’s own phonics programme.</b> The groups below are one example order; tick letters in any group. This app is not a phonics programme and does not test reading.</p></section>' +
        '<form class="rs-form" id="rsForm">' +
        GROUPS.map(
          ([title, letters], g) =>
            '<fieldset class="ds-panel rs-group"><legend>' +
            esc(title) +
            '</legend><div class="rs-letters">' +
            letters
              .map(
                l =>
                  '<label class="rs-letter"><input type="checkbox" name="taught" value="' +
                  l +
                  '" ' +
                  (list.includes(l) ? 'checked' : '') +
                  '><span>' +
                  l +
                  '</span></label>'
              )
              .join('') +
            '</div><button type="button" class="secondary rs-all" data-rs-group="' +
            g +
            '">' +
            (letters.every(l => list.includes(l)) ? 'Untick this group' : 'Tick this group') +
            '</button></fieldset>'
        ).join('') +
        '</form><section class="ds-panel rs-result" aria-live="polite"><h2>Words the activities can use</h2>' +
        (list.length
          ? enough
            ? '<p>' +
              words.length +
              ' picture words use only these spellings:</p><p class="rs-words">' +
              words.map(esc).join(' · ') +
              '</p><p class="ds-help">Six short-word activities rotate through these words, four at a time. The other activities keep their own words; their notes say which ones still need an adult.</p>'
            : '<p>' +
              (words.length
                ? 'Only ' +
                  words.length +
                  ' picture word' +
                  (words.length === 1 ? '' : 's') +
                  ' (' +
                  words.map(esc).join(', ') +
                  ') use'
                : 'No picture words use') +
              ' only these spellings. At least ' +
              MIN +
              ' are needed, so the activities keep their usual words and an adult models the new spellings.</p>'
          : '<p>Nothing ticked yet. The activities use their usual words; model any spelling that is new.</p>') +
        '<p><button type="button" class="back" id="rsClear" ' +
        (list.length ? '' : 'disabled') +
        '>Clear all ticks</button></p></section>' +
        '<section class="ds-panel rs-steps"><h2>How the short-word course teaches</h2><ol>' +
        STEPS.map(
          ([title, text], i) =>
            '<li><b>' +
            title +
            '.</b> ' +
            text +
            (c
              ? ' <span class="rs-acts">' +
                c.activities
                  .slice(i * 4, i * 4 + 4)
                  .map(a => esc(a.title))
                  .join(' · ') +
                '</span>'
              : '') +
            '</li>'
        ).join('') +
        '</ol><p class="ds-help">Help stays available at every step. Finishing a game shows practice, not reading on one’s own.</p><p><a class="ds-text-link" href="#course/short-words-v2" data-site-go="#course/short-words-v2">Open “Read short words and connect meaning” →</a></p></section>';
      const form = app.querySelector('#rsForm');
      const save = next => {
        Prefs.set('taught', [...new Set(next)]);
        const y = window.scrollY || 0,
          focus = document.activeElement?.value || document.activeElement?.dataset?.rsGroup;
        render();
        scrollTo(0, y);
        const back =
          app.querySelector('input[value="' + focus + '"]') ||
          app.querySelector('[data-rs-group="' + focus + '"]');
        back?.focus({ preventScroll: true });
      };
      form.onchange = () =>
        save([...form.querySelectorAll('input[name="taught"]:checked')].map(i => i.value));
      form.querySelectorAll('[data-rs-group]').forEach(b => {
        b.onclick = () => {
          const letters = GROUPS[+b.dataset.rsGroup][1],
            all = letters.every(l => list.includes(l));
          save(all ? list.filter(l => !letters.includes(l)) : [...list, ...letters]);
        };
      });
      app.querySelector('#rsClear').onclick = () => save([]);
      bindLinks();
    };
    render();
  }
  return { GROUPS, WORDS, MIN, missing, ready, pools, pool, untaught, summary, STEPS, page };
})();
