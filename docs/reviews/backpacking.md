# Review: Backpacking 1.0.0 (skill ladder)

Written by the Independent Review (did not write the draft) on branch `parallel-02/backpacking`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `npm run check` (all checks passed, 84 ladders) and `node site/build.mjs` (84 ladders, 787 rung pages) pass before and after the fixes. `git diff --name-only origin/main...HEAD` shows only `ladders/backpacking/`, `docs/dossiers/backpacking.md`, `icons/backpacking.svg` and this review.
2. **Format.** Four named rungs, 23 can-dos (5, 6, 6, 6), head, hands and heart on every rung; every can-do starts with "Can" and has a mentor check, repeated in the body. IDs use the rung order (`backpacking-3-hands-1`). Body headings present. Version 1.0.0, status draft. No ages, percentages or points. ways_to_learn has three or more kinds on every rung.
3. **Voice.** "The learner" throughout; no "kid(s)", exclamation marks, emoji, hype, Patrol Family words or idiom, dates, months or years. One "you" in `why_it_matters` reworded to third person.
4. **Icon.** Own icon, rightly: Wilderness Skills (tent and tree) and Hiking (boot with a green tread line) are different pictures, and a backpack is what a reader would draw for this skill. Ink line 2.25 on the 48 grid, one green idea (the sleeping-bag roll under the pack), `<title>` is the ladder name. Not confusable with Hiking, Camping (shares the Wilderness Skills icon) or Outdoor Cooking.
5. **Sources.** Opened at review: NPS Storing Food (scented items such as toiletries and trash must be stored properly; canisters, lockers or hangs by park rule; "do not store food in your tent or backpack"; backcountry containers 100 feet or more from camp); NPS Wilderness and Backcountry Camping (permits and park regulations, a plan the group agrees to, distance per day and elevation, an itinerary left at home, checking out); AMC Backpacking for Beginners (practise pitching the tent before the trip, weight on the hips, food well away from camp; "a night or two" appears only as a readiness question); NOLS How to Pack Your Backpack (heavy items centred and close to the body, sleeping bag at the bottom, day items packed last, a trash-bag liner; nothing about items swinging outside); American Hiking Society Ten Essentials (includes shelter and a light). Previously checked on live ladders (grep): Scouting America Backpacking merit badge and Scouts BSA pages, Philmont treks, Leave No Trace 7 Principles, CDC water treatment, NPS Trip Planning Guide, Open Library OL2724511W, CalTopo, REI and NOLS YouTube channels. Nothing is unverified.
6. **Originality.** Can-dos and bodies are First Rungs' own words. The merit badge is cited by topic and appears only as a credential and program. Rung 4's can-dos closely follow Wilderness Skills rung 40's own text; that is First Rungs reusing its own standard so the counts-toward claim is exact, not copying from a source.

## Points checked hardest
- **counts_toward Wilderness Skills 40: agree.** Each rung 40 can-do is matched: water method and its limits (40-head-1 by `3-head-1`, word for word), lost or stranded priorities (40-head-2 by `4-head-2`, which adds "stop"), a multi-day trip carrying a share (40-hands-1 by `4-hands-1`), crew food by weight and diet (40-hands-2 by `4-hands-2`), a shelter that stays dry in rain (40-hands-3 by `4-hands-3`; "the shelter they carry" fits rung 40's "from what they carry"), keeping going and checking on a crewmate (40-heart-1 by `4-heart-1`, which adds a crew role). Rung 20 is met at rung 2 (site, shelter and sleep, food storage, water; chores via the crew role at rung 4). Rung 30 was the weak point: its stove can-do is met at `3-hands-1`, but its weather-signs can-do was not met anywhere, and its speaking-up can-do only in part (`2-heart-1` covers the group's trash, not switchbacks or wildlife). Fixed the weather gap by adding the turn-back weather signs to `4-head-1`. The speaking-up gap is small and sits in a prerequisite rung, not in rung 40 itself; left as noted.
- **Navigation through a prerequisite: honest.** Rung 30's two navigation can-dos (contours; orienting and following a bearing) are fully met by Map and Compass rung 3 (Topo Maps and Bearings), which rung 4 lists as a prerequisite. A learner cannot finish this ladder without it, so "fully meets" holds for the learner who climbs it; the scope says navigation belongs to Map and Compass, and the dossier says so. Teaching it twice would be worse. This is the same split the Map and Compass review noted (one strand per skill ladder) and the per-strand mapping follow-up already covers it.
- **Calibration.** Rung 1 is concrete and welcoming (one night a short walk in, own sleeping gear, food out of the tent, speak up early), with the adult carrying the tent and stove. Real steps follow: own full kit (2), stove, water choice and pace (3), multi-night crew (4). Matches Hiking (counts toward 10) and Camping (20) below it and Outdoor Cooking beside it.
- **Safety.** A qualified adult on every overnight at every rung, in the Wilderness Skills 20 to 50 wording; rung 4 adds a written emergency plan and a way to call for help; adult-free trips are out of scope and left to the pending Wilderness Skills rung 60 gate. Water follows the CDC entry of Wilderness Skills 40; food storage follows NPS. On rung 1 the adult rule was attached to the food can-do and the food rule to the gear-list can-do; moved to the walk-in (`1-hands-2`) and food (`1-head-2`) can-dos. The rung 3 stove entry is aligned with the merged Outdoor Cooking rung 2 rule (see Fixes). No new Safety Gate is needed: rung 3 keeps a qualified adult watching every stove use, stricter than the Outdoor Cooking rung 2 gate it now follows, and no rung opens a first step without an adult.
- **Automation.** Route apps draw routes and compute distance and climb; `4-head-1` asks the learner to check app distances against the map and to judge water, permits and weather. Agree.

