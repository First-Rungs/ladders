# Review: Kitchen Science 1.0.0 (skill ladder)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #417, branch `parallel-04/kitchen-science`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (0 failures), `npm run check` (331 ladders, all pass) and `node site/build.mjs` (331 ladders, 2544 rung pages) pass before and after the fixes.
2. **Format.** Four named rungs; head, hands and heart on every rung; IDs use the rung order (`kitchen-science-3-hands-1`). Every can-do starts with "Can", is observable and has a mentor check. No ages, percentages, dates or Patrol Family words; "Kids" appears only in two channel names (SciShow Kids, Crash Course Kids). No brand is the subject.
3. **Scope.** The PR touches only `ladders/kitchen-science/`, `docs/dossiers/kitchen-science.md`, `docs/reviews/kitchen-science.md` and `icons/kitchen-science.svg`. Shared-file changes (Food Science `feeds`, ICON-MAP row) sit in the side file's Follow-ups.
4. **Icon.** A tilted test tube pouring one green drop into a spoon: house style, one green idea, reads at 24 px on a contact sheet beside Food Science (beaker and fork), Chemistry (molecule) and Baking and Pastry (loaf). Distinct from all three and from the Sciences family flask.
5. **Sources opened (8 fetches).** Society for Science ISEF Human Participants; Exploratorium Science of Eggs kitchen lab (archive site); Science Buddies Cabbage pH indicator, Cooking and Food Science project list and Variables page; Wisconsin 4-H Food and Nutrition project; 4-H STEM; PhET States of Matter: Basics (loads; metadata only). NFPA cooking returned metadata only. All loaded; no dead links found.
6. **Originality.** Wording is First Rungs' own. Several can-dos deliberately reuse Food Science 10, 15 and 20 wording (same project, allowed and useful for crosswalk). Nothing is copied from Science Buddies or the Exploratorium.

## Points checked hardest
- **The science.** Caramelization (sugar alone) vs Maillard (sugars with proteins): right, in plain words. Red cabbage indicator: Science Buddies confirms red or purple for acids and blue to greenish-yellow for bases; the ladder's pink-to-green line-up matches. Emulsions, gels and crystals: right; the fresh vs canned pineapple gelatin test is sound (fresh pineapple's enzyme stops gelatin setting; canning heat destroys it). Yeast and CO2 balloon test: right, bottles left open under the balloon. Enzymatic browning: the draft said "a substance in the fruit reacts with the air", which leaves out the enzyme that the scope names; fixed. Density layers: the draft listed honey, juice, water and oil, but juice and water mix rather than layer; fixed to liquids that do not mix. Rock candy and salt crystals, freezing point with salt or sugar: match Science Buddies' project list.
- **Food-grade only.** Science Buddies' cabbage activity tests a bleach cleaner; the ladder leaves it out and says why on rung 2 and in the ways-to-learn title ("skip the bleach step"). Good.
- **Heat and cooked sugar.** Rung 3 reuses Culinary Arts 15 (stove, knives) and Baking and Pastry 15 (oven) exactly as Food Science 15 does; cooked sugar syrup is cooked and poured by an adult, after Baking and Pastry 70 ("far hotter than boiling water and sticks to skin"). No new gate needed; agreed.
- **ISEF human participants.** Checked against the page: any study that interacts with other people, including testing a student-designed product, needs IRB review and approval before any interaction, including recruitment; minors give assent with written parental permission; the waiver of written consent covers adult participants only (minimal risk, anonymous data); the self-only exemption needs no health or safety hazard. The page does not name taste tests, which the drafter said honestly. The draft's "the fair's review committee" is now "an Institutional Review Board (IRB) set up by the school or fair", the page's term, and the trigger is "before anyone is asked to take part", since recruitment counts.
- **counts_toward food-science 20.** Food Science 10 (fair test, what food is made of, measuring, honest records): met at rungs 1 and 2 once vitamins and minerals were added to rung 1 head-1. Food Science 15: the draft covered the heated experiment, pan fire, small burn and allergens, but not why steam and cooked sugar burn so badly, first aid for a small cut, when to get an adult or doctor, or why a tiny amount of an allergen harms; added to rung 3 hands-1 (which already held the pan fire and small burn) and heart-1; the rung stays at six can-dos, the check's maximum. Food Science 20 (two kinds of browning, emulsions and why oil and water separate, one-ingredient fair test, ordering foods by acidity, explaining to others): met across rungs 2 to 4 once "why oil and vinegar separate" was added to rung 3 head-2. Food Science 25 is not met (no tested-recipe ferments, no pH tracking, no spoiled-ferment judgment). 20 is honest.
- **Overlap.** With Food Science 0 to 20 the overlap is intended (this is its skill on-ramp). With Chemistry 0 and 10 (changes, dissolving, indicator) the overlap is light and the ladder correctly does not count toward Chemistry. `cooking-basics` is not yet on main; the scope leaves technique to it and Culinary Arts.

## Findings, ranked
1. **counts_toward 20 not fully met under it at Food Science 15 (fixed).** Missing burn science, small-cut first aid, when to get help, and the allergen "tiny amount" idea.
2. **ISEF wording (fixed).** "Review committee" replaced with the rules' IRB, triggered before recruitment.
3. **Enzymatic browning explanation incomplete (fixed).**
4. **Density example would not layer (fixed).**
5. **Food Science 10 and 20 small gaps (fixed).** Vitamins and minerals at rung 1; why oil and vinegar separate at rung 3.
6. **Long can-do (minor, not changed).** Rung 4 hands-2 joins table, graph, average and conclusion; all are seen on one board, so it stays.

## Fixes made
- `rungs/observes-and-predicts.md`: head-1 adds vitamins and minerals; hands-2 lists liquids that do not mix.
- `rungs/runs-a-fair-test.md`: head-2 names the enzyme, oxygen and why acid and cold slow it.
- `rungs/heat-yeast-and-change.md`: head-2 adds why oil and vinegar separate; hands-1 adds why steam and cooked sugar burn so badly, first aid for a small cut, and when to get an adult or doctor; heart-1 adds why a tiny amount of an allergen can harm.
- `rungs/kitchen-investigation.md` and the dossier: IRB wording for science-fair taste tests.

## Unverified URLs
ISEF International Rules index; ACS chemistry safety; FoodSafety.gov 4 Steps; FDA Food Allergies; CDC Say No to Raw Dough; NFPA cooking (metadata only); American Red Cross First Aid online; Khan Academy statistics; Science Buddies steps of the scientific method; YouTube channels (SciShow Kids, Crash Course Kids, America's Test Kitchen). Most are already cited on live Food Science and Chemistry.

## Ready to merge
Yes, as a Draft. No new Safety Gate; the rung 4 human-participants entry follows the Psychology rung 25 research-with-people gate held in wave-two batch 03, and should be updated if Jordan rules that gate differently (side-file Follow-up).
