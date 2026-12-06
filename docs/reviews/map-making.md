# Review: Map Making 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Branch `parallel-03/map-making`, uncommitted.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test`: 223 pass, 1 fail; the one failure is `questionnaire.test.mjs` "most field ladders have an interest profile" (missing `catalog/field-interests.csv` rows for many field ladders), which fails on main too and is not this ladder's. No other test fails. `npm run check`: all checks passed (455 ladders). `node site/build.mjs`: 455 ladders, 3568 rung pages. Re-run after fixes with the same results. `npm run calibration` raises nothing for this ladder or Geography.
2. **Sources (6 web fetches).** USGS "How are different map projections used?": confirmed (every flat map misrepresents the Earth; Mercator gives true direction with gross area distortion near the poles; equal-area maps distort shape). OpenStreetMap copyright page: confirmed (credit OpenStreetMap and make clear the data is under the Open Database License). OpenStreetMap Foundation privacy policy: names no minimum age; every edit is recorded publicly with the account; it advises a non-identifying login name (used for a fix). Crash Course home page: works but is generic; the Geography series is at `/topic/geo/` (fixed). Atlas of Design: confirmed, NACIS's book series. ASA Census at School (`amstat.org/education/census-at-school`): fetch failed at the site (client error, likely bot blocking; Geography 20 uses the same link); unverified, left for the nightly link check. Not opened by this review: QGIS, QGIS Training Manual, LearnOSM, NACIS, Library of Congress pages, USGS symbols booklet and topo FAQ, Census Statistics in Schools, Natural Earth, Penn State GEOG 486, Wisconsin MS (unverified here; several opened by the drafter).
3. **Originality.** Can-dos and bodies are First Rungs' own wording. The USGS projection facts are restated, not copied. No merit badge text or title (the ladder name "Map Making" is a plain description; there is no merit badge of that name to collide with in rung titles).
4. **Template and rules.** Four named rungs, 21 can-dos (4, 4, 5, 6). Head, hands and heart on every rung; every can-do starts with "Can", is observable, and has a mentor check matching the body's "How a mentor checks it". IDs use rung order (`map-making-4-hands-3`). Required headings present. No ages, points, percentages, "kid(s)", Patrol Family idiom, hype, company or family-app references. `icon: geography` points at an existing icon, as allowed for a skill ladder under its field.
5. **Calibration.** See the first hardest point. Sketch Maps sits a step above Map and Compass rung 1 (reader to maker); World Geography counts toward Geography 15, this ladder toward 20, as the Geography scope intends.
6. **Safety.** No new Safety Gate. Outdoor measuring (2-hands-1, 4-hands-1) follows the Geography 20 and Map and Compass field-visit pattern. Online mapping (4-hands-3) follows the WAVE-2 online-activity pattern. Privacy sits on 4-heart-1. Nothing hazardous is instructed.
7. **Icon.** Shares `icons/geography.svg`; no new icon to judge.
8. **Automation check.** Sound. GIS tools draw, classify and colour by default; the ladder makes the learner override defaults (4-hands-2), check against the ground (2-hands-2, 4-hands-1, 4-hands-3) and the data (3-hands-2), judge whether a map misleads (3-heart-1, 4-hands-2) and measure the place themselves.

## Points checked hardest
- **counts_toward geography 20: fully met.** Checked each of the five rung 20 can-dos against the top rung, Digital Maps with Free Tools:
  - geography-20-head-1 (what each map part tells the reader, including data source and date, and what goes wrong when one is missing) → 4-head-1 (critique a map for what a reader cannot tell when title, north arrow, scale, legend, source or date is missing). Same six parts, same test; rung 1 head-1 and rung 2 head-1 give the per-part explanation beneath it. Met.
  - geography-20-head-2 (flat maps stretch the Earth; Mercator vs equal-area on Greenland and Africa; why mapmakers choose what to leave out) → 4-head-2, which adds choosing a projection for their own map. Met and exceeded.
  - geography-20-hands-1 (real area measured with tape or paces, to scale, with title, north arrow, scale bar, legend, date and mapmaker's name) → 4-hands-1, word for word on every element, plus a ground check. Done digitally at the top, by hand at rung 2. Met.
  - geography-20-hands-2 (thematic map from a small data set, by hand or with a free tool, classes a reader can follow) → 4-hands-2 (free tool, learner's own projection, classes and colours, legend, source, date). Met.
  - geography-20-heart-1 (credit every data set and base map, keep private addresses and homes off, ask permission for private land) → 4-heart-1, which also names the OpenStreetMap licence and keeps off schools and daily routes. Met.
  The top rung does not reach Geography 25 (contours, landscape processes, population pyramids), so 20 is the right target.
- **Separation from Map and Compass and World Geography: clear.** The scope hands navigation, bearings, contours for route choice and orienteering to Map and Compass, and place knowledge to World Geography; no can-do here asks for route-finding or recall of places. World Geography's scope already names Map Making for making maps, projections and thematic maps. Map and Compass's scope still says "making maps and GIS to Geography and GIS and Mapping" without naming Map Making (follow-up; another ladder's file, not changed). The only overlap is reading the parts of a map, which Map and Compass rung 1 asks as a reader and Sketch Maps as a maker, an intended small step.
- **OpenStreetMap follows the online-activity pattern: yes, tightened.** 4-hands-3 safety requires a parent's OK before any account or public edit, parent-set privacy and contact controls, a parent-managed account while under the site's minimum age, no personal details, and edits only from what was seen in public places. The rung can be met without an account (record the change; an adult reports it). Homes, private addresses, schools and daily routes are kept off shared maps (4-heart-1). Because the OpenStreetMap Foundation policy says every edit is public and stays tied to the account, a non-identifying username was added.
- **Automation check: sound** (Check 8).

## Findings, ranked
1. **Account privacy not quite explicit (fixed).** OpenStreetMap edits are public and permanently attributed to the account; the safety entry now asks for a username that does not identify the learner.
2. **Crash Course link generic (fixed).** It pointed at the Crash Course home page; now the Geography series page.
3. **Census at School unverified (open).** The fetch failed at the site; the same URL is live on Geography 20. Leave to the nightly link check.
4. **Map and Compass scope does not name Map Making (follow-up).** Its scope should hand map making to Map Making as well as Geography and GIS and Mapping. Not this ladder's file.
5. **Geography 20 cites National Geographic MapMaker, which now redirects (follow-up, from the dossier).** Not this ladder's file.
6. **Heavy top-rung can-do (minor, not changed).** 4-head-2 bundles explanation, comparison, choice and omission; each part is observable and it mirrors Geography 20 head-2, so it stays.

## Fixes made
- `ladders/map-making/rungs/sketch-maps.md`: Crash Course link now https://thecrashcourse.com/topic/geo/.
- `ladders/map-making/rungs/digital-maps.md`: 4-hands-3 safety (front matter and body) adds a non-identifying username, since edits are public and stay linked to the account.
- `docs/dossiers/map-making.md`: Safety paragraph records the OpenStreetMap Foundation privacy policy finding; Crash Course entry updated.

## Ready to merge
Yes, as a Draft. No Safety Gate is needed: field visits and online activity follow approved patterns. Findings 3 to 5 are follow-ups for the Coordinator.
