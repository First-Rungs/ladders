# Review: Solar Installation 1.0.0 (new field ladder)

Written by the Independent Review (did not write the draft), on branch `ladder/solar-installation`, 21 Dec 2026. Queue item C30, catalog priority 3, coverage gap rank 3, Trades & making. Also covers the Solar Power Projects 1.0.1, Energy Systems 1.0.1 and Roofing 1.0.1 patches.

**Verdict: PASS WITH FIXES** (one gate was missing, for lead-acid batteries on the bench at rung 40, and six gates left out a real hazard or did not reach work their can-do includes; all are corrected. Eight Safety Gates are now held for Jordan, one more than the draft had.)

## Checks

- `npm test`: 410 of 410 pass on the draft, and 410 of 410 again after the fixes.
- `npm run check`: all checks passed before and after the fixes (673 ladders; 48 field ladders still have no first-job marker, not this one).
- `node site/build.mjs`: built 673 ladders and 5,457 rung pages. GitHub answered 401 to the request and adopt counts, so those were skipped.
- `node tools/internal-links.mjs`: 404,986 links on 8,690 pages, none broken. `node tools/outbound.mjs`: no third-party requests. `node tools/page-weight.mjs`: 8,690 pages within their limits.
- Every address in the ladder was requested: all answered 200 except the German regulation, which dropped the connection twice and opened once in three tries. It was read on the try that worked.

## Points checked hardest

1. **100 is master level.** The German regulation was read: a customer's project planned with a draft, calculations, drawings and a costing, installed, started, measured and documented in four working days (section 4), a discussion (5), faults found and put right in the other branches (6) and running a business (11). Rung 100's can-dos match that breadth without its wording.
2. **Licenses and certifications.** A limited state license after 4,000 hours at 70, NABCEP board certification at 80 and a contractor license at 90 fit the ruled 70 to 80 band. Electrical Trade has its journeyman license at 80 after a longer apprenticeship; Roofing has journey level at 70 and Power Line Work the same. The associate credential at 60 and board certification at 80 match Energy Systems.
3. **Steps and first job.** 50 is a helper who touches nothing electrical, 60 installs on a crew, 70 installs and tests whole systems. The step from 60 to 70 is the largest and is an apprenticeship long, as in the neighbours. O*NET's page gives job zone 1-2, a high school diploma and up to a year of training on the job, so 50 with `job-data` is right. The four neighbours also place it at 50.
4. **Can-dos.** All 67 start with "Can", are observable and have one mentor check. Head, hands and heart are on every rung, and the heart can-dos are conduct a mentor can see. No ages, percentages or points in rung text.
5. **Credential facts.** Confirmed against the page or file: PVIP, PV Installer Specialist, PV Design Specialist, Commissioning and Maintenance Specialist and Solar Heating Installer (2024 handbook); the current NABCEP page, which does not list the Solar Heating Installer; ESIP; OMAT; the associate program; Oregon's rule (4,000 hours, 1,000 in photovoltaics, 288 of class); California's four years with up to three years' credit, and the C-46 topics; Bulletins 2023-124 and 2026-03; England's AU0007; NCCER's first level and 40-hour introduction; eight WorldSkills UK finalists.
6. **Youth-labor law.** Order 16 was read. Its definition covers work on or close to a roof, equipment attached to roofs and similar work, so reading it as covering rooftop solar is fair, and the dossier says it is a reading. The apprentice and student-learner exemption is stated correctly.
7. **Gates.** Live modules, arcs, falls, wind on modules, asbestos, batteries, solar heating scald and pressure, unlicensed wiring and energized testing are all gated and at the right tier. The two notes at 20 are right as notes.
8. **Wording called reused.** Compared by program against every ladder. 30-hands-3, 40-hands-1, 45-hands-2, 40-hands-3 and the lithium entry on 40-hands-2 are word for word the gates named in `ops/FOR-JORDAN.md`, apart from the closing sentence that names the source, which other ladders use too. The 20 notes are identical to Solar Power Projects. The home-wiring entry differs only in "below 50" and "there", as disclosed.
9. **Originality.** A six-word overlap check of the ladder against the 19 English sources read found only titles, credential names, law citations and the name of a standard device.
10. **Automation check.** 30-hands-2, 70-head-2, 90-head-2, 90-hands-3 and 100-head-2 put the learner in the place of the person who judges the tool.
11. **Neutrality.** No borrowed idiom and no supporter named.
12. **Icon.** `icons/solar-installation.svg` was rendered at 64 and 24 px beside its neighbours. A house with a green panel on the roof slope: right canvas, stroke and colors, one green idea, a title. At 24 px the panel reads as a green bar, still clear, and it is not confused with Roofing, Solar Power Projects or Energy Systems.
13. **Companion rows.** The catalog and coverage changes touch only this field's rows. The three neighbours have a version bump, a CHANGELOG entry and no can-do ID or wording changed. The Solar Power Projects mapping was checked can-do by can-do. Only one line was added to `ops/FOR-JORDAN.md`.

