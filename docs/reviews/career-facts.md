# Review: career facts for the field reports (PR #492)

**Verdict: PASS WITH FIXES** (independent review). Checks pass, and the generator reproduces the committed CSV. Six careers were spot-checked against the raw O*NET files, and all matched. The zone notes are First Rungs' own words.

## Fixes applied
- **Work Values ties.** 96 of 325 careers had a tie for second place. Ties now go to the value that is lower on average across all occupations; the rule is documented.
- **Job Zones 1 and 2.** O*NET 31.0 merged these two zones. The report shows the merged zone as "1 to 2 of 5, very little to some preparation", with a matching note.
- **Attribution.** The PDF footer now names the O*NET 31.0 and 30.2 Databases. It also says First Rungs selected, summarized and reworded the data, says USDOL/ETA does not endorse it, and carries the O*NET trademark notice. docs/QUESTIONNAIRE.md describes every modification.
- **Source line.** It now names only the facts on the cards that are shown.
- **Comments and names.** A stale comment was updated and a variable renamed.
- **Known gap.** 25-9011.00 is not in O*NET 31.0, so its card shows no zone. Its replacement belongs to the career-coverage work.
