# Review: Outdoor Leadership and Guiding 1.0.0 (field ladder, draft)

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the draft). Pull request #74, branch `ladder/outdoor-leadership-and-guiding`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (0 failures), `node tools/check.mjs` (all pass), `node site/build.mjs` all pass, before and after the fixes and after merging main. `npm run calibration`: 0 drift; the four placements that differ from Wilderness Skills and Leadership are listed as Explained.
2. **Format.** Field ladder, rungs 0 to 100 every 10, 11 rung files, 49 can-dos (3 to 6 per rung). Head, hands and heart on every rung; every can-do starts with "Can" and has a mentor check. Plain IDs (`outdoor-leadership-and-guiding-50-hands-1`), right since no skill ladder holds the name. No ages, percentages, points, "children", borrowed brand words or kid data. Version 1.0.0, status draft, founding maintainer credit as on other ladders.
3. **Links.** All https. 200 by curl: WEA (six pages), AMGA (three), ACMG, IFMGA, AEE, ACCT, AORE (two), NPS (five), USFS, BLM, Recreation.gov, Outward Bound International, both UNH pages, Western Carolina University, both YouTube channels. nols.edu and scouting.org answer 403 to scripts (known). The five Open Library IDs are reused from merged ladders with the same titles; openlibrary.org timed out from this runner, so the nightly link check should confirm them. No link to outwardboundwilderness.org anywhere; the dossier only warns against it.
4. **Sources spot-checked.** AMGA SPI (fetched): 18 and over, UIAA-endorsed since 2009, single-pitch instruction, presented as an early step toward professional guiding and the Rock Guide Course; matches the 70 placement and the dossier. ACMG Hiking Guide (page text): 9-day apprentice course and exam, WFR prerequisite, 1 to 3 years' supervised apprenticeship, 6-day certificate exam; matches 70 and 90. AEE (page text): accredits organizations and programs, framed as quality and safety; confirms the rung 100 problem below. UNH M.S. (page text): "pausing admissions" from 2025-26 and not taking Spring or Fall 2026 applications.
5. **Originality.** Can-dos and bodies are First Rungs' own words; no WEA, NOLS, AMGA or ACMG descriptor text reused.

