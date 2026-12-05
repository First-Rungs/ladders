# Review: Plant Identification 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Working tree in `/home/user/ladders`, uncommitted.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 failures), `npm run check` (122 ladders, all checks passed), `node site/build.mjs` (122 ladders, 1053 rung pages). `npm run calibration` reports nothing for this ladder (no credentials mapped).
2. **Format.** 4 named rungs (First Plants, Leaves, Flowers and a Hand Lens, Keys and Families, Local Plants for Science), 20 can-dos, 4 to 6 per rung, head, hands and heart on every rung. IDs use the rung order (`plant-identification-4-heart-1`). Every can-do starts with "Can", is observable and has a mentor check. No ages, points, percentages, "kid(s)", Patrol Family idiom, hype or company or app promotion. Required headings present. Ways to learn have 3+ kinds on every rung. Credit is "First Rungs".
3. **Rung logic.** Parts and sorting → identification vocabulary, hand lens, journal, picture key with the app checked → dichotomous key, families, scientific names, native, cultivated and invasive → keyed records across habitats for community science. Each is a real step up.
4. **Sources (6 fetches).** National Capital Poison Center: confirmed (eat wild plants only when certain; deaths from mistaking hemlock for wild carrot; rashes from poison ivy, oak and sumac and harmful smoke when burned; 1-800-222-1222). Go Botany: confirmed (Simple Key, Full Key, Dichotomous Key for families, genera and species; New England). Wildflower Center Native Plants Database: confirmed (family, state, habit, bloom time and colour, leaf arrangement). University of Minnesota Extension 4-H Plant Science project: live and on topic. USDA PLANTS Database: `plants.usda.gov` redirects to `plants.sc.egov.usda.gov` and resolves (same URL the live Botany ladder uses; kept). Scouting America Plant Science merit badge: confirmed that one requirement covers native, cultivated and invasive plants near home; most of the rest is growing and propagation, as the dossier says. Unverified: iNaturalist, OpenStax Biology 2e, NC State Extension Gardener Plant Toolbox (sources only for the last; the toolbox is also a rung 1 ways-to-learn link).
5. **Originality.** Can-dos and bodies are First Rungs' own wording. Rung 3 hands-2 (native, cultivated, invasive; the harm invasives do) covers the same topic as a merit badge requirement but does not follow its wording or structure (no counts, no control methods). No merit badge title is used as a ladder or rung name; the badge is cited as a source only and not mapped.
6. **Automation check.** Sound: the app suggestion is checked against a guide (rung 2), keyed with choices written down (rung 3), and sent only when checked (rung 4); no app ever decides edibility.

## Points checked hardest
- **Top rung fully meets Botany and Plant Science 20: yes.** Each of the six rung 20 can-dos has a rung 4 counterpart that matches it point for point (parts, features and named families; habitat, season, flower or fruit; key or guide with date, place, habitat and deciding features, here across more than one habitat; checked community science observations with diagnostic photos; every unknown plant possibly poisonous, no wild plant eaten on an app identification, hemlock beside wild carrot, tell an adult; collecting ethics). Rung 4 carries all three rung 20 safety entries in the same words, plus an account and location entry. Rung 25 (transport, interactions, a two-plot comparison, a mounted specimen, a restoration day) is not taught, so 20 is the right target, and `next` points to Botany 25.
- **Wilderness Skills omitted: right.** The catalog lists it as a second target, but Wilderness Skills rung 0 asks for what to do when separated from the group, packing a daypack, walking between adults and carrying out trash, and rung 10 for the Ten Essentials, map reading, layering, a half-day hike and a trip plan. This ladder teaches none of these, so no rung is fully met. The scope explains the omission; the catalog row can be corrected by the Coordinator.
- **Poisonous plant safety: sound and consistent with the live Botany 15 and 20 entries.** Nothing is tasted from rung 1; any suspected ingestion goes to an adult and the poison center at once; plants that harm on touch are known by sight and never handled or burned; giant hogweed's sap is correctly described as burning skin in sunlight, with sightings reported to an adult; poison hemlock and water hemlock are correctly named as deadly carrot family look-alikes, and carrot family plants are keyed at a distance or from photographs; no rung teaches foraging or calls any wild plant safe to eat. No hazardous instructions.
- **Safety Gate: none proposed; agreed.** No can-do needs a qualified adult beyond an adult who knows where the learner is; invasive removal is not a can-do, and its safety line (organized event, adult in charge, gloves, no herbicide by the learner) follows the Botany 25 pattern.
- **Icon: passes.** A leaf (ink) with a small hand lens (green) at lower right. Rendered at 64 and 24 px beside `ui/search`, Botany and Plant Science, Insects and Their Lives and Horticulture and Gardening: the leaf is the dominant shape, so it does not read as the bare search magnifier, and it shares nothing with the botany pressed-specimen sheet or the gardening pot. One green idea; style rules met. At 24 px the lens is small but still reads.

## Findings, ranked
1. **Dossier said the 4-H and USDA PLANTS pages were not opened (fixed).** The review opened both; the dossier now says so and names what stays unverified.
2. **`brand/ICON-MAP.csv` has no `plant-identification` row (open, for the Coordinator).** Outside this ladder's files, so not changed here.
3. **Catalog lists `wilderness-skills` as a counts-toward target (open, for the Coordinator).** The omission is correct; the catalog row should drop it.
4. **Bundled can-do (minor, not changed).** Rung 1 heart-1 joins not tasting, asking before touching and handwashing; all are observable together on a walk.
5. **Unverified links (minor).** iNaturalist, OpenStax Biology 2e and the NC State toolbox were not opened in this review; the first two are already live on the Botany ladder.

## Fixes made
- `docs/dossiers/plant-identification.md`: "Sources opened" note updated to record the review's checks of the 4-H and USDA PLANTS pages.

## Ready to merge
Yes, as a Draft. No Safety Gate to send to Jordan. Findings 2 and 3 go to the Coordinator.
