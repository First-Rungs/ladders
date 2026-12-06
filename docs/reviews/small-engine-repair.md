# Review: Small Engine Repair 1.0.0 (field ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Branch `parallel-09/small-engine-repair`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** After fixes: `npm test` 216 pass, 0 fail; `npm run check` all checks passed (415 ladders; the only notes are the known missing field-interests row for small-engine-repair and breadth rows for other ladders); `node site/build.mjs` built 415 ladders. `api/_ladders.js` unchanged. Only allowed files touched: `ladders/small-engine-repair/`, `docs/dossiers/small-engine-repair.md`, `docs/reviews/small-engine-repair.md`, `icons/small-engine-repair.svg` (all untracked, uncommitted).
2. **Format.** Fifteen rungs (every multiple of 10, finer 5, 15, 25, 35), 81 can-dos, 4 to 6 per rung, head, hands and heart on every rung. IDs `small-engine-repair-<NN>-<facet>-<n>`; every can-do starts with "Can" and has a mentor check line; required headings present; prerequisites and next chain 0 → 100 without gaps. Field ladder, so no `counts_toward`. `builds_on: [occupational-safety]` is fair.
3. **Sources (8 WebFetch checks; curl refused).**
   - eCFR 29 CFR 570.33: (d) maintenance or repair of the establishment, machines or equipment; (e) power-driven machinery including lawn mowers, trimmers and cutters; (f) operation of motor vehicles. Matches rungs 35, 50, 60 and the dossier; no ages stated in rung text.
   - AAP HealthyChildren lawn mower safety: refuel outdoors with the engine cool; blade adjustments "are done by an adult" with the mower off and the plug disconnected. This drove finding 1.
   - CTE Resource Center, EETC tests: six exams (Compact Diesel, Driveline/Hydraulics, Electrical Systems, Four Stroke, Mechanical Systems, Two Stroke); any one earns certification; Master needs all six, each current; no experience rule on the page.
   - Credly, EETC Certified Master Technician: holds both the Certified Engine Technician and Certified Systems Technician badges, and lists the same six areas as criteria. The two descriptions agree in substance (finding 4). Which exams make each badge, and the Certified Engine Technician's own requirements (rung 70), remain unconfirmed; eetc.org not opened.
   - O*NET PSET: EETC, entry level, earnable in high school, oral or written exam. Confirmed for rung 50.
   - BLS OOH: three specialties, high school diploma for outdoor power and motorboat mechanics, postsecondary program usual for motorcycle, certification the recognized industry credential, maker certification and maker courses before warranty work, motorcycle endorsement. Confirmed.
   - CDC carbon monoxide basics: never run a generator in a home or garage even with doors and windows open. The ladder's rule (no small engine in a garage, shed or basement, even with a door open) is stricter than CDC's car advice for detached garages; kept, and the citation now says what CDC says (generators).
   - Illinois 4-H Small Engines: three levels (Crank It Up, Warm It Up, Tune It Up) with the topics the crosswalk places at 20 and 30. Confirmed.
   - Not opened (unverified here): Wisconsin and Colorado 4-H pages, O*NET summary and certification list, 29 CFR 570.65, DOL YouthRules, NIOSH Talking Safety and noise, OSHA Outreach, Apprenticeship Finder, SkillsUSA, Penn State NSTMOP, USCG CO for boaters, the YouTube channels, and the rungs 60 to 100 business links. Most are reused from reviewed live ladders.
4. **Originality.** Can-dos and pages are First Rungs' own words; no 4-H, EETC, SkillsUSA, AAP or OSHA text reused; no merit badge title used.
5. **Calibration.** 50 first shop job (PSET, OSHA 10), 60 apprentice or new technician (one EETC certification), 70 certified technician with a specialty, 80 journey level (EETC Master or completed apprenticeship), 90 shop lead (OSHA 30), 100 owner or fleet manager. Matches Automotive Technology (ASE Master at 80, leads hardest diagnosis at 90, master at 100), Welding (journeyperson 80, leads 90) and Bicycle Mechanics (lead mechanic, service department at the top), and Landscaping's OSHA 10/30 placements. Gate spacing 15/25/35 matches Automotive Technology. Sound.
6. **Safety.** See points below. Carbon monoxide, hot mufflers, recoil springs (in housing until a shop rebuild at 40), fuel and flame (outdoors, cool engine, never gasoline as a cleaner), spark testing with a tester only, lithium-ion packs never opened, chain saws adult work, snow blower chutes, hydraulic injection, transfer switches: all present and placed sensibly.
7. **Voice.** "The learner" throughout; no kid/kids, ages, percentages, points, hype or Patrol Family words; no data about children; no dated plans. Rungs 0 to 30 read plainly and each has a concrete home scene.
8. **Automation.** Rung 30 judges an app, video or AI answer against tests; 60 judges maker software; 80 critiques an AI diagnosis for an apprentice; 100 trials new technology fairly. Sound.
9. **Who masters.** Basis matches `catalog/field-traits.csv` (one career, 49-3053.00, O*NET 31.0); leads with the distinctive style (Attention to Detail, +0.04), then Dependability, Cautiousness, Perseverance, Integrity in the row's order, using the plain names in `catalog/work-styles.csv`. Own words, "tend to", ends "built on the rungs, not given"; no fixed-gift words. One wrong rung reference fixed (finding 3).
10. **Icon.** Spark plug with a Rung Green spark; ink plus one green idea; reads at 24 px on a contact sheet beside Automotive Technology (car), Farm Mechanics (wrench and gear), Electrical Trade (plug), Welding (torch and sparks), Bicycle Mechanics and Occupational Safety. No brand, distinct from all of them. Follows `brand/ICONS.md`.