## Fixes made

1. **40-hands-2, a gate added.** The can-do builds a battery system, and the lithium gate does not cover acid, hydrogen or a shorted tool. Rung 20 sends lead-acid batteries upward to a later gate, and none covered them. New gate, held for Jordan.
2. **50-hands-1 and 50-hands-2.** Added power tools only after training, Order 14 (power saws and abrasive cutting discs) and Order 17 (trenches deeper than four feet) for minors, both read, and keeping long rails, ladders and lifts clear of overhead lines. A source entry was added.
3. **60-hands-1.** Added a rescue plan for a worker hanging in a harness, which the cited SafeWork NSW guide asks for, and training on each power tool. **60-hands-2:** training on each power tool.
4. **70-hands-3.** Added shutting down the battery and inverter and locking out building power before connecting them.
5. **80-hands-3 and 100-hands-2.** Repair work on an array or battery did not carry the wiring, roof or battery gates. It does now.
6. **ladder.yaml scope.** "A few states have their own solar title" was not supported by a source read. It now names Oregon only.
7. **catalog.csv note.** The federal position is dated (August 2023), and apprentices "or in another construction trade" was added, to match the bulletin and the ladder.
8. **Rung 20 evidence and the Solar Power Projects scope.** Both said that skill covers rung 20 in full. It does only when the last device built stores energy, as its own rung page says.
9. **Dossier, CHANGELOG and this field's `ops/FOR-JORDAN.md` line** brought into step: eight gates on nine can-dos. The dossier said the business part of the German examination was not read; section 11 has now been read.

## Findings left open

- A licensed electrician and a solar trainer should check the direct-current lines in gates 45, 60 and 70, and say whether the training rig at 45 needs a voltage number. The draft says these rest on general trade knowledge.
- 70-hands-2 allows energized testing with a qualified person at 70, while Electrical Trade places it at 80. The gate is as strict as Electrical Trade's, so the placement was left. It is option (c) for Jordan.
- 45-hands-2 uses the training-yard gate, which does not name hanging in a harness. The can-do is at ground level, and Roofing uses the same gate for the same task. If either is changed, change both.
- The held Roofing rung 60 gate has no rescue plan either.
- Power Line Work still says "Solar Installation (catalogued)", and Electrical Trade has the NABCEP associate at 80. Both can wait for the next patch of those ladders.
- `gaps.csv`, `GAPS.md` and the coverage totals still show this field as planned until they are next regenerated.

## Not verified

- NFPA 70, 70E and 855 (named only, not read), so rapid shutdown, coldest-day voltage and firefighters' paths are unconfirmed against the code.
- The connector, arc, capacitor, battery-fire, lead-acid, solar heating and commercial drone lines agree with common trade practice, but no leading source was opened for them.
- OSHA's own site was not tried, since the draft was refused there. The 10-hour card is confirmed only through NABCEP's handbook.
- Whether NABCEP still offers the Solar Heating Installer certification, and whether any solar title has been approved for apprenticeship since August 2023.
- The ways to learn were checked for loading only, not read.

## Web use

22 page or file reads (the 20 addresses first tried, the German regulation again, and 29 CFR 1926.416, which loaded but was not compared line by line), no searches, and one status request for each of the ladder's 56 addresses. A mistyped help option also started `tools/linkcheck.mjs` on the whole repository. It was stopped by a two-minute limit and its results were not used.
