# Review: Industrial Engineering 1.0.0 (field ladder)

Written by the Independent Review (did not write the draft), on branch `ladder/industrial-engineering`, 15 Dec 2026. Queue item C16.

**Verdict: PASS WITH FIXES** (three small fixes made in the tree: CAP-Pro moved from 90 to 80, the CSSGB note made exact, and one option in the FOR-JORDAN item corrected; two new or adapted Safety Gates held for Jordan)

## Checks
1. **Build and checks.** `npm test`: 390 tests, 390 pass, 0 fail. `npm run check`: 659 ladders, all checks passed. `node site/build.mjs`: 659 ladders, 5301 rung pages. `node tools/internal-links.mjs`: 385,306 links on 8,476 pages, none broken. `node tools/outbound.mjs`: no third-party requests. All were run again after the fixes, and all still pass.
2. **Scope of the change.** The changes are:
   - the ladder (11 rungs, 50 can-dos), its CHANGELOG and the dossier
   - three careers rows (17-2112.01, 17-2112.02, 17-2112.03) with their career-interests rows, and two career-traits rows (17-2112.01, 17-2112.02)
   - new rows in field-interests (ICR, six careers) and field-riasec
   - a rebuilt `industrial-engineering` row in field-traits (six careers)
   - the catalog row (apprenticeship column and note)
   - coverage moves: 5 SOC, 16 ESCO and 2 apprenticeship rows
   - one new FOR-JORDAN item

   Every coverage row that was changed had `industrial-engineering` as its planned ladder, and partial rows keep their existing live ladders. Carriage-return counts in every catalog and coverage CSV match HEAD. The field-riasec row was recomputed from the six careers' career-interests rows and matches (R 4.48, I 5.45, A 1.89, S 1.67, E 2.74, C 5.03), so ICR is right. `ops/LOG.md` was not touched.
