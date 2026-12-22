# Testing on real devices

Everything in the automated suites runs in emulated Chromium. That catches a lot, but it cannot tell how the app feels under a finger, with a real screen reader, or on Safari. This checklist takes about an afternoon with three devices.

Items marked *(automated)* are also checked by a test on every push (see "What the tests already check" at the end). Check them on the devices anyway: the tests run in emulated Chromium only.

## Devices
- An iPad (Safari), ideally also in a guided-access / kiosk setting used at school.
- An Android tablet or phone (Chrome).
- A small phone (iPhone SE/mini size or a small Android phone).
- If available: a switch interface that sends Space/Enter, and an eye-gaze or head-pointer setup.

Open the deployed site (or `npm run build` and serve `build/` over HTTPS on the local network).

## 1. First visit
- [ ] The home loads quickly on mobile data; the sticky top bar never covers what you are reading or tapping.
- [ ] "Not sure where to start?" → answer three questions → sensible suggestions appear.
- [ ] Add to Home Screen works; the icon and name look right; it opens full screen. *(automated: manifest, 192/512 px PNG icons and the apple-touch-icon)*

## 2. Playing (repeat on each device)
Pick: *Find my twin* (Notice what belongs together), *Hear It, Find It* (Every way to answer), *Here Around Me* (Find a comfortable pause), *Labels for a mixed-up shop* (Read short words), *Duck's Canal Rescue* and *The Anywhere Adventure Bus*.
- [ ] The pictures to choose from are visible without scrolling (portrait and landscape). *(automated at six screen sizes)*
- [ ] Tapping a picture selects it on the first tap; no accidental double-selection. *(automated with emulated touch)*
- [ ] Dragging works smoothly with a finger: the object lifts, targets show a dashed outline, it snaps in.
- [ ] Tap-then-tap placement works as an alternative to dragging.
- [ ] Wrong answer: the picture fades with ↻; right answer: ✓, pop and stars (none with Reduce movement).
- [ ] "Show me how" points at the right thing and the hand animation is visible.
- [ ] The canal: unloading Duck and the parcel at the landing works by tapping the landing.
- [ ] Nothing scrolls the page sideways; pinch-zoom is still possible. *(automated: no sideways scrolling at six sizes; the viewport allows zoom)*
- [ ] A phone held sideways (also in a stand that cannot turn): five games, the start page and the break card. The game fills most of the height, the buttons on the right are easy to reach, nothing sits under the camera notch or the browser's bars, and dragging works. *(automated: every game at 667×375 and 844×390 in headless Chromium, in all eight languages; notches and browser bars are not simulated)*

## 3. Settings
- [ ] Text size Large and Larger: nothing is cut off; games still fit or scroll sensibly. *(automated for the six games above, and for the play app with a larger root font)*
- [ ] The phone's own text size (Settings → Display/Accessibility → Text size) at its two largest steps: the same as above. The tests only simulate this.
- [ ] High contrast and Dark: text readable; picture cards stay light. *(picture cards automated)*
- [ ] Sound on: tap / right / try again / finish sounds play, volume works, silent switch respected (iPad).
- [ ] Child mode: menus hidden; holding the lock for 2 seconds leaves it; a quick tap does not. *(automated)*
- [ ] Visit goal 3: after three activities "That's today's visit" appears. *(automated with visit goal 2)*
- [ ] Slovenščina: menus, course bar and visit screen switch language. *(menus automated)*
- [ ] Each of the eight languages (sl, en, de, fr, es, ro, sk, hr) in the play app: choose it in the language picker, play two games, open the grown-ups area and the privacy notice; long words fit on buttons and cards at phone width. *(a test translation of every text is played in every game outside English by `tests/i18n-browser.cjs`; the real translations are checked for words running over their box or card or split in the middle, cut-off text and sideways scrolling at 320 and 390 px in headless Chromium, in DejaVu Sans (wider than phone fonts), by `npm run test:i18n:fit` and `npm run test:i18n:words` on every push; not checked on devices, where fonts and hyphenation differ)*
- [ ] With voice on, English, German, French and Spanish speak with an on-device voice for that language, or stay silent with the words on screen if the device has none. *(not automated: depends on the voices installed)*
- [ ] Slovenian, Croatian, Slovak and Romanian never use a computer voice; the voice switches are hidden unless the grown-up has recorded words, and Child settings says why. *(automated with a stubbed local voice for each)*
- [ ] Installed from a language's own page (for example `sl.html`), the app opens in that language. *(the page and install file are automated; the install itself is not)*
- [ ] A native speaker has read each language, including the sentences of the market stall and the puppet show (`src/data/grammar.js`). *(not done yet: the translations are marked for review)*

