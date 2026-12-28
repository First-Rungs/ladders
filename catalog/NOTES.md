# Catalog notes — first pass (3 Dec 2026)

**What's here:** `catalog.csv` lists 416 ladders: 246 field ladders and 170 skill ladders across all nine families. `reference-standards.csv` lists 41 external standards, and every id they map to exists in the catalog. Everything is `draft` scope only. No rungs or can-dos are written.

**How it was built.** I parsed the full O*NET-SOC 2019 list (1,016 occupations), the CIP 2020 two-digit families, the DOL apprenticeable-occupations list and the Scouting America merit badge index, then a 4-H project-area list. I wrote the fields by hand, family by family, using O*NET clusters and CIP families as a coverage check. Skill ladders come mostly from merit badge and 4-H titles, each pointed at one or more fields. A script (`/home/claude/fr_scripts/build.py`) rejects any O*NET or CIP code not on the source page, any apprenticeship title not on the OA list, any parent id that doesn't exist, duplicate ids, bad slugs, and the word "children". All checks pass. Codes are the nearest occupation by judgment. Blank means no honest match, not "unknown to O*NET".

**Placement choices to know.** (Superseded 4 Dec by the eleven-family re-file below.) Health fields sat in Sciences & math, and emergency and protective services sit in Leadership & service. Agriculture sat in Outdoors & movement. Engineering sits in Technology. Chess sits in Sciences & math. Economics sits in Business & money. Ruling 1 in FOR-JORDAN.md covers the health and agriculture placement.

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
20. **robotics** (field): points young people at designing and directing robots rather than being replaced by them.

## Ladder Factory queue: items 24–43 (second pass, 4 Dec 2026)
Chosen for breadth (families with no live ladder first), pairing with live ladders, and ladders families most often want for their children. The catalog still lists nine families; the two new ones (ruling 2, 4 Dec) are noted where they apply until the Catalog refresh re-files rows.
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
35. **babysitting** (skill, reference): priority 1, icon drawn; a first paid job for many young people.
36. **sewing-basics** (skill): families ask for it; icon shared with tailoring-and-sewing.
37. **map-and-compass** (skill): first skill ladder under the live wilderness-skills field.
38. **oral-history** (skill): first skill ladder under the live family-history field.
39. **cycling** (field): the bicycle ladder families ask for; parent of bike-repair and mountain-biking.
40. **climbing** (field): popular youth sport with clear instructor certifications; parent of rock-climbing-basics.
41. **outdoor-leadership-and-guiding** (field): joins two live ladders (wilderness-skills, leadership).
42. **debate-and-rhetoric** (field): extends live public-speaking and writing into argument.
43. **chess** (field, reference): rating systems map to 0–100 cheaply; often requested.

**Icons for the Brand thread:** already have one: aquatics (swimming), photography, babysitting, sewing-basics (tailoring-and-sewing). Need icons: mathematics, music-performance, theater-acting, dance, biology, chemistry, horticulture-and-gardening, nursing, spanish, map-and-compass, oral-history, cycling, climbing, outdoor-leadership-and-guiding, debate-and-rhetoric, chess.

**For the next Catalog refresh:** done in the third pass below.

## Third pass (4 Dec 2026): eleven families, skiing-field, queue items 45–64

**Re-filed into the eleven families (ruling 2, 4 Dec).** 38 rows moved; nursing had already moved.
- **Health & care (20):** medicine, nursing, dentistry, pharmacy, veterinary-medicine, nutrition, physical-therapy-and-rehabilitation, public-health, medical-laboratory-science, medical-imaging, medical-assisting, speech-language-pathology, emergency-medical-services, wilderness-medicine, early-childhood-and-childcare, counseling-and-social-work; skills first-aid, cpr, wilderness-first-aid, babysitting. Rule used: clinical health work, emergency care and caring for people (childcare, counseling). Fire, law enforcement and emergency management stay in Leadership & service; psychology and biomedical engineering stay put.
- **Food & farming (19):** culinary-arts, baking-and-pastry, butchery, food-science, animal-science, crop-farming, livestock-and-ranching, horticulture-and-gardening; skills smoothie-making, knife-skills, bread-baking, food-preservation, meal-planning, outdoor-cooking, food-handling, gardening, beekeeping, raising-poultry, farm-mechanics. Rule used: growing, raising and preparing food. Landscaping, forestry, floral design, hospitality management and animal-training-and-care stay where they were. A reviewer may want landscaping here too.
- Counts now: Outdoors & movement 69, Trades & making 57, Technology 54, Arts 50, Language & communication 38, Sciences & math 36, Business & money 26, Leadership & service 26, Heritage & history 21, Health & care 20, Food & farming 19 (416 rows).

