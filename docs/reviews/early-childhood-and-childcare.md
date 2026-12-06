# Review: Early Childhood and Childcare 1.0.0 (field ladder, new draft)

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the draft). Pull request #77, branch `ladder/early-childhood-and-childcare`.

**Verdict: PASS WITH FIXES** (as a draft). The drafting run opened no source. Review opened every source it could with curl and the eCFR content API: the facts that carry rungs (CDA requirements, Head Start teacher qualifications, federal background check and training rules, Power to the Profession designations, state licensing and quality ratings, mandated reporting, AAP safe sleep, Red Cross notes) are now verified and corrected. Four sources stayed unopenable (NAEYC, CDC, Harvard Center on the Developing Child, Teachstone: 403 to automated readers; WebFetch was unavailable). Every can-do and credential that rested only on them was reworded to stand without them; they remain only as ways to learn and background, flagged in the dossier. Rung 100 waits on the open master-level ruling (note added in `ops/FOR-JORDAN.md`).

## Checks
1. **Build and tests.** `npm ci`, `npm test` (42 pass, 0 fail), `node tools/check.mjs` (46 ladders, all pass) and `node site/build.mjs` (46 ladders, 458 rung pages) pass before and after fixes and after merging main.
2. **Format.** Eleven rungs, 0 to 100 by tens, 55 can-dos (4 to 6 per rung), head, hands and heart on every rung, every can-do starts with "Can" and has a mentor check. IDs `early-childhood-and-childcare-<rung>-<facet>-<n>` (plain id). New ladder, 1.0.0 right. No ages, percentages, points, "children" or borrowed brand words in rung text ("child" appears only in names such as "Child Development Associate" and "Caring for Our Children"); no kid data. No conflict markers.
3. **Links.** 32 URLs. 200: cdacouncil.org, childcare.gov, childwelfare.gov, headstart.gov, challengingbehavior.org, AAP, Red Cross, Safe Sitter, ASQ, O*NET, Educators Rising, FCCLA, Vroom, Reading Rockets, ZERO TO THREE, firstrungs.org. eCFR www links send curl to a bot check page (content read through the eCFR API). 403: naeyc.org (4 pages), cdc.gov, developingchild.harvard.edu, teachstone.com. 404: nrckids.org/CFOC (fixed).
4. **Sources checked.**
   - **CDA (cdacouncil.org preschool pathway, renewal and learn-about pages):** diploma, GED or high school junior or senior in an early childhood CTE program; 120 training hours, at least 10 in each of eight subject areas; 480 work hours within three years; portfolio; exam, then a Verification Visit with portfolio review, observation and reflective dialogue; exam covers the Competency Goals and thirteen Functional Areas; settings infant-toddler, preschool, birth to five, family child care, home visitor; valid three years. "Six competency goals" could not be confirmed and was removed from rung 50.
   - **45 CFR 1302.91:** Early Head Start center teachers need a CDA or comparable; Head Start Preschool center teachers an associate or bachelor's (or equivalent coursework); assistant teachers a CDA or enrolment. Section title corrected. The Council notes an August 2026 ACF proposal to change Head Start staffing requirements (added to the crosswalk note).
   - **45 CFR 98.43, 98.41, 98.44:** comprehensive background checks for child care staff; pre-service or orientation health and safety training including safe sleep, medicine with parental consent, emergency plans, pediatric first aid and CPR. Rung 50 safety matches; 98.44 added as a source.
   - **45 CFR 1304.11:** Head Start uses CLASS Pre-K observations. Supports rung 80's CLASS example (source added).
   - **Power to the Profession:** ECE I, II, III prepared by certificate or credential, associate, and bachelor's or initial master's programs; the NAEYC Professional Standards and Competencies are the foundational standards, leveled to ECE I to III. Mapping to 50, 60, 80 holds.
   - **Childcare.gov:** licensing sets minimum health and safety rules including background checks; most states run quality rating systems; national, state and local accreditation exist.
   - **Child Welfare Information Gateway:** each state requires *certain people* to report. Rung 40's "in every state, people who work with kids must report" overstated it (fixed).
   - **AAP safe sleep, Red Cross ACCT ("not intended as certification for state licensed child-care providers"), NCPMI Pyramid Model, ASQ:** match.
5. **Originality.** Can-dos are First Rungs' own words. No NAEYC, CDA Competency Standards or Head Start text reused; rung 40's "stage, the kid as a person, the family's culture" is a plain-words idea, not NAEYC's wording.
6. **Automation check.** Sound: rung 100 directs and judges planning, documentation and AI writing tools and protects records; relationships, observation and family judgment stay human.

