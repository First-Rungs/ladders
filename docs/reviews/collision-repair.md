# Review: Collision Repair 1.0.0 (new field ladder)

Written by the Independent Review (did not write the draft), on branch `ladder/collision-repair`, 21 Dec 2026. Queue item C31, catalog priority 3, coverage gap rank 4, Trades & making. Also covers the Scale Model Building 1.0.3 patch.

**Verdict: PASS WITH FIXES** (the adults-only limits in the new rung 60 and 70 gates did not say they are First Rungs' own choice; they do now, in the gates and in the held `ops/FOR-JORDAN.md` item. One scope sentence added. Seven Safety Gates stay held for Jordan.)

## Checks

- `npm test`: 410 of 410 pass on the draft, and 410 of 410 again after the fixes.
- `npm run check`: all checks passed before and after the fixes (674 ladders; 48 field ladders still have no first-job marker, not this one).
- `node site/build.mjs`: built 674 ladders and 5,470 rung pages. GitHub answered 401 to the request and adopt counts, so those were skipped. `api/_ladders.js` did not change.
- `node tools/internal-links.mjs`: 405,777 links on 8,706 pages, none broken. `node tools/outbound.mjs`: no third-party requests. `node tools/page-weight.mjs`: 8,706 pages within their limits.
- Every one of the 39 addresses in the ladder and dossier was requested with curl through the proxy: 37 answer 200 (some by redirect to the same page or a same-site canonical: SkillsUSA's categories page, the ASE Education Foundation accreditation page, I-CAR Gold Class, the New York outline's PDF). The two gesetze-im-internet.de regulations dropped the connection on the status check, as on Solar Installation's review; the master regulation loaded on a second request and was read.

## Points checked hardest

1. **Calibration.** 100 follows the KaFbMstrV, read in German this review: a customer order over four working days (section 4) with a computer estimate and the repair route chosen, a 30-minute interview (5) and a six-hour situation task of four jobs drawn from the car's systems, high voltage and assistance systems among them, with at most one paint job (6). Rung 100's can-dos match that breadth in First Rungs' own words. 50 is the first job (O*NET job zone 1-2, New York's outline starting with shop routine and trim), 80 is journey level (ASE Master Collision Repair Technician, confirmed on ASE's page with B6 not required; I-CAR Platinum, confirmed as ProLevels 1 to 3 kept up by six course credits a year; a roughly 8,000-hour apprenticeship; Red Seal; England Level 3; the German journeyman examination). This is the same placement as Automotive Technology (first job 50, ASE Master at 80, foreman at 90, master at 100) and fits the ruled 70 to 80 band for licensed-type fields. Steps are even: parts and marks (0), reading damage and colour (10), a model finish (20), a scrap panel by hand (30), the school shop (35), light repair (40), booth and body welding (45), helper (50), a path on customer cars (60), structural work and hard colours (70), journey level (80), estimating and leading (90), master (100). No leap and no repeat.
2. **Can-dos.** All 67 start with "Can", are yes/no observable and have one mentor check each. Head, hands and heart are on every rung; the heart can-dos are conduct a mentor can see (owning a scratch, fixing a flaw before the next coat, stopping when the air supply fails, choosing the procedure over a shortcut, refusing to drop a safety step). No ages, percentages, points, "kid" or "kids", hype words or borrowed idiom; "the learner" throughout. Rung 0 "Before the first damage walk-round" names what rung 10 does; rung 100 "Restores any vehicle to factory standard" is five words.
3. **Originality.** A six-word overlap scan of ladder.yaml, every rung and the dossier against O*NET 49-3021.00, the Red Seal body trade page, ASE B2 to B5, I-CAR Platinum, EPA's 6H page, 29 CFR 1910.134 and 570.65 found only titles, organisation names and rule citations. The German regulation is paraphrased in English. Every institution is credited; nothing claims their work.
4. **Automation check.** 30-head-2 (a colour app against the car), 70-head-2 (a measuring report and a colour formula against a tram gauge and spray-out cards), 90-head-2 (a photo or AI estimate against the torn-down car) and 100-head-2 (judging new tools and automated systems from evidence) put the learner in the place of the person who judges the machine. No can-do asks only for work a machine now does on its own. Passes.
5. **Neutrality.** No Patrol Family words anywhere in the ladder, dossier, icon, catalog rows or the FOR-JORDAN item. Credit is "First Rungs, founding maintainer (drafted with AI)".
6. **Icon.** `icons/collision-repair.svg` (already in `brand/ICON-MAP.csv`) is named by `icon: collision-repair`. viewBox 0 0 48 48, ink at 2.25, round caps and joins, `fill="none"`, `<title>Collision Repair</title>`, one green idea (the body hammer). Rendered at 64 and 24 px beside Automotive Technology, Car Washing and Detailing, Welding, Painting and Finishing and Glazing: it reads at 24 px as a car with a hammer and is not confused with Automotive Technology's car with green wheels.
7. **Safety, the five points the drafter asked about.**
   - (a) **Chemical hazards at 35 and 45.** Isocyanates causing lasting asthma after one large or many small exposures, and acting through the skin, agree with the general NIOSH and OSHA position. The respiratory program, medical evaluation, fit test and training match 1910.134 (e), (f) and (k), read. EPA's 6H page and the drafter's account of the example painter-training form (spray gun set-up, technique, booth and filter care, the rule, 180 days, five-year refresher) are consistent with the rule; the enclosed gun washer is a 6H practice. NIOSH's isocyanate page refused this environment (403), as it did for the drafter.
   - (b) **Primer at 40 under the 35 gate.** Consistent. Gate 35 says the learner sprays nothing at 35, may spray isocyanate-free primer from 40 under the Painting and Finishing rung 30 rules, and uses no isocyanate product before 45. The 40-hands-3 entry was confirmed word for word against `painting-and-finishing/rungs/030.md`, and 40-hands-3's own text names an isocyanate-free primer.
   - (c) **Adults-only limits at 60 and 70.** The dossier called them choices beyond the law, but the gates read as if the law required them. Fixed (see below).
   - (d) **The refinish path at 100.** The German master is a body trade in which paint is at most one of four situation jobs, and the drafter found no read painters' master. The refinish path's credentials stop at 90 (WorldSkills Car Painting) and rung 100 asks for the whole repair, body and paint. That is defensible for a master who answers for a shop's whole repair, as Automotive Technology's 100 does, and the dossier says so. The scope did not, so one sentence was added. An expert should still decide this (follow-up 1).
   - (e) **Youth-labor orders.** Hazardous Occupations Order 14 is 29 CFR 570.65 and names reciprocating saws and abrasive cutting discs; its exemption for apprentices and student-learners under 570.50 (b) and (c) covers the whole section (read). The younger-teen service-station lines are the ratified Automotive Technology wording. No order is misnamed. Driving on public roads is described without an order number, which is accurate.
8. **Reused wording.** Compared by program against every other ladder: 20-hands-1 and 20-hands-2 (Scale Model Building rung 2), 30-hands-1 (General Construction rung 10), 30-hands-2 (Drawing and Painting rung 25), 35-hands-1 (Automotive Technology rung 35), 35-hands-2 (Welding rung 25), 40-hands-3 (Painting and Finishing rung 30), the airbag entry and high-voltage rule (Automotive Technology) and 80-hands-2 (Automotive Technology rung 80) are word for word their sources. The parked-car note and the seven gates listed in `ops/FOR-JORDAN.md` are the only new texts.
9. **FOR-JORDAN.** `git diff ops/FOR-JORDAN.md` shows one added line and no earlier item touched. It is a concrete question with three options and a recommendation, and its counts match the rung files (7 new or adapted gates on 7 can-dos, 8 more applying, 11 reused entries). Agree with recommendation (a).
10. **Catalog and coverage.** All ten CSV changes are whole-line edits of this field's rows (`git diff` shows only those lines). The six coverage files are CRLF and every line still ends in CRLF (counts of carriage returns equal before and after); the four catalog files are LF and unchanged in that respect. The new field-interests row (RCE) and field-riasec row match the dossier; the field-traits row was rebuilt over six careers, all with titles in `careers.csv`.
11. **Scale Model Building 1.0.3.** Version bump, CHANGELOG entry, `counts_toward` collision-repair rung 20, the scope sentence, `feeds`, and a `next` on the last rung. The met can-dos were checked against rung 2 and rung 3 text: 2-hands-1 (seams), 2-hands-2 with 3-head-1 and 3-hands-1 (paint to a line, matched to references), 2-heart-1 (fix before moving on) and 3-head-2 (how an airbrush works, booth and respirator) cover four of five; the layers of a car's finish are rightly left out. No can-do ID or Safety Gate changed.

## Fixes made

1. **60-hands-1 and 70-hands-1 gates** (front matter and body): "Adult workers or registered apprentices" now reads "By First Rungs' choice, not federal law, adult workers or registered apprentices only". Federal youth-labor rules do not name welding or frame machines; Order 14 still governs the saws and cutting discs, as the rung 60 gate already says.
2. **`ops/FOR-JORDAN.md`, this ladder's item only:** gates (5) and (6) now say "by First Rungs' choice", to match. No other item changed.
3. **ladder.yaml scope:** added "The paths meet again at rung 100, where the master plans and answers for the whole repair, body and paint."

## Follow-ups (not blocking a Draft)

1. **Refinish masters.** A refinish technician should say whether a master painter belongs at 100 by a refinish route in 100-hands-1, and whether a painters' master title with a vehicle refinishing focus should be read and placed there.
2. **Spraying at 40.** The reused Painting and Finishing rung 30 gate names a booth and the instructor but no respirator. Solvent primers still call for one. A collision instructor should say whether 40-hands-3 needs a line on the respirator the program assigns; that would change reused wording, so it is Jordan's call with the gate.
3. **Supplied air at 45.** An industrial hygienist should say whether gate 45 should name supplied-air respirators for isocyanate clear coats, as the drafter also asked.
4. **"Until rung 40" in 35-hands-2.** The reused Welding rung 25 wording means Welding's rung 40. Here no rung 40 entry releases cut-off wheels. Harmless (it errs strict), but if the gate is edited, name the ladder.
5. **Hand-sanding old paint at 30.** 30-hands-2 hand-sands a used fender at home. Gate 35 names the metals in old paint dust; rung 30 does not. Consider a parent note (wet sanding, a dust mask) with Jordan's next gate decisions.
6. **Spelling.** British "colour", "aluminium", "practises" sit beside "program"; the repo has no rule.
7. `gaps.csv`, `GAPS.md` and the coverage totals still show this field as planned until they are next regenerated.

## Not verified

- NIOSH's isocyanate pages (403) and OSHA's own site were not reached; the isocyanate health lines rest on the general published position, not a page read this review.
- The EPA example painter-training form was not reopened; its topics are taken from the drafter's read and EPA's page, which links it.
- The New York outline, the Skills England standards, WorldSkills and the Internet Archive books were checked for loading only.

## Ready to merge

Yes, as a Draft, once the `checks` run passes. The seven gates ratify with the ladder and do not block a Draft.

## Web use

9 page reads with curl (Cornell 570.65 and 1910.134, EPA's 6H page, ASE B2 to B5, I-CAR Platinum, O*NET 49-3021.00, the Red Seal body trade page, the German master regulation and NIOSH's isocyanate page, refused), no searches, and one status request for each of the 39 addresses in the ladder and dossier.
