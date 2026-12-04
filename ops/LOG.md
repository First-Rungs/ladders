# Operations log (newest first)

## Fri 4 Dec 2026 — Coordinator: calibration pass, branch site/calibration, PR open, not merged
- New `npm run calibration` (tools/calibration.mjs, report only, with tests) lists credentials placed at different rungs on different ladders (skill ladders by their counts_toward rung). 5 cross-ladder findings: ServSafe Food Handler aligned (dropped as a Smoothie Making credential); AP CSP and AP CSA on Artificial Intelligence, Scholastic on Reading, and Sportsman class on RC Airplane Flying annotated with Calibration notes. Patch bumps, no can-do changes. Write-up: docs/reviews/calibration-2026-12-04.md. Web use: none.
- Independent Review: PASS WITH FIXES (docs/reviews/calibration-tool.md). Fixed a false merge (a URL shared across ladders, or a bare home page, joined different credentials; Scholastic no longer grouped) and the placement pick; 4 tests added. AP CSA removed as an Artificial Intelligence credential (Java, no machine learning, shows none of rung 40) and moved to ways to learn, rather than annotated. Web use: 2 searches, 2 fetches (artandwriting.org fetch not answered).

## Fri 4 Dec 2026 — Ladder Factory: Public Speaking 1.0.0 (field ladder), PR #40 open, not merged (reviewed: PASS WITH FIXES)
- Drafted Public Speaking at master level: 11 rungs, 59 can-dos; 100 = invited keynote booked again, high-stakes moderating, public debate with an audience vote, coaching speakers to their own results, with master's-level rhetorical critique. Common Core speaking and listening 0 to 50, 4-H demonstration 30, Public Speaking and Communication merit badges 40, NSDA events 50, first college course 60, Toastmasters Pathways 40 to 60 and DTM 80, NSA CSP past 100. Leadership and Writing listed as siblings, no repeated can-dos. Existing icon reused; dossier at docs/dossiers/public-speaking.md. Checks, tests and site build pass. Independent Review: PASS WITH FIXES (docs/reviews/public-speaking.md): rung 100 trimmed to 5 can-dos (public debate stays at 80), NSDA Honor Society degrees moved to a note only, rung 50 debate can-do corrected against NSDA's events guide; 58 can-dos. Web use: 9 searches, 17 fetches, curl link checks.

## Fri 4 Dec 2026 — Ladder Factory: Swimming 1.0.0, PR #36 open (reviewed, PASS WITH FIXES), not merged
- Drafted the Swimming skill ladder (five rungs, 30 can-dos: Water Comfort, Water Competent, Deep-Water Swimmer, Strong Strokes, Lifeguard-Ready; counts toward aquatics 30). Anchors: Red Cross water competency (rung 2), Scouting America swimmer test (rung 3), Swimming merit badge and Red Cross Levels 5–6 / YMCA Stages Five–Six (rung 4), Red Cross Lifeguarding swimming evaluation (rung 5). Safety on every rung (never alone; deep and open water only with a lifeguard or qualified adult; reach or throw, never go); water-skill mentor checks by a certified instructor or lifeguard. Safety Gate added to ops/FOR-JORDAN.md. Dossier docs/dossiers/swimming.md; existing icon. Checks, tests and site build pass. Independent Review: PASS WITH FIXES (docs/reviews/swimming.md). Web use: 8 searches, 9 fetches, plus curl link checks (scouting.org and ymca.org answer 403 to scripts).

## Fri 4 Dec 2026 — Ladder Factory: First Aid 1.0.0 (skill), PR #35 open, not merged
- Drafted the First Aid skill ladder: four rungs (Call for Help, Everyday First Aid, Certified First Aid, CPR and AED, Wilderness First Aid), 21 can-dos. Can-dos describe what a learner can do and point to the certifying course for the how; mentor checks at rungs 3 and 4 defer to the certifying instructor. Grounded in Nemours KidsHealth (911), Scouting America First Aid merit badge and First Class rank, Red Cross and AHA (Heartsaver, BLS, Hands-Only CPR, CPR in Schools), NOLS and WMA Wilderness First Aid; cited, never copied. Merit badge proposed at rung 2, BLS crosswalked to rung 3 only with a first aid certificate. Safety Gates added to ops/FOR-JORDAN.md. counts_toward empty until Wilderness Skills lands. Existing icon reused; dossier at docs/dossiers/first-aid.md. Checks, tests and site build pass. Independent Review: PASS WITH FIXES (docs/reviews/first-aid.md): KidsHealth now cited at its original URL, WMA minimum student age noted, dossier CPR-prerequisite claim corrected; Safety Gate kept in FOR-JORDAN.md through the main merge. Web use: 12 searches, 14 fetches, curl link checks.

