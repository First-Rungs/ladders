# Review: Taekwondo 1.0.0 (skill ladder)

Written by the Independent Review (did not write the draft), on branch `parallel-02/taekwondo`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 fail), `npm run check` (296 ladders, all checks passed) and `node site/build.mjs` (296 ladders, 2296 rung pages) pass before and after the fixes. `git diff --name-only origin/main...HEAD` shows only `ladders/taekwondo/`, `docs/dossiers/taekwondo.md`, `icons/taekwondo.svg` and this review.
2. **Format.** Five named rungs with 6, 5, 6, 6 and 6 can-dos (29). Head, hands and heart on every rung. Every can-do starts with "Can", is yes/no observable and has a mentor check repeated in the body. IDs use the rung order (`taekwondo-4-hands-3`). Required headings present; every rung has three or more kinds of ways to learn. Version 1.0.0, status draft, credit to First Rungs, `counts_toward` names a field only (martial-arts 25). The icon is the brand's line style with one green accent and differs from the Karate and Martial Arts icons.
3. **Voice and separation.** "The learner" throughout; no "kid(s)", exclamation marks, emoji, hype, Patrol Family words, named advisers or dates in the text (years appear only inside source URLs).
4. **Sources.** Opened with WebFetch:
   - **USA Taekwondo Kyorugi Competition Rules:** scores rise from trunk punch to trunk kick, head kick and turning kicks; head attacks with the foot only; prohibited acts include kicking below the waist, hitting the head with the hand, grabbing or pushing, attacking after the break command and attacking a fallen opponent; the electronic system scores kicks while judges score punches and turning-kick extras (and head kicks where no head sensors are used); coaches may ask for video review of some calls; required gear as listed in `taekwondo-5-hands-1`; no head contact for any group the junior rules bar. Confirmed for `taekwondo-4-head-1`, `taekwondo-5-head-2` and `taekwondo-5-hands-1`. No score values appear in rung text.
   - **USA Taekwondo Equipment and Hygiene Standards:** short filed nails, no jewelry in kyorugi, long hair tied back with soft ties; the sparring gear list; poom collars. Confirmed.
   - **World Taekwondo Poomsae Competition Rules:** recognized poomsae scored on accuracy and presentation (force and speed, rhythm and pacing, expression of energy); Taegeuk forms named for the lower divisions. Confirmed.
   - **British Taekwondo UK Kukkiwon Office grading guide:** only the Kukkiwon issues dan certification; the lead examiner applies for Kukkiwon dan and poom certificates; minimum periods between grades. Confirmed for the scope note.
   - **AAP martial arts handout** (cited on live Karate and Martial Arts, and reopened here to check breaking): head contact discouraged; fitted, maintained gear; headgear for sparring and for high or flying kicks; doctor's clearance after a suspected concussion. It says nothing on board breaking.
   - **Previously checked (cited on live ladders):** USA Taekwondo Coach Education Program (Martial Arts); NFHS skin-infection protocol (Martial Arts, Karate); Scouting America Personal Fitness and CDC guidelines (Martial Arts, Karate); Red Cross first aid course and YouTube channel (several live ladders).
5. **Originality.** Can-dos are First Rungs' own wording, kept close to the Martial Arts field rungs by design with taekwondo vocabulary; USA Taekwondo, World Taekwondo and Kukkiwon rule, form and rank names are used as labels only. The Personal Fitness merit badge is listed as an outside program, not as First Rungs' own.
6. **Automation check.** Olympic-style kyorugi is partly machine-scored; `taekwondo-5-head-2` asks the learner to say what the sensors decide, what judges and the referee decide, and how sensors can be wrong. Matching partners and clearing a learner for kyorugi or a break stay with the instructor.

## Points checked hardest
- **Counts toward Martial Arts 25, can-do by can-do.** Checked every can-do of field rungs 0, 5, 10, 15, 20 and 25 against the dossier's map; all are met, rung 25 nearly word for word by rung 5. Field 30 (tournament, intermediate rank held, a season without weight cutting) is rightly not claimed. Rung 25 fits the wave-two note on breadth at 0 to 30.
- **Does breaking need its own Safety Gate? No.** The approved Robotics 35 pattern gates the point where a learner, once cleared by a named adult, may use a tool without an adult in the room. Breaking never reaches that point here: it happens only in class or at a grading, with the instructor choosing the board, technique and number and holding the board (or naming a trained adult), never at home, never bricks, tiles, concrete or stacks, and with a doctor's check for pain afterwards. That is the same footing as pad and target work, which the field and Karate hold as safety entries. Two gaps were fixed: the can-do forced a break on every learner whose school breaks, despite the dossier's claim that no learner is pushed to break (now the pad kick stands in where the learner or a parent chooses not to break); and the entry now requires the technique to be shown with control on a pad first and a parent or guardian to know when a break is planned.
- **Sparring gate.** The rung 5 entry is the Martial Arts 25 gate applied to kyorugi, minus the chokes and joint-locks line (kyorugi uses none) and with the Karate line "only in class or club sessions under that instructor, never at home or with friends". Same instructor, readiness sign-off, gear, head-contact and concussion rules, same rung. No separate gate, as the Karate review judged.
- **Distinct from Karate?** Yes, enough. Rungs 1 and 5 are close to Karate's because both map the same field rungs, which is intended. The content that makes it taekwondo sits where it should: the three basic kicks on each leg with chamber, pivot and return (2); holding and kicking targets beside step sparring (3); Taegeuk poomsae and a first break, which Karate leaves out (4); electronic scoring and judging what the sensors decide (5). The automation can-dos also differ (Karate judges a kata video; Taekwondo judges sensor scoring).
- **Calibration and welcome.** Rungs 1 and 2 need only a class and a first grading; real steps follow. No can-do teaches a technique; falls, high and jumping kicks, pads and breaks are all led by the instructor.

## Findings, ranked
1. **Breaking can-do left no opt-out where the school breaks (fixed).** Pad kick now stands in where the learner or a parent chooses not to break; dossier and changelog agree.
2. **Breaking safety entry lacked a pad-first step and parent notice (fixed).** No separate gate needed.
3. **Scope read as if competition at referee-run events were in scope (fixed).** It now says competition belongs to Martial Arts 30, matching the top rung's credentials note and the Karate fix.
4. **"A disputed call can be checked on video replay" overstated the rules (fixed).** Only some calls can be reviewed, at a coach's request.
5. **Head contact for junior divisions:** the USA Taekwondo rules defer to junior rules that were not opened; the gate's "where the learner's division rules allow head kicks" already defers to them. Dossier open question updated. Not blocking.

## Fixes made
`ladder.yaml` scope; rung 4 `taekwondo-4-hands-3` text and safety entry (front matter and body); rung 5 `taekwondo-5-head-2` text; dossier safety paragraph and open question; CHANGELOG line. No can-do IDs changed.

## Follow-ups (shared files)
- `martial-arts`: add `taekwondo` to `feeds` once this merges.
- ICON-MAP row `taekwondo,taekwondo`; institutions.csv rows for USA Taekwondo, World Taekwondo and the Kukkiwon if missing.
- Wave-two batch file: Safety Gates for Jordan: none for Taekwondo (sparring covered by the Martial Arts rung 25 gate; breaking held as an instructor-led safety entry).

## Ready to merge
Yes, as Draft, once checks pass on the pull request. Nothing goes to Jordan from this ladder.
