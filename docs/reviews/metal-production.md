# Review: Metal Casting, Forming and Finishing 1.0.0 (field ladder, new draft)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #611, branch `parallel-04/metal-production`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** origin/main merged first, cleanly (no conflicts; `api/_ladders.js` adds only `'metal-production'`). `npm test` (224 pass, 0 fail), `npm run check` (all pass) and `node site/build.mjs` pass after the merge and after fixes.
2. **Format.** Fifteen rungs (0, 5, 10, 15, 20, 25, 30, 35, 40, then every 10), head, hands and heart on every rung, every can-do starts with "Can" with a mentor check. Voice uses "the learner"; no "kid", no dates, nothing about Patrol Family, no ages or percentages. The Metalwork merit badge appears only as a source and crosswalk entry in the house form.
3. **Catalog.** All nine codes (51-4021.00, 51-4022.00, 51-4023.00, 51-4051.00, 51-4052.00, 51-4071.00, 51-4072.00, 51-4191.00, 51-4193.00) exist in `catalog/onet-occupations.csv` and match the coverage row (which has no CIP codes, so the empty CIP column is right). Apprenticeship titles and RAPIDS numbers match `catalog/coverage/apprenticeship-coverage.csv`. `breadth.csv` (2, 4), `field-interests.csv` (RCI), one `field-traits.csv` row; `careers.csv` and `career-data.csv` add six careers new to the catalog and `career-traits.csv` eight (51-4022.00 already had one), each once. No unrelated churn.
4. **Who masters.** Follows docs/WHO-MASTERS.md: leads with the only distinctive style (Cautiousness, +0.34), then Dependability, Attention to Detail, Stress Tolerance and Achievement Orientation from `styles` in order; tendencies, not gifts; every habit names rungs; the summary's employer and crew lines reflect the Support and Relationships values; basis lists the field-traits row's nine careers.
5. **Sources spot-checked (8 web uses).** eCFR 29 CFR 570.59 (rolls, presses, press brakes, drop and power hammers, shears; only apprentice and student-learner exemption). PMA metalforming page (die setting technician and specialist; press brake operator and specialist; rollforming, slideforming, spinning at three levels; stamping operator): placements at 60, 70 and 80 match exactly. NASF certification criteria (CEF one exam in two parts; MSF six exams: one primary, three core, two secondary). Scouting America Metalwork (Founder option casts lead-free pewter twice; page does not say who pours). FEF About (33 partner schools, key professors, scholarships, College Industry Conference). Drexel Materials Camp (free, rising juniors and seniors, heat treating and tensile testing, ASM Philadelphia Chapter). NIMS credentials URL tried twice: it now redirects to a landing page that does not name Measurement, Materials & Safety, so the rung 50 placement rests on Machining's existing citation.
6. **Originality.** Wording is First Rungs' own; nothing copied from the regulation, PMA, NASF, FEF or Scouting pages.

## Points checked hardest
- **The pouring gate: new, kept in Held.** No live ladder on main lets a minor pour molten metal. Jewelry Making 50 (draft) keeps every pour with the adult; Welding 45 only names molten spatter from plasma cutting; Blacksmithing and Metalsmithing, Glassblowing and Metalworking Basics are catalogued but not drafted. The gate is structured on approved patterns (several watched pours, sign-off, adult present afterwards; never at home). Independent Review agrees with (a) as amended below; (c) is the sound tighter alternative.
- **Rung 40 metals (fixed).** Brass boils off zinc as fume, and rung 25 already bars zinc and galvanized metal, so brass is now adult-poured while a minor; bronze is limited to lead-free; leaded alloys, iron and steel stay with adults.
- **Rung 10 casting without melting.** Plaster only into sand or clay moulds, mixed by an adult in a dust mask, and never a hand, foot or body part (setting plaster burns). Soap and chocolate heated by an adult. Safe.
- **Chemicals and quench.** Plating at 40 uses copper sulfate in a school lab under the Chemistry 25 gate; cyanide, chromic, nitric and hydrofluoric acids and strong pickling acids are never handled by a minor; oil quench tanks and molten salt baths are adult-only while a minor; employer chemical programs at 70.
- **Youth-labor pointers.** 35, 50 and 60 name the Hazardous Occupations Orders and the apprentice and student-learner exemption accurately as pointers, with no ages. The machine list now matches 570.59.
- **Credentials.** NIMS MMS at 50 (Machining has it at 40, explained), OSHA 10 at 50, NIMS operator and first apprenticeship year at 60, technician and CEF at 70, journeyworker and specialist at 80, MSF and FEF-school bachelor's at 90: each by eligibility and the level it signals. 100 is a true master across the field.
- **Low rungs.** 0 to 30 are real, doable and lead toward the field: magnets and recycling, melt-free casting, clay forming models, a rust test and a guided tour, building a mould while an adult pours, reading a drawing and measuring castings. No data about children.
- **Icon.** Crucible pouring a green stream into a two-part mould with a sprue cup; ink stroke 2.25, round caps, 48 viewBox, one green accent; distinct from Welding, Machining and Jewelry Making.

## Findings, ranked
1. Rung 40 let a minor pour brass, whose zinc fume the ladder bars elsewhere (fixed).
2. Youth-labor machine list said "forging hammers"; 570.59 names power and drop hammers and also covers power-driven rolls (fixed in scope, 35, 60 and the source note).
3. Rung 30 cited a "Robotics rung 40 entry" for 3D printers that does not exist (now Mechanical Engineering rung 40).
4. Rung 10 called adult-only heating "the Culinary Arts rung 15 pattern"; that rung lets the learner cook with an adult present (reworded as stricter than it).
5. Rung 35 example had the learner warming tools in the furnace (reworded: preheated where the instructor shows).
6. The Held entry's reasoning leans on the Metalwork Founder option, whose page does not say who pours (noted in the side file).
7. Catalog row omitted Caster (RAPIDS 0044), though rung 60 names it (added).

## Fixes made
- `rungs/010.md`, `rungs/030.md`, `rungs/035.md`, `rungs/040.md`, `rungs/060.md`, `ladder.yaml` scope and source note, as above.
- `docs/dossiers/metal-production.md` safety notes brought in line.
- `catalog/catalog.csv`: Caster (Nonfer Metal) (RAPIDS 0044) added to the apprenticeship titles.
- Side file: Held entry now cites PR #611, reflects the rung 40 metals change and carries the Independent Review view.

## Unverified URLs
nims-skills.org credentials (redirects; MMS not confirmed), apprenticeship.gov occupations and job finder, dol.gov Fact Sheet #43 and YouthRules, osha.gov pages (silica, outreach, young workers, welding, hazcom), afsinc.org student chapters, nist.gov Manufacturing Day, skillsusa.org, 4-h.org STEM, tinkercad.com, MIT OpenCourseWare, TeachEngineering, Crash Course Kids, Open Library searches, onetonline.org.

## Ready to merge
Yes, after the Held decision on the rung 35 pouring gate.
