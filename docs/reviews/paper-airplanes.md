# Review: Paper Airplanes 1.0.0 (skill ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Pull request #432, branch `parallel-07/paper-airplanes`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build.** `npm test` (134 pass), `npm run check` (346 ladders, all pass) and `node site/build.mjs` (346 ladders, 2639 rung pages) pass before and after fixes. `api/_ladders.js` is unchanged. The diff against origin/main touches only `ladders/paper-airplanes/`, `docs/dossiers/paper-airplanes.md` and this review. There is no new icon; `icon: aerospace-engineering` is right, because the parent's rung 0 is a paper plane folded and thrown.
2. **Sources.** The proxy refuses curl to every outside host (403), so the web fetch tool was used on the key pages.
   - NASA Glenn, Four Forces on an Airplane. The old address (`www.grc.nasa.gov/www/k-12/airplane/forces.html`) is now a moved notice. It names `https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/four-forces-on-an-airplane/` as the new address, which is the address the ladder uses. That page is live and covers lift, weight, thrust and drag, as rung 2 claims.
   - NASA Glenn, Beginner's Guide to Aeronautics index (`www.grc.nasa.gov/www/k-12/airplane/`). The fetch tool's stored copy shows a live index. The new home (`www1.grc.nasa.gov/beginners-guide-to-aeronautics/`) is also live. The old index is kept, because the parent and other live ladders use it. See finding 4.
   - Fold 'N Fly. Confirmed as a database of folding instructions, videos and printable plans, with premium features behind a membership. The ladder's "some features need a paid membership" note is accurate.
   - Science Buddies, Variables. Confirmed: independent, dependent and controlled variables, changing one at a time. Science Buddies, Engineering Design Notebook. Confirmed: record research, ideas, sketches and results so another person can follow the work.
   - SDSU Extension, 4-H Aerospace and Rocketry. Confirmed: aircraft and rocketry project with gliders and kites among the exhibit ideas.
   - Scouting America, Aviation merit badge. Confirmed live. Its model options include a foam plate glider (FPG-9) and a rubber-band balsa plane, so it is a fair way to learn at rung 5. The badge is named as a program only and never as our title.
   - PBS KIDS Design Squad. The page is now a video page (canonical `pbskids.org/videos/design-squad`). The title was changed to "Design Squad videos".
   - **Unverified in this session:** Crash Course Kids and Flite Test (YouTube) and 4-H STEM programs. All three are reused from live Aerospace Engineering rungs.
3. **Originality.** The rung text is First Rungs' own. Rungs 2 to 5 restate Aerospace Engineering 5 and 10 can-dos almost word for word (3-heart-1, 2-hands-1, 4-head-1, 5-hands-1, 5-heart-1). This is our own text, reused on purpose so the claim is exact (the Block Coding and Memory Techniques precedent). No NASA, Science Buddies or Fold 'N Fly wording is reused. No merit badge, contest or brand title is used as a rung title.
4. **Template.** Five named rungs: 5, 5, 4, 5 and 5 can-dos. Head, hands and heart are on every rung. IDs use the rung order. Every can-do starts with "Can" and has a mentor check. The required headings are present. Version 1.0.0, status draft. Each rung has three or four ways to learn, of at least two kinds.
5. **Calibration.** See findings 1 to 3.
6. **Safety.** Eyes, roads, latex balloons and hobby knives each follow the parent's own notes (Aerospace Engineering 0, 5 and 10). No law is stated, and none is needed.
7. **Voice.** The pages say "the learner". There is no "kid" (only the proper names Crash Course Kids and PBS KIDS), no hype, no ages or percentages, and no Patrol Family words. "Young learners" in two safety notes names no age. The plans have no dates. The CHANGELOG date follows house practice.

