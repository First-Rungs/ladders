# Review: Basketry 1.0.0 (skill ladder)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #273, branch `parallel-05/basketry`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** The branch was behind main, so origin/main was merged in first. After that, `npm test` (117 pass, 0 failures), `npm run check` (208 ladders, all pass) and `node site/build.mjs` (208 ladders, 1681 rung pages) pass, both before and after the fixes. Against main, the diff touches only `ladders/basketry/`, `docs/dossiers/basketry.md`, `docs/reviews/basketry.md` and `ops/parallel-200/batch-05.md`. There is no new icon (`icon: heritage-crafts`).
2. **Sources.** Six URLs are already used in merged live ladders and count as checked: the Scouting America Basketry merit badge, the Indian Arts and Crafts Act page, John C. Campbell Folk School Programs, the Heritage Crafts (UK) Red List, Wisconsin 4-H Fiber and Textile Arts, and Leave No Trace. The four new URLs were opened with WebFetch. The merit badge and IACA pages were also reopened to check claims. All of them open and support the ladder:
   - MSU Extension 4-H basketweaving guidelines. Beginners measure and mark spokes, do basic turning and weaving, and finish a simple edge ("over one and in"). Intermediates add a rim and staining. Advanced learners dye reed and show or sell work. The guidelines confirm the order behind rungs 1, 2 and 4.
   - Purdue Extension, Dubois County, Reed Craft. It has beginner, intermediate and advanced classes, asks for a finished basket at every level that is more advanced each year, and requires the 4-H Craft Information Card. Confirmed.
   - The Henry Ford, sweetgrass basket. Enslaved West Africans brought to the Lowcountry worked on rice plantations. Their baskets use sweetgrass with needlegrass rush and longleaf pine needles, sewn with palmetto, and the craft passed from mothers to daughters. Confirmed, and it also supports the longleaf pine example on rung 3.
   - USDA Forest Service, Gifford Pinchot NF, special forest products. Bark, boughs and grasses are listed. Removing them without authorization is a crime, a permit is usually required, the permit holder must be at least 18, harvesting rare, threatened or endangered plants is illegal, and quantity and season can be limited. The rung 3 statement that "a permit ... an adult obtains" is accurate.
   - Indian Arts and Crafts Act. The Act makes it unlawful to offer, display or sell a good in a manner that falsely suggests it is Indian produced or the product of a particular Indian, tribe or organization. The rung 4 safety line and heart-1 state this correctly.
   - Basketry merit badge. It covers tool and material hazards and first aid for cuts, scratches and scrapes; plaited, coiled, ribbed and wicker baskets; three weave types; and a square basket, a round basket and a campstool seat. Confirmed. The crosswalk note correctly says that the seat is left to Heritage Crafts.
   - Unverified: none. No dead links.
3. **Originality.** The can-dos and bodies use First Rungs' own wording, and basket terms are shared craft vocabulary. No merit badge title is used as a rung name. Scouting America, 4-H (MSU and Purdue), The Henry Ford, the USDA Forest Service and the Indian Arts and Crafts Board are credited as sources. The Gullah Geechee, Wabanaki, Appalachian and English willow traditions are credited to their communities, and the ladder does not ask the learner to make sacred or community-owned forms.
4. **Template and rules.** There are four named rungs with 5, 6, 5 and 6 can-dos. Head, hands and heart appear on every rung. Every can-do starts "Can", can be observed as yes or no, and has a mentor check. IDs follow `basketry-<order>-<facet>-<n>`. Each rung has 4 or 5 ways to learn across 3 kinds, and all required headings are present. The voice is formal and uses "the learner", with "the young person" in why_it_matters. The ladder has no "kid" or "kids", no ages, no percentages, no hype and no Patrol Family words.
5. **Calibration.** See below.
6. **Safety.** No new Safety Gate is needed. Rungs 1 to 4 use scissors, warm tap water, clothes pegs, a blunt packing tool and a blunt tapestry needle. Knives and awls point to the Heritage Crafts rung 25 gate, which is already held for Jordan (Culinary Arts 15 pattern). Gathering (rung 3) and selling (rung 4) have adult and permission entries. Two fixes were needed (findings 1 and 2).
7. **Automation check and icon.** The automation check is sensible: the learner checks a pattern, including a machine-written one, for a bad stake count before weaving, and labels the basket honestly. Sharing the Heritage Crafts basket icon fits brand/ICONS.md and the Heritage Crafts follow-up note.

