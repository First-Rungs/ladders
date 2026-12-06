# Review: Sprinting and Relays 1.0.0 (skill ladder, new draft)

Independent Review (did not write the draft). Pull request #626, branch `skills-wave/sprinting-and-relays`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `origin/main` (with the Safety tiers ruling, #645) merged into the branch with a normal merge. After the fixes `npm test` passes, `node site/build.mjs` builds, and `npm run check` reports no problem in this ladder. `npm run check` still fails on main's own `ladders/origami/` (three safety entries without a tier, merged before #645 made a missing tier an error); not touched here. The branch changes only `ladders/sprinting-and-relays/`, `docs/dossiers/sprinting-and-relays.md` and this review.
2. **Format.** Four named rungs, 21 can-dos (5, 6, 5, 5), Head, Hands and Heart on every rung, IDs by rung order, every can-do starts with "Can" and is yes/no observable, one mentor check per can-do, required headings present, three or more kinds of ways to learn on every rung.
3. **Voice.** "The learner" throughout; no kid or kids, ages, times, percentages, exclamation marks, hype or Patrol Family words.
4. **Sources.** The proxy refuses `curl` to outside hosts (403, policy), so pages were opened with WebFetch and status codes were not seen directly.
   - World Athletics, Kids' Athletics, Sprinting, running and relay: a film (animation and footage) on running for speed, endurance and as a team, with activity cards by three program levels. Supports rungs 1 to 3.
   - NFHS track and field rules changes: relay exchange zones (5-3-3, 5-3-4, 5-10-6 to 5-10-11), runway direction, pit length. Supports the pointer to the rule book at rungs 2 to 4; nothing restated.
   - USA Track & Field, RunJumpThrow (with SHAPE America, run with The Hershey Company); USATF youth page (Find a Club, club resources; the only championship listed is a cross country one).
   - USATF Pacific Association, All about Junior Olympic competitions: opened; it is an older page built around a 2010 championship (membership, qualifying through local and regional meets, relay teams are club teams). Still useful for how the pathway works; title and `used_for` now say it is older.
   - Korey Stringer Institute: heat safety. CDC HEADS UP youth sports: aimed at coaches (title corrected from "for parents and coaches").
   - Not reopened: NFHS Learning Center coaching course; the USATF YouTube channel.
5. **Originality.** No World Athletics, USATF or NFHS text; rules are pointed to. The field ladder's own can-dos were copied closely (2-hands-3 at 0.99 against field 10 hands-2; nine others 0.80 to 0.84); reworded for sprinters, highest now 0.75, and worded differently from the same field can-dos in Long, Triple and High Jump and Shot Put and Discus.
6. **Automation check.** Timing systems are not operated by the learner; reacting to the start, holding the lane and judging the exchange stay human.
7. **Icon.** Shares `running-and-athletics`. Acceptable.

## Points checked hardest
- **counts_toward Running and Track and Field 15: kept.** Checked line by line after the rewording against field 0, 5, 10 and 15. Field 0: 1-head-1, 1-hands-1, 1-hands-2, 1-heart-1. Field 5: 1-head-2 (warm-up, water, shoes; speak up and stop), 2-hands-1 (warm-up game then an easy run), 2-hands-2 (baton pass on the set path), 1-heart-1 and 2-heart-1 (cheer others, finish at own pace). Field 10: 2-head-1, 2-head-2, 2-hands-1, 2-hands-3, 2-heart-1. Field 15: 4-head-1 (meet day), 4-head-2 (shoes, clothes, heat), 4-hands-1 (a sprint and one other event; field 10 lists sprints, distance, jumps and throws as separate groups, so a sprint and a longer run, jump or throw are two kinds), 4-hands-2 (relay leg in the zone at a meet), 4-heart-1. All met. Field 20 is not met (training log and rest days, practice in three event areas, a beginner implement under the rung 20 gate). 15 is honest.
- **Padding.** Sprinting needs less cross-event content than the jumps and throws ladders: a soft-ball toss (1-hands-2), the jump and throw stations (2-hands-3) and the free choice of a second meet event. Runs, relays, lanes and the race rules are the ladder's own subject. Coherent.
- **Sprint safety.** Spikes only where the surface allows and never on floors or pavement, blocks set by the coach, finished runners staying in their lane until it is clear, the baton never thrown or swung, hamstring pain reported, CDC HEADS UP after a fall or head knock: correct and proportionate.
- **Safety tiers (ruled 6 Dec 2026).** Gate: the meet can-do 4-hands-1, matching the field's rung 15 meet gate, now with a gate sentence covering the second event (a checked pit, only allowed implements on the official's call, shot, discus and javelin behind the field's rung 20 gate). Notes: sprint starts with spikes and blocks (2-hands-1, 3-hands-1) and the station day (2-hands-3, as field 10). Removed: running games, heat lines on Head and Heart can-dos, and the relay lines (the field's rung 15 relay can-do carries no entry; relays are ordinary sport under a coach). Rung Safety prose for removed entries stays, as #645 did.

## Findings, ranked
1. **No safety tiers (fixed).** `npm run check` failed on all eleven entries after merging main; tiered as above.
2. **Field can-dos copied almost word for word (fixed).** Reworded for sprinters.
3. **Meet gate did not cover the second event (fixed).** 4-hands-1 lets the learner enter a jump or throw; the gate now points to the right lines and to the field's rung 20 gate.
4. **Older Pacific Association page presented as current (fixed).** Labelled as an older explainer; `used_for` updated.
5. **CDC HEADS UP title (fixed).** "Written for coaches".

## Fixes made
- `ladders/sprinting-and-relays/rungs/*.md`: findings 1 to 5.
- `ladders/sprinting-and-relays/ladder.yaml`: Pacific Association `used_for`.
- `docs/dossiers/sprinting-and-relays.md`: review note.

## Held for Jordan
None. The draft raised no gate, and none is needed: the only gate is the field's own meet gate, and implements stay behind the field's rung 20 gate.

## Follow-ups
- Add `sprinting-and-relays` to `feeds` on Running and Track and Field; ICON-MAP row `sprinting-and-relays,running-and-athletics`.
- A newer USATF page on the Junior Olympic pathway, if one is found, could replace the Pacific Association explainer.

## URLs unverified
- NFHS Learning Center, Coaching Track and Field; USATF YouTube channel (not reopened).
