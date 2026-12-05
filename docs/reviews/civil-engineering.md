# Review: Civil Engineering 1.0.0 (new field ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #393, branch `parallel-07/civil-engineering`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and scope.** `npm test` (0 failures), `npm run check` (all pass, 308 ladders) and `node site/build.mjs` (308 ladders, 2397 rung pages) pass before and after the fixes. `api/_ladders.js` is unchanged. The diff against origin/main touches only `ladders/civil-engineering/`, `docs/dossiers/civil-engineering.md`, `icons/civil-engineering.svg` and this review.
2. **Format.** Fifteen rungs (0 to 100 by tens, plus 5, 15, 25 and 35), 69 can-dos (4 or 5 a rung). Every rung has head, hands and heart; every can-do starts with "Can", is yes/no observable and has a mentor check. IDs follow `civil-engineering-<rung>-<facet>-<n>` with two-digit rungs. Version 1.0.0, status draft, credits "First Rungs". Required headings present; each rung has three or more kinds of ways to learn. Own icon drawn.
3. **Sources.** curl reached no outside host from this session (every request failed before a response), so key pages were opened with the web fetch tool:
   - **NCEES FE Civil specification (asked to check the edition).** The copy the drafter cited (`/wp-content/uploads/FE-Civil-CBT-specs.pdf`) is the old edition, effective with the January 2014 exams, with eighteen knowledge areas. NCEES's current edition, effective with the July 2020 exams (`/wp-content/uploads/2022/09/FE-Civil-CBT-specs-1.pdf`), has fourteen: mathematics and statistics, ethics and professional practice, engineering economics, statics, dynamics, mechanics of materials, materials, fluid mechanics, surveying, water resources and environmental, structural, geotechnical, transportation, and construction engineering. Fixed in ladder.yaml, rung 70 and the dossier. The discipline name "Civil" and the crosswalk name stand.
   - **NCEES PE exam (asked to check the five exam names).** Confirmed: Civil: Construction, Civil: Geotechnical, Civil: Structural, Civil: Transportation, Civil: Water Resources and Environmental. The page also says the PE is designed for engineers with at least four years of post-college experience, which supports placing the license beyond 100.
   - **US Department of Labor, what jobs are off limits.** Minors are barred from most roofing, trenching and excavation, demolition, power-driven hoisting, power-driven saws and woodworking machines; separate rules apply to younger teens. Used to sharpen rung 35 (see below).
   - **ABET 2025-2026 criteria.** Seven student outcomes; the civil program criteria match the dossier and rung 70 (mathematics through differential equations, probability and statistics, physics, chemistry; mechanics, materials, numerical methods; sustainability, risk and resilience; design in two or more contexts; ethics; four or more specialty areas; experiments in two or more contexts; project management, economics, licensure and safety).
   - **Georgia Tech M.S. in Civil Engineering.** Thirty credit hours, thesis or non-thesis, six specialization areas. Matches.
   - **O*NET 17-2051.00.** Title and tasks match the dossier.
   - **ASCE Bridge Designer.** Free, browser-based, a simulated truck load test and a running cost. Matches rungs 15 and 20.
   - **Future City** (home and middle school pages). Middle and high school divisions, a city designed around a sustainability theme, a model from recycled materials on a small budget and a presentation at regional competitions; the footer credits National Engineers Week and DiscoverE. Matches rung 40.
   - **ACE Mentor Program.** A no-cost after-school program for high school students mentored by design and construction professionals. Matches rungs 40 to 50.
   - **AISC Student Steel Bridge Competition.** University teams design a steel bridge to a yearly brief, with regional and national competitions. Matches rungs 60 and 70.
   - **Scouting America Surveying merit badge.** Requirement areas include a field survey, a scaled map with north arrow and scale bar, a level-and-rod elevation survey and careers. Matches rung 25, summarized not copied.
   - **Unverified** (not opened in review): the ASCE pre-college, Everyday Engineering, children and teens, Civil Engineering Club, Notable Civil Engineers and Students pages; 4-H STEM; TeachEngineering; Crash Course Kids; Scouting America Engineering merit badge (opened in the Mechanical Engineering review); USGS map symbols and map FAQ; NRCS Web Soil Survey; USGS earthquake map; EPA Fix a Leak Week; DiscoverE Engineers Week; OpenStax Physics and University Physics Volume 1; MIT OCW 18.03SC; Tinkercad; Colorado 4-H Woodworking; OSHA Outreach; NIOSH Talking Safety. Most are reused from live ladders, and none carries a specific factual claim in rung text.
