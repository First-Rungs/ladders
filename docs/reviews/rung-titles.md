# Independent Review: rung 0 and rung 100 titles (PR #765)

Verdict: **PASS**

Reviewed against Jordan's ruling of 6 Dec 2026, 8:46 AM (rename the 31 generic titles; rung 0 "Before the first ___", rung 100 names the field's master-level work; Chess keeps the US Chess titles) and the proposal at job-8/rung-titles-proposal.md.

## Findings
- **Scope.** 31 titles on 18 ladders: 17 rung 0 pages ("Not started") and 14 rung 100 pages ("Master level"), exactly the proposal's audit. No "Not started" or "Master level" title remains anywhere in ladders/. Chess 90 "Expert" and 100 "Master" untouched.
- **Matches the proposal.** The six worked examples (Spanish, ASL, Piano, Drums and Percussion, Aviation Piloting, Databases) and the three named extras (English as an Additional Language, Gymnastics, Voice) are applied word for word.
- **Rung 0 follows the rule.** Each names the first thing the next rung achieves, in that ladder's words: Chess "First games", Figure Skating "First steps on the ice", Guitar "First chords and tunes", Violin "First bows and notes", Wind and Brass "First notes and tunes", Gymnastics "First classes", and so on. Reads naturally.
- **Rung 100 follows the rule.** Two to six words, no "master level", each taken from the rung's own summary and credentials: the four languages plus English and Spanish name translation and interpreting (Middlebury, Gallaudet/RID credentials); the instruments name the stage, band or orchestra and teaching room that their summaries list; Databases keeps the authored verb-phrase style.
- **Nothing else changed.** The rung-file diff is title lines only: no IDs, can-dos, placements or credentials changed.
- **Versions.** Patch bump on all 18 ladders (14 at 0.1.0 to 0.1.1, 3 at 0.1.1 to 0.1.2, Databases 1.0.0 to 1.0.1), each with a dated CHANGELOG line naming the old and new titles. Correct semver for a title-only change.
- **PACKET rule.** Clear and complete: never the two generic titles; the rung 0 and rung 100 patterns; a governing body's own title kept where it fits.
- **LOG.** One accurate dated entry.
- **CI.** `checks` green.

## Not blocking
- The proposal also mentioned a guard in `npm run check` against the generic titles; this PR adds the PACKET rule only. Worth adding in a later tools PR.
