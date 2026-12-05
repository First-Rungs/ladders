# Review: Environmental Science 1.0.0 (field ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Uncommitted worktree changes in `ladders/environmental-science/`, `docs/dossiers/environmental-science.md`; uses the existing `icons/environmental-science.svg`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 fail), `npm run check` (213 ladders, all checks pass), `node site/build.mjs` (213 ladders, 1722 rung pages) pass before and after fixes.
2. **Format.** Fourteen rungs (0, 5, 10, 15, 20, 25, 30, then every ten to 100), 74 can-dos, 4 to 6 per rung, head, hands and heart on every rung. IDs follow `environmental-science-<rung>-<facet>-<n>` (plain id; no skill ladder holds the name). Every can-do starts with "Can" and has a one-line mentor check. No ages, percentages, points, "kid(s)" (only the proper names Crash Course Kids and the NPS `/kids/` path), no Patrol Family idiom, no hype.
3. **Calibration.** Consistent with the live neighbours. Envirothon state team at 50 and NCF-Envirothon at 60 match Conservation and Natural Resources and Ecology and Wildlife Biology. AP Environmental Science (4 or 5) at 60 matches AP Chemistry at 60 (Chemistry) and AP Biology. Bachelor's at 80 and master's at 100 match Meteorology, Earth Science and Geology, Chemistry, Ecology and Conservation; EPI at 80 sits where Earth Science and Geology puts its Fundamentals of Geology exam. Environmental Science merit badge at 30 matches Biology. `npm run calibration` reports no drift for this ladder. 0 to 30 is fine-grained (finer rungs at 5, 15, 25, as Meteorology and Earth Science and Geology), with clear, even steps: notice (0), see change (5), measure at home (10), simple tools (15), protocol monitoring (20), gate (25), own investigation (30).
4. **Sources.** Seven of the dossier's new cited-unopened sources opened in review: QGIS (free and open source, GPLv2+), EPA Risk Assessment (human health and ecological; the page itself does not list the four steps, which the rung 70 can-do does not claim from it), EPA Summary of the Clean Water Act (point-source discharge permits, water quality standards), NOAA GML carbon dioxide trends (Mauna Loa and global records), O*NET 19-2041.00 (Job Zone Four, bachelor's degree most common), Scouting America Sustainability merit badge page (topics only). IPCC AR6 Synthesis Report: the site refused the fetch; the URL is the canonical one, kept and marked unverified. Facts in the dossier for the drafter's opened sources were not re-checked.
5. **Originality.** No merit badge text or title used for a rung or the ladder. One can-do (`environmental-science-50-head-1`) followed NGSS HS-ESS3-5's "geoscience data and the results from global climate models" closely; reworded (fixed). The rest is First Rungs' own wording.
6. **Automation check.** Sound and evenly spread: official AQI over an app (15), chatbot claim check (30), AI-written explanation corrected (50), AI-written code checked by hand (60), satellite products checked against ground data (70), automated tools tested against independent measurements (80), directing models and designing the checks (100). Hand measurement kept through 30.
7. **Safety.** Sharps and dirty litter left to adults (0, 5); water sampling on the Swimming and Aquatics pattern (15 onward); reagents adult-handled at 20; Safety Gate at 25; contaminated sites never entered at any rung; teacher-approved risk assessment at 50; institutional plans and OSHA hazardous waste rules from 70, adults only. No hazardous instructions. One contradiction found and fixed (see Findings 2).
8. **Icon.** `icons/environmental-science.svg` (pre-existing, mapped in `brand/ICON-MAP.csv`): globe with land lines in ink at 2.25, round caps and joins, no fills or text, one Rung Green leaf, title present. Reads at 24 px; no other icon in `icons/` is a globe, and the neighbours differ (Earth Science and Geology a mountain, Conservation hills and a drop, Sustainability Practices a house and a drop).
9. **Neutrality.** Credits name First Rungs; the ladder states it takes no side in political debates and asks for each side's evidence (40-heart-1).