## Points checked hardest
- **counts_toward Heritage Crafts 20: sound, not inflated.** The top rung meets every basket can-do of rungs 5 to 20:
  - Rung 5: over-and-under weaving, the paper mat and crediting a teacher.
  - Rung 10: soaking, the round reed basket on a pre-drilled base and sustained work, met through rung 2's multi-session basket.
  - Rung 20: the kinds of basket, a sound basket with a woven base, upsett, even sides and a finished rim, and the credited label.

  The unmet leather, braid, rope, tradition-bearer and three-crafts can-dos are listed by ID on rung 4. Rung 30 is rightly not claimed, because it sits past the rung 25 gate.
- **counts_toward Fiber Arts 20: kept, but the draft overstated what it meets (fixed).** Fiber Arts rungs 15 and 20 contain no weaving or basket can-do. Only four Fiber Arts can-dos are met directly (`05-head-1`, `05-hands-1`, `10-heart-1`, `20-heart-1`). The draft also counted rung 5 "tool care" (scissors passed closed) and rung 20 "pattern-following" and "ends secured" as met "on this strand". Those three are yarn and scissors can-dos, so they are not met. The claim is kept at 20 on the field ladder's own guidance: the Fiber Arts dossier places "a basic or easy pattern finished" at 20 and names Basketry for rungs 20 to 30, and rung 4 finishes a basket from a written pattern. This is a weaker "part of a rung" claim than Knitting and Crochet's, and it now says so. The full list of unmet Fiber Arts can-dos is given by ID on rung 4 and in the dossier. Lowering it to 10 or 5 would not help, because those rungs also need finger knitting, the loom and running stitch.
- **Gathering rules: accurate.** The ladder requires landowner or land manager permission, an adult present, permits obtained by an adult (the USDA page requires a holder aged 18 or over), adult-identified plants, no rare or protected plants, light harvest and Leave No Trace.
- **Sale rules: accurate.** Selling needs a parent or guardian's agreement, goes through a known fair or shop and keeps personal details offline. The IACA wording matches the statute.
- **Stepping 0 to 30.** The rungs climb from plaiting and soaking (about Heritage Crafts 5 to 10), to a whole round basket (10 to 15), to twining, coiling and gathering (15 to 20), to a patterned basket with handle, rim, tradition and teaching (20). Each is a real step, and rung 1 is a fair start.

## Findings, ranked
1. **Rung 4's tool safety entry pointed to a can-do that does not exist (fixed).** The handle and knife entry was attached to `basketry-4-hands-3`, but rung 4 has only hands-1 and hands-2, so the entry would not show against any can-do. It is now on `basketry-4-hands-1` (the basket with a handle). `npm run check` does not catch dangling safety IDs. That is a possible tool follow-up for the Coordinator.
2. **Pruners, sickles and side cutters were sent to the Heritage Crafts 25 gate, which does not cover them (fixed).** That gate covers carving knives, leather knives, punches, awls and sharpening, and it never mentions pruners, sickles or side cutters. Rungs 2 and 3, the scope, the dossier, the CHANGELOG and the batch-05 note now say that on this ladder only an adult uses pruners, sickles and side cutters. Knives and awls still wait for the Heritage Crafts 25 gate. No new gate was added.
3. **Fiber Arts met can-dos overstated (fixed).** See above. Rung 4 Credentials and the dossier now list the met and unmet Fiber Arts can-dos by ID and give the dossier basis for the claim.
4. **Square basket (minor, not changed).** The merit badge and Heritage Crafts 20 hands-1 accept a square or a round basket. This ladder teaches round, which meets the "or". The crosswalk already marks the badge as readiness, not requirement.
5. **Coordinator question (open, not blocking).** This is the third Fiber Arts child to use the "part of a rung" reading, and the thinnest so far. The Knitting and Crochet note on a strand field or a PACKET ruling applies here too.

## Fixes made
- `ladders/basketry/rungs/handle-rim-and-tradition.md`: the safety entry is re-pointed to `basketry-4-hands-1` in the front matter and body, and the Credentials section now lists the Fiber Arts met and unmet can-dos by ID with the basis for the claim.
- `ladders/basketry/rungs/a-reed-basket.md` and `twining-and-coiling.md`: pruners, sickles and side cutters are adult-only, and knives and awls follow the Heritage Crafts 25 gate.
- `ladders/basketry/ladder.yaml`, `CHANGELOG.md`, `docs/dossiers/basketry.md`: the same safety correction is made, and the dossier's Fiber Arts reasoning is corrected.
- `ops/parallel-200/batch-05.md`: the safety wording on the basketry note is corrected, and the list and log lines carry this verdict.
- Merged origin/main into the branch, which was behind.

## Ready to merge
Yes, as a Draft. No new Safety Gate is needed, and the Heritage Crafts rung 25 gate already waits for Jordan. Finding 5 is a ladder-wide follow-up.
