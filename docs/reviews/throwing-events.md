# Review: Shot Put and Discus 1.0.0 (skill ladder, new draft)

Independent Review (did not write the draft). Pull request #635, branch `skills-wave/throwing-events`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `origin/main` (with the Safety tiers ruling, #645) merged into the branch with a normal merge. After the fixes `npm test` passes, `node site/build.mjs` builds, and `npm run check` reports no problem in this ladder. `npm run check` still fails on main's own `ladders/origami/` (three safety entries without a tier, merged before #645 made a missing tier an error); not touched here. The branch changes only `ladders/throwing-events/`, `docs/dossiers/throwing-events.md` and this review.
2. **Format.** Four named rungs, 20 can-dos (6, 5, 5, 4), Head, Hands and Heart on every rung, IDs by rung order, every can-do starts with "Can" and is yes/no observable, one mentor check per can-do, required headings present, three or more kinds of ways to learn on every rung.
3. **Voice.** "The learner" throughout; no kid or kids, ages, marks, weights, percentages, exclamation marks, hype or Patrol Family words.
4. **Sources.** The proxy refuses `curl` to outside hosts (403, policy), so pages were opened with WebFetch and status codes were not seen directly.
   - World Athletics, Kids' Athletics, Rotational throw: a film (animation and real footage) on throwing an object with a turn, three program levels; no safety text. Supports rungs 1 and 3.
   - World Athletics, Kids' Athletics, Precision discus: a rotational throw into one of three zones; download only, no film (relabelled, finding 3).
   - Manitoba Education, athletics throws safety checklist: cage and circle checks, space behind cages, a hazard-free bounded area, level footing, implements in good condition, safety rules learned first, constant supervision while teaching, first aid present. It does not cover carrying, retrieval or throwing on the call; the ladder cites it only for supervision, cage and area checks, which is right.
   - NFHS, field event safety tips: retrieve only when the field is clear and on the official's signal, restricted areas for competitors and officials only, spectators and others behind barriers, cages inspected, warm-ups only when the event is open and supervised. Supports the rung 4 meet line, paraphrased.
   - USA Track & Field, RunJumpThrow (running, jumping and throwing, with SHAPE America, run with The Hershey Company) and the USATF youth page (Find a Club). Korey Stringer Institute: heat safety. CDC HEADS UP: aimed at coaches.
   - Not reopened: NFHS Learning Center coaching course; the USATF YouTube channel.
5. **Originality.** No World Athletics, USATF, NFHS or Manitoba text. The field ladder's own can-dos were copied closely at rungs 1 and 2 (1-hands-1 identical to field 0 hands-1, 2-hands-2 at 0.99 against field 10 hands-2) and 4-hands-1 at 0.86 against field 20 hands-2; reworded for throwers (highest now 0.70). Rung 4's gate repeats the field's rung 20 Safety Gate in its key lines by design.
6. **Automation check.** Nothing here is done by software; calling the sector clear and owning a foul stay human.
7. **Icon.** Shares `running-and-athletics`. Acceptable.

## Points checked hardest
- **Does the ladder reach Running and Track and Field 10 only by padding, and does the padding make it incoherent?** It reaches 10 only with cross-event can-dos, as the drafter said. Line by line after the fixes: field 0 (1-head-1, 1-hands-1, 1-hands-2, 1-heart-2), field 5 (1-head-1, 1-heart-1, 1-hands-3 for both the warm-up-then-relay and the baton pass, 1-heart-2) and field 10 (2-head-1, 2-head-2, 2-hands-1, 2-hands-2, 2-heart-1) are all met. The non-throwing content is the chasing and jumping game, an easy warm-up run, the race rules and two jump stations; the relay is now a throw-and-run relay. That is about four of twenty can-dos, all on rungs 1 and 2, and it is what a beginner thrower actually meets in the multi-event programs the ladder cites; rungs 3 and 4 are throws only. Coherent. A lower claim would not remove the padding: field rung 0 itself asks for a run and a jump in a game, so a rung 0 claim keeps that, and only the relay, the easy run and the race rules would go, while understating a top rung that throws a beginner shot and discus at a meet. **counts_toward 10 kept.** The dossier's "field 15 is met except the relay" overstated it: field 15 hands-1 asks for two kinds of event and rung 4 enters two throws, and its meet-day routine is only partly asked for; the dossier is corrected. 10 stands either way.
- **A top rung beyond the claimed rung.** Rung 4 meets field 20 hands-2 (a beginner shot or discus in a sector on the coach's call), under the field's own rung 20 Safety Gate. A skill reaching one strand of a higher rung while counting toward a lower one is normal (the claim is the rung met whole). The ladder's `next` points to field 15, which is right.
- **Implements.** Shot pushed from the neck, never thrown like a ball; discus slung with a long arm and released flat; implements carried back, never thrown or rolled; fetching only on the clear call; javelin and hammer out of the ladder. All correct and consistent with NFHS and Manitoba. A rubber or training shot is not light (it can weigh as much as a beginner metal shot), so the rung 3 throws are now Safety Gates, not left as ordinary supervision.
- **Safety tiers (ruled 6 Dec 2026).** Gates: the rung 3 put and sling (3-hands-1, 3-hands-2), rung 4 sector throwing (4-hands-1, the field's rung 20 gate) and the throws meet (4-hands-2). Note: the station day (2-hands-2, matching field 10 hands-2), now also carrying the "throw and fetch on the call, never at home" line that sat on the Heart can-do 2-heart-1. Removed: soft-ball games (as field 0), heat lines on Heart and Hands can-dos, and the fetch line on 3-hands-3 that repeated the rung's gates (rung Safety prose stays, as #645 did).

## Findings, ranked
1. **No safety tiers (fixed).** `npm run check` failed on all eleven entries after merging main; tiered as above, with the rung 3 gates naming the hazard and the coach.
2. **Field can-dos copied word for word (fixed).** Reworded for throwers; rung 1's running relay is now a throw-and-run relay.
3. **Precision discus card labelled "video" (fixed).** It is a download; relabelled `website` on rungs 2 and 3, each still with three kinds.
4. **Dossier overstated field 15 (fixed).**
5. **Scope (fixed).** Now lists the cross-event can-dos and says rungs 3 and 4 are throws only.

## Fixes made
- `ladders/throwing-events/rungs/*.md`: findings 1 to 3.
- `ladders/throwing-events/ladder.yaml`: scope (finding 5).
- `docs/dossiers/throwing-events.md`: findings 4 and a review note.

## Held for Jordan
The draft's item stands in `docs/dossiers/throwing-events.md` (rung 4 beginner-weight shot and discus; options (a) as written, ruled with the field's rung 20 gate, (b) rubber and training implements only in this skill ladder, (c) as (a) with a certificated coach). Independent Review agrees with (a): it is the field's own gate, word for word in its key lines, plus a checked cage for discus and no metal implements at home; (b) would leave a shot put ladder without a shot.

## Follow-ups
- Add `throwing-events` to `feeds` on Running and Track and Field; ICON-MAP row `throwing-events,running-and-athletics`.
- Same note as Long, Triple and High Jump: if the one-strand precedent is ever adopted for this field, the cross-event can-dos could go.

## URLs unverified
- NFHS Learning Center, Coaching Track and Field; USATF YouTube channel (not reopened).