## Fri 4 Dec 2026 — Ladder Factory: Culinary Arts 1.0.0 (field ladder), PR #27 open, not merged
- Drafted at master level: 100 = a highly capable professional cook ready to be a sous chef (ACF Certified Sous Chef, ACFEF Sous Chef apprenticeship). Twelve rungs (0–100 by tens plus 15, the knife and heat Safety Gate), 62 can-dos. 4-H Cooking at 10–30, Cooking merit badge at 40, ServSafe Food Handler at 40 (moved from 50 in review), ProStart at 50, ACF CFC at 60, CC and the CIA AOS at 70, ServSafe Manager at 80, a completed registered cook apprenticeship at 90. Smoothie Making's counts_toward (rung 10) fits. Safety entries for blender, knife, stove, camp stove, hot oil and commercial power equipment (federal youth-labor rules). Dossier at docs/dossiers/culinary-arts.md; icon reused. Checks, tests and site build pass. Independent Review: PASS WITH FIXES (docs/reviews/culinary-arts.md): version set to 1.0.0, Food Handler moved to 40, allergen safety added at 40, rung 15 Safety Gate added to FOR-JORDAN.md. Web use: 9 searches, 13 fetches, plus curl link checks (Open Library and several .gov/.org pages refuse or drop bot requests; IDs came from Open Library's API).