**skiing-alpine renamed skiing-field (ruling 3),** display name "Alpine Skiing". Updated: its catalog row, the parent_field of skiing, action-camera-filming and terrain-park, both snowsports rows in reference-standards.csv, the PACKET.md example, and the stale `skiing-alpine` row in brand/ICON-MAP.csv was removed (skiing-field was already mapped). The live skiing and snowboarding ladder.yaml files already count toward skiing-field 40 and snowboarding-field 40; no change needed.

## Ladder Factory queue: items 45–64 (third pass, 4 Dec 2026)
Item 44 was already taken (illustration, added by the Coordinator), so this pass starts at 45. Chosen to give live skill ladders their field parents, fill thin families (Heritage, Language, Health & care, Food & farming, Arts) and meet high family demand.
45. **skiing-field** (field): parent of the ratified skiing skill ladder, which already counts toward its rung 40; a deep domain.
46. **snowboarding-field** (field): parent of the ratified snowboarding skill ladder, which already counts toward its rung 40.
47. **tailoring-and-sewing** (field): parent for the live sewing-basics; icon exists.
48. **early-childhood-and-childcare** (field): parent for the live babysitting (counts toward rung 20); Health & care; CDA credential anchors the middle.
49. **emergency-medical-services** (field): parent for the live first-aid; Health & care; EMR/EMT/paramedic licensure gives clean anchors.
50. **history** (field): Heritage & history has only family-history live; parent of oral-history and local-history.
51. **baking-and-pastry** (field): Food & farming breadth; parent of bread-baking; icon exists.
52. **gardening** (skill): first skill ladder under the live horticulture-and-gardening; what families start with.
53. **piano** (field, reference): the instrument reference ladder music-performance promised; map RCM, ABRSM and others side by side.
54. **technical-theater** (field): Arts; pairs with live theater-acting (lighting, sound, sets); strong youth on-ramp.
55. **french** (field, reference): third language reference after Mandarin and Spanish; CEFR, ACTFL, DELF/DALF side by side.
56. **american-sign-language** (field, reference): Language family; ASLPI/SLPI and ACTFL-style proficiency side by side; families ask for it.
57. **medicine** (field): Health & care; the career families ask about most; MD-track anchors at the top.
58. **veterinary-medicine** (field): Health & care; very high demand among young people; pet-care and animal skills feed it.
59. **physics** (field): completes the core sciences beside biology, chemistry and mathematics.
60. **web-development** (field): priority 1, AI-exposed, icon exists; builds on software-development.
61. **cybersecurity** (field): priority 1, strong youth on-ramp (CTFs, CyberPatriot), icon exists.
62. **data-science** (field): priority 1, AI-exposed, icon exists; parent of statistics-basics.
63. **welding** (field): second-wave trade with clean certification anchors (AWS); icon exists; parent of welding-basics.
64. **teaching** (field): parent of tutoring and teaching-a-skill; a universal on-ramp that feeds Leadership; icon exists.

Next candidates for the fourth pass: automotive-technology, 3d-fabrication, astronomy, earth-science-and-geology, archery, fishing, kayaking, canoeing, japanese, guitar, heritage-crafts, crop-farming, hunter education (no catalog row yet; add under shooting-sports or wilderness-skills).

**Icons for the Brand thread:** already have one or share a partner's: skiing-field (skiing), snowboarding-field (snowboarding), tailoring-and-sewing, early-childhood-and-childcare (shares babysitting; mapped), baking-and-pastry, gardening (shares horticulture-and-gardening; mapped), web-development, cybersecurity, data-science, welding, teaching. Need icons: emergency-medical-services, history, piano, technical-theater, french, american-sign-language, medicine, veterinary-medicine, physics.

## Fourth pass (4 Dec 2026): twelve families, Athletics split out

