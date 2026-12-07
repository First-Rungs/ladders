# Ladder Factory queue

**Reserved for parallel drafting:** the ladder ids in `ops/parallel-200/` (wave one, 200, and wave two, 200 more) are claimed by ten parallel drafting threads. When this queue runs out and the Factory picks from the catalog, skip every id listed there.

`[~]` = claimed and in progress; skip it. The nightly batch takes the first unchecked (`[ ]`) item, drafts it, has it independently reviewed, and opens a pull request labelled Draft. Tick the item (and add the PR link) in the same pull request. Batch size (raised by the Coordinator, 4 Dec): up to three items per run, each drafted by its own subagent and each reviewed by a separate Independent Review subagent before merge. If the web research budget runs out mid-run, stop drafting, release unfinished claims (`[~]` back to `[ ]`), and log it.

1. [x] **Skiing and Snowboarding skill ladders → repo format.** Done 4 Dec by the Coordinator, with the site launch. Source: `ops/ratified/`. Ratified: change no can-do ID or wording; only restructure into `ladders/skiing/` and `ladders/snowboarding/` per PACKET.md. Update tools/check.mjs and the skill-ladder schema/tests so skill can-do IDs use the rung order number (`skiing-1-head-1`). No web research needed except re-checking links.
2. [x] **Reading → master level.** PR https://github.com/First-Rungs/ladders/pull/13 (passed independent review with fixes, 4 Dec; follow-up: add phonemic awareness and vocabulary can-dos, see docs/reviews/reading.md). Source: `ops/old-scale/reading-v0.1.md`. Old 100 = a strong AP English Literature student; decide the new placement from research (the Leadership precedent put its old top at 55–60) and say why. Keep the fluency rule. Ship `rescale-map.csv`.
3. [x] **Family History → master level.** PR https://github.com/First-Rungs/ladders/pull/14 (passed independent review with fixes, 4 Dec; follow-up: an oral history can-do at 100 or move the Columbia MA mapping, see docs/reviews/family-history.md). Source: `ops/old-scale/family-history-v0.1.md`. 100 at master level should reach toward the Genealogical Proof Standard at the level of BCG/ICAPGen credential portfolios (cited, never copied). Ship `rescale-map.csv`.
3a. [x] **Reading 1.1.0 (minor).** PR https://github.com/First-Rungs/ladders/pull/20 (passed independent review with fixes, 4 Dec; see docs/reviews/reading-1-1.md). Add can-dos for phonemic awareness and vocabulary at rungs 0–30 (National Reading Panel's five early-reading skills); suggested wording in docs/reviews/reading.md. New can-dos only, no ID changes; bump to 1.1.0 and log it in CHANGELOG.md.
3b. [x] **Family History 1.1.0 (minor).** PR https://github.com/First-Rungs/ladders/pull/21 (passed independent review with fixes, 4 Dec; see docs/reviews/family-history-1-1.md). The oral history strand stops at rung 80 while Columbia's MA in Oral History is mapped to 100: add an oral history can-do at 100 or move that mapping down; consider thickening the 60→100 step (see docs/reviews/family-history.md). New can-dos only, no ID changes.
4. [x] rc-aviation (field). PR https://github.com/First-Rungs/ladders/pull/25 (draft, passed independent review with fixes, 4 Dec; see docs/reviews/rc-aviation.md). RC Airplane Flying now counts toward rung 40 (1.0.1).
5. [x] rc-airplane-flying (skill). PR https://github.com/First-Rungs/ladders/pull/23 (draft, passed independent review with fixes, 4 Dec; counts toward rc-aviation 40 since 1.0.1, reconciled in the rc-aviation review).
6. [x] **mandarin-chinese** (field, reference: map HSK 3.0 / CEFR / ACTFL; no authored can-dos). PR https://github.com/First-Rungs/ladders/pull/24 (draft 0.1.0; independent review PASS WITH FIXES).
7. [x] culinary-arts (field). PR https://github.com/First-Rungs/ladders/pull/27 (draft 1.0.0; independent review PASS WITH FIXES)
8. [x] nutrition (field). PR https://github.com/First-Rungs/ladders/pull/28
9. [x] smoothie-making (skill; counts toward culinary-arts and nutrition). PR https://github.com/First-Rungs/ladders/pull/22
10. [x] writing (field). PR https://github.com/First-Rungs/ladders/pull/31 (draft; Independent Review PASS WITH FIXES).
11. [x] software-development (field). PR https://github.com/First-Rungs/ladders/pull/29 (draft; Independent Review PASS WITH FIXES)
12. [x] artificial-intelligence (field). PR https://github.com/First-Rungs/ladders/pull/30 (draft; Independent Review PASS WITH FIXES, see docs/reviews/artificial-intelligence.md)
13. [x] entrepreneurship (field). PR https://github.com/First-Rungs/ladders/pull/33 (draft; Independent Review PASS WITH FIXES, 4 Dec; ready to merge as Draft).
14. [x] personal-finance (field). PR https://github.com/First-Rungs/ladders/pull/41 (draft; Independent Review PASS WITH FIXES, 4 Dec, see docs/reviews/personal-finance.md; ready to merge as Draft).
15. [x] public-speaking (field). PR https://github.com/First-Rungs/ladders/pull/40 (draft; Independent Review PASS WITH FIXES, 4 Dec; ready to merge as Draft).
16. [x] first-aid (skill). PR https://github.com/First-Rungs/ladders/pull/35 (draft; Independent Review PASS WITH FIXES, 4 Dec; ready to merge as Draft).
17. [x] swimming (skill). PR https://github.com/First-Rungs/ladders/pull/36 (draft 1.0.0; Independent Review PASS WITH FIXES, see docs/reviews/swimming.md).
18. [x] wilderness-skills (field). PR https://github.com/First-Rungs/ladders/pull/46 (draft; Independent Review PASS WITH FIXES, 4 Dec; ready to merge as Draft).
19. [x] carpentry (field). PR https://github.com/First-Rungs/ladders/pull/44 (draft 1.0.0; Independent Review: PASS WITH FIXES, docs/reviews/carpentry.md)
20. [x] electrical-trade (field). PR https://github.com/First-Rungs/ladders/pull/43 (draft; passed independent review with fixes, 4 Dec; rungs 60-100 reworked 4 Dec to the licensed-fields ruling: master level at 100, journeyman license near 80; ready to merge as Draft)
21. [x] graphic-design (field). PR https://github.com/First-Rungs/ladders/pull/45 (draft; Independent Review PASS WITH FIXES)
22. [x] filmmaking (field). PR https://github.com/First-Rungs/ladders/pull/48 (draft 1.0.0; Independent Review: PASS WITH FIXES)
23. [x] robotics (field). PR https://github.com/First-Rungs/ladders/pull/47 (draft 1.0.0; Independent Review: PASS WITH FIXES)
24. [x] aquatics (field). PR https://github.com/First-Rungs/ladders/pull/55 (draft 1.0.0; Independent Review: PASS WITH FIXES)
25. [x] mathematics (field). Counting through master's-level proof; reuse Reading's calibration approach. PR https://github.com/First-Rungs/ladders/pull/54 (draft 1.0.0; Independent Review: PASS WITH FIXES)
26. [x] music-performance (field). PR https://github.com/First-Rungs/ladders/pull/58 (draft 1.0.0; Independent Review: PASS WITH FIXES). Any instrument or voice; instrument-specific reference ladders (piano, guitar) come later.
27. [x] theater-acting (field). PR https://github.com/First-Rungs/ladders/pull/56 (draft 1.0.0; Independent Review: PASS WITH FIXES, docs/reviews/theater-acting.md).
28. [x] dance (field). PR https://github.com/First-Rungs/ladders/pull/52 (draft 1.0.0; Independent Review: PASS WITH FIXES).
29. [x] biology (field). PR https://github.com/First-Rungs/ladders/pull/57 (draft 1.0.0; Independent Review PASS WITH FIXES)
30. [x] chemistry (field). PR https://github.com/First-Rungs/ladders/pull/53 (draft 1.0.0; Independent Review: PASS WITH FIXES (docs/reviews/chemistry.md))
31. [x] photography (field). PR https://github.com/First-Rungs/ladders/pull/51 (draft; Independent Review: PASS WITH FIXES).
32. [x] horticulture-and-gardening (field). PR https://github.com/First-Rungs/ladders/pull/66 (draft 1.0.0; Independent Review: PASS WITH FIXES (docs/reviews/horticulture-and-gardening.md)). Food & farming: first patch to master grower; gardening skill ladder can follow.
33. [x] nursing (field). PR https://github.com/First-Rungs/ladders/pull/67 (draft 1.0.0; Independent Review: PASS WITH FIXES (docs/reviews/nursing.md); rung 100 placement ruling open in FOR-JORDAN). Re-scaled to 2.0.0 (master level at 100, ruled 4 Dec), PR open.
34. [x] **spanish** (field, reference: ACTFL, CEFR, DELE/SIELE side by side; no authored can-dos). Second language reference after Mandarin. PR https://github.com/First-Rungs/ladders/pull/61 (draft 0.1.0; Independent Review: PASS WITH FIXES).
35. [x] babysitting (skill, authored with Red Cross and Safe Sitter courses mapped side by side). PR https://github.com/First-Rungs/ladders/pull/62 (draft 1.0.0; Independent Review: PASS WITH FIXES, docs/reviews/babysitting.md). Counts toward early-childhood-and-childcare 20; family-life listed under feeds.
36. [x] sewing-basics (skill). Shares the tailoring-and-sewing icon; hand and machine basics through a finished garment. PR #63 https://github.com/First-Rungs/ladders/pull/63
37. [x] map-and-compass (skill). Counts toward wilderness-skills (live). PR https://github.com/First-Rungs/ladders/pull/64 (draft 1.0.0; Independent Review: PASS WITH FIXES, docs/reviews/map-and-compass.md).
38. [x] oral-history (skill). PR https://github.com/First-Rungs/ladders/pull/65 (open, not merged). Counts toward family-history (live); interview, record, preserve.
39. [x] cycling (field). Riding a bike through racing, touring and coaching; bike-repair and mountain-biking skills hang off it. PR https://github.com/First-Rungs/ladders/pull/68 (draft 1.0.0; Independent Review: PASS WITH FIXES).
40. [x] climbing (field). Gym to multi-pitch and instructor level; belay and anchor checks are Safety Gates. PR https://github.com/First-Rungs/ladders/pull/73 (draft 1.0.0; Independent Review: PASS WITH FIXES, docs/reviews/climbing.md).
41. [x] outdoor-leadership-and-guiding (field). Builds on wilderness-skills and leadership (live); guide and instructor certifications anchor the top. PR https://github.com/First-Rungs/ladders/pull/74 (draft 1.0.0; Independent Review: PASS WITH FIXES, see docs/reviews/outdoor-leadership-and-guiding.md).
42. [x] debate-and-rhetoric (field). Builds on public-speaking (live); classroom argument to tournament and master's-level rhetoric. PR https://github.com/First-Rungs/ladders/pull/72 (draft 1.0.0; Independent Review: PASS WITH FIXES).
43. [x] chess (field, reference: map US Chess and FIDE ratings and titles; no authored can-dos). PR https://github.com/First-Rungs/ladders/pull/71 (draft 0.1.0; Independent Review PASS WITH FIXES, see docs/reviews/chess.md).
44. [x] illustration (field; catalog priority 1, added by the Coordinator's batch 4 Dec). PR https://github.com/First-Rungs/ladders/pull/59 (draft; Independent Review PASS WITH FIXES, see docs/reviews/illustration.md).
45. [x] skiing-field (field, display name "Alpine Skiing"). Parent of the ratified skiing skill ladder (counts toward rung 40); PSIA-AASI levels as credentials; shares the skiing icon. PR https://github.com/First-Rungs/ladders/pull/82 (draft; Independent Review PASS WITH FIXES, see docs/reviews/skiing-field.md)
46. [x] snowboarding-field (field). PR https://github.com/First-Rungs/ladders/pull/79 (draft; Independent Review PASS WITH FIXES, see docs/reviews/snowboarding-field.md). Parent of the ratified snowboarding skill ladder (counts toward rung 40); shares the snowboarding icon.
47. [x] tailoring-and-sewing (field). Parent for sewing-basics (live); icon exists. PR https://github.com/First-Rungs/ladders/pull/81 (draft 1.0.0; Independent Review: PASS WITH FIXES)
48. [x] early-childhood-and-childcare (field, Health & care). PR https://github.com/First-Rungs/ladders/pull/77 (draft 1.0.0; Independent Review: PASS WITH FIXES, sources verified by curl, NAEYC/CDC/Harvard unopenable and reworded out of can-dos). 1.1.0: master's-level practice at 100 (ruled 4 Dec), PR open. Parent for babysitting (counts toward rung 20); shares the babysitting icon.
49. [x] emergency-medical-services (field, Health & care). PR https://github.com/First-Rungs/ladders/pull/80 (draft; Independent Review PASS WITH FIXES). Parent for first-aid; EMR, EMT, paramedic anchors; no procedures taught (follow the nursing pattern). Re-scaled to 2.0.0 (master level at 100, ruled 4 Dec), PR open.
50. [x] history (field). Heritage & history; parent of oral-history and local-history. PR https://github.com/First-Rungs/ladders/pull/97 (draft 1.0.0; Independent Review: PASS WITH FIXES, docs/reviews/history.md). Follow-ups: Oral History's scope should name History rung 80; decide whether Oral History counts toward a History rung.
51. [x] baking-and-pastry (field, Food & farming). Parent of bread-baking. PR https://github.com/First-Rungs/ladders/pull/78 (draft 1.0.0; Independent Review PASS WITH FIXES).
52. [x] gardening (skill). PR https://github.com/First-Rungs/ladders/pull/76 (draft 1.0.0, four rungs, counts toward horticulture-and-gardening 30). Counts toward horticulture-and-gardening (live); shares its icon.
53. [x] piano (field, reference: RCM, ABRSM and other graded systems side by side; no authored can-dos). Under music-performance. PR https://github.com/First-Rungs/ladders/pull/101 (draft 0.1.0; Independent Review: PASS WITH FIXES, docs/reviews/piano.md).
54. [x] technical-theater (field). Lighting, sound, sets and stage management; pairs with theater-acting (live). PR https://github.com/First-Rungs/ladders/pull/102 (draft 1.0.0; Independent Review: PASS WITH FIXES, docs/reviews/technical-theater.md; Safety Gates at 25, 45, 55 wait on Jordan).
55. [x] french (field, reference: CEFR, ACTFL, DELF/DALF side by side; no authored can-dos). PR https://github.com/First-Rungs/ladders/pull/103 (draft 0.1.0; Independent Review: PASS WITH FIXES, docs/reviews/french.md).
56. [x] american-sign-language (field, reference: ASLPI/SLPI and ACTFL side by side; no authored can-dos). PR https://github.com/First-Rungs/ladders/pull/104 (draft 0.1.0; Independent Review: PASS WITH FIXES, docs/reviews/american-sign-language.md).
57. [x] medicine (field, Health & care). No procedures taught; licensure gates follow the nursing pattern. PR https://github.com/First-Rungs/ladders/pull/105 (draft 1.0.0; Independent Review: PASS WITH FIXES, docs/reviews/medicine.md; rung 100 placement ruling open in FOR-JORDAN).
58. [x] veterinary-medicine (field, Health & care). Pet care through DVM-depth practice. PR https://github.com/First-Rungs/ladders/pull/106 (draft 1.0.0; Independent Review: PASS WITH FIXES, docs/reviews/veterinary-medicine.md; rung 100 placement ruling open in FOR-JORDAN).
59. [x] physics (field). Completes the core sciences. PR https://github.com/First-Rungs/ladders/pull/110 (draft 1.0.0; Independent Review: PASS WITH FIXES, docs/reviews/physics.md; rung 35 Safety Gate waits on Jordan).
60. [x] web-development (field). Builds on software-development (live); icon exists. PR https://github.com/First-Rungs/ladders/pull/111 (draft 1.0.0; Independent Review: PASS WITH FIXES, docs/reviews/web-development.md; Safety Gate at 20, 40, 60 waits on Jordan).
60a. [x] **Web Development 1.1.0 (minor).** PR https://github.com/First-Rungs/ladders/pull/180 (draft 1.1.0; Independent Review: PASS WITH FIXES, docs/reviews/web-development-1-1.md). Independent Review follow-up 1: rewrite the senior can-dos that repeat Software Development's (all of 100; 90 mentoring and migration; 70 shipping and review; 60 full-stack) around web-specific work, or point to Software Development; also make 40 heart-1 a true heart can-do and retitle 50 away from "junior developer". Wording only, no ID changes; see docs/reviews/web-development.md.
61. [x] cybersecurity (field). CTFs and CyberPatriot at the bottom; icon exists; ethics and legal limits as Safety Gates. PR https://github.com/First-Rungs/ladders/pull/112 (draft 1.0.0; Independent Review: PASS WITH FIXES, docs/reviews/cybersecurity.md; testing-rule Safety Gate, shared with Artificial Intelligence rung 80, waits on Jordan).
62. [x] data-science (field). Live: Data Science and Analytics, merged in https://github.com/First-Rungs/ladders/pull/201 (ops/parallel-200 batch 08). Parent of statistics-basics; icon exists.
63. [x] welding (field). Live: Welding, merged in https://github.com/First-Rungs/ladders/pull/352 (ops/parallel-200 batch 09). AWS certifications anchor the trade; icon exists; Safety Gates for hot work.
64. [x] teaching (field). Live: Teaching and Tutoring, merged in https://github.com/First-Rungs/ladders/pull/254 (ops/parallel-200 batch 08). Parent of tutoring and teaching-a-skill; feeds Leadership; icon exists.
65. [x] machining (field, "Machining and CNC"; catalog priority 2, taken by the Ladder Factory when the queue ran out, 5 Dec). PR https://github.com/First-Rungs/ladders/pull/526 (draft 1.0.0; Independent Review: PASS WITH FIXES, docs/reviews/machining.md; Safety Gates at 25 and 35 wait on Jordan).
66. [x] aviation-maintenance (field, "Aviation Maintenance"; catalog priority 2, taken by the Ladder Factory when the queue ran out, 6 Dec). FAA A&P certificate anchors the licensed rungs (base license near 70–80, master-level practice at 100, per the licensed-fields ruling); icon exists. Draft 1.0.0; Independent Review: FIX AND RESUBMIT, then PASS, docs/reviews/aviation-maintenance.md; nine Safety Gates approved as written by Jordan, 6 Dec 2026 (option (a)).
67. [x] Ruled by Jordan, 7 Dec 2026, 2:08 AM: UI and UX are one ladder; `ux-design` renamed "UX and UI Design" with visual interface design can-dos in a minor version, no can-do IDs changed. PR https://github.com/First-Rungs/ladders/pull/803. **UI/UX scope question (from website review #563).** The reviewer of User Experience Design suggests combining UX and UI into one UI/UX field ladder, since designers now do both. Scope decision for Catalog & Taxonomy (and Jordan if it renames a live ladder); the review's one removal is applied in PR https://github.com/First-Rungs/ladders/pull/625.

Items 4–23 come from the catalog's first pass; items 24–43 from the second pass (4 Dec); items 45–64 from the third pass (4 Dec) (`catalog/NOTES.md` gives the reason for each). The weekly catalog refresh may reorder them.

## Unpaid callings (approved by Jordan 6 Dec 2026: build all 50, in this order)

From `catalog/coverage/unpaid-callings.csv` (rank order). For every adult calling, 100 is a master practitioner who trains others, at any age (ruling 8b; ops/PACKET.md). Family rows go in the Family & home category. A new id needs its catalog row (and breadth and interest-profile rows for fields) in a separate small PR before drafting. `existing` rows: check the live ladder covers the calling and log it; `broaden` rows: a minor version of the existing ladder.

U1. [x] parenting (field, Family & home). Parenting. Catalog row PR https://github.com/First-Rungs/ladders/pull/761; ladder PR https://github.com/First-Rungs/ladders/pull/762 (draft 1.0.0; Independent Review: PASS, docs/reviews/parenting.md; four new Safety Gates and a first-job ruling wait on Jordan).
U2. [x] family-caregiving (field, Family & home). Family Caregiving. Ladder PR https://github.com/First-Rungs/ladders/pull/767 (draft 1.0.0; Independent Review: PASS WITH FIXES, docs/reviews/family-caregiving.md; seven new Safety Gates wait on Jordan).
U3. [x] mentoring (field, Leadership & service). Mentoring. Ladder PR https://github.com/First-Rungs/ladders/pull/768 (draft 1.0.0; Independent Review: PASS WITH FIXES, docs/reviews/mentoring.md; four new Safety Gates wait on Jordan).
U4. [x] home-education (field, Family & home). Home Education. Ladder PR https://github.com/First-Rungs/ladders/pull/769 (draft 1.0.0; Independent Review: PASS WITH FIXES, docs/reviews/home-education.md; two new Safety Gates wait on Jordan).
U5. [x] religious-ministry (field, Leadership & service; broaden: religious-ministry). Faith Leadership and Ministry. Ladder PR https://github.com/First-Rungs/ladders/pull/790 (draft 1.0.0; Independent Review: PASS WITH FIXES, docs/reviews/religious-ministry.md; five new Safety Gates wait on Jordan).
U6. [x] family-life (field, Family & home; existing: family-life). Family Life and Home Management. Checked 6 Dec by the Ladder Factory: the live ladder (draft 1.0.0) already covers homemaking from rung 0 to master-level family and consumer sciences practice, with teaching and leading family programs at 70 to 100, so it meets ruling 8b; nothing to draft. The research note's plainer public name ("Homemaking and Family Life") would rename a live ladder and is left for Catalog & Taxonomy to raise if wanted.
U7. [x] coaching (field, Athletics; broaden: coaching). Coaching. Ladder PR https://github.com/First-Rungs/ladders/pull/791 (draft 1.0.0; Independent Review: PASS WITH FIXES, docs/reviews/coaching.md; five new Safety Gates wait on Jordan).
U8. [x] becoming-a-father (skill, Family & home). Fatherhood. Catalog row PR https://github.com/First-Rungs/ladders/pull/793; ladder PR https://github.com/First-Rungs/ladders/pull/794 (draft 1.0.0; Independent Review: PASS WITH FIXES, docs/reviews/becoming-a-father.md; one new Safety Gate waits on Jordan).
U9. [x] becoming-a-mother (skill, Family & home). Motherhood. Catalog row and ladder PR https://github.com/First-Rungs/ladders/pull/808 (draft 1.0.0, 5 rungs, 28 can-dos; sister of Fatherhood; Independent Review: PASS WITH FIXES, docs/reviews/becoming-a-mother.md; two gates follow Fatherhood's held decision, in FOR-JORDAN).
U10. [x] youth-group-leadership (skill, Leadership & service). Youth Group Leadership. Catalog row and ladder PR https://github.com/First-Rungs/ladders/pull/809 (draft 1.0.0, 5 rungs, 22 can-dos; counts toward Leadership 40 and 55; Independent Review: PASS WITH FIXES, docs/reviews/youth-group-leadership.md; two new Safety Gates (adult group leader, overnight trips) wait on Jordan).
U11. [ ] firefighting (field, Leadership & service; broaden: firefighting). Firefighting.
U12. [ ] foster-and-adoptive-parenting (skill, Family & home). Foster, Adoptive and Kinship Parenting.
U13. [ ] dementia-caregiving (skill, Family & home). Dementia Caregiving.
U14. [ ] special-needs-caregiving (skill, Family & home). Caring for a Child with Special Health Care Needs.
U15. [ ] religious-education-teaching (skill, Leadership & service). Religious Education Teaching.
U16. [ ] cert (skill, Leadership & service). Community Emergency Response (CERT).
U17. [ ] search-and-rescue (field, Outdoors). Search and Rescue.
U18. [ ] emergency-radio-communications (skill, Technology). Emergency Radio Communications.
U19. [ ] disaster-relief-volunteering (skill, Leadership & service). Disaster Relief Volunteering.
U20. [ ] emergency-medical-services (field, Health & care; existing: emergency-medical-services). Emergency Medical Services.
U21. [ ] casa-advocacy (skill, Leadership & service). Court Advocacy for Children (CASA).
U22. [ ] hospice-volunteering (skill, Health & care). Hospice and End-of-Life Volunteering.
U23. [ ] crisis-line-volunteering (skill, Health & care). Crisis Line Volunteering.
U24. [ ] election-work (skill, Leadership & service). Election Work.
U25. [ ] board-service (skill, Leadership & service). Board Service.
U26. [ ] school-and-parent-group-leadership (skill, Leadership & service). School and Parent Group Leadership.
U27. [ ] fundraising (skill, Business & money). Fundraising.
U28. [ ] food-security-volunteering (skill, Food & farming). Food Bank and Meal Service.
U29. [ ] pastoral-care-and-chaplaincy (skill, Health & care). Pastoral Care and Volunteer Chaplaincy.
U30. [x] worship-music-leadership (skill, Arts). Worship Music Leadership. Ladder PR https://github.com/First-Rungs/ladders/pull/800 (draft 1.0.0; Callings B; no new Safety Gate).
U31. [x] youth-ministry (skill, Leadership & service). Youth Ministry. Ladder PR https://github.com/First-Rungs/ladders/pull/810 (draft 1.0.0; Callings B; no new Safety Gate).
U32. [ ] interfaith-service (skill, Leadership & service). Interfaith Cooperation.
U33. [ ] co-op-teaching (skill, Family & home). Co-op Teaching.
U34. [x] tutoring (skill, Leadership & service; existing: tutoring). Tutoring. Checked 7 Dec by Callings B: the live skill ladder covers volunteer tutoring, and training other tutors sits in Teaching and Tutoring (which it counts toward and feeds). Patch 1.0.1 adds Reading Partners as a literacy tutoring anchor. PR https://github.com/First-Rungs/ladders/pull/869.
U35. [ ] grandparenting (skill, Family & home). Grandparenting and Kinship Care.
U36. [ ] partnership-and-marriage (skill, Family & home). Partnership and Marriage.
U37. [ ] citizen-science (skill, Sciences & math). Citizen Science.
U38. [ ] trail-stewardship (skill, Outdoors). Trail and Park Stewardship.
U39. [x] horticulture-and-gardening (field, Food & farming; existing: horticulture-and-gardening). Horticulture and Gardening (Master Gardener). Checked 7 Dec by Callings B: the live field ladder (draft 1.0.1) already anchors Extension Master Gardener certification at rung 60 and Junior Master Gardener at 30, and its rungs 90 and 100 cover training volunteers and teaching the public, so it meets ruling 8b; nothing to draft. PR https://github.com/First-Rungs/ladders/pull/837.
U40. [ ] docent-and-interpretation (skill, Heritage & history). Docent and Interpretive Guiding.
U41. [ ] animal-shelter-volunteering (skill, Outdoors). Animal Shelter Volunteering.
U42. [ ] sports-officiating (skill, Athletics; existing: sports-officiating). Sports Officiating.
U43. [x] community-volunteering (skill, Leadership & service; existing: community-volunteering). Community Volunteering. Checked 7 Dec by Callings B: the live skill ladder (draft 1.0.0) covers volunteering from helping beside a parent to leading a few newer volunteers; it is the general on-ramp, and training others sits in Leadership and the specific calling ladders; nothing to draft. PR https://github.com/First-Rungs/ladders/pull/838.
U44. [ ] service-club-leadership (skill, Leadership & service). Service Club Leadership.
U45. [ ] habitat-building (skill, Trades & making). Home Building for Others.
U46. [ ] charitable-giving (skill, Business & money). Charitable Giving and Philanthropy.
U47. [ ] community-organizing (skill, Leadership & service). Community Organizing and Advocacy.
U48. [ ] emergency-preparedness (skill, Leadership & service; existing: emergency-preparedness). Emergency Preparedness.
U49. [ ] budgeting (skill, Business & money; existing: budgeting). Budgeting.
U50. [ ] civil-air-patrol-service (skill, Technology). Civil Air Patrol Service.

## Career gaps (from docs/coverage/career-gaps.md, 6 Dec 2026)

Field ladders that would take the most careers off the "No ladder yet" list on /careers/, ranked by yearly openings (BLS). Approved by Jordan as a block on 7 Dec 2026 ("Do all of this right now"); built by the career gaps stream, branch prefix `gaps/`. Items marked "new" need a catalog row (and breadth and interest-profile rows) in a separate small PR first. Ladders reserved in ops/parallel-200 wave three are not repeated here.

G1. [x] food-and-beverage-service (field, new). Food and Beverage Service: 5 careers, about 1,501,700 openings a year; most yearly openings of any gap (fast food and counter workers, waiters, hosts); needs a catalog row first, or Catalog & Taxonomy widens hospitality-management instead. PR #802.
G2. [x] supply-chain-and-logistics (field). Supply Chain and Logistics: 21 careers, about 1,019,800 openings a year; the most careers of any gap, from stockers and freight movers to logisticians and supply chain managers. PR #828.
G3. [ ] retail-and-customer-service (field). Retail and Customer Service: 3 careers, about 827,200 openings a year; cashiers and customer service representatives, two of the largest first jobs.
G4. [x] office-administration (field). Office Administration: 13 careers, about 629,600 openings a year; receptionists, general office clerks and administrative assistants. PR #834.
G5. [ ] ground-transportation-operations (field, new). Ground Transportation Operations: 8 careers, about 507,600 openings a year; truck, bus, delivery and shuttle drivers; live only as a skill ladder, so Catalog & Taxonomy first decides: promote it or add a field parent with a new id.
G6. [ ] manufacturing-technology (field). Manufacturing Technology: 18 careers, about 233,600 openings a year; team assemblers, production workers and machine operators across the production group.
G7. [ ] medical-assisting (field). Medical Assisting: 2 careers, about 127,700 openings a year; medical assistants and phlebotomists, a common first job in health care.
G8. [ ] heavy-equipment-operation (field). Heavy Equipment Operation: 10 careers, about 126,500 openings a year; operating engineers, industrial truck operators, crane and paving equipment operators.
G9. [ ] human-resources (field). Human Resources: 9 careers, about 118,000 openings a year; HR specialists and managers, labor relations and compensation work.
G10. [ ] hospitality-management (field). Hospitality and Food Service Management: 5 careers, about 56,000 openings a year; lodging and hotel desk work, concierges and passenger attendants.
G11. [ ] pharmacy (field). Pharmacy: 2 careers, about 49,800 openings a year; pharmacy technicians and aides.
G12. [ ] painting-and-finishing (field). Painting and Finishing (trade): 5 careers, about 41,800 openings a year; construction painters and coating and spraying operators.
G13. [ ] insurance-and-risk (field). Insurance and Risk: 2 careers, about 38,400 openings a year; claims adjusters and insurance claims clerks.
G14. [ ] real-estate (field). Real Estate: 1 career, about 36,900 openings a year; property, real estate and community association managers.
G15. [ ] physical-therapy-and-rehabilitation (field). Physical and Occupational Therapy: 6 careers, about 35,000 openings a year; physical and occupational therapy assistants and aides, recreational therapists.

## Protocol work

1. [~] **The First Rungs app, a minimal reference app (parent and mentor sides):** spec docs/FAMILY-APP.md, learner record and parent checks docs/LEARNER-RECORD.md (Jordan, 5 Dec). Jordan ruled 6 Dec that it is a minimal reference app: it shows the protocols working end to end and leaves everything else to apps built on First Rungs (docs/FAMILY-APP.md section 1). Order of work in docs/FAMILY-APP.md section 10. Claimed by the app thread.
   - Next for the app (from Independent Review, docs/reviews/app-web.md), QR codes; Climb Cards from the app; the optional lock; rung track on the Child screen and highest rung on Children cards; pick can-dos when asking a mentor; withdraw, extend and expire requests; merge asks which nickname to keep and sets aside differing copies; rescale_map migration; share protocol code with the Climb Card viewer; privacy notice draft.
1. [ ] **Mentor Checks v0.2:** bind checks to the family app key (Jordan ruled 4 Dec); align records with Open Badges 3.0 / W3C VC 2.0. Direction in docs/MENTOR-CHECKS.md section 17.
1. [ ] **Video buttons and the interview prompt on ladder and career pages (Jordan, 7 Dec 2026). Blocked on: the First Rungs YouTube channel, the First Rungs Kit account, and legal review of the sign-up for children and teens.** Do not start until all three are done. Rename "I want this ladder" to "I want a video for this ladder" and "I want this career" to "I want a video for this career"; career pages with no ladder keep a ladder request, worded "I want a ladder for this career". Keep the existing request counts, with a new kind `video`. Add the prompt "Does your child want to interview an expert in [field or career] on camera? Apply here.", opening the held parent sign-up (`VIDEO_SIGNUP_OPEN`): age band, what the child would ask, parent's email, unticked newsletter box, no child's name, photo or contact details. Each page names the interviewer ages in the prompt and offers only its two bands: field ladder pages and their skill ladders 8 to 12, general career pages 11 to 14, specialized career pages 15 to 18 (specialized = BLS typical entry-level education of a bachelor's degree or higher, or a required license; depends on the BLS education column being restored). Plan in docs/VIDEOS.md.
