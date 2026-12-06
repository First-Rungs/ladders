# Review: RC Aircraft Building 1.0.0 (skill ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Pull request #204, branch `parallel-07/rc-aircraft-building`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build.** `npm test`, `npm run check` (128 ladders, all pass) and `node site/build.mjs` pass before and after fixes. `api/_ladders.js` is unchanged. The diff against origin/main touches only `ladders/rc-aircraft-building/`, `docs/dossiers/rc-aircraft-building.md` and this review. There is no new icon. The ladder uses the shared RC icon mapping.
2. **Sources.** The proxy refuses curl (403), so the web fetch tool was used on the three URLs no live ladder cites yet. Scouting America Model Design and Building: requirements updated 2025 (confirmed). Tool and materials safety, scaled plans, and a discussion with the counselor before building are confirmed. The listed model types (architectural, structural, process, mechanical, industrial, plus a fantasy spacecraft) do not name flying aircraft, so the draft's claim that an airplane "can serve as that project" overreached (fixed). Outerzone is a free plans archive (confirmed). eCalc offers propCalc behind a paid membership with a free demo (the label now says so). The other twelve URLs are reused from live ladders that earlier reviews checked. This review did not reopen them, so they count as unverified here.
3. **Originality.** The wording is our own. No merit badge or AMA text is reused, and no badge title is used as a rung name.
4. **Template.** Five named rungs with 4, 5, 5, 4 and 5 can-dos. Every rung has head, hands and heart. IDs use the rung order. Every can-do starts with "Can" and has a mentor check. The required headings are present. Version 1.0.0.
5. **Calibration.** Rung 1 matches RC Aviation 10 (build and trim a glider). Rung 5 meets the building can-dos of RC Aviation 40 one for one: matched power system (5-head-2), kit or scratch build with balance, throws and rates (5-hands-1), lithium packs (3-head-2, 3-hands-2) and the real cause of a crash (4-heart-1). The step from a foam glider, to radio setup, to a powered kit, to balsa and repair, to a scratch build is even, with no rung too big.
6. **Safety.** The gates are present and each gives a reason: knives and hot glue (1), propeller off and failsafe (2), LiPo charging and storage, restrained run-ups, and an experienced pilot for the first flight (3), CA glue, the covering iron and crash-damaged packs (4), connector soldering, polarity and watt meter run-ups (5). They follow the patterns of Robotics 35, Electronics 20/25 and RC Airplane Flying. No law is stated that needs correcting. Flying and FAA rules stay with RC Airplane Flying.
7. **Voice.** None of these appear: kid or kids, hype words, Patrol Family words, dates in plans, ages or percentages in rung text.

## Findings, ranked
1. **Electronics 20 was not fully met (fixed).** Electronics 20 includes desoldering a part with braid or a pump. Rung 5 required the Soldering skill's A Working Kit rung (order 3), but desoldering and wire-to-connector joints sit at Rework and Repair (order 4, the Soldering top, which counts at Electronics 20). The prerequisite is now `soldering` `rework-and-repair`. With it, the top rung fully meets Electronics 20, and the connector work it builds on is taught where it belongs.
2. **Merit badge crosswalk overstated (fixed).** The badge's model types do not name flying aircraft. The crosswalk note, the rung 5 Credentials text and the dossier now say it is related, and that whether an airplane fits is for the counselor to decide.
3. **RC Aviation 40 kept (decision).** Taken alone, neither RC skill fully meets RC Aviation 40. This one has no flying can-do, and RC Airplane Flying (live, counted at 40) has no building can-do. Rung 30 is not a better fit, because it is a solo-flying rung that this ladder does not touch either. The strict "fully meets" rule would leave only rung 10, which badly undersells a scratch builder. I keep 40 to match its live sibling: each skill meets its half, and together they meet the rung. A later minor version of RC Aviation could note that rung 40 is met by the pair.
4. **Soldering near lithium packs (fixed).** 5-hands-2 and the rung 5 Safety text now say "with no pack connected" while connectors are soldered, as the Soldering skill does.
5. **eCalc is paid (fixed).** The ways_to_learn title now says it is a paid membership with a free demo.
6. **Multirotor airframes** are named in scope, but no can-do covers them (not blocking). A later version could move frame building to Drone Operations or add a can-do.

## Fixes made
- `rungs/scratch-build-from-plans.md`: soldering prerequisite set to `rework-and-repair`. "No pack connected" added to 5-hands-2, its Safety Gate and the Safety section. eCalc label corrected. Credentials text softened.
- `ladder.yaml`: scope names the Rework and Repair rung. Crosswalk note corrected.
- `docs/dossiers/rc-aircraft-building.md`: merit badge description and the soldering prerequisite updated to match.

## Safety Gate
I agree with the drafter's recommendation (a). Gate every listed hazard as drafted, with a qualified adult or mentor present until sign-off and the first flight made by an experienced pilot. Adding "no pack connected" during connector soldering closes the one gap.
