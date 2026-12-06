# Review: Small Engine Basics 1.0.0 (skill ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Branch `parallel-09/small-engine-basics`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** After fixes: `npm test` 216 pass, 0 fail; `npm run check` all checks passed (426 ladders; the only note is the known missing field-interests rows, small-engine-repair among them); `node site/build.mjs` built 426 ladders. `api/_ladders.js` unchanged. Only `ladders/small-engine-basics/`, `docs/dossiers/small-engine-basics.md` and this review are touched (untracked, uncommitted); no new icon (`icon: small-engine-repair`, which exists).
2. **Format.** Five named rungs, 28 can-dos (5, 6, 6, 5, 6), head, hands and heart on every rung. IDs follow `small-engine-basics-<n>-<facet>-<n>`; every can-do starts with "Can" and has a mentor check; the "How a mentor checks it" lists match the front matter; required headings present. Prerequisite and next chains are unbroken; the top rung's `next` is Small Engine Repair 30. `counts_toward` names a field ladder only (small-engine-repair 25); `feeds: [small-engine-repair]`.
3. **Sources (5 WebFetch fetches; curl is refused by the proxy).**
   - Illinois 4-H Small Engines: beginner, intermediate and advanced levels (parts, tools and maintenance; engine types, compression, carburetors; diagnostic tools and teardown), a display comparing two-stroke and four-stroke engines, tune-up days and lawnmower tune-up clinics. Confirmed.
   - Colorado 4-H Small Engines: four units (Crank It Up, Warm It Up, Tune It Up, Advanced Small Engines); activities dated and initialed by a leader or parent; e-Record; display board. The `used_for` said records and exhibits were "signed" and that units ran "from manuals and spark plugs"; the page says neither (finding 2).
   - Wisconsin 4-H Small Engines Curriculum: Level 1 covers engine parts, maintenance, oil grades, spark plugs, cooling systems and safety labels; guides sold through the 4-H shop. Confirmed (rung 4 credential).
   - UGA CAES winter storage: ethanol-free fuel or a stabilizer; empty the tank into an approved container, then crank the motor to clear the carburetor; check or change the oil; check general condition. No separate plug or filter steps (finding 2). The cranking step is a start, which rung 4 already leaves to the adult or rung 5. Sound.
   - AAP HealthyChildren lawn mower safety: start and refuel outdoors; blade adjustments done by an adult with the mower off and the plug disconnected; younger children indoors or well away. Confirmed (rungs 1, 3, 5).
   - **Unverified by this review:** CDC carbon monoxide basics, 29 CFR 570.33, NIOSH Talking Safety, NIOSH noise, O*NET 49-3053.00, This Old House and WeberAuto YouTube channels. All are reused from the reviewed Small Engine Repair ladder (CDC, 570.33 and O*NET opened by that review).
4. **Originality.** 4-H and extension pages are pointed to and described in First Rungs' own words; no phrasing from Illinois, Colorado or Wisconsin 4-H, UGA or the AAP page is reused; the 4-H guides are linked through their project pages only. No merit badge title is used. Can-dos that match Small Engine Repair reuse First Rungs' own parent wording on purpose.
5. **Calibration.** Rung 1 = Small Engine Repair 0 and 5; rung 2 = 10 plus the two-stroke/four-stroke can-do from 20; rung 3 = 15; rung 4 = rest of 20; rung 5 = 25 plus a no-start check that reaches toward 30 without carburetor or starter work. Breadth on rungs 0 to 30 (WAVE-2 note 3): met; the top rung lands on field rung 25, inside the 10 to 30 band.
6. **Safety.** See points checked hardest.
7. **Voice.** "The learner" throughout; no kid/kids, ages, percentages, points, hype or Patrol Family words; no data about children; no dated plans. "Younger children" (AAP) and "hired younger teens" (paid-work note) follow the parent's approved wording. "Ear defenders" changed to "eye and hearing protection" to match the can-do it illustrates.
8. **Automation check.** Sound: 5-head-2 records fuel, air, spark and compression checks and judges a video, app or AI troubleshooting answer against them; servicing stays hands-on.
9. **Wave-two notes 1 to 8.** Note 3 met. Note 7: no brand is a subject. Notes 4, 5, 6 and 8 do not apply; 1 and 2 are drafting rules.

