# Review: Embroidery and Cross-Stitch 1.0.0 (skill ladder)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #544, branch `parallel-05/embroidery`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (216 pass, 0 fail), `npm run check` (419 ladders, all pass) and `node site/build.mjs` (419 ladders, 3153 rung pages) pass. The branch is four commits behind main, but nothing failed, so no merge of main was needed. The diff touches only `ladders/embroidery/`, `docs/dossiers/embroidery.md`, `icons/embroidery.svg` and `ops/parallel-200/wave2-batch-05.md`, plus this review.
2. **Format.** Four named rungs with 4, 6, 5 and 6 can-dos (21 in all). Head, hands and heart are on every rung. IDs use the rung order (`embroidery-4-hands-1`). Every can-do starts with "Can", is yes/no observable and has a mentor check, and the mentor checks are repeated under "How a mentor checks it". Each rung has three or four kinds of ways to learn. The required headings are present. Voice: formal, "the learner", and no "kid", ages, percentages, hype or Patrol Family words. The ladder credits "First Rungs". Version 1.0.0, status draft.
3. **Rung logic.** Lacing card and running stitch with a knot, then knotless starts, the core surface stitches and a transfer, then a counted chart, then finishing, mending, original design and traditions. Each rung is a real step up. The order follows New Mexico 4-H Cross Stitch Levels I to III.
4. **Sources.** Six new URLs were opened through WebFetch, and none is unverified.
   - New Mexico 4-H 400.C-6: Level I covers needles, hoop, thimble and scissors, strands, starting and ending, and a stamped design. Level II covers evenweave, thread, the counted chart and finishing for display. Level III covers charting from a picture or an original design, waste canvas, Assisi work, and backing, matting and framing. All confirmed.
   - Utah 4-H: confirmed, but the page is titled Needle Arts, not Needlework (fixed).
   - RSN Stitch Bank about page: it records stitches from around the world, with videos, written steps, illustrations and photographs, and it is free. Confirmed.
   - RSN Stitch Wall: a page that lists every stitch to browse. It is now the ways-to-learn link.
   - EGA Master Craftsman: eight programs, six steps each, at least three years, and "not meant for beginners". Confirmed; "over several seasons" was corrected.
   - EGA Sashiko: Edo-period roots, women in fishing and farming communities, boro, and geometric and nature motifs. Confirmed.
   - The Minnesota, Wisconsin and Utah Basic Sewing Supplies links are already used in merged ladders, so they count as previously checked.
5. **Originality.** All wording is First Rungs' own. No guild, school or 4-H text is copied. The EGA programs are cited for calibration only and nothing claims them.
6. **Traditions.** These are credited with respect:
   - Sashiko is named as a Japanese mending tradition to credit, not a style to claim.
   - "Not yet" catches calling any running stitch "sashiko" and using another community's sacred design.
   - 4-heart-1 requires crediting borrowed traditions and leaving out sacred or community-owned designs.
   - The sampler and crewel descriptions are fair general statements. They are not drawn from a cited page (minor).
7. **Automation check.** Sound. 4-head-3 asks the learner to judge and correct a chart made by an app, with a non-app stand-in, and app use stays within the tool's sign-up rules with a parent's agreement.
8. **Icon.** An embroidery hoop with its screw and a needle, plus one green idea: the cross stitches. It is drawn on a 48 grid in ink with 2.25 strokes, has a `<title>` and contains no text. It follows brand/ICONS.md and is not confusable with Sewing Basics' needle.