**Athletics split from Outdoors & movement (ruled by Jordan, 4 Dec 2026).** 26 rows moved to Athletics; the other 43 stay under the renamed **Outdoors** family. "& movement" was dropped because the movement-for-its-own-sake ladders (sports, fitness, skating, gymnastics) all left; what remains is about being and travelling outdoors, working the land and caring for animals.
- **Athletics (26):** fields skiing-field, snowboarding-field, cross-country-skiing, aquatics, climbing, cycling, running-and-athletics, fitness-and-strength, martial-arts, gymnastics, figure-skating, team-sports, tennis, golf, coaching; skills skiing, snowboarding, swimming, lifesaving, lifeguarding, rock-climbing-basics, terrain-park, mountain-biking, ice-skating, triathlon, strength-training. Rule used: a sport or athletic performance, judged on the body's skill, plus the skill ladders that sit under those fields.
- **Stay in Outdoors (43):** wilderness-skills, outdoor-leadership-and-guiding, backcountry-skiing, ski-patrol-and-mountain-rescue, mountaineering, paddlesports, sailing, seamanship-and-boating, fishing-and-angling, shooting-sports, equestrian, landscaping, forestry, conservation-and-natural-resources, animal-training-and-care, scuba-and-diving, and their skill ladders (camping, hiking, map-and-compass, rowing, water skiing, archery, horseback riding, avalanche-safety and the rest). Backcountry skiing, mountaineering and the water-craft ladders stay because travelling safely through wild terrain is the core of them; a reviewer may argue for rowing, archery and equestrian in Athletics.
- Dance stays in Arts; esports stays in Technology.
- Counts now: Trades & making 57, Technology 54, Arts 50, Outdoors 43, Language & communication 38, Sciences & math 36, Athletics 26, Business & money 26, Leadership & service 26, Heritage & history 21, Health & care 20, Food & farming 19 (416 rows).
- Icons: `icons/family-athletics.svg` (a medal) is new; `family-outdoors-and-movement.svg` became `family-outdoors.svg`, redrawn as a sunrise over a trail so the runner no longer suggests sport.

## Fifth pass (6 Dec 2026): sixteen families

**Four new categories (approved by Jordan, 6 Dec 2026).** Education, Hospitality & tourism, Transportation & logistics and Public safety & law were the largest career areas without a category of their own. They follow the national Career Clusters framework from Advance CTE as a coverage check, without copying its names or groupings. 38 rows moved:

- **Education (7):** teaching, early-childhood-and-childcare, library-science, and the skills tutoring, teaching-a-skill, disability-awareness, babysitting.
- **Hospitality & tourism (4):** hospitality-management, event-planning, tourism-recreation-and-sport-management, gaming-and-recreation-operations.
- **Transportation & logistics (8):** supply-chain-and-logistics, aviation-piloting, air-transport-operations, aviation-maintenance, postal-and-courier-services, and the skills ground-transportation-operations, flight-simulation, safe-driving.
- **Public safety & law (19):** firefighting, wildland-fire, law-enforcement, emergency-management, military-service, law, mediation, security-management, criminal-justice-and-corrections, emergency-communications, occupational-safety, and the skills osha-10, fire-extinguisher-use, home-escape-planning, mock-trial, know-your-rights, emergency-preparedness, personal-safety, search-and-rescue-basics.

