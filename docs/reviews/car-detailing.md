# Review: Car Washing and Detailing 1.0.0 (skill ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Branch `parallel-09/car-detailing`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (236 pass, 0 fail), `npm run check` (all checks pass), `node site/build.mjs` (482 ladders built), before and after fixes. `api/_ladders.js` unchanged. Only `ladders/car-detailing/`, `docs/dossiers/car-detailing.md`, `icons/car-detailing.svg` and this review are touched.
2. **Format.** Five named rungs, 28 can-dos (5 or 6 per rung), head, hands and heart on every rung. IDs follow `car-detailing-<n>-<facet>-<n>`. Every can-do starts with "Can" and has a Mentor Check; the "How a mentor checks it" lists match the front matter. Prerequisite and next chains are unbroken; the top rung's `next` is Automotive Technology 10. `counts_toward` names a field ladder only (WAVE-2 note); `feeds: [automotive-technology]`.
3. **Sources.** Opened with WebFetch (2 fetches): EPA's basic information page on nonpoint source pollution (storm drain outlets "drain directly" to lakes, streams, rivers and wetlands; low-phosphorus household cleaners; spilled car fluids not hosed into the street; no mention of car washing, as the dossier says) and 29 CFR 570.34 (paragraph (n): car cleaning, washing and polishing by hand allowed, work with pits, racks or lifting apparatus excluded; the section does not say "service station", finding 2). The other sources are reused from reviewed live ladders (Automotive Technology, Car Care and Maintenance, Painting a Room) and are unverified in this review.
4. **Originality.** No text copied from the merit badges, the EPA page or the eCFR. The stormwater can-do (5-head-1) is in our own words; "usually untreated" is hedged and consistent with "drain directly". Merit badges appear only in ways to learn by their own titles. No brand name is the subject of the ladder or of any can-do; WeberAuto and Car Care Council appear only as ways to learn.
5. **Calibration.** Rungs sit at Automotive Technology 0 to 5, with the top rung adding a costed, led fundraiser in the Painting a Room and Lawn Care pattern. Right for a skill ladder.
6. **Safety.** One Safety Gate (rung 5, moving cars on a wash lot), in the approved "watched, then confirmed" pattern with an adult present throughout; everything else is parent notes. Machine polishers, buffers and pressure washers are out of scope at every rung (scope, rung 4 and rung 5 entries); the learner only ever uses a hose on a gentle spray. Only adults or customers move cars. Youth-labor note on rung 5 without ages.
7. **Voice.** "The learner" throughout; no kid/kids, no ages, percentages or points, no hype words, no dated plans.
8. **Automation check.** Present in the dossier (automatic and touchless washes; the learner keeps inspection, choosing a car wash that treats its water, and the owner walk-round).

## Points checked hardest
- **counts_toward (kept at Automotive Technology 5, after fixes).** Strict cumulative rule from docs/reviews/lawn-care.md: every can-do of Automotive Technology 0 and 5. Rung 5's five can-dos are met by 3-head-1, 3-hands-2, 3-hands-3, 2-hands-1/2-hands-2 with 4-hands-1, and 3-heart-1. Rung 0's parts, stay-clear and tool can-dos are met in wording. The drafter's two stretch can-dos were judged: as drafted, 1-head-2 (dashboard warning lights) and 1-hands-1 (handing sockets and a wrench) were copied in without a detailing reason, which reads as written in only to meet the parent. Both now carry a real detailing task while keeping the parent's full wording: 1-head-2 adds telling the adult about any warning light seen lit while helping clean the inside (detailers note warning lights and existing faults when a car comes in), and 1-hands-1 names an adult taking off a license plate or its frame to clean behind it, a usual detailing step that uses a screwdriver or socket. With that, rung 0 is met whole and honestly; no partial rung. Rung 10 fails on fluids, the dipstick check and wiper blades.
- **Rung 5 Safety Gate.** Sound: an off-street lot the owner agreed to, never a street, shoulder or median; sign holders on the lot; an adult present throughout; only adults or customers move cars; no work until the car is parked, engine off, keys out, brake on; no one under a car; no polishers or pressure washers; set-up watched and confirmed before the learner runs a station. The rung's title and customer note include a neighbourhood service, which the lot list (school, place of worship or business) did not cover (finding 1). held12.md is in the FOR-JORDAN format (bold title with draft, kind and PR #TBD; the gate; earlier and later entries; options (a) to (c); recommendation; pattern).
- **Chemicals.** 4-head-1 is the Painting a Room HazCom can-do (label and safety data sheet: hazards, protective gear, first aid, storage, disposal) plus never mixing cleaners. Parent chooses ready-to-use products; acid wheel cleaners, degreasers, solvent removers, engine-bay products, ozone and foggers out of scope.

## Findings, ranked
1. **Gate did not cover the neighbourhood service (fixed).** The off-street lot list now reads "(a school, place of worship or business, or a neighbour's own driveway)" on rung 5 (both places), in held12.md and the dossier.
2. **Youth-labor wording said "at a service station" (fixed).** 29 CFR 570.34(n) speaks of work with cars and trucks, not service stations. Rung 5 (both places), ladder.yaml `used_for`, held12.md and the dossier now say hired younger teens may clean, wash and polish cars by hand but not do work with pits, racks or lifting apparatus.
3. **Two rung 1 can-dos had no detailing reason (fixed).** 1-head-2 and its Mentor Check, 1-hands-1, the rung 1 summary and "What it looks like" now tie the warning lights and the tools to detailing work (finding detail under Points checked hardest). counts_toward stays at 5.

## Fixes made
- `ladders/car-detailing/rungs/car-wash-helper.md`: 1-head-2 and Mentor Check, 1-hands-1, summary, "What it looks like".
- `ladders/car-detailing/rungs/car-wash-fundraiser.md`: gate lot list; youth-labor sentence.
- `ladders/car-detailing/ladder.yaml`: 570.34 `used_for`.
- `docs/dossiers/car-detailing.md`: review outcome on the closest calls; youth-labor and gate wording.
- `/home/user/frtools/w2/held12.md`: driveway added to the gate; youth-labor wording; review note. Recommendation (a) unchanged.
- `/home/user/frtools/w2/fol12.md`: counts_toward follow-up reworded (5 kept after the rung 1 fixes, no partial rung).

## Ready to merge
Yes, as a Draft. The rung 5 gate goes to Jordan under "Held for Jordan"; it does not block merging a draft.