3. **Format.** Rungs 0 to 100 at every 10, 3 to 5 can-dos per rung, head, hands and heart on every rung, IDs follow the pattern, all 50 can-dos start with "Can", each has a one-line mentor check and the body lists match. No ages, points or percentages. The voice rule in ops/PACKET.md allows "child" and bars "kid"/"kids": the only matches are the proper name "Crash Course Kids" (as on Mechatronics) and the title of 29 CFR Part 570 ("child labor rules"). Rung 0 is "Before the first timed improvement" and rung 10 times a task and tests a change. Rung 100 is "Engineers and leads whole operating systems" (six words, without "master level").
4. **First job.** `workforce_entry` is at 50 (industrial engineering technician apprentice and trainee), method `credential`, with O*NET 17-3026.00 (Job Zone 3), IMEC's published OJT competencies for RAPIDS 0259 (term of three years, read with curl) and O*NET 17-2112.00 as sources. The note says the engineering first job opens at 70 with the degree, as on Mechanical and Civil Engineering. This matches the technician-first pattern of Mechatronics (50).
5. **who_masters.** The five habits use plain names from catalog/work-styles.csv (1.D.1.a, 1.D.1.c, 1.D.1.b, 1.D.3.b, 1.D.1.d) and lead with the three most distinctive styles in the rebuilt field-traits row, then the strongest (Attention to Detail). The values in the summary (achievement, working conditions, independence) match the row. Each `how_it_grows` line names rungs that hold the step. No fixed-gift language.
6. **Icon.** `icons/industrial-engineering.svg` (icons batch 7, #912, not part of this diff) uses viewBox 0 0 48 48, ink `#14181F` at 2.25, round caps and joins, `fill="none"`, and the `<title>` "Industrial Engineering". One green idea (the stopwatch hand), two shapes (stopwatch, faded product box at opacity .45). A contact sheet with Mechatronics, Manufacturing Technology, Quality and Inspection, Supply Chain and Logistics and Time Management reads at 24 px and is not confusable with any of them (Time Management is an alarm clock with bells and legs). The box's right edge sits at 44, a little under the 4-unit padding; not changed. Mapped in brand/ICON-MAP.csv.
7. **Links.** `tools/linkcheck.mjs` on a copy of the ladder: 60 unique links, 58 resolve. The two failures are iise.org (`/trainingcenter/faq` and the home page), which answer the checker's user agent with 503 and return 200 to curl with a browser user agent. The FAQ is the issuer's own statement of its Green and Black Belt requirements and the best source for them, so it is kept, as Medical Laboratory Science keeps ascp.org. The nightly link check will list it; a maintainer may add iise.org to the known-refusing hosts. ascm.org, asq.org/cert and certifiedanalytics.org pages return 200 to curl.

## Points checked hardest
- **Calibration of 100.** At 100 the learner models complex systems under uncertainty at master's depth and explains the model's limits, decides which work belongs to people, machines or AI, leads the design of a whole production or service system to steady running, and develops the next engineers. This matches a master's graduate in industrial engineering or operations research (Georgia Tech MSIE core and breadth, checked with curl) who has led a real system design, as on Mechanical and Civil Engineering. It does not restate a neighbour's 100: Manufacturing Technology 100 designs and runs plants and trains plant leaders; Supply Chain 100 is supply chain strategy; Mechatronics 100 leads automated production systems.

  The step sizes are even:

  | Rung | What it holds |
  |---|---|
  | 0 | steps of a chore, things in set places |
  | 10 | times a chore, tests one change, asks the person who does it |
  | 20 | flowchart, why lines grow, wait times without names, organised workspace |
  | 30 | model production line: bottleneck, rebalancing, standard work, Engineering merit badge |
  | 40 | a real school or club improvement measured before and after, variation, guided site visit |
  | 50 | technician trainee: time study with rating and allowances, value stream map, checked solver, CSSYB |
  | 60 | technician or co-op: simulation, layout, ergonomics, engineering economy, RAPIDS 0259 completion |
  | 70 | graduate: optimization and statistics, Green Belt project, capstone, ethics, degree and FE |
  | 80 | a few years in: planning policy, multi-factor experiments, launches, validation, coaching |
  | 90 | site and network models, AI and automation judgment, Black Belt projects, error-proof design |
  | 100 | master |

- **Credential placements against the neighbours.** The degree, FE and master's match Mechanical, Civil and Electrical Engineering (70, 70, 100; PE beyond 100). The drafter flagged two placements:
  - **ASQ CSSGB at 80 here, 70 on Manufacturing Technology (defensible, not changed).** ASQ's CSSGB page, read with curl today, asks for three years of full-time, paid work experience in its body of knowledge, and grants no education waivers. On this ladder 70 is the new graduate, so a credential that needs three years of work sits after it at 80. On Manufacturing Technology 70 is a production supervisor who already has years on the floor, so 70 fits there. The two placements describe the same person at the same point in working life; they differ only because the ladders' 70s differ. IISE's Green Belt (an exam in place of a project, open to students, confirmed on the IISE FAQ) at 70 covers the student route. The note now says "three years" in place of "years" (see Fixes).
  - **ASCM CPIM at 80 here, 70 on Supply Chain and Logistics (defensible, follow-up).** CPIM has no eligibility requirement, and its content is the planning and inventory a planner uses at Supply Chain 70. Here it sits at 80 as readiness for 80-head-1 (designing a planning and inventory policy and testing it against varying demand), and its note names the Supply Chain placement. A strong graduate could pass it at 70, so 70 would also be defensible; this is a judgment for the industrial engineer who reviews placements, not a contradiction, so it is left as drafted.
  - **CAP-Pro at 90 (fixed, moved to 80).** The dossier did not compare the CAP tiers with Data Science, which places CAP-Essentials at 50, CAP-Pro at 70 and CAP-Expert at 100. CAP's own page says CAP-Pro has no education or experience requirement and is aimed at practitioners with two or more years of analytics work who own projects. By the dossier's own reasoning (80 is "a few years of practice"), that is 80, not 90 beside the Black Belts. It is moved to 80. CAP-Essentials at 70 (the graduate) and CAP-Expert beyond 100 are left: Data Science's own note says most people earn CAP-Expert just past 100.
  - **RAPIDS 0259 completion at 60.** A three-year technician apprenticeship below the engineering degree is honest, since 70 asks for engineering analysis the degree gives. The dossier lists 60 or 70 as an open question for an expert. Agreed.
  - **Skills England ST0192, ST0555, ST0556 at 70, 80, 90 (Levels 4, 5, 6).** Plausible and consistent with how other ladders place England's Level 4 to 6 standards. The ST0555 page loads with curl.
- **Can-do quality.** The can-dos are concrete and observable, and each mentor check is something a parent or mentor can actually do. Head can-dos are knowledge and judgment (steps in order, waste, why lines grow, bottleneck, choosing a quality tool, variation, standard time, checking a solver, engineering economy, ergonomic risk, optimization, statistics, planning policy, multi-factor experiments, whole-site models, where AI belongs). Heart can-dos are genuine and not dressed-up head can-dos: asking the person whose job it is before changing it, describing problems without blaming people, using teammates' ideas, changing a plan where the process owner is right, telling a studied worker what is measured and recording unwelcome results, involving operators from the start, putting safety and honest data ahead of targets, coaching without doing the work, building improvement that lasts without the learner, and holding firm under pressure. The bottom rungs use chores, school lines and classroom factory games, which a young learner can really do.

  Minor and not changed: 70-hands-2 (a capstone for a real client) is not gated, while its example pilots a new schedule in a warehouse. The pilot is the "trying out a change on a working floor" that 70-hands-1's gate covers; a maintainer may add 70-hands-2 to the list of can-dos that apply gates (1) and (2).
- **Automation.** No can-do asks only for a calculation a tool now does. At 50 the learner checks a spreadsheet solver against a graph and applies rating and allowances (the human judgment in a standard time); at 60 runs a simulation many times; at 70 checks a solver's answer for sense before anyone acts (the example finds a missing constraint); at 90 judges where AI, automation and data tools add risk and sets how people check them; at 100 decides which work belongs to people, machines or AI and keeps people in charge. Passes.
- **Safety.** Gates sit only on hands can-dos that do the risky thing; no head or heart can-do is gated and there are no parent notes, which is right for rungs 0 to 30 (chores, paper and pens; the rung 20 wait-time record is taken without names and with the organizer's permission).
  - 40-hands-2 reuses the ratified Occupational Safety rung 45 gate. Compared by script with `occupational-safety-45-hands-1`, without its closing attribution sentence: verbatim. Its ratification is recorded in ops/ratified/held-safety-gates-2026-12-06.csv.
  - 50-hands-1 (new, adapted): first paid or work-based floor studies, after the employer's orientation, under a named engineer or supervisor, observing from set walkways, never inside guarding, a robot cell or a forklift path, never touching machines, and never asking a worker to speed up, skip a step or remove a guard. Its source, the Process and Plant Operations rung 50 gate, was approved by Jordan on 7 Dec 2026 (ratified CSV row 349), as the text says. The youth-labor facts are right: younger teens are kept out of workrooms where goods are manufactured or processed (29 CFR 570.33), and Hazardous Occupations Order 7 covers power-driven hoists and forklifts for all minors.
  - 70-hands-1 (new): trying out changes on a working floor under management of change, with equipment moved or reprogrammed only by authorized people under lockout, guards and exits kept, a slow watched first run, and workers trained first. It names the held Mechatronics rung 70 gate and the ratified Manufacturing Technology rung 50 lockout gate as its sources.

  The FOR-JORDAN item gives a concrete question, three options and a recommendation, in the form of the existing entries. Its counts are right: 2 new or adapted gates on 2 can-dos; 6 can-dos that apply them (60-hands-2, 80-hands-1, 80-hands-2, 90-hands-1, 90-hands-2, 100-hands-1); 1 reused ratified entry. Option (b) said an adults-only gate (1) would make "a minor's first paid floor work wait for rung 60", but 60-hands-2 applies gate (1) too, so an adults-only gate would bar minors at every rung. It is corrected (see Fixes). I agree with recommendation (a).
- **Originality.** I compared the ladder, rungs and dossier with sources by 6-word overlap, after downloading them with curl:
  - Georgia Tech MSIE catalog page: 3 shared runs, all the programme's name.
  - IMEC Industrial Engineering Technician OJT competencies (PDF): 0.
  - Skills England ST0555: 0.
  - DiscoverE Pen Factory: 1 ("the people who do the work", a common phrase).
  - ASQ CSSGB, CAP-Essentials and IISE FAQ: 0, 0 and 1 (the institute's name).
  - CAP-Pro: 1 ("two or more years of experience", in the old crosswalk note; reworded in the fix).

  The can-dos and summaries are in First Rungs' own words. Institutions are credited as issuers and sources, and no credit is claimed.
- **Neutrality.** None of "patrol", "troop", "expedition", "adventure", "quest", "mission" or "bold agency" appears as a word in the ladder, dossier, icon, catalog rows or FOR-JORDAN item. Credits name only "First Rungs, founding maintainer (drafted with AI)".

## Findings, ranked
1. **CAP-Pro at 90, against Data Science and the dossier's own reasoning (fixed).** Moved to 80. See Calibration.
2. **FOR-JORDAN option (b) misstated its effect (fixed).** It now reads "so no minor does paid or work-based floor studies at any rung".
3. **CSSGB note said "years of work experience" (fixed).** ASQ asks for three years of full-time, paid work; the note and dossier now say so.
4. **iise.org answers the link checker with 503 (kept, not changed).** Loads with a browser user agent; the nightly link check will list it.
5. **CPIM at 80 vs 70 on Supply Chain (open, not changed).** Defensible; for the expert reviewer.
6. **70-hands-2 not gated although its example pilots a change on a floor (minor, not changed).** For a maintainer.
7. **Icon's right padding is about 3 units (minor, not changed).** Reviewed and merged in icons batch 7.

## Fixes made
- `ladders/industrial-engineering/ladder.yaml`:
  - CAP-Pro crosswalk entry moved from rung 90 to 80, with a note saying it has no formal requirement, who CAP aims it at, and Data Science's placement.
  - CSSGB note now says "three years of full-time, paid work experience in its body of knowledge ... after the degree at 70".
  - The CAP source's `used_for` now reads "rungs 70 and 80 and the note beyond 100".
- `ladders/industrial-engineering/rungs/080.md`: CAP-Pro added to credentials, Evidence and the Credentials list.
- `ladders/industrial-engineering/rungs/090.md`: CAP-Pro removed from credentials, Evidence and the Credentials list.
- `ladders/industrial-engineering/CHANGELOG.md`: CAP-Pro listed at 80, not 90.
- `docs/dossiers/industrial-engineering.md`: the 80 and 90 bullets, the CSSGB wording and the open questions updated; a Data Science line added under Calibration against neighbours.
- `ops/FOR-JORDAN.md`: option (b) of the Industrial Engineering item corrected.

No can-do text, ID or safety entry was changed.

## Safety Gates for Jordan
Two new or adapted gates on two can-dos (50-hands-1, 70-hands-1). Six more can-dos apply them, and one entry reuses ratified wording word for word. They are held in ops/FOR-JORDAN.md. I agree with recommendation (a). Gate (2) shares its first-run and no-bypass clauses with the held Mechatronics rung 70 gate, so one ruling can settle both. Gates ratify with the ladder and do not block a Draft.

## Ready to merge
Yes, as a Draft, once the `checks` run passes. Follow-ups, not part of this change:
- An industrial engineer, an operations research practitioner and an industrial engineering educator should confirm placements at 50 to 90. Specifically:
  - CPIM at 80 or 70.
  - RAPIDS 0259 completion at 60 or 70.
  - CAP-Pro at 80 (moved in this review).
- Decide whether 70-hands-2 should apply gates (1) and (2).
- Add iise.org to the link checker's known-refusing hosts if the nightly run flags it.

## Web use
- 0 web searches, 0 WebFetch.
- curl only, 14 page reads in all:
  - 5 status checks with a browser user agent (iise.org FAQ and home, ASQ CSSGB, CAP-Pro, ASCM CPIM)
  - 9 downloads for the placement and originality checks (ASQ CSSGB, CAP-Pro, CAP-Essentials, ASCM CPIM (bot wall, empty), IISE FAQ, Georgia Tech MSIE, Skills England ST0555, DiscoverE Pen Factory, the IMEC PDF)
- One `tools/linkcheck.mjs` run on a copy of the ladder (60 URLs).