## Fri 4 Dec 2026 — Ladder Factory: Artificial Intelligence 1.0.0, PR #30 open, not merged
- Drafted the Artificial Intelligence field ladder (11 rungs, 46 can-dos; 100 = master's-depth ML practitioner who builds, evaluates and deploys AI responsibly). Low rungs from AI4K12 Five Big Ideas, CSTA/AI4K12 priorities and 2026 CSTA standards; using-AI-wisely strand from rung 0 (UNESCO); top from CMU and UMD master's curricula and NIST AI RMF. Safety Gates at 0, 10 (parent-set-up chatbot use) and 80 (red-teaming only with written permission). Dossier at docs/dossiers/artificial-intelligence.md; existing icon. Checks, tests, site build and link check pass. Independent Review: PASS WITH FIXES (docs/reviews/artificial-intelligence.md). Web use: 9 searches, 12 fetches, plus curl link checks.

## Fri 4 Dec 2026 — Ladder Factory: Software Development 1.0.0, PR #29 open, not merged
- Drafted the Software Development field ladder (rungs 0 to 100 by 10, 55 can-dos; 100 = senior software engineer who ships, maintains and leads; open source strand at 30, 50, 70, 80; security, privacy and ethics in every heart facet). Existing icon reused. Dossier at docs/dossiers/software-development.md. One Safety Gate (public open source at 50) added to ops/FOR-JORDAN.md. Checks, tests and site build pass. Independent Review: PASS WITH FIXES (docs/reviews/software-development.md; tightened the rung 50 safety text and gate to keep contact with strangers on public channels, fixed 60 heart-2's mentor check, clarified the apprenticeship note; secure coding stays at 60). Web use: 13 searches, 17 fetches (ACM Code of Ethics refused; not cited), plus curl link checks (scouting.org answers 403 to bots).

## Fri 4 Dec 2026 — Ladder Factory: Nutrition and Dietetics 1.0.0, PR #28 open, not merged
- Drafted the Nutrition and Dietetics field ladder (11 rungs, 48 can-dos; 100 = new RDN with a graduate degree; ACEND didactic knowledge at 80, supervised practice at 90; Cooking merit badge at 40; no weight, calorie or body-size goals; Safety notes at 20, 40, 70, 90, 100). Dossier at docs/dossiers/nutrition.md, existing icon reused. Checks, tests and site build pass; ACEND, Scouting and FoodSafety.gov pages refuse scripted link checks but load in a browser. Independent Review: PASS WITH FIXES (docs/reviews/nutrition.md): NDTR moved to 70, two diet-culture books dropped from ways to learn, PACKET.md credit example now says First Rungs. Web use: 4 searches, 13 fetches, plus curl link checks.

## Fri 4 Dec 2026 — Ladder Factory: Writing 1.0.0, PR #31 open, not merged
- Drafted the Writing field ladder (11 rungs, 0 to 100 by tens, 60 can-dos; 100 = MFA-level craft or a working writer and editor with published work in more than one form). End-of-high-school standards at about 50; AP English Language and first-year composition at 60; Poynter ACES editing certificates at 70, 80 and 90. Reading listed as builds_on; literary-analysis essays left to Reading. Existing icon reused. Dossier at docs/dossiers/writing.md. Checks, tests and site build pass. Independent Review: PASS WITH FIXES (docs/reviews/writing.md; rung 100 trimmed to a credible 24-year-old master, Editors Canada five-year advice corrected). Web use: 9 searches, 13 fetches, curl link checks.

## Fri 4 Dec 2026 — Ladder Factory: RC Aviation 1.0.0 (field), PR open, not merged
- RC Aviation drafted at master level: 11 rungs, 51 can-dos across design, building, flying and teaching; pattern classes and LSF levels mapped 50 to 90, TRUST at 20, Part 107 at 60; eight Safety Gates; dossier at docs/dossiers/rc-aviation.md. Checks, tests and site build pass; link check flags faa.gov, aiaa.org and cia.fai.org (bots refused, 403). Independent Review: PASS WITH FIXES (docs/reviews/rc-aviation.md; LSF Level I moved to 40; RC Airplane Flying 1.0.1 now counts toward rung 40). Web use: 13 searches, 17 fetches.

## Fri 4 Dec 2026 — Opportunity Research: Leadership article, PR #32
- First article: articles/leadership.md (what reaching Leadership 100 opens up: six management jobs with May 2025 pay and 2025–35 growth, first-line supervisor paths, degrees, how AI is changing the first rungs), three charts (CSV + spec + SVG, drawn by tools/article-charts.mjs), and /ladders/<id>/opportunities/ pages in site/build.mjs linked from the ladder page. Independent Review: PASS WITH FIXES (docs/reviews/leadership-article.md; every number checked against BLS, NCES, MLR and Deming 2017). Web use: about 8 searches, 15 fetches (plus the reviewer's own). Next article: Reading.

## Fri 4 Dec 2026 — Ladder Factory: Entrepreneurship 1.0.0, PR #33 open, not merged
- Drafted the Entrepreneurship field ladder (12 rungs: 0–100 plus 55 "Makes it real"; 63 can-dos; reuses icons/entrepreneurship.svg), dossier at docs/dossiers/entrepreneurship.md, Safety Gate added to ops/FOR-JORDAN.md. Checks, tests and site build pass. Independent Review: PASS WITH FIXES (docs/reviews/entrepreneurship.md). Web use: 13 searches, 15 fetches (fasttrac.org and realworldlearning.org not reachable), curl link checks.

## Fri 4 Dec 2026 — Ladder Factory: Mandarin Chinese 0.1.0 (first reference ladder), PR #24 open, not merged
- Mapped HSK 3.0 (nine levels), CEFR (A1 to C2) and ACTFL 2024 (Novice Low to Distinguished) side by side onto 0 to 100; no can-dos; level names linked, no descriptor text. ACTFL is the spine (Distinguished = 100); CEFR placed through ACTFL's official one-way crosswalk (speaking/writing column); HSK placement is First Rungs' judgment (no official link exists). Eleven rung pages, dossier at docs/dossiers/mandarin-chinese.md, icon reused. Schema, check 8, template and site now take `external_standard` as a list (ruling 4 of 4 Dec); reference rung-page format proposed in FOR-JORDAN.md. Checks, tests and site build pass; link check passes except coe.int (403 to bots). Independent Review: PASS WITH FIXES (docs/reviews/mandarin-chinese.md). Web use: 6 searches, 8 fetches, plus curl link checks.

## Fri 4 Dec 2026 — Ladder Factory: RC Airplane Flying 1.0.0, PR open, not merged
- Drafted the RC Airplane Flying skill ladder (five rungs, 25 can-dos; shares the rc-aviation icon; counts toward rc-aviation 30, drafted in parallel). Dossier at docs/dossiers/rc-airplane-flying.md. Checks, tests and site build pass; FAA links answer 403 to linkcheck but load in a browser. Independent Review: PASS WITH FIXES (docs/reviews/rc-airplane-flying.md; version set to 1.0.0 per PACKET). Web use: 7 searches, 8 fetches, plus curl link checks.

## Fri 4 Dec 2026 — Ladder Factory: Family History 1.1.0, PR #21 open, not merged
- Three new can-dos (61 to 64): 100 head-2 (oral histories interpreted as evidence; Columbia OHMA mapping kept at 100), 70 head-2 (family story tested against records), 90 hands-4 (interview in the region's language, indexed; Safety entry). No ID or wording changes. Checks, tests and site build pass. Independent Review: PASS WITH FIXES (docs/reviews/family-history-1-1.md). Web use: 1 fetch, 3 lookups/link checks.

## Fri 4 Dec 2026 — Ladder Factory: Reading 1.1.0 (minor), PR open, not merged
- Added four new can-dos so rungs 0–30 cover all five National Reading Panel components: rhyme at 0 (reading-00-head-2), phonemic segmenting and blending by ear at 10 (reading-10-hands-2, not a fluency can-do), new words heard at 10 (reading-10-heart-2), meaning from the sentence at 20 (reading-20-head-3; rung 30 was full at six). No ID or wording changes. Checks, tests and site build pass. Independent Review: PASS WITH FIXES (docs/reviews/software-development.md; tightened the rung 50 safety text and gate to keep contact with strangers on public channels, fixed 60 heart-2's mentor check, clarified the apprenticeship note; secure coding stays at 60). Web use: 2 fetches, link checks.

## Fri 4 Dec 2026 — Ladder Factory: smoothie-making
- Drafted Smoothie Making 1.0.0 (skill, 4 rungs, 19 can-dos; counts toward culinary-arts 10 and nutrition 10, proposals pending those parallel drafts), dossier, existing icon. Checks, tests and site build pass. Independent Review: PASS WITH FIXES (docs/reviews/smoothie-making.md); Safety Gate added to ops/FOR-JORDAN.md. Web use: 9 searches, 12 fetches.

## Fri 4 Dec 2026 — Brand: icons batch 2 + VOICE.md
- Drew 25 icons: the eleven field-family icons (icons/family-<slug>.svg) and 14 ladder icons (rc-aircraft-building, drone-operations, teaching, plumbing, welding, machining, construction-management, automotive-technology, aviation-maintenance, cabinetmaking-and-furniture, tailoring-and-sewing, baking-and-pastry, manufacturing-technology, 3d-fabrication). Icons drawn so far: 46 ladder icons + 11 family icons; 64 / 416 catalog ladders covered with pairings. Added brand/VOICE.md, tools/icon-sheet.mjs, sheet brand/sheets/batch-2.png. Independent Review: PASS WITH FIXES (docs/reviews/icons-batch-2.md). For the Coordinator: PACKET.md says Patrol Family is mentioned once, but every ladder.yaml and the About page credit it as founding maintainer, so the rule's wording needs to match; Health & care and Food & farming families have icons but no catalog rows yet. Web use: none.

## Fri 4 Dec 2026, morning
- Published: Reading 1.0.0 and Family History 1.0.0 (master level; old tops at 60), icons batch 1 (25 icons; 44 of 416 ladders covered with pairings). All passed independent review.
- Learned: subagents cannot start their own reviewer subagents; added the `needs review` rule to ops/THREADS.md.

## Fri 4 Dec 2026 (Ladder Factory)
- Family History 1.0.0 drafted at master level (old top placed at 60, old 80 at 55; new rungs 70, 80, 90, 100; all 41 old IDs mapped in rescale-map.csv; dossier at docs/dossiers/family-history.md). Checks, tests and site build pass. Independent Review passed with fixes (4 Dec; docs/reviews/family-history.md): one duplicate mentor check fixed at 55; follow-up queued for an oral history can-do at 100. Queue item 3 ticked; PR open, not merged. Web use: about 25 searches/fetches.

## Fri 4 Dec 2026 — Ladder Factory: Reading 1.0.0 (master level), PR open, not merged
- Reading re-scaled to master level (100 = MA in English or comparative literature): old top (AP Literature 4–5) lands at 60; new rungs 70 Reads across periods and traditions, 80 Joins the critical conversation, 90 Reads as a scholar, 100 Commands a field of literature. All 38 old IDs mapped, none reworded; fluency rule kept. Dossier at docs/dossiers/reading.md.
- Independent Review NOT run: this session had no subagent tool, so no separate reviewer could be started. PR left open, unmerged, and queue item 2 left unticked until a separate Independent Review passes it. Checks, tests and site build pass; link check passes except one source page that refuses bots (UMN Duluth, 403).
- Web use: 5 searches, 14 fetches (2 Open Library API lookups and curl link checks besides).

## Fri 4 Dec 2026 — Brand: icons batch 1
- Drew 25 icons (culinary-arts, nutrition, smoothie-making, writing, software-development, artificial-intelligence, entrepreneurship, personal-finance, public-speaking, first-aid, swimming, wilderness-skills, carpentry, electrical-trade, graphic-design, filmmaking, robotics, illustration, photography, web-development, data-science, cybersecurity, babysitting, running-a-meeting, planning-a-service-project). Icons drawn so far: 32 / 416 catalog ladders; 44 catalog ladders covered once shared pairs in `brand/ICON-MAP.csv` are counted. Contact sheet: `brand/sheets/batch-1.png`. Independent Review pending (Brand thread could not start a reviewer subagent); PR left unmerged until `docs/reviews/icons-batch-1.md` exists.

## Fri 4 Dec 2026, 3:00 AM — Jordan: full speed
- Use the weekly budget for autonomous growth of firstrungs.org; start now, no waiting for the reset. Ladder runs 4×/day, Site & Repo, Brand (icons) and Opportunity Research daily; Experts & Community paused; no reminders about recruiting reviewers.
- Also live tonight: phone menu, custom icon style + first seven icons, on-site contribution forms (no GitHub needed), docs pages.

## Fri 4 Dec 2026, about 1:15 AM
- Website review form live (/ladders/{id}/review): experts review rung by rung with no GitHub account; a Vercel function files a public issue (labels review, from-website, ladder:<id>) and puts contact details in the private repo First-Rungs/intake. Passed independent review with fixes. Jordan created the intake repo and the GITHUB_TOKEN (Vercel env).
- Next for Site & Repo: a server-side rate limit on /api/review, and restricting `ladder:` labels to known ladder IDs.

## Fri 4 Dec 2026, 12:40 AM — Jordan's rulings
1. Repo file format: one folder per ladder (`ladder.yaml` + one page per rung), as built.
2. Field families: add **Health & care** and **Food & farming** (eleven families).
3. Field-ladder IDs: a field ladder takes `-field` only when a skill ladder holds the plain name (`skiing-field`, `snowboarding-field`; display names "Alpine Skiing", "Snowboarding"); others stay plain.
4. Competing level systems: a reference ladder maps every major standard side by side onto 0–100; `external_standard` becomes a list (schema change for Site & Repo).
5. Leadership youth credentials: ship the Scouting America mappings as proposals; add other programs as reviewers confirm.
6. Site build: keep the custom static build script (`site/build.mjs`), not Astro.
7. Leadership stays on firstrungs.org, labelled Draft.
- Branch protection on main confirmed (pull request + `checks`, no approvals).

## Fri 4 Dec 2026, 12:26 AM
- **firstrungs.org is live** on Vercel (Jordan's personal team, project `ladders`, deploys from main; DNS at Namecheap). Every merge to main redeploys the site. Live: Skiing, Snowboarding (ratified skill ladders) and Leadership (draft field ladder).

## Fri 4 Dec 2026, about 12:30 AM
- Jordan asked for firstrungs.org live tonight with the ski ladders. Skiing and Snowboarding converted to repo format (IDs and wording unchanged); checker now uses the rung order in skill-ladder can-do IDs; static site generator in site/ (Vercel config in vercel.json; site build added to CI).

## Fri 4 Dec 2026, about 12:00 AM (Mountain)
- Repo pushed to github.com/First-Rungs/ladders: schemas, checks (19 tests), templates, docs, licenses; first-pass catalog (416 ladders, 41 reference standards); Leadership 1.0.0 (draft, passed independent review with fixes).
- Ops files added: PACKET, QUEUE, FOR-JORDAN, this log; old-scale sources for Reading and Family History; ratified Skiing and Snowboarding sources.

## Thu 3 Dec 2026, late — Jordan's rulings
- Skiing and Snowboarding skill ladders ratified as drafted (11:35 PM). Skill IDs final: `skiing`, `snowboarding`, can-do IDs by rung position.
- Leadership: old top at about 55–60; add a rung for leading adults with real stakes; 100 sized to a top master's graduate at 24 (11:40 PM).
- Schedules: morning digest and nightly batch to run from this repo once connected.
