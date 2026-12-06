# Review: Sewing Basics 1.0.0 (skill ladder)

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the draft). Pull request #63, branch `ladder/sewing-basics`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (0 failures), `node tools/check.mjs` (34 ladders, all pass), `node site/build.mjs` (34 ladders, 340 rung pages) all pass. 11 of 13 URLs return 200 to curl; the University of Idaho checklist and scouting.org return 403 to curl but open through a normal fetch (both are in `sources` only; neither is a ways-to-learn link).
2. **Format.** 5 named rungs, 30 can-dos (6 on each rung, the maximum). Head, hands and heart on every rung. IDs use the rung order (`sewing-basics-3-heart-1`), as ruled for skill ladders. Every can-do starts with "Can" and has a mentor check. No ages, percentages, points, "children" or borrowed brand words. Version 1.0.0 is right for a first release. Credit is "First Rungs, founding maintainer". `icon: tailoring-and-sewing` matches the existing `icons/tailoring-and-sewing.svg`, as the schema allows for a skill ladder under its field ladder.
3. **Rung logic.** Needle and Button → Hand Sewing → Machine Basics → First Garment from a Pattern → Mending and Alterations. Each is a real step up. Putting alterations after the first garment is right: taking in a side seam or re-hemming to a marked length needs the garment-building skills first. The top is a fair finished-skill bar (end of 4-H beginner clothing, start of intermediate).
4. **Sources spot-checked.** Idaho Sewing Expressions Level 1 checklist (machine parts, bobbin, needle change, seam guide, pivot, backstitch, zigzag and edgestitch finishes, pressing versus ironing, envelope, markings, grain, threading and knotting a hand needle): confirmed. Ohio State Extension safety rules (no pins in the mouth, pincushion, scissors closed and handles first, sew no faster than you can control, foot on the pedal only while sewing, fingers away from the needle, get an adult on a problem, plug and unplug by the plug, cords out of walkways): confirmed, and the gate follows them closely. Tennessee "Repair Your Clothes" (is it worth fixing, backstitch for split seams, hand and machine hems, patches): confirmed. NMSU C-314 (hem marked by someone else while the garment is worn; hand and machine hems): confirmed. NMSU C-228 (compare body measurements plus ease with the pattern; alter before cutting): confirmed; it covers length changes only for specific cases, which is enough for the can-do. Sewing & Craft Alliance Guidelines for Sewing: the page carries that name (not Home Sewing Association), with an Alterations section covering hemming. Purdue and Wisconsin: see fixes.
5. **Originality.** Can-dos, summaries and bodies are First Rungs' own wording. The Ohio State safety rules are restated in different words and spread across can-dos and safety entries; nothing is copied.
6. **Automation check.** Sound: measuring a real body, judging fit on the wearer, deciding what is worth repairing and teaching stay human at this scale.

## Points checked hardest
- **counts_toward `tailoring-and-sewing` 30: exact catalog id; placement plausible, reconcile later.** `catalog/catalog.csv` has `tailoring-and-sewing` (field, Trades & making) and lists `sewing-basics` under it. Rung 30 matches how Swimming sits on Aquatics. On a scale where 100 is a master tailor at 24 and the catalog's apprenticeship is an alteration tailor, a finished elastic-waist garment plus simple alterations is a solid youth finisher, but it has no buttonholes or zippers. When the field ladder is drafted: if its rung 30 requires them, this ladder should count toward 20 (and rung 5 `next` should change with it). Not blocking.
- **Buttonholes and zippers left to the field ladder: acceptable, now stated.** It keeps the ladder at five rungs, and the first garment (elastic casing, no closures) needs neither. Purdue offers both as choices from its first band, so they are early skills, not advanced ones; the decision is a scope choice, not a level claim. They were named only in the dossier; the scope in `ladder.yaml` now names them as field-ladder work.
- **Textile merit badge as an edge marker only: accurate.** The current requirements cover fibres, yarn, fabric making, weaving, felting, dyeing, terms and careers; none asks for hand or machine sewing. Citing it only as a scope boundary, with no rung mapped and no Scouting text used, is right.
- **Sewing & Craft Alliance naming: right.** sewing.org is branded Sewing & Craft Alliance; crediting it under that name (and noting the old Home Sewing Association name in the dossier only) is correct.
- **Machine Basics Safety Gate: sound, but was not surfaced to Jordan (fixed).** It sits on `sewing-basics-3-heart-1` with a second safety line for machine-off needle and bobbin work, and Not yet names the failures. Rung 4 adds rotary cutter rules and repeats that the gate still applies. Added to `ops/FOR-JORDAN.md` with options and a recommendation.

## Findings, ranked
1. **Safety Gate not in `ops/FOR-JORDAN.md` (fixed).** Added, matching the Smoothie Making entry.
2. **Dossier misstated Purdue's bands (fixed).** It said buttons, buttonholes, zippers and hems sit in a "middle grade band"; the list has a Grades 3–7 band and a Grades 8–12 band, and all four appear in both.
3. **Wisconsin levels misstated (fixed).** Dossier and source note said fitting starts at intermediate; the page puts choosing patterns for one's body at intermediate and fitting at advanced.
4. **Buttonholes and zippers missing from the scope (fixed).** Now named as field-ladder work.
5. **counts_toward 30 needs reconciliation** with the Tailoring and Sewing field ladder when drafted (open; for the Coordinator, not blocking).
6. **Bundled can-do (minor, not changed).** Rung 5 heart-1 joins mending for someone else with teaching a beginner; both are observable, and an expert may split them in a minor version.
7. **Spelling (minor).** "colour", "fibre", "themself". No house rule yet; leave for Brand.

## Fixes made
- `ladders/sewing-basics/ladder.yaml`: scope names buttonholes and zippers as field-ladder work; Wisconsin source note corrected.
- `docs/dossiers/sewing-basics.md`: Purdue bands, Wisconsin levels and the sewing.org Alterations section corrected; reconciliation rule for counts_toward stated.
- `ops/FOR-JORDAN.md`: added the Sewing Basics Safety Gate.
- `ops/LOG.md`: review entry added; Factory entry now carries this verdict.

## Ready to merge
Yes, as a Draft. The Safety Gate now waits on Jordan in `ops/FOR-JORDAN.md`; gates are ratified with the ladder, so this does not block merging a draft. Finding 5 goes to the queue as a follow-up.
