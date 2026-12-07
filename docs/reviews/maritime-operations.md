# Review: Commercial Maritime Operations 1.0.0 (field ladder)

Written by the Independent Review for stream Parallel leftovers (did not write the draft), on branch `wave-left/maritime-operations`, 7 Dec 2026.

**Verdict: PASS WITH FIXES** (three new Safety Gates held for Jordan; merged as Draft with the gate text in place)

## Checks
1. **Build and checks.** `node tools/check.mjs` passes; the full `npm test` and site build run in CI `checks`, which must be green before merge.
2. **Scope of the change.** The ladder (Transportation & logistics, as the catalog row says), ICON-MAP row (shares Seamanship and Boating's icon), new rows in field-interests (RCE), field-traits, field-riasec and careers, the held entry in ops/FOR-JORDAN.md, one LOG line and the ticked batch line.
3. **Format.** Rungs 0 to 100 at every 10, 35 can-dos, head, hands and heart on every rung; every can-do starts with "Can" and is observable; required headings present; three or more kinds of ways to learn. Rung 0 "Before the first ship watched"; rung 100 "Senior ship's officer". `workforce_entry` at 50 (ordinary seaman, deckhand, wiper).
4. **Licensed-fields ruling.** First officer license (third mate or third assistant engineer) at 70, inside the 70 to 80 band; master and chief engineer licenses past 100. Ratings and endorsements (MMC with entry rating and STCW basic training at 50; AB or QMED at 60; second officer at 90; chief mate or first assistant engineer at 100) follow the Coast Guard's credential order.
5. **Sources and links (7 Dec 2026).** 8 of 11 URLs return 200 (46 CFR Parts 11 and 12 on eCFR, IMO STCW, O*NET, SUNY Maritime). The Coast Guard NMC pages and Sea Cadets return 403 to this network (already cited in the repo; unverified here), and one Open Library search timed out once. Rules are pointed to, never restated.
6. **Originality.** Rung text is First Rungs' own.

## Points checked hardest
- **Rungs 10 and 20 reuse: confirmed.** The Seamanship and Boating gates were approved by Jordan (batch 01 record in `ops/ratified/held-safety-gates-2026-12-06.csv`), and the rung 5 and 15 texts on main match what is restated here, including the water rescue line (call, reach, throw, row).
- **New gates.** Youth training vessels at 30 (recognized program, drills, parent agrees to every voyage), first paid work aboard at 50 (credential, STCW basic training, never in the bight of a line, enclosed spaces by permit after gas testing, Coast Guard and company age rules), and deck machinery and engine room at 60 (lockout, hot-work permit and fire watch, harness aloft) match the hazards. Agree with recommendation (a).
- **Automation check.** Rung 80 judges automated bridge and engine systems and knows when to stop trusting them. Sound.

## Findings
1. **Held gates only in ops/FOR-JORDAN.md.** Added a pointer in the batch file's "Held for Jordan" section, as COMMON.md asks (fixed).
