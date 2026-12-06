# Review: calibration tool and calibration patch bumps

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the work). Pull request #39, branch `site/calibration`.

**Verdict: PASS WITH FIXES**

Not a ladder. Adds `tools/calibration.mjs` (`npm run calibration`, report only, exits 0, not in CI checks), its tests in `npm test`, and four patch bumps found by its first run.

## Checks
1. **Build and tests.** `npm ci`, `npm test` (38/38 before fixes, 42/42 after), `node tools/check.mjs` and `BASE_REF=origin/main node tools/check.mjs` (15 ladders, IDs compared with main, all pass), `node site/build.mjs` (15 ladders, 145 rung pages) all pass. `npm run calibration` runs on the branch merged with current main.
2. **Matching logic.** Two listings are joined by a normalised name (parentheticals, Scouting tags, score clauses, "exam", stopwords and word order set aside) or by a shared URL. I dumped every group with differing names and every URL used under more than one name.
   - **False merge found (fixed).** The URL guard only refused a URL when one ladder used it for two names. A page used by ladder A for one credential and by ladder B for a different one still joined them. That is how Reading's "Scholastic, Critical Essay" and Writing's "Scholastic, writing categories (regional Gold Key)" were joined: the only thing they share is the bare home page `artandwriting.org`. Two ladders each listing one 4-H Cooking level against the shared curriculum page would have merged the same way.
   - **Misses.** Compared every pair of groups across ladders with 40% or more word overlap. None is a miss; all are distinct credentials (different merit badges, different master's degrees, AP English Literature vs Language, different pattern classes). TRUST is joined correctly although the two ladders word it differently.
   - **Known limits (not fixed, report-only tool):** name matching drops parentheticals, so a level written in brackets ("(Gold Key)" vs "(Silver Key)") would join two levels of one award. That gives a false alarm, not a silent miss. A credential on a skill ladder is compared only with the field ladders it counts toward, and one placement per field ladder is compared (the lowest).
   - **Placement pick.** With two crosswalk entries for one credential on one ladder, the last one won rather than the lowest; fixed.
3. **Tests.** The original five tests are meaningful (name normalisation, drift, explained, skill-ladder rule, shared page within one ladder). Added four for the fixes: a shared page across ladders, a bare home page, one credential named two ways on one URL, and two crosswalk entries on one ladder.
4. **Patch bumps.** AI 1.0.0 → 1.0.1, Reading 1.1.0 → 1.1.1, RC Airplane Flying 1.0.1 → 1.0.2, Smoothie Making 1.0.0 → 1.0.1. Each has a CHANGELOG line, no can-do text or ID changed (checker confirms against main). Credential removals and notes are patch-sized.
5. **Justifications.**
   - **ServSafe Food Handler off Smoothie Making: right.** Culinary Arts places it at 40; finishing Smoothie Making counts toward Culinary Arts 10. It stays as a way to learn on Own Recipe and the source's `used_for` says so.
   - **AP CSA on AI: annotation was not honest; changed to removal.** AI rung 40 ("Builds a first model in code") is training and testing a classifier in Python, reading its errors, and checking a dataset for who it leaves out. AP CSA is Java: using objects, selection and iteration, class creation, data collections (College Board course page, checked). The 2025 revision adds data sets and data-collection ethics, but no machine learning. It shows none of rung 40's can-dos, so "sits a rung lower" still overstated it, and moving it to 50 would overstate it more. Following the ServSafe precedent it is no longer an AI credential; it is listed under rung 40's ways to learn as a programming foundation, with the reason on the rung page, CHANGELOG and dossier. Software Development keeps it at 50.
   - **AP CSP at AI 30 vs Software Development 40: annotation fair.** AI 30 is using AI tools with judgment, including privacy settings and honest use. CSP's Data and Impact of Computing big ideas (about 40% to 50% of the exam weighting, course page) overlap the privacy and impact can-dos, and the note says plainly that it is not AI-specific. A partial match flagged as such. College Board is redesigning CSP for 2027–28 around working with AI; revisit then.
   - **Sportsman class: annotation true.** RC Airplane Flying's Field-Ready Pilot flies an entry-class sequence (readiness), which matches RC Aviation 40 (loops, rolls, stall turns). RC Aviation 50 asks for flying a beginner-class sequence in a sanctioned contest, and its crosswalk says "competing in the class". Different achievements, correctly explained.
   - **Scholastic: note true, but no longer grouped.** Critical Essay (any regional award, on Reading 55) and a regional Gold Key in any writing category (Writing 60) are different categories and award levels, so 55 vs 60 is consistent. After the URL fix the tool no longer treats them as one credential; the Reading note stays because it is accurate and helps a human reader. Minor: Reading 55's rung page says "regional or national award", while the note says "any regional award"; a national medal reads nearer 70 on Writing. Leave to the next Reading review.
6. **Format, voice, separation.** Notes and CHANGELOG lines are plain, no ages, percentages or points in rung text, "kids" not "children", no borrowed brand words, no kid data.

## Fixes made (separate commit)
- `tools/calibration.mjs`: a URL joins two listings only when it has a path, no ladder uses it for two names, and every word of one name appears in the other (checked pair by pair). Placement uses the lowest crosswalk entry.
- `tests/calibration.test.mjs`: four new tests (above).
- Artificial Intelligence 1.0.1: AP CSA removed from the crosswalk and rung 40 credentials, added to rung 40 ways to learn with the reason; CHANGELOG and dossier updated.
- `docs/reviews/calibration-2026-12-04.md`: finding 2 and the matching description brought in line.

Report after fixes: 132 distinct credentials, drift 0, explained 2 (AP CSP, Sportsman), 8 within-ladder listings (unchanged, all intended).

## Ready to merge
Yes. No rulings needed.
