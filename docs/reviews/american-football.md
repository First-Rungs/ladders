# Review: Football (flag and tackle) 1.0.0 (field ladder, new draft)

Independent Review (did not write the draft). Pull request #740, branch `parallel-01/american-football`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `node tools/check.mjs` passes locally; the full `npm test` and site build were not run locally (the shared machine is short on memory), so the green `checks` run on the branch is the authority.
2. **Format.** Fifteen rungs (0, 5, 10, 15, 20, 25, 30, 35, 40, then by tens to 100); four or five can-dos per rung, head, hands and heart on every rung; IDs `american-football-<rung>-<facet>-<n>`; every can-do starts with "Can", is observable and has a mentor check; prerequisites and next chain correctly; ways_to_learn has three or more kinds per rung.
3. **Calibration and step sizes.** 0 is a first flag session; 20 is the full rules of the learner's league and the called play on every snap; 50 is a high-level school or club starter leading a position group; 60 to 70 college or adult flag; 80 to 90 professional or senior flag national team; 100 a core role in a top league or on a senior national flag team. This matches the Soccer and Basketball placements in this batch. The finer rungs at 5 to 35 keep the youth steps small; the 25 step (choice of flag or tackle) is the right place for the gate.
4. **Flag and tackle design.** Rungs 0 to 20 are flag only. Tackle appears only inside the rung 25 gate and the tackle-play can-dos at 30, 40 and 50, all tiered `gate`; flag remains a full path to 100. No blocking or tackling technique is taught. Above 50 the learner is in college or adult play and no contact gate is set, which follows the Ice Hockey precedent.
5. **workforce_entry.** Unset, as docs/FIRST-JOB.md (6 Dec ruling) requires for sports fields with no paid entry role of their own; coaching and officiating are not borrowed. Correct.
6. **Sources and links.** Every URL resolves (curl, 200) except CDC HEADS UP (403 to this proxy; cited by live ladders; marked unverified in the dossier and crosswalk). USA Football Health and Safety, opened: it lists concussion recognition, sudden cardiac arrest, hydration and heat, emergency action plans, equipment fitting and athlete protection. The tackle gate points to exactly those topics, restates no contact limit or age, and leaves contact limits to the league's and state association's current rules; it is consistent with USA Football's guidance as published. USA Football's Olympics news page (WebFetch) confirms flag football debuts at Los Angeles 2028. The Youth Coach Course and Flag Officials Course pages load but show no requirements; the crosswalk already marks them unverified proposals.
7. **Originality.** Rung text is First Rungs' own; USA Football, NFL FLAG, NFHS, IFAF, CDC and the Korey Stringer Institute appear only as names, labels and links. "When in doubt, sit them out" is the attributed CDC line used across live sports ladders. Can-do text against Soccer and Basketball rungs 0, 25, 50 and 100: difflib at or below 0.10.
8. **Safety tiers.** Every entry has a tier. Flag play collisions and heat are parent notes (no tackling or blocking); tackle contact (25, 30, 40, 50), supervised strength training (35) and working with younger players (30, 50, 100) are gates. The gates are recorded under "Held for Jordan" in the batch file and in ops/FOR-JORDAN.md, so the ladder merges as Draft with the gates held, following the batch precedent.
9. **Voice.** "The learner" throughout; no "kid"/"kids", ages, percentages, points, mission words or hype.

## Findings and fixes
1. **Icon overwritten.** The PR redrew `icons/american-football.svg`, which the brand thread had already drawn and mapped on main (icons batch 4, #718; ICON-MAP row present). Fixed: reverted to main's icon; the batch follow-up line now says the row and icon already exist.
2. **Batch status.** Line 11 and the log line moved from "needs review" to `[x]` with this verdict.
3. **Not blocking.** The Youth Coach Course and Flag Officials Course requirements and minimum ages stay unverified (the pages rendered navigation text only); left in the follow-ups for a maintainer.

Ready to merge as Draft. The tackle contact, strength training and helping-younger-players gates wait on Jordan as written in the batch file.
