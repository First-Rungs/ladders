# Review: Astronomy 1.0.0 (field ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Uncommitted worktree changes in `ladders/astronomy/`, `docs/dossiers/astronomy.md`; icon `icons/astronomy.svg` already on main.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `npm run check` (134 ladders, all checks pass), `node site/build.mjs` (134 ladders, 1125 rung pages) pass before and after fixes. `npm run calibration` reports nothing for Astronomy.
2. **Format.** Fifteen rungs (every multiple of 10, finer rungs at 5, 15, 25 and the Safety Gate at 35), 72 can-dos, 4 to 6 per rung, head, hands and heart on every rung. IDs follow `astronomy-<rung>-<facet>-<n>` (plain id; no skill ladder holds the name). Every can-do starts with "Can", is observable, and has a one-line mentor check. No ages, points or percentages in rung text; "the learner" throughout; no "kid(s)"; no Patrol Family idiom (grep clean); no hype.
3. **Calibration.** Matches Physics and Mathematics (live): Science Olympiad Division C placing at 50 (as Chemistry, Biology, Physics); the USAAAO second-round invitation at 60 (as USAPhO at Physics 60, AIME at Mathematics 60) and the training and Third Round at 70 (as the US Physics Team camp and USAMO); bachelor's at 80; master's with thesis at 100. No AP Astronomy exam exists; AP Physics and Calculus stay on their own ladders, which Astronomy lists under `builds_on`. 50 is the end of a strong high school path, 60 first-year university astrophysics, 90 the first graduate year: even steps. Rungs 0 to 30 are fine-grained (seven rungs), with a clear order from noticing the sky to evidence-backed explanation at NGSS middle school depth.
4. **Rung 20 as the Telescope Observing target.** Sensible. The six can-dos (sky model, light pollution, finding with chart or app and star-hopping, setting up a small instrument, a log, solar safety) are the core of a beginner observing badge and leave solar observing through optics to the 35 gate. "At least ten constellations or star patterns" is right for 20: the League's Sky Puppy, a program for young observers, asks for more (fifteen drawn and found without aids).
5. **Originality.** Can-dos are First Rungs' own wording; nothing tracks the League program pages, the AAS safety page or USAAAO text. The merit badge is cited only, not used as a name.
6. **Automation check.** Sound: star-hopping and honest logs kept at 20 to 40 (the League itself bans automated locating for Messier); checking a chatbot claim at 30, AI-written code at 60, AI pipeline parts at 80, directing and testing AI and pipelines at 100.
7. **Safety.** The Sun rule is on every rung; ISO 12312-2 viewers for the eyes alone; front-mounted, full-aperture filters; eyepiece filters never used; night observing away from home with an adult while a minor; observatory work under the institution's plan from 60. No page gives hazardous instructions. AAS eye-safety page confirms: filters attached securely to the front of any optics, inspect before use and discard if damaged, never look through unfiltered optics while wearing eclipse glasses. It names no standard for telescope filters (only ISO 12312-2 for viewers), so "certified" filters at 20, 90 and 100 now read "full-aperture solar filter from a reputable supplier".
8. **Icon.** `icons/astronomy.svg` (pre-existing, mapped for `astronomy` and `telescope-observing`): telescope on tripod in ink at 2.25, round caps and joins, one Rung Green star accent, title "Astronomy". Reads at 24 px; not confusable with Physics (orbits) or Aerospace.

## Points checked hardest
- Credential placements against the program pages themselves (Sky Puppy, Lunar, Messier were "not opened" in the draft).
- The rung 35 gate against the Physics 35 pattern and AAS guidance.
- USAAAO round formats and team sizes (match the selection-process page).

## Findings ranked
1. **Sky Puppy was at 15; its requirements match 20.** It asks for constellations drawn and found without aids, binocular deep-sky objects, a log with sky conditions and a sketch, signed by a mentor or club officer. Rung 15 has none of this. Moved to 20 (fixed).
2. **Gate wording vs. the gate's own can-do.** `astronomy-35-hands-1` has the learner show the fitted filter to the supervising adult "before anyone looks", every time; the safety entry and option (a) let the learner observe "without that adult checking each time" after sign-off. Left for the ruling; see Safety Gate below.
3. **No `ops/FOR-JORDAN.md` entry yet.** The gate question is written in the dossier only. This review may not touch other files; the Coordinator should add it.
4. **Night Sky Network club search** (`nightsky.jpl.nasa.gov/clubs/`) returned no club data when fetched. Replaced on every rung with NASA's Night Sky Network page, which links to the club and event finders (fixed).
5. League program URLs pointed at the list page; now each points at its own program page, with notes rewritten from the opened pages (Lunar: one hundred features across naked-eye, binocular and telescopic lists; Messier: Silver seventy, Gold all, no automated locating; both need League membership) (fixed).

## Fixes made
- `rungs/015.md`, `rungs/020.md`, `ladder.yaml`: Sky Puppy moved from 15 to 20, own program URL, note rewritten.
- `rungs/030.md`, `rungs/040.md`, `ladder.yaml`: Lunar and Messier program URLs and notes; Messier named "(Silver or Gold level)".
- `rungs/000.md` to `035.md` (where used): Night Sky Network link replaced.
- `rungs/020.md`, `090.md`, `100.md`: "certified" telescope filters reworded to full-aperture filters from reputable suppliers, plus ISO 12312-2 viewers.
- `CHANGELOG.md`, `docs/dossiers/astronomy.md`: updated to match.

## Safety Gate (rung 35)
This review agrees with **(b)**: after sign-off, a second person checks the fitted filter before anyone looks, every session, while a minor. An adult is already required at every solar session, so the check costs nothing; the injury is instant and permanent; and the can-do as written already asks for it. (a) is consistent with Physics 35, but Physics has no hazard where one missed check blinds. If Jordan rules (a), `astronomy-35-hands-1`'s "for a check before anyone looks" should be limited to the sign-off sessions.

## Follow-ups
1. Coordinator: add the Astronomy rung 35 gate to `ops/FOR-JORDAN.md`.
2. Unverified in review: Penn State and SFSU outcome pages, AAS planning page, OpenStax, Stellarium, MIT OCW 8.282J, Learn Astropy, MAST, Astrobites, Zooniverse, AAVSO (confirmed by the drafter only).
3. Expert review by a working astronomer and an astronomy educator before promotion beyond Draft.

## Web use
Nine WebFetch calls: AAS eye safety, USAAAO selection process, League program list, Sky Puppy, Messier, Lunar, Science Olympiad Astronomy C, Night Sky Network club search, NASA Night Sky Network page.

## Ready to merge
Yes, as a Draft, once the gate entry is in `ops/FOR-JORDAN.md`; gates are ratified with the ladder and do not block merging a draft.