## Findings, ranked
1. **counts_toward Aerospace Engineering 10 holds after one fix.** Field rungs are cumulative (the Brick Building and RC Cars reviews), so every can-do of field rungs 0, 5 and 10 was checked.
   - Field 10 is met one for one: four forces (2-head-1), control surfaces on a model (3-head-1), kit glider trimmed (5-hands-1) and knife and glue (5-heart-1).
   - Field 5 is met: fair test (4-head-1), a table of repeated throws (4-hands-1), balloon or straw rocket (2-hands-1) and persistence (3-heart-1).
   - Field 0 had one gap. `aerospace-engineering-00-head-2` asks for one thing each aircraft *is used for*, but 1-head-2 asked only how each stays up or moves. **Fixed:** 1-head-2 now asks for both, and its mentor check and the dossier map are updated.
   - Field 15 (model rocketry under the safety code) is rightly not claimed and is the top rung's `next`. Topping out at field 10 matches Simple Machines (Mechanical Engineering 10). It sits below Brick Building and Chain-Reaction Machines (15) and Bridge Building (20), which fits a ladder whose first four rungs need only paper, clips, tape, a balloon and a stopwatch. Rungs 1 to 4 step evenly (fold and throw, forces, trim, fair tests), and rung 5 adds the kit glider. This is well inside wave two's breadth on 0 to 30.
2. **Not counting toward Aviation (Piloting) is the right call.** That reference field (PR #424) has these low rungs:
   - Rung 0 is "Not started". A claim there would be empty.
   - Rung 5 is a real introductory passenger flight.
   - Rung 10 is cadet orientation flights at the controls.
   - Rung 15 adds sectional charts, weather reports, airports and a simulated flight on top of lift, controls and instruments.

   Paper airplanes meet none of these whole. Under the cumulative rule, a claim at 15 would also need the real flights at 5 and 10. The batch line names aviation-piloting as a target, but an honest "none" beats a loose claim, and `feeds` plus the scope sentence record the link. **Follow-up for PR #424 (not this PR's file):** its scope says "Planned skill ladders for the early rungs: Paper Airplanes and Flight Simulation". That reads as if Paper Airplanes counts toward an early rung. It should say Paper Airplanes feeds the field without claiming a rung, or name Ground School and Flight Simulation as the feeders for rung 15.
3. **Power lines (fixed).** Rung 1 let a plane "near a power line" be "fetched by an adult". Rung 5 said only that the adult "never climbs near power lines". Both now say that nothing on or near a power line is touched or fetched, and that an adult calls the electric utility. The dossier is updated to match.
4. **NASA addresses (note, not blocking).** NASA Glenn has moved its Beginner's Guide to `www1.grc.nasa.gov/beginners-guide-to-aeronautics/`. Individual old pages now show moved notices, and the Four Forces page is one of them. The old index still loads, and the parent uses it. A later link pass across all ladders should move every `www.grc.nasa.gov/www/k-12/airplane/` link to the new home at once, not one ladder at a time.
5. **5-head-1 physics (fixed).** "A light, stiff balsa or foam glider glides farther" put the cause on lightness. A paper plane is also light. The better glide comes from a stiff, true wing that keeps its shape. The can-do is reworded to say so.
6. **Design Squad title (fixed).** The page is now a video page. The title no longer promises engineering challenges.

## Fixes made
- `rungs/first-folds.md`: 1-head-2 adds "one thing each is used for" (field 0 gap), and its mentor check is updated in both places. The 1-heart-1 safety note now covers power lines.
- `rungs/gliders.md`: 5-head-1 wording on why a kit glider glides better. The 5-heart-2 safety note now covers power lines.
- `rungs/fair-tests-and-flight-logs.md`: Design Squad title.
- `docs/dossiers/paper-airplanes.md`: field 0 map and the roads and power-line safety line.

## Safety Gate
I agree with the drafter: no new gate. Each hazard reuses a parent pattern already in Aerospace Engineering:
- eyes and launch lines (rung 0);
- balloon rockets at targets with an adult, and latex balloons kept from young children (rungs 0 and 5);
- hobby knife and glue with an adult close by in a ventilated room (rung 10, the Robotics 35 pattern below its gate).

Roads and power lines are handled by never chasing a plane and leaving power-line recoveries to an adult and the utility. Nothing here is beyond a parent's ordinary supervision, so nothing needs to go to Jordan.

## Ready to merge
Yes, as a Draft, once checks pass. Finding 2's follow-up belongs to PR #424.
