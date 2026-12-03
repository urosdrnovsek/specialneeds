# Spot & Match: an honest expert review and redesign blueprint

December 2026. Written after replaying every game type (230 game screens on an emulated tablet and phone), the adult pages (home, setup, courses, My practice, settings, picture check) and the code, from the point of view of a professional working with children with special educational needs (speech and language therapist, special-education teacher, occupational therapist, behaviour/ABA-informed practitioner).

## 1. Verdict

The app is now tidy, calm, accessible and mostly logical game by game. It is **not yet something a professional would rely on**, and a parent would struggle to use it with a purpose. The reasons are structural, not cosmetic:

1. **It never speaks.** Children who cannot read (most of the audience) depend on an adult reading every instruction. Phonics games ask the adult to model sounds the app never models.
2. **It has no idea who the child is.** There is no child profile, no goals, no target words and no record of what the child can do, with or without help. "Explored" is the only data.
3. **Help is not a teaching system.** There are five different help buttons. None steps through prompt levels, and none records how much help was needed.
4. **It is a catalogue, not a plan.** It has 30 courses, 297 activities and about ten separately built game engines, organised by diagnosis and by skill at the same time. An adult has to choose; the app never says "today, do these three things".
5. **The stimuli are generic.** Drawn pictures in one house style, no photographs of the child's own things or people, and no link to the symbol set the child's AAC system uses. Generalisation (the main goal for most of these children) is left entirely to the adult.

**Recommendation:** yes, a redesign is necessary to be useful. Do not throw the work away: rebuild **the core** (child, goals, session, one task engine, voice, help and data) and **migrate** the good content (pictures, vocabulary library, the best games) into it. A rebuild of the core is cheaper than patching ten engines that override each other.

## 2. What is good and worth keeping

- **Tone and safety.** No timers, no losing, no scores shown to children, calm colours, honest research limits, no claims of treatment. This is exactly right.
- **Access.** Tap and drag alternatives everywhere, keyboard, one- and two-switch scanning, dwell, child mode lock, reduced motion, high contrast, large text, dark theme, axe-tested pages.
- **Pictures.** 1,136 consistent everyday pictures with categories, plus scene art with grounded, supported objects (contact rules tested).
- **Purposeful games that work.** Duck's Canal Rescue, Tail Detectives, the delivery van, the word quilt, Here Around Me (I spy), the story "what happens next" games, the redesigned attention games (Teddy's requests, remember-the-plan).
- **Away-from-the-screen ideas** in every activity. This is the most clinically valuable text in the app.
- **Local-first storage** with export and restore. Good for children's privacy (GDPR).

## 3. What an expert would find

### A. The child's experience

| Finding | Why it matters |
|---|---|
| No spoken instructions, words, sounds or praise | Pre-readers, children with DLD, autism or intellectual disability cannot use the app without an adult reading everything aloud. Phonics needs accurate phoneme models. |
| Each engine looks and behaves differently: buttons, help labels ("A little help", "A helping hand", "Show me how", "Show me an example", "Picture reminder"), finish flows and layouts | Children with autism and intellectual disability rely on predictability. Every new game teaches a new interface before it teaches the skill. |
| No visual schedule ("first, then") and no sense of how long a visit lasts | Standard practice (TEACCH, visual supports) for reducing anxiety and building on-task behaviour. |
| Weak, generic reinforcement: a star burst, a sentence, optional beeps | Many children need a predictable, preferred reward. No token board, no "earn your favourite game", no choice of reward. |
| Success depends on reading the adult text below the game | In child mode the adult notes are hidden, but the game instructions are still text-only. |
| Many games are still single-tap, three-choice picture questions | Fine as one template. When most activities are the same 3-choice tap, motivation drops and the skill practised is often "choose a picture", not the target. |

### B. The adult's and professional's experience

| Finding | Why it matters |
|---|---|
| No child profile, no goals, no target lists | A therapist works on specific targets ("requests 'more' with symbol", "identifies 10 kitchen objects", "blends CVC with s, a, t, p, i, n"). The app cannot be told any of these. |
| No data except "explored" | Professionals decide by data: correct, independent or with which prompt, over several sessions. Without it they cannot judge progress, choose the next target or report to a team. |
| Too many entry points: Find support, Courses, Free play, My practice, More, support areas by diagnosis, original catalogue, expert review workspace | Parents freeze; professionals cannot find one game quickly. Diagnosis-based navigation is not how goals are set. |
| The same game appears in many courses under different names | Looks like more content than there is; confuses progress. |
| Course order is not a scope and sequence | E.g. reading paths mix spellings the child may not have been taught. There is no way to say "taught so far: s, a, t, p, i, n". |
| Professional and parent pages are mixed (expert review workspace is linked from My practice) | Different audiences need different tools. |

### C. Content and pedagogy

