# Blueprint implementation status — 14 November 2026

This is the first integrated implementation, not full sign-off against every blueprint requirement.

## Implemented

- Four navigation destinations with responsive styling: Find support, Courses, Research, My practice.
- Searchable/filterable access to 46 courses, preserving existing course and activity routes.
- Three versioned pilot courses, four stages each and 16 placements each: 33 interactive placements and 15 explicitly labelled offline/shared activities. No claim of 48 new games.
- Individual purposes, adult models, adaptations, entry knowledge and transfer ideas. Pilot curriculum is labelled as awaiting educator review.
- Local practice viewing and export/import, accepted-field validation and backup before import.
- Research browsing/search, review-depth/study-type filters, source links, correction flags and credential provenance. Fifteen journal candidates, 30 article references; 30 abstract-read draft summaries. Independent review is pending; candidate journals are not labelled verified.
- Existing input, progression and saved progress retained through adapters. Offline activities record shared participation, cancel delayed transitions on navigation and support pause/manual pacing.
- Structured curriculum and research validation, including duplicate identifiers, required teaching fields and source links.

## Verification performed

- Syntax/content checks passed.
- Studio DOM integration tests: all 48 placements open, all four stages display, searches/routes/research/practice operate.
- Fresh deep links: an offline and an interactive pilot activity load directly.
- Offline pause, exit cancellation, saved practice, correction visibility and review-depth filtering passed in automatic and manual modes.
- Existing reading suite passed: 56 reading games/190 challenges, 480 new-word-game rounds per pacing mode, drag-handler and pause/stale-event regressions.
- Parent-home DOM navigation passed.
- Art inventory and contact suite passed: 34,845 uses, 11,801 inline SVG variations, 1,136 object illustrations and 219 contact/pose cases.

## Still outstanding

- Independent educator review of the pilot curriculum and qualified editorial review of research notes.
- Complete journal credential verification and independent editorial review of the 30 abstract-based summaries.
- Actual browser layout, keyboard-focus and physical touch/device sign-off. Managed Sites requires its supported browser workflow; no callable cua_repl/browser tool was available. DOM tests are not browser/device tests.
- Full migration of legacy global scripts into the proposed module architecture and player interface. Since December 2026 all 69 classic scripts have their source in `src/classic/` and are built into `dist/` by `scripts/build-classic.cjs` (`npm run check` fails if `dist/` is out of date). Six are ES modules (storage, router, up-next and the three studio cores); the other 63 are still classic scripts that share globals in `classic.html` order.
- Storage export now covers the whole app (December 2026): the classic device backup includes the play app's profile, practice, photos and recordings, and the play app's copy can be restored on either side. Research filters and scheduled source checks are implemented. Not yet tested with real quota limits or private browsing on devices.
- Adult/child usability sessions, new photographic generalisation assets, fuller content sets and any further new mechanics needed after those reviews.

Do not describe this as all blueprint work finished or all device tests passed. The owner-private app exposes curriculum and research draft statuses explicitly.

## Follow-up implementation — 14 November

- Research now has 30 actual-abstract-based summaries with sources, corrected citations and explicit draft status. Twelve sources have publisher/API-reported open-access metadata; unverified language, age and access remain unknown. Full abstracts are retained only as internal provenance and are not deployed.
- Research filters include topic, year, participant age, teaching language, access, study design and review depth; filter URLs survive article navigation. Journal pages display metric year/source and indexing provenance. Original sources, corrections and legitimate full-text links are available.
- Version 2 practice export uses stable activity IDs and curriculum versions. Import accepts legacy files, merges achievements without erasing current notes, retains structured supports, backs up first and skips incompatible course versions. Pure core logic has an ES module entry point for gradual migration.
- Weekly research maintenance workflow produces a report for editors; it does not change approvals automatically. A first network run checked 53 source links: zero confirmed missing links and 30 unconfirmed responses (including protected publisher pages). Unconfirmed responses are not treated as valid or broken.
- Corrected pilot content that previously fell back to the Living Room vocabulary set: animal/object sorting, a missing-item board and a two-item kitchen errand. The picture recipe explicitly uses adult-read instructions.
- New tests cover stable-ID imports after reordering, version mismatch, merging, legacy input, all research filters, URL restoration, provenance, route cancellation and prereading content. Existing reading, parent navigation and contact tests pass.
- Browser/device testing remains unavailable under the current Sites preview requirements. Independent human curriculum/research review and broader usability sessions remain outstanding.

## Three interactive missions

Three previously offline placements are now new interactive game systems: Tool workshop (object functions), In/on/beside (spatial language) and The parcel road (a visible reading/delivery plan). Each has four challenges, direct tap/drag/keyboard actions, visible consequences, retry, pause, automatic/manual progression and specific adult adaptations. Longer courses are now linked within relevant support sections, and language support offers a direct workshop entry point.

