# Review: Machining and CNC 1.0.0 (field ladder, new draft)

Reviewed 5 Dec 2026 by the Independent Review thread (did not write the draft). Branch `ladder/machining` (uncommitted working tree).

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (168 pass, 0 fail), `npm run check` (382 ladders, all checks pass), `node site/build.mjs` (382 ladders, 2,900 rung pages) all pass, before and after fixes.
2. **Format.** Thirteen rungs (every multiple of 10 plus Safety Gates 25 and 35), 4 to 6 can-dos per rung, head, hands and heart on every rung. IDs follow `machining-<rung>-<facet>-<n>` (plain id; no skill ladder holds the name). New ladder, version 1.0.0. Every can-do starts with "Can", is yes/no observable and has a mentor check, repeated in "How a mentor checks it". No ages, percentages, points, "kid"/"kids" or Patrol Family words; founding maintainer credit names First Rungs, as on the other ladders. Catalog rows added: `field-interests.csv` (RCI, six O*NET-SOC codes) and three new titles in `careers.csv`, all codes valid and sorted.
3. **Links.** 45 unique URLs checked with `curl -sIL`. 40 return 200 (including all seven Open Library works, whose titles match the books named). Four refuse scripted requests with 403, as on earlier reviews: dol.gov Fact Sheet #43, both mass.gov apprenticeship pages, youthrules.gov. One is unreachable from this session: the NIMS Starter Guide PDF on `www-d9.nims-skills.org` (proxy closed the TLS tunnel, so not proven dead; the drafter's run opened it). No dead links found.
4. **Originality.** Can-dos, summaries and bodies are First Rungs' own words. The Metalwork merit badge is used for topics only (rung 20 head-1 does not track the badge's wording); NIMS, Massachusetts, Oregon BOLI, ASME and SME are named and linked, never quoted. ASME Y14.5 is named, not reproduced.
5. **Automation check.** Sound. 50 finds and fixes a problem in a CAM simulation and keeps hand programming as the way to read what software wrote; 70 checks multi-axis simulations for collisions and gouges; 80 judges CAM toolpaths, probing routines and AI-suggested programs before they run and decides which checks a machine may make on its own; 90 plans and judges unattended runs; 100 directs the shop's automated parts (CAM, probing, robot loading, AI-made programs and schedules). Teaching, leading and safety culture stay human.
6. **Icon.** `icons/machining.svg` already existed (icon batch 2, reviewed): hex nut in ink with a green bore, 48 grid, 2.25 stroke, round caps, one green idea, `<title>Machining and CNC</title>`. No other icon uses the same hexagon. `ladder.yaml` has `icon: machining`; `brand/ICON-MAP.csv` already maps it.

