# Catalog notes — first pass (3 Dec 2026)

**What's here:** `catalog.csv` lists 416 ladders: 246 field ladders and 170 skill ladders across all nine families. `reference-standards.csv` lists 41 external standards, and every id they map to exists in the catalog. Everything is `draft` scope only. No rungs or can-dos are written.

**How it was built.** I parsed the full O*NET-SOC 2019 list (1,016 occupations), the CIP 2020 two-digit families, the DOL apprenticeable-occupations list and the Scouting America merit badge index, then a 4-H project-area list. I wrote the fields by hand, family by family, using O*NET clusters and CIP families as a coverage check. Skill ladders come mostly from merit badge and 4-H titles, each pointed at one or more fields. A script (`/home/claude/fr_scripts/build.py`) rejects any O*NET or CIP code not on the source page, any apprenticeship title not on the OA list, any parent id that doesn't exist, duplicate ids, bad slugs, and the word "children". All checks pass. Codes are the nearest occupation by judgment. Blank means no honest match, not "unknown to O*NET".

**Placement choices to know.** Health fields sit in Sciences & math, and emergency and protective services sit in Leadership & service. Agriculture sits in Outdoors & movement. Engineering sits in Technology. Chess sits in Sciences & math. Economics sits in Business & money. Ruling 1 in FOR-JORDAN.md covers the health and agriculture placement.

**Priority 1 (39 ids):** the deep domains plus fields and skills with a strong youth on-ramp *and* high exposure to AI or robots taking entry-level work (illustration, photography, filmmaking, graphic design, writing, software, web, data, AI, cybersecurity, robotics, culinary arts, entrepreneurship). Universal on-ramp skills that feed Leadership and Family History are also priority 1. The notes column flags each AI-exposure reason.

**Gaps:**
- Heritage & history is thin (11 fields).
- Team sports are collapsed into one row.
- CIP is two-digit only. Six-digit codes would cost more fetches.
- The apprenticeship list is an older OA bulletin reposted by Mass.gov. Refresh it from RAPIDS once apprenticeship.gov's app can be read.
- Trail Life and American Heritage Girls were skipped to save budget.
- Eight reference sites blocked bots, so their level names come from general knowledge and are marked in the CSV.
- AMA publishes no graded skill levels that I found.
- The `skiing` and `snowboarding` project docs were not readable from here, so I didn't check their ids against this catalog.

## Ladder Factory queue: next 20 after Leadership, Reading, Family History
1. **rc-aviation** (field): the last deep domain with no draft.
2. **rc-airplane-flying** (skill): core rc-aviation skill; first test of skill rungs counting toward field rungs.
3. **mandarin-chinese** (field, reference): deep domain; proves the HSK 3.0 to 0–100 mapping pattern cheaply (no can-dos).
4. **culinary-arts** (field): smoothie-making needs a parent before it can count toward anything.
5. **nutrition** (field): the second parent of smoothie-making.
6. **smoothie-making** (skill): deep domain; first kitchen skill, quick once its parents exist.
7. **writing** (field): universal on-ramp, highly AI-exposed, the natural pair to Reading.
8. **software-development** (field): the clearest case of AI taking first rungs; strong youth on-ramp.
9. **artificial-intelligence** (field): the field doing the eroding; defines directing and judging AI work.
10. **entrepreneurship** (field): self-started work as the replacement first rung.
11. **personal-finance** (field): a universal on-ramp every family asks about.
12. **public-speaking** (field): universal, low AI exposure, feeds Leadership.
13. **first-aid** (skill, reference): a Safety Gate skill many outdoor ladders will point to.
14. **swimming** (skill, reference): a Safety Gate prerequisite for every water ladder.
15. **wilderness-skills** (field): a huge youth on-ramp and parent of more than 10 skill ladders.
16. **carpentry** (field): first trade; calibrates "100 = master craftsperson" against apprenticeship standards.
17. **electrical-trade** (field): clean license anchors (apprentice, journeyman, master) to test trade calibration.
18. **graphic-design** (field): the arts field most exposed to AI; tests the automation reframing rule.
19. **filmmaking** (field): strong youth on-ramp; links to the action-camera skill.
20. **robotics** (field): points kids at designing and directing robots rather than being replaced by them.

## Ladder Factory queue: items 24–43 (second pass, 4 Dec 2026)
Chosen for breadth (families with no live ladder first), pairing with live ladders, and ladders families most often want for kids. The catalog still lists nine families; the two new ones (ruling 2, 4 Dec) are noted where they apply until the Catalog refresh re-files rows.
24. **aquatics** (field): gives the live swimming skill its parent field; shares the swimming icon.
25. **mathematics** (field): no math ladder yet; the most-requested school subject.
26. **music-performance** (field): first music ladder; Arts has no performing ladder live.
27. **theater-acting** (field): first theater ladder; strong youth on-ramp, low AI exposure.
28. **dance** (field): first dance ladder; rounds out the performing arts.
29. **biology** (field): first natural-science field; parent of many nature skill ladders (birding, insect study).
30. **chemistry** (field): second core science; parent of lab-safety-and-technique.
31. **photography** (field): priority 1, AI-exposed, icon already drawn.
32. **horticulture-and-gardening** (field): Food & farming has nothing beyond culinary-arts; gardening is what families start with.
33. **nursing** (field): Health & care has only nutrition and first-aid; RN licensure gives clean anchors at 100.
34. **spanish** (field, reference): the most-asked second language in US families; tests side-by-side mapping (ruling 4).
35. **babysitting** (skill, reference): priority 1, icon drawn; a first paid job for many kids.
36. **sewing-basics** (skill): families ask for it; icon shared with tailoring-and-sewing.
37. **map-and-compass** (skill): first skill ladder under the live wilderness-skills field.
38. **oral-history** (skill): first skill ladder under the live family-history field.
39. **cycling** (field): the bicycle ladder families ask for; parent of bike-repair and mountain-biking.
40. **climbing** (field): popular youth sport with clear instructor certifications; parent of rock-climbing-basics.
41. **outdoor-leadership-and-guiding** (field): joins two live ladders (wilderness-skills, leadership).
42. **debate-and-rhetoric** (field): extends live public-speaking and writing into argument.
43. **chess** (field, reference): rating systems map to 0–100 cheaply; often requested.

**Icons for the Brand thread:** already have one: aquatics (swimming), photography, babysitting, sewing-basics (tailoring-and-sewing). Need icons: mathematics, music-performance, theater-acting, dance, biology, chemistry, horticulture-and-gardening, nursing, spanish, map-and-compass, oral-history, cycling, climbing, outdoor-leadership-and-guiding, debate-and-rhetoric, chess.

**For the next Catalog refresh:** re-file rows into Health & care and Food & farming (ruling 2), and rename `skiing-alpine` to `skiing-field` (ruling 3).
