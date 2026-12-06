# Review: Swimming and Aquatics 1.0.0 (field ladder, new draft)

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the draft). Pull request #55, branch `ladder/aquatics`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (0 fail), `node tools/check.mjs` (25 ladders, all pass), `node site/build.mjs` (25 ladders, 245 rung pages) pass before and after fixes and after merging main.
2. **Format.** Field ladder, rungs 0 to 100 by tens, 53 can-dos, 4 to 6 per rung, head, hands and heart on every rung, each with a mentor check. IDs follow `aquatics-<rung>-<facet>-<n>` (plain id: no skill ladder holds the name `aquatics`). Every can-do starts with "Can". No ages, percentages, points, "children"/"child", borrowed brand words or kid data. Version 1.0.0 is right for a first release. `icon: swimming` shares the Swimming icon.
3. **Links.** Every URL checked with a browser user agent: all 200 except cdc.gov and poolsafely.gov, which answer 403 to scripts (bot blocking; both are live public pages). scouting.org merit badge URLs without a trailing slash redirect (301) to the right page.
4. **Sources spot-checked.**
   - Red Cross instructor-training page: says Red Cross Instructor Trainers teach and certify other instructors. Confirms the rung 100 credential (not opened in drafting).
   - Canoeing merit badge: swimmer test first, Safety Afloat, capsize and re-entry, strokes, plus canoe rescues of other paddlers. Rung 40 placement holds; it goes past the light paddling can-do, which the note now says (was "placed by analogy").
   - Mile Swim BSA: a swim of a mile or more, trained for and supervised by a qualified Scouting aquatics instructor, open to youth and adult leaders. Rung 40 placement holds; URL and note added (it had no link).
   - Red Cross Lifeguard Management (online course for aquatic professionals who manage lifeguards): opened; added as the rung 60 credential.
   - Red Cross Lifeguarding, WSI and Lifeguarding Instructor fact sheets, PHTA CPO, BSA Lifeguard retirement, YMCA Seattle career page: links resolve; descriptions match the drafting dossier.
5. **Originality.** Can-dos and pages are First Rungs' own wording; programs are named by level and course name only.
6. **Automation check.** Sound: drowning-detection cameras support scanning (60); controllers dose, the operator judges (70).

## Points checked hardest
- **Rungs 0 to 30 mirror Swimming; finishing Swimming meets 30.** Rung 30's five can-dos are covered by Swimming 4 hands-1 and Swimming 5 head-1, head-2, hands-1, hands-3 and heart-1; it asks nothing Swimming does not. But rungs 10 and 20 (prerequisites of 30) had three small gaps, now fixed:
  - `aquatics-10-head-1` asked for home water dangers (bathtubs, buckets); Swimming never asks this. Reworded to open water compared with a pool, which Swimming 2 head-2 covers. Home water dangers stay in rung 0's safety notes for parents.
  - `aquatics-10-head-2` asked a kid to explain life jacket size and type; reworded to putting on and fastening a fitted jacket with an adult checking, and why they wear one in open water (Swimming 1 hands-3, 2 head-2).
  - `aquatics-20-heart-1` asked for swimming only in the area matching tested ability; Swimming has no such can-do. Reworded to the buddy system (Swimming 2 heart-1); the ability-area rule moved into rung 20's Safety section.
- **Paddling from 40, snorkeling at 50.** Confirmed; nothing water-sport sits at or below 30.
- **CPO at 70 below Lifeguarding Instructor at 80.** Acceptable. Both are facility-career steps; a director at 90 keeps both current. Order is arguable, but neither is clearly higher, and the dossier says so.
- **Head guard 60 above WSI 50.** Sound: head guard needs guard experience on top of certification. But the rung's only credential was Safety Training for Swim Coaches, a coach course that asks less than lifeguard certification. Fixed: rung 60 now maps Red Cross Lifeguard Management; the coach course moved to the rung 30 crosswalk with a note that coaching belongs to the Coaching ladder.
- **Never teaches rescues.** Holds. Rung 30, 40, 80 and 100 safety entries say rescues are learned in a certifying course and run by its instructor; rung 40's capsize can-do is self-rescue from a boat, under an instructor.
- **Safety on every rung.** Every rung has a non-empty `safety` list and a Safety section.
- **Safety Gate entry.** Well framed: names every gate by rung, three concrete options, a recommendation. Fixed: added "PR #55" to its heading like the other entries, and the review's agreement with (a).

## Findings, ranked
1. **Rungs 10 and 20 asked three things the Swimming ladder does not, breaking "finishing Swimming meets rung 30" (fixed).**
2. **Rung 60 credential was a coach course below the rung (fixed: Red Cross Lifeguard Management; coach course mapped at 30).**
3. **First Aid, CPR and AED Instructor (rung 80) issued by the Red Cross but linked to a YMCA page (fixed: Red Cross instructor-training page).**
4. **Mile Swim, Canoeing and instructor-trainer placed without opening (verified; notes and Mile Swim URL added).**
5. **Swimming ladder's 2024 merit badge PDF returns 404 (fixed: Swimming 1.0.1 links Scouting America's Swimming merit badge page, which carries the current requirements; CHANGELOG entry added).**

## Merge with main
Merged `origin/main`; no conflict markers anywhere; all FOR-JORDAN entries kept.

Ready to merge as Draft once `checks` pass on the pull request.
