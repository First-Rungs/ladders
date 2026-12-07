# Review: questionnaire interest profiles for six field ladders (stream "Small fixes", part 3)

Reviewed 7 Dec 2026 by the independent reviewer for stream "Small fixes" (did not write the change). PR #818, branch `fix-7dec/interest-profiles`.

**Verdict: PASS**

## Checks
1. **Coverage.** After this change every ladder with `size: field` has a row in catalog/field-interests.csv (script check over ladders/*/ladder.yaml: none missing). The six added are American Football, Baseball and Softball, Cosmetology, Emergency Communications, Sculpture and Wood Products Manufacturing.
2. **Scores are O*NET's, not hand-made.** catalog/field-riasec.csv and catalog/career-interests.csv were rebuilt by tools/field-riasec.mjs from data/onet/31.0. The rebuild also re-sorts two earlier rows (intelligence-and-national-security, building-maintenance-and-services) and three career rows into code order; values unchanged.
3. **Holland letters.** Each new code is the top three of its field-riasec row: American Football and Baseball and Softball RSE (same six-career set as Basketball, Soccer and Volleyball), Cosmetology RSC (S 4.02, C 3.53 just above A 3.51), Emergency Communications RCS, Sculpture ARC (C 3.02 above I 2.89), Wood Products Manufacturing RCI.
4. **Career sets.** Each set is six O*NET occupations that do the field's work or teach it; reasonable and easy to undo. 51-7099.00 is left out of Wood Products because O*NET 31.0 gives it no interest scores, as the tool notes.
5. **careers.csv.** The nine new titles match O*NET 31.0 Occupation Data exactly. Adding careers rows with a ladder's career links follows precedent (ladder PRs #767, #790, #791).
6. **No data about children; no Patrol Family wording; LOG line present.**
