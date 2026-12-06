# Review: Baking and Pastry 1.0.0 (field ladder, new draft)

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the draft). Pull request #78, branch `ladder/baking-and-pastry`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (0 failures), `node tools/check.mjs` (46 ladders, all pass), `node site/build.mjs` (46 ladders, 459 rung pages) and `npm run calibration` all pass, before and after fixes. Calibration's three drift items are all outdoor ladders (climbing, guiding, wilderness); nothing on this ladder drifts.
2. **Format.** Twelve rungs (every multiple of 10 plus 15), 63 can-dos, 5 or 6 per rung, head, hands and heart on every rung. IDs follow `baking-and-pastry-<rung>-<facet>-<n>`. Every can-do starts with "Can" and has a mentor check. No ages, percentages, points, "children" or borrowed brand words. No kid data. Version 1.0.0, correct for a first release. Founding maintainer credit matches the other ladders.
3. **Sources (read with curl; the web search budget was used up).**
   - ACF pastry levels, in order CFPC, CPC, CWPC, CEPC, CMPC: confirmed on ACF's level menu.
   - CFPC: no experience; diploma or continuing-education hours plus nutrition and food-safety courses. Confirmed.
   - CPC: associate degree or ACFEF apprenticeship with no further experience, or diploma plus two years; nutrition, food-safety and supervisory courses. Confirmed.
   - CWPC: must have supervised at least two full-time people; associate degree plus three years' pastry experience, or the 4,000-hour ACFEF apprenticeship. Confirmed.
   - ACFEF apprenticeship levels (1,000/90, 2,000/240, 4,000/420 hours) leading to CFPC, CPC and CWPC: confirmed.
   - Wisconsin 4-H Cooking 301 (bread, yeast, gluten, fats) and 401 (cakes, candy, pastries, pies): confirmed. O*NET Bakers tasks and sample titles: confirmed.
   - Scouting America Cooking merit badge and DOL Fact Sheet #58: **unverified in this run** (403 to scripts; no other route allowed). Both were confirmed in the Culinary Arts review. The two places that leaned on details from them were made general (see fixes), so nothing here depends only on unverified facts.
4. **Originality.** Can-dos and pages are First Rungs' own wording; no ACF, 4-H, merit badge or O*NET text reused.
5. **Safety.** Oven, mixer and knives gated at 15; allergies at 30, 40, 80 and 90; cold-holding of cream fillings at 40; hot custards and syrups at 50; youth-labor rules at 15, 50 and 60; cooked sugar supervised at 70. Good coverage for the physical risks.
6. **Automation check.** Sound: 90 corrects a software or AI forecast; 100 tests a draft menu from a cook, software or AI. Tasting, rescuing, designing, showpiece work and teaching stay human.

## Points checked hardest
- **Rung 100 = CWPC, CPC at 70: sound.** CPC has the same entry routes as Certified Culinarian (Culinary 70); CWPC's two-people-supervised rule and associate-plus-three-years route mirror Certified Sous Chef (Culinary 100). A highly capable 24-year-old reaching CWPC is realistic. The draft rightly declined the queue note's "CPC or sous-level" for 100. CEPC and CMPC in the Beyond 100 note is right.
- **Cooking merit badge at 40: consistent** with Culinary Arts 40. Its note now says plainly it is a general cooking badge that supports the rung rather than shows it. Keeping it is fine; dropping it would also be defensible.
- **Rung 15 gate: consistent** with Culinary 15 in shape (several watched sessions, mentor signs off, qualified adult beside the learner, first aid, ask for help) and present in `ops/FOR-JORDAN.md`. Review's view added there.
- **No duplicated Culinary can-dos (fixed).** Three were near-copies of Culinary Arts: 0 head-1 (hot and sharp things), 15 hands-4 (first aid, almost word for word) and 100 head-1 (judging a menu draft). Each reworded for the bakeshop; rung 15 Evidence now lets a learner's Culinary first-aid can-do carry over. Other parallels (allergy order at 90, cover-for-the-chef at 100) differ enough in content to stand.

## Findings, ranked
1. **Rung 15 first-aid can-do nearly identical to Culinary 15 (fixed).**
2. **Rungs 0 and 100 head can-dos close to Culinary's (fixed by rewording).**
3. **ACF pastry URLs used a doubled path (fixed).** They resolved, but `/ACF/Certify/Levels/Pastry/CPC/ACF/Certify/Levels/CPC/` is not ACF's form; now `/ACF/Certify/Levels/CPC` etc., as Culinary uses.
4. **Rung 60 safety and the merit badge note stated details from sources unverified in this run (fixed by making them general).**
5. **Rung 15 oven safety line mentioned hot sugar (fixed).** Sugar work starts at 50.
6. **Dossier said the ACF pastry pages were not opened (fixed):** now records what review verified and marks the two unverified sources.
7. **Gaps left open (not blocking):** SkillsUSA Baking and Pastry Arts, Retail Bakers of America certifications and a culinary-school pastry program are not mapped; the dossier suggests placements. A follow-up minor version can add them.

## Fixes made
- `ladders/baking-and-pastry/ladder.yaml`: ACF URLs; merit badge note.
- `ladders/baking-and-pastry/rungs/000.md`, `015.md`, `100.md`: can-dos reworded; rung 15 safety and Evidence.
- `ladders/baking-and-pastry/rungs/060.md`, `070.md`: ACF URLs; rung 60 safety note.
- `ladders/baking-and-pastry/CHANGELOG.md`, `docs/dossiers/baking-and-pastry.md`: review results.
- `ops/FOR-JORDAN.md`: PR number and review's view on the gate. `ops/LOG.md`, `ops/QUEUE.md`: verdict.

## Ready to merge
Yes, as a Draft. The rung 15 Safety Gate waits on Jordan in `ops/FOR-JORDAN.md`; as with Culinary Arts, gates are ratified with the ladder, so this does not block merging a draft.
