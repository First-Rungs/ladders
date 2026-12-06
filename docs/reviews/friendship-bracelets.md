# Review: Friendship Bracelets 1.0.0 (skill ladder)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #581, branch `parallel-05/friendship-bracelets`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (217 pass, 0 fail), `npm run check` (445 ladders, all pass) and `node site/build.mjs` (445 ladders, 3448 rung pages) pass. Against the merge base the diff touches only `ladders/friendship-bracelets/`, `docs/dossiers/friendship-bracelets.md`, `icons/friendship-bracelets.svg` and `ops/parallel-200/wave2-batch-05.md`, plus this review. The branch is behind main; a plain `git diff origin/main` shows other ladders as deleted only because they merged after the branch was cut.
2. **Format.** Four named rungs with 4, 4, 5 and 5 can-dos (18 in all). Head, hands and heart on every rung. IDs use the rung order (`friendship-bracelets-3-hands-2`). Every can-do starts with "Can", is yes/no observable and has a mentor check, repeated under "How a mentor checks it". Each rung has three or more kinds of ways to learn. Required headings present. Voice: formal, "the learner"; no "kid", ages, percentages, hype or Patrol Family words. Version 1.0.0, status draft, credited to First Rungs.
3. **Rung logic.** No knots (threads, winding, braid, twisted cord) → the four core knots and a candy stripe → charts, mirrored chevrons and a woven band → kumihimo, original design, generated-chart correction, giving, teaching and traditions. Each is a real step up, and the top matches the shape of New Mexico 4-H Macramé (knots and terms, articles, more knots, design principles, history, original design, teaching and service).
4. **Sources.** Seven new URLs opened through WebFetch, none unverified; two (Wisconsin 4-H Fiber and Textile Arts, Learning to Weave) were already used on merged ladders, and Wisconsin was reopened to check the cardboard-loom claim.
   - New Mexico 4-H 400.C-11 (Macramé 1 and Advanced): sequence confirmed as the dossier states it.
   - Wisconsin 4-H Fiber and Textile Arts: names weaving and tells beginners to make a notched cardboard loom; confirmed.
   - BraceletBook History: knot-tying arts developed independently in many places and macramé spread to Italy and France, confirmed. It does **not** say the origin is unknown; it reports the Central American link as another writer's suggestion. Its candy stripe example uses three strands, not "three or more". Both fixed.
   - Wonderopolis: wearing a bracelet until it wears out and falls off, and Native Americans, especially of Central America, "usually given credit" for the knots and patterns, confirmed. It does not describe macramé's spread (dossier fixed).
   - Web Japan kumihimo: around 700 AD from the Chinese continent and Korean peninsula with Buddhism; Buddhist items and scrolls, swords and armor, obi-shime kimono cords; today bracelets and accessories. Confirmed.
   - Smithsonian American Art Museum Handi-hour video page: live; a public program demonstration, used only as a way to learn. Fine.
   - US Food and Drug Administration teething page (added at review): reports deaths and serious injuries to infants and children, including strangulation and choking, from teething jewelry. Confirmed.
5. **Originality.** Can-dos, summaries and bodies are First Rungs' own wording; source facts are restated, not copied. No merit badge title used. Kumihimo and the Central American origin are credited as traditions, with the uncertainty kept.
6. **Automation check.** Sound: rung 4 asks the learner to judge and hand-correct a chart from an app, with a book or classmate chart as a stand-in, and app use follows sign-up rules with a parent's agreement.
7. **Icon.** Own icon, 48-unit grid, ink stroke 2.25 with round caps and joins, one green accent (the chevrons), titled. Follows brand/ICONS.md.