## Points checked hardest
- **Calibration.** Completed registered machinist apprenticeship (journeyworker) at 80, matching Carpentry (80) and Electrical Trade (journeyman license at 80) and the packet's 70 to 80 band for the base credential. 50 = end of a strong high school or pre-apprenticeship program with several NIMS Level I credentials, the Explore-to-Commit line; 60 = first apprentice year; 70 = advanced apprentice; 90 = cell lead, programmer-machinist or toolmaker; 100 = launches hard new parts to steady production, directs automation, works GD&T with engineers, teaches apprentices to their credentials. Machining has no master license, so "journey level plus proven depth and leadership" is the same reading Carpentry uses, and reachable by a highly capable learner who starts an apprenticeship at the end of high school. Step sizes are even; the two finer rungs are justified as separate Safety Gates (bench machines, then lathe and mill; NIMS separates them too).
- **Hand tools only to 20.** Rung 20's "hand drill" could be read as a cordless power drill, which would put a powered tool below the first gate. Fixed (see below).
- **Gates.** 25 (drill press, band saw, bench grinder) and 35 (manual lathe and mill), each beside a qualified instructor in a school, training or makerspace shop until a mentor signs off, a qualified adult in the shop after. Safety text names hazards, who is in charge and the shop habits (no gloves at a spinning tool, chuck key, chips cleared with the spindle stopped, guards and rests set by the instructor). No technique-level procedure for a hazardous operation anywhere, including the CNC prove-outs and unattended running.
- **Youth labor.** Accurate: younger teens out of manufacturing workrooms and off power-driven machinery other than office machines; all minors off metal-forming, punching and shearing machines (HO 8) and power saws including band saws and guillotine shears (HO 14), each with the limited apprentice and student-learner exemption; hoists (HO 7, no exemption) named separately at rung 70 without claiming an exemption. The note that HO 8 leaves out metal-removal machine tools such as lathes and mills matches the rule. (The eCFR page could not be fetched as text from this session; this point rests on the drafter's opened Fact Sheet #43 and the rule as known.)
- **FOR-JORDAN entry.** Concrete, three options and a recommendation, at the end of the file; every existing entry is untouched. Independent Review agrees with (b): keeping the instructor beside the learner for all manual lathe work until rung 40 closes the one gap (nothing else says when the always-beside rule loosens), matching the Carpentry table-saw recommendation.

## Findings, ranked
1. **"Hand drill" at rung 20 ambiguous against "hand tools only to 20" (fixed).** Now "hand-cranked drill" in `machining-20-hands-1` and "What it looks like". Text change only; ID unchanged.
2. **Home-use line overstated (fixed).** The FOR-JORDAN entry said every rung from 25 up carries the "used at home only with a qualified adult present" line, and the dossier said the same. Only rungs 25, 35 and 40 and the scope carry it (30, 50 and 60 do not). The claim was corrected rather than the rungs changed; see follow-up 1.
3. **SME CMfgT at 90 (follow-up).** SME's page calls CMfgT an "entry-level certification" for new manufacturing engineers. The crosswalk note already says it shows process knowledge only, but 90 overstates it; 70 or 80 fits better. Judgment call for the next minor version.
4. **Tool and Die completion at 90 (follow-up).** Massachusetts lists the same 8,000 hours as the machinist apprenticeship. It is a parallel route more than a later one; mapping it ten points above the machinist completion should say "plus the 90 can-dos" or sit at 80 to 90.
5. **GDTP Technologist listed on rung 80's credentials (follow-up).** The crosswalk places it at 70 only; rung 80 repeats it. Drop it from 80 or add the crosswalk note.
6. **Mentor check `machining-100-heart-1` (follow-up).** "...and whom they have trained" checks teaching, which `machining-100-hands-2` already covers; trim to the speak-up culture.
7. **Icon (follow-up, carried from icon batch 2).** The hex nut reads "hardware" more than "CNC"; a cutter over a block could be tried later. Meets the style rules as is.
8. **Ops records (follow-up for the Coordinator).** No `ops/LOG.md` or `ops/QUEUE.md` entry for this ladder yet; the dossier's status line still says "not yet independently reviewed".

## Fixes made
- `ladders/machining/rungs/020.md`: "hand drill" to "hand-cranked drill" (can-do text and body).
- `ops/FOR-JORDAN.md`: Machining entry only, home-use sentence corrected to rungs 25, 35 and 40 and the scope. Other entries untouched.
- `docs/dossiers/machining.md`: the same correction.

## Follow-ups (non-blocking)
1. Decide whether rungs 30, 50 and 60 should also carry the home-use line (30 uses bench machines; 50 and 60 the CNC machines), or leave it to the gate rungs.
2. Findings 3 to 8 above, in a minor version.
3. A machinist or NIMS-accredited instructor should confirm the NIMS mapping (Level I at 50, Level II at 70) before status moves past Draft.

## Ready to merge
Yes, as a Draft. The Safety Gates at 25 and 35 wait on Jordan in `ops/FOR-JORDAN.md`; as with Carpentry and Welding, gates are ratified with the ladder and do not block merging a draft.

## Web use
One WebFetch (SME technical certification page, opened) and one WebFetch refused (eCFR 29 CFR 570.59, permission prompt timed out). Beyond that: `curl -sIL` link checks on 45 URLs, seven Open Library JSON title lookups, two eCFR API attempts (empty), one NIMS PDF retry (proxy closed). No searches.
