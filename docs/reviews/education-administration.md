# Independent Review: Education Administration 1.0.0 (PR #729)

Reviewer: Independent Review run (did not draft this ladder), 6 Dec 2026.
Verdict: **PASS WITH FIXES** (merges as Draft; the rung 50 student-records gate stays held for Jordan in ops/FOR-JORDAN.md and ops/parallel-200/wave3-batch-05.md, as the batch precedent allows).

## Calibration
- 100 = a top graduate of a master's program in educational leadership (with its supervised internship, at NELP building-level depth) or in higher education and student affairs, ready for an assistant principal, dean or coordinator role; the administrator license and the principalship past 100. Fits "highly capable 24-year-old" via the student-affairs route and the licensed-field rule (license past the master's).
- 70 = bachelor's plus an initial teaching license or a first paid office role, matching the Teaching ladder's 70. `workforce_entry` at 70 (admissions counselor, program coordinator) is sound.
- Steps are even: classroom jobs and events (0 to 15), student council and club officer (20, 25), school-wide event (30), student representative (40), supervised office role (50), college student-staff and study (60), team leadership and graduate study (80), internship (90).

## Category
Filed under Education beside Teaching and Tutoring (an existing family with eight entries), moved from the coverage row's Leadership & service. Right call: CIP 13.04 sits in Education, and the ladder builds directly on Teaching. Not a new category.

## Safety
Rungs 0 to 40: notes only (anonymous surveys, staff-run events, mentoring in organized programs). Rung 50: two gates, student records (new, held) and work with students on the learner's own (reuses Teaching 50). 60 to 100 repeat the conditions. Abuse or neglect concerns always go to staff; the learner never investigates.

## Can-dos, voice, sources
All start with "Can", observable, head/hands/heart on every rung; no "kid"/"kids"; no Patrol Family words. 37 links: all load (DOL YouthRules, Simon and Schuster and Box of Crayons refuse scripted requests; Open Library works resolve to the right titles). Six-word overlap with the ETS NELP alignment PDF and the SLLA page: none. NPBEA, PSEL and ACPA pages are marked unverified in the sources; no can-do depends on them alone.

## Fixes made
- 080 hands: "Can be enrolled in, or have finished..." to "Can show enrollment in, or completion of the first year of, ..." (observable, matches its Mentor Check).
- Removed a stray `node_modules` symlink committed from the drafting job's folder.

## Build
`node tools/check.mjs` passes locally; tests and build rely on the green CI `checks` run.
