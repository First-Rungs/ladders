# Review: Fire Building 1.0.0 (skill ladder)

Written by the Independent Review (did not write the draft) on branch `parallel-02/fire-building`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `npm run check` (all checks passed, 102 ladders) and `node site/build.mjs` (102 ladders, 902 rung pages) pass before and after the fixes. `git diff --name-only origin/main...HEAD` shows only `ladders/fire-building/`, `docs/dossiers/fire-building.md`, `icons/fire-building.svg` and this review.
2. **Format.** Five named rungs, 27 can-dos (5, 6, 6, 5, 5), head, hands and heart on every rung, every can-do starts with "Can" and has a mentor check. IDs use the rung order (`fire-building-3-hands-1`). Body headings present. Version 1.0.0, status draft. No ages, percentages or points. ways_to_learn has three or more kinds on every rung.
3. **Voice.** "The learner" throughout; no "kid(s)", exclamation marks, emoji, hype, Patrol Family words or idiom, dates, months or years; no named adviser.
4. **Icon.** Own icon, to brand/ICONS.md: ink crossed logs, one green idea (a large flame), `<title>` is the ladder name. Outdoor Cooking reuses a similar flame shape, but its flame is small and sits under a pot; at 24 px this one reads as a campfire (big flame on two crossed logs) and the other as a pot. Not confusable. Wilderness Skills' tent and tree would not fit.
5. **Sources.** Opened at review (4 fetches): Scouting America Firem'n Chit (grants carrying fire-lighting devices and building campfires; permits, existing fire lay and a cleared area, safe storage of materials, fire attended at all times, water or shovel at hand, report wildfire, cold-out test, rights can be taken away; the crosswalk note is accurate); Scouting America Wilderness Survival (fire requirement: three fires by three different methods other than matches; the ladder said "several", fixed); Smokey Bear campfire safety (check restrictions, existing ring, cleared area and clearance from tents and branches, small fire, match or lighter and never flammable liquids, no trash, aerosols, batteries or glass, bucket, shovel and phone, emergency call if it spreads, drown, stir, drown, back of the hand; matches `used_for`); NPS Yosemite Fire Restrictions (existing rings and grates, set hours, no wet or green wood, cones or needles, stoves allowed under restrictions, always attended and fully out, staged restrictions set by fire danger; matches `used_for`). Previously checked on live ladders (grep): NPS Leave No Trace article (Leave No Trace, Climbing), lnt.org 7 Principles (Backpacking, Geocaching), Camping merit badge (Camping, Leave No Trace), Red Cross First Aid online (Carpentry, Baking and Pastry), REI and NOLS channels (Camping, Backpacking, Map and Compass). Nothing is unverified.
6. **Originality.** Can-dos and bodies are First Rungs' own words. "Firem'n Chit" and the Wilderness Survival merit badge appear only as Scouting America's credentials and programs, never as rung names. Two near-quotations of Smokey Bear ("too hot to touch, too hot to leave" and "dirt or sand alone is not enough") were reworded.

## Points checked hardest
- **Empty `counts_toward`: agree, with a follow-up.** The schema allows an empty array, and First Aid, Scientific Investigation and several others use it. The site handles it well: the ladder card shows "Skill ladder · 5 rungs" instead of a counts-toward line, the rung pages omit the "counts toward" strip, and the ladder sits as a loose skill ladder in the Outdoors family (catalog family). The feed (`feed/v1/ladders/fire-building.json`) builds normally. The Wilderness Skills field ladder deliberately has no fire can-dos (its scope and Safety Gate entry say stoves only), so rung 5 fully meets no rung of it; Outdoor Cooking dropped the same claim at its review. This departs from the batch line ("counts toward: wilderness-skills") and from the parallel-200 rule that every skill counts toward a field ladder, so it is listed as a follow-up for the coordinator, not changed here.
- **Feeds** outdoor-cooking, camping, wilderness-skills: right. Rung 3 and rung 5 `next` point to Outdoor Cooking's Coals and Grill and Wilderness Skills 20, both live; Outdoor Cooking's rung 3 already points back to this ladder's gate.
- **Calibration.** Rung 1 is welcoming and concrete (fire triangle, water and shovel first, sorting wood, staying back), with the adult running the fire. Real steps: adult beside (2), gate to no adult at the fire (3), rain, wind and fire pans (4), match-free methods, teaching and group duties (5). Rung 5 sits near but below the Wilderness Survival fire requirement (two methods, not three); the crosswalk now says so.
- **Ferro rod at rung 5:** agree. It comes after the gate, the mentor watches the first several, and every gate rule still applies; flint and steel and a lens carry no greater risk than a lighter once the gate is passed.
- **Safety.** Accelerants banned on every rung, existing rings and pans only, knife and axe work excluded, emergency fire handed to Wilderness Survival, wood gathering and firewood-movement rules named, wildfire reporting before fighting. Gaps fixed: the gate did not name the cleared circle or "never left unattended" (the Chit's and Smokey Bear's core points), and rung 3 let the learner hand a lit fire to any "person".
- **Automation.** Fire danger apps and signs supply the rules; the learner reads and judges them. Agree.

## Findings, ranked
1. Rung 3 gate omitted "never left unattended" and the cleared circle. Fixed on the rung page and in the dossier; added to the gate text for Jordan.
2. `fire-building-3-heart-1` allowed handing a lit fire to any person. Fixed: an adult or another learner cleared for this rung.
3. Wilderness Survival crosswalk and dossier said "several fires"; the requirement is three fires by three methods other than matches, and rung 5 asks for two. Fixed in ladder.yaml note and dossier.
4. Two close rewordings of Smokey Bear's text (rungs 2 and 3, front matter and body). Fixed: reworded.
5. Empty `counts_toward` departs from the batch line. Not changed; follow-up below.

## Fixes made
All inside `ladders/fire-building/` and `docs/dossiers/fire-building.md`, as listed above. Icon unchanged.

## Safety Gate
Sound and on the right rung. Pattern: Culinary Arts 15, joined to the local fire rules of the day, and close to the Firem'n Chit's own step. Options are real, though (c) adds little: a camp stove is not a step toward a campfire. Recommendation (a) agreed, amended to add the cleared circle and "never left unattended", and to ask that it be ruled with the Outdoor Cooking Stove Cook gate.

## Follow-ups for shared files
- Batch-02 line and catalog list Wilderness Skills as the counts-toward parent; consolidation should show it as `feeds` only, or Jordan rules whether Wilderness Skills gains a campfire can-do in a later version so this ladder can count toward it.
- `feeds` back-links on Wilderness Skills, Camping and Outdoor Cooking (consolidation pass).
- `brand/ICON-MAP.csv`: `fire-building,fire-building`.
- Outdoor Cooking (later version): learners past this gate could build and light the cooking fire.
