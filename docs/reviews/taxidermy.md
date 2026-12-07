# Review: Taxidermy 1.0.0 (field ladder)

Written by the Independent Review for stream Parallel leftovers (did not write the draft), on branch `wave-left/taxidermy`, 7 Dec 2026.

**Verdict: PASS WITH FIXES** (three new Safety Gates held for Jordan; merged as Draft with the gate text in place)

## Checks
1. **Build and checks.** `node tools/check.mjs` passes after the fix; the full `npm test` and site build run in CI `checks`, which must be green before merge.
2. **Scope of the change.** The ladder, new icon (a mounted antlered head with green antlers) and ICON-MAP row, field-interests (RIC, `authored` basis since no O*NET occupation matches the field), field-traits and field-riasec from the listed careers, careers rows, the held entry in ops/FOR-JORDAN.md, one LOG line and the ticked batch line.
3. **Format.** Rungs 0 to 100 at every 10, 33 can-dos, head, hands and heart on every rung; every can-do starts with "Can" and is observable; required headings present; three or more kinds of ways to learn. Rung 0 "Before the first animal studied up close"; rung 100 "Master taxidermist and preparator". `workforce_entry` at 50 (taxidermy studio assistant); state license and federal migratory bird taxidermy permit at 60.
4. **Sources and links (7 Dec 2026).** 9 of 10 URLs return 200 (USFWS Migratory Bird Treaty Act page, 50 CFR Part 21 on eCFR, NTA, AFWA, O*NET, AAM, Open Library); taxidermy.net answers 202 (live). Wildlife laws are pointed to, never restated; the learner checks the current rules before any specimen.
5. **Originality.** Rung text is First Rungs' own.

## Points checked hardest
- **Wildlife law and legal risk.** Rungs 0 to 20 use no real specimens; rung 10 teaches that most wild bird parts may not be kept; rung 30's gate requires the learner and a parent to confirm a specimen is lawful (never a migratory or protected bird or salvaged wildlife without the agency's permission) and a licensed mentor. Licensed work at 60 names the state license and the federal permit. Sound, and the legal check rightly sits in a gate.
- **Chemicals and blades.** No arsenic or banned preservatives; tanning chemicals by the safety data sheet; machines after training; museum conservation at 90 names arsenic in old mounts as a hazard. Agree with recommendation (a).
- **Automation check.** Rung 90 judges 3D scanning and printed forms. Sound.

## Findings, ranked (fixed on the branch)
1. **Rung 60 head and heart overlapped.** The head can-do ended "and refuse unlawful jobs", which the heart can-do already asks ("turn down a job the law forbids"). The head can-do now asks for the permits and records each specimen needs.
2. **Held gates only in ops/FOR-JORDAN.md.** Added a pointer in the batch file's "Held for Jordan" section, as COMMON.md asks.