## 4. Switch and dwell access
- [ ] One switch (automatic scanning): highlight moves through the game's buttons at the chosen speed; the switch selects. *(automated with a keyboard key as the switch)*
- [ ] Two switches: Space moves, Enter selects. *(automated)*
- [ ] Dwell: holding the pointer still selects after the chosen time; moving away cancels. *(selection automated)*

## 4b. Voices and privacy
- [ ] Chrome and Edge (desktop and Android) with voice on: the voice list in Child settings shows only on-device voices; no “Google …” voice in Chrome and no “… Online (Natural)” voice in Edge. *(automated with stubbed voice lists; real browsers' `localService` flags are not)*
- [ ] Safari on iPhone/iPad: on-device voices are listed and speak.
- [ ] A browser with no on-device English voice: the app stays silent and Child settings says why.
- [ ] Clear everything, then open the classic library: no course progress, notes or settings remain. *(automated)*

## 5. Screen readers
VoiceOver (iPad), TalkBack (Android), NVDA or JAWS (Windows):
- [ ] Every picture choice is announced with a name and its pressed state.
- [ ] After a round changes, focus lands somewhere sensible (the heading or the first choice), not at the top of the page.
- [ ] Feedback ("Well done", "Let's try another picture") is announced.
- [ ] The course bar controls (Pause, Finish for now, Continue automatically) are reachable and labelled.
- [ ] The grown-up check (open Repeat this activity for a game that has nothing to practise): the heading, the reason and every button are read; Edit my word list lands on that goal. *(content and focus automated)*
- [ ] At the end of a session, "How did your child take part today?" is read as a group, and each answer is read with its pressed state. *(automated in Chromium)*

## 6. Offline
- [ ] Load the app once online, open one course, then switch on airplane mode.
- [ ] Reload: the app opens; courses and games work; word pictures seen before still show. *(automated: a fresh load with the network off)*

## Recording results
Note device, OS/browser version, the step, what happened and a screenshot. Problems with touch, layout or announcements are the most valuable findings: none of them can be caught by the automated suites.

## What the tests already check

All in emulated Chromium (`npm test` runs them):

- `tests/device-checklist-browser.cjs` (`npm run test:checklist`):
  - the manifest, PNG icons, apple-touch-icon and a viewport that allows pinch zoom;
  - the six games in section 2 at 320×568, 375×667, 667×375, 844×390, 768×1024 and 1024×768, at text size Normal, Large and Larger: the choices fit on one screen, nothing scrolls sideways, no button is off the side and no button's words are cut off;
  - one tap with emulated touch selects exactly one picture;
  - picture cards stay light in Dark, High contrast and both together;
  - one-switch automatic scanning moves on by itself, and the switch selects.
- `tests/play-plus-browser.cjs`: settings and translation, the setup questions, visit goal and visit screen, two-switch scanning, dwell, child mode, phone fit for eight courses, and offline loading through the service worker.
- `tests/next-browser.cjs` (the play app): every game's toolbar stays on screen at phone sizes and with Large targets; a list of games that used to overflow now fits at 1280×720 with Large targets, at 320×568 and at 360×640; with a 130% root font (a stand-in for the phone's text size) no button's words are cut off.
- `tests/sideways-browser.cjs` (the play app on a phone held sideways): for nine steps of every game, the game keeps at least 70% of the height, scrolls down by no more than half of its height, nothing is cut off at the side, and every button is on screen and at least 43 px high.
- `tests/a11y-browser.cjs`: axe checks, names and pressed states of choices, and contrast.

Not covered by any test: how touch feels, Safari and iPadOS, the phone's real text-size setting, real switches and eye gaze, screen readers, sound and the silent switch.
