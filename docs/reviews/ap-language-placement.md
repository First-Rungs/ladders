# Review: AP language placement (PR #778)

Reviewed 6 Dec 2026 by an Independent Review run (did not write the change). Branch `ladder/ap-language-placement`.

**Verdict: PASS WITH FIXES**

## What was checked against the College Board
The College Board course and exam descriptions were downloaded from apcentral.collegeboard.org and read:
- **AP French, German, Italian and Spanish Language and Culture:** "Intermediate to Advanced range" of the ACTFL Performance Descriptors, and "approximately equivalent to an upper intermediate college-level course". A strong score read at Advanced Low = rung 60 is right on the ACTFL spine these ladders share (Intermediate High = 50, Advanced Low = 60).
- **AP Chinese and AP Japanese Language and Culture:** "Intermediate to Pre-Advanced range" and "an intermediate college-level course". Rung 50 (Intermediate High) is consistent: Pre-Advanced is not Advanced, and the college equivalent is one step lower.
- **AP Spanish Literature and Culture:** "Intermediate High to Advanced Mid". Rung 70 (Advanced Mid, the top of its range) is consistent with Language at 60.
- **AP Latin at 60** (latin-and-classical-greek, an authored ladder with no ACTFL spine) matches the 60 used for other AP exams across First Rungs (chemistry, physics and others). Consistent; no change needed.
The College Board publishes no score-to-ACTFL table, so all AP rungs stay labelled as proposals, as they are.

## Findings
1. **Version clash with main (fixed).** Main had already bumped French to 0.1.1, Japanese to 0.1.1, Mandarin Chinese to 0.1.2 and Spanish to 0.1.2 for the 6 Dec rung-title renames, so this PR's bumps collided. Each ladder now takes its own patch: French 0.1.2, Japanese 0.1.2, Mandarin Chinese 0.1.3, Spanish 0.1.3, each with its own changelog entry above the title entry.
2. **Stale article lines (fixed).** articles/french.md and articles/spanish.md still said the AP Language exam sits at about rung 50; now about rung 60, matching the ladders. No other wording changed.
3. **Minor, not fixed:** docs/dossiers/french.md and spanish.md record the original 50 placement as drafting history; left as is.
4. Rung pages: French and Spanish 050 drop the AP credential and 060 add it with matching summary and evidence; the AP course stays as a way to learn at 40 and 50, which is right.

## Ready to merge
Yes. Nothing for Jordan.
