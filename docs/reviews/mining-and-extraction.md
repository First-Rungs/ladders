# Review: Mining, Quarrying, Oil and Gas Operations 1.0.0 (new field ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #562, branch `review/mining-and-extraction` (from the draft commit 84b8565).

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** origin/main merged in first with no conflicts; `node tools/ladder-ids.mjs` leaves `api/_ladders.js` with only this ladder's id added. `npm test` (216 pass), `BASE_REF=origin/main npm run check` (all checks passed) and `node site/build.mjs` (440 ladders) pass before and after the fixes. The diff against origin/main touches only this ladder's folder, dossier, review and icon, its own row in `catalog/catalog.csv`, the regenerated `api/_ladders.js`, and one row in `catalog/field-traits.csv`.
2. **The field-traits row.** `node tools/who-masters.mjs` regenerates the `mining-and-extraction` row byte for byte (eleven careers with data; 47-5049.00 and 47-5099.00 have none in O*NET 31.0). The script also rewrote rows for other fields and `catalog/career-traits.csv`; those changes were reverted, so only this field's row is in the diff.
3. **CIP codes added by the drafter.** The new-ladders row had none. The catalog row adds 46.0504 (Well Drilling/Driller), 46.0505 (Blasting/Blaster) and 15.0901 (Mining Technology/Technician). The titles match `catalog/coverage/cip-coverage.csv`, and their crosswalk occupations (47-5011, 47-5012, 47-5013, 47-5023, 47-5032) are this ladder's own. All three are sound. 15.0903 (Petroleum Technology) stays with the proposed Petroleum Engineering ladder, as the coverage file says.
4. **Format.** Fifteen rungs (every ten plus 5, 15, 25 and 45), version 1.0.0, status draft, IDs to pattern, head, hands and heart on every rung, every can-do starts with "Can" and has a mentor check. No ages, percentages or points in rung text; "kid" appears only in the proper name of the Crash Course Kids channel, which the voice check accepts. No Patrol Family words. `who_masters` has a sound summary, five habits with work-style codes from the field's row, each tied to real can-dos on named rungs, and the basis copied from field-traits.csv. No "gifted" or "born" framing.
5. **Originality.** Can-dos are written fresh. The Mining in Society merit badge is cited and mapped, not reworded, and its title is used only as the badge's name.
6. **Calibration.** Consistent with neighbours. Occupational Safety puts observe-only site visits at 45 and OSHA 30 at 50; Electrical Trade has its mains gate at 45, apprenticeship readiness at 50 and the journeyperson license at 80; Earth Science and Geology covers rocks and minerals at 5 to 20 with its rock-tool gate at 35, which rung 5 respects. Here 50 is an adult ready to be hired with new miner training or a rig orientation, 70 the experienced miner, 80 the certified examiner, blaster or driller (the base license band), 90 the foreman and 100 the superintendent level or a master's in mining or petroleum engineering. That fits the licensed-fields ruling. Rungs 0 to 30 step evenly from noticing, to collecting, to tracing products, to modelling deposits, to simulating a mine, to a public tour, to explaining a mine's life.
7. **Automation check.** Good. Rung 90 judges autonomous and remote equipment against what the crew sees and stops it; rung 100 runs a fair trial before adopting a technology.