4. **Originality.** Can-dos are written fresh. ABET, O*NET, NCEES and the merit badges are summarized by topic; no rung title uses a badge title.
5. **Calibration.** The spine matches Mechanical Engineering rung for rung (same fifteen rungs; fair test 5, first principles 10, hands-on projects 15 to 20, documented original design and the Engineering merit badge at 30, gate at 35, team competition at 40, professional-guided project at 50, degree core at 60, bachelor's and FE at 70, supervised real work at 80, specialty at 90, master's at 100) and Electrical Engineering (bachelor's and FE at 70, master's at 100). The 0 to 30 steps are small and concrete and span structures, materials, ground and water, maps and a local problem. Model Bridge Building has rungs 15 and 20 to meet fully, and Engineering Design Process has rung 30, the same rung as in Mechanical Engineering. PE beyond 100 is right given NCEES's experience requirement and the licensed-field ruling (100 is a master's graduate at the start of a career, not yet eligible).
6. **Safety.** Hazards are gated throughout: storm drains and fast water (0); craft knives and low-temperature glue with an adult, loads never over feet, eye protection (15); wet cement and dust (20); traffic and private land when surveying (25); power tools and site visits held for 35 (30); the gate at 35; new tools after sign-off (40); site visits under 35's rules (50); university labs, field surveying and shop (60, 70); site inspection under OSHA and the employer, trenches only when a competent person has cleared them (80).
7. **Voice.** No "kid" or "kids" outside the Crash Course Kids title and the ASCE "kids-and-teens" URL (proper names, allowed). No hype words, Patrol Family words, ages, percentages or dates in rung text.

## Rung 35 Safety Gate (asked)
The tool half matches the Mechanical Engineering and Robotics 35 pattern almost word for word (a mentor watches each tool several times with eye protection and clamped work; hot glue gun and rotary tool with an adult until sign-off; table and band saws held for a shop's own training), without the lithium-battery line, which this field does not need. The site-visit half matches the Occupational Safety 45 pattern: organized visits only, the site's permission and protective equipment, a qualified person in charge, never alone, never into trenches, onto scaffolding or near operating equipment.

The child-labor line was accurate but vague ("waits for ... federal and state child-labor rules"). It now says what the rules are, in the Occupational Safety 45 and Welding 25 style and without ages: federal rules keep younger teens out of construction work apart from office and sales tasks away from the job site, and keep all minors out of hazardous work such as trenching and excavation, roofing, demolition, power-driven hoisting and power saws; state rules can be stricter and the stricter rule applies; and these rules govern jobs, not educational visits or school and home projects. A parent or guardian's permission for a site visit is added, as in Occupational Safety 45.

## Findings, ranked
1. **FE Civil specification out of date (fixed).** The draft cited the January 2014 edition (eighteen knowledge areas). The current NCEES edition is effective with the July 2020 exams and has fourteen. The URL and description are updated in ladder.yaml, rung 70's ways to learn and the dossier.
2. **Rung 35 child-labor statement vague (fixed).** Now names the federal limits that matter on a construction site, notes stricter state rules and separates jobs from educational visits; parent or guardian permission added for visits.
3. **Five Civil PE exam names (confirmed, no change).** The dossier and the Beyond 100 note are correct.
4. **Links unverified by curl (not blocking).** No outside host answered curl from this session; a session that allows curl should confirm the unverified list above.
5. **Feeds back-links (not blocking).** Surveying, Environmental Engineering, Construction Management and Architecture do not yet list this ladder, and some are not yet drafted; that belongs to the consolidation pass.

## Fixes made
- `ladder.yaml`: FE Civil source note describes the current fourteen-area specification and gives its address.
- `rungs/070.md`: FE Civil specification link points to the current edition.
- `rungs/035.md`: child-labor statement made specific; parent or guardian permission added for site visits.
- `docs/dossiers/civil-engineering.md`: FE paragraph and source list record the current edition and what review changed.

## Safety Gate
Agree with the drafter: rung 35 on the Mechanical Engineering and Robotics 35 pattern for tools, with the site-visit rules on the Occupational Safety 45 pattern, recommendation (a) approve as written (with the review's clearer child-labor line), so it can be ruled with the other engineering 35 gates.

## Ready to merge
Yes, as a Draft, with the rung 35 gate pending as with earlier drafts.