- **Prompting:** there is no errorless-learning option and no most-to-least or least-to-most prompting. Help appears only on request and is not recorded.
- **Mastery and maintenance:** nothing decides when a target is learned, nothing brings learned items back later (spaced review), and there is no interleaving of easy and new items to keep success high.
- **Generalisation:** the same drawn picture is used for "cup" everywhere. Experts want several exemplars: drawings, photographs and the child's own cup.
- **Communication:** the communication course shows pictures but does not model requesting with core vocabulary, and does not connect to the child's AAC symbols or device.
- **Reading:** games assume English phonics. The interface has a Slovenian translation, but reading content, word lists and phonemes are English-only. For a Slovenian audience the reading strand would need its own Slovenian scope and sequence; translating the English one does not work.
- **Attention (ADHD):** the reworked games are better, but "attention training" on screens has weak evidence. The honest value is in routines, visual plans and breaks, so the app should lean into planning tools for real life.

### D. Access and inclusion

- Switch scanning exists but is added on top of each engine; drag-only interactions and dense boards make scanning slow.
- Pictures are not available in an AAC symbol set (for example ARASAAC), so AAC users must translate.
- There is no recorded or synthesised speech except the optional device voice for whole words that was added recently.

### E. Technology

- **Codebase:** about 67 plain script files and 29,000 lines, loaded in a fixed order. They share global state and replace each other's functions ("monkey-patching").
- **Feedback detection:** the newer layers detect right and wrong answers by matching words in feedback messages.
- **Risk:** every cross-game feature (help, feedback, fitting to phones, scanning) is a fragile layer on top of ten engines. Recent bugs came from exactly this: class-name collisions, regexes reading feedback text, and a flaky test.
- **Content:** it is mixed into code, so content changes need a developer and regression tests.

### F. Evidence and safety

- The research pages are honest. There are no claims of treatment. Keep this.
- Nothing has been tested with real children, parents or professionals. The next step must be co-design and a small pilot, not more features.

## 4. Is a total redesign necessary?

**For usefulness, yes for the core, no for the assets.** Polishing individual games will keep improving how it looks, but it will not give an adult a reason to come back daily or a professional a reason to recommend it. That needs four things the current architecture cannot add cleanly:

1. a child with goals,
2. a planned session,
3. voice,
4. help levels with data.

All four have to be the same for every activity.

## 5. The blueprint

### 5.1 Who it is for and its one job

- **Primary user:** a parent or teaching assistant doing a short daily session at home or in class, with a professional (SLT, teacher, OT) who sets the goals.
- **One job:** "Practise this child's current goals for 10 minutes, the same way every day, and show the professional how it is going."
- Diagnosis-based support areas become **guidance pages** (what helps, what to try), not the way into activities.

### 5.2 Core model

```
Child profile ─▶ Goals ─▶ Targets ─▶ Today's session ─▶ Trials (data) ─▶ Progress & next step
   name, age,      e.g.      words,     3–5 activities     response,        graphs, mastery
   access, AAC,  "receptive  letters,   from templates     prompt level,    suggestion,
   reward list    ID kitchen"  photos   + reward           exemplar          export
```

- **Goal library:** about 40 ready goals in plain language, each linked to templates. Professionals can also write their own. Examples:
  - identifies 10 familiar objects;
  - follows a 2-step instruction;
  - sequences a 3-step routine;
  - matches letter to sound for the taught letters;
  - blends CVC words;
  - requests using 'want' plus an object;
  - chooses a calming strategy.
- **Targets** for each goal: the words, letters, pictures or photos to practise, chosen by the adult. Defaults come from the library.

### 5.3 The session (what the child sees)

1. **Visual schedule strip** at the top: the 3–5 activities, then the chosen reward, then "finished".
2. **Token board:** 3–5 tokens fill as the child works. The child picked the reward at the start from their own list (a Free play game, a favourite picture or video clip, an away-from-screen reward).
3. **Interleaving:** about 70% known targets and 30% new, so the child succeeds most of the time.
4. **Same frame every time:** same place for the picture prompt, the choices, the help button and the "next" arrow.
5. **Calm finish:** "All done!" with the reward, then a clear end. A break button is always visible; it pauses with the schedule kept.

### 5.4 Eight activity templates (one engine)

Every template uses the same task schema:
- a stimulus (picture, photo, symbol, word, sound or scene);
- a response type (tap, drag, scan, adult-entered);
- prompt levels;
- a feedback event;
- a data record.

