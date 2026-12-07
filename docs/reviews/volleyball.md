# Review: Volleyball 1.0.0 (field ladder, new draft)

Independent Review (did not write the draft). Pull request #750, branch `parallel-01/volleyball`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `node tools/check.mjs` passes locally; the full test suite and site build are left to the green `checks` run on the branch (the shared machine is short on memory).
2. **Format.** Fifteen rungs (0, 5, 10, 15, 20, 25, 30, 35, 40, then every ten to 100), three to five can-dos each, head, hands and heart on every rung; every can-do starts with "Can", is observable and has a mentor check. One ladder serves indoor and beach play; sitting volleyball shares the playing rungs where a coach confirms the fit.
3. **Calibration.** 100 is a core role, year after year, on a top professional team or a senior national team at an FIVB World Championship or the Olympic Games, indoor or beach, with court sessions for elite young players and model habits. This follows the sports field precedent exactly (Basketball, Soccer and Football 100). Pathway bands match the neighbours: club and middle school 15 to 25, high school and high club 30 to 50, college 60 to 70, professional 70 to 90. Rungs 0 to 20 carry the passing and setting (hands-1) and serving (hands-2) strands named in the scope for the two skill ladders still to come.
4. **workforce_entry.** Unset, with the reason in the scope and dossier: professional play is not an entry-level job, and coaching or officiating roles are not borrowed (docs/FIRST-JOB.md, 6 Dec 2026 sports-field rule), as on Football, Soccer and Basketball.
5. **who_masters.** `onet-careers` with 27-2021.00, matching `catalog/field-traits.csv`; five habits, each grown on named rungs; no fixed-gift words.
6. **Sources and links.** Every URL resolves (curl, 200) except CDC HEADS UP (403 to this proxy; cited by live ladders, marked unverified). USA Volleyball's coaches page, opened, says IMPACT is the minimum coach education for junior club coaches and SafeSport training is required before working with athletes; the rung 60 credential note is accurate.
7. **Originality.** Six-word overlap against the cited USA Volleyball pages (coaches, officials, parents, Try Volleyball, National Team Development Program, Path to the Podium) and the FIVB home page: only proper names ("USA Volleyball National Team Development Program", the FIVB's full name). Rung text is First Rungs' own.
8. **Safety tiers and gate reuse.** Every entry has a tier. New gate: going to the floor at 25 (hands-2), following the ratified Goalkeeping diving pattern; nothing below 25 asks for it; held for Jordan. The helper gates (30 line judge and scorer, 50 giving back), the strength gate (35, jump counts added) and the coaching safeguarding gate (60) reuse Basketball's text with volleyball's roles (the region's officials chair) and fit. Jumping at the net (15) is a parent note, like Basketball's ungated jumping; option (c) in the held entry lets Jordan gate it.
9. **Voice and icon.** "The learner" throughout; "child" only for younger players a learner protects; no "kid"/"kids", ages, percentages, points, borrowed idiom or hype. `icon: volleyball` matches the ICON-MAP row and icons/volleyball.svg on main.

## Findings and fixes
1. **Interest profile missing.** No row in `catalog/field-riasec.csv` or `catalog/field-interests.csv`, so the questionnaire would leave Volleyball out. Fixed: both rows added, matching Basketball and Soccer (RSE; 27-2021.00, 27-2022.00, 27-2023.00, 29-9091.00, 29-1128.00, 39-9031.00; the same six-score mean).
2. **"Ratified" overstated.** The held entries called the helper, strength and coaching gates "ratified Basketball gates"; the 6 Dec ratification record lists only Basketball's drawing-a-charge gate. Fixed to "the Basketball gates merged on main" in the batch file and ops/FOR-JORDAN.md.

The rung 25 gate is held for Jordan; the ladder merges as Draft, following the batch precedent.

## Follow-up, 7 Dec 2026 (cleanup-7dec)
- Field-traits career set aligned with Tennis and with Volleyball's own field-interests row (six sport careers instead of 27-2021.00 alone), as the Tennis review flagged; who_masters rewritten from the regenerated row. `feeds` back-link to Sports Officiating added.
