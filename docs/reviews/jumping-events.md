# Review: Long, Triple and High Jump 1.0.0 (skill ladder, new draft)

Independent Review (did not write the draft). Pull request #630, branch `skills-wave/jumping-events`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `origin/main` (with the Safety tiers ruling, #645) merged into the branch with a normal merge. After the fixes `npm test` passes, `node site/build.mjs` builds, and `npm run check` reports no problem in this ladder. `npm run check` still fails on main's own `ladders/origami/` (three safety entries without a tier, merged before #645 made a missing tier an error); not touched here. The branch changes only `ladders/jumping-events/`, `docs/dossiers/jumping-events.md` and this review.
2. **Format.** Four named rungs, 20 can-dos (6, 5, 5, 4), Head, Hands and Heart on every rung, IDs by rung order, every can-do starts with "Can" and is yes/no observable, one mentor check per can-do, required headings present, three or more kinds of ways to learn on every rung after finding 4.
3. **Voice.** "The learner" throughout; no kid or kids, ages, marks, heights, percentages, exclamation marks, hype or Patrol Family words.
4. **Sources.** The proxy refuses `curl` to outside hosts (403, policy), so pages were opened with WebFetch and status codes were not seen directly.
   - World Athletics, Kids' Athletics, Hop, step, jump: a group relay of hops, steps and jumps; download only, no film. Supports rungs 1 and 3 (and now the rung 1 relay).
   - World Athletics, Kids' Athletics, Scissor high jump: scissors over a barrier raised step by step, landing on the feet on a mat; download only, no film. Supports rung 4.
   - Queensland Department of Education, long and triple jump guidelines: pit free of foreign objects, raked after each jump, rakes prongs down and not left by the pit, jumping in one direction, run-up only when the landing area is clear, active adult supervision, suspend on a slippery runway, "a variety of take-off points for triple jump may be required". Supports the pit lines and the triple jump progression; paraphrased, not copied.
   - USA Track & Field, RunJumpThrow: a running, jumping and throwing program with SHAPE America, run with The Hershey Company. USATF youth page: Find a Club and club resources. NFHS rules changes: runway direction (6-2-6), pit length (6-9-5), relay zones. Korey Stringer Institute: heat safety. CDC HEADS UP youth sports training: aimed at coaches (way-to-learn title corrected from "for parents and coaches").
   - Not reopened: NFHS Learning Center coaching course; the USATF YouTube channel.
5. **Originality.** No World Athletics, USATF, NFHS or Queensland text; rules are pointed to, never restated. The field ladder's own can-dos were copied closely at rungs 1 and 2 (difflib up to 0.88); reworded in jumping terms (highest now 0.66). The same field can-dos appear in Sprinting and Relays and Shot Put and Discus; each ladder now words them for its own event.
6. **Automation check.** Nothing here is done by software; judging a run-up, owning a foul and waiting for a clear pit stay human.
7. **Icon.** Shares `running-and-athletics`. Acceptable for a first event group.

