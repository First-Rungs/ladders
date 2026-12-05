# Review: Mammals and Tracking 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Working tree, uncommitted: `ladders/mammal-tracking/`, `docs/dossiers/mammal-tracking.md`, `icons/mammal-tracking.svg`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** After fixes: `npm test` (117 pass, 0 fail), `npm run check` (227 ladders, all pass), `node site/build.mjs` (227 ladders, 1823 rung pages). `npm run calibration` reports nothing for this ladder.
2. **Sources.** Six fetches. Opened: CyberTracker Tracker Certification, CDC Preventing rabies from bats, Scouting America Mammal Study merit badge, NPS 7 Ways to Watch Wildlife Safely, NPS Junior Rangers, CDC Preventing Tick Bites. All live and consistent with how they are used. Still unverified: iNaturalist, Zooniverse, CDC Rabies main page, OpenStax Concepts of Biology, Crash Course Ecology (all also used by live ladders).
3. **Originality.** Can-dos and bodies are First Rungs' own wording. The merit badge is cited as a credential only; its requirement text (definitions, classification, a field option, a population project, Leave No Trace) is not reused. The ladder name "Mammals and Tracking" avoids the badge title, as the catalog's working name "Mammal Study and Tracking" would not.
4. **Template and rules.** 4 named rungs, 3-6 can-dos each, head, hands and heart on every rung, IDs by rung order, every can-do starts with "Can" and has a mentor check. No ages, points, percentages, "kid", Patrol Family idiom or hype words.
5. **Calibration.** See below.
6. **Safety.** Entries on every rung; no new Safety Gate. Live-trapping, handling and marking are excluded and deferred to Ecology and Wildlife Biology 35. Nothing hazardous is instructed.
7. **Icon.** A cloven hoof print above a green ruler: says "measure a track". Style correct (48 grid, ink stroke 2.25, one green idea, title). At 24 px it reads as a hoof print; not confusable with Veterinary Medicine (paw with cross), Ecology and Wildlife Biology (owl), Animal Science (cow), Pet Care or Animal Training and Care.
8. **Automation check.** Sound. App and camera-trap suggestions are checked against a guide and recorded only as far as confirmed (rung 2), unclear photos are flagged (rung 3), unconfirmed records are left out or flagged (rung 4).

## Points checked hardest
- **Top rung against Ecology and Wildlife Biology 20 (live): fully met.** Each of the five can-dos has a mammal restatement on rung 4 that asks at least as much: head-1 (habitat needs and food web, what it eats and what eats it) by 4-head-1; head-2 (seasons: migration, hibernation, breeding) by 4-head-2; hands-1 (range of local species by sight, sound or sign with a guide; date, place, habitat) by 4-hands-1, which adds the evidence used; hands-2 (checked records to community science) by 4-hands-2; heart-1 (distance, quiet, dens and burrows left alone, back off at stress) by 4-heart-1. Rung 20's safety lines (backboned animals watched not handled, never bats or wild mammals; parent-set accounts, no home location) are carried. Not counting toward Wilderness Skills is correct.
- **CyberTracker placement: overclaimed (fixed).** The draft listed a "first level" track and sign certificate on rung 4 and in the crosswalk. The page names no levels or thresholds and assesses each candidate individually; a formal track and sign evaluation sits well beyond a youth naturalist at Ecology 20, and no neighbour (Birding, Insects and Their Lives, the Ecology field ladder) places it. Removed from the crosswalk and the rung's credentials; kept as a source and as a ways-to-learn link named as a next step beyond the rung. The Mammal Study badge stays at rung 4, matching Ecology 20 and Birding's pattern.
- **Zoonosis safety wording: sound, tightened (fixed).** Never touching wild mammals or bats, scat and carcasses never with bare hands, hantavirus from stirred rodent droppings, tick checks and reporting animals acting strangely all match CDC and NPS. CDC's bat page adds that bites can be tiny and that possible contact goes to the health department; rung 1 now says contact is reported even with no visible wound, washed with soap and water, and a doctor or the local health department called. Rung 4 now names the local health department beside animal control.

## Findings, ranked
1. **CyberTracker certificate placed at the top rung without a confirmed level (fixed).**
2. **Bat-contact wording missed the unseen-bite and health-department points (fixed).**
3. **Source notes said "not opened" for pages opened in review (fixed).**
4. **`brand/ICON-MAP.csv` has no `mammal-tracking,mammal-tracking` row (open; outside this review's files).** Add when the ladder merges.
5. **Catalog name "Mammal Study and Tracking" echoes the badge title (open; catalog is outside this review's files).** The ladder name is right; the catalog row should follow it.
6. **Spelling "colour" (minor).** No house rule yet.

## Fixes made
- `ladders/mammal-tracking/ladder.yaml`: CyberTracker removed from `credential_crosswalk`; its source note explains why; source notes for opened pages updated.
- `ladders/mammal-tracking/rungs/mammals-through-the-year.md`: CyberTracker removed from credentials and its ways-to-learn title marks it as a next step; local health department added to the strange-animal line and body Safety.
- `ladders/mammal-tracking/rungs/first-mammals-and-signs.md`: bat and bite wording follows CDC (no visible wound, soap and water, doctor or health department).
- `docs/dossiers/mammal-tracking.md`: credentials and safety paragraphs corrected; review-opened sources listed.

## Ready to merge
Yes, as a Draft. No new Safety Gate; capture and handling remain behind Ecology and Wildlife Biology 35. Findings 4 and 5 go to the Coordinator.
