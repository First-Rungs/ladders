# Review: Podiatry 1.0.0 (field ladder)

Written by the Independent Review for stream Parallel leftovers (did not write the draft), on branch `wave-left/podiatry`, 7 Dec 2026.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and checks.** `node tools/check.mjs` passes after the fixes; the full `npm test` and site build run in CI `checks`, which must be green before merge.
2. **Scope of the change.** The ladder, new icon (a foot with a green medical cross, a health sign rather than a faith sign) and ICON-MAP row, new rows in field-interests (ISR), field-traits, field-riasec and careers, one LOG line and the ticked batch line. Catalog and breadth rows were already on main.
3. **Format.** Rungs 0 to 100 at every 10, 38 can-dos, head, hands and heart on every rung; every can-do starts with "Can" and is observable; required headings present; three or more kinds of ways to learn. Rung 0 "Before the first question about feet"; rung 100 "Ready for podiatric residency".
4. **Doctoral exception.** PACKET records Podiatry as added to the 6 Dec doctoral-health ruling by precedent (Coordinator; Jordan may overrule). The scope note says so: CPME-accredited school entry at 70, APMLE Part I at 80, Parts I and II and the DPM at 100, residency, Part III, state license and board certification past 100. `workforce_entry` at 100 (podiatric resident), as Medicine does, with the reason in the basis note.
5. **Sources and links (7 Dec 2026).** 17 of 20 URLs return 200 (AACPM, APMA, APMSA on the APMLE parts, CASPR, O*NET and others). CPME, NBPME and the AHA BLS page return 403 to this network (bot blocking; unverified here). Exams and procedures are pointed to, never restated or taught.
6. **Originality.** Rung text is First Rungs' own; the safety text is First Rungs' own Medicine text, reused with the role names changed.

## Points checked hardest
- **Gate mapping, can-do by can-do.** Rungs 40 (shadowing gate, volunteer note), 50 (hands-on care in a certified role), 60 (patient contact gate, research note), 70 (student sees patients only within the curriculum), 80 (examinations under a supervising physician), 90 (clerkship care and signed notes) and 100 (sub-internship and consent) each match the Medicine entry at the same rung in tier and substance. Medicine 50's first entry ("no hands-on care until a state-approved program") is not repeated, but the podiatry 50 gate already says care happens only inside such a program or certification; acceptable. No new gate, so nothing goes to Jordan.
- **No hands-on care before 50.** Rungs 0 to 30 are self-care, anatomy and first aid; 40 is watching and non-clinical volunteering. Sound.

## Findings, ranked (fixed on the branch)
1. **AI note missing.** Rung 90 hands-2 lets the learner "check and correct a tool's draft" of a note, but the Medicine AI privacy note (Medicine rung 80, hands-3: only permitted AI tools, no patient information in public tools) was not carried over. Added as a parent note on `podiatry-90-hands-2`.
2. **"Ratified" overstated.** Every entry began "Applies the ratified Medicine rung N gate"; the 6 Dec ratification record lists only Medicine's rung 50 gate, and one of the entries so labelled is a note. Reworded to "As on Medicine rung N:" in the rungs, scope and CHANGELOG.
3. **Wrong license name.** Rung 100 said independent practice needs "a state medical license"; podiatrists hold a state podiatric medical license. Fixed.
