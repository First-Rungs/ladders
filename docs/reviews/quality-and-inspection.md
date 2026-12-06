# Review: Quality Assurance, Inspection and Testing 1.0.0 (field ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Pull request #541, branch `parallel-10/quality-and-inspection`. Trades & making. Rungs 0 to 100 by tens, 43 can-dos. Wave three, batch 10 (row 40 of `catalog/coverage/new-ladders.csv`).

**Verdict: PASS WITH FIXES** (as a Draft). The rungs are real steps from sorting and rulers to leading a quality improvement, and the credential rungs check out against ASQ and ASNT. The Safety Gate is tightened to match the Chemistry 25 and Physics 35 patterns, and one career code is added to the catalog row and to the who-masters basis. The new Safety Gate (test labs and the shop floor, rung 40 onward) is held for Jordan, with a question below.

## Checks
1. **Build and tests.** `npm test` (216 pass, 0 fail), `npm run check` (all checks passed) and `node site/build.mjs` (418 ladders) pass before and after fixes. `api/_ladders.js` changes only by the one line `tools/ladder-ids.mjs` adds for this id; rerunning the tool changes nothing more. The check reports no row in `catalog/field-interests.csv` for this field (see Follow-ups).
2. **Format.** Rungs 0 to 100 by tens, each with its own file; 3 to 5 can-dos per rung with head, hands and heart on every rung; IDs `quality-and-inspection-<NN>-<facet>-<n>`; every can-do starts with "Can", is yes/no observable and has a mentor check; required headings present; three or more kinds of ways to learn on every rung. No ages, percentages, points, "kid"/"kids", Patrol Family words, hype or dates in ladder text. Version 1.0.0, status draft and credit "First Rungs" are right.
3. **Catalog row.** O*NET-SOC 51-9061.00 (Inspectors, Testers, Sorters, Samplers, and Weighers), 17-3028.00 (Calibration Technologists and Technicians), 11-3051.01 (Quality Control Systems Managers), 53-6051.07 (Transportation Vehicle, Equipment and Systems Inspectors, Except Aviation), 45-2011.00 (Agricultural Inspectors) and 17-2112.00 (Industrial Engineers) are real codes in the O*NET 31.0 data in the repository; all but 17-2112 come from the new-ladders.csv row, and Industrial Engineers fits rungs 80 to 100. The row's 17-3029 was left out; the review added its detailed code 17-3029.01 (Non-Destructive Testing Specialists), which matches the NDT rungs. The new-ladders row gives no CIP codes; 15.0702 (Quality Control Technology/Technician) and 15.1501 (Engineering/Industrial Management) are real CIP 2020 codes, and the review added 14.3501 (Industrial Engineering) for the master's route at 100. Family Trades & making matches. The Engineering merit badge and SkillsUSA appear as outside programs under their owners' names.
4. **who_masters.** Rerun with `tools/who-masters.mjs` in a scratch copy over the catalog row's careers: the draft's numbers reproduce exactly. With 17-3029.01 added the order of styles and of distinctive styles is unchanged (Cautiousness, Attention to Detail, Integrity, Intellectual Curiosity most distinctive), so the four habits stand; the basis now lists seven careers and the dossier gives the new averages. Each habit uses its plain name and code from `catalog/work-styles.csv`, is a tendency ("tend to", "usually"), and grows on named rungs that really hold the can-do described (checked one by one). No fixed-gift words. Leaving out Dependability as generic is in line with docs/WHO-MASTERS.md.
5. **Links.** Opened this review: ASQ Certified Quality Inspector, ASNT NDT Level II, ISO "ISO 9001 explained", BLS Occupational Outlook Handbook (quality control inspectors) and NIST SI units. All resolve and support their titles and use. Already live in other ladders: NHTSA recalls, CPSC recalls, the Engineering merit badge, SkillsUSA championships, OpenStax Introductory Statistics 2e and Khan Academy statistics. Not opened: ASQ Certified Quality Engineer (named only in the beyond-100 note; unverified). Five pages opened, no searches.

## Sources verified
- **ASQ Certified Quality Inspector:** three years of full-time, paid experience in the body of knowledge; one diploma or degree waives two years; open-book, multiple-choice exam. The ladder.yaml source line, the dossier and rung 70's example (two years in a job plus an associate degree) are consistent with this.
- **ASNT NDT Level II:** training days and supervised experience by method (visual, penetrant, magnetic particle, ultrasonic, radiographic), a general and a method or sector exam, and an employer-given practical exam, to SNT-TC-1A. Rung 60's methods and rung 70's credential match.
- **ISO 9001 explained:** quality management systems, documented information, audits and improvement; certification by independent bodies, not by ISO. Rungs 50 to 100 use it fairly.
- **BLS:** a high school diploma is the typical entry education, with some employers preferring a degree, which fits 70 as a certified-inspector level reached two to three years into work.

