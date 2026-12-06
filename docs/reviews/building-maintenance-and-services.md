# Review: Building Maintenance, Cleaning and Facility Services 1.0.0 (field ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Branch `parallel-03/building-maintenance-and-services`, PR #760.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test`, `node tools/check.mjs` and `node site/build.mjs` run after fixes (results in the PR's `checks` run). Files touched: the ladder folder, its icon, dossier, catalog interest, RIASEC and traits rows, ops files and this review. `catalog/catalog.csv` and `catalog/breadth.csv` rows were already on main.
2. **Format.** Fourteen rungs (0 to 100 by tens, plus 5, 15, 25); 3 to 4 can-dos each, head, hands and heart on every rung; IDs follow the pattern; every can-do starts with "Can"; mentor checks match. Prerequisites and next chain correctly.
3. **Icon and catalog.** `icons/building-maintenance-and-services.svg` (building with a wrench, brand stroke and accent) and `icon:` set. `catalog/field-riasec.csv` row present (R 6.06, C 4.5, E 2.53), matching `field-interests.csv` (RCE) and `field-traits.csv`.
4. **Sources and links.** Opened: eCFR 29 CFR 570.33 and 570.34 (younger teens: no work on ladders or scaffolds, no boiler-room or maintenance and repair work, no power-driven machinery, but clean-up with vacuum cleaners and floor waxers is allowed) and the Part 570 table of hazardous orders (Order 7 power-driven hoists, Order 12 balers and compactors, Order 14 power saws, Order 16 roofing, all under-18). OSHA hazard communication, control of hazardous energy (lockout and tagout) and bloodborne pathogens pages (200) match the 40 and 50 gates. BOMA SMT page (200); the SMA page is listed on BOMA's designations index but returned 403 here. Open Library work records confirmed by API. All 27 URLs resolve except the two DOL pages (403 to scripted clients; real pages, already cited across the repo). Unverified from this network: dol.gov, youthrules, issa.com, bomi.org.
5. **Originality.** Can-dos are First Rungs' own wording; checked against OSHA's hazard communication and lockout pages and IFMA's FMP and CFM pages: no descriptor text reused.
6. **Calibration.** Home habits 0 to 20, equipment and school shop 25 to 30, first job 40 (custodian, housekeeping attendant; no credential, the field's own core work), maintenance technician 50 (matching neighbouring trades' helper rung), systems troubleshooting and BOMI SMT 60, crew supervisor 70, facility manager and IFMA FMP 80, several buildings and SFP 90, master's-level facility management 100, CFM at or beyond. Rung 100 as drafted (directing facilities for a whole hospital system or large organization) was past a highly capable 24-year-old; recalibrated to a complex site (finding 1).
7. **Safety.** Every safety entry has a tier: notes at 10 (household products, never mixed) and 15 (system off, floor-level work only); gates at 25 (stepladders, powered floor machine, diluting concentrates), 30 (school shop mains electricity and power tools, lockout by the instructor, never a panel cover), 40 (first paid work, hazard communication and youth rules), 50 (lockout and tagout, licensed-trade limits, EPA Section 608 for refrigerant) and 60 (pool chemicals by a certified operator, boilers within the required license). Gate text names the hazard and the adult. The bleach-with-ammonia or acid warning at 10 is correct.
8. **Voice.** "The learner" throughout; no "kid"/"kids", ages, percentages, points, borrowed words, hype or data about children.
9. **Automation check.** Sound: 90 judges where building automation, predictive maintenance and cleaning robots fail; 100 decides where people, machines and contractors do the work.

## Findings, ranked
1. **Rung 100 over-calibrated (fixed).** 100-hands-1 now leads "a complex site, such as a hospital or a university campus", with standards other sites adopt; the summary, "What it looks like" and ladder summary follow. Rung 90 now reads "several buildings" so the step to 100 stays distinct. A health system or national organization stays in the beyond-100 note.
2. **Youth-labor wording at 40 and 50 was loose (fixed).** Rung 40 said "younger workers" were kept off ladders, scaffolds and power machinery "such as hoists, compactors and balers". Federal rules split this: younger teens are off ladders and scaffolds, maintenance and repair work and most power-driven machinery (vacuums and floor waxers allowed); hoists, balers and compactors are barred to all minors. Rung 50's "keep minors out of most of this work" now says younger teens are out of all maintenance and repair work and all minors are off hazardous work such as hoists, power saws and roofing. No ages stated.
3. **SMA credential linked to the SMT page (fixed)** in ladder.yaml and rung 70; now BOMA's SMA page.
4. **Rung 25 example (fixed).** "Auto scrubber" with a cord over the shoulder is a mismatch (auto scrubbers are usually battery powered); now "a corded floor scrubber".
5. **Five gates held for Jordan (open).** New gates at 25, 30, 40, 50 and 60; the ladder merges as Draft with them held, per batch precedent. Option (b) in the question (powered floor machine moved to paid rung 40) is a reasonable cautious alternative; the reviewer agrees with recommendation (a), since federal rules allow younger teens to use floor waxers at work and the 25 gate keeps an adult watching.
6. **ISSA CMI Certified Custodial Technician (minor)** is mentioned in the dossier only, requirements unverified; not cited in rungs.

## Fixes made
- `ladder.yaml`: summary calibration; SMA crosswalk URL.
- `rungs/025.md`, `rungs/040.md`, `rungs/050.md`, `rungs/070.md`, `rungs/090.md`, `rungs/100.md`: as above.

## Ready to merge
Yes, as a Draft, with the Safety Gates at 25, 30, 40, 50 and 60 held for Jordan (ops/FOR-JORDAN.md).
