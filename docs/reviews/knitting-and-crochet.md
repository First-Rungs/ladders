# Review: Knitting and Crochet 1.0.0 (skill ladder)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #235, branch `parallel-05/knitting-and-crochet`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 failures), `npm run check` (163 ladders, all pass), `node site/build.mjs` (163 ladders, 1330 rung pages) pass before and after the fixes. Against the merge base, the diff touches only `ladders/knitting-and-crochet/`, `docs/dossiers/knitting-and-crochet.md`, `docs/reviews/knitting-and-crochet.md` and `ops/parallel-200/batch-05.md`. No new icon (`icon: fiber-arts`).
2. **Sources.** Five URLs are already used in merged live ladders (Craft Yarn Council yarn weight system and project levels, Minnesota 4-H Needle Arts, Knitting Without Tears on Open Library, TKGA Master Hand Knitting) and count as checked. The six new ones were opened with WebFetch; all six open and support the ladder:
   - Wisconsin 4-H Knitting project sheet: slip knot, holding needles and yarn, casting on (starting out); circular and double-pointed needles, long-tail cast on, garter and stockinette, six yarn weight groups (learning more); fitting a pattern to a person, grafting, care (going further). Confirmed.
   - Wisconsin 4-H Crocheting project sheet: hook and yarn, slip knot, foundation chain, basic stitches, abbreviations, tension; increases and decreases, seams, counting rows, fastening off; stitch groups and filet charts. Confirmed.
   - Craft Yarn Council knit chart symbols: each symbol shows the stitch as it looks from the right side, "K on RS, p on WS", and the pattern key comes first. Confirmed; the abbreviation pages are reached through the site menus.
   - Craft Yarn Council crochet chart symbols: includes sc2tog and other decreases. Confirmed.
   - Craft Yarn Council Helpful videos: links to Lion Brand and Red Heart videos for casting on, the knit stitch, binding off and weaving in ends. It has no crochet or purl videos; the ways-to-learn titles name only knitting topics, so they are accurate. Dossier note added.
   - Crochet Guild of America, About: chapters, classes, Learn to Crochet and the Masters program with portfolio evaluation. Confirmed.
   - Unverified: none. No dead links.
3. **Originality.** Can-dos and bodies are First Rungs' own wording. Stitch names and abbreviations are shared craft vocabulary. No merit badge title is used. 4-H, the Craft Yarn Council, CGOA and TKGA are credited as sources and next steps, and nothing claims their credit.
4. **Template and rules.** Four named rungs with 5, 5, 6 and 6 can-dos. Head, hands and heart appear on every rung. Every can-do starts "Can", can be observed as yes or no, and has a mentor check. IDs follow `knitting-and-crochet-<order>-<facet>-<n>`. Each rung has 4 or 5 ways to learn across at least 3 kinds, and all required headings are present. Voice: "the learner" in the standard and "the young person" in why_it_matters (as brand/VOICE.md allows). The draft has no "kid" or "kids", no ages, no percentages, no hype and no Patrol Family words.
5. **Calibration.** See below.
6. **Safety.** No Safety Gate is needed, and none was added. Knitting needles, hooks, blunt yarn needles and safety scissors count as ordinary care. Steam blocking follows the Sewing Basics iron rule, and giving or selling while a minor needs a parent's agreement with no personal details online. Rotary cutters, felting needles and dyeing with heat are left behind the Fiber Arts rung 25 gate, which is already held for Jordan in batch-05.md. Rung 4's `next` points to Fiber Arts 25, which is correct.
7. **Automation check and icon.** The automation check is sensible: the learner checks a machine-written pattern against a real swatch and real measurements. Sharing the Fiber Arts yarn-ball-and-needles icon fits brand/ICONS.md, as Sewing Basics does with Tailoring and Sewing.

