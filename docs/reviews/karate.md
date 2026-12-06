# Review: Karate 1.0.0 (skill ladder)

Written by the Independent Review (did not write the draft), on branch `parallel-02/karate`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 fail), `npm run check` (250 ladders, all checks passed) and `node site/build.mjs` (250 ladders, 2019 rung pages) pass before and after the fixes. `git diff --name-only origin/main...HEAD` shows only `ladders/karate/`, `docs/dossiers/karate.md`, `icons/karate.svg` and this review.
2. **Format.** Five named rungs with 6, 5, 5, 6 and 5 can-dos (27). Head, hands and heart on every rung. Every can-do starts with "Can", is yes/no observable and has a mentor check repeated in the body. IDs use the rung order (`karate-4-head-3`). Required headings present; every rung has three or more kinds of ways to learn. Version 1.0.0, status draft, credit to First Rungs, `counts_toward` names a field only (martial-arts 25).
3. **Voice and separation.** "The learner" throughout; no "kid(s)", exclamation marks, emoji, hype, Patrol Family words, named advisers or dates in the text (years appear only inside source URLs).
4. **Sources.** Opened with WebFetch:
   - **WKF Kumite Competition Rules:** yuko for punches and strikes, waza-ari for body kicks, ippon for head kicks; head techniques stop short with light skin touch at most and larger stopping distances for cadets and under-14s; no throat contact; compulsory mitts, gum shield, shin and foot protection, body protector and groin guard, with a helmet and external body protector for under-14s; prohibited behaviour includes excessive contact and attacks to the joints, groin and throat. Confirmed for `karate-4-head-1`, `karate-5-hands-1` and the dossier; paraphrased, not copied.
   - **USA Karate American Development Model summary:** play and basic kihon first; kihon, kata and safe kumite drills next, with first bracketed novice competition under modified rules; specialization later. Confirmed; stage names used only in the dossier.
   - **USA Karate ADM guidance for U12:** natural body weight, no weight cutting, no dehydration or food restriction, no extra training load for an event; nothing on contact or equipment. Confirmed, and the dossier says so.
   - **Previously checked (cited on live ladders):** AAP martial arts handout, USA Karate Coaching Certification Program and Officials licensing (Martial Arts); Scouting America Personal Fitness and CDC guidelines (Martial Arts, Yoga); Red Cross first aid course and YouTube channel (several live ladders).
5. **Originality.** Can-dos are First Rungs' own wording, kept close to the Martial Arts field rungs by design with karate vocabulary; WKF and USA Karate level and score names used as labels only. No program name presented as First Rungs' own.
6. **Automation check.** Kata videos are routine; `karate-4-head-3` asks the learner to judge a video against the instructor's teaching. Matching partners and clearing for kumite stay with the instructor.

## Points checked hardest
- **Counts toward Martial Arts 25, can-do by can-do.** Checked every can-do of field rungs 0, 5, 10, 15, 20 and 25 against the dossier's map. All met, with one small gap: field `-00-heart-1` asks the learner to wait for a turn, which `karate-1-heart-1` did not say (fixed). Field 25 is met nearly word for word by rung 5, with the helmet "where required" standing in for the field's headgear. Field 30 is rightly not claimed (tournament, intermediate rank held, a season without weight cutting, results with respect). Rung 25 sits well inside the wave-two note that a skill's top rung rarely needs to go beyond field 40, and the ladder gives breadth on 0 to 30 as asked.
- **Is a separate Safety Gate needed? No: covered by the Martial Arts 25 gate.** The drafter's text is the field gate with "live practice" read as kumite, minus the chokes and joint-locks sentence (karate kumite uses none; dropping it is correct, so option (b) is not needed) and plus one sentence on where kumite happens. That sentence as drafted ("only in class or at a referee-run event") widened rung 5 to events, which the scope and the field place at rung 30 under their own safety entry; it now reads "only in class or club sessions under that instructor, never at home or with friends", which restates the field gate's own "only in a class or club" and opens no new risk. Same instructor, same readiness sign-off, same gear, head-contact and concussion rules, same rung. This matches the Improv and Acting Basics reviews, where a skill that opens no risk beyond its field's gate holds no gate of its own. The safety entry stays on `karate-5-hands-2` and now says it is the field gate applied to kumite.
- **Head contact.** The WKF allows light skin touch to the head with stopping distances; the AAP discourages head blows. The inherited wording (discouraged; light and controlled where division rules allow any) handles both.
- **Calibration and welcome.** Rungs 1 and 2 need only a class and a first grading; rung 3 is the slow partner step; rung 4 adds the rules, concussion signs and a first kata; rung 5 is first kumite. Real steps between them. Breaking, weapons, knockdown sparring and competition are out of scope; no can-do teaches a technique.

## Findings, ranked
1. **The drafted gate sentence pulled referee-run events into rung 5 (fixed).** Competition belongs to Martial Arts 30.
2. **No separate gate needed; the Martial Arts 25 gate covers the rung (fixed in the safety label, scope, dossier and changelog).** The scope's claim that the gate was followed "word for word" was also not accurate (fixed).
3. **Field `-00-heart-1` "wait for a turn" missing from `karate-1-heart-1` (fixed).**
4. **WKF kata rules not opened** (the dossier says so); `karate-4-head-1` names kata judging only as technique and athletic performance. Unverified for kata detail; not blocking.
5. **Option (c), "never at home or with friends" in the field gate:** a reasonable wording note for the Martial Arts ladder's next revision, not a Jordan item; the field already lists sparring outside class as a not-yet sign.

## Fixes made
`ladder.yaml` scope; rung 1 (`karate-1-heart-1` text); rung 5 safety entry label and the where-kumite-happens sentence (front matter and body); dossier mapping, safety paragraph and open question; CHANGELOG line. No can-do IDs changed.

## Follow-ups (shared files)
- `martial-arts`: add `karate` to `feeds` once this merges; optionally add "never at home or with friends" to the rung 25 gate at its next revision.
- ICON-MAP row `karate,karate`; institutions.csv row for the World Karate Federation if missing.
- Wave-two batch file: Safety Gates for Jordan: none for Karate (covered by the Martial Arts rung 25 gate).

## Ready to merge
Yes, as Draft, once checks pass on the pull request. Nothing goes to Jordan from this ladder.
