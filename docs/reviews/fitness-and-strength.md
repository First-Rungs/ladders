# Review: Fitness and Strength Training 1.0.0 (field ladder)

Written by the Independent Review (did not write the draft) on branch `parallel-02/fitness-and-strength`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 fail), `npm run check` (all checks passed), `node site/build.mjs` (174 ladders) pass before and after fixes. `git diff --name-only origin/main...HEAD` shows only `ladders/fitness-and-strength/`, `docs/dossiers/fitness-and-strength.md`, `icons/fitness-and-strength.svg` and this review.
2. **Format.** Fifteen rungs (0 to 100 by tens, finer rungs 5, 15, 25 and 35), 84 can-dos, five or six per rung, head, hands and heart on every rung. IDs follow `fitness-and-strength-<rung>-<facet>-<n>` (plain id; no skill ladder holds the name). Every can-do starts with "Can" and has a mentor check. Version 1.0.0, status draft. Every rung page has the required headings, safety, credentials and three or more kinds of ways to learn. Prerequisite slugs `first-aid` `everyday-first-aid` (30) and `certified-first-aid-cpr-aed` (50) exist.
3. **Sources opened by this review (7 fetches).**
   - **AAP, HealthyChildren.org news summary on resistance training:** supports supervised resistance training with proper technique, "training age" (experience and competency) over chronological age, medical review for named conditions, dynamic warm-up and cooldown, fluids, and evaluation of illness, injury or overuse before resuming. Confirmed. It says nothing about one-repetition maximum testing or qualified-instructor credentials; the ladder's 1RM and coach rules are First Rungs' own and are not attributed to the AAP.
   - **CDC activity guidelines for school-aged young people:** daily moderate-to-vigorous activity, mostly aerobic, with vigorous, muscle- and bone-strengthening activity on several days a week, varied and enjoyable. Confirmed (rung 15 head-2 restates this without numbers, as required).
   - **Scouting America, Personal Fitness merit badge:** physical and dental exams, fitness concepts, nutrition and healthy weight, three-day food log, baseline aerobic, flexibility and strength tests, a multi-week program approved by counselor and parent or guardian, periodic retests, careers. Confirmed. The crosswalk note correctly says First Rungs leaves the exam, food-log and weight parts to the badge and health professionals.
   - **NSCA CSCS prerequisites:** bachelor's degree or college senior at an accredited institution, current CPR and AED, CASCE-accredited degree required in future. Confirmed.
   - **ACSM-EP:** bachelor's in exercise science, exercise physiology or kinesiology, adult CPR and AED; tests fitness and prescribes exercise for healthy people and those with medically controlled diseases. Confirmed; the page also announces first aid certification as a future requirement (added to the note, without a date).
   - **USA Weightlifting coaching education:** Level 1 (teaching progressions, beginner programming, technique correction) and Level 2 (biomechanics, in-competition coaching, advanced programming). Confirmed. Higher coach ranks are not on this page; the ladder names them only in a note, as unverified.
   - **ACE Personal Trainer:** two pathways, a certificate and an NCCA-accredited certification. Confirmed. Eligibility is not on the page.
   - **Previously checked (already cited on live ladders):** Red Cross Adult and Pediatric First Aid/CPR/AED (`first-aid`, `emergency-management`), Red Cross first aid online course, 4-H.
   - **Unverified:** O*NET 39-9031.00 (dossier says opened; not reopened here). Not cited anywhere in ladder files, correctly: Presidential Youth Fitness Program, the NSCA youth position statement, O*NET 29-9091.00, NASM and ACSM-CPT pages. NASM and ACSM appear only in a crosswalk note as bodies O*NET lists, unlinked.
4. **Originality.** Can-dos and pages are First Rungs' own words. The rung 30 plan can-do follows the badge's topic (baseline, approved multi-week plan, retest) but drops its numbers and wording. No merit badge title is presented as First Rungs' own; the badge appears only as a cited credential and program.
5. **Voice.** "The learner" throughout; "child"/"children" only for others the learner leads; no "kid(s)", exclamation marks, emoji, hype, Patrol Family idiom, dates, months or years, and no named adviser.

