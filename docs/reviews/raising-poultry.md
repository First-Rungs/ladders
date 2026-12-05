# Review: Raising Poultry 1.0.0 (skill ladder, new draft)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #257, branch `parallel-04/raising-poultry`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (117 pass, 0 fail), `npm run check` (179 ladders, all pass) and `node site/build.mjs` (179 ladders, 1453 rung pages) pass before and after fixes.
2. **Format.** Five named rungs, 30 can-dos, 6 per rung, head, hands and heart on every rung. IDs use the rung order (`raising-poultry-<order>-<facet>-<n>`). Every can-do starts with "Can", is observable and has a Mentor Check. No ages, percentages, points or dates in rung text; no "kid(s)", no Patrol Family idiom, no hype words. Credit names First Rungs.
3. **Sources opened (10 fetches, 1 search).** CDC Backyard Poultry: children under the youngest age band should not touch or handle chicks, ducklings or other poultry; supervision around birds and at the sink; no kissing or snuggling; poultry out of the house and food areas; poultry shoes stored outside; equipment cleaned outdoors; eggs collected often, cracked eggs thrown away, dirty eggs cleaned with sandpaper, brush or cloth and not washed warm, refrigerated after collection, cooked until white and yolk are firm. All matched by the ladder. USDA APHIS Defend the Flock: clean up, suit up, divide up, brush up; warning signs include trouble breathing, sudden death and a drop in eggs; report to a veterinarian or state or federal animal health official. Matched, and the ladder prints no hotline. NPIP (poultryimprovement.org): a cooperative industry, state and federal program; flocks shown free of pullorum and fowl typhoid, with further classifications such as Mycoplasma and avian influenza monitoring. Rung 2's claim ("a hatchery or breeder that tests for disease, such as one in the NPIP") is accurate. USDA FSIS Shell Eggs from Farm to Table: refrigerate at once at or below the safe cold temperature, do not wash eggs at home, avoid cracked eggs, cook until firm. Matched; no temperature figures are printed. University of Minnesota Extension: brooder started the day before, crowding means too cold, moving away from heat means too hot, heat lowered weekly, lamps hung by chain or wire and never the cord, porcelain sockets approved for infrared lamps, starter, grower and layer feed stages. Matched; no brooder temperatures are stated in rung text, which is right. The source note's "a spare heat source" is not on the page and was removed. University of Maryland Extension: check zoning and neighbors first; care every day of the year. Matched. Penn State 4-H Poultry: raising for eggs, meat, exhibition or pets; biosecurity; quality assurance; showmanship. Matched. SDSU 4-H Embryology Project: exists; egg parts, embryo development and incubation; candling is not named on the page (crosswalk note corrected). Merck Veterinary Manual home page and the Cornell Small Farms YouTube channel resolve.
4. **Originality.** Can-dos, summaries and pages are First Rungs' own wording; CDC and Extension advice is cited, not reworded line by line. No merit badge or 4-H title is used as a rung name.

## Points checked hardest
- **CDC advice for the youngest learners (fixed).** Rungs 1 and 2 said young children "watch chicks but do not hold them". CDC says the youngest children should not touch or handle chicks, ducklings or other poultry at all. Reworded on both rungs, the ladder source note and the dossier to match Livestock and Ranching rung 0: "The youngest learners watch chicks, ducklings and other poultry but do not touch or hold them, as the CDC advises."
- **`counts_toward` Livestock and Ranching rung 20: honest.** Checked against the live field ladder. Rung 20's five can-dos are each met by the top rung or below: feed tag with protein and guaranteed levels (3-head-3), healthy-animal signs and when to call an adult (4-head-1), several weeks of daily care with a record (5-hands-1, a full season), catching and holding a calm hen (3-hands-2), the animals before the learner's plans with a substitute (5-heart-1). Rungs 0 and 10 are met (hygiene, staying with the adult, chores, boots out of the kitchen). Rungs 5 and 15 are large-animal rungs and the scope says plainly they are not taught here. Rung 5 `next` at field rung 25 is right: biosecurity is met, ruminant work is not.
- **Brooder heat Safety Gate (rung 2).** Follows the Culinary Arts rung 15 pattern: an adult chooses, installs, secures and checks the heat source; a lamp only in a rated, guarded fixture, hung by chain or wire and clamped, never by its cord, clear of bedding and walls; the learner never moves, rehangs or plugs it in; several watched checks before the learner checks without an adult beside them; the adult stays responsible and checks daily. Consistent with the Minnesota Extension lamp advice. Agree with recommendation (a).
- **Avian influenza and sick birds.** The learner reports and never treats or handles sick or dead birds bare-handed; the adult reports to a veterinarian or state animal health official; no specific hotline or reporting rule that could go out of date. Rung 5 keeps the learner out of the coop during a suspected outbreak. Sound.
- **Egg handling.** Cracked eggs discarded, dirty eggs cleaned dry not soaked, carton dated, refrigerated promptly, cooked until firm, eggs leave the family only with an adult under state rules. Matches CDC and FSIS without stating legal specifics.
- **Icon.** Rendered at 64 px and 24 px beside Livestock and Ranching, Pet Care, Birding and the Food & farming family icon. A hen in ink with one Rung Green egg: one green idea, reads at 24 px, not confusable with Birding's perched bird or the cow's head. Passes brand/ICONS.md.

## Findings, ranked
1. **CDC youngest-learner rule softened to "do not hold" (fixed).**
2. **SDSU embryology crosswalk note claimed candling that the page does not name (fixed).** Candling stays in rung 1 as a common hatch activity, run by the adult.
3. **Minnesota source note listed "a spare heat source", not on the page (fixed).**
4. **Source and dossier notes said NPIP and SDSU were not opened and Livestock and Ranching was in review (fixed).** NPIP publisher now reads as a cooperative industry, state and federal program.
5. **Merck Veterinary Manual links the home page as `kind: book` (minor, not changed).** A deeper poultry link would help; the home page resolves.
6. **Follow-ups stand:** the `feeds` back-link on Livestock and Ranching (live main does not list `raising-poultry` yet) and the ICON-MAP row.

## Fixes made
- `ladders/raising-poultry/rungs/chicks-and-eggs.md`, `rungs/brooding-chicks.md`: youngest-learner CDC wording.
- `ladders/raising-poultry/ladder.yaml`: CDC, NPIP, Minnesota and SDSU source notes; SDSU crosswalk note.
- `ladders/raising-poultry/rungs/brooding-chicks.md`: NPIP ways-to-learn title.
- `docs/dossiers/raising-poultry.md`: field ladder now live; CDC wording; sources opened by this review.

## Ready to merge
Yes, as a Draft. The rung 2 Safety Gate waits on Jordan in the batch file; gates are ratified with the ladder, so this does not block merging a draft.

## Unverified
None of the cited URLs was left unopened. Specific Merck poultry chapters and individual Cornell videos were not checked.
