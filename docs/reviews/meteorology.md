# Review: Meteorology 1.0.0 (field ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Uncommitted working-tree changes: `ladders/meteorology/`, `docs/dossiers/meteorology.md`, `icons/meteorology.svg`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `npm run check` (188 ladders, all checks pass), `node site/build.mjs` (188 ladders, 1525 rung pages), before and after fixes.
2. **Format.** Fifteen rungs (every multiple of 10, finer rungs at 5, 15 and 25, and the Safety Gate at 35), 73 can-dos, 4 to 6 per rung, head, hands and heart on every rung. IDs follow `meteorology-<rung>-<facet>-<n>`; plain id is right (the skill ladder is `weather-observing`). Every can-do starts with "Can" and has a one-line mentor check. Headings present.
3. **Calibration.** Same rung pattern as Astronomy and Earth Science and Geology (0, 5, 10, 15, 20, 25, 30, 35, 40 ... 100), and 0 to 30 is fine-grained enough for the many learners there. Credentials sit where the neighbours put theirs: Science Olympiad Division B at 40 (Physics, Earth Science and Geology), USESO Open Exam, camp and team at 50, 60 and 70 (exactly as Earth Science and Geology), bachelor's at 80 and master's at 100 (Physics, Earth Science and Geology, Astronomy). `npm run calibration` shows no drift for any Meteorology credential. Rung 50 matches the "original investigation with real data" rungs of Astronomy and Earth Science and Geology.
4. **Rung 20 as the Weather Observing target.** Sensible. The Scouting America Weather page (opened) covers safety, watches and warnings, instruments and a log, cloud levels, fronts and pressure, the water cycle and climate, and careers; rung 20 asks for those plus reading a surface map and submitting to CoCoRaHS or GLOBE. That is a full but fair top rung for a short skill ladder. "Seven of the ten main cloud types, including cumulonimbus" is observable and right-sized. If the skill drops the map or the community science report, rung 15 is the honest target, as the dossier says.
5. **Originality.** Can-dos compared with the merit badge topic list and NWS pages; all First Rungs' own wording. No merit badge title used as a ladder or rung name.
6. **Voice and rules.** No ages, percents or points in rung text; "the learner" throughout; "Kids" only in proper names (Crash Course Kids, Ready Kids, NASA Climate Kids). No Patrol Family idiom, no hype.
7. **Automation check.** Sound: the learner checks the app forecast against observations (15, 20), analyzes a map by hand and checks a chatbot claim (30), scores own forecasts (40), checks AI-written code (60), verifies models (80), and directs and tests numerical, machine-learning and AI models (100).
8. **Safety.** Lightning (indoors when thunder is heard, half-hour wait, plumbed building or hard-topped car), flood water, heat, no storm chasing while a minor, no roofs or masts, a parent signs up for community science. No hazardous instructions. Rung 35 gate: qualified adult sign-off before severe weather reporting; observing only from home or a sturdy building with an adult; balloon launches only as an assistant in an organized program under 14 CFR part 101, never hydrogen, never a gas cylinder. This follows the Physics 35 and Astronomy 35 pattern. Two slips fixed (below).
9. **Icon.** Cloud in ink with a green lightning bolt (one accent), 2.25 stroke, round caps and joins, no fills, title "Meteorology". Reads at 24 px on a contact sheet beside Electrical Trade, Electronics, Environmental Science and Earth Science and Geology; not confusable with any of them.

## Points checked hardest
- **SKYWARN rules for minors.** SKYWARN home (opened): free training of about two hours, no age rule stated. Green Bay FAQ (opened): people of all ages may attend; that office asks that spotters who report be 15 or older; spotters generally report from where they are. The draft's "some offices ask that reporting spotters be older teens or adults; follow the local office" is accurate and keeps ages out of rung text.
- **Rung 35 as a gate.** Needed: severe weather reporting puts the learner's attention on a live storm, and balloon launches involve compressed gas and airspace rules. Neither belongs at rung 30.
- **Master's outcomes.** Arizona page opened (dynamic and physical meteorology, a focal sub-discipline, communication, research tools). Penn State PDF still unreachable to fetchers; the Penn State graduate bulletin program page opened and lists the MS outcomes (mastery of a core area, investigation, thesis communication, professional practice). Rung 100 matches both.
- **NWS safety pages.** Turn Around Don't Drown (opened) says six inches of fast water can knock over an adult and about twelve inches can sweep away most cars; the draft's "a few inches ... a little more can float a car" is consistent and cautious. The lightning link is the NWS lightning safety hub page; live and suitable as a way to learn.

## Findings, ranked
1. `meteorology-35` "What it looks like" had the learner measure hail "once it stops", which can be while thunder is still heard; it contradicted the rung's own half-hour rule (fixed).
2. `meteorology-10` attached the instrument safety entry (outdoor readings, no roofs or masts) to the cloud can-do `-hands-3` instead of the rain gauge can-do (fixed: now `-hands-2`).
3. Penn State outcomes PDF unreachable; replaced with the live Penn State graduate bulletin program page, which carries the same outcomes (fixed).
4. SKYWARN class length given as "about ninety minutes"; the SKYWARN home page says about two hours (fixed: "about ninety minutes to two hours").
5. Several sources marked "not opened" were opened in review; notes updated (fixed).
6. `brand/ICON-MAP.csv` has no `meteorology,meteorology` row, and `ops/FOR-JORDAN.md` has no Meteorology Safety Gate entry yet (the question is written in the dossier). Outside this review's files; left open for the Coordinator.
7. `meteorology-25-hands-1` (radar plus three satellite channels plus limits) and `meteorology-20-hands-1` (five instruments) are large single can-dos; acceptable, an expert reviewer may split them.

## Fixes made
- `ladders/meteorology/rungs/010.md`: instrument safety entry moved from `meteorology-10-hands-3` to `meteorology-10-hands-2` (front matter and Safety section).
- `ladders/meteorology/rungs/035.md`: hail example now waits until no thunder has been heard for a half hour.
- `ladders/meteorology/ladder.yaml` and `rungs/100.md`: Penn State URL replaced with https://bulletins.psu.edu/graduate/programs/majors/meteorology-atmospheric-science/ ; Penn State and Arizona notes say opened in review with their outcomes; SKYWARN class length; lightning and merit badge source notes updated.
- `docs/dossiers/meteorology.md`: "Opened in review" section added.

## Safety Gate
Agrees with option (a): sign-off by a qualified adult, observing only from home or a sturdy building with an adult present, reporting from indoors once thunder can be heard, following the local office's rules on who may report, never chasing; balloon launches only as an assistant in an organized program. Where the local office asks that reporting spotters be older, (b) applies by the draft's own "follow the local office" rule.

## Web use
Eight fetches: NWS lightning hub, Turn Around Don't Drown, SKYWARN home, Green Bay SKYWARN FAQ, Arizona MS outcomes, Penn State outcomes PDF (unreachable), Penn State graduate bulletin page, Scouting America Weather merit badge page. Other ways_to_learn links (GLOBE, CoCoRaHS, WPC, SPC, NCEI, SciJinks, UCAR, MetEd, MetPy, USESO, eCFR, OPM, AMS) are unverified in this review.

## Ready to merge
Yes, as a Draft, once the Coordinator adds the ICON-MAP row and the Safety Gate entry to `ops/FOR-JORDAN.md`. The gate is ratified with the ladder and does not block merging a draft.
