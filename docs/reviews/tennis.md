# Review: Tennis 0.1.0 (reference field ladder)

Written by the Independent Review for stream Parallel leftovers (did not write the draft), on branch `wave-left/tennis`, 7 Dec 2026.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and checks.** `node tools/check.mjs` passes after the fix; the full `npm test` and site build run in CI `checks`, which must be green before merge.
2. **Scope of the change.** `ladders/tennis/`, the `tennis` rows in `catalog/field-interests.csv`, `catalog/field-riasec.csv` and `catalog/field-traits.csv`, one LOG line and the ticked batch line. The catalog row (reference, USTA NTRP), breadth row and icon mapping (`tennis,tennis-strokes`) were already on main.
3. **Format (reference, light rung pages per the 6 Dec ruling, option B).** Rungs 0 to 100 at every 10, each with a page: summary in First Rungs' own words, evidence, safety, credentials and three kinds of ways to learn; no can-dos, no "What it looks like" or "Not yet". `external_standard` is a list (NTRP and WTN side by side). Rung 0 is "Before the first rally"; rung 100 is "Nationally ranked tournament player", with no "master level". Version 0.1.0, draft.
4. **Sources (opened with curl, 7 Dec 2026).**
   - USTA, Understanding NTRP ratings: 1.5 beginner; 6.0 has had intensive training, has likely played international or top collegiate competition and has a national ranking; 6.5 and 7.0 are world-class. Confirmed; the rung 100 summary is a fair paraphrase in First Rungs' words.
   - USTA, ITF World Tennis Number: a 40 to 1 scale, 40 a beginner and 1 an elite professional, separate singles and doubles numbers, and "no direct one-to-one comparison between NTRP and WTN". Confirmed; placing only WTN 40 at rung 10 is the honest choice.
   - All ten URLs in the ladder return 200.
5. **Originality.** No NTRP level description is reproduced; each rung summary is a short restatement and points the reader to the USTA for the text.

## Points checked hardest
- **Calibration of 100.** NTRP 6.0 (intensive training, top collegiate or international play, a national ranking) matches "a highly capable 24-year-old" at master level in a sport; 6.5 and 7.0 sit past 100, as the scope says. One half-level a rung is even and defensible.
- **who_masters and the field-traits row.** The row was a placeholder ("write who_masters with basis.method authored"); the builder filled it from six sport careers, the same set Volleyball uses in `field-interests.csv`. Habits are in the row's order (Dependability, Self-Confidence, Self-Control, Stress Tolerance, Perseverance), are framed as grown on the rungs, and use no fixed-gift words. Informational: Volleyball's own `field-traits.csv` row uses 27-2021.00 alone, so the two sport rows are built from different career sets; the habit set would be the same either way. Left for Catalog & Taxonomy.
- **workforce_entry unset: agree.** A sport field with no paid entry role of its own; coaching belongs to Coaching. Matches Volleyball and docs/FIRST-JOB.md.
- **Safety.** No can-dos, so no Safety Gates; the shared safety paragraph (warm-up, water, heat and lightning, a coach introducing new strokes to protect shoulder and elbow) is plain guidance.

## Findings (fixed on the branch)
1. The who_masters habit Self-control says "From rung 30 the learner calls lines fairly in matches without an umpire", but rung 30's summary did not mention it. Added "calling the lines on their own side fairly when there is no umpire" to the rung 30 summary.