**Kept where they were:** culinary-arts and baking-and-pastry stay in Food & farming, emergency-medical-services stays in Health & care, drone-operations and ground-school stay in Technology (ground-school's ladder counts toward RC Aviation only), seamanship and sailing stay in Outdoors, and fire-safety stays in Leadership & service with Family Life, the field its ladder counts toward. On the site a skill ladder shows under the first field ladder it counts toward, so ground-transportation-operations still shows under Occupational Safety until its ladder also counts toward a transportation field. The Trades & making split is held for a later pass.

**Fixed:** the fisheries-and-aquaculture row had an unquoted comma in its notes, which gave it 14 columns.

## Sixth pass (6 Dec 2026): Family & home

**New category (ruled by Jordan, 6 Dec 2026, unpaid callings 8c: A).** Family & home holds the callings of family life: parenting, caregiving, home education and the running of a home. It starts with one move: family-life (Family Life and Home Management) leaves Leadership & service. Its skills stay where they are (babysitting with Early Childhood in Education, budgeting in Business & money, home-repairs in Trades & making, fire-safety with Firefighting). The unpaid callings Jordan approved (all 50, `catalog/coverage/unpaid-callings.csv`) add Parenting, Becoming a Father, Becoming a Mother, Family Caregiving, Home Education and the other family rows here as they are drafted; they are queued in ops/QUEUE.md. New icon `icons/family-family-and-home.svg` (a house with a parent and child).

## Seventh pass (6 Dec 2026, first weekly refresh): Registered Apprenticeship

**Source.** The `apprenticeship` column now checks against the official 2020 List of Occupations Officially Recognized as Apprenticeable (DOL Office of Apprenticeship, Bulletin 2020-64, the spreadsheet attached to the bulletin on apprenticeship.gov; 1,207 distinct RAPIDS codes on 1,228 rows) and, for occupations added since, the bulletin itself (12 read this run). apprenticeship.gov's Occupation Finder is a JavaScript app and DOL publishes no newer full list, so the 185 occupation bulletins issued from March 2020 to November 2026 are listed in `coverage/apprenticeship-bulletins.csv` (number, date, title, link); a RAPIDS code is filled in only where this run opened the bulletin.

**catalog.csv, 93 rows changed.**
- 82 field rows go from `n` to `y`, each with one to three official titles and codes, chosen as the occupation the field's upper rungs lead into (for example automotive-technology: Automobile Mechanic, 0023; nursing: Nurse, Licensed Practical, 0837, and Registered Nurse Resident, 2074CB; software-development: Software Developer, 1129, Bulletin 2025-122). A field was left `n` when the only matches were side jobs (mentoring, parenting, leadership, management, emergency-management, architecture, 3d-fabrication, the instrument fields other than music-performance).
- 11 existing `y` rows were confirmed or corrected: every "RAPIDS code to confirm" is now filled; aviation-maintenance is 0005R (the 2020 list carries only the revised term); emergency-medical-services adds Emergency Medical Technician (0730); quality-and-inspection drops NDT (military only on the list) for Quality Control Technician (0462); telecommunications drops Installer Technician (an electrical training ALLIANCE title, not on the list); flooring-and-insulation drops Heat and Frost Insulator and Weatherization Installer and emergency-communications drops Emergency Medical Dispatcher, and dental-and-optical-technology drops Dental Ceramist (and folds Optical Laboratory Technician and Optician into Optician (Optical Goods), 0377), because none is on the 2020 list or in a bulletin found this run; metal-production drops Caster (Nonfer Metal), 0044, which the 2020 list no longer carries.
- Now 125 of 680 rows are `y`. Every RAPIDS code in the column is on the 2020 list or in a bulletin read this run (script check, no exceptions).

**coverage/apprenticeship-coverage.csv.** 54 rows added: 37 variant codes on the 2020 list that the older mirror lacked (status copied from the base code, note "variant of ..."), the five S to Z additions the README named as missing (Storage and Distribution Manager, Technical Sales Representative twice, Tradeshow Worker, Water Distribution Operator), and the 12 post-2020 occupations read this run. The 249 older rows whose code is not on the 2020 list keep their place and carry the note "not on the 2020 OA list". Status was not re-derived for rows whose planned ladder has since gone live (for example aviation-maintenance); that is next week's first job.

**Not done this run (fetch budget spent on the list):** the reference-standards rows marked `blocked`, Trail Life and American Heritage Girls titles, six-digit CIP gaps.

## Eighth pass (13 Dec 2026, weekly refresh): coverage brought up to date, six-digit CIP, newer apprenticeship bulletins

**Registered Apprenticeship.** The bulletin index (CSV export on apprenticeship.gov, 1,575 entries through 9 Dec 2026) lists no occupation bulletin after 2027-21 (18 Nov 2026), so `coverage/apprenticeship-bulletins.csv` gains no rows. This run opened 19 more occupation bulletins (2021-39 is an old .doc and was not read) and filled their RAPIDS codes in that file, with the catalog id each one points to.
- catalog.csv, 7 rows: technical-writing (Technical Writer, 3037), translation-and-interpreting (Interpreters and Translators, 3045CB), game-development (Game Designer, 3060), archives-and-records (Digital Archivist, 4005) and scuba-and-diving (Commercial Divers, 4029HY) go from `n` to `y`; animal-training-and-care adds Pet Groomer (4024HY) and diesel-and-heavy-equipment-mechanics adds Farm Equipment Mechanic and Technician (0187, already on the 2020 list). Graphic Designer (0010) and Watch Repairer (0616) are confirmed by their bulletins; Police Officer (0437) is confirmed as a code, but Bulletin 2025-118 gives O*NET-SOC 33-3051.00 while the coverage row carries 33-3051.01 (left unchanged; to check).
- coverage/apprenticeship-coverage.csv: 13 rows added (4 competency-based variants of existing codes: 0016CB, 0851CB, 1003CB, 2098CB; 9 occupations with no base code). The bulletin for Industrial Designer 0016CB gives O*NET-SOC 15-1231.00; it is copied as given and noted. Therapeutic Riding Instructor (3062CB, O*NET-SOC 29-1125.00, Bulletin 2024-08) gets no coverage row: it is a recreational therapist path, and no live or catalogued field leads there (equestrian covers the riding, not the therapy); a reviewer may propose one.

**Coverage files caught up with live ladders (last week's first job).** In the five career lists (O*NET, ESCO, apprenticeship, crafts, trade schools), every row whose `planned_ladder` or `new_ladder` is now a live ladder became `covered`, with that ladder first in `live_ladders` and `fit` `direct` (by the README's definition, it is the ladder that makes the career covered): 157 O*NET, 1,568 ESCO, 889 apprenticeship, 111 crafts and 86 trade-school rows. The README summary and `gaps.csv`/`GAPS.md` are recomputed with the same score (O*NET 3, trades 2, ESCO and apprenticeship 1): 56 ladders remain (52 catalogued, 4 new: food-processing, photonics-and-optics, veterinary-technology, court-reporting). The Factory's own per-ladder updates had put new ladders last in `live_ladders`; this pass leaves those rows as they are.

**Six-digit CIP.** The repo copy of CIP 2020 (`coverage/cip-coverage.csv`) was diffed against the official CIPCode2020.csv from NCES: all 2,325 six-digit codes and titles match. 161 catalog rows that carried only two-digit families now carry six-digit codes. Each `direct` code in `cip-coverage.csv` goes to the first ladder in its `ladders` list that is now live (that file's `live_ladder` column predates many ladders, so it was not used: Independent Review found it gave 40 codes to a broad ladder when a specific one now exists), family by family; a family with no such code keeps its two digits. Some broad fields carry long lists (teaching, biology, psychology); a reviewer may trim them to the core programs.

**Fixed.** Four rows (communication-studies, general-construction, glass-and-ceramics-production, youth-ministry) had unquoted commas in notes and parsed with 14 to 16 columns; their notes are now quoted.

**Reference standards.** The eight `blocked` rows were rechecked: CEFR, FCC amateur licences, NAR certification, OSHA Outreach (adds maritime and Disaster Site Worker) and Red Cross Lifeguarding opened; U.S. Ski & Snowboard and ABRSM home pages still refuse, so their rows now point to pages found by search (not opened); Common Core still shows a bot-verification page.

**gaps.csv** also counts the two new `planned` apprenticeship rows (3037 for technical-writing, 4029HY for scuba-and-diving).

**Queue.** C10 to C19 added to ops/QUEUE.md in gap-score order (catalogued, unreserved, no open branch). Items 1 to 3 untouched.

**Not done this run (fetch budget):** Trail Life and American Heritage Girls titles; the 12 reference-standard rows marked `not opened`; the other ~154 post-2020 bulletins without a RAPIDS code; catalog rows for the four new fields in GAPS.md. Found by review, pre-existing: duplicate ids `hospitality-management` and `search-and-rescue-basics` in catalog.csv, and 128 older CIP codes that disagree with the CIP map (next week's first job).

## Ninth pass (20 Dec 2026, weekly refresh): last week's fixes, 56 more apprenticeship codes, five new field rows

**Fixed first (found by last week's review).** The duplicate rows for `hospitality-management` and `search-and-rescue-basics` are gone (the fuller row stays). `special-needs-caregiving` was live with no catalog row and now has one. The older CIP codes that disagreed with `coverage/cip-coverage.csv` came from specialist ladders added after that map was made: the map now puts the specialist first and marks it `direct`, or lists it last where the program is only related (for example Entomology for Apiculture). Industrial Engineering (14.3501) and Engineering/Industrial Management (15.1501) leave quality-and-inspection, and Nail Technician (12.0410) moves from cosmetology to the new esthetics row. 185 CIP, 90 HECoS and 10 ISCED rows whose proposed ladder now has a catalog row now list it, first and `direct` except where it covers only part of the program (Funeral Service, for one, was still marked as having no ladder). Every six-digit code in catalog.csv now agrees with the map (script check). The `live_ladder` column in the CIP, HECoS and ISCED files is recomputed as the first live ladder in each row, and DEGREES.md is updated.

**Five new field rows.** food-processing, photonics-and-optics and veterinary-technology were in GAPS.md as "add a new field ladder". esthetics-and-nail-technology is the ladder Cosmetology's scope says is still to be drafted. regulatory-affairs-and-compliance takes five O*NET occupations (three had no named ladder; two were only partly covered by law). Each has a breadth row. Career rows that Cosmetology, Law and Quality and Inspection covered in name only are now `planned` under the new rows (16 ESCO, apprenticeship and trade rows, with veterinary nurse and veterinary technician). Wine maker, cider, cellar and malt master titles move from food processing to the live Fermentation and Brewing; malt kiln and germination operators stay with food processing, because they process grain. Court reporting (score 5) stays a proposal, since GAPS.md says ladders under 6 may be better handled by widening a neighbour. **For Brand:** none of the five has an icon yet. **For the Factory:** `field-interests.csv` and `field-traits.csv` rows come with each ladder, as usual.

**Still without a named ladder (5 O*NET occupations):** Coroners, Hearing Aid Specialists, Crossing Guards and Flaggers, Stone Cutters and Carvers, Cleaners of Vehicles and Equipment. Each is one narrow occupation; widening forensic-science, speech-language-pathology and similar may serve them better than new fields.

**Registered Apprenticeship.** The bulletin index (CSV export, entries through 17 Dec 2026) still lists no occupation bulletin after 2027-21. 56 more of the 185 occupation bulletins now have a RAPIDS code: 26 read in the bulletin, 30 matched by title to the Labor Department's lists of approved occupations for its Apprenticeship Incentive Funds (30 Oct 2026; five lists, linked below). The new `code_source` column says which. Independent Review found the lists often drop the CB or HY ending (seven of the 16 list codes then checked in the bulletin printed a different ending), so the other 30 are marked "not confirmed" and appear only in the bulletins file. Bulletins 2025-95 and 2025-124 refused the request.
- catalog.csv: 18 field rows go from `n` to `y` (web-development, artificial-intelligence, databases-and-data-engineering, digital-forensics, bioinformatics, computer-hardware-engineering, project-management, e-commerce, human-resources, insurance-and-risk, real-estate, marketing, food-and-beverage-service, golf, education-administration, health-informatics, occupational-safety, energy-systems); wildland-fire gains a second title.
- coverage/apprenticeship-coverage.csv: 19 rows added, all with codes read in the bulletin.
- Lists: https://www.apprenticeship.gov/sites/default/files/ + SI-Semiconductor-Nuclear-Energy-Infrastructure-Apprenticeship-Incentive-Fund-Occupation-List-2026.pdf, IT-Apprenticeship-Incentive-Fund-Occupation-List-2026.pdf, Shipbuilding-DIB-Apprenticeship-Incentive-Fund-Occupation-List-2026.pdf, Telecommunication-Apprenticeship-Incentive-Fund-WIA-Occupation-List-2026.pdf, Transportation-Automotive-Technician-Apprenticeship-Incentive-Fund-Occupation-List-2026.pdf. The manufacturing fund's list gives O*NET codes only and was not used.

**Six-digit CIP.** 67 rows that carried only two-digit families now carry 341 six-digit codes, and neuroscience has its five in place of a four-digit one, taken from the CIP map's `direct` rows where the ladder is listed first. 25 of those codes move from a broader ladder to a specialist that has since gone live (for example six ROTC programs from leadership to military-service). Ladders not yet live only took codes no other row held.

**Youth programs, titles only.** American Heritage Girls: the group's own store lists 97 badges; 90 catalog rows now name the matching ones (`AHG badge: ...`). Trail Life USA: 12 rows (`Trail Life badge: ...`). The Trail Life titles come from one troop's public page, because the official shop refused the request, and that page does not name the elective badges.

**Reference standards.** Opened: Royal Academy of Dance, USTA NTRP, USA Gymnastics, U.S. Figure Skating, Red Cross Learn-to-Swim, with addresses and levels corrected. The figure skating page does not name its test levels, so those stay unconfirmed. Of last week's blocked rows, none was tried again (three still refuse: U.S. Ski & Snowboard, ABRSM, Common Core). JLPT was refused this run. Still not opened: JLPT, TOPIK, Red Cross First Aid, AHA, NOLS, World Handicap System, PADI.

**Queue.** C28 to C37 added in gap-score order. Items 1 to 3 untouched.

**Next week's first jobs:** open the 30 bulletins whose code ending is not confirmed, then the 98 not yet opened; `coverage/isco-coverage.csv`, which was not refreshed as ladders went live; the seven unopened reference standards; Trail Life elective badges from an official page; long CIP lists on cultural-studies and philosophy-and-religious-studies may need trimming.

## Tenth pass (27 Dec 2026, weekly refresh): new occupation bulletins, 28 codes confirmed, queue refilled

**Registered Apprenticeship.** The bulletin index (CSV export, read 27 Dec 2026) lists five new National Occupational Framework bulletins dated 21 Dec 2026 (2027-30 to 2027-34): Computer Hardware Engineer (RAPIDS 3050), Licensed Practical Nurse/Licensed Vocational Nurse (0837), Industrial Engineer (2101), Logistician (2102) and Radiologic Technologist (1081). Each code and O*NET-SOC code was read in the bulletin. They are in `coverage/apprenticeship-bulletins.csv`; catalog.csv adds Industrial Engineer to industrial-engineering, Logistician to supply-chain-and-logistics and Radiologic Technologist to medical-imaging (hardware engineering and nursing already carry these numbers).

Of last week's 30 "not confirmed" codes, 28 bulletins were opened and read: 18 printed the same code as the incentive-fund lists, 10 printed an ending the lists dropped (4028CB, 3070CB, 3053CB, 3051CB, 3047CB, 3034CB, 3030CB, 2099CB, 2069CB, 2096HY). All 28 now have `code_source` = bulletin. Bulletins 2025-95 and 2025-124 refused the request again (403) and stay "not confirmed". `coverage/apprenticeship-coverage.csv` gains 30 rows (25 confirmed codes and 5 from the new bulletins that were not yet keys there); where the same RAPIDS number already had a row under another ending, the note says so. Three are marked `partial`: Repair Planner (O*NET 13-1032, insurance appraisal of vehicle damage) under automotive-technology, Quality Control Analyst under chemistry, Lightning Protection Technician under electrical-trade.

**Coverage caught up.** Rows whose planned ladder went live this week are `covered` (3 ESCO, 1 apprenticeship: Tank Setter now leads from chemical-engineering). GAPS.md and gaps.csv drop the 26 ladders written since 20 Dec: 14 remain (13 catalogued, plus court-reporting as a proposal). The README summary is recomputed: O*NET 1,002 of 1,016 covered, ESCO 3,022 of 3,043, apprenticeship 1,523 of 1,530, crafts and trade schools all covered.

**Queue.** C54 to C65 added in gap-score order (catalogued, unreserved, no open branch): technical-writing, wildland-fire, actuarial-science, digital-forensics, e-commerce, landscape-architecture, cultural-studies, linguistics, mediation, golf, oceanography, art-history. Not queued: `team-sports`, which ops/parallel-200/WAVE-2.md keeps as a broad row while single sports are drafted; its one ESCO career (professional athlete) could instead be mapped to the live sport ladders. Items 1 to 3 untouched; no other open item needed re-ranking.

**Reference standards.** TOPIK's home page opened (levels not readable without JavaScript); JLPT showed a maintenance page; AHA and NOLS refused (403). Not tried: Red Cross, USGA, PADI, and the three that refused last time (U.S. Ski & Snowboard, ABRSM, Common Core).

**Not done this run (fetch budget):** the 98 bulletins without a code (2027-21 Data Center Technician among them); `coverage/isco-coverage.csv` (needs the ESCO-to-ISCO mapping, which is not in the repo); Trail Life elective badges; the long CIP lists on cultural-studies and philosophy-and-religious-studies. After C65 the gap list is used up: next week should rank the remaining catalogued field rows by career openings.
