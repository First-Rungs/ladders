# Review: Paddlesports 1.0.0 (field ladder, new draft)

Independent Review (did not write the draft). Pull request #169, branch `parallel-01/paddlesports`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 fail), `npm run check` (all pass) and `node site/build.mjs` pass before and after fixes. The branch touches only the allowed paths: `ladders/paddlesports/`, `docs/dossiers/paddlesports.md`, `icons/paddlesports.svg`, `ops/parallel-200/batch-01.md`, and now `docs/reviews/paddlesports.md`.
2. **Format.** Authored field ladder, 15 rungs (0, 5, 10, 15, 20, 25, 30, 35, 40, then every 10 to 100), finer rungs where most learners will be. Every rung has 5 or 6 can-dos with head, hands and heart, IDs in pattern, "Can ..." throughout, mentor checks, a prerequisites and next chain, a non-empty safety list, three or more kinds of ways to learn, and the required body headings.
3. **Sources opened in review (12 calls: 9 WebFetch, 3 WebSearch; curl to outside hosts is refused by this session's proxy).**
   - ACA certified instructor policies: names Level 3 River Kayaking and Level 5 River Canoe and River Kayak (ratio list only); Level 1 and 2 are named only generically; only Instructor Trainers and Instructor Trainer Educators certify instructors. No swiftwater content.
   - ACA Level 1 Introduction to Kayaking skills course: sheltered flat water within swimming distance of shore; manoeuvres, safety and rescue, boat-based rescues; leads to Level 2 Essentials of Kayak Touring, Essentials of River Kayaking and sit-on-top surf.
   - ACA river kayak course listing: Level 1 Introduction, Level 2 Essentials of River Kayaking, Level 3 River Kayaking, Level 4 Whitewater Kayaking, Level 5 Advanced Whitewater Kayaking.
   - ACA Level 2 Essentials of River Canoeing (Class I moving water) and Level 3 River Canoeing (Class I-II) skills courses.
   - ACA Level 4 Swiftwater Rescue Instructor criteria: Class II-III; first aid and CPR; matching skills course; certified at an exam run by ACA Instructor Trainers or Instructor Trainer Educators.
   - ACA Level 5 Advanced Whitewater Canoeing Instructor criteria: Class III-IV; needs Level 4 Whitewater instructor, Level 4 courses taught and a Level 4 Swiftwater Rescue course.
   - ACA How to become an Instructor Trainer or Trainer Educator: IT needs time as an active instructor, reported courses, a lead-taught workshop under an ITE and committee approval; ITE needs time as an IT in good standing and courses at the highest level.
   - British Canoeing Awarding Body, Which qualification is right for me: Paddlesport Instructor, Paddlesport Leader, Paddlesport Touring Leader, Coach Award (sheltered, moderate, advanced water), discipline Leader and Advanced Leader awards. No Performance Coach on this page.
   - US Rowing certification requirements: Levels 1, 2 and 3 only, with current CPR and first aid, boater safety, background check, SafeSport and continuing education. No "high performance" title.
   - American Whitewater Scale of River Difficulty: confirms the name "International Scale of River Difficulty" and the class names.
4. **Links.** Every ways_to_learn URL was opened by the drafter or in this review, or is reused unchanged from the live Aquatics and Swimming ladders (Red Cross swim lessons, lifeguarding classes and YouTube channel; not reopened). No link was status-checked by script: unverified here, left to the nightly link check.
5. **Originality.** Rung text is in First Rungs' own words; only course, badge and award names come from the publishers. Merit badge names appear only as cited credentials.
6. **Voice.** "The learner" throughout; no "kid", ages, percentages, points, Patrol Family words, hype or dates in new text.
7. **Automation check.** Sound: rungs 40 and 50 ask the learner to judge gauges, forecasts and apps against the water, not to read data a tool reads.
8. **Icon.** Own icon, a canoe on a wave line with a green paddle; rendered at 64 and 24 px; reads clearly in house style. Skill ladders may share it.

## Points checked hardest
- **ACA level placements (fixed).** The draft placed "Level 4 and 5 River" at 80 and had the Level 3 river instructor leading Class II-III. Opened course documents show Level 3 River is Class I-II, Level 4 is Whitewater, Level 5 Advanced Whitewater is Class III-IV, and Level 2 has a river branch on Class I. Now: Level 1 Introduction at 20 (removed the vague beginner credential from 10), Level 2 touring at 30, Level 2 river at 35, Level 3 River skills at 40 and instructor at 70 (Class I-II), Level 4 Whitewater instructor at 80 (Class III), Level 5 Advanced Whitewater instructor at 90 (Class III-IV). Rung 70, 80 and 90 text matches.
- **Rung 100 anchor (fixed).** The ITE requires time as an Instructor Trainer first and mentors IT candidates: it is a career step beyond a highly capable 24-year-old in most cases, like PSIA examiners above the skiing field ladder's top (Alpine Level 3 at 100) and the IFMGA licence at Outdoor Leadership and Guiding 100. Rung 90 now holds Level 5 instructor plus Instructor Trainer; rung 100 holds Instructor Trainer at the highest environment level and mentors trainer candidates; the ITE is mapped at 100 as "the top edge of this rung and often beyond". Title changed to "Mentors instructor trainers and shapes the field".
- **Swiftwater rescue instructor at 80 (fixed).** Issuer named: ACA Level 4 Swiftwater Rescue Instructor (criteria opened; Class II-III). Rescue 3 not opened, not mapped. Rung 50's rescue course renamed to the ACA Level 2 Essentials of River Safety and Rescue or Level 3 River Safety and Rescue (titles seen, contents unverified).
- **Side references (fixed).** British Canoeing names now come from the British Canoeing Awarding Body itself; "Performance Coach" (from the Glenmore page) was not found there and is dropped; leader and coach awards placed at 60, 70 and 80 by environment. US Rowing "Level 3 high performance" renamed "Coach certification Level 3" and moved from 90 to 80, since a rowing coach path above 80 is not shown by any opened page. Paddle Canada was never opened: not mapped (unverified).
- **Merit badges at 20 to 25 here versus Aquatics 40 (kept, note kept).** Paddlesports is right for the paddling skill: the Canoeing and Kayaking badges cover strokes, capsize, re-entry and rescues of the kind rung 20 asks for. Aquatics 40 is a lifeguard rung that carries a light paddling can-do and cites the badges for that part only. Both stand; the follow-up note for a maintainer stays in the batch file.
- **Rung 15 restating the swimmer test (fixed).** The Deep-Water Swimmer rung stays as the prerequisite and the Scouting America swimmer test as the credential; the can-do `paddlesports-15-hands-1` now asks for something paddling-specific (float and swim a short way in a fastened life jacket in guarded deep water and be helped back to a dock or held boat). Title and summary adjusted.
- **Safety lists (fixed).** The draft repeated "Same supervision as the first Hands can-do ... a qualified adult or certified instructor in charge" on every second and third hands can-do, which read wrongly on rungs 60 to 100 where the learner is the instructor. Each line is now specific. At 15 and 20 the Safety Gate was pinned to the wrong can-do (swimmer test; strokes); it now sits on the capsize drill (15-hands-3) and the re-entry drill (20-hands-2). Rung 20 throw-bag practice now says the thrower stays on land and never ties on.
- **Master calibration of 90 to 100.** Checked against Outdoor Leadership and Guiding 90 to 100 (program design, staff development, accreditation self-study; IFMGA at 100) and Skiing Field (Alpine Level 3 at 100). After the fix, 100 asks for top-environment trainer certification, standard design from incident evidence, systems reviews and leading Class IV or exposed open water, which is master level without requiring a decade-long title.
- **Rungs 0 to 30.** Each can-do is observable and safe: life jacket fastened on every water rung, never alone, a qualified adult or certified instructor in charge, warm calm water for drills. Rung 20's rescue order now uses the approved water rescue pattern wording (call for help, reach, throw, row, and go only as a trained rescuer). No technique is taught step by step.

## Findings, ranked
1. ACA Level 4/5 placement and river classes at 70 to 90 wrong. Fixed.
2. Rung 100 anchored on ITE, beyond the master scale for most. Fixed (ITE at the top edge of 100; IT at the highest level anchors 100).
3. Safety Gates at 15 and 20 attached to the wrong can-dos; boilerplate supervision lines wrong at 50 to 100. Fixed.
4. Swiftwater rescue instructor without issuer. Fixed (ACA Level 4 Swiftwater Rescue Instructor).
5. British Canoeing Performance Coach and US Rowing "high performance" names not supported. Fixed.
6. Rung 15 can-do duplicated the Swimming rung. Fixed.
7. Rung 60 "Not yet" doubled wording. Fixed.
8. ACA Level 2 touring and Level 4 whitewater criteria, River Safety and Rescue contents, British Canoeing environment definitions, US Rowing level contents, Paddle Canada, Rescue 3 and the "at least three boats" group size: unverified, not blocking.
9. Ways-to-learn links not script-checked (curl refused): unverified, not blocking.

The ladder is a sound parent for the canoeing, kayaking, rowing and whitewater skill ladders: their tops should land at rungs 20 (canoeing, kayaking), 25 (rowing) and 35 to 40 (whitewater).