## Findings, ranked
1. **Wilderness Skills 30 weather can-do unmet (fixed).** `4-head-1` now includes the weather signs that would turn the group back; its mentor check asks for them. Text only; ID unchanged.
2. **Rung 3 stove rule differed from Outdoor Cooking rung 2 (fixed).** Now: only where and when the local fire rules of the day allow; outdoors; never in or near a tent, vestibule, camper or car; the same for lanterns, heaters and grills (carbon monoxide); an adult connects canisters and fills, pumps and primes liquid-fuel stoves until a mentor signs off; adult watches every time at this rung.
3. **Rung 1 safety entries on the wrong can-dos (fixed).**
4. **Source notes overstated two pages (fixed).** AMC does not advise starting with a night or two (readiness question only); NOLS does not say "nothing swinging" (now marked common practice). NPS wording made exact (never store food in a tent or backpack, not only "overnight"), in rung 2 and `used_for`.
5. **Rung 1 gear list repeated the Ten Essentials (fixed).** Shelter and light are already in the American Hiking Society list; the can-do now names the sleeping shelter, bag, pad and camp layer.
6. **"You" in `why_it_matters` (fixed).**
7. **Hiking and Camping now live (fixed).** Added to `builds_on`; dossier no longer calls them "not yet live". Not made hard prerequisites, so a family can start here.
8. **US-only sources (minor, open).** NPS, AMC and AHS are US; a later minor version could add other land managers.

## Fixes made
- `ladders/backpacking/ladder.yaml`: `why_it_matters` voice; `builds_on`; AMC, NOLS and NPS `used_for`.
- `ladders/backpacking/rungs/first-night-out.md`: `1-head-1` gear list; safety entries moved.
- `ladders/backpacking/rungs/carries-own-kit.md`: NPS wording in the `2-hands-4` safety entry.
- `ladders/backpacking/rungs/stove-water-and-pace.md`: stove safety entry aligned with Outdoor Cooking rung 2.
- `ladders/backpacking/rungs/multi-night-crew.md`: `4-head-1` weather signs and its mentor check.
- `ladders/backpacking/CHANGELOG.md`, `docs/dossiers/backpacking.md`: updated to match.

## Safety Gate
None. The ladder adds no gate: every overnight has a qualified adult, adult-free trips wait on the Wilderness Skills rung 60 gate, and the rung 3 stove use sits under the Outdoor Cooking rung 2 stove gate (Culinary Arts 15 pattern) and should be ruled with it.

## Follow-ups for shared files
- Wilderness Skills `feeds` back-link to `backpacking`; Camping `feeds` back-link to `backpacking` (Hiking already lists it).
- `brand/ICON-MAP.csv`: `backpacking,backpacking`.
- Per-strand field mapping (already noted at Map and Compass and Outdoor Cooking): this ladder meets Wilderness Skills 40 with its rung 30 navigation strand carried by Map and Compass.

## Ready to merge
Yes, as a Draft. Status stays `draft` until a backpacking instructor or outdoor program leader reviews it.
