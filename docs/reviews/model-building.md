# Review: Scale Model Building 1.0.0 (new skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #210, branch `parallel-07/model-building`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test`, `npm run check` (135 ladders, all pass) and `node site/build.mjs` pass before and after the fixes. `api/_ladders.js` is unchanged. The diff touches only `ladders/model-building/`, `docs/dossiers/model-building.md`, `docs/reviews/model-building.md` and `icons/model-building.svg`.
2. **Sources.** The proxy refuses curl to outside hosts, so links were checked by web fetch.
   - IPMS USA National Contest Rules: judging on construction, finish, realism and scope of effort, with accuracy used to rank similar models; juniors are pre-teen and teen; an adult may coach but not build any part of a junior entry; conversions need significant structural change; computer design and 3D printing do not count as scratch-building; first, second and third in each category. All match the dossier and rung 4.
   - Scouting America Model Design and Building merit badge: own scaled plans, kits not allowed, architectural, structural, process, mechanical and industrial models, presenting to a counselor. It also asks for a special-effects model, which the dossier now mentions. The dossier's "updated for 2026" is now "current requirements".
   - Modeler's Guide to IPMS Contests, Competition Handbook and Judges Guide, the 2026 "What Judges Look For" slide show (seams and alignment first, then paint, decals and weathering, accuracy as tie-breaker), both Scalemates book listings (Kalmbach), ACMI seals (AP and CL): confirmed.
   - Canon Creative Park redirects to creativepark.canon and offers free paper crafts. The link is updated.
   - IPMS USA "judging discussion paper": one member's 2022 reform proposal, not a learning resource. It is replaced at rung 3.
   - ACMI classroom safety page: not opened in review (unverified here; it is live on Drawing and Painting).
3. **Originality.** The can-dos are written fresh. No IPMS or merit badge wording is reused, and the badge title is used only as a credential.
4. **Template and format.** Four named rungs, 4/5/5/5 can-dos, head, hands and heart on each, IDs follow the pattern, version 1.0.0 draft, required headings present, credits correct.
5. **Calibration.** The steps are even: snap-fit or card model, then glued and brush-painted kit, then research, airbrush and weathering, then original work shown in public. The top sits where a committed young builder aims. See the counts_toward finding.
6. **Safety.** Gates on every rung: knives and cutters (1), solvent cement, CA glue and paints (2), airbrush only in a booth vented outdoors with a fitted respirator, plus solvent rags (3), rotary tools, resin and filler dust (4). Statements are accurate and reuse the house patterns. No mixing ratios are given.
7. **Voice.** No kid words, hype, Patrol Family words, dates in plans, ages or percentages in rung text.

## Findings, ranked
1. **counts_toward was empty (fixed).** No RC Aviation rung is met in full: rung 0 needs paper-airplane trimming and flying-field conduct, and rung 10 needs a glider that flies. Adding flying to a static-model ladder would distort it. Industrial and Product Design (live on main) rung 10, Makes a simple model, fits: knowing what a model is for and choosing a material, building a model safely with hand tools and glue, trying it and changing the idea from what it shows, and cleaning up. Rung 4 met all of it except the try-and-change step, so its plans can-do now adds a card or foam mock-up that tests the main shapes and changes the plans. This is a real scratch-building practice. Industrial Design's scope lists models and prototypes, and its rung 10 already cites the Model Design and Building merit badge. The batch line names RC Aviation, so the Coordinator should note the change of target.
2. **Weak way to learn at rung 3 (fixed).** The judging discussion paper is replaced by the IPMS USA Competition Handbook and Judges Guide.
3. **Stale link and small dossier inaccuracies (fixed).** The Canon URL is updated. The merit badge's special-effects model is mentioned, and "updated for 2026" is corrected.

## Fixes made
- `rungs/scratch-build-and-show.md`: head-1 adds the mock-up step, with its mentor check, the "How a mentor checks it" line and the example updated to match.
- `ladder.yaml`: `counts_toward: industrial-design 10`. The scope sentence is updated.
- `rungs/airbrush-and-weathering.md`: the Competition Handbook replaces the discussion paper.
- `rungs/first-kit.md`: the Canon Creative Park URL is updated.
- `CHANGELOG.md` and `docs/dossiers/model-building.md`: record the counts_toward decision and the sources opened in review.

## Safety Gate
I agree with the drafter's recommendation (a): gates on rungs 1 to 4. A qualified adult confirms knife work, solvent gluing and painting, airbrushing (vented booth, fitted respirator, sign-off on setup, spraying, cleaning and storage, and an adult at every session with solvent lacquers while the learner is a minor), and power tools and resin before the learner works alone.

## Ready to merge
Yes, as a Draft, once the Safety Gate ruling is recorded and the Coordinator accepts Industrial Design 10 in place of RC Aviation as the parent rung.
