# Review: Personal and Household Services 1.0.0 (field ladder, new draft)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #631, branch `parallel-04/personal-and-household-services`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** origin/main merged first (conflicts in `catalog/catalog.csv`, `careers.csv`, `career-data.csv`, `field-interests.csv` and `field-traits.csv` resolved by keeping both sides' rows; `api/_ladders.js` merged cleanly and adds only `'personal-and-household-services'`). `npm test` (231 pass, 0 fail), `npm run check` (all pass) and `node site/build.mjs` pass after the merge and after fixes.
2. **Format.** Fifteen rungs (0, 5, 10, 15, 20, 25, 30, 35, then every 10), head, hands and heart on every rung, every can-do starts with "Can" and has a mentor check. Voice uses "the learner"; no "kid", no dates in ladder text, nothing about Patrol Family, no ages or percentages. The Family Life merit badge is cited only as a source and crosswalk entry in the house form.
3. **Catalog.** `catalog.csv` row: O*NET 39-9099.00, 51-6011.00, 51-6021.00, 37-2012.00, 37-1011.00 and 39-1022.00 all exist in `catalog/onet-occupations.csv`; the coverage row (data row 64 of `catalog/coverage/new-ladders.csv`) has no CIP codes, and 12.9999, 19.0601 and 19.0901 are valid, fitting choices from `cip-coverage.csv`; RAPIDS 0649 (Dry Cleaner) and 1061 (Manager, Household, Private Residence) are both mapped to this ladder in `apprenticeship-coverage.csv`; notes line present. One row each in `breadth.csv`, `field-interests.csv` (RCE) and `field-traits.csv`; `careers.csv`, `career-traits.csv` and `career-data.csv` add only the six careers new to the catalog, each once. No unrelated churn.
4. **Who masters.** Follows docs/WHO-MASTERS.md: leads with the row's only meaningful distinctive style, Humility (Learning from others, +0.1), then Dependability, Attention to Detail, Integrity and Cooperation from `styles`; tendencies, not gifts; each habit names rungs; basis lists the five careers with Work Styles data (39-9099.00 has none, as the row's note says).
5. **Sources spot-checked (8 web uses).** DLI professional certifications (CED, CPD, CPW eligibility for people who own or work in an operating plant, at least three years suggested, three-year renewal, CGCP from holding all three). NAPO certification page (high school diploma, 1,000 paid hours within five years, 125-question exam, BCPO code of ethics; NAPO developed it, BCPO administers it). O*NET certinfo 8955-B (RESE, advanced level) and 8956-A (CESE, core level). ieha.org (redirects to ISSA) and ISSA's IEHA page (site under construction, no designations listed). One web search for IEHA's current designation names. NMSU Guide C-502 (test on an inside seam or hem, never combine ammonia and chlorine bleach, ventilate, keep removers locked away from children, do not press or machine-dry a stained garment).
6. **Originality.** Wording is First Rungs' own; no DLI, NAPO, O*NET or NMSU text reused.

