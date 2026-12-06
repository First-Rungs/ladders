# Review: Birding 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Working tree, uncommitted: `ladders/birding/`, `docs/dossiers/birding.md`, `icons/birding.svg`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 failures), `npm run check` (83 ladders, all pass), `node site/build.mjs` (83 ladders, 782 rung pages) pass before and after the fixes. `npm run calibration` raises no flag for birding or for the Bird Study merit badge.
2. **Sources.** Six pages opened with WebFetch: Cornell Lab "4 Keys" article (size and shape, colour pattern, behaviour, habitat: confirmed), Scouting America Bird Study page (binoculars, field guides and range maps, field notebook, adaptations, songs and calls, counts or banding, invasive species: confirmed; some requirements load dynamically), Project FeederWatch (Cornell Lab and Birds Canada, winter counts at one site: confirmed), Christmas Bird Count (National Audubon Society: confirmed), ABA Code of Birding Ethics (restraint near birds, care at nests and roosts, limit audio playback, private land only with permission, honest reporting: confirmed), Bird Academy (self-paced courses in identification and bird biology: confirmed). Unverified: Merlin Bird ID, All About Birds home page, Great Backyard Bird Count, USFWS MBTA page. No broken ways-to-learn links found.
3. **Originality.** Can-dos and bodies are First Rungs' own wording. The merit badge is cited for scope only; no requirement text is reworded, and its title is not a ladder or rung name.
4. **Template and rules.** Four named rungs, 4 to 5 can-dos each, head, hands and heart on every rung, IDs `birding-<order>-<facet>-<n>`, every can-do starts with "Can" and has a mentor check. Headings present; Safety sections present. No ages, points, percentages, "kid(s)", Patrol Family idiom, hype or company apps beyond naming Merlin and eBird as community science tools from non-profit institutions.
5. **Calibration.** See below.
6. **Safety.** No new Safety Gate is needed. Entries follow the Ecology and Wildlife Biology 15 and 20 entries; capture and banding are left to the field ladder's rung 35 gate (Biology 35 pattern). Binocular sun warning, MBTA feathers-nests-eggs rule, account set-up by a parent and no home location are all present.
7. **Icon.** Style rules met (48 grid, ink line 2.25, one green idea: the bird). The original binoculars drawn as a low frame on two circles read as a wheeled cart at 64 and 24 px, close to `automotive-technology`'s car. Redrawn (fix below); it now reads as binoculars with a bird above, distinct from the owl of `ecology-and-wildlife-biology`.
8. **Automation check.** Sound. App suggestions are a second opinion checked against field marks, range and habitat (rung 2), sound IDs are confirmed (rung 3), unconfirmed birds are left out or flagged (rung 4).

## Points checked hardest
- **Top rung against Ecology and Wildlife Biology 20 (all five can-dos): met.** `-20-head-1` habitat needs and food web → `birding-4-head-1` (three species, what they eat and what eats them). `-20-head-2` seasons → `birding-4-head-2` (migration, wintering, breeding, moult; residents and visitors). `-20-hands-1` identify a range of local species by sight, sound or sign with a field guide, recording date, place and habitat → `birding-4-hands-1` (adds count). `-20-hands-2` checked observations to community science → `birding-4-hands-2`. `-20-heart-1` watch without disturbing, distance, quiet, nests left, back off at stress → `birding-4-heart-1`. Each is met on the top rung alone, not by summing earlier rungs. Rung 25 (second group, plants, invasive species, fair habitat comparison) is not met, so 20 is right.
- **Bird Study merit badge at rung 4:** consistent with the field ladder's placement at rung 20; marked as a proposal.
- **Playback.** The ABA code asks birders to limit playback; `birding-3-heart-1` asks the learner not to use it. A stricter line for a beginner is reasonable; the dossier now says so instead of implying the ABA forbids it.

## Findings, ranked
1. **Icon binoculars read as a vehicle (fixed).** Redrawn as two upright barrels with a bridge.
2. **Top-rung safety missed one line of the field rung 20 entry (fixed).** Field 20 adds knowing and avoiding local venomous snakes and stinging insects for the same field work; added to `birding-4-hands-1` safety and the rung's Safety section.
3. **Dossier overstated the ABA playback rule (fixed).**
4. **`brand/ICON-MAP.csv` has no `birding,birding` row (open).** Outside this review's files; the merging thread should add it.
5. **Spelling (minor, not changed).** "colour", "behaviour", "moult"; consistent with other drafts.

## Fixes made
- `icons/birding.svg`: binoculars redrawn.
- `ladders/birding/rungs/counting-for-science.md`: venomous snakes and stinging insects added to the `birding-4-hands-1` safety entry and the Safety section.
- `docs/dossiers/birding.md`: playback note, safety note, and the two pages this review opened (FeederWatch, Christmas Bird Count).

## Ready to merge
Yes, as a Draft, once `brand/ICON-MAP.csv` gets its `birding,birding` row. No Safety Gate to send to Jordan.