## Points checked hardest
- **Gate 15 (make safe, tipping, refuelling).** Engine stopped, blade still, muffler cool, plug wire pulled and tucked (or key or battery out), said aloud; carburetor and air-filter side up; can filled on the ground, never in a vehicle; spills and rags handled. Mentor watches several times; an adult within call afterwards; starting engines stays with an adult until 25; family machines only. Follows the approved Culinary Arts 15 and Carpentry 15 pattern. Sound.
- **Gate 25 and the blade conflict (fixed, finding 1).** The draft released blade removal to the learner without an adult beside them after the rung 25 sign-off. Lawn Care keeps sharpening, changing and adjusting blades adult work, and the AAP page both ladders cite says blade adjustments are done by an adult. Landscaping does not address blade changing. Resolved: after the gate the learner removes and refits a blade only on a stopped, cool, disconnected and blocked mower with a mentor or qualified adult beside them every time; blade work without an adult beside them waits for the rung 35 shop gate in a school or training shop, which now names blade removal and refitting. Batteries and outdoor test runs still release at 25 as drafted. This keeps the AAP rule (an adult is in charge of the blade) and leaves Lawn Care's rule standing: Lawn Care is a mowing skill and never teaches blade work; a learner who has passed Small Engine Repair 25 does blade work only with an adult beside them, which is consistent with "done by an adult".
- **Gate 35 (shop).** Instructor sign-off for blades (removal, grinder sharpening, balancing), lifts and stands, parts washer and exhaust hose; an adult always in the shop; first work on other people's machines. Youth-labor text matches 570.33 (d), (e), (f) and 570.65, with no ages, apprentice and student-learner exemptions named, farm rules separate, states stricter. Sound.
- **EETC route claims.** See finding 4. All crosswalk entries are worded as proposals; maker certifications are named only as a kind, no brand.

## Findings, ranked
1. **Blade work released without an adult at rung 25, against the AAP source and Lawn Care (fixed).** Rung 25 can-do and gate entry, summary and scene; rung 15 and rung 5 safety lines; rung 35 gate; ladder.yaml scope and the AAP source note; dossier decision 4.
2. **Rung 30 scene had the learner fixing a neighbour's trimmer (fixed).** Rung 15 says work for others follows rung 35; scene changed to the family's own trimmer.
3. **who_masters said rung 20 tightens a blade bolt (fixed).** Blade work is at rung 25; reworded.
4. **EETC Master route described as conflicting (fixed by note).** Both pages opened; they agree (six exams; the badge lists the same six). Experience rules and the Certified Engine Technician's own requirements remain unconfirmed (eetc.org not opened); rung 70's placement stays a proposal.
5. **CDC citation precision (fixed).** The garage rule now cites what CDC says (generators never in a garage even with doors open); the stricter ladder rule stands.
6. **Catalog and shared-file items (open, Follow-ups).** No field-interests row; youth_sources wording; ICON-MAP row; feeds back-links; institutions rows. Already in the batch's follow-ups.

## Fixes made
- `ladders/small-engine-repair/rungs/005.md`, `015.md`, `025.md`, `030.md`, `035.md`: blade rule, rung 30 scene, CDC wording.
- `ladders/small-engine-repair/ladder.yaml`: who_masters rung reference, scope gate wording, rung 80 EETC note, AAP source note.
- `ladders/small-engine-repair/CHANGELOG.md`: review line.
- `docs/dossiers/small-engine-repair.md`: decision 4 and EETC note.

## Ready to merge
Yes, as a Draft, once Jordan rules on the Safety Gate entry (updated in the batch's Held for Jordan text: blade work with an adult beside the learner from 25, alone only after 35).