## Calibration
- **Rung 100** fits the wave's setting: a highly capable young professional just past a master's in quality or industrial engineering, leading one improvement project to a proved, held result, presenting it and mentoring. ASQ Certified Quality Engineer (years of experience), NDT Level III and directing quality for a company are rightly past 100.
- **Rungs 70 to 90.** 70 is the level of an ASQ CQI or ASNT NDT Level II holder; 80 adds gauge and capability studies, sampling plans and supplier corrective action, the work of a bachelor's-level quality technologist; 90 is quality engineering (risk analysis, designed experiments, audits). Real steps.
- **Bottom (0 to 50).** Real things a young learner does: sorting (0), a ruler against a target (10), a bike checklist and a recall lookup with an adult (20), a fair test, mean and range and a card go/no-go gauge (30), calipers and a micrometer on robotics-shop parts with a written report (40), a control chart and a five whys on a school process (50).
- **Neighbours.** Calipers sit at 20 on the 3D Fabrication skill ladder (fitting a part) and here at 40 with micrometers, inspection to a drawing and a report, which is a fair step up. Basic tolerancing symbols are CAD and Drafting 50; reading full GD&T to plan inspection at 70 here sits below Mechanical Engineering 80 (applying it in design). Welding 90 asks the welder to work with certified inspectors on the same NDT methods this ladder teaches at 60 to 70. No can-do repeats a sibling's.

## Can-do quality and automation
- Every can-do is observable with a matching mentor check. The heart line climbs well: owning a mistake (10), reporting a fault one caused (20), judging to the spec (30), measuring twice and staying polite (40), blaming the process, not people (50), following procedure when rushed (60), holding product under pressure (70), teaching the why (80), disagreeing with evidence (90), mentoring (100).
- **Automation.** The draft already frames the work around trust in measurement: coordinate measuring machines appear as tools at 70, gauge studies at 80 ask whether a measurement can be believed, and 90 and 100 are judgement work. No change needed.

## Safety: one new Safety Gate, held for Jordan
**Test labs and the shop floor (rung 40 onward; on `-40-hands-1`, `-50-hands-1`, `-60-hands-1`, `-70-hands-1`).** Precision tools, test rigs and inspection chemicals (dye penetrants, developers, magnetic particle baths) only in a school, college or workplace lab after an instructor or supervisor has watched safe use of each, with the lab's protective equipment; radiographic testing only by certified, licensed radiographers, and the learner never in or near a radiography area; on a shop floor, the site's safety rules and youth employment limits, and no reaching into or inspecting a machine that is not stopped and locked out. The review added the two lines both the Chemistry 25 and Physics 35 gates carry: a qualified adult stays in the room for all lab and shop work while the learner is a minor, and no inspection chemicals or test rigs are used at home. Unlike those gates, it rides on rung 40's can-do rather than a finer gate rung, and the home line is not on rungs 0 to 30, which use only rulers, checklists, paper towels and card gauges.

Suggested question for Jordan: *Quality Assurance, Inspection and Testing: approve the test labs and shop floor gate (rung 40 onward)?* Options: (a) approve as written, on rung 40's can-do; (b) make it a finer gate rung 35, like Physics 35, where a teacher signs off safe use of shop tools before calipers and micrometers at 40; (c) approve, and also keep penetrant and magnetic particle work until rung 60 in a college or workplace lab only (already where the draft first uses them). Recommendation: (a); rung 40's tools are hand measuring tools in a supervised school shop, inspection chemicals first appear at 60 inside a college lab, radiography is closed to the learner, and the gate now carries the Chemistry 25 and Physics 35 adult-in-the-room and no-home lines.

No page gives a procedure for penetrant, magnetic particle or radiographic testing.

## Originality
Can-dos, summaries and examples are First Rungs' own words. ASQ, ASNT and ISO pages are summarised in the dossier, not copied. No merit badge title is used as First Rungs' own.

## Findings, ranked
1. **New Safety Gate (held for Jordan).** Question above; recommendation (a).
2. **Gate lacked the minor-only lines of its patterns (fixed).** Added a qualified adult in the room while a minor and no inspection chemicals or test rigs at home, on rungs 40 to 70.
3. **Catalog row left out the NDT career code and an industrial engineering CIP (fixed).** Added 17-3029.01 and CIP 14.3501; who_masters basis and dossier updated after a rerun (habits unchanged).
4. **Rung 0 ways to learn (note, not changed).** The Engineering merit badge, recalls and Khan Academy statistics are far above rung 0; a later version could point to a sorting and measuring resource for young children.
5. **Rung 50's gate on a cookie example (note, not changed).** The gate fits process studies run in a shop; the bakery example carries no lab risk, which is fine.

## Fixes made
- `rungs/040.md`, `rungs/050.md`, `rungs/060.md`, `rungs/070.md`: Safety Gate text (front matter and Safety section) adds the adult-in-the-room and no-home lines.
- `ladder.yaml`: who_masters basis adds 17-3029.01.
- `catalog/catalog.csv` (this ladder's own row): adds O*NET 17-3029.01 and CIP 14.3501.
- `CHANGELOG.md` and `docs/dossiers/quality-and-inspection.md`: review fixes, new who-masters averages and opened sources recorded.

## Follow-ups
- Add the Safety Gate to `ops/FOR-JORDAN.md` with the question above (shared file, for the Coordinator; also under "Held for Jordan" in `ops/parallel-200/wave3-batch-10.md`).
- `catalog/field-interests.csv` and `catalog/breadth.csv` need rows for this field, then rebuild `catalog/field-traits.csv`.
- `brand/ICON-MAP.csv` row for `icons/quality-and-inspection.svg` (consolidation pass).
- `catalog/institutions.csv` rows for ASQ and ASNT if not present.
- `feeds` names Manufacturing Technology and Building Inspection, which are catalogued but not yet live; when they are drafted, they and Welding, Machining and CNC and 3D Fabrication may list this ladder in their related ladders.

## Ready to merge
Yes, as a Draft, after the checks pass on this commit. The Safety Gate stays held for Jordan; the ladder's status stays draft until a certified quality engineer or inspector reviews it.