## Points checked hardest
- **Rung 20 vs Babysitting's Trusted Sitter.** Matches without asking more: five can-dos covering the same ground as Trusted Sitter's six (first aid and CPR covering babies; multi-kid plan; solo baby care with AAP safe sleep; a whole evening; turning down unsafe jobs and privacy). Babysitting's `counts_toward` points here and the rung page says Trusted Sitter meets it. The safety entries were slightly weaker than Trusted Sitter's (missing the stroller, falling asleep holding a baby, and never leaving a baby on a high surface or in water); now aligned.
- **CDA at 50 as the first staff rung.** Right. It is the federal floor for Early Head Start teachers and Head Start assistant teachers, the Council allows a high school CTE route, and rung 50 is the first page where the learner counts as staff, with background check and pre-service training gates (both verified).
- **Rung 100.** Bachelor's plus several years as lead teacher, leading a room or program, coaching staff, moving toward a master's: coherent, but below the packet's master's-degree depth, the same choice as Nursing option A. Not restructured; added under the open Nursing ruling in `ops/FOR-JORDAN.md`.
- **Child protection, safe sleep, supervision, mandated reporting.** All present: youth protection and staff sight lines (30, 40), mandated-reporter awareness with no investigating (40), legal duty (80), AAP safe sleep (20, 50), ratios and supervision (50, 80, 100), background checks (50, 100), no restraint, seclusion or shaming (70), screening is not diagnosis (60), records privacy (90). Added a Safety Gate entry for rungs 30 to 50 to `ops/FOR-JORDAN.md` (the draft had none).
- **Boundary with Teaching.** Scope said "birth to about the early grades" while giving the school grades to Teaching, leaving kindergarten to third grade unclear. Scope now says the early grades are shared: early childhood knowledge up to about third grade is here; running a school-grade classroom and school teacher licensure belong to Teaching.

## Findings, ranked
1. **No sources opened by the drafter (fixed as far as possible).** Verified above; the rest flagged "unverified" in the dossier with what was reworded.
2. **Can-dos and credentials resting on unopenable sources (fixed).** Rung 40 head-1 (NAEYC DAP wording), 50 heart-2 (NAEYC Code), 80 head-1 ("six" standards), 80 hands-1 and 100 hands-1 (NAEYC accreditation), 100 head-1 (NAEYC position statements), 30 head-2 (CDC), 60 head-1 (Harvard); rung 100 NAEYC accreditation credential replaced by national accreditation or a top state quality rating (Childcare.gov); degree credentials re-linked to the Unifying Framework.
3. **Rung 50 "six competency goals" (fixed).** Unconfirmed; removed.
4. **Mandated reporting overstated at rung 40 (fixed).**
5. **Caring for Our Children link 404 (fixed).** Now the NRC home page; no CFOC standard or ratio cited.
6. **Apprenticeship occupation title unconfirmed (fixed).** Crosswalk now a general CDA-based registered apprenticeship, linked to the Council's apprenticeship page.
7. **CDA crosswalk note (fixed).** "Supervised experience" was work experience; renewal now "valid three years"; birth-to-five setting and the high school route added; Head Start CDA floors added.
8. **Rung 20 safety weaker than Trusted Sitter (fixed).**
9. **Teaching boundary unclear for the early grades (fixed in scope).**
10. **Rung 100 below master level (ruling, not fixed).**
11. **Unverified ways-to-learn links (note).** NAEYC, CDC, Harvard and Teachstone pages should be opened in a browser by an expert reviewer or the nightly link check before promotion.

## Fixes made
- `ladders/early-childhood-and-childcare/ladder.yaml`: scope (Teaching boundary); CDA, apprenticeship, associate, bachelor's and master's crosswalk entries; 1302.91 title and use; sources added (98.41/98.44, 1304.11, Childcare.gov quality ratings); CFOC URL; unverified sources labelled.
- Rungs `020`, `030`, `040`, `050`, `060`, `080`, `100`: rewordings and credential links as above.
- `docs/dossiers/early-childhood-and-childcare.md`: verification section; CDA facts; header.
- `ops/FOR-JORDAN.md`: note under the Nursing master-level ruling; new Safety Gate entry. All other entries kept.
- `ops/LOG.md`, `ops/QUEUE.md`: verdict recorded.

## Ready to merge
Yes, as a Draft, once the Coordinator accepts the reworded can-dos. The rung 100 placement waits on Jordan's master-level ruling; no other ladder depends on rungs 90 or 100 IDs, and Babysitting depends only on rung 20, which would not move.