## Points checked hardest
- **counts_toward Fiber Arts 20: kept, as the knitting and crochet part of that rung (dossier, scope and rung 4 now say so).** Can-do by can-do: Fiber Arts 15 head-1 (yarn label) is met by 1-head-1. 15 hands-1 (a knitted or crocheted square) is met by 1-hands-1 to hands-3, and 15 heart-1 (asking for help and trying again) by 1-heart-1. **15 hands-2 (backstitch and cross stitch with a sharp embroidery needle) is not met.** 20 head-1 (abbreviations) is met by 3-head-1. 20 head-2 (gauge, why swatch) is met by 3-hands-1 and 4-head-1. 20 hands-1 (an item from an easy pattern with ribbing or crochet shaping) is met by 3-hands-3 together with 2-hands-1 and 3-hands-2. 20 hands-2 (ends woven in) is met by 3-hands-3, and 20 heart-1 (count and fix) by 2-hands-3 and 2-heart-1. **20 hands-3 (wet-felting wool roving) is not met.** These two are standalone can-dos. They are not written as "one of several techniques", unlike 15 hands-1 and 20 hands-2, which offer an "or". Under the strict rule, the top rung meets no Fiber Arts rung whole. Rungs 10 and 5 also need loom weaving, running stitch and paper weaving, so lowering the claim does not fix it. Two precedents conflict:
  - **Whole-rung precedent.** Sketching (a can-do tightened), Watercolor and Digital Illustration (every can-do of the claimed rung met), Building a Family Tree (can-dos added) and Model Building (target changed) all follow it.
  - **Part-of-a-rung precedent.** Amateur Radio, CPR and Interviewing (Journalism 25) keep a claim that no rung meets whole, provided the rung page says which part is met.

  I chose the second, for four reasons:
  - Fiber Arts deliberately mixes techniques at every rung from 5 to 20, so a strict reading would leave every single-technique fiber skill (this one, Quilting, Basketry) with no counts_toward. That breaks the README rule that every skill counts toward a field rung.
  - The Fiber Arts dossier itself places "a basic or easy pattern finished" at rung 20 and names Knitting and Crochet for 20 to 30.
  - Adding embroidery and felting from roving would turn a two-craft ladder into a sampler. The Model Building review refused the same kind of change when it declined to add flying.
  - The ladder goes well beyond 20 on its own strand. A hat knitted in the round is Fiber Arts 30's own example.

  The draft's dossier gave Watercolor as precedent ("left drawing to Drawing and Painting"). That is wrong: Watercolor met every Drawing and Painting 20 can-do. Corrected. Rung 30 is rightly not claimed, because it sits past the rung 25 gate and needs woven fabric and a labelled exhibit piece.
- **Stepping 0 to 30.** First Stitches (about Fiber Arts 15 on its strand), Building Fabric (15 to 20), Patterns and Gauge (20) and A Finished Wearable (past 20 on this strand) are each a real step. Knitting and crochet run side by side on every rung without doubling the load unreasonably. Rung 1 is a fair first step for a beginner.

## Findings, ranked
1. **counts_toward Fiber Arts 20 rested on a "fully meets" claim that is not true for the whole rung, and the dossier gave the wrong precedent (fixed by statement).** The claim stays at 20 as the knitting and crochet part of the rung. The scope, the rung 4 Credentials section, the dossier and the CHANGELOG now name the two unmet can-dos (`fiber-arts-15-hands-2`, `fiber-arts-20-hands-3`) and say they are climbed on the field ladder. The Watercolor comparison has been replaced with the real precedents.
2. **Ladder-wide question for the Coordinator (open, not blocking).** Fiber Arts' mixed low rungs will raise the same problem for Quilting and Basketry. Either ops/PACKET.md accepts a "part of a rung" reading, or the schema gets a strand field. The Oral History review raised the same idea. The question is noted on the knitting-and-crochet line in batch-05.md.
3. **Helpful videos page has no crochet videos (minor, dossier note).** Crochet is still covered by the Wisconsin sheet, the CYC chart page and CGOA, so every rung keeps three or more kinds.
4. **20 hands-1 ribbing in the item itself (minor, not changed).** The parent's item uses ribbing or seed stitch, or crochet shaping. Here ribbing is practised at rung 2 and shaping at rung 3, and the rung 3 item may use either. A mentor can sign both.

## Fixes made
- `ladders/knitting-and-crochet/ladder.yaml`: scope states the counts_toward reading and the two unmet Fiber Arts can-dos.
- `ladders/knitting-and-crochet/rungs/a-finished-wearable.md`: the Credentials section says the same, so a mentor checks those two on the field ladder.
- `docs/dossiers/knitting-and-crochet.md`: the counts-toward reasoning is corrected (the Watercolor precedent is replaced, and the reasons are given for not lowering the claim or adding techniques), and the Helpful videos source note is made exact.
- `ladders/knitting-and-crochet/CHANGELOG.md`: the counts-toward line is clarified.
- `ops/parallel-200/batch-05.md`: the log line carries this verdict, and the Coordinator note is added on the knitting-and-crochet line.

## Ready to merge
Yes, as a Draft. No Safety Gate is added, and the Fiber Arts rung 25 gate already waits for Jordan. Finding 2 is a ladder-wide follow-up and does not block this ladder.