| Template | Skill | Replaces / migrates |
|---|---|---|
| **Find it** (receptive identification, 2–6 choices, field size adjustable) | vocabulary, letters, sounds | vocabulary find, many 3-choice adult/learning games, letter/sound choice games |
| **Match & sort** (identical, non-identical, category, rule switch) | visual discrimination, categories, flexibility | visual matching, sort, quilt, shadows, rule games |
| **Build** (letters to word, parts to whole, puzzle) | spelling, blending, part–whole | word workshop, tiles, round-part robot, world puzzle |
| **Sequence** (2–4 steps, routines, stories, "what happens next") | sequencing, narrative | event routines, story pages, story director, order games |
| **Do it** (put X in/on/under Y, follow 1–3-step instructions in a scene) | instructions, prepositions, functional play | missions, Duck's canal, bridge, picnic, toy bus |
| **Spy / search** (find in a scene by name, by use, by feature) | attention, vocabulary in context | Here Around Me, tail detectives search, room search |
| **Choose & say** (request, comment, choose with core words; AAC-style board) | communication | communication course, choose-my-pause |
| **Calm tools** (breathing picture, movement cards, break choice, now/next) | regulation | calm and movement activities |

**Free play games** (garden, bridge, picnic, Duck's canal, bus) become **reward games** and open-ended play. They are no longer course "activities".

### 5.5 One help and prompting system

- **One help button**, the same everywhere, with prompt levels chosen per child:
  1. **Independent:** no help.
  2. **Gesture:** the correct choice pulses.
  3. **Point:** the hand points to it.
  4. **Model:** the app (or adult) shows the answer, then the child repeats it.
  5. **Full support:** adult-entered or hand-over-hand. Recorded as such.
- **Modes:**
  - **Least-to-most:** help appears after a wrong attempt or on request.
  - **Errorless (most-to-least):** the correct answer is prompted first, then the prompt fades over sessions.
  - Neither mode is timed by default. An optional wait time can be set by the adult.
- **Every trial records the highest prompt used.** This is the single most important data point for professionals.

### 5.6 Feedback and reinforcement

- **Right answer:** a short, consistent animation, praise in voice ("Yes! That's the cup"), and a token.
- **Wrong answer:** a neutral "Let's look again", then the next prompt level. There is never a buzzer.
- **Sounds and praise:** the adult chooses the style (quiet, normal, celebratory), because sensory needs differ.

### 5.7 Voice and language

- **Voice:** human-recorded audio for instructions, praise, every vocabulary word and every phoneme (bundled, offline).
- **Record your own voice:** the parent can record words, the child's name and family names. The audio stays on the device, and the familiar voice helps many children.
- **Text-to-speech:** the device voice is a fallback only.
- **Languages:** decide the target languages first. Each language needs its own recordings, vocabulary list and, for reading, its own phonics sequence. Slovenian reading is not a translation of English reading.

### 5.8 Pictures, photos and symbols

- **Several exemplars** per target: the house drawing, a photograph, an optional AAC symbol (ARASAAC is CC BY-NC-SA; licence check needed) and **the child's own photos** taken in the app.
- **Picture check** becomes part of the profile: known, unknown, or "teach this".
- The hard-to-recognise pictures stay out of games by default (this has started).

### 5.9 Reading strand

- The adult ticks the **taught letters/sounds** (or picks a published sequence such as s a t p i n m d…).
- Every reading game only uses words decodable from the taught set plus listed "tricky words".
- Phonemes are spoken by the app, so pronunciation is accurate.
- Reading data is recorded per letter–sound and per word, with review of older items.

### 5.10 Communication and AAC

- A simple core-word board (want, more, stop, help, go, finished, plus fringe words from the child's targets) is available in every session, so the child can say "help" or "finished" at any time.
- **Modelling mode:** the adult taps the board while talking (aided language input).
- Symbols match the child's AAC set where licensing allows; otherwise the board uses the same pictures as the games.

### 5.11 Data the adult sees (the child never does)

- **Per goal:** a simple chart of independent correct, correct with help (by prompt level) and not yet, across sessions.
- **Suggestions, never automatic:**
  - "3 sessions at 80% or more independent: mark as learned and add a new target?"
  - "Lots of model prompts: try fewer choices?"
- **Generalisation checklist:** "used with the real cup at home?" ticked by the adult, with an optional photo.
- **Export:** a one-page PDF summary for the professional, and CSV.
- **Wording:** keep "not a diagnosis, not a test" on every data page.

### 5.12 Adult app screens

Most adults only use the first three tabs.

1. **Today:** "Ready for Maja's session?" Start button, today's plan, and a change button.
2. **Goals:** the current goals and targets; add from the library or write your own.
3. **Progress:** charts, the generalisation checklist and export.
4. **Library:** all templates, the word pictures, free play and reward games.
5. **Help and guidance:** the support pages by need, the research and limits pages, the device checklist and settings.

### 5.13 Professional mode

- A professional creates a **plan file** (goals, targets, prompt settings, notes) and shares it as a file or QR code. The parent imports it, runs sessions and sends the progress file back.
- It stays local-first. Optional end-to-end-encrypted sync can come later, if ever.
- The current expert review workspace moves here.

### 5.14 Access and sensory

- **Access:** keep everything that exists today. Build scanning into the single engine, so every template supports it in the same way.
- **Sensory profile in the child's profile:**
  - visual density (fewer items, plain backgrounds);
  - sound level;
  - motion.
  - Every template respects all three.

### 5.15 Privacy

- Keep all child data on the device by default, with no accounts.
- Photos and voice recordings never leave the device unless exported.
- Add a clear privacy page for parents and schools (GDPR, children's data).

### 5.16 Technical architecture

- **App:** one modern, modular app (TypeScript, a small component framework such as Preact or Svelte, Vite build), installable offline (PWA).
- **Content as data:** goals, targets, templates, vocabulary, stories and audio manifests in JSON, validated by a schema. Non-developers can then edit content.
- **One task engine:** it renders all eight templates, owns help, feedback, scanning, data events and phone/tablet layout. Nothing detects feedback by matching words.
- **Storage:** the existing AppStorage layer (allowlist, recovery copy), extended to profiles, trials and media (IndexedDB for photos and audio).
- **Tests:** template unit tests, content-validation tests, a small number of end-to-end flows, and accessibility tests.

## 6. What to keep, merge and cut

| Area | Decision |
|---|---|
| Picture library (1,136), scene art, contact rules | **Keep** and add photos and symbols |
| Duck's Canal Rescue, Toy Bus, Marble Machine, Anywhere Bus, Free play games | **Keep** as reward games and "Do it" activities |
| Reading games (56) | **Merge** into Find it / Build / Sequence templates with a taught-letter filter; drop duplicates |
| Visual matching (25 original games) | **Merge** into Match & sort with levels |
| Adult word and sentence games | **Merge** into Find it / Do it with voice and photos |
| Attention games (20) | **Keep** the planning and routine ideas as real-life plan tools; merge the matching ones |
| Calm and movement (20) | **Keep** as Calm tools, available in every session |
| Diagnosis-based support pathways | **Turn into guidance pages**, not activity lists |
| "All original games" catalogue | **Cut** from the parent app (professional library only) |
| Away-from-screen ideas | **Keep and promote** into the generalisation checklist |

## 7. Roadmap

Effort is a rough guide for one experienced developer plus part-time content and clinical input.

| Phase | Outcome | Rough effort |
|---|---|---|
| 0. Decide and co-design | Target users, languages, 10–15 starter goals, voice plan; interviews with 3–5 professionals and 5 families; paper prototypes of the session and the Today screen | 2–3 weeks |
| 1. Core | New app shell; child profile; goals and targets; session with schedule and tokens; one task engine with Find it, Match & sort and Sequence; help levels and trial data; recorded voice for one language; progress chart | 8–10 weeks |
| 2. Content migration | Build, Do it, Spy and Calm templates; migrate the best existing games and the picture library; photo capture; record-your-own-voice | 6–8 weeks |
| 3. Reading and communication | Taught-letter reading strand with phoneme audio; core-word board and modelling mode | 4–6 weeks |
| 4. Professional mode | Plan and progress files, PDF export, review workspace | 3–4 weeks |
| 5. Pilot | 8–12 families with 2–3 professionals for 6 weeks; measure use, adult-rated usefulness, goal progress with prompt levels; fix and iterate | 6–8 weeks |

## 8. How to know it is working

- **Usage:** do adults run three or more sessions a week without being reminded?
- **Professionals:** do they set goals in it, and read the progress export?
- **Children:** does the share of independent correct responses rise over sessions, with prompt levels falling, on the goals set? Report this as observed practice data, not as proof of treatment effect.
- **Generalisation:** do adults tick real-life use of targets?
- **Comfort:** do children ask for it, and do sessions end calmly?

## 9. If a full redesign is not possible now: ten changes inside the current app

1. **Voice:** speak every instruction and target word with the device voice, with an adult on/off switch. Start with recorded audio for the most-used courses.
2. **One help button** with the same name everywhere, stepping highlight → point → show, and recording the level used.
3. **Today's plan:** a "Today" button on home that builds a 3-activity session from the setup answers, with a schedule strip and a reward choice at the end.
4. **A token board** in course play: 3 tokens, then the chosen Free play game.
5. **Child name and photos:** the child's name in prompts, plus the option to replace a target picture with a photo taken on the device.
6. **Taught-letters setting** for the reading paths; hide games whose words use untaught letters.
7. **Hide the professional tools from parents:** the expert review workspace, the original catalogue and duplicate course placements.
8. **Simple progress per course:** activities finished independently versus with help, kept away from the child.
9. **Same labels and positions** for help, pause, finish and next across every engine.
10. **Run a small pilot** with 5 families and 2 professionals before adding more games.
