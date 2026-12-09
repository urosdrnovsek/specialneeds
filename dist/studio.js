'use strict';
const Studio = (() => {
  const esc = senEscape,
    stages = ['Explore together', 'Practise with support', 'Try new examples', 'Use and revisit'];
  let token = 0,
    timer = null;
  const old = {
    title: skillTitle,
    art: skillArt,
    launch: skillLaunch,
    course: skillCourse,
    nav: skillNav,
    restore: skillRestoreRoute
  };
  const registry = () =>
    learningSkills.flatMap(s => s.courses.map(c => ({ ...c, skillId: s.id, skillTitle: s.title })));
  for (const c of studioPilots) {
    for (const a of c.activities) {
      if (a.key === 'build-word') a.key = readingGames.find(g => g.mode === 'spell').id;
      if (a.engine === 'vocabulary' && !vocabularyCategories.has(a.category))
        throw Error('Unknown pilot vocabulary category: ' + a.category);
    }
    skillGet(c.skill).courses.push(c);
  }
  for (const section of parentSupportSections) {
    const related =
      section.id === 'dyslexia'
        ? ['short-words-v2', 'messages-actions-v2']
        : section.id === 'attention'
          ? ['messages-actions-v2']
          : ['language', 'autism', 'development', 'speech', 'motor'].includes(section.id)
            ? ['everyday-words-v2']
            : [];
    section.courses = [...new Set([...related, ...section.courses])];
    if (section.id === 'language')
      section.activities = [
        ['everyday-words-v2', 2],
        ['everyday-words-v2', 11]
      ];
  }
  function go(hash) {
    readingCancel();
    StudioMissions.dispose();
    token++;
    clearTimeout(timer);
    AppRouter.go(hash);
  }
  function nav() {
    old.nav();
    let n = document.getElementById('studioNav');
    if (!n) {
      n = document.createElement('nav');
      n.id = 'studioNav';
      n.setAttribute('aria-label', 'Main navigation');
      document.querySelector('header').append(n);
    }
    // Five places: support, courses, free play, my practice and "More" (research, word pictures,
    // picture check, settings, setup and the professional pages).
    n.innerHTML = [
      ['#support', 'nav.support'],
      ['#courses', 'nav.courses'],
      ['?library=playroom', 'nav.free'],
      ['#practice', 'nav.practice'],
      ['#more', 'nav.more']
    ]
      .map(([href, key]) => '<a href="' + href + '">' + I18n.t(key) + '</a>')
      .join('');
    const active =
      /^#(research|review|device|more|settings|setup|picture-check|spellings|vocabulary|pictures)/.test(
        location.hash
      )
        ? '#more'
        : location.hash.startsWith('#practice')
          ? '#practice'
          : /^#(?:course|activity)/.test(location.hash)
            ? '#courses'
            : '#support';
    n.querySelectorAll('a').forEach(a => {
      const href = a.getAttribute('href');
      if (href === active) a.setAttribute('aria-current', 'page');
      if (!href.startsWith('#')) return; // free play is a separate page load
      a.onclick = e => {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        go(href);
      };
    });
    document.body.classList.add('studio');
    const brand = document.querySelector('#brand');
    if (!brand.dataset.studioBrand) {
      brand.innerHTML =
        '<span class="studio-brand-mark" aria-hidden="true"></span><span>Spot &amp; Match<small>Small steps. Shared discoveries.</small></span>';
      brand.dataset.studioBrand = 'true';
    }
    document.querySelector('#brand').onclick = e => {
      e.preventDefault();
      go('#support');
    };
  }
  function heading(label, title, copy) {
    return (
      '<section class="studio-hero"><span class="eyebrow">' +
      label +
      '</span><h1>' +
      esc(title) +
      '</h1><p>' +
      esc(copy) +
      '</p></section>'
    );
  }
  function bind() {
    nav();
    app.querySelectorAll('[data-studio-activity]').forEach(
      a =>
        (a.onclick = e => {
          if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
          e.preventDefault();
          const [id, index] = a.dataset.studioActivity.split(':');
          skillLaunch(id, +index);
        })
    );
    app.querySelectorAll('[data-studio-course]').forEach(
      a =>
        (a.onclick = e => {
          if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
          e.preventDefault();
          skillCourse(a.dataset.studioCourse);
        })
    );
    app.querySelectorAll('[data-studio-go]').forEach(
      a =>
        (a.onclick = e => {
          if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
          e.preventDefault();
          go(a.getAttribute('href'));
        })
    );
  }
  function card(c) {
    return StudioDesign.card(c, { esc, art: skillArt });
  }
  function courses() {
    skillContext = null;
    const p = new URLSearchParams(location.hash.split('?')[1] || ''),
      query = p.get('q') || '',
      skill = p.get('skill') || '';
    app.innerHTML =
      heading(
        'COURSES',
        'Choose a useful learning goal',
        'Short sessions, clear purposes and support you can adapt.'
      ) +
      '<form id="studioSearch" role="search"><label>Search courses<input value="' +
      esc(query) +
      '" placeholder="Words, attention or communication"></label><label>Skill<select><option value="">All skills</option>' +
      learningSkills
        .map(
          s =>
            '<option value="' +
            s.id +
            '" ' +
            (skill === s.id ? 'selected' : '') +
            '>' +
            esc(s.title) +
            '</option>'
        )
        .join('') +
      '</select></label><button class="primary">Find courses</button></form><p id="studioCount" role="status"></p><div class="studio-grid" id="studioResults"></div>';
    const found = registry()
      .filter(c => !c.mergedInto && (!skill || c.skillId === skill) && StudioDesign.courseMatches(c, query))
      .sort(
        (a, b) =>
          (query ? StudioDesign.courseScore(b, query) - StudioDesign.courseScore(a, query) : 0) ||
          Number(!!(b.pilot || b.path)) - Number(!!(a.pilot || a.path))
      );
    app.querySelector('#studioCount').textContent = found.length + ' courses';
    const results = app.querySelector('#studioResults');
    const chips =
      '<nav class="ds-course-chips" aria-label="Filter by skill"><a href="#courses"' +
      (!skill ? ' aria-current="true"' : '') +
      '>All</a>' +
      learningSkills
        .map(
          s =>
            '<a href="#courses?skill=' +
            s.id +
            '"' +
            (skill === s.id ? ' aria-current="true"' : '') +
            '>' +
            esc(s.title) +
            '</a>'
        )
        .join('') +
      '</nav>';
    app.querySelector('#studioSearch').insertAdjacentHTML('afterend', chips);
    app.querySelectorAll('.ds-course-chips a').forEach(
      a =>
        (a.onclick = e => {
          if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
          e.preventDefault();
          go(a.getAttribute('href'));
        })
    );
    // Suggested searches in everyday classroom words, and close alternatives when nothing matches.
    const suggestions = [
      'understand instructions',
      'read short words',
      'communicate a choice',
      'new words',
      'attention',
      'calm'
    ];
    app
      .querySelector('#studioSearch')
      .insertAdjacentHTML(
        'afterend',
        '<p class="ds-search-suggest"><span>Try:</span> ' +
          suggestions
            .map(t => '<a href="#courses?q=' + encodeURIComponent(t) + '">' + esc(t) + '</a>')
            .join('') +
          '</p>'
      );
    app.querySelectorAll('.ds-search-suggest a').forEach(
      a =>
        (a.onclick = e => {
          if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
          e.preventDefault();
          go(a.getAttribute('href'));
        })
    );
    if (!found.length) {
      const close = query
        ? registry()
            .filter(c => !c.mergedInto && (!skill || c.skillId === skill))
            .map(c => [c, StudioDesign.courseScore(c, query)])
            .filter(([, score]) => score > 0 && score < 1)
            .sort((a, b) => b[1] - a[1] || Number(!!b[0].pilot) - Number(!!a[0].pilot))
            .slice(0, 6)
            .map(([c]) => c)
        : [];
      app.querySelector('#studioCount').textContent = close.length
        ? 'No exact match. ' + close.length + ' related courses.'
        : '0 courses';
      results.innerHTML = close.length
        ? '<p class="ds-search-none">No course matches every word of “' +
          esc(query) +
          '”. These courses share some of it:</p>' +
          close.map(card).join('')
        : '<p>No courses match. Try one of the suggestions above, or all skills.</p>';
    } else if (!query && !skill) {
      results.classList.remove('studio-grid');
      results.innerHTML = learningSkills
        .map(s => {
          const list = found.filter(c => c.skillId === s.id);
          return list.length
            ? '<section class="ds-course-group" aria-labelledby="ds-group-' +
                s.id +
                '"><header><h2 id="ds-group-' +
                s.id +
                '">' +
                esc(s.title) +
                '</h2><span>' +
                list.length +
                (list.length === 1 ? ' course' : ' courses') +
                '</span></header><div class="studio-grid">' +
                list.map(card).join('') +
                '</div></section>'
            : '';
        })
        .join('');
    } else results.innerHTML = found.map(card).join('');
    app.querySelector('#studioSearch select').onchange = () =>
      app.querySelector('#studioSearch').requestSubmit();
    app.querySelector('form').onsubmit = e => {
      e.preventDefault();
      go(
        '#courses?q=' +
          encodeURIComponent(app.querySelector('input').value) +
          '&skill=' +
          encodeURIComponent(app.querySelector('select').value)
      );
    };
    bind();
  }
  function device() {
    skillContext = null;
    StudioDevice.render({ app, esc, heading, bind, registry });
  }
  function practice() {
    skillContext = null;
    let recent = null;
    try {
      recent = JSON.parse(AppStorage.getItem('spotmatch-last-course-v1') || 'null');
    } catch {}
    app.innerHTML =
      heading(
        'MY PRACTICE',
        'Return to a useful activity',
        'Notes stay in this browser. Explored activities are not mastery scores.'
      ) +
      '<p><a href="#review" data-studio-go>Expert review workspace →</a> · <a href="#device" data-studio-go>Device data &amp; backup →</a></p><div class="studio-grid">' +
      (registry()
        .filter(c => skillNotes[c.id] || recent?.courseId === c.id)
        .map(card)
        .join('') || '<p>Start a course. Explored activities will appear here.</p>') +
      '</div><button id="studioExport" class="secondary">Export local practice</button><label>Import practice file<input id="studioImport" type="file" accept="application/json"></label><p id="studioImportStatus" role="status"></p>';
    app.querySelector('#studioExport').onclick = () => {
      const url = URL.createObjectURL(
          new Blob([JSON.stringify(StudioCore.pack(skillNotes, registry()))], { type: 'application/json' })
        ),
        a = document.createElement('a');
      a.href = url;
      a.download = 'spot-match-practice.json';
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    };
    app.querySelector('#studioImport').onchange = async e => {
      try {
        const file = e.target.files[0];
        if (!file || file.size > 1000000) throw Error('Choose a practice file below 1 MB.');
        const data = JSON.parse(await file.text());
        const result = StudioCore.unpack(data, registry(), skillNotes);
        AppStorage.setItem('spotmatch-practice-backup-v1', JSON.stringify(skillNotes));
        AppStorage.setItem('spotmatch-course-notes-v1', JSON.stringify(result.notes));
        skillNotes = result.notes;
        app.querySelector('#studioImportStatus').textContent =
          (AppStorage.status().persistent
            ? 'Practice merged; existing notes were backed up in this browser.'
            : 'Practice merged for this visit. Export before closing; saving is unavailable.') +
          (result.skipped
            ? ' ' + result.skipped + ' course versions did not match and were left unchanged.'
            : '');
      } catch (error) {
        app.querySelector('#studioImportStatus').textContent = error.message;
      }
    };
    if (typeof SitePlus !== 'undefined') SitePlus.decoratePractice({ registry, go });
    bind();
  }
  function review() {
    skillContext = null;
    StudioReview.render({ app, esc, heading, bind });
  }
  function research() {
    skillContext = null;
    StudioResearchView.render({ app, esc, data: studioResearch, heading, bind, go, sources: readingSources });
  }
  function support() {
    StudioDesign.home({ app, esc, registry, bind, go });
    if (typeof SitePlus !== 'undefined') SitePlus.decorateHome({ registry, go });
  }
  const supportDetail = parentSupportDetail;
  parentSupportDetail = id => {
    supportDetail(id);
    const head = app.querySelector('.support-detail-head');
    if (!head) return;
    const research = app.querySelector('.parent-research');
    if (research) research.id = 'studioSupportResearch';
    const jump = document.createElement('nav');
    jump.className = 'studio-support-jump';
    jump.setAttribute('aria-label', 'On this support page');
    jump.innerHTML =
      '<a href="#supportGames">Try a game</a><a href="#supportCourses">Find a course</a><a href="#studioSupportResearch">Research & adaptations</a>';
    head.after(jump);
    jump.querySelectorAll('a').forEach(
      a =>
        (a.onclick = e => {
          e.preventDefault();
          const target = app.querySelector(a.getAttribute('href'));
          if (target) {
            if (target.tagName === 'DETAILS') target.open = true;
            target.setAttribute('tabindex', '-1');
            target.scrollIntoView({ block: 'start' });
            target.focus({ preventScroll: true });
          }
        })
    );
  };
  skillHome = () => {
    skillWriteRoute('skills');
    support();
  };
  const explored = skillExplored;
  skillExplored = (a, id, index) =>
    a.version
      ? skillNotes[id]?.activityVersions?.[a.id] === a.version && !!skillNotes[id]?.activities?.[index]
      : explored(a, id, index);
  skillTitle = a => (a.engine === 'offline' || a.engine === 'mission' ? a.title : a.title || old.title(a));
  skillArt = a =>
    a.engine === 'mission'
      ? StudioMissions.cover(a.key)
      : a.engine === 'offline'
        ? readingPicture('bag')
        : old.art(a);
  skillNav = nav;
  skillCourse = id => {
    StudioMissions.dispose();
    token++;
    clearTimeout(timer);
    old.course(id);
    const c = skillCourseGet(id).course;
    if (c.pilot || c.stages) {
      const section = app.querySelector('.skill-course-activities');
      section.innerHTML =
        (c.pilot
          ? '<p class="studio-notice">Curriculum draft · Educator review pending. Adult support is needed. Try one to three activities for a short visit.</p><p><b>Start with:</b> ' +
            esc(c.entry) +
            '</p>'
          : '<p class="studio-notice">A grown-up joins in. Try one to three activities for a short visit; stages can be entered in any order.</p>') +
        StudioDesign.stages(c, esc);
      section
        .querySelectorAll('button')
        .forEach(b => (b.onclick = () => StudioVisits.prep(id, +b.dataset.pilotActivity, b)));
    }
    // Where to go next (Resume / Next not yet finished / Repeat) and, after a session, a short review.
    const hero = app.querySelector('.skill-course-hero') || app.querySelector('h1');
    const p = StudioVisits.plan(id);
    if (hero && p && (p.completed || p.started)) {
      const where = document.createElement('section');
      where.className = 'sv-where';
      where.setAttribute('aria-label', 'Where to go next');
      where.innerHTML =
        '<p class="sv-count">' +
        esc(StudioVisits.counts(p)) +
        '</p>' +
        StudioVisits.actions(id) +
        StudioVisits.review(id);
      hero.after(where);
      StudioVisits.bindActions(where);
      StudioVisits.bindReview(where, id);
    }
    StudioDesign.polishCourse(c, esc);
    if (typeof SitePlus !== 'undefined') SitePlus.decorateCourse(c);
    if (c.pilot) {
      const link = document.createElement('p');
      link.innerHTML =
        '<a data-studio-go href="#review?course=' + esc(c.id) + '">Review this course’s teaching notes →</a>';
      app.append(link);
    }
    bind();
  };
  function offline(id, index) {
    const c = skillCourseGet(id).course,
      a = c.activities[index],
      instance = ++token;
    let paused = false,
      completed = false,
      pending = null;
    skillContext = { skillId: c.skill, courseId: id, index };
    skillWriteRoute('activity', id, index);
    const render = () => {
      app.innerHTML =
        '<section class="studio-offline"><button id="studioBack" class="back">← Back to course</button><span>' +
        (index + 1) +
        ' / ' +
        c.activities.length +
        ' · Together away from the screen</span><h1>' +
        esc(a.title) +
        '</h1><div class="studio-offline-art">' +
        (a.pictures || ['bag', 'cup'])
          .map(id => '<figure>' + readingPicture(id) + '<figcaption>' + esc(id) + '</figcaption></figure>')
          .join('') +
        '</div><h2>' +
        esc(a.invitation) +
        '</h2><p><b>We are practising:</b> ' +
        esc(a.purpose) +
        '</p><p><b>Try it together:</b> ' +
        esc(a.adultModel) +
        '</p><details><summary>Adapt it for this child</summary>' +
        a.adaptations.map(x => '<p>' + esc(x) + '</p>').join('') +
        '</details><p><b>Then in everyday life:</b> ' +
        esc(a.transfer) +
        '</p><button id="studioPause" class="secondary">' +
        (paused ? 'Resume' : 'Pause') +
        '</button><button id="studioTried" class="primary" ' +
        (paused || completed ? 'disabled' : '') +
        '>We tried this together</button><p role="status">' +
        (paused ? 'Paused. Take your time.' : 'Shared practice, not a correct-answer score.') +
        '</p></section>';
      app.querySelector('#studioBack').onclick = () => skillCourse(id);
      app.querySelector('#studioPause').onclick = () => {
        paused = !paused;
        clearTimeout(timer);
        if (!paused && completed && CourseFlow.enabled && pending) timer = setTimeout(pending, 1100);
        render();
        if (completed && !CourseFlow.enabled && pending) {
          const b = document.createElement('button');
          b.id = 'studioOfflineContinue';
          b.className = 'primary';
          b.textContent = 'Continue';
          b.disabled = paused;
          b.onclick = pending;
          app.append(b);
        }
      };
      app.querySelector('#studioTried').onclick = () => {
        if (paused || completed || instance !== token) return;
        completed = true;
        skillNotes[id] ??= {};
        skillNotes[id].activities ??= {};
        skillNotes[id].activities[index] = true;
        skillSave();
        StudioVisits.completed(id, index);
        app.querySelector('#studioTried').disabled = true;
        app.querySelector('[role=status]').textContent = 'Thanks for exploring together.';
        const next = () => {
          if (instance !== token) return;
          if (index + 1 < c.activities.length) {
            if (CourseFlow.enabled) UpNext.finished(id, index);
            skillLaunch(id, index + 1);
          } else skillCourse(id);
        };
        pending = next;
        if (CourseFlow.enabled) timer = setTimeout(next, 1100);
        else {
          const b = document.createElement('button');
          b.textContent = 'Continue';
          b.id = 'studioOfflineContinue';
          b.className = 'primary';
          b.onclick = next;
          app.append(b);
        }
      };
      nav();
    };
    render();
  }
  skillLaunch = (id, index) => {
    StudioMissions.dispose();
    if (CourseFlow.paused) CourseFlow.setPaused(false);
    const c = skillCourseGet(id).course,
      a = c.activities[index];
    token++;
    clearTimeout(timer);
    try {
      AppStorage.setItem('spotmatch-last-course-v1', JSON.stringify({ courseId: id, index }));
    } catch {}
    if (a.engine === 'offline') {
      offline(id, index);
      return;
    }
    if (a.engine === 'mission') {
      StudioMissions.start(id, index, a.key);
      return;
    }
    old.launch(id, index);
    if (c.pilot) {
      const note = document.createElement('section');
      note.className = 'wq-support';
      note.id = 'studioPurpose';
      note.innerHTML =
        '<h2>Why this activity?</h2><p>We are practising: ' +
        esc(a.purpose) +
        '</p><p>May be useful when: ' +
        esc(c.need) +
        '</p><details><summary>Adult model and adaptations</summary><p>' +
        esc(a.adultModel) +
        '</p>' +
        StudioContent.teachingNote(a) +
        a.adaptations.map(x => '<p>' + esc(x) + '</p>').join('') +
        '<p>This sequence has not been evaluated as an intervention.</p></details>';
      app.append(note);
    }
    nav();
  };
  const supportFinish = senFinish;
  senFinish = (...args) => {
    if (skillContext && skillContext.index !== null) {
      const a = skillCourseGet(skillContext.courseId).course.activities[skillContext.index];
      if (
        a.engine === 'support' &&
        a.version &&
        senState?.done &&
        senState.key === a.key &&
        senState.index === a.index
      ) {
        skillNotes[skillContext.courseId] ??= {};
        skillNotes[skillContext.courseId].activityVersions ??= {};
        skillNotes[skillContext.courseId].activityVersions[a.id] = a.version;
        skillSave();
      }
    }
    return supportFinish(...args);
  };
  const decorate = skillDecorate;
  skillDecorate = () => {
    decorate();
    if (!skillContext || skillContext.index === null || app.querySelector('#studioPurpose')) return;
    const c = skillCourseGet(skillContext.courseId).course;
    if (!c.pilot || !app.querySelector('.reading-play,.vocabulary-play')) return;
    const a = c.activities[skillContext.index],
      n = document.createElement('section');
    n.id = 'studioPurpose';
    n.className = 'wq-support';
    n.innerHTML =
      '<h2>Why this activity?</h2><p>' +
      esc(a.purpose) +
      '</p><details><summary>Model and adapt</summary><p>' +
      esc(a.adultModel) +
      '</p>' +
      StudioContent.teachingNote(a) +
      a.adaptations.map(x => '<p>' + esc(x) + '</p>').join('') +
      '</details>';
    app.append(n);
  };
  const renderVocabulary = vocabularyRender;
  vocabularyRender = () => {
    renderVocabulary();
    if (!skillContext || skillContext.index === null) return;
    const c = skillCourseGet(skillContext.courseId).course,
      a = c.activities[skillContext.index];
    if (!c.pilot) return;
    const h = app.querySelector('.vocabulary-play h1'),
      e = app.querySelector('.vocabulary-play .eyebrow');
    if (h) h.textContent = a.title;
    if (e) e.textContent = 'Picture meanings · An adult joins in';
  };
  const startVocabulary = vocabularyStart;
  vocabularyStart = (...args) => {
    startVocabulary(...args);
    const a =
      skillContext && skillContext.index !== null
        ? skillCourseGet(skillContext.courseId).course.activities[skillContext.index]
        : null;
    if (a?.id === 'A05') {
      vocabularyState.groups = [
        { category: '004', label: 'Animal hotel', ids: ['puppy', 'kitten'] },
        { category: '004', label: 'Object store', ids: ['cup', 'spoon'] }
      ];
      vocabularyState.sortCards = ['cup', 'puppy', 'spoon', 'kitten'];
      vocabularyState.sorted = {};
      vocabularyState.names = false;
      vocabularyRender();
    }
    if (a?.id === 'A06') {
      vocabularyState.collected = vocabularyState.collection.slice(0, 2);
      vocabularyState.names = false;
      vocabularyRender();
    }
    if (a?.id === 'A10') {
      vocabularyState.collection = vocabularyState.collection.slice(0, 2);
      vocabularyState.names = false;
      vocabularyRender();
    }
  };
  function route() {
    StudioMissions.dispose();
    token++;
    clearTimeout(timer);
    readingCancel();
    const hash = location.hash;
    if (hash === '#support' || hash === '#skills' || !hash) support();
    else if (hash.startsWith('#courses')) courses();
    else if (hash.startsWith('#practice')) practice();
    else if (hash.startsWith('#research')) research();
    else if (hash.startsWith('#review')) review();
    else if (hash.startsWith('#device')) device();
    else if (/^#(more|settings|setup|picture-check|spellings)(?:[/?]|$)/.test(hash)) {
      skillContext = null;
      SitePlus.page(hash.slice(1).split(/[/?]/)[0], { bind, go });
      nav();
    } else {
      if (!old.restore()) {
        skillContext = null;
        app.innerHTML =
          heading(
            'LET’S FIND ANOTHER WAY',
            'This page is not available',
            'The link may be old or incomplete. Your saved practice is still here.'
          ) +
          '<p><a href="#support" data-studio-go>Find support →</a> · <a href="#courses" data-studio-go>Browse courses →</a> · <a href="#practice" data-studio-go>My practice →</a></p>';
        bind();
      } else nav();
    }
  }
  skillRestoreRoute = () => {
    if (
      /^#(courses|research|practice|review|device|more|settings|setup|picture-check|spellings)([/?]|$)/.test(
        location.hash
      ) ||
      location.hash === '#support'
    ) {
      route();
      return true;
    }
    return old.restore();
  };
  StudioDevice.mountNotice();
  AppRouter.setResolver(() => {
    const view = AppRouter.libraryView();
    if (view) {
      // Optional legacy libraries (?library=full / ?library=playroom) stay reachable for free play.
      prLibraryMode = view === 'full';
      skillFreePlay = view === 'playroom';
      skillContext = null;
      libraryHome(); // the library renders its own navigation
      return;
    }
    prLibraryMode = false;
    skillFreePlay = false;
    route();
  });
  nav();
  // AppRouter.start() runs at the end of site-plus.js, once every layer has loaded.
  // Fallback for pages without site-plus.js: start once every parser-inserted script has run.
  addEventListener('DOMContentLoaded', () => AppRouter.started || AppRouter.start());
  return { registry, route, go };
})();
