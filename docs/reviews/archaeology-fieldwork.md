# Review: Archaeology Fieldwork 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #287, branch `parallel-10/archaeology-fieldwork`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 fail), `npm run check` (220 ladders, all pass) and `node site/build.mjs` (220 ladders, 1773 rung pages) pass before and after the fixes. `api/_ladders.js` is unchanged.
2. **Format.** Four named rungs (Reading the Ground, In the Unit, Recording the Site, Ready for Field School), 4 to 5 can-dos each, head, hands and heart on every rung. IDs follow `<id>-<order>-<facet>-<n>`. Every can-do starts with "Can", is observable and has a mentor check. No ages, percentages, points, "kid(s)", Patrol Family idiom or hype words. Required headings present; three or more kinds of ways to learn on every rung. `icon: archaeology` reuses the parent's icon, which exists.
3. **Rung logic.** Reading a landscape and recording without collecting, then supervised excavation, then full recording, then survey and field lab work. Each is a real step, and the order (no digging before the collecting rule, recording before survey planning) follows how field programs teach.
4. **Neighbours.** `map-and-compass` (builds_on) exists; its Map and Compass rung teaches bearings and counting paces, which rung 1's compass-and-pacing sketch map builds on. `archaeology` exists and is live.
5. **counts_toward Archaeology 40: met in full after fixes.** 40-head-1 (survey, test units, excavation by layer or level, screening, why every step is recorded): rungs 2, 3 and 4, after rung 2 head-1 was widened to cover digging by natural layers or set levels. 40-hands-1 (trowel excavation under supervision, straight walls, level floors, screening, level forms): rung 2 hands-1 and hands-2. 40-hands-2 (measured wall profile showing layers): rung 3 hands-1. 40-heart-1 (crew safety routines, saying when tired or unwell): rung 4 heart-1, after the fix. The ladder does not reach Archaeology 50 (lab analysis and a written report), so 40 is right.
6. **Field methods.** Accurate: units laid out with stakes and string, depth from a datum, thin even trowel scrapes stopping at a soil change, screening, bags and tags by unit and level, level forms, plans and profiles with soil colour and texture, photographs with scale, north arrow and photo board and a photo log, GPS with site locations kept private, transects and shovel tests with negative results recorded, field lab washing or dry-brushing, cataloguing and logging, stop work for possible bone. One example was loose (finding 4).
7. **Sources.** Every ways-to-learn URL is already live in the Archaeology or Museum Curation ladders; the dossier opened no new sources. Opened by the review (2 pages, 1 search):
   - Crow Canyon CRM field school: live, an intensive two-week course open to people not in college, covering pedestrian survey, site recording with mapping and photography, site forms, in-field recording technology and basic lab analysis. Fits rungs 3 and 4 as the next step, as the draft says. It does not mention shovel tests; the ladder does not claim it does.
   - US Department of Labor child labor fact sheet 43: Hazardous Occupations Order 17 bars employed minors from most trenching and excavation work, including working in a trench more than four feet deep, and the federal youth rules apply only where there is an employment relationship. This confirms the four-foot line that the Archaeology review marked unverified.
   - Not opened, unverified here (checked or marked at the Archaeology review): PBS Time Team America clip, Scouting America Archaeology merit badge page, SAA Principles of Archaeological Ethics, NPS ARPA and NAGPRA pages, BLM Project Archaeology, Smithsonian Learning Lab.
8. **Originality.** Can-dos and bodies are First Rungs' own wording. The merit badge appears only as a Scouting America program and source, never as this ladder's title.
9. **Automation check.** Sound. The dossier notes GPS, photogrammetry and digital forms; the can-dos keep the human judgments (where a soil change is, when to stop, honest records, why locations stay private).
10. **Safety.** Every safety entry names a can-do that exists on its own rung (checked): `1-heart-1`, `2-hands-1`, `2-hands-2`, `2-heart-1`, `3-hands-1`, `4-hands-1`, `4-heart-1`. Each rung with entries has a matching Safety section.

## Findings, ranked
1. **Safety wording did not match the Archaeology gate (fixed).** Rung 1 said "never collect, dig or metal-detect on any site", which contradicts rung 2's supervised digging and differs from Archaeology 25; it now uses rung 25's rule (except under a professional archaeologist, with the landowner's permission and any permit) and its human-bones step. Rung 2 lacked the federal youth-labor trench note from Archaeology 40 and the site rules from Archaeology 30 (sun, heat, water, unit edges, tools); both added, with 40's wording on deep units. The human-remains entry now says everything stays in place and the supervisor contacts the authorities. Rung 4 now follows Archaeology 60 (safety plan, water, buddy, heat, sun, remote places).
2. **counts_toward 40 not quite met (fixed).** 40-head-1 asks for excavation by layer or level, and 40-heart-1 for saying when tired or unwell; neither was in a can-do. Rung 2 head-1 and rung 4 heart-1 now cover them.
3. **Rung 4 heart can-do framed as endurance (fixed).** "Can work through long hot days" now reads as following the crew's safety routines and telling the supervisor when tired or unwell.
4. **Survey example (fixed).** Shovel tests are dug where the ground surface cannot be seen; walking transects suits a ploughed field. The rung 4 example now separates the two.
5. **Profile drawing at a unit wall had no safety note (fixed).** Rung 3 now limits drawing to units the supervisor has cleared and repeats the deep-unit and four-foot rules.
6. **Evidence labels outside the vocabulary (fixed).** "Supervisor-attested" and "parent- or mentor-attested" now use mentor-attested and parent-attested.
7. **Top rung `next` skipped a field rung (fixed).** Rung 4 now points to Archaeology 50, the field rung after 40, as other skill ladders do; the dossier still names a field school as Archaeology 60.
8. **Spelling (minor, kept).** "colour", "ploughed", "catalogue" match the Archaeology draft; no house rule yet.

## Safety Gate (for Jordan)
No new gate. This ladder falls under the Archaeology gate already held in `ops/parallel-200/batch-10.md` and uses its rung 25, 30, 40 and 60 wording word for word where it applies. Suggested question: **Does the Archaeology gate, once ruled, also cover Archaeology Fieldwork rungs 1, 2 and 4?** Recommendation: yes, as written (option (a) of that gate).

## Fixes made
- `ladders/archaeology-fieldwork/rungs/reading-the-ground.md`: safety entry and section match Archaeology 25; evidence label.
- `ladders/archaeology-fieldwork/rungs/in-the-unit.md`: head-1 (layers or set levels); safety entries on hands-1 (Archaeology 40 wording with the youth-labor trench rule), hands-2 (Archaeology 30 site rules) and heart-1 (human bones); Safety section; evidence label.
- `ladders/archaeology-fieldwork/rungs/recording-the-site.md`: safety entry on hands-1 and Safety section; evidence label.
- `ladders/archaeology-fieldwork/rungs/field-ready.md`: heart-1 reworded; safety entries on hands-1 and heart-1 follow Archaeology 60; Safety section; survey example; `next` to Archaeology 50; evidence label.
- `docs/dossiers/archaeology-fieldwork.md`: next rung, counts_toward mapping, safety summary, review web use.

## Follow-ups
- `brand/ICON-MAP.csv`: add `archaeology-fieldwork,archaeology` (consolidation pass).
- `ladders/map-and-compass/ladder.yaml`: add `archaeology-fieldwork` to `feeds`.
- `docs/reviews/archaeology.md`: the four-foot youth-labor line is now verified (DOL fact sheet 43, HO 17); the five-foot protective-system line is still unverified.

## Ready to merge
Yes, as a Draft. The pending Archaeology Safety Gate does not block merging a draft.
