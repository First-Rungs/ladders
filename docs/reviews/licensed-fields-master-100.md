# Independent Review: licensed fields, master level at 100 (Nursing 2.0.0, EMS 2.0.0, Early Childhood 1.1.0; PR #98)

Reviewed 4 Dec 2026 by Independent Review (a fresh run that did not write the change). Branch `ladder/licensed-fields-master-100`. Applies Jordan's ruling of 4 Dec 2026: licensed fields put master level at 100; the base license sits around 70 to 80.

## Verdict: PASS WITH FIXES

The rescale maps are complete and correct, the versions are right, Safety Gates are intact and no clinical procedure is taught. One substantive fix made: EMS rung 100 no longer requires an IBSC board certification (see below). Nothing blocks merging as a Draft.

## What was checked

**Rescale maps, verified by script against origin/main** (reads every `- id:` on main and on the branch, the map, and the can-do text and mentor check on both sides).
- Nursing: 59 IDs on main, 59 map rows; every old ID appears exactly once; every `new_id` exists on the branch; no splits, merges or `retired`. Old 70 to 100 shift one rung down (70 to 65, 80 to 70, 90 to 80, 100 to 90); 0 to 60 unchanged. Every mapped can-do's facet, text and mentor check are identical on both sides, so `unchanged (old rung N is new M)` is true on every row. The six `nursing-100-*` IDs are new can-dos with new meanings (the old ones now live at 90), which the major version and map handle.
- EMS: 57 IDs on main, 57 rows; same results (old 90 had five can-dos, all mapped). Six new `emergency-medical-services-100-*` IDs.
- Early Childhood: no map, and none needed: all 55 IDs on main are on the branch with identical text and checks; one new ID, `early-childhood-and-childcare-100-head-2`. 1.1.0 (minor) is correct under docs/FEED.md (a new can-do; existing credits stand).
- Safety entries: every `safety` entry on main is carried to its mapped ID with identical text (Nursing 16, EMS 19, Early Childhood 15); new entries only on the new rung 100 can-dos. The Nursing and EMS rung 50 Safety Gates are untouched; rung 60 `next` points to the new 65.
- Feed: `node site/build.mjs` builds 54 ladders; `feed/v1/index.json` shows nursing 2.0.0 (65 can-dos), EMS 2.0.0 (63), Early Childhood 1.1.0 (56); each ladder JSON carries `rescale_map` (59 and 57 rows; `null` for Early Childhood) and rungs 0 to 100 with the new 65.

**Is 100 credible for a highly capable 24-year-old?**
- Nursing: yes. A BSN at about 22 puts the RN license at 70; CMSRN (2,000 med-surg hours in three years, verified on msncb.org) and charge work at 90 fit the next two years; a CNL, nurse educator or leadership master's finished or in its final term by the mid-twenties is real, and neither CNL (AACN: for graduates of master's and post-master's CNL programs) nor CNE (NLN option A: a master's in nursing with an education emphasis plus a license, no experience required) needs years of practice. APRN licensure stays past 100, correctly.
- Early Childhood: yes. Bachelor's at 80, then a part-time master's (Bank Street's leadership MSEd prepares directors, staff developers and coaches; CU Denver's outcomes cover curriculum, assessment and leadership; both verified) finished in about two years.
- EMS: not as drafted. bcctpc.org now redirects to ibscertifications.org; the exam requirements page (read by curl) confirms the only eligibility rule is a current unrestricted paramedic license, but IBSC recommends a foundational critical care course and encourages about three years in a critical care, air transport or similar setting, and says the exams test the experienced paramedic, not entry-level knowledge. EMT at 18 and paramedic near 20 leave a learner about four years licensed by 24, and flight and critical care transport services usually hire only after years of 911 work. Requiring the board certification and a critical care team seat, on top of a degree and leading part of a service, put 100 past the scale. **Fixed** (below).

**Calibration.** `npm run calibration` reports the same disagreements as on main (none new for these ladders). Nursing's RN license and EMS's paramedic license both at 70 is consistent (entry license to independent practice); bachelor's at 80 in Early Childhood matches Chemistry and the other field ladders; Electrical Trade's journeyman at 80 is a longer route, so 70 to 80 holds.

**Safety and procedures.** No new can-do teaches a technique, sequence, dose or rate. EMS 100-head-1 asks the learner to explain a patient's condition and plan from labs and ventilator and monitor readings, not how to run them. Every rung page keeps the regulated-care footer. Nursing 100 keeps APRN practice behind its own license; EMS 100 keeps critical care work to what the service has cleared.

**Format.** Six can-dos per rung on every new or changed rung (limit 3 to 6), head, hands and heart on each, all start with "Can", one mentor check each. No ages, percentages, points, "children" (only in proper nouns of sources), borrowed brand words or kid data. Automation check met on all three rung 100s (judging new digital and AI tools before adoption).

**Sources (curl, 4 Dec 2026).** IBSC exam requirements; CoAEMSP Interpretations of the 2023 CAAHEP Standards (program director: at least a bachelor's degree, master's recommended; confirmed); UMBC Emergency and Disaster Health Systems master's (management and education tracks; confirmed); AACN Essentials FAQ (Level 2 the same for master's and DNP graduates; confirmed, URL redirects to /essentials/tool-kit/faqs); AACN CNL certification (redirects, confirmed); NLN CNE eligibility (option A confirmed); MSNCB CMSRN (2,000 hours confirmed); NCSBN APRN page (200); CU Denver ECE outcomes and Bank Street leadership MSEd (confirmed). Nothing copied: rung text is in our own words.

**Ops files.** FOR-JORDAN drops the Nursing/EMS/Early Childhood ruling (now closed) and updates the Nursing and EMS Safety Gate entries to the new rung numbers; QUEUE and LOG updated. No conflict markers.

**Tooling.** npm ci, npm test (92 pass), node tools/check.mjs (all checks passed), node site/build.mjs, npm run calibration all pass, before and after merging origin/main.

## Fix made (separate commit)
- EMS `emergency-medical-services-100-hands-1` (a new 2.0.0 ID, not on main, so free to reword): now asks for critical care training past the paramedic program, either a critical care paramedic course from an accredited institution or a board certification such as FP-C or CCP-C, and critical care work, including transfers between hospitals, as the service clears them. Mentor check, summary, "What it looks like" (now finishing a critical care course and studying for CCP-C), evidence, "Not yet", safety note, ladder.yaml summary, scope and FP-C/CCP-C crosswalk notes ("one example ... often at or after this rung ... not required"), CHANGELOG and dossier updated to match.

## Notes, not blocking
- Early Childhood 1.1.0 makes 100 harder to complete (a new can-do and a master's credential) without moving IDs. That fits the feed contract for a minor version; adopters who showed "rung 100 complete" under 1.0.0 will see one open can-do.
- The dossiers keep their 1.0.0 reasoning above the new 2.0.0 sections; that history is fine but a reader should start at the 2.0.0 heading.

## For Jordan
Nothing new: the ruling is applied. Promotion beyond Draft for these ladders still needs you.
