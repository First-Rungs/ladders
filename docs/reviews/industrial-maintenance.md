# Review: Industrial Maintenance and Millwright 1.0.0 (field ladder)

Written by the Independent Review (did not write the draft), on branch `ladder/industrial-maintenance`, 8 Dec 2026. Career gaps queue item G21.

**Verdict: PASS WITH FIXES** (four small fixes made in the tree; five new or adapted Safety Gates held for Jordan)

## Checks
1. **Build and checks.** `npm test`: 347 tests, 347 pass, 0 fail. `npm run check` (634 ladders, all checks passed), rerun after the fixes and still passing. `node site/build.mjs` (634 ladders, 5038 rung pages). `api/_ladders.js` did not change.
2. **Scope of the change.** The ladder (11 rungs, 51 can-dos), the dossier, four careers rows (49-9041.00, 49-9043.00, 49-9044.00, 49-9098.00) with their interest rows, three new career-traits rows (49-1011.00, 49-9043.00, 49-9098.00), new rows in field-interests (RCI) and field-riasec, a rebuilt `industrial-maintenance` row in field-traits (six careers), the catalog row, four soc-coverage rows moved to covered, the G21 queue tick and one new FOR-JORDAN item. `ops/LOG.md` was not touched. The draft had rewritten `catalog/coverage/soc-coverage.csv` with LF line endings, so its diff covered all 1,017 lines; CRLF has been put back (fixed), and the diff is now the four intended rows.
3. **Format.** Rungs 0 to 100 at every 10, 3 to 6 can-dos per rung, head, hands and heart on every rung, IDs follow the pattern, all 51 can-dos start with "Can", one mentor check per can-do, and the body lists match. No ages, points, percentages or "kids" (only the proper name "Crash Course Kids"); "the learner" throughout. Rung 0 is "Before the first machine taken apart and rebuilt" (rung 10 takes one apart and rebuilds it). Rung 100 is "Leads a plant's maintenance and reliability" (six words, no "master level").
4. **Catalog rows.** Dropping 49-9071.00 from this row is right. The Building Maintenance, Cleaning and Facility Services catalog row already lists it, that ladder is live, and soc-coverage gives it to `building-maintenance-and-services`. The four careers now in the row are the ones soc-coverage had planned for `industrial-maintenance`, and all four rows now read covered, direct. This follows how Concrete Finishing handled its rows. Adding 49-1011.00 (supervisor path, rung 90) and 17-3024.00 (mechatronics path) to field-interests only, as linked occupations, is reasonable: the ladder does climb to supervision, and the PMMI mechatronics tests are mapped at rungs 50 to 70. The soc-coverage rows for those two careers stay as they were, which is correct, because the catalog row does not claim them. field-traits.csv changes only the `industrial-maintenance` row, and career-traits.csv only adds three rows.
5. **First job.** `workforce_entry` is at 50 (maintenance helper, millwright apprentice, maintenance mechanic apprentice), method `job-data`, with the O*NET 49-9098, 49-9044 and 49-9041 pages and apprenticeship.gov as sources. Rung 50 is "Ready to start as a maintenance helper" and rung 60 is the working apprentice under lockout. This matches Welding, Machining, Electrical Trade and Process and Plant Operations (all at 50).
6. **who_masters.** The habits follow the field-traits row (Cautiousness, Dependability, Attention to Detail, Perseverance, Integrity) in plain words. Each habit line names rungs that actually hold the step, and the values (Support, Independence, Relationships) match the summary.
7. **Icon.** `icons/industrial-maintenance.svg` already exists from icons batch 6 (#905) and is mapped in `brand/ICON-MAP.csv` (`industrial-maintenance,industrial-maintenance`). It uses viewBox 0 0 48 48, ink `#14181F` at 2.25, round caps and joins, `fill="none"`, a `<title>`, and one green idea (the wrench). It meets brand/ICONS.md.
8. **Links.** `tools/linkcheck.mjs` was run on a copy of the ladder: 52 unique links, and 51 resolve. The one that fails is `gesetze-im-internet.de/indmetmeistv_1997/`. A HEAD request with curl returned 200, but GET timed out because the proxy tunnel dropped. The same host is linked from 3 other ladders. This is a proxy problem, not a dead link.

## Points checked hardest
- **Calibration of 100.** At 100 the learner leads a plant's maintenance and reliability: setting strategy machine by machine with cost and risk, deciding where sensors, predictive software, robots and AI fit, showing every core skill by hand, leading and costing a major project, and training and examining apprentices to journey level. This matches the Geprüfter Industriemeister Metall (plant engineering, costs and planning, leading people, trainer qualification) and the SMRP CMRP. A strong 24-year-old who holds either could do it. The United States has no master license here, so the German anchor follows the Concrete Finishing, Butchery and Printing and Bookbinding precedent. The step sizes are even:
  - 0: moving parts
  - 10: take apart and rebuild
  - 20: care for a chain on a schedule
  - 30: team machine with checklists
  - 40: lab trainers, lockout explained, NIMS Level I
  - 50: helper, NCCER Level 1
  - 60: apprentice with lockout, rigging and hot work
  - 70: journey level (RAPIDS 0335 or 0308 completion, Red Seal, CMRT), the base trade credential per the 4 Dec ruling
  - 80: lead hand, root cause analysis, Vibration Category II, WorldSkills
  - 90: supervisor or planner, Category III, CMRP
  - 100: master

  No step leaps ahead or repeats one before it. The ladder sits well beside Welding, Machining and Electrical Trade (70 journey, 100 master) and Building Maintenance (70 supervises).
- **Can-do quality.** The can-dos are concrete and observable. The head can-dos really are knowledge and judgment: simple machines, lubrication, exploded drawings, hazardous energy, fits and measuring, failure modes, rigging maths, troubleshooting logic, reading condition data, spectra, planning, judging software alerts, and strategy. The heart can-dos are genuine:
  - telling an adult and not forcing
  - persisting through a bad reassembly
  - keeping a care log
  - making a machine safe every time
  - asking when a procedure is unclear
  - reporting hazards and mistakes
  - refusing unsafe work
  - owning a night breakdown and the handover
  - coaching apprentices
  - leading a crew fairly
  - telling production plainly when a machine must stop
  - training and examining apprentices

  70-heart-1 (working alone on a breakdown, making the run-or-stop call and handing over) mixes judgment with responsibility. Its core is ownership and an honest handover, so it is not changed. 50-head-2 (measuring) includes a hands element, but its "explain where each is accurate enough" part makes it head. Not changed.
- **Automation.** The ladder never asks only for data collection. At 70 the learner judges condition-monitoring readings, at 80 diagnoses from spectra and sets deadlines, at 90 decides which software alerts become work orders and checks them against the machines, and at 100 decides where sensors, predictive software, robots and AI fit and how people check them. Alignment, rigging, rebuilds and troubleshooting across systems carry the hands-on craft. Passes.
- **Safety.** Gates sit only on hands can-dos that do the risky thing. No head or heart can-do is gated; 30-heart-1 carries a parent note, which is the Robotics tier. Every `why` names the hazard and the adult. The real hazards are all gated: lockout at 60, rigging at 60 (Hazardous Occupations Order 7 for power hoists, cranes and forklifts), hot work at 60, live electrical at 70 (NFPA 70E), rotating machinery at 30 and 40, and youth-labor limits plus confined space at 50. Reused wording was checked against the source text:
  - Appliance and Equipment Repair rung 20, Robotics rung 35 and Manufacturing Technology rung 50: verbatim.
  - Building Maintenance rung 30: verbatim except its closing attribution sentence.
  - General Construction rung 20: the battery-tool part only, as stated.
  - Machining rung 25: only the first three sentences are used. Its home-use and paid-job youth-labor sentences are left out, which fits rung 30's school or makerspace setting. But the rung and the FOR-JORDAN item called this reuse plain or "unchanged", so both now say "school-shop part" (fixed).

  The FOR-JORDAN item is a concrete question with three options and a recommendation, and its counts are right (5 gates on 6 can-dos, 6 that apply them, 6 reused). `git diff ops/FOR-JORDAN.md` shows only the new item added. I agree with recommendation (a).
- **Originality.** I compared the ladder against the Red Seal trade description (WebFetch), the SMRP certification page, and the NCCER Millwright and Industrial Maintenance Mechanic pages (curl). The can-dos and summaries are in First Rungs' own words. The only shared runs are credential names and the five SMRP body-of-knowledge domain names, which the CMRP crosswalk note lists. Those are a factual list of exam domains, not prose, so they are not changed. The German regulation is paraphrased in English. Institutions are credited, and no credit is claimed. Minor: the dossier says the Red Seal trade description "lists installing, aligning, commissioning ... condition monitoring". The short description on the cited page only names equipment and systems; those tasks come from the Red Seal Occupational Standard, which rung 70 also links. Left for the drafter's next revision. It does not affect the ladder text.
- **Neutrality.** No "Patrol" or "Patrol Family" (or its brand words) appears in the ladder, dossier, icon, catalog rows or the FOR-JORDAN item.

## Findings, ranked
1. **soc-coverage.csv line endings (fixed).** The draft converted the whole file from CRLF to LF, so the diff covered every line. CRLF has been put back on all 1,017 lines, as on main, and the diff is now the four intended rows.
2. **NCCER Millwright Level 4 named in rung 80 Evidence but not mapped (fixed).** It had no crosswalk or credential entry. NCCER's curriculum runs to Level 4 and beyond, so Level 4 likely sits nearer the rung 70 completion than 80. It was removed from rung 80's Evidence, and the dossier now says it is unmapped and left for a maintainer.
3. **Machining gate reuse described as unchanged (fixed).** 30-hands-1 uses only the school-shop part of the Machining rung 25 gate. The rung (front matter and body) and the FOR-JORDAN item now say so.
4. **Dossier wording on the Red Seal page (minor, not changed).** See Originality.
5. **70-heart-1 mixes judgment and responsibility (minor, not changed).** See Can-do quality.

## Fixes made
- `catalog/coverage/soc-coverage.csv`: CRLF line endings put back (content unchanged).
- `ladders/industrial-maintenance/rungs/080.md`: removed the unmapped "NCCER Millwright Level 4" from Evidence.
- `ladders/industrial-maintenance/rungs/030.md`: "This applies the school-shop part of the ratified Machining and CNC rung 25 gate." (front matter and body).
- `docs/dossiers/industrial-maintenance.md`: NCCER Level 4 note at rung 80.
- `ops/FOR-JORDAN.md`: in the new Industrial Maintenance item only, 30-hands-1 is now described as the school-shop part of the Machining rung 25 gate.

## Safety Gates for Jordan
There are five new or adapted gates on six can-dos: 40-hands-1, 50-hands-1 and 50-hands-2, 60-hands-2, 60-hands-3 and 70-hands-2. Six more can-dos apply them, and six entries reuse ratified wording. They are held in ops/FOR-JORDAN.md. I agree with recommendation (a). Gates ratify with the ladder and do not block a Draft.

## Ready to merge
Yes, as a Draft, once the `checks` run passes. Follow-ups, not part of this change:
- A journey-level millwright and an industrial machinery mechanic should confirm the credential placements at 50 to 90.
- Decide whether NCCER Level 4 maps to 70.
- Confirm RAPIDS term lengths.
- Correct the dossier's Red Seal sentence.

## Web use
- One WebFetch: the Red Seal trade description.
- No web searches.
- curl only for the rest: the linkcheck run (52 URLs), HEAD and GET on gesetze-im-internet.de, and the SMRP certification page and two NCCER craft pages, downloaded for the originality and NCCER-level checks.