## Points checked hardest
- **Body image: none (pass).** Read every rung. No weight, body-measurement, BMI, calorie or appearance goal anywhere. The self-check at 20 records only what the learner can do, never weighing or measuring, compared only with their own earlier results. Heart can-dos at 20, 30, 50, 60 and 90 frame fitness as capability and ask the learner to stop body comments. "Weight" appears only as load ("weight room", "weightlifting"), in the badge note saying the ladder does not use those parts, and at 90 where the learner refuses a parent's request for a weight target. One mentor check at 25 said "add weight" for load; changed to "add load" so it cannot be misread (fixed). Supplements, energy drinks and PEDs appear only at 30 (say no, ask a doctor or registered dietitian) and 90 (refuse, uphold anti-doping rules).
- **Rungs 0 to 30: concrete and welcoming.** Each step is small and real: playground play and telling an adult about pain (0), joining a warm-up and copying wall push-ups and chair squats (5), the parts of fitness and the talk test (10), bodyweight patterns with cues from a PE teacher or coach (15), an active week, a log and a self-check against one's own past (20), light-load technique on a simple plan under a qualified adult (25), a personal multi-week plan approved by a mentor and parent (30). Health-condition clearance and medicine-at-hand lines repeat on every low rung; heat at 5; pain versus soreness at 10, 20 and 25.
- **Rung 25 as the Strength Training target: right.** Rung 25 holds exactly the sibling skill's scope (bodyweight and light-load technique checked by a qualified adult, a simple two- or three-day plan, the progression rule, a safe space, stop on pain, cueing a partner) and stops short of the barbell gate, so a skill ladder can fully meet it without a coach's barbell sign-off.
- **Gap closed: barbell lifts other than the four named (fixed).** The gate signed off squat, deadlift, bench press and overhead press, but rung 40 trains "the barbell lifts" and rung 70 coaches the snatch and clean and jerk; nothing gated a learner's first clean or snatch, the most technical barbell lifts. Rung 35 and 40 safety now say any other barbell lift gets the same watched sessions and sign-off before load goes on.
- **Who counts as a qualified coach (fixed).** "The school's or team's strength coach working under the program's rules" let any staff member count. Now "a school or team strength coach whom the program has trained and approved to teach barbell lifts".
- **Calibration.** Against Climbing (merit badge 30, gates 25 and 35, CWI Level 1 at 50, top-rope instructor 60, Level 2 coach 80), Cycling (merit badge 30, finer safety rung 35, LCI 60, coaching levels 70 to 100) and Aquatics (merit badge 30, WSI 50, instructor trainer 80): merit badge 30, gate 35, NCCA personal trainer and USAW Level 1 at 60, USAW Level 2 and ACSM-EP at 70, CSCS at 80, master's-level practice at 100 all fit. Note: the ladder uses the **ACSM-EP** (bachelor's-entry Exercise Physiologist) at 70, not the ACSM-CEP (Clinical Exercise Physiologist). That is right: the EP is the bachelor's-level credential beside USAW Level 2; clinical exercise physiology is named in the Beyond 100 note. USAW Level 1 is a short course and may sit nearer 50 on its own; paired with an NCCA trainer certification at 60 it is defensible. Expert reviewer.
- **Calibration drift (informational).** `npm run calibration` flags the Red Cross First Aid/CPR/AED certificate at 50 here versus 20 to 30 elsewhere. Here it is a requirement to lead sessions at 50, not a match for the rung, and the note says "Needed from rung 50". Not blocking; a maintainer may move it to a prerequisite only.
- **Safety beyond the gate.** Youth-protection rules when leading children (50, 70, 80, 100), scope of practice and health-professional clearance (60, 70, 90), coached jump and sprint work and return-to-play clearance (40), ethics review for research with minors (90). Nothing teaches lifting or spotting technique; every lift and spot is learned from and checked by a coach.
- **Automation check: sound.** Device data versus how the learner felt (20), judging app, video or AI plans against the coach's plan and the log (40), deciding which sensor and wearable numbers change a decision (80), deciding where technology helps and where a coach stays in charge (100).
- **Icon.** Dumbbell with green plates; one green idea. The outer end marks were floating vertical lines not joined to the plates; replaced with short bar ends so the shape reads as one dumbbell at 24 px (fixed). Not confusable with neighboring Athletics icons.

## Findings, ranked
1. **Clean, snatch and other barbell lifts had no technique gate (fixed, rungs 35 and 40).**
2. **"School's or team's strength coach" too loose for a gate (fixed).**
3. **"Add weight" mentor check at 25 could be misread as body weight (fixed: "add load").**
4. **ACSM-EP note missing the announced first aid requirement (fixed, undated).**
5. **Icon end marks floating (fixed).**
6. **First aid certificate at 50 drifts from other ladders' 20 to 30 (not blocking; note).**
7. **USAW Level 1 may sit nearer 50; a competition path for weightlifting and powerlifting from 40 may be wanted (expert reviewer; not blocking).**
8. **No video kind in ways to learn (three other kinds present; not blocking).**

## Fixes made
`rungs/025.md` (mentor check wording), `rungs/035.md` (gate: qualified coach wording, other barbell lifts), `rungs/040.md` (new barbell lifts signed off), `ladder.yaml` (ACSM-EP note), `CHANGELOG.md` (gate line), `icons/fitness-and-strength.svg` (bar ends).

## Follow-ups for shared files
- `brand/ICON-MAP.csv`: add `fitness-and-strength,fitness-and-strength`.
- Parent and related ladders: add `feeds` back-link from `first-aid` if wanted; Strength Training (batch 02) should set `counts_toward: [{ladder: fitness-and-strength, rung: 25}]`.

## Ready to merge
Yes, as Draft, once `checks` pass. The rung 35 Safety Gate goes to Jordan with the amended text.