Progress remains scoped: prior offline participation is retained but is not treated as completion of a new game. Updated courses use version3 and new stable activity IDs; versioned import/export recognises the new games explicitly.

Validation: all12 challenges through tap and drag descriptors in both pacing modes (48 rounds), wrong-move retention, connected-road navigation, actual loading/unloading, visible delivered parcels, stale input/timer guards, old-pause reset and progress-version checks. Sixteen new scene states were rasterised and statically reviewed; surface/floor contact and in-box occlusion have regression assertions. Full art inventory adds17 mission illustrations:34,862 uses and11,815 distinct inline SVGs; all1,136 object pictures remain. Existing reading and parent-navigation checks pass. Actual browser/device gestures and layout remain unverified.

## Room search, property descriptions and shared adventures

Two additional interactive activities now occupy previously offline placements: Room search (Everyday words activity12) and the lost-property desk (Messages activity8). Room search requires opening a compartment and actually retrieving the requested picture, with the noun deliberately revisited in a new setting. Lost property uses two-word labels, four picture cards and retained returns to two lockers. Print cues, optional names, models, tap/drag, pause and pacing are available.

The existing Anywhere Adventure Bus and Toy Bus Repair Shop are now reused within Everyday words activities2 and8, with course-specific teaching notes. These placements are not new game engines. The pilot mix is33 interactive placements and15 shared offline activities. Old offline participation does not automatically complete new content; stable IDs and authored versions scope progress, including the reused games.

New tests cover32 round completions across both tap/drag descriptors and automatic/manual pacing, wrong returns, door/retrieval sequencing, model/name/display changes, stale callbacks, pause, the reused games and versioned completion. Twenty-one scene/prop states were rasterised and statically reviewed. The expanded illustration inventory covers34,878 uses and11,832 distinct inline SVGs, with no missing named icons; contact tests, existing reading and purposeful-game regressions pass. Browser/device gestures and layout remain unverified.

## Expert workspace and fuller short-word practice

The owner can now review 48 pilot placements, 30 article notes and 15 journal records at `#review`, reached from My practice, Research and individual pilot course pages. Per-record notes and decisions are stored separately from practice, exportable/importable, and tied to content fingerprints. Modified content returns to pending. No local review decision changes public editorial status automatically. The workspace downloads a complete content snapshot for external review.

Pilot teaching metadata now includes entry knowledge, spellings, engine identity, actual reading items, mechanics/completion, related research populations, evidence limits and neutral observations. Pilot practice plans include individual models, adaptations and transfer ideas. The three course need statements are clearer.

Six short-word placements now rotate controlled draft content: 16 CVC words, eight two-word pair sets and 12 two-item lists, four items per visit. Consecutive visits differ; restarting a challenge retains its current set. Trolley distractors remain four distinct cards and exclude hat/cap or cup/mug alternatives when those would be ambiguous with a target. The short-word course is version3; Everyday words and Messages remain version4. These pools require the owner's expert linguistic and curriculum review.

Verification: syntax/schema validation; all studio, reading, purposeful interaction, art and parent-home DOM suites pass. A new review suite completes96 variant rounds in each pacing mode (192 total), covers93 review records, filtering, persistence, input escaping, import rejection/merge, stale decisions and direct workspace startup. Browser layout, focus and physical-device testing remain unverified. This is an implementation increment, not completion of all blueprint release gates.

## Device-wide backup, recovery and missing links

A shared storage adapter now fronts all21 allowlisted legacy/current data groups (including internal records), with validation, preserved unreadable originals, session fallback and retry. My practice links to a dedicated `#device` page. Portable backups cover guided and previous-course progress, supported reading observations, saved pictures, rotation counters, resume state and optional display/pacing preferences. Review notes remain separate. Restore previews groups, merges known records, matches stable activity IDs and authored course versions, and offers a local undo copy; old pre-replacement support history cannot complete replacement games.

Missing routes now display useful navigation instead of leaving a previous activity on screen. Existing course-only imports remain available. The new storage ES module facade supports incremental architecture migration while the deployed app remains buildless.

Verification: all targeted syntax/schema, device-core, device-DOM (normal, blocked and corrupted), Studio, reading, purposeful-play and parent-home suites pass. Tests cover partial write rollback, pending retry, settings applied in memory, undo and expert-review isolation. No supported browser controller was available; physical gestures, real browser storage failures, layout and focus remain unverified. Expert curriculum/research review is in progress; content fingerprints and editorial labels are unchanged by this technical increment.

The earlier outstanding item for broader export/migration now has implemented coverage for the allowlisted data groups. Full module/player migration, human review, journal credential verification, photo generalisation assets and browser/usability sign-off still remain.