## Points checked hardest
- **counts_toward Fiber Arts 10, "part of a rung": verified by ID.** Every ID resolves in `ladders/fiber-arts/rungs/000.md`, `005.md` and `010.md`, and Fiber Arts rungs 0 to 10 hold exactly 12 can-dos. Met (8): `fiber-arts-00-head-1` (rung 1 head-1, same three feel pairs), `-00-hands-1` (rung 1 hands-1, winding onto a card), `-00-heart-1` and `-05-heart-1` (rung 1 heart-1, finish and show, scissors closed handles first, put away), `-05-head-1` and `-10-head-1` (rung 3 head-2, warp and weft, over one and under the next, next row opposite), `-10-hands-1` (rung 3 hands-2, woven band on a cardboard loom, off and tied) and `-10-heart-1` (rung 3 heart-1). Unmet (4), listed correctly by ID on rung 4: `-00-hands-2` lacing card, `-05-hands-1` paper weaving, `-05-hands-2` finger-knitted chain, `-10-hands-2` running stitch. The extra matches `-15-heart-1` (rung 2 heart-1) and `-20-heart-1` (rung 3 heart-1) hold. Not claiming 15 or 20 is right: their technique can-dos (yarn label, knit or crochet, embroidery stitches, abbreviations, gauge, felting) are not taught. Calibration is honest: Fiber Arts has no knotting strand, so the bracelet strand's real difficulty above rung 10 cannot be counted there; Jewelry Making (PR #556, not merged) is the right later home, recorded under Follow-ups.
- **Woven band meets the weaving can-dos: yes, now unambiguous.** A narrow band on a notched cardboard loom is a small woven piece like the coaster or bookmark in `-10-hands-1`, and rung 3 head-2 carries the warp, weft and alternating-row knowledge. Because "cardboard loom" is also used loosely for cardboard kumihimo wheels, 3-hands-2 now says the weft passes over and under the warp, and its mentor check confirms the band is woven, not knotted or braided.
- **Safety links to the Fiber Arts 25 gate: correct.** Dyeing with hot water or mordants and rotary cutters are out of scope and point to Fiber Arts 25 (`fiber-arts-25-hands-1` rotary cutters, `-25-hands-3` dyeing); rung 4 now names rotary cutters as well as dyeing. Flame-sealing ends is excluded. Tools are thread, tape, safety pins, blunt needles, foam disk, cardboard and round-tip scissors; no new gate needed, which matches Embroidery.
- **Small-child choking and strangulation: added.** The draft covered loose ties, no cords around the neck and keeping cords and pins from younger children, but not giving finished bracelets. Rung 1 and rung 4 now say bracelets and cords are never given to or tied on a baby or toddler, citing the FDA warning on jewelry worn by infants.

## Findings, ranked
1. **No rule on giving finished bracelets to babies or toddlers (fixed).** Giving is a heart can-do on rungs 1 and 4; choking and strangulation rule added with the FDA source.
2. **BraceletBook misreported (fixed).** It does not say the origin is unknown; it reports the Central American link as a suggestion. Dossier and source note corrected.
3. **Wonderopolis credited with macramé's spread (fixed).** Dossier now separates what each source says.
4. **Candy stripe "three or more strands" (fixed).** BraceletBook's example uses three strands; the ladder's four-color requirement is kept as First Rungs' own choice.
5. **Woven band could be read as a cardboard kumihimo wheel (fixed).** 3-hands-2 and its mentor check now require over-and-under weaving.
6. **Rotary cutters missing from rung 4 safety text (fixed).** Named beside dyeing.
7. **Jewelry Making link pending (open, not blocking).** Recorded under Follow-ups in the batch file; reconcile when PR #556 merges.

## Fixes made
- `ladders/friendship-bracelets/rungs/braids-and-a-first-bracelet.md`: baby and toddler rule in Safety.
- `ladders/friendship-bracelets/rungs/chevrons-charts-and-a-woven-band.md`: 3-hands-2 text and mentor check (both places) require over-and-under weaving.
- `ladders/friendship-bracelets/rungs/braided-designed-and-given.md`: baby and toddler rule; rotary cutters tied to the Fiber Arts 25 gate.
- `ladders/friendship-bracelets/ladder.yaml`: BraceletBook source note corrected; FDA source added.
- `docs/dossiers/friendship-bracelets.md`: origin and candy stripe claims corrected; safety line and FDA source added.
- `ops/parallel-200/wave2-batch-05.md`: review entry in the Log.

## Ready to merge
Yes, as a Draft. No Safety Gate added; dyeing and rotary cutters stay with the existing Fiber Arts rung 25 gate.
