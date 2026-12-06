# Review: Bouldering 1.0.0 (skill ladder, new draft)

Independent Review (did not write the draft). Pull request #647, branch `skills-wave/bouldering`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `origin/main` (with the Safety tiers ruling, #645) merged into the branch with a normal merge. After the fixes `npm test` passes, `node site/build.mjs` builds, and `npm run check` reports no problem in this ladder. `npm run check` still fails on main's own `ladders/origami/` (three safety entries without a tier, merged before #645 made a missing tier an error); not touched here. The branch changes only `ladders/bouldering/`, `docs/dossiers/bouldering.md` and this review.
2. **Format.** Five named rungs, 20 can-dos (4 per rung), Head, Hands and Heart on every rung, IDs by rung order, every can-do starts with "Can" and is yes/no observable, one mentor check per can-do, required headings present, three or more kinds of ways to learn on every rung.
3. **Voice.** "The learner" throughout; no kid or kids, ages, percentages, points, exclamation marks, hype or Patrol Family words. No weight, diet or body advice.
4. **Sources.** The proxy refuses `curl` to outside hosts (403, policy), so pages were opened with WebFetch and status codes were not seen directly.
   - Climbing Wall Association, Better bouldering instruction (CWI Level 1): five orientation topics (inherent risks, limits of the flooring, facility rules, exiting a problem, falling technique), and the claim that all falling injuries happen during the exit. Supports rungs 1 to 3 and 2-head-1 (the ladder says "most", which is the safer reading).
   - Climbing Wall Association, Perspectives on spotting: systematic indoor spotting is not recommended over modern flooring except in special cases; spotting protects the head and neck by redirecting, not catching; falling technique is taught first. Supports rung 4 exactly.
   - USA Climbing, Youth regions and divisions: nine divisions of two regions each. Supports the optional competition pointer at rung 4; no age categories are used.
   - Access Fund, The Climber's Pact: twelve points, including durable surfaces for pads, cleaning chalk and tick marks, packing out pads and trash, closures. Supports 5-heart-1 and its safety prose.
   - Not reopened (reused from the reviewed Climbing and Rock Climbing Basics ladders): REI Co-op bouldering, indoor climbing and gym-to-crag pages; AMGA Single Pitch Instructor and Climbing Wall Instructor pages; CWA home page; Mountain Project; Movement for Climbers and REI YouTube channels.
5. **Originality.** No CWA, USA Climbing, REI or Access Fund text copied; the Climber's Pact is named, not reproduced. See finding 2 for First Rungs' own text.
6. **Automation check.** Apps and gym boards log problems; judging a landing, when to climb down and when to stop stays human.
7. **Icon.** Shares `climbing`, as Rock Climbing Basics does. Acceptable.

## Points checked hardest
- **counts_toward Climbing 0: right, and kept.** Climbing rung 0 has four can-dos: gym rules (1-head-1), a few moves up a low bouldering wall and back down (1-hands-1), part way up a roped wall with staff or an auto-belay (1-hands-2) and waiting, keeping out of landing zones and cheering (1-heart-1). All four are met by rung 1. Climbing 10 is not met: head-1 (harness, belay loop and the other gear), head-2 (the climbing calls) and hands-1 (top rope and lowering) are roped skills this ladder rightly leaves to Rock Climbing Basics. Under the strict reading in the review brief (the top rung fully meets every can-do of the claimed rung), 0 is the only honest claim. The ladder's real depth (falling, footwork, grades, spotting, a first outdoor day) sits around Climbing 10 to 30 on its bouldering strand, so the claim undersells it. The drafter chose not to add harness, calls and top rope to reach 10, and that is right: it would turn a bouldering ladder into a second Rock Climbing Basics. The one roped climb at rung 1 is the only cross-discipline can-do, and it is a normal part of a first gym visit (most gyms offer an auto-belay try), so it does not make the ladder incoherent. Two other routes were weighed and not taken: the one-strand precedent used for Tumbling and Trampoline toward Gymnastics 10 would support Climbing 10 on the bouldering strand, but Climbing 10 is not split into strands and two of its five can-dos are about ropes; and adding a bouldering route to Climbing 10 and 20 is a change to another ladder (follow-up below).
- **Duplication of Rock Climbing Basics.** The two skill ladders share a parent and a first gym visit, so some overlap is expected, but five can-dos were near copies: 3-hands-1 (0.93 against Rock Climbing Basics 3-hands-2), 2-heart-1 (0.85, with an identical mentor check; also Climbing 10 heart-1 word for word), 1-hands-1 (0.80), 1-heart-1 (0.77) and 5-heart-1 (0.92 against Climbing 30 heart-1). All reworded, still meeting the field can-dos they map to; highest after fixes 0.68.
- **Outdoor gate and the field ladder.** Climbing puts outdoor bouldering on its own at rung 40 ("boulder outdoors with crash pads and spotters"). Rung 5 here is earlier but tighter: a qualified adult on site who chooses problems and decides whether the group climbs, a certified instructor or guide for the first days, which matches Rock Climbing Basics rung 5 ("a qualified adult is on site for all outdoor climbing, bouldering included"). Consistent.
- **Safety tiers (ruled 6 Dec 2026).** Every climbing can-do (low wall, roped try, finishing problems, falling, harder problems, spotting, outdoor problems and outdoor spotting) is a Safety Gate, as on Climbing. Finger and joint pain (3-heart-1) is a parent note. The Leave No Trace entry on a Heart can-do was removed (stewardship, no hazard); its prose stays. The outdoor spotting entry repeated the gym line ("where the gym teaches and allows it") and now names the qualified adult outdoors.

## Findings, ranked
1. **No safety tiers (fixed).** `npm run check` failed on every entry after merging main; tiered as above.
2. **Near copies of Rock Climbing Basics and Climbing wording (fixed).** Five can-dos and one mentor check reworded.
3. **Outdoor spotting why was the gym line (fixed).** Rewritten for outdoors with the qualified adult.
4. **Not changed, recorded.** The CWA says all falling injuries happen on the exit; 2-head-1 says "most", which is safe. Whether rolling back is the landing most gyms now teach is left to the dossier's open question for a certified instructor.

## Fixes made
- `ladders/bouldering/rungs/*.md`: findings 1 to 3.
- `docs/dossiers/bouldering.md`: a short review note.

## Held for Jordan
The draft's item stands in `docs/dossiers/bouldering.md` (outdoor bouldering while a minor: who counts as a qualified adult; options (a) as written, (b) any adult the parent approves, (c) leave outdoor bouldering to the field ladder). Independent Review agrees with (a): a certified instructor or guide for the first outdoor days, then a certified instructor or an experienced adult the parent approves. It reuses the Climbing pattern as Rock Climbing Basics applies it, and first days are when landings and spotting are least familiar.

## Follow-ups
- Climbing field ladder: consider a bouldering route at rungs 10 and 20 (for example "top rope or bouldering" at 10 hands-1, with the gear and calls can-dos marked as roped-route only). With it, this ladder would honestly count toward Climbing 20. Coordinator's call; not changed here.
- Add `bouldering` to `feeds` on Climbing and Rock Climbing Basics; ICON-MAP row `bouldering,climbing`.

## URLs unverified
- REI Co-op (three pages), AMGA (two pages), CWA home page, Mountain Project, and the two YouTube channels: not reopened, reused from live reviewed ladders.