## Sources checked
The proxy refused outside hosts to curl, so the key pages were opened with the fetch tool (7 fetches).
- **29 CFR 570.60 (Order 9), opened.** Covers underground and open-cut mines, quarries, clay pits, sand and gravel, placer and bore-hole mining, and the mills that crush, screen and wash; excludes coal (its own order), petroleum and natural-gas production, and later manufacturing such as smelters and cement mills. Exemptions are wider than "offices and shops": they also include living quarters, surface surveying, road work and cleanup, some open-cut track work, surface placer work and some metal-mill jobs. Fixed (finding 1).
- **DOL, jobs off limits for minors, opened.** Under 18s cannot work where explosives are made or stored, cannot do most mining jobs, and cannot run most power-driven hoisting equipment. The ladder's statements match once reworded.
- **30 CFR Part 48, opened.** 40 hours new miner training underground; 24 hours at the surface (8 before work, the rest within 60 days); experienced miner is new miner training plus 12 months of experience; hazard training for non-miners, who are escorted underground by an experienced miner at all times (48.11(e)). All match. Section 48.21 names what Part 46 covers: shell dredging, sand, gravel, surface stone, surface clay, colloidal phosphate and surface limestone mines. The draft said "aggregates such as sand, gravel, stone, lime and cement". Fixed (finding 2).
- **OSMRE, Blasting, opened.** "The only national program to certify blasters", with training on flyrock, vibration, airblast and fumes. The draft's note is now worded as a program that states with approved programs carry out (finding 3).
- **IADC RigPass, opened.** Accredited safety orientation for new rig workers, onshore or offshore. Matches. The page text does not mention WellSharp, which is only in the site navigation.
- **Scouting America, Mining in Society, opened.** Minerals and products, mapping local mines, hazards and gear, abandoned mines, a choice of exposure (virtual tours, museum, an active mine and more, with parent permission and counsellor approval), reclamation, a career. The mapping to 30, with parts at 10 to 25 and active-mine visits sent to 45, is right.
- **West Virginia miner applications, opened.** Lists coal miner, shot-firer, gas testing, belt examiner, underground and surface mine foreman and assistant foreman, and other certificates, but no separate fire boss or blaster certificate and no "underground or surface miner" certificate. Rung 70 now says "a coal miner certificate"; the generic "mine examiner (fire boss)" title at 80 stays because the row says titles differ by state (finding 4).
- **Unverified (not opened by review):** IADC WellSharp, MSHA training and education, OSHA oil and gas extraction, Colorado School of Mines, the Minerals Education Coalition, O*NET 47-5071.00, and the learning links reused from reviewed live ladders (NIOSH, Red Cross, FEMA IS-100.c, NCCER, ABET, Apprenticeship.gov, SkillsUSA, OpenStax, BCcampus, MSA, Future Rockhounds, BLM, NGMDB, NPS, Smithsonian, Crash Course Kids). The drafter's dossier says the first six of these, apart from WellSharp and O*NET, were opened in drafting.

## Findings, ranked
1. **Youth-labor statement overstated (fixed).** Rungs 40 and 50 and the scope said minors are barred from "nearly all other mining" with "narrow surface exceptions such as offices and shops". The order has more exceptions than that, and it leaves out oil and gas production, which the text did not say at rung 40. Now: "most other mining, quarrying and mineral milling work", the main exceptions named, and a line that oil and gas production falls outside the mining order while other rules (hoisting equipment, explosives plants) still apply. The ladder's own adults-only rule is unchanged.
2. **Part 46 scope wrong (fixed).** Now the list from 30 CFR 48.21, in ladder.yaml and the dossier.
3. **Blaster certification wording (fixed).** OSMRE oversees the national program for surface coal mines; the credential title at 80 no longer suggests OSMRE certifies "many state programs".
4. **State certificate names (fixed in part).** Rung 70's "underground or surface miner certificate" is now "a coal miner certificate", the West Virginia title. Other states' titles were not checked.
5. **WellSharp placement unverified (not blocking).** The note now says neither the drafter nor the review opened it. Re-open https://iadc.org/accreditation/wellsharp before promotion and check that the driller level sits at 80 and supervisor level near 90.
6. **No breadth or questionnaire rows (not blocking, shared files).** `catalog/breadth.csv` and `catalog/field-interests.csv` have no row for this field (the build lists it among fields left out of the questionnaire). Same as the other wave-three fields; for the consolidation pass.

## Fixes made
- `rungs/040.md`, `rungs/050.md`, `ladder.yaml` scope: youth-labor wording (finding 1).
- `ladder.yaml` and `docs/dossiers/mining-and-extraction.md`: Part 46 scope; OSMRE wording; WellSharp marked unverified.
- `rungs/070.md`: coal miner certificate. `rungs/080.md`: blaster credential title.
- `catalog/field-traits.csv`: verified with tools/who-masters.mjs; the script's changes to other rows and to career-traits.csv reverted.
- No can-do IDs changed.

## Safety Gate note
The pattern follows Occupational Safety 45 and Electrical Trade 45 for site visits. I agree with all the drafter's gates:
- **Rung 25 (public tours only):** agree. Sites run for the public, with a parent or group leader, on the guide's route; abandoned sites and quarry swimming ruled out.
- **Rung 45 (observe-only visits after the operator's visitor hazard training):** agree. It matches Part 48's escort rule underground and the merit badge's own permission rule, and the operator's rules come first.
- **Rung 50 (adults only for any site work, stricter than the law):** agree. It closes the oil and gas gap in Order 9 and the surface exemptions with one simple rule that parents and operators can follow.
- **Rungs 70 and 80 (explosives and well control):** agree. Adults only, under (70) or as (80) a certified blaster, within explosives law and the site's plan; well control under the contractor's certified program; the ladder names tasks and teaches no procedure.

## Ready to merge
Yes, as a Draft. The Safety Gates go to Jordan through the batch file's "Held for Jordan" and do not block a Draft merge.
