# Review: Snorkeling 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Branch `parallel-03/snorkeling`, uncommitted.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 failures), `npm run check` (392 ladders, all pass), `node site/build.mjs` (392 ladders, 2956 rung pages) pass before and after the fixes.
2. **Sources.** Six web calls: two searches and four fetches. Opened: PADI Skin Diver (padi.com/courses/skin-diver: snorkel gear, water safety, snorkel clearing and short breath-hold surface dives, taken through a PADI dive center) and Scouting America's snorkeling award page (confirms the award; requirements are in the Aquatics Supervision Guide, not opened). The www.padi.com URL and an awards-central/snorkeling-bsa path failed. The drafter's NPS Dry Tortugas and NPS Diving and Snorkeling pages were not reopened (unverified by review). Every other ways_to_learn link (Red Cross, Seattle YMCA, NOAA Fisheries, NOAA CO-OPS, NWS, iNaturalist, Crash Course Ecology) is already cited by live ladders; not reopened here (unverified by review).
3. **Originality.** Own wording throughout; no Scouting America or PADI requirement text restated; the award title is not a ladder or rung name.
4. **Template and rules.** Four named rungs, 3 to 6 can-dos each, head, hands and heart on every rung, every can-do starts with "Can" and has a mentor check, IDs by rung order, all five headings plus Safety. No ages, points, percentages, "kid(s)", Patrol Family words or hype.
5. **Calibration.** See below. Tide Pooling is the twin and the arc matches it.
6. **Safety.** Checked hard against Swimming and Swimming and Aquatics; see below.
7. **Icon.** Mask in ink with the snorkel as the single green accent and a faded wave line, house stroke and colours. Reads at 24 px on a contact sheet beside Swimming, Marine Biology, Tide Pooling and Kayaking; not confusable with any of them.
8. **Automation check.** Sound: app names are checked against a regional guide and unconfirmed records flagged; forecasts are read, and the go or no-go call stays with the learner and the adult.

## Points checked hardest
- **Top rung against Marine Biology 20: fully met.** head-1 (tides and wave exposure, light, temperature, salt, adaptations, zones) is restated with water clarity and reef or kelp zones; head-2 names all five food-web roles; hands-1 has a regional field guide and date, place, depth and conditions; hands-2 sends checked records to community science; hands-3 plans with an adult from a tide table and forecast with a safe time and a time to leave; heart-1 covers rocks and animals as found, nothing living taken, nothing on a reef touched, agency distances from seals, dolphins, whales and sea turtles, and protected-area rules. "Leaving every rock where it was found and putting back any moved by accident" is the honest surface-snorkel form of "put every rock back as found".
- **Aquatics left out: right.** Rung 50 also asks for planning and teaching swim lessons and talking with parents; nothing here meets those. Rungs 10 and 20 are met only through the Swimming prerequisite, and Swimming already counts toward Aquatics 30. Same choice as Kayaking.
- **Water safety against Swimming and Aquatics: matches option (a) and goes further.** Deep-Water Swimmer is the entry prerequisite; a buddy and an adult or lifeguard watching on every rung (rung 1: an adult within reach who is not snorkeling); snorkel vest or life jacket in all open water (stricter than Swimming rung 2's rule); no fast breathing before a breath-hold and no breath-holding games, citing Aquatics 50; first practice in standing-depth, lifeguarded water; open water only from a calm beach in guarded water; no surf, rip currents, open-ocean currents, lightning or night; boats and currents only on a guided tour with a qualified guide that a parent chooses; wildlife left alone at agency distances; collecting and boat work wait for the Marine Biology 35 gate. No rescue or breath-hold technique is taught.
- **Credentials.** Both proposals now opened and kept at rung 3 with URLs; PADI's surface dives are named as beyond every rung.

## Findings, ranked
1. **Credentials unopened and unlinked (fixed).** Both opened by review; URLs and accurate notes added in the crosswalk and on rung 3; dossier updated.
2. **Rung 3 safety lacked the breath-hold rule (fixed).** The rung where PADI Skin Diver is listed now repeats the no-fast-breathing and no-breath-holding-games rule in its safety entry and Safety section, and says the course's surface dives come only from its instructor.
3. **Rung 4 slate line unclear (fixed).** "Never by stopping alone" now reads: notes on shore, or on a slate with the buddy close by; never stopping or drifting off alone to write.
4. **`brand/ICON-MAP.csv` has no `snorkeling,snorkeling` row (open).** Outside this ladder's files; for the merge step.
5. **NPS sources not reopened (open, minor).** Drafter opened them; claims are plausible and match NPS guidance.

## Fixes made
- `ladders/snorkeling/ladder.yaml`: crosswalk notes rewritten from opened pages; URLs added.
- `ladders/snorkeling/rungs/calm-water-snorkeler.md`: credential URLs; breath-hold rule in safety and Safety section.
- `ladders/snorkeling/rungs/reef-and-kelp-watcher.md`: slate safety line reworded.
- `docs/dossiers/snorkeling.md`: credentials paragraph and review sources.

## Ready to merge
Yes, as a Draft, once the ICON-MAP row is added. No new Safety Gate; the ladder sits under the approved Swimming (a) and Swimming and Aquatics (a) patterns.
