# Review: Gardening 1.0.0 (skill ladder)

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the draft). Pull request #76, branch `ladder/gardening`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (0 failures), `node tools/check.mjs` (46 ladders, all pass), `node site/build.mjs` (46 ladders, 451 rung pages) all pass, before and after fixes.
2. **Format.** Four named rungs (Seed in a Pot, Small Vegetable Bed, A Gardener's Season, Productive Garden and Saved Seeds), 23 can-dos (5, 6, 6, 6), head, hands and heart on every rung. IDs use the rung order (`gardening-3-head-3`), as ruled for skill ladders; `gardening` is plain because no field ladder holds the name. Every can-do starts with "Can", is yes/no observable and has a mentor check. No ages, percentages, points, "children"/"child", borrowed brand words or kid data. Version 1.0.0 is right for a first release. `icon: horticulture-and-gardening` reuses the field ladder's icon, as the schema allows. Body headings match the merged skill ladders (Summary, What it looks like, Evidence, Not yet, Safety).
3. **Rung logic.** Pot, then bed, then a full season with indoor seedlings, compost and pests, then a planned garden with saved and tested seed. Each is a real step up; four rungs is enough for this arc.
4. **Links.** Every URL returns 200 to a browser request except scouting.org (403 to scripts, as elsewhere in the repo; opens in a browser). Two redirects updated to their final addresses (fixed): Minnesota 4-H Horticulture Project, and USU's pesticide label page (the `.php` form).
5. **Sources spot-checked (curl).**
   - **NC State Extension, Junior Master Gardener:** Level 1 for grades 3–5, Level 2 for grades 6–8 (Operation Thistle, Operation W.A.T.E.R., with soil and water and service learning), certification needing one group and one individual activity per concept. Confirmed.
   - **University of Minnesota Extension, 4-H Horticulture Project:** record keeping and project ideas including a compost bed for a community garden. Confirmed.
   - **Utah State University Extension, Understanding the Pesticide Label:** signal words, protective equipment, pre-harvest interval. Confirmed.
   - **University of Minnesota Extension, Saving vegetable seeds (added):** see below.
6. **Originality.** No source text is copied. The problem was the field ladder: see finding 2.
7. **Automation check.** Sound: feeling soil, scouting beds, choosing what to try first and judging which seed to save stay human at this scale.

## Points checked hardest
- **counts_toward `horticulture-and-gardening` 30: holds.** Every rung 30 can-do on main is covered by rungs 3 and 4: germination test (30-head-1 → 4-hands-3); pests and diseases with two ways to manage each, non-chemical first (30-head-2 → 3-head-1, "a fix to try first and a backup"); indoor seedlings hardened off and transplanted without a setback (30-hands-1 → 3-hands-1); garden journal used to plan (30-hands-2 → 4-hands-1); pollinators (30-heart-1 → 3-heart-1); garden hazards (30-heart-2 → 3-head-2, as head rather than heart, which is fine). The lower field rungs are covered too: 10 by rung 1 (plant needs, seed packet, a plant to flower or harvest, care for weeks) and rung 2 (hand tools); 20 by rung 2 (pollination, soil by feel, a bed for a season, sharing) and rung 3 (compost) and rung 4 (community garden). Not 35 (no power tools, loppers or saws) and not 40 (no soil tests, propagation, rotation or invasives), as the dossier says.
- **Label reading at rung 3: now reading-only on its face (fixed).** The can-do read the same as the field ladder's rung 35 Safety Gate item, and its mentor check had the mentor hand the kid a product. Now: the kid finds the three items on a label an adult shows them and says why the product stays with the adult; the check uses a printed or online copy or a sealed container the adult holds. The safety entry said kids never handle Danger or Warning products, which implied Caution products were fine; it now says kids handle, mix or apply no garden product at all, matching the scope and rung 2.
- **Near-duplicate wording with the field ladder (fixed).** Ten of 23 can-dos repeated field-ladder can-dos almost word for word (germination test, journal, pollinators, hazards, label, compost, seed packet, care without reminders, small bed, sharing). Skill and field ladders may cover the same ground, but a kid or mentor reading both should not see the same sentence twice. All ten are reworded in First Rungs' own words with the same meaning; IDs unchanged.
- **Seed saving had no source (fixed).** Added University of Minnesota Extension's "Saving vegetable seeds" to `sources` and rung 4's ways to learn. It confirms that self-pollinating, open-pollinated tomatoes, peppers, beans and peas come true; hybrids give unpredictable plants; squash, cucumbers, melons and corn cross and do not stay pure; seed is picked fully ripe, dried, stored cool and dry and labelled with name, variety and date. Lettuce is not on that page, so 4-head-2 now names peppers instead, and names squash and corn as crops that cross.

## Findings, ranked
1. **Label can-do and its mentor check not clearly reading-only; safety entry implied Caution products were allowed (fixed).**
2. **Ten can-dos near-copied field-ladder wording (fixed, IDs unchanged).**
3. **Seed-saving can-dos had no source (fixed: Minnesota Extension; lettuce swapped for peppers).**
4. **Two redirected URLs (fixed).**
5. **Spelling (minor, not changed).** "neighbours", "honoured", "coloured"; the field ladder uses the same spellings. Leave for Brand.

## Fixes made
- `ladders/gardening/rungs/*.md`: ten can-dos reworded; label can-do, mentor check and safety entry made reading-only; rung 3 summary; seed-saving article added to rung 4 ways to learn; USU URL.
- `ladders/gardening/ladder.yaml`: Minnesota seed-saving source added; two URLs updated.
- `docs/dossiers/gardening.md`: seed-saving paragraph and sources opened updated.
- `ops/LOG.md`: review entry added; the Factory entry now carries this verdict.

## Merge with main
`origin/main` merged before pushing. No conflict markers.

## Ready to merge
Yes, as a Draft. No new Safety Gate and no ruling for Jordan.