## Points checked hardest
1. **Sustainability Practices toward rung 10.** Under the strict rule (a skill ladder counts only toward a rung its top rung fully meets), **it does not count**. Its top rung, Plan, Track and Lead, meets only `10-heart-1` (trade-off) and `10-heart-2` (honest before and after results). The water cycle (`10-head-1`, Water Audit), recycling rules (`10-head-2`, Food, Waste and Compost), the week-long audit (`10-hands-1`, Energy or Food rungs) and soil trays (`10-hands-2`, Food, Waste and Compost) sit on lower rungs. The drafter's "the ladder as a whole meets it" reading is not the rule. The draft's scope, CHANGELOG, sources entry and dossier claimed it meets rung 10; reworded to say the rung restates overlapping can-dos and that the skill ladder does not count toward it. Sustainability Practices was not edited and its `counts_toward` should not gain environmental-science. (Its existing Conservation 10 entry rests on the same whole-ladder reading; that is outside this review and left for the coordinator.)
2. **Safety Gate at 25.** Well framed: reagents adult-handled at 20, then learner-handled at 25 only in a school, club or program session with a trained adult present, after several watched sessions and a sign-off; reagents stay with the program; sampling poles so no wading past ankle depth; life jackets at deep or moving edges; turning back always allowed. A single gate at 25 (not 35 as on Meteorology and Earth Science and Geology) is right here because reagent kits arrive at 20. **This review agrees with option (a)**: it mirrors the Chemistry 25 lab gate and how school and volunteer monitoring programs run; (b) would hold back what learners already do in a school chemistry lab; (c) would open home reagent use the rest of the standard keeps out.
3. **Credential placements.** AP Environmental Science at 60 and Envirothon 50/60 are consistent with neighbours (above).

## Findings (ranked)
1. Sustainability Practices claim overstated under the top-rung rule (fixed in this ladder's own files; see above).
2. Safety contradiction: five safety entries (15, 20, 25, 30, 50) said "no reagent test kits at home" and then "kits made for home aquariums or pools are used only with an adult", which allows liquid-reagent aquarium kits at home and pre-empts Safety Gate option (c). Narrowed to "pH strips and dip test strips (no liquid reagents) are used only with an adult" (fixed).
3. `50-head-1` close to NGSS HS-ESS3-5 wording (fixed).
4. Rung 30 safety entry ran two sentences together ("rules: Water sampling ...") (fixed).
5. O*NET and Sustainability merit badge credential notes said "not opened"; updated with what review found (fixed).
6. IPCC AR6 SYR link unverified (fetch refused by the site); left in place.

## Fixes made
- `ladders/environmental-science/ladder.yaml`: scope sentence on Sustainability Practices; Sustainability Practices `sources` entry; Sustainability merit badge and bachelor's (O*NET) credential notes.
- `ladders/environmental-science/rungs/015.md`, `020.md`, `025.md`, `030.md`, `050.md`: home test-strip line narrowed (no liquid reagents).
- `ladders/environmental-science/rungs/030.md`: safety entry punctuation.
- `ladders/environmental-science/rungs/050.md`: `50-head-1` reworded away from NGSS.
- `ladders/environmental-science/CHANGELOG.md`: rung 10 and safety lines.
- `docs/dossiers/environmental-science.md`: rung 10 follow-up replaced with the review's ruling; sources opened in review listed; safety note.

## Follow-ups
1. IPCC AR6 Synthesis Report link to be confirmed by a person in a browser.
2. Coordinator: the Sustainability Practices `counts_toward` Conservation 10 uses the same whole-ladder reading; check it against the top-rung rule.
3. The Safety Gate entry still needs to reach `ops/FOR-JORDAN.md` (not edited in review; the dossier holds the concrete question, options and recommendation).
4. Expert review by a working environmental scientist and an environmental science educator before promotion beyond Draft.

## Web use
Eight WebFetch calls: QGIS, EPA risk, EPA Clean Water Act summary, IPCC AR6 SYR (refused), IPCC AR6 cycle page (stale copy, not useful), NOAA GML CO2 trends, O*NET 19-2041.00, Scouting America Sustainability merit badge. No curl.

## Ready to merge
Yes, as a Draft. The rung 25 Safety Gate waits on Jordan; as with other ladders, gates are ratified with the ladder and do not block merging a draft.
