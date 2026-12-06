# Review: Intelligence and National Security 1.0.0 (field ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Branch `parallel-03/intelligence-and-national-security`, PR #759.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` 254 pass, 0 fail; `node tools/check.mjs` all checks passed (548 ladders); `node site/build.mjs` run after fixes. Files touched: the ladder folder, its icon, dossier, the catalog interest, RIASEC and traits rows, ops files and this review. `catalog/catalog.csv` and `catalog/breadth.csv` rows were already on main.
2. **Format.** Fourteen rungs (0 to 100 by tens, plus 5, 15, 25); 3 to 5 can-dos each, head, hands and heart on every rung; IDs follow the pattern; every can-do starts with "Can"; mentor checks match the "How a mentor checks it" lines. Prerequisites and next chain correctly.
3. **Icon and catalog.** `icons/intelligence-and-national-security.svg` (globe with a magnifier, brand stroke and accent) and `icon:` set. `catalog/field-riasec.csv` row present (I 5.54, C 5.08, A 2.96), matching `field-interests.csv` (ICA) and `field-traits.csv`.
4. **Sources.** Opened with curl: IntelligenceCareers.gov security clearance process (process starts only after a conditional offer; SF-86; polygraph at some agencies; psychological or medical exam at some; on average 9 to 12 months) and students and internships pages; CIA student programs (paid internships and co-ops for full-time students, US citizenship and a background investigation, a medical and security process, apply 6 to 12 months ahead). These match rungs 50 to 70 and the dossier. The ladder states no ages, no citizenship rule and no clearance level, and leaves them to the agencies; that is the right call. Unverified from this network (403): dni.gov, intelligence.gov, nsa.gov and dcsa.mil; none is cited, and no can-do depends on them. Link check (curl) on all 34 URLs: all resolve except history.state.gov (403 to scripted clients; a known public page, left for the nightly check).
5. **Originality.** Checked against the IntelligenceCareers.gov clearance page and Heuer's Psychology of Intelligence Analysis: no descriptor text reused. Rung 70's list of analytic standards is a loose paraphrase of the public ICD 203 ideas in First Rungs' own words.
6. **Calibration.** 0 to 25 are home and school habits (observation versus guess, maps, second sources, tracing, briefs, open data on public matters). 30 youth programs, 40 structured techniques and oversight, 50 college or cadet study, 60 student intern, 70 entry analyst (first job, matching International Relations and Cybersecurity at 70), 80 experienced analyst, 90 graduate level, 100 master's-level practice. Rung 100 as drafted asked for leading an analytic team or program and teaching at graduate level, which is mid-career, past what a highly capable 24-year-old with a master's degree does; recalibrated (finding 1). CICA at or beyond 100 (bachelor's plus three years and an exam) is placed honestly.
7. **Safety and lawful scope (checked hardest).** Public, lawful routes only: degrees, ROTC, service academies, published student programs, USAJOBS. Nothing teaches covert collection, tradecraft, surveillance or tracking of people, OSINT on private individuals, evasion, deception or how to beat a polygraph or background investigation; the scope note says so explicitly. Open-source practice at 15 and 25 is limited to public events, places and organizations, with heart can-dos (15, 25) that make keeping private people private part of the standard, and "Not yet" lists looking up a classmate as a failure. Reverse image search at 15 is limited to public events. "Red team" at 90 and competing hypotheses at 40 are analytic methods, not operations. Rung 50 heart-1 teaches candour on security forms, not how to manage them.
8. **Tiers.** Every safety entry has a tier. Notes at 15, 25, 30; gate at 60 (legal risk: first work with classified or controlled information), following Health Informatics 50, and the tier rules list real legal risk as a gate. The rung 30 note covers away-from-school conferences and programs abroad; it follows the reviewed International Relations 20 and 60 notes, so note tier is kept by precedent.
9. **Voice.** "The learner" throughout; no "kid"/"kids", ages, percentages, points, borrowed words, hype or data about children.
10. **Automation check.** Sound: rung 70 checks tool output against sources, 90 sets a team's checks on AI tools, 100 reviews judgments against outcomes.

## Findings, ranked
1. **Rung 100 over-calibrated (fixed).** 100-hands-1 now reads "lead an analytic project or a small team"; 100-hands-2 "teach structured analysis to newer analysts or students in a course or workshop"; the "What it looks like" line follows. Senior leadership stays in the beyond-100 note.
2. **Rung 60 gate held for Jordan (open).** New gate; the ladder merges as Draft with the gate held, per batch precedent. The gate text is sound: accepted internship, the agency's own security process and handling training, a supervisor, nothing into personal devices, accounts or AI tools, eligibility left to the agencies.
3. **Four agency sites unopened (minor).** dni.gov, intelligence.gov, nsa.gov, dcsa.mil returned 403; not cited.

## Fixes made
- `ladders/intelligence-and-national-security/rungs/100.md`: 100-hands-1, 100-hands-2 and "What it looks like" recalibrated to a highly capable 24-year-old.

## Ready to merge
Yes, as a Draft, with the rung 60 Safety Gate held for Jordan (ops/FOR-JORDAN.md).