## Points checked hardest
- **Boundary with Wilderness Skills: holds.** Rungs 60 to 90 list Wilderness Skills 60 to 90 as prerequisites, each with a "Shared ground" note. No Wilderness Skills can-do is restated: trip risk plans, field emergencies, route design, missing-person plans, Leave No Trace teaching and field assessment stay there. One tension for expert review: rung 80 hands-1 (pre-season staff training, recording who is ready for which role) sits close to `wilderness-skills-100-hands-2` (train and assess new leaders in the field) while needing only Wilderness Skills 80. They differ (program training and sign-off records versus field assessment), so it stays.
- **Boundary with Leadership: two near-duplicates, fixed.** `outdoor-leadership-and-guiding-00-head-1` repeated `leadership-00-head-1` ("say who is leading"); now asks what the leader is watching for and why. `outdoor-leadership-and-guiding-100-hands-2` ended with the same test as `leadership-100-hands-1` (those it trained now train others); now asks the learner to show from the season's records that the system's sign-offs held up. IDs unchanged.
- **Prerequisite keys: exact.** First Aid slugs `certified-first-aid-cpr-aed` (rung 50) and `wilderness-first-aid` (rung 60) exist on main; Wilderness Skills 20 to 90 and Leadership 30 to 90 all exist.
- **Calibration notes.**
  - NYLT 40 here, 50 on Leadership: honest. It is a youth course for First Class Scouts; here it marks readiness for junior staff work.
  - SPI 70 here, 100 on Wilderness Skills: honest. Wilderness Skills lists it as "Not required", an optional rope add-on, not a placement of its level. AMGA's own framing (an early step toward guiding) fits 70.
  - NOLS Instructor Course 80 here, 100 on Wilderness Skills: placement right (this ladder's 100 is program design and guide development, a step beyond a first instructor job), but the note said it was "the top field-skill bar" on Wilderness Skills, where its own note frames it as a career start. Reworded.
  - NOLS Outdoor Educator 70 here, 90 on Wilderness Skills: the note was not honest. It said Wilderness Skills measures range of terrain and season, but Wilderness Skills maps it "for teaching and facilitating outdoors", the same reason as here. The 23-day course is taken on the way to a first lead role, so 70 here is the better fit. Note rewritten to say so and to flag one rung for both ladders (70 to 80) when Wilderness Skills is next revised.
- **Rung 100 accreditation: fixed.** AEE, AMGA and WEA accredit programs, not people. The can-do now reads "Can lead a program's self-study against a published outside standard, such as the accreditation standards of AEE, AMGA or WEA, find where the program falls short and see the gaps closed." The body says the program is accredited, not the person.
- **UNH master's: replaced.** Western Carolina University's M.S. in Experiential and Outdoor Education (two years; theory of experiential and outdoor education, design for many groups and settings, facilitation, thesis or field project) is taking applications. It replaces UNH in the crosswalk, rung 100 credentials, ways to learn and sources. UNH's B.S. stays at 80.
- **Icon.** Matches `brand/ICONS.md`: 48 grid, ink stroke 2.25, one green idea (the guide's arrow), secondary figure and mountain at .4 to .5 opacity, title set, listed in ICON-MAP.csv. Reads at 24 px and is not confused with Leadership (flag) or Wilderness Skills (tent and tree). The left figure reaches x 3.5, a hair inside the 4-unit padding; not worth a change.

## Safety Gate (rung 50): the review's recommendation
The drafter recommends (b): also require Wilderness First Aid before a learner is in charge of a group on any overnight or backcountry program. I agree, with one addition: on any overnight or backcountry trip away from camp, the adult senior staff member travels with the group, not only on call from base. "On site" at a camp means minutes away; on a trail it can mean hours. Added to the entry in `ops/FOR-JORDAN.md`; the rung text waits on Jordan's ruling.

## Findings, ranked
1. **Outdoor Educator Calibration note misstated Wilderness Skills' reason (fixed in note; alignment open).** Coordinator to settle one rung for both ladders.
2. **Rung 100 can-do named organizational accreditation (fixed).**
3. **UNH M.S. example paused admissions (fixed).** Replaced with Western Carolina University.
4. **Two near-duplicates of Leadership can-dos (fixed).** Wording only, IDs unchanged.
5. **NOLS Instructor Course note wording (fixed).**
6. **Rung 80 staff sign-off near Wilderness Skills 100 field assessment (open, not blocking).** For the expert reviewer.
7. **No camp-staff or high-adventure staff credential mapped (open, not blocking).** ACA and Philmont pages refuse scripts; Philmont Ranger or ACA counselor training at about 50 to 60 could be added once read.
8. **Open Library IDs unconfirmed this run (open, not blocking).**

## Fixes made
- `ladder.yaml`: Outdoor Educator and NOLS Instructor Course Calibration notes; master's example and source changed to Western Carolina University.
- `rungs/000.md`: head-1 and its mentor check reworded.
- `rungs/100.md`: head-2 and hands-2 reworded (hands-2 mentor check extended); master's credential and ways to learn; body notes the program is accredited, not the person.
- `docs/dossiers/outdoor-leadership-and-guiding.md`: master's example replaced; sources list updated.
- `ops/FOR-JORDAN.md`: review's view on the rung 50 Safety Gate; all entries kept.
- `ops/LOG.md`, `ops/QUEUE.md`: verdict recorded.

## Ready to merge
Yes, as a Draft, once `checks` passes. The rung 50 Safety Gate waits on Jordan and does not block merging a draft. Status stays `draft` until an experienced outdoor program director or certified guide reviews it.