## Points checked hardest
- **Catalog overlap with the planned Building Maintenance field.** 37-2012.00, 37-1011.00 and 51-6011.00 also sit in the planned `building-maintenance-and-services` coverage row. They belong here too: the apprenticeship coverage already assigns Dry Cleaner (51-6011.00) and Household Manager (37-1011.00) to this ladder, the ESCO gaps behind this field are domestic housekeeper, butler, laundry ironer and house sitter, and the scope draws the line (household and garment care here, commercial and janitorial building work there). Codes may appear on two fields; the side file asks for the scopes to be split when that ladder is drafted.
- **Credentials.** DLI CED at 60 and CPD/CPW at 70: honest, since eligibility requires working in an operating plant and DLI suggests three years first. CPO at 80: honest, as the 1,000 paid hours within five years mean running one's own client work. **IEHA names (fixed):** the draft's "Certified Executive Housekeeper (CEH)" and "Registered Executive Housekeeper (REH)" are now Certified Environmental Services Executive (CESE, core level) and Registered Environmental Services Executive (RESE, advanced level) on O*NET OnLine; the crosswalk, rungs 70 and 80, sources and dossier now use the current names with the former ones in brackets, and the rung 80 note no longer calls RESE the highest designation (O*NET also lists a Master level). ieha.org links now point to ISSA's IEHA page, where they redirect.
- **Gates.** 15 reuses Family Life 15 (products, washer, dryer), 20 reuses the Sewing Basics iron gate, 25 keeps an adult present, 35 carries out the pending Pet Sitting 4 rules and the Babysitting pattern, plus Entrepreneurship 20 when the household's adult is home. Rungs 35 and 40 allow only families the learner's family knows, with a parent agreeing to each arrangement, so the Gerontology 50 element (a minor alone in the home of an unrelated adult the family does not know) does not arise there. **Rungs 50 and 60 (fixed):** paid housekeeping rounds in private homes could have sent a minor alone into a stranger's home through a cleaning or staffing employer. Added a ladder limit stricter than law: while a minor, only with an adult co-worker or supervisor from the employer in the same home, never alone in a customer's home the family does not know. With that, nothing new needs a ruling, and Held is "None", following the Pet Sitting 4 ruling at 35.
- **Dry-cleaning solvents.** Machines, solvents and professional spotting agents stay with trained adults while the learner is a minor (40, 50, 60). Rung 60's spotting can-do is therefore reached only as an adult: honest, in the manner of Metal Production's cyanide rule.
- **Low rungs and dignity.** 0 to 30 are real household steps (socks and washcloths, care labels, a closet kept for a month, washer with an adult, pressing and mending, helping a relative with notes on what must be kept, checklists to a standard, 4-H or FCCLA). Service work is framed as skilled and trusted, with judgment and honesty rewarded. No rung collects data about children; visit records hold times and tasks only, no codes or travel details, and nothing about a household is photographed or posted.
- **Icon.** Coat hanger with a green hook over two folded garments: one accent, reads at 24 px, distinct from Family Life's house and Tailoring and Sewing's needle.

## Findings, ranked
1. Rungs 50 and 60 could send a minor alone into an unknown customer's private home (fixed with a ladder limit; scope updated).
2. IEHA designation names out of date and RESE called the highest (fixed in crosswalk, rungs 70, 80, sources, dossier, side file).
3. ieha.org redirects to ISSA (links updated in rungs 70, 90, 100 and sources).
4. Rung 15 safety text said the poison number stays "out of reach of young children" (reworded: products locked away, Poison Help number kept where everyone can find it).
5. Merge conflicts with main in five catalog CSVs (resolved, both sides kept).

## Fixes made
- `rungs/050.md`, `rungs/060.md`, `ladder.yaml` scope: private-home limit while a minor; new rung 60 safety entry for `-60-hands-2`.
- `ladder.yaml`, `rungs/070.md`, `rungs/080.md`, `rungs/090.md`, `rungs/100.md`: IEHA names and links; new O*NET 8956-A source.
- `rungs/015.md`: Poison Help wording.
- `docs/dossiers/personal-and-household-services.md`: IEHA names and source notes.
- Side file: Held is now a single "None" bullet citing PR #631; IEHA follow-up updated.

## Unverified URLs
onetonline.org certinfo 14153-A and the 51-6011.00 and 37-1011.00 summaries, apprenticeship.gov occupations, extension.oregonstate.edu 4-H FCS projects, fcclainc.org (home and STAR Events), scouting.org Family Life, osha.gov outreach and young workers, dol.gov YouthRules, skillsusa.org, unlv.edu/hospitality, khanacademy.org entrepreneurship, poison.org, 4-h.org programs, the University of Wisconsin-Madison 4-H Sewing page, Open Library searches and the Home Comforts work page.

## Ready to merge
Yes, after the Pet Sitting rung 4 ruling (rung 35 follows it) and a coordinator check that the catalog rows merge cleanly with other wave-three PRs.
