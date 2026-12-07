# Review: Process and Plant Operations 1.0.0 (field ladder)

Written by the Independent Review for stream Parallel leftovers (did not write the draft), on branch `wave-left/process-plant-operations`, 7 Dec 2026.

**Verdict: PASS WITH FIXES** (three new Safety Gates held for Jordan; merged as Draft with the gate text in place)

## Checks
1. **Build and checks.** `node tools/check.mjs` passes after the fix; the full `npm test` and site build run in CI `checks`, which must be green before merge.
2. **Scope of the change.** The ladder, new icon (a tank, pipes and a green valve) and ICON-MAP row, new rows in field-interests (RCI), field-traits (over the catalog's ten operator occupations), field-riasec and careers, the held entry in ops/FOR-JORDAN.md, one LOG line and the ticked batch line. Catalog and breadth rows were already on main.
3. **Format.** Rungs 0 to 100 at every 10, 33 can-dos, head, hands and heart on every rung; every can-do starts with "Can" and is observable; required headings present; three or more kinds of ways to learn. Rung 0 "Before the first look at where water comes from"; rung 100 "Leads plant operations". `workforce_entry` at 50 (operator trainee, field operator helper, utility operator).
4. **Sources and links (7 Dec 2026).** 12 of 14 URLs return 200 (OSHA PSM on eCFR, NAPTA, CSB, EPA operator certification, AWWA, ISA CCST, NRC operator licensing, O*NET). Manufacturing Day returns 403 (bot blocking) and one Open Library search timed out once (the same service answered 200 for other searches today). Rules are pointed to, never restated.
5. **Originality.** Rung text is First Rungs' own.

## Points checked hardest
- **Safety.** Public plant tours at 30 as a parent note (the plant's escort, marked route and gear, a teacher or parent in the group) is the right tier. Gates at 40 (pilot plant under the instructor), 50 (first paid work, never alone in a unit, youth-labor limits checked) and 60 (qualified equipment only, lockout/tagout, line-breaking and confined-space permits, gas testing) match the hazards. Agree with recommendation (a). Informational: rung 20's model water filter needs no entry, but a reader may want "the filtered water is not for drinking" in a later patch.
- **Credentials.** NAPTA-aligned associate degree at 40, registered apprenticeship at 60, state water operator certification and ISA CCST at 70, NRC reactor operator license at 80 are correctly named and placed.
- **Automation check.** Rung 90 judges alarm systems and automation and decides what operators still watch. Sound.

## Findings, ranked (fixed on the branch)
1. **Rung 10's heart can-do repeated its hands can-do** ("keep the readings going for the whole month" beside "read the meter weekly for a month"). Replaced with a real heart can-do: sharing the chart with the household and suggesting one way to use less, without blaming anyone, with a matching mentor check.
2. **Held gates only in ops/FOR-JORDAN.md.** Added a pointer in the batch file's "Held for Jordan" section, as COMMON.md asks.
