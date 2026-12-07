# Review: Civil Air Patrol Service 0.1.0 (reference skill ladder)

Written by the Independent Review for stream Callings B (did not write the draft), on branch `callings-b/civil-air-patrol-service`, PR #878. Queue line U50.

**Verdict: PASS WITH FIXES**

## Checks
1. **Kind and format.** A reference skill ladder: five named rungs, light rung pages (summary, standard's level, evidence, credentials, ways to learn), no can-dos, `external_standard` as a list with level mappings. Version 0.1.0 like other new reference ladders; status draft; credit to First Rungs. `node tools/check.mjs` passes.
2. **Mapping checked against Civil Air Patrol's own pages.** The Stripes to Diamonds page confirms Phase I the Learning Phase from Achievement 1, Phase II the Leadership Phase from Achievement 4, Phase III the Command Phase from Achievement 9 and Phase IV the Executive Phase from Achievement 12; the Wright, Mitchell, Earhart, Eaker and Spaatz award pages all resolve. One phase per rung, with the adult member who trains others at rung 5 (ruling 8b). Requirements, tests and regulations are never restated; every rung points to Civil Air Patrol's pages.
3. **Sources.** All thirteen Civil Air Patrol URLs resolve. No text copied.
4. **Catalog and voice.** New id with catalog row (Technology; parents aviation-piloting and emergency-management), ICON-MAP row, icon and API id. U50 ticked with the PR link. "Civil Air Patrol" and the ladder id are added to `VOICE_ALLOW` in tools/check.mjs, as FOLLOWUPS asked: the organization's proper name keeps its own words, and nothing else of the voice rule is loosened. The word appears only as that name; no borrowed brand idiom.
5. **Safety.** Body safety lines point to Civil Air Patrol's own cadet protection, the ratified Aviation (Piloting) real-flight gate for orientation flights and the ratified Emergency Management rung 50 gate for emergency services. No new gate.

## Fixes made on the branch
1. **Rung 5 prerequisite.** Adult Member Service listed the Executive Phase as a prerequisite, while its own summary (rightly) says an adult who was never a cadet may reach it. Prerequisites set to none; `next` from rung 4 still leads there.
2. Removed a stray `node_modules` symlink the branch had committed.

## Follow-ups
None for Jordan.
