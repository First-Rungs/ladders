# Review: Babysitting 1.0.0 (skill ladder, new draft)

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the draft). Pull request #62, branch `ladder/babysitting`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (0 fail), `node tools/check.mjs` (all pass), `node site/build.mjs` all pass, before and after fixes and after merging main.
2. **Format.** Four named rungs (Sibling Helper, Parent's Helper, Certified Babysitter, Trusted Sitter), 22 can-dos (5, 5, 6, 6), head, hands and heart on every rung. IDs use the rung order number (`babysitting-1-head-1`). Every can-do starts with "Can", is yes/no observable and has a mentor check. No ages, percentages, points or borrowed brand words; "child" appears only inside course and module names (Advanced Child Care Training, Heartsaver child and infant modules). No kid data. Version 1.0.0 correct. Icon `icons/babysitting.svg` exists.
3. **Links.** Every URL returns 200 to a browser request except the AHA Heartsaver page (403 to scripts; reused from the First Aid ladder, which was reviewed).
4. **Sources spot-checked.**
   - Red Cross Babysitting Basics: about four hours, six modules, certificate valid two years, covers infant and kid care, emergencies, activities, behavior and starting a business: confirmed.
   - Red Cross Advanced Child Care Training: for providers, nannies, family members and camp counselors; leadership, behavior, professionalism, safety, bottle feeding and holding; "not intended as certification for state licensed child-care providers": confirmed.
   - Safe Sitter Safe@Home: grades 4 to 6, 90 minutes, home-alone safety and a first aid introduction, nothing on caring for other kids. "Supports, does not complete" rung 1 is the right call.
   - Safe Sitter Intro to Safe Babysitting: grades 6 to 8, one hour, behavior, stages and diapering practice, injury prevention: confirmed.
   - Safe Sitter Essentials: four-hour required core (safety, child care, first aid, an hour of choking rescue, life and business skills); CPR and Newborn and Infant Care are optional modules: confirmed, and counting them toward rung 4 is right.
   - AAP safe sleep (HealthyChildren.org): back to sleep, firm flat surface, no soft objects or loose bedding, move a baby asleep in a car seat, swing or stroller to a firm surface on the back, adults avoid falling asleep with a baby on a couch or chair: every point the ladder cites is on the page and stated accurately.
   - AAP water safety: arm's-length touch supervision, a young sibling never supervises a bath, empty open containers, no phone while watching: confirmed. (The page suggests pulling the tub drain plug; "empty the tub" is a fair plain-words version.)
5. **Originality.** All can-dos and page text are First Rungs' own words; courses appear by name and topic only.
6. **Procedures.** No page describes choking rescue, CPR, diapering steps or bottle preparation; every procedure points to the babysitting or first aid course and its instructor, and mentor checks defer to the card.

## Points checked hardest
- **No baby alone until the top rung and current infant CPR: present and consistent.** Rung 2 knows safe sleep but lays a baby down only with the parent home; rung 3's `hands-1` safety and Safety section say kids past babyhood only and "no babies alone yet"; rung 4's `head-1` asks for a current pediatric certificate that covers babies, and its safety entry says the certificate must be current before any time alone with a baby, with a parent watching the first feed and lay-down with each baby.
- **First Aid prerequisites: exact slugs.** Rung 3 requires `first-aid` / `everyday-first-aid` (First Aid order 2); rung 4 requires `first-aid` / `certified-first-aid-cpr-aed` (order 3). Both match the files on main. (The item called these "rungs 2 and 3"; they are First Aid's rungs 2 and 3, placed on Babysitting's rungs 3 and 4, which is the right fit.)
- **counts_toward early-childhood-and-childcare 20: id exact.** Matches the catalog row. 20 is reasonable for a top babysitter below a licensed-program assistant; the CHANGELOG marks it a proposal.
- **Safe@Home supports rung 1: correct**, and labelled as support in credentials, evidence and crosswalk.
- **Authored, not reference: right; catalog corrected.** No single course covers helping at home through solo infant care; the Red Cross and Safe Sitter courses sit at rungs 2 and 3, and infant CPR is a separate course. Same reasoning as Swimming. Fixed: `catalog/catalog.csv` babysitting row changed to `authored`, with a note.
- **Safety Gate: warranted (added).** The draft said no new gate was needed. But rung 3 is the first time a kid is alone in charge of other people's kids and rung 4 opens solo care of babies, both real physical risk that adopters will ask about, like Swimming and First Aid. Added to `ops/FOR-JORDAN.md` under Safety Gates with options and a recommendation.

## Findings, ranked
1. **Rung 3 allowed pools, hot tubs and open water with the parent's agreement and arm's reach, looser than rung 4, which requires a lifeguard or qualified adult (fixed).** Rung 3 now allows a bath only, with prior agreement and arm's-reach supervision; pools and open water wait for rung 4.
2. **Safety Gate missing from FOR-JORDAN (fixed: added; dossier updated).**
3. **Catalog says reference, ladder is authored (fixed).**

## Merge with main
Merged `origin/main`; no conflict markers in `ops/`; every existing FOR-JORDAN entry kept.

Ready to merge as Draft once `checks` pass on the pull request.
