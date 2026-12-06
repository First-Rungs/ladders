# Review: Who masters this field (schema, guidance, check 10 and O*NET script)

Reviewed by the Independent Review (did not write the change). Branch `who-masters/schema`, one commit on `origin/main`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (176 passing, 0 failures), `npm run check` (all checks passed, with the notice "138 field ladders without who_masters yet") and `node site/build.mjs` (370 ladders, 2828 rung pages) pass before and after the fixes. No ladder files change, so drafting threads are not blocked: a missing block is a notice until `WHO_MASTERS_REQUIRED` is set.
2. **O*NET file formats (fetched from the O*NET 30.1, 30.2 and 30.3 data dictionaries and the 30.3 release notes).**
   - `Work Styles.txt` (30.1 onward): columns O*NET-SOC Code, Element ID, Element Name, Scale ID, Data Value, Date, Domain Source; scales WI (impact, -3.00 to +3.00) and DR (distinctiveness rank; 0.00 means not ranked). The script reads these correctly and treats DR 0 as not ranked.
   - `Occupation Data.txt`: O*NET-SOC Code, Title, Description, unchanged through 30.3. Correct.
   - Interests: same columns, OI scale with element names Realistic to Conventional (IH rows are high-point codes and are correctly ignored). **But release 30.3 renamed the file from `Interests.txt` to `Career Interest Types.txt`.**
   - Work Values: EX scale with the six named values (VH high-point rows correctly ignored). **But release 30.3 dropped `Work Values.txt`**; the release notes say it is "no longer updated or included" and that developers may keep using the 30.2 file.
   - As committed, the script would stop with a file-not-found error on a real 30.3 (or 31.0) release, although the templates, fixture folder and docs all name 30.3. Fixed (below).
3. **Work style list.** The 21 element IDs and names in `catalog/work-styles.csv` match the O*NET OnLine Work Styles list (1.D.1.a to 1.D.1.i, 1.D.2.a to 1.D.2.f, 1.D.3.a to 1.D.3.d, 1.D.4.a and 1.D.4.b).
4. **Originality.** Compared each row with O*NET's definitions. The `habit` names and `grows_by` phrases are First Rungs' own: they describe an observable practice ("returning to a failed attempt and trying again with one change") rather than restating a definition ("determined to finish despite obstacles"). Only "Attention to detail" repeats O*NET's element name, which is a name, not a definition.
5. **Research citations (found on PubMed).** Roberts, Walton and Viechtbauer (2006), "Patterns of mean-level change in personality traits across the life course: a meta-analysis of longitudinal studies," *Psychological Bulletin* (PMID 16435954). Roberts, Luo, Briley, Chow, Su and Hill (2017), "A systematic review of personality trait change through intervention," *Psychological Bulletin* (PMID 28054797). Both are real and support the claims made. Abstracts only; full texts not reopened.
6. **Credit.** Checked against O*NET's database license page. The original credit left out the release number, which the required wording includes ("information from the O*NET [release] Database"), and dropped a comma from "approved, endorsed, or tested". Fixed.
7. **Voice and words.** Formal, plain voice. No Patrol Family words, missions, "kid", hype or ages in any added text. Habits are framed as tendencies grown on the rungs ("tend to", "how it grows").

## Script logic
- `newestRelease` sorts numerically by part, so 30.10 comes after 30.3. Correct (now covered by a test).
- `parseCsv` handles quotes, doubled quotes, CRLF and blank lines. A UTF-8 byte-order mark at the start of a catalog file would spoil the first header name; the catalog files have none today.
- Codes with no Work Styles data are left out of the average and counted in `note`; a field with none gets a row saying to write it as `authored`. Correct.
- Tie-breaks (impact, then the number of careers ranking the style as distinctive, then name) match docs/WHO-MASTERS.md.
- A career or field with no interest scores was written as `R:0;I:0;...`, which reads as real scores on a 1 to 7 scale. Now left blank.

## Check 10 wording
- **No false positives found on real wording:** "natural history", "natural light", "Natural Resources" and "naturally curious" pass.
- **False positive (fixed):** `natural[- ]ear` had no closing word boundary, so "natural earth pigments" fired. `born [a-z]+ers?` fired on "born under" and "born after". Both tightened.
- **Gaps (fixed):** "a natural at", "naturals", "born to" (the docs say the brand line stays out of these blocks but nothing enforced it), "a gift for" and "prodigy" now fire.
- **Deliberate over-firing (left as is):** `talent` fires on "talent agents", "talent show" and proper names such as a "Talent Search" program. Check 10 reads only the `who_masters` text, so a writer can rephrase; no existing ladder is affected.

## Fixes applied (working tree, not committed)
1. `tools/who-masters.mjs`: reads `Career Interest Types.txt` (30.3 onward) or `Interests.txt` (before); when `Work Values.txt` is missing, reads it from the newest older release folder beside it (30.2) and records that release in a new `values_release` column in both output files; fails with a clear message when no interests file exists; blank interests instead of zeros; `compareReleases` exported and shared with `newestRelease`; header comment explains the 30.3 changes.
2. Test fixture now matches 30.3: `tests/fixtures/onet/30.3/Interests.txt` renamed to `Career Interest Types.txt`, and `Work Values.txt` moved to `tests/fixtures/onet/30.2/`.
3. `tests/who-masters.test.mjs`: new test for release ordering, 30.3 and older file names and the Work Values fallback; `values_release` asserted; more fixed-gift and must-pass phrases.
4. `tools/check.mjs`: regexes tightened and extended as above; header comment lists the words.
5. `docs/WHO-MASTERS.md`: file names and the 30.2 Work Values step; banned-word list matches the check; credit names the release and follows O*NET's wording.

## Left for the author
1. **Where the O*NET files live.** `data/onet/` does not exist and is not in `.gitignore`. Decide whether the unchanged text release (30.3 plus 30.2's Work Values) is committed or downloaded by maintainers, and say which in docs/WHO-MASTERS.md. O*NET 31.0 is out (August 2026); the templates' `"30.3"` should follow whatever release is actually used.
2. **Schema `basis`.** `method: onet-careers` does not require `onet_release` or a non-empty `careers`. An `if`/`then` would catch a block copied from the template with `careers: []`; add it once the backfill threads are filling the field from `catalog/field-traits.csv`.
3. **`work_style` cross-check.** The schema checks the ID's shape only. Check 10 could confirm that each `work_style` is one of the 21 IDs in `catalog/work-styles.csv`.
4. **Two rows in `catalog/work-styles.csv` drift in meaning.** Humility as "Learning from others" moves from modesty toward asking for feedback; Social Orientation as "Enjoying working with people" names a liking, not a habit that grows. Both are defensible; consider "Staying modest about the work" and "Working alongside people" if a closer match is wanted.
5. **Site and report.** docs/WHO-MASTERS.md describes the ladder-page block and the fields-to-explore column, but neither is built in this change. Mark them as planned in the Status section or add them in a follow-up.
