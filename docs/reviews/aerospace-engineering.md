# Review: Aerospace Engineering 1.0.0 (new field ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #223, branch `parallel-07/aerospace-engineering`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 failures), `npm run check` (all pass, 144 ladders) and `node site/build.mjs` pass before and after the fixes. `api/_ladders.js` is unchanged. The diff against origin/main touches only `ladders/aerospace-engineering/`, `docs/dossiers/aerospace-engineering.md` and this review.
2. **Format.** Fifteen rungs (0 to 100 by tens, plus 5, 15, 25 and 35), 65 can-dos, each rung with head, hands and heart, each can-do starting with "Can" and carrying a mentor check. IDs follow `aerospace-engineering-NN-facet-n`. Version 1.0.0, status draft, credits name First Rungs. Required headings present. No ages, percentages or points in rung text.
3. **Sources.** curl is refused by the proxy (403), so the web fetch tool was used on the key pages:
   - NASA Student Launch: middle and high school teams qualify through the American Rocketry Challenge or Rockets for Schools; PDR, CDR, FRR and LRR, then a post-launch review; nine months. Matches the dossier and rung 50.
   - American Rocketry Challenge: grades 6 to 12; rockets carry a raw egg to an altitude and duration target. Matches rung 40.
   - NAR Junior HPR Level 1 Participation Program (https://nar.org/JuniorHPRParticipationProgramProcedures) and Tripoli certification (https://tripoli.org/Certification): opened in review; see finding 1.
   - CAP aerospace education: opens; carries an unexplained "Paused" heading; the rocketry STEM kit is still listed. Kept as a way to learn at 25 and 30.
   - nar.org and tripoli.org home pages open but hold no certification detail; replaced with the specific pages.
   - **Unverified in review** (not reopened; the drafter opened or reused them from live ladders): Scouting America merit badge pages, O*NET 17-2011.00, CanSat, OpenRocket, NAR Model Rocket Safety Code, ABET 2025-2026 criteria, NCEES FE, AIAA DBF, Embry-Riddle catalog, MIT OpenCourseWare courses, NASA Glenn, NASA STEM, 4-H and SDSU Extension, PhET, OpenStax, FAA PHAK, SparkFun, WPI battery safety, and the YouTube channels. A curl link check should confirm them.
4. **Originality.** Can-dos are written fresh. The NAR code is summarized as a few named rules, not reworded line by line. No rung title uses a merit badge title; the badges appear only as cited credentials and a way to learn.
5. **Calibration.** 0 (curiosity, a paper plane), 50 (NASA Student Launch team member through design reviews, calculus mechanics) and 100 (master's graduate who defends an architecture and leads a team to a test) sit right on the scale. 0 to 30 steps evenly: fair test (5), trimmed glider and four forces (10, same as RC Aviation 10), kit rocket under the code (15), predict and measure (20), lift, orbits and flight data (25), original design to requirements (30). First launch at 15 is below Physics 30, which is right for the rocketry parent: Physics treats the rocket as one application, and Model Rocketry needs a gated parent rung below its top. Original design at 30 (a glider or kit-derived rocket) below RC Aviation's own RC design at 50 is sound. ARC at 40 and Student Launch at 50 match Robotics (FTC/VEX at 40, FRC at 50). Bachelor's, FE, CanSat, university Student Launch and DBF member at 70, DBF lead designer at 80 and master's at 100 match RC Aviation, Robotics and Electronics. HPR Level 1 at 50 is generous but fair beside a Student Launch team.
6. **Safety.** Real hazards are gated: rocketry at 15 (NAR code, certified motors only, adult in charge), shop tools, composites, lithium and wind tunnels at 35 (Robotics 35 and Chemistry 25 patterns, named), high-power rocketry at 50, lab and institutional approval from 60 up. Every rocketry rung repeats the no-homemade-motors line, and no page gives instructions for anything energetic.
7. **Voice.** No "kid"/"kids", hype words or Patrol Family idiom. "Young children" appears only in safety notes about choking and button batteries, which VOICE.md allows.

## Findings, ranked
1. **High-power eligibility was vague (fixed).** Rung 50 and the crosswalk said only that each organization sets its own rules and linked to home pages that say nothing about certification. Both NAR and Tripoli reserve full Level 1 for adults. Younger learners take part only through NAR's Junior HPR Level 1 Participation Program or Tripoli's Mentoring Program, where a certified adult sponsor buys and handles every motor. Rung 50's safety note, credentials, way to learn, the crosswalk and sources now say this and link the specific pages, with no ages in rung text.
2. **Calibration drift outside this ladder (not blocking).** Drone Operations maps the Aviation merit badge at 20; this ladder and RC Aviation map it at 30. Follow-up for the consolidation pass: move Drone Operations to 30 or note why its drone option sits lower.
3. **CAP page shows "Paused" (not blocking).** The heading is unexplained and the rocketry kit is still listed. Recheck before promotion beyond Draft.
4. **Many links unverified in review (not blocking).** See Checks 3; most are reused from live ladders.

## Fixes made
- `rungs/050.md`: safety note names the junior high-power programs and the adult sponsor; NAR credential now reads "High Power Rocketry Level 1 certification, or the Junior HPR Level 1 Participation Program" with its procedures page; Tripoli credential and way to learn link the certification page.
- `ladder.yaml`: HPR crosswalk note and URLs, and the NAR and Tripoli source URLs, updated to match.
- `docs/dossiers/aerospace-engineering.md`: review additions recorded.

## Safety Gate note
- **Rung 15 (model rocketry):** agree with (a). It reuses the Physics 30 wording and adds a confirmation over several launches before less close supervision.
- **Rung 35 (shop tools, composites, lithium, wind tunnels):** agree with (a), on the Robotics 35 and Chemistry 25 patterns as named.
- **Rung 50 (high-power rocketry):** agree with (a), now with the junior programs and adult sponsor named, which makes the gate match how NAR and Tripoli actually admit younger flyers.
