# Review: Rail Operations 1.0.0 (field ladder)

Written by the Independent Review for stream Parallel leftovers (did not write the draft), on branch `wave-left/rail-operations`, 7 Dec 2026.

**Verdict: PASS WITH FIXES** (two new Safety Gates held for Jordan; merged as Draft with the gate text in place, as on earlier batches)

## Checks
1. **Build and checks.** `node tools/check.mjs` passes after the fixes; the full `npm test` and site build run in CI `checks`, which must be green before merge.
2. **Scope of the change.** The ladder, its icon mapping (shares Railroading's icon), new rows in field-interests (RCE), field-traits, field-riasec, careers, career-traits and career-interests, the held entry in ops/FOR-JORDAN.md, one LOG line and the ticked batch line. Catalog and breadth rows were already on main. The six careers are the right O*NET codes (locomotive engineers; conductors and yardmasters; brake, signal and switch operators; rail yard engineers; subway and streetcar operators; signal and track switch repairers).
3. **Format.** Rungs 0 to 100 at every 10, 37 can-dos, head, hands and heart on every rung, every can-do starts with "Can" and is observable; required headings present; three or more kinds of ways to learn. Rung 0 "Before the first safe look at a railroad"; rung 100 "Directs rail operations across a network". `workforce_entry` at 40 (conductor trainee, track laborer, signal trainee) with a rung-text basis. `who_masters` habits follow the field-traits row and are grown on named rungs; no fixed-gift words.
4. **Sources and links.** 14 of 15 URLs return 200 on 7 Dec 2026, including eCFR Parts 214 (roadway worker protection), 236 (signals and train control), 240 (engineer certification), 242 (conductor certification) and 270 (system safety program), RailTEC, AAR, AREMA, NTSB rail investigations, Heritage Rail Alliance and O*NET. `https://oli.org/kids` (Operation Lifesaver) returns 403 to this network; unverified here, and already cited elsewhere in the repo. Federal rules are pointed to, never restated.
5. **Originality.** Rung text is First Rungs' own.

## Points checked hardest
- **Credentials and calibration.** Conductor certification (Part 242) at 50 and engineer certification (Part 240) at 60 match the federal parts. The licensed-fields ruling places a base license near 70 to 80; FRA certification follows a few months of employer training and is closer to an entry credential than a master's license, so 50 and 60 are defensible. Supervisor at 70, terminal or division manager at 80, network operations and safety leadership at 90 and master's-level rail capacity, operations research and safety science at 100 give a clear top. Informational for Jordan's calibration pass, not changed.
- **Safety.** Rung 0 watches trains only from a public place with an adult; no learner goes onto track or property except in a role a railroad assigns (scope). The two new gates (30 heritage railroad volunteering, 40 first paid railroad work) are well drawn and properly held in ops/FOR-JORDAN.md and now in the batch file's Held section. Agree with recommendation (a).
- **Automation check.** Rung 90 judges and improves train control, planning software and automated inspection and decides where people stay in the loop. Sound.

## Findings, ranked (fixed on the branch)
1. **Rung 10 crossing can-do had no gate.** `rail-operations-10-hands-1` (crossing at a marked crossing on foot or by bike) is the same act the Railroading skill ladder gates at `railroading-1-hands-1`. Added that gate's text as a reuse (no new gate).
2. **Held gates were only in ops/FOR-JORDAN.md.** Added the entry to the batch file's "Held for Jordan" section and a Log line, as COMMON.md asks.
