# Review: Pyrotechnics and Special Effects 1.0.0 (field ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #609, branch `parallel-06/pyrotechnics-and-special-effects`. Trades & making. Rungs 0 to 100 by tens with finer rungs 5, 15, 25, 35 and 45; 64 can-dos. Wave three, batch 06 (item 8 of `ops/parallel-200/wave3-batch-06.md`).

**Verdict: PASS WITH FIXES** (as a Draft). Three chemistry explainers that name compositions or describe shell construction are removed; California's Special Effects First Class moves past 100; four can-dos gain safety notes; the youth-labor and ATF wording is made exact. The rung 50 Safety Gate is held for Jordan.

## Checks
1. **Build and tests.** `origin/main` merged normally first; `catalog/field-interests.csv` conflicted and both sides' rows were kept (one row for this id). `node tools/ladder-ids.mjs` and `npm ci` run. `npm test` (224 pass, 0 fail), `npm run check` (463 ladders, all checks passed), `node site/build.mjs` (463 ladders, 3672 rung pages) pass after fixes. Against `origin/main` the branch changes this ladder's files, its dossier, icon and this review, plus the expected wave-three lines: one `api/_ladders.js` id, one `catalog/catalog.csv` row, one `catalog/field-interests.csv` row.
2. **Format and voice.** Every rung has its own page, 3 to 5 can-dos with head, hands and heart, each starting "Can", yes/no observable, with a mentor check; "the learner" throughout; three or more kinds of ways to learn on every rung (still true after the replacements). No ages, percentages, "kid"/"kids", Patrol Family words, hype, exclamation marks or dates in ladder text ("Safe Kids Worldwide" appears only as an organisation's name).
3. **Catalog row.** O*NET 47-5032.00 (Explosives Workers, Ordnance Handling Experts, and Blasters), 27-1014.00 (Special Effects Artists and Animators), 27-1027.00 (Set and Exhibit Designers) and 27-4015.00 (Lighting Technicians) are real codes and a sensible nearest set for display operators and effects designers; CIP 50.0502 (Technical Theatre/Theatre Design and Technology) is the best single fit, since explosives engineering has no CIP code. Format matches neighbouring wave-three rows. The `field-interests.csv` row (RCI, linked-occupations) uses six careers present in `catalog/careers.csv`; it leaves out 47-5032.00 because that code has no careers row, which the dossier explains.
4. **who_masters.** Five habits with plain names and codes from `catalog/work-styles.csv` (Thinking before acting 1.D.3.a, Attention to detail 1.D.3.b, Trying new ways 1.D.1.a, Steady under pressure 1.D.4.a, Honesty in the work 1.D.3.d), each framed as a tendency that grows on named rungs; every rung named holds the can-do described. No fixed-gift words. `basis: authored` is stated and explained (no `catalog/field-traits.csv` row yet), following the Tourism precedent.
5. **Automation.** Rung 25 uses simulation as safe practice; 70 checks a software script against the site plan and product list; 90 finds planted errors in a generated script; 100 sets rules for trusting such output. Site, crew and hold decisions stay with people. Sound.

## Sources verified
- **PGI Display Operator Course FAQ:** anyone of any age may attend the classroom and exam portion; live fire needs adulthood; lead certification needs a higher age; certification needs the course, an observed hand-fire, crew work on four commercial 1.3G displays and one supervised lead display; PGI certification is never a replacement for an ATF permit or license and stands in for licensing only where a state issues none. Rung 45 is accurate and appropriate as written.
- **California, Title 19 section 984 (via Justia):** Special Effects Third Class needs no experience (trainee, under First or Second Class); Second Class needs two years of active work as Third Class; First Class needs two years as Second Class; each period may be shortened by one year. The Filming in California PDF confirms the three classes' scope and that licensees must have reached a minimum age above adulthood.
- **ATF Fireworks page:** a federal explosives license or permit to import, make, deal in, receive or transport display fireworks; consumer fireworks distinguished; completed consumer fireworks not ATF-regulated. **ATF Q&A (node 36201):** licensees' employee possessors are cleared or denied to possess explosive materials. Rung 50's clearance wording now names this exactly.
- **Missouri Division of Fire Safety:** two licenses, Licensed Operator and Licensed Pyrotechnic Operator, by state test after approved training. Correct at 70 and 80.
- **Missouri S&T catalog:** minor (15 hours), undergraduate certificate and Explosives Technology certificate; EXP ENG 5512 Commercial Pyrotechnics Operations and 5513 Stage Pyrotechnics and Special Effects prepare for Missouri's licenses; 5555 computer-fired show design. Correct.
- **OSHA display page:** no smoking or open flame near product, no RF devices in the discharge area, a search after a wait and a second search at first light. Correct.
- **DOL off-limits jobs:** minors generally cannot work where explosives are manufactured or stored. The draft said "plants that make explosives"; fixed.
- **NFPA titles:** NFPA 1123 Code for Fireworks Display, NFPA 1126 Standard for the Use of Pyrotechnics Before a Proximate Audience (ANSI listing, 2026 edition, opened), NFPA 160 Standard for the Use of Flame Effects Before an Audience. The NFPA standard-development pages show only the number; the titles are confirmed by the ANSI listing (1126) and by search listings (1123, 160). Cited by name only, never quoted.
- **Previously unopened links, opened here:** Safe Kids Worldwide page (resolves; "leave it to the professionals"; it also lists tips for families who light fireworks, kept because its lead message matches the ladder's bystander stance), PBS NewsHour and Britannica explainers (resolve; removed, see Findings), Werrett's *Fireworks* (University of Chicago Press, correct), Rickitt's *Special Effects: The History and Technique* (Open Library record resolves, Billboard Books, Harryhausen foreword; author not shown on the record), CSATF bulletins (include pyrotechnic special effects, fog and haze, artificial snow), Finale 3D (paid tiers with a free trial), 4-H drama project. The California fireworks laws booklet is named only in the dossier's search notes and is not linked from the ladder.

## Calibration
- **Rung 100 (fixed).** California's Special Effects First Class needs a licensee to have reached California's minimum licensing age and then two years as Third Class and two as Second Class, shortened at most to one year each. At a highly capable 24 it is reachable only with both reductions, so it is not a fair master-level bar. It moves to the Beyond 100 note; rung 100 keeps the Missouri S&T minor or certificate and operator licenses in several categories. Second Class stays at 80.
- **Rung 70** (a state display operator license or PGI lead certification) fits the licensed-fields ruling and is reachable in a young adult's first seasons.
- **Bottom (0 to 45)** is finely stepped and realistic: audience safety (0), naming effects (5), color and light without experiments (10), fire-free effects (15), history and bystander rules (20), simulated show design (25), school effects crew (30), combustion from a teacher and the regulators (35), an effects plot and paper site plan (40), the codes and a display operator course's classroom exam (45).
- **Neighbours.** Technical Theater's rung 30 school crew and 45 work-at-height gate sit level with rungs 30 and 40 here; Chemistry's rung 25 lab gate is referenced, not duplicated.

## Safety
- **No formula, composition, recipe, construction or loading detail** appears in the ladder, rungs or dossier after fixes. The NOVA article gives a black powder proportion and describes how shells and stars are built; the Britannica video names oxidizers, fuels and a red flame composition and explains how aerial shells are built; the PBS NewsHour article names black powder's ingredients and the lift charge. All three are removed (rungs 0, 5 and 10, and the NOVA source entry).
- **Minors (0 to 45).** No can-do involves handling, making, mixing, storing or firing pyrotechnics or explosive materials, flame tests or oxidizers. Haze, fog, compressed-gas, overhead and powered effects are set and run by qualified adults (rungs 30 and 40). Consumer fireworks appear only as bystander safety (0, 20, 35). Rung 45 is classroom and written exam only, verified on PGI's own FAQ.
- **Rung 50 Safety Gate** (adult-only, with every rung above it). Claims checked: ATF licensing and employee possessor clearance, Missouri and California license classes, NFPA titles, DOL youth-labor rule. No ages appear in rung text. Safety notes added for `-50-heart-1`, `-70-heart-1`, `-80-heart-1` and `-90-hands-2`, the can-dos that involve firing, holding a show, rehearsing effects with performers or training crew. Patterns cited exist in `ops/FOR-JORDAN.md` (Technical Theater, Chemistry 25, Electrical Trade 45).

## Originality
Can-dos, summaries and examples are First Rungs' own words. Codes are cited by name and never quoted; PGI, OSHA and California texts are summarised. Merit badges appear only under Scouting America's name, as outside credentials and programs.

## Findings, ranked
1. **Ways to learn linked to pages with composition and construction detail (fixed).** NOVA, Britannica and PBS NewsHour removed; replaced with the CPSC YouTube channel (rung 0), USITT and the 4-H drama project (rung 5), PhET Blackbody Spectrum and OpenStax Chemistry 2e for the teacher's lesson (rung 10). Rung 10's example now has the teacher explain colors rather than show a video.
2. **California Special Effects First Class at 100 (fixed).** Moved past 100 (crosswalk, rung page and scope); Title 19 section 984 added as a source.
3. **Can-dos involving product, firing or crew training without safety notes (fixed).** Four added.
4. **Youth-labor wording (fixed).** Now "where explosives are made or stored", matching DOL, in scope, rung 50 and the dossier.
5. **ATF clearance wording (fixed).** Rung 50 head-2 now names the ATF employee possessor clearance a company may need.
6. **Rung 30 example (fixed).** The bubble machine is now a battery one, matching the safety note.
7. **NFPA 1123 and 160 titles verified only through listings (open, minor).**
8. **47-5032.00 not in the questionnaire careers (open; follow-up).**

## Fixes made
- `ladders/pyrotechnics-and-special-effects/ladder.yaml`: First Class crosswalk entry removed and named in Beyond 100; youth-labor wording; NOVA source replaced by PhET Blackbody Spectrum; Title 19 section 984 source added; Filming in California source note.
- `rungs/000.md`, `rungs/005.md`, `rungs/010.md`: ways to learn replaced; rung 10 example.
- `rungs/030.md`: example wording.
- `rungs/050.md`: head-2 wording, youth-labor wording, heart-1 safety note.
- `rungs/070.md`, `rungs/080.md`, `rungs/090.md`: safety notes.
- `rungs/100.md`: First Class removed from credentials.
- `CHANGELOG.md` and `docs/dossiers/pyrotechnics-and-special-effects.md`: review fixes recorded.

## Follow-ups
- Safety Gate for rung 50 to `ops/FOR-JORDAN.md` (text returned to the coordinator).
- `catalog/careers.csv` has no row for 47-5032.00; if one is added, rebuild this field's `field-interests.csv` row and then `who_masters` with `basis: onet-careers` once `catalog/field-traits.csv` has the field.
- `brand/ICON-MAP.csv` row for the new icon and a `catalog/breadth.csv` row (consolidation pass).
- `catalog/institutions.csv` rows for Pyrotechnics Guild International, the Missouri Division of Fire Safety and the California Office of the State Fire Marshal if not present.

## Ready to merge
Yes, as a Draft, after the checks pass on this commit, with the rung 50 Safety Gate held for Jordan.