## Points checked hardest
- **Does the ladder reach Running and Track and Field 10 only by padding, and does the padding make it incoherent?** It does reach 10 only with cross-event can-dos, and the drafter said so. Line by line, after the fixes: field 0 (show a run, jump and throw: 1-head-1; run, hop and jump in a game and stop on the call: 1-hands-1; soft-ball toss with others behind: 1-hands-3; keep playing after a fall: 1-heart-2); field 5 (warm-up, water and shoes: 1-head-1; speak up when hot or hurt: 1-heart-1; warm-up game then a relay game: 1-hands-2; ribbon or baton pass on the path: 1-hands-2; cheer and finish at own pace: 1-heart-2); field 10 (event groups: 2-head-1; start, lane and baton zone: 2-head-2; easy continuous run: 2-hands-1; standing jump, running jump and a light throw at stations: 2-hands-2; turns and signals: 2-heart-1). All met.
  The non-jumping content is a soft-ball toss, a foam-ball throw, an easy warm-up run and the race rules; with the fix below the relay is a jumping game. That is four of twenty can-dos, all on rungs 1 and 2, and each is what a beginner meets in the multi-event programs the ladder cites (RunJumpThrow and Kids' Athletics teach running, jumping and throwing together). Rungs 3 and 4 are jumps only. So the ladder reads as "a jumper's first season in a beginner program", which is coherent. A lower claim would not remove the padding: field rung 0 itself asks for a soft-ball throw and a run, so even a rung 0 claim needs the toss, and only the relay and the race rules would go. Dropping to 0 would keep most of the padding and misstate a top rung that competes in two jumps at a meet. **counts_toward 10 kept.** Field 15 is rightly not claimed (a relay leg at a meet, and a run with a jump or throw at a fun meet).
- **The relay at rung 1 (fixed).** The draft asked for "a short fun run or relay game, passing a ribbon or baton", copied from field rung 5, in a rung called Jumping Games. It is now the World Athletics hop, step and jump relay, handing a ribbon or baton to the next partner on a marked path, which meets field 5 hands-1 and hands-2 and is the activity the ladder's own source describes.
- **Triple jump accuracy (fixed).** 3-hands-2 said "landing on the right foot each time", which can be read as the right foot. Now: the hop lands on the take-off foot, the step on the other foot, then the jump lands on both.
- **High jump gate.** Correct and proportionate: a landing system built for the event and of the size the rules require, never mats, a mattress or sand; scissors and feet first; a back-first landing only after the coach clears the learner; never practised alone; head or neck landings stop the session, CDC HEADS UP return to play. It reuses the field's rung 40 pole vault form (the coach clears each step) and rung 20 coach-in-charge line.
- **Safety tiers (ruled 6 Dec 2026).** Gates: triple jump progression (3-hands-2), high jump (4-hands-1), and the jumps meet (4-hands-2, matching the field's rung 15 meet gate). Notes: the station day (2-hands-2, matching field 10 hands-2) and the long jump from a short approach (3-hands-1). Removed: soft games on grass, heat lines on Heart and Hands can-dos that only repeat supervision, and raking or helping (their rung Safety prose stays, as #645 did). The pit lines moved from the Heart can-do 2-heart-1 (waiting off the runway) to the jump itself, 2-hands-2. Long jump as a note rather than a gate was a judgment call: a coach-checked pit and short approach carry ordinary sport risk; the gate stays on the triple jump's repeated landings and the high jump.

## Findings, ranked
1. **No safety tiers (fixed).** `npm run check` failed on all eleven entries after merging main; tiered as above.
2. **Rung 1 relay was a running game copied from the field (fixed).** Now the hop, step and jump relay.
3. **Field can-dos copied almost word for word at rungs 1 and 2 (fixed).** Reworded for jumpers.
4. **Activity cards labelled "video" (fixed).** Both World Athletics cards are downloads with no film; relabelled `website`, and the USATF YouTube channel added at rung 1 to keep three kinds.
5. **Triple jump foot wording ambiguous (fixed).**
6. **Scope (fixed).** Now lists exactly which cross-event can-dos are in and that rungs 3 and 4 are jumps only.

## Fixes made
- `ladders/jumping-events/rungs/*.md`: findings 1 to 5.
- `ladders/jumping-events/ladder.yaml`: scope (finding 6).
- `docs/dossiers/jumping-events.md`: review note.

## Held for Jordan
The draft's item stands in `docs/dossiers/jumping-events.md` (rung 4 high jump landing and the rung 3 triple jump progression; options (a) the coach's clearance as the gate, (b) scissors only in this skill ladder, (c) as (a) with a certified track coach). Independent Review agrees with (a): it is the field's own pole vault gate form and how club programs teach the event; (b) is the cautious fallback if Jordan wants no back-first landing in a taster.

## Follow-ups
- Add `jumping-events` to `feeds` on Running and Track and Field; ICON-MAP row `jumping-events,running-and-athletics`.
- If the Coordinator later adopts the one-strand precedent (Tumbling and Trampoline toward Gymnastics 10) for Running and Track and Field, this ladder could drop the cross-event can-dos; under the strict rule used here they stay.

## URLs unverified
- NFHS Learning Center, Coaching Track and Field; USATF YouTube channel (not reopened).