## Points checked hardest
- **counts_toward small-engine-repair 25 (kept), strict rule.** Every can-do of Small Engine Repair 0 to 25 checked one by one against this ladder, as in docs/reviews/lawn-care.md.
  - 0: head-1 machines (1-head-1), head-2 keep away and outdoors only (1-head-2), hands-1 tools (1-hands-1, identical), heart-1 stop and wait (1-heart-1). Met.
  - 5: head-1 parts (1-head-1), head-2 plug wire and approved can (1-head-2), hands-1 clean a cool engine (1-hands-2), hands-2 walk-round check (1-hands-2), heart-1 report a problem (1-heart-1). Met.
  - 10: head-1 four steps (2-head-1, adds the four needs), head-2 manual and labels (2-head-3, identical), hands-1 oil (2-hands-1, identical), hands-2 air filter (2-hands-2, identical), heart-1 log (2-heart-1, identical). Met.
  - 15: all six can-dos identical at 3-head-1 to 3-heart-1, and the Safety Gate entry on 3-hands-1 is the parent's 15-hands-1 entry word for word plus a mapping sentence. 3-hands-3 entry is word for word; 3-hands-2 keeps the parent's rule with the rung numbers mapped. Met, gate sign-off included.
  - 20: head-1 (2-head-2, adds reading the manual or fuel cap), head-2 (4-head-1, adds the carburetor and this machine's manual), hands-1 (4-hands-1, identical), hands-2 (4-hands-2, identical), hands-3 (4-hands-3, adds the steps), heart-1 (4-heart-1, identical). Met.
  - 25: head-1 and head-2 joined in 5-head-1, hands-1 (5-hands-1, identical), hands-2 (5-hands-2, identical), hands-3 start, test-run and stop outdoors (5-hands-3, after the tune-up), heart-1 (5-heart-1, adds untraced faults). The 5-hands-1 Safety Gate entry is the parent's 25-hands-1 entry word for word plus a mapping sentence; 5-hands-2 and the CO part of 5-hands-3 are word for word. Met, gate sign-off included.
  - 30: not met (carburetor float bowl and jet, starter rope). Placement 25 is honest; `next` is Small Engine Repair 30.
- **Gate carry-over.** Checked against `ladders/small-engine-repair/rungs/015.md`, `025.md` and the blade ruling in docs/reviews/small-engine-repair.md: blade work only with a mentor or qualified adult beside the learner every time, alone and bench-grinder sharpening only after the field's rung 35 shop gate (beyond this ladder); rung 1 keeps the blade and deck adult work.
- **No-start rules.** Spark tester only, never a hand on the wire; fuel checks outdoors on a cool engine with the fuel off; nothing poured or sprayed into the carburetor; carburetor teardown and starter ropes wait for Small Engine Repair 30. Fuel handled outdoors on a cool engine (3, 4); engines never run indoors even with a door open (1, 5, CDC as the parent cites it).
- **Paid-work note (rung 5).** The parent's rung 35 note without ages (570.33 maintenance and repair, power-driven mowers and trimmers; chain saws barred to every hired minor; apprentice and student-learner exemptions; farm rules separate; states stricter); repair for neighbours or customers follows Small Engine Repair 35. No legal advice.

## Findings, ranked
1. **Club training engines and the "family's own machines" gate (fixed).** The carried rung 15 gate covers the family's own machines, while rung 5 names a club or class training engine as a setting and its scene test-runs a donated club engine. Not work for others, but unsupervised club work was not ruled out. The 5-hands-3 safety entry now says that on a training engine the club leader or teacher is present and the program's rules apply. Gate text unchanged.
2. **Two source notes said more than their pages (fixed).** Colorado 4-H `used_for` (initialed activities, e-Record, display board, four named units) and UGA `used_for` (no separate plug or filter steps; cranking the carburetor dry) corrected in ladder.yaml and the dossier.
3. **"Ear defenders" (fixed).** Now "eye and hearing protection", as the can-do says.
4. **Unverified links (open, minor).** Listed above; the site's link check will cover them.
5. **Shared-file items (open, Follow-ups).** ICON-MAP row, `feeds` back-link on Small Engine Repair, institutions rows; already in fol06.md.

## Fixes made
- `ladders/small-engine-basics/ladder.yaml`: Colorado 4-H and UGA `used_for`.
- `ladders/small-engine-basics/rungs/tune-up-and-no-start.md`: training-engine supervision line (front matter and Safety section); scene wording.
- `ladders/small-engine-basics/CHANGELOG.md`: review line.
- `docs/dossiers/small-engine-basics.md`: UGA note; training-engine note.
- `/home/user/frtools/w2/held06.md`: pointer entry for the carried rung 15 and 25 gates (PR #TBD). `fol06.md` unchanged.

## Ready to merge
Yes, as a Draft. Rungs 3 and 5 carry the Small Engine Repair 15 and 25 gates; the pointer entry goes to Jordan with them and does not block merging a draft.