## Points checked hardest
- **counts_toward Fiber Arts 20: kept (not lowered to 15).** Fiber Arts rungs 0 to 20 have 22 can-dos (4, 4, 4, 4 and 6). I checked each one by ID against the ladder.
  - The 11 met can-dos are all confirmed:
    - 00-head-1, 00-hands-1, 00-hands-2 and 00-heart-1 by 1-head-1, 1-hands-1, 1-hands-2 and 1-heart-1.
    - 05-heart-1 (scissors handles first and putting tools away) by 1-heart-1.
    - 10-hands-2 (running stitch with a knot and a blunt needle) by 1-hands-2, which is nearly word for word.
    - 10-heart-1 (more than one sitting) by 1-heart-1.
    - 15-hands-2 (backstitch and cross stitch with a sharp needle kept in a needle book) by 2-hands-1.
    - 15-heart-1 (asks for help and tries again) by 2-heart-1.
    - 20-hands-2 (embroidery threads secured on the back) by 2-hands-1.
    - 20-heart-1 (counts at the end of a section and fixes the mistake) by 3-hands-2.
  - The 11 unmet can-dos are listed correctly, and none is miscounted: 05-head-1, 05-hands-1, 05-hands-2, 10-head-1, 10-hands-1, 15-head-1, 15-hands-1, 20-head-1, 20-head-2, 20-hands-1 and 20-hands-3. They cover weaving, finger knitting, yarn labels, knitting, crochet and wet felting.
  - Measured against precedent, this claim is stronger than Basketry's, which met four can-dos and was kept at 20. It has the same shape as Knitting and Crochet's, which met its strand and was kept at 20.
  - It differs from Tie-Dye in two ways. Tie-Dye met only 2 of the 26 can-dos below its target and skipped rungs 0 to 20. It also claimed a gated rung. Here, every embroidery can-do at 10, 15 and 20 is met, with no gap on the strand. Rung 20 is not gated.
  - Lowering to 15 would not be more honest. The ladder meets every embroidery can-do of rung 20 and goes well beyond it: it also meets 30-head-2, 30-hands-1 (an embroidered panel is the field rung's own example), 30-hands-2 and 30-heart-1. Rung 15 is no more whole, since its weaving and knitting can-dos are also unmet.
  - Not claiming rung 30 is right, because the rung 25 gate (rotary cutters, needle felting and dyeing) is not taught. Rung 4 `next` pointing to Fiber Arts 25 is consistent with this.
- **Safety.** Every `safety` can_do ID exists: the only entry is `embroidery-4-hands-1`, which is the can-do that presses and frames. The iron rule points to the live Sewing Basics Machine Basics gate (`sewing-basics-3-heart-1`, iron stood on its heel, cord out of the way, unplugged by the plug) or to an adult pressing, and glass and mat cutters are left to an adult or a framer. Needles and small scissors with ordinary care do not need a new gate, which matches how Knitting and Crochet and Sewing Basics' hand rungs are treated. Heat-erasable pens and iron-on transfers are deliberately left out. No Safety Gate was added.

## Findings, ranked
1. **The RSN ways-to-learn links pointed at the Stitch Bank's About page (fixed).** On all four rungs, the "video" entries now go to the Stitch Wall (https://rsnstitchbank.org/wall), which lists the stitches themselves. The About page stays in `sources`.
2. **The Utah 4-H source was misnamed (fixed).** The page is the Needle Arts project, not Needlework. It is corrected in the sources, on rungs 3 and 4, and in the dossier.
3. **The EGA duration was vague (fixed).** "Over several seasons" now reads "at least three years", as the page states.
4. **Sashiko makers credited more precisely (fixed).** The EGA page names women in fishing and farming communities. The dossier said "families", and the source note now credits the women.
5. **The sampler and crewel descriptions are uncited (minor, not changed).** They are accurate general statements, and the learner researches them. An expert reviewer may add a museum source in a minor version.
6. **Mixed spelling (minor, not changed).** The draft uses both "centre" and "color". There is no house rule yet, as in the Sewing Basics review.

## Fixes made
- `ladders/embroidery/rungs/*.md`: the RSN way-to-learn URL now goes to the Stitch Wall, and the Utah title is corrected on rungs 3 and 4.
- `ladders/embroidery/ladder.yaml`: the Utah title, the EGA duration and the sashiko source note are corrected.
- `docs/dossiers/embroidery.md`: the same corrections, plus a note on the Stitch Wall link.
- `ops/parallel-200/wave2-batch-05.md`: review log line.

## Ready to merge
Yes, as a Draft. No Safety Gate is held. The "part of a rung" question for Fiber Arts children stays with the Coordinator, as in the Knitting and Crochet, Quilting and Basketry reviews.
