# Review: Marine Biology 1.0.0 (field ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Uncommitted worktree changes in `ladders/marine-biology/`, `docs/dossiers/marine-biology.md` and `icons/marine-biology.svg`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 failures), `npm run check` (350 ladders, all checks pass), `node site/build.mjs` (350 ladders, 2665 rung pages) pass before and after fixes. `npm run calibration` raises nothing for this ladder.
2. **Format.** Fifteen rungs (0, 5, 10, 15, 20, 25, 30, 35, 40, then every 10 to 100), 77 can-dos, 4 to 6 per rung, head, hands and heart on every rung. IDs follow `marine-biology-<rung>-<facet>-<n>` (plain id; no skill ladder holds the name). Every can-do starts with "Can", is observable and has a one-line mentor check. No ages, percentages or points; "Kids" appears only in proper names (Crash Course Kids, NPS kids URL). No Patrol Family idiom or hype. Credit is "First Rungs".
3. **Calibration.** Matches Ecology and Wildlife Biology (same rung set, same 35 gate shape), Biology and Environmental Science. Oceanography merit badge at 30 sits with Fish and Wildlife Management, Nature and Environmental Science (all 30). NOSB regional at 50 and National Finals at 60 mirror Envirothon state (50) and international (60) in Ecology and Environmental Science. ISEF-affiliated award at 50 and finalist at 70 match Biology and Ecology exactly. Bachelor's with thesis at 80 and research master's at 100 match all three. AAUS Scientific Diver at 70 (optional, adult, method not level) is reasonable; 80 would also be defensible, as the dossier says. 0 to 30 is fine-grained enough (rungs every 5), suited to where most learners are.
4. **Skill targets.** The skills `aquarium-keeping`, `tide-pooling` and `snorkeling` are not drafted yet. Rung 15 (water needs and nitrogen cycle, water testing, scheduled care log, never releasing pets, responsible sourcing) is a sensible top for an aquarium skill ladder. Rung 20 (one habitat studied from shore or in the water, zones, food web, field-guide identification, community science, tide-table planning, leave-in-place ethics) fits both Tide Pooling and Snorkeling; it explicitly allows the habitat to be studied in the water once the Swimming prerequisite is met, so a snorkel-only learner is not blocked. The skill drafters should keep each skill's top rung inside these can-dos.
5. **Originality.** Rung 25 and 30 cover the same ground as the Oceanography merit badge (seawater properties, currents, seafloor, plankton) in First Rungs' own words; nothing copied or closely reworded, and the badge title is not a rung name. NOAA and AAUS facts are paraphrased.
6. **Automation check.** Sound: checking app or AI identifications at 40, checking AI-drafted code at 60, judging automated plankton and fish identification, eDNA pipelines and model code at 100; hand observation, journals and field records kept at 0 to 30.
7. **Icon.** `icons/marine-biology.svg`: a whale tail rising from water in Rung Green (one accent), two wave lines below (the lower at .45 opacity), ink at 2.25, round caps and joins, no fills or text, title "Marine Biology". Three shapes; reads at 24 px as a tail over waves. Not confusable with the family flask, fishing or swimming icons I checked by name. Meets brand/ICONS.md.

## Points checked hardest
- **Safety Gate at 35 against Aquatics and Ecology 35.** It follows Ecology and Wildlife Biology 35 almost can-do for can-do (permits and animal care protocol; named hazards with protection; field safety plan; assist the permit holder in the assigned role; report at once, even one's own mistake; sign-off by a qualified adult over several sessions) and adds the water half from the Aquatics pattern: life jacket on boats and docks, buddy, calm water, lifeguard or qualified adult watching, a program swim check, and the Swimming `deep-water-swimmer` rung as a prerequisite. Venomous and stranded animals are never handled; marine mammals and sea turtles never approached. Scuba only through certification and a diving control board. The one gap was the Aquatics snorkel rule against fast breathing and breath-holding games, which was referenced but not stated (fixed at 20 and 35).
- **Safety Gate not yet surfaced to Jordan (open).** `ops/FOR-JORDAN.md` has no Marine Biology entry. This review may not touch that file; the drafter or Coordinator should add one (options: (a) approve as written; (b) also require a qualified adult beside the learner, not only a lifeguard watching, for the first open-water snorkel; (c) drop the Swimming prerequisite for shore-and-boat-only learners). This review agrees with (a): it matches the approved Aquatics and Ecology gates, and the swim prerequisite is right for boat and dock work where falls happen.
- **Credentials.** NOSB confirmed as a Center for Ocean Leadership (UCAR) program for high school teams, with regional bowls at universities, labs and aquaria and a National Finals; the 2027 Finals are a virtual scored poster presentation, which the 60 note's "format changes from year to year" already covers. Moss Landing confirms scuba cards, diving medical, swim test, CPR, first aid and oxygen, pool and open-water checkouts.
- **Rung 15 ways to learn.** The Monterey Bay Aquarium online courses for teens are ocean science and conservation courses for grades 6 to 12, not aquarium care; still a fair way to learn, retitled so it does not promise aquarium-keeping content (fixed).

## Findings (ranked)
1. Missing FOR-JORDAN Safety Gate entry (open; outside this review's files).
2. Snorkel breath-hold rule from Aquatics 50 not stated (fixed).
3. Rung 15 course title overstated its fit (fixed).
4. `marine-biology-20-head-1` bundles habitat conditions, adaptations and zones in one long can-do; observable as written, but an expert reviewer may want it split (rung 20 already has six can-dos).
5. Expert review by a working marine biologist and a marine educator before promotion beyond Draft.

## Fixes made
- `ladders/marine-biology/rungs/020.md`: safety for `marine-biology-20-hands-1` now states no fast breathing before breath-hold dives and no breath-holding games (both front matter and body).
- `ladders/marine-biology/rungs/035.md`: safety for `marine-biology-35-hands-2` adds "with no breath-holding games" (front matter and body).
- `ladders/marine-biology/rungs/015.md`: Monterey Bay Aquarium course retitled "Online ocean science courses for teens".
- `docs/dossiers/marine-biology.md`: four links moved from cited-unopened to opened by the Independent Review.

## Web use
Eight WebFetch calls: Monterey Bay Aquarium online courses for teens, NOSB, Scouting America Oceanography merit badge, Moss Landing AAUS diver page, Cornell EHS field research safety, American Red Cross water safety, Sea Scouts, NOAA Fisheries viewing guidelines. All live and as cited; no broken links found. Unverified: the remaining cited-unopened links listed in the dossier (most are live in other ladders).

## Ready to merge
Yes, as a Draft, once a Marine Biology Safety Gate entry is added to `ops/FOR-JORDAN.md`; as with other ladders, the gate is ratified with the ladder and does not block merging a draft.
