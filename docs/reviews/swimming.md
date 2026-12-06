# Review: Swimming 1.0.0 (skill ladder, new draft)

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the draft). Pull request #36, branch `ladder/swimming`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (33 pass, 0 fail), `node tools/check.mjs` (16 ladders, all pass), `node site/build.mjs` (16 ladders, 150 rung pages) all pass, before and after fixes and after merging main.
2. **Format.** Five named rungs (Water Comfort, Water Competent, Deep-Water Swimmer, Strong Strokes, Lifeguard-Ready), 30 can-dos, six per rung, head, hands and heart on every rung. IDs use the rung order number (`swimming-1-head-1`), per the skill-ladder ruling. Every can-do starts with "Can", is yes/no observable and has a mentor check. No ages, percentages, points, "children"/"child" or borrowed brand words in rung text; no kid data. Version 1.0.0 is right for a first release. Icon `icons/swimming.svg` already exists.
3. **Links.** Every ways-to-learn URL returns 200 to a browser request (Red Cross pages, USA Swimming, YouTube). scouting.org pages answer 403 to scripts; the swimmer test and Lifesaving merit badge pages were opened by fetch and confirmed. The Open Library ID for *Total Immersion* (OL15840557W) resolves but its title could not be confirmed in this run (Open Library served a human-verification page); worth a recheck in the nightly link check.
4. **Sources spot-checked.**
   - Red Cross Learn-to-Swim, kids: six levels named exactly as the ladder has them (Introduction to Water Skills, Fundamentals of Aquatic Skills, Stroke Development, Stroke Improvement, Stroke Refinement, Swimming and Skill Proficiency), with parent-participation lessons and Preschool Aquatics below: confirmed.
   - Red Cross water competency (infographic, "skills to save your life in the water"): enter deep water, resurface and stay afloat, turn and find an exit, swim to it, exit without a ladder: confirmed; rung 2 hands-1 follows it in its own words without the distances or times.
   - Red Cross Lifeguard Preparation page: it is the prerequisites page for the Lifeguarding course (not a separate course); the deep-water prerequisite is a continuous swim with legs-only treading, then a timed swim with a deep retrieval of a weight and a return on the back and an exit without a ladder; the course has a minimum age. Rung 5 hands-1 matches it and does not restate numbers: confirmed.
   - YMCA stages (A Water Discovery, B Water Exploration, One Water Acclimation, Two Water Movement, Three Water Stamina, Four Stroke Introduction, Five Stroke Development, Six Stroke Mechanics): confirmed.
   - Scouting America swimmer test (feet-first jump into deep water, swim with a sharp turn ending on a resting backstroke, then float): confirmed; fits rung 3.
   - Lifesaving merit badge (prerequisite: Swimming merit badge plus a long continuous multi-stroke swim; covers tows and escapes): confirmed; the crosswalk note that it goes further than rung 5 is right.
5. **Originality.** Can-dos and pages are First Rungs' own wording. Programs appear by level and stage name only; no Red Cross, YMCA or merit badge skill lists are copied.
6. **Automation check.** Sound: drowning-detection systems are noted, and the human parts (judging a spot, knowing your limits, watching others) stay.

## Points checked hardest
- **Authored or reference? Authored is right; catalog corrected.** The catalog row listed `swimming` as a skill *reference* ladder mapped to Red Cross Learn-to-Swim. Under PACKET a reference ladder carries no authored can-dos and maps a leading standard. That does not fit here: the Red Cross levels are copyrighted (the catalog itself says "name levels only"), stop at stroke proficiency, and cannot reach "Lifeguard-Ready"; Scouting's classifications are pass/fail gates; the lifeguard entry standard sits on top. The Coordinator queued it with five named rungs, like Skiing. The draft writes its own can-dos and maps Red Cross, YMCA and Scouting side by side in `credential_crosswalk` by level name only, never their text. That is an authored skill ladder with programs mapped, not copied, which PACKET allows. Fixed: `catalog/catalog.csv` swimming row changed to `authored`, with a note saying why. No ruling needed; if Jordan ever wants a pure reference ladder for Red Cross Learn-to-Swim, it would be a separate id.
- **counts_toward aquatics rung 30: correct id.** The catalog's field ladder is `aquatics` (Swimming and Aquatics). `counts_toward` and rung 5 `next` use that exact id. No aquatics ladder exists yet; the CHANGELOG marks the rung as a proposal to reconcile when it is drafted. 30 (not 40) is reasonable: this ladder stops before lifeguard certification, which should sit around 30 to 40 of the field.
- **Rung 5 tows and escapes must point to the Red Cross course, never teach the procedure (fixed).** The can-do names the outcome only (tow with a buoyant aid, break free from a grab) and gives no step-by-step method, which is fine. But the page did not point to the Red Cross Lifeguarding course for them, and its "Junior Lifeguarding" link (a class-listing URL) now opens the general lifeguard training page, not a junior course. Fixed: the link is replaced by the Red Cross Lifeguarding course page, and the safety entry on `swimming-5-hands-2` and the Safety section now say the ladder names these skills but does not teach them; they are learned in the Red Cross Lifeguarding course (or the Lifesaving merit badge) with a certified lifeguard or lifeguard instructor.
- **Rung 2 open water only in a life jacket: present.** Rung 2's Safety section says open water only in a guarded area or with a qualified adult present, and in a fitted life jacket while at this rung; the FOR-JORDAN Safety Gate states it with options.
- **Safety on every rung: present.** Every rung has a non-empty `safety` list and a Safety section saying never swim alone. Deep water (rungs 2 to 5) and open water (rungs 2 and 3, and rung 5's lake scenarios) need a lifeguard on duty or a qualified adult present. Rung 1 keeps kids in shallow water within an adult's reach or in a lesson. Dives (spinal injury) and breath-holding or fast breathing before underwater swims (blackout) are gated at 4 and 5. Help is "reach or throw, never go" at every rung from 2 up.
- **Credential placements.** Red Cross 1–2 / YMCA A–Two at rung 1, Red Cross 3 plus water competency / YMCA Three / Scouting beginner at 2, Red Cross 4 / YMCA Four / Scouting swimmer at 3, Red Cross 5–6 / YMCA Five–Six / Swimming merit badge at 4, Lifesaving merit badge, current CPR and the Lifeguarding swimming evaluation at 5: all sensible and all labelled proposals.

## Findings, ranked
1. **Rung 5 tows and escapes not pointed to the Red Cross Lifeguarding course; Junior Lifeguarding link opens the wrong page (fixed).**
2. **Catalog says reference, ladder is authored (fixed in the catalog; authored is right).**
3. **Dossier named a "Parent and Child" level the Red Cross page no longer uses (fixed: "parent-participation lessons").**
4. **Open Library ID for *Total Immersion* not confirmed this run (left for the nightly link check; not blocking).**

## Merge with main
Merged `origin/main` (which removed leftover conflict markers from `ops/FOR-JORDAN.md` and made the checks fail on markers). No conflict markers remain anywhere in `ops/`, and the Swimming Safety Gate entry is still under Safety Gates in `ops/FOR-JORDAN.md`.

Ready to merge as Draft once `checks` pass on the pull request.
