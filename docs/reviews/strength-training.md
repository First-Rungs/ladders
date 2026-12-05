# Review: Strength Training 1.0.0 (skill ladder)

Written by the Independent Review (did not write the draft), on branch `parallel-02/strength-training`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 fail), `npm run check` (all checks passed, 200 ladders) and `node site/build.mjs` (200 ladders, 1617 rung pages) pass before and after the fixes. `git diff --name-only origin/main...HEAD` shows only `ladders/strength-training/`, `docs/dossiers/strength-training.md` and this review. No `icons/strength-training.svg`: the ladder shares `icon: fitness-and-strength`, which exists.
2. **Format.** Four named rungs with 6, 6, 6 and 6 can-dos (24). Head, hands and heart on every rung. Every can-do starts with "Can", is yes/no observable and has a mentor check repeated in the body. IDs use the rung order (`strength-training-4-heart-2`). Required headings present; every rung has at least three kinds of ways to learn. Version 1.0.0, status draft, credit to First Rungs. No ages, numeric targets, "kid(s)", Patrol Family idiom, hype words, exclamation marks, dates or named advisers (the only year-like digits are inside the cited ACSM URL, as on other live ladders).
3. **Icon.** Sharing the field ladder's dumbbell icon is right: this is the field's natural first strength step. Agree.
4. **Sources.** Opened with WebFetch:
   - AAP HealthyChildren, Strength Training: technique without weights first, load added slowly, warm-up and cool-down, two or three sessions a week, a certified instructor and proper supervision, stop at once on pain, no breath-holding or bearing down, no one-repetition maximums, Olympic lifting and powerlifting not recommended for children, medical approval for named conditions. Confirmed. The page gives numbers and percentages for load increases and sessions; the ladder uses none. It does not address supplements (see finding 3).
   - NYSHSI, Youth Resistance Training (PDF on the ACSM site): warm-up that mimics the session's moves, warm-up and cool-down, simple before complex and light before heavy, proper form shown before weight is added, a qualified professional with certifications or real experience with youth, a partner who understands spotting. Confirmed. Rest days between sessions for the same muscles and balanced pushing and pulling are implied (recovery time, training muscle pairs in proportion), not stated as such; the ladder's use is a fair reading.
   - Scouting America, Personal Fitness merit badge: medical and dental exams, nutrition and food log, aerobic, strength and flexibility tests, a 12-week plan approved by counselor and parent or guardian, retests every four weeks; no weight measurement. The crosswalk note is accurate. Also already cited on the live field ladder.
   - Previously checked (cited on live ladders): AAP resistance-training news summary, CDC guidelines, USA Weightlifting coaching education (fitness-and-strength), 4-H (geocaching, horticulture, entrepreneurship).
   - The NSCA position statement was not opened and is not cited. Correct.
5. **Originality.** Rung text is First Rungs' own. Exercise, safety and plan wording deliberately repeats the live field ladder's rungs 15 to 25 (First Rungs' own CC BY text) so the mapping is exact. No merit badge requirement text, and the badge name appears only with its issuer.

## Points checked hardest
- **counts_toward fitness-and-strength 25: confirmed, can-do by can-do** against `ladders/fitness-and-strength/rungs/025.md`.
  - 25-head-1 (plan) → `strength-training-3-head-1`: same elements plus rest days. Met in full.
  - 25-head-2 (adding challenge) → `strength-training-4-head-1`: same rule plus no max testing and the barbell next step. Met in full.
  - 25-hands-1 (five lifts) → `strength-training-4-hands-1`: identical exercises and check. Met in full.
  - 25-hands-2 (safe space) → `strength-training-2-hands-3`: room, equipment checked, weights set down and racked, no trip hazards. Met in full.
  - 25-heart-1 (stop the set) → `strength-training-4-heart-1`: identical. Met in full.
  - 25-heart-2 (coach a partner) → `strength-training-4-heart-2`: adds kind cues and swapping roles. Met in full.
  It does not meet field 30 (endurance and flexibility, first aid prerequisite), so 25 is the honest target.
- **Below the rung 35 barbell gate: yes.** No barbells, no maximal or near-maximal lifts anywhere; a dowel or broomstick at rung 1 is a technique aid. A qualified adult (PE teacher, school or team coach, certified trainer) is present and chooses the load for every external load from rung 2 on, and agrees to every step up at rung 4. Partner coaching is words and demonstration only, no spotting. Health-condition clearance and stop-on-pain lines match the field ladder.
- **Body image: none.** Searched every file for weight loss, calories, BMI, measurements, appearance and diet. Each hit is a prohibition (scope, rung 3 safety, dossier). Progress is measured only against the learner's own log; rung 2 asks the learner never to comment on anyone's body; "weight" never means body weight. Supplements, powders, energy drinks and performance-enhancing drugs appear only at rung 4 to say no, with a doctor, registered dietitian or coach named.
- **Low rungs welcoming:** rung 1 starts at wall push-ups and a squat to a box, needs no equipment but a broomstick, and is real steps below rung 2's first light loads. Rung 3 (plan and log) is a real step before rung 4's loaded plan.
- **Automation check:** rung 3 head-3 asks the learner to judge app and wearable numbers against the log and decide which to trust. Sound.
- **Merit badge crosswalk at rung 4, partial overlap: acceptable.** The field ladder places the badge at 30; this ladder's top is 25. The note says plainly that the badge covers much more; now also says where the field ladder places it (fixed).
- **No gate: agree.** Nothing here reaches the rung 35 barbell gate, and supervised light loads match the field ladder's rung 25 handling, which carries no gate.

## Findings, ranked
1. **Rung 2 safety: medicine ball "thrown to a solid wall, never to a person who is not ready"** implied throwing to a ready person is fine, while the can-do says to a wall (fixed: "thrown only to a solid wall with clear space around it, never at a person").
2. **Crosswalk note did not say the field ladder places the badge at rung 30** (fixed).
3. **No opened source on this ladder supports the supplements can-do;** the AAP Strength Training page mentions only anabolic steroid misuse (fixed in the dossier: the can-do follows the live field ladder's rung 30 can-do and scope).
4. **Rung 1 evidence allows parent-attested while its safety line says each move is learned from a qualified adult.** Consistent enough (a parent may confirm a move once taught); not changed.
5. **Rung 4 `next` lists field rung 35 beside 30;** 35 needs 30 first. Informational; not changed.

## Fixes made
- `ladders/strength-training/rungs/warm-up-and-first-light-loads.md`: medicine ball safety line, front matter and body.
- `ladders/strength-training/ladder.yaml`: crosswalk note names field rung 30.
- `docs/dossiers/strength-training.md`: supplements source note.

## Ready to merge
Yes, as a Draft. No Safety Gate. Follow-ups for the consolidation pass: add `strength-training` to `feeds` on `ladders/fitness-and-strength/ladder.yaml`; ICON-MAP row for `strength-training` sharing `fitness-and-strength`.
