# Review: Construction Management 1.0.0 (field ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Branch `parallel-09/construction-management`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test`: 223 pass, 1 fail, the known "most field ladders have an interest profile" assertion (fails on main too; this ladder adds one more field without a catalog/field-interests.csv row, already in the follow-ups). No other failure. `npm run check`: all checks passed. `node site/build.mjs`: built. `api/_ladders.js` unchanged; only `ladders/construction-management/`, `docs/dossiers/construction-management.md` and this review are touched.
2. **Format.** Fifteen rungs (every multiple of 10 plus finer rungs 5, 15, 25 and 35), 80 can-dos, 5 or 6 per rung, head, hands and heart on every rung, IDs `construction-management-<rung>-<facet>-<n>`, every can-do starts with "Can" and has a mentor check matching its body line, required headings present. Prerequisite and next chains are unbroken. A field ladder, so no counts_toward; the three batch skills point here once drafted.
3. **Sources.** Opened with WebFetch (3 fetches): CMAA CCM page (education and field-experience criteria, responsible-in-charge experience, two references, exam over ten practice areas, ANAB accreditation under ISO/IEC 17024; CMIT levels 1 to 4 listed, not described): matches the notes. AIC certification page (AC entry level for those not yet eligible for CPC, graduating seniors may sit it; CPC by comprehensive exam with documented experience): matches. PMI PgMP page: the stored copy showed only renewal (60 PDUs per three years), so PgMP eligibility is unverified. Everything else is reused from live ladders and unverified in this run.
4. **Originality.** Can-dos and pages are First Rungs' own wording; no CMAA, AIC, PMI, NCCER, OSHA or merit badge text reused. Merit badges appear only as cited programs and a crosswalk proposal.
5. **Who masters.** Follows docs/WHO-MASTERS.md: leads with the three `distinctive` styles (Taking the lead, Starting without being asked, Adjusting to change), adds Following through and Honesty in the work from `styles`, plain names from catalog/work-styles.csv, each habit tied to named rungs that do contain it, "tend to" framing, no fixed-gift words, basis copied from catalog/field-traits.csv.
6. **Automation check.** Sound: rung 30 checks an AI or tool's draft plan, rung 80 judges generated schedules and estimates against the site, rung 100 trials new tools before adopting them.

## Points checked hardest
- **Calibration of the top.** 80 a working project manager or superintendent (CPC, PMP), 90 a senior project manager or general superintendent leading several projects (CCM), 100 the head of a firm or an owner's program director. Matches the anchors. 50 (degree, pre-apprenticeship or first job, OSHA 10) matches Carpentry 50.
- **Credential placements against live ladders.** OSHA 10 at 50 matches Carpentry (Occupational Safety has it at 30, where it is the field's own first card). OSHA 30 at 70 and NCCER Fundamentals of Crew Leadership at 70 sit below Carpentry, Plumbing and Welding (90 each), because rung 70 here (runs a phase under a project manager) is the same responsibility as the trades' rung 90 (leads a crew on one phase). Consistent in meaning, noted for the coordinator. PMP at 80 matches Management (Project Management has it at 60). PgMP at 100 did not fit: it certifies leading a program of several projects, which is this ladder's rung 90, and Project Management puts it one band above PMP. Moved to 90 (finding 1).
- **Safety Gates.** No new gate. Every carried quote was compared by script against its source (Carpentry 0, 10, 15, 35, 40, 60; Occupational Safety 45 gate and notes entry; the Workplace Safety Card (OSHA 10) ladder's three Safety sections): all match word for word. The Carpentry 40 stepladder entry is placed at 25 here; that is option (c) in the held entry.
- **Rungs 0 to 30 breadth.** Eight rungs cover noticing builders, a small make with gear, reading a plan and measuring, a hand saw, a drill/driver gate, first aid, materials budgets, schedules with drying time, a team build with a stepladder, and a project for someone else with 811, permits and lead paint. Hand Tool Basics (10 to 15), Painting a Room (20 to 25) and Treehouse and Fort Building (20 to 30) have honest targets.
- **Voice.** No ages, no "kid"/"kids" outside proper titles (Crash Course Kids, The Home Depot Kids Workshops, Woodshop for Kids), no hype, no Patrol Family words.

## Findings, ranked
1. **PgMP placed at 100 (fixed: moved to 90).** ladder.yaml crosswalk and scope, rungs 90 and 100, CHANGELOG, dossier. Rung 100 now has no credential and its evidence reads mentor-attested.
2. **Rung 70 safety entry had no antecedent (fixed).** "The course is ..." sat on a can-do about running a phase, with no OSHA 30 can-do. Added a lead sentence naming the OSHA 30-hour card; the quoted wording is unchanged.
3. **Rung 20 saw entry spliced a quote mid-sentence (fixed).** "where this applies: Blade power tools ..." now reads "The Carpentry rung 35 entry applies, word for word: Blade power tools ...".
4. **"limit tools, heights and tasks by age" at rung 40 (fixed).** Reworded to "limit the tools, heights and tasks open to them".
5. **Interest order in who_masters summary (fixed).** Record-keeping (C 4.8) now comes before the hands-on side (R 4.68).
6. **CHANGELOG put the state license at 80 (fixed).** The crosswalk places it at 70.
7. **osha-10 counts_toward (open, coordinator).** The catalog links osha-10 to this field but its ladder.yaml does not; in fol08.
8. **PgMP eligibility unverified (minor).** The PMI page served showed renewal only.

## Fixes made
- `ladders/construction-management/ladder.yaml`: PgMP to 90 with note; scope placement line; who_masters summary order.
- `ladders/construction-management/rungs/020.md`, `040.md`, `070.md`, `090.md`, `100.md`: as above.
- `ladders/construction-management/CHANGELOG.md`, `docs/dossiers/construction-management.md`: placements.
- Hand-off files held08 (Independent Review agrees, quotes verified) and fol08 (credential calibration, osha-10 link).

## Ready to merge
Yes, as a Draft. No new Safety Gate; the held entry rides on the Carpentry 15 and Occupational Safety 45 rulings. The field-interests row and the osha-10 link go to the coordinator.
