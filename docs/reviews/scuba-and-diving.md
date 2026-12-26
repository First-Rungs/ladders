# Review: Scuba and Diving 0.1.0 (new reference field ladder)

Written by the Independent Review (did not write the draft), on branch `ladder/scuba-and-diving`, 26 Dec 2026. Queue item C49, catalog priority 3, coverage gap rank 22, Outdoors. Also covers the catalog and coverage rows, the QUEUE line and the new item in `ops/FOR-JORDAN.md`.

**Verdict: PASS WITH FIXES** (two small fixes: one link written without `www`, and one who_masters sentence that put supervising at rung 70. No placement changed. The Safety text stays held for Jordan; the follow-ups below do not block a Draft.)

## Checks

- `npm test`: 429 of 429 pass (run before the fixes and again after them; `npm run check` also rerun after this review was written).
- `npm run check`: all checks passed (692 ladders; 48 field ladders still have no first-job marker, not this one).
- `node site/build.mjs`: built 692 ladders and 5,678 rung pages. GitHub answered 401 to the request and adopt counts, so those were skipped. No tracked file changed.
- `node tools/internal-links.mjs`: 417,151 links on 8,976 pages, none broken. `node tools/page-weight.mjs`: 8,976 pages within their limits. `node tools/outbound.mjs`: 9,676 files, no third-party requests.
- `api/_ladders.js` already lists `scuba-and-diving`. Rerunning `node tools/ladder-ids.mjs` left it unchanged, so it is not stale.
- **Links.** All 78 distinct addresses in the ladder folder and dossier were requested with curl (HEAD, browser user agent, redirects followed; GET where HEAD failed).
  - 65 answered 200.
  - The 10 padi.com pages answer 403 to both HEAD and GET. This is a bot check. The professional levels page was read through WebFetch, and the course paths follow PADI's own pattern.
  - The two iso.org pages answer 403. A search confirms that 60460 is ISO 24801-1:2014. 60461 is the next number in the same series, which fits 24801-2 but was not opened.
  - cmas.org answers 200 to HEAD and 403 to GET. WebFetch read the page, so the address is right. The ladder's note that it "refuses automated link checks" is accurate.
  - The AAUS page loops through login redirects on HEAD but answers 200 to GET.
  - No dead links.

## Points checked hardest

1. **Calibration.** 100 is reached in two branches: the instructor trainer or course director (PADI and NAUI Course Director, SSI Instructor Trainer, CMAS Three Star Instructor, BSAC National Instructor) and the air diving supervisor (ADCI, IMCA, DCBC Inshore). Both answer for other people's training or safety at the top of a field that a capable 24-year-old can reach after years of teaching or working dives. This matches Aviation (Piloting), where ATP sits at 100 and the flight instructor at 70.
   - **ISO anchors.** Verified against PADI's EUF certificate (read) and NAUI's 2026 Standards and Policies Manual (read). Both say: ISO 11121 at Discover Scuba Diving or Introduction to Scuba; 24801-1 at Scuba Diver; 24801-2 at Open Water (Scuba) Diver; 24801-3 at Divemaster; 24802-1 at Assistant Instructor; and 24802-2 at Open Water Scuba Instructor or Instructor. The ladder places these at 10, 20, 30, 60, 60 and 70, the same for all three agencies.
   - **CMAS.** The CMAS page (read) supports the placements. Intro to Scuba is a supervised resort course. Three Star is "first level leadership". One Star Instructor delivers diver programmes and Two Star Instructor adds advanced, rescue and leadership courses. Three Star Instructor is the only level that trains instructors. The page states no ISO equivalence, so CMAS One Star Instructor at 70 (not at 60 beside ISO 24802-1) rests on what it qualifies the holder to do. That is defensible.
   - **Commercial branches.** They line up across countries:
     - first occupational scuba and tender work at 60 (HSE SCUBA, DCBC Occupational SCUBA Diver and Surface Supplied Tender);
     - surface-supplied entry at 70 (ADCI Entry Level Tender/Diver, HSE Surface Supplied, DCBC Restricted to 30 m);
     - offshore or unrestricted air at 80 (ADCI Air Diver, HSE Top Up, DCBC Unrestricted to 50 m), with RAPIDS completion at the journey level as on trade ladders;
     - mixed gas and bell at 90;
     - supervisor at 100.

     DCBC depths (30, 50 and 70 m) and the HSE facts (four standards, Closed Bell deeper than 50 m with surface-supplied experience first, a yearly medical) were confirmed on the pages read.
   - **Other placements.** PADI MSDT at 80 (25 certifications and five specialty instructor ratings, confirmed) and Master Instructor at 90 (150 certifications and two years, confirmed) are sensible. AAUS Scientific Diver at 70 matches Marine Biology rung 70.
   - **Steps.** Steps are even: try dive, supervised, autonomous, advanced, rescue, leader, instructor or commercial diver, experienced professional, senior staff, then trainer or supervisor. From 70 up the rungs branch, and the rung pages say so plainly.
   - **First job at 60** (`credential`; divemaster, dive guide). This is the lowest rung with paid core work, and the note says that commercial work starts at 70. It follows docs/FIRST-JOB.md.
   - **Titles.** Rung 0 is "Before the first breath underwater", which names rung 10 ("First breaths on scuba"). Rung 100 is "Instructor trainer and dive supervisor", five words. Neither uses "master level". The 100 summary opens "Master-level work in the field's own terms", which Wind Turbine Technology also uses.
2. **Reference ladder rules.** There are no can-dos. The rung pages are light: Summary, Evidence and Safety, with credentials and ways to learn in front matter, as on Aviation (Piloting) and Chess. Each rung has three or more kinds of ways to learn, and every sponsor is `false`. `external_standard` has 14 entries, each with a `level_mapping`.
   - **Rung text.** No ages, percentages or points appear in rung text. Depths appear only inside level names in ladder.yaml, and they are the publishers' own. No "kid" or "kids". The wording is plain.
3. **Originality.** A six-word overlap scan compared ladder.yaml, every rung, the changelog and the dossier with six sources saved this review: PADI's EUF certificate, the NAUI manual, and the HSE, IMCA, DCBC and SSI pages. It found only titles, proper names and short facts:
   - the NAUI course headings, such as "Scuba Diver (Supervised Diver, ISO 24801-1)", used as level names;
   - CSA Z275.4's title;
   - "approved medical examiner of divers" and "qualification for the class of diving", which are HSE's legal terms;
   - NAUI's "a Course Director must be in residence", stated as a fact.

   No summary or note rewords a source. Every institution is named and linked, and every placement is called First Rungs'.
4. **Automation check.** There are no can-dos to reframe. Why it matters and rung 100 put the weight on planning and leading operations and on judging what ROVs and dive computers show. Passes.
5. **Neutrality.** "Patrol" appears only inside O*NET's career title "Lifeguards, Ski Patrol and Other Recreational Protective Service Workers" in the dossier, which is O*NET's own wording. No borrowed brand words, missions or colours appear, and no sponsor. The credit is "First Rungs, founding maintainer (drafted with AI)".
6. **Icon.** `icons/scuba-and-diving.svg` already exists, and `brand/ICON-MAP.csv` maps both this ladder and `scuba-certification` to it. `node tools/icon-lint.mjs scuba-and-diving` reports 0 problems: viewBox 0 0 48 48, ink #14181F at 2.25, round caps and joins, `fill="none"`, a `<title>`, a cylinder with secondary bands at .5, and green bubbles as the one idea. Rendered on a contact sheet (64 and 24 px): it reads as a scuba cylinder with bubbles at both sizes.
7. **Catalog and coverage.** `git diff --numstat` shows whole-line edits for this field only:
   - **Catalog row:** the note.
   - **Field rows:** new field-interests (RCS) and field-riasec rows (R 5.11, C 3.55, S 3.47 give RCS). The field-traits row is rebuilt over the same six careers as `who_masters.basis`.
   - **Careers:** 49-9092.00 is added to careers.csv. 25-3021.00 and 49-9092.00 are added to career-interests, and 25-3021.00 to career-traits.
   - **Coverage:** RAPIDS 4029HY, CIP 49.0304, SOC 49-9092.00, four ESCO titles and the NABTU row now point to this ladder.
   - **Line endings:** the five coverage files are CRLF, and every line still ends in CRLF (1,501, 2,326, 3,044, 1,017 and 152, the same as at HEAD). The seven catalog files are LF and unchanged in that respect.
   - **who_masters:** it leads with the two habits from `distinctive` (Self-Control as Keeping composure, Adaptability as Adjusting to change), then three from `styles`, as docs/WHO-MASTERS.md asks. The three work values in the summary match the row. No fixed-gift words.
8. **FOR-JORDAN.** `git diff ops/FOR-JORDAN.md` shows one added line and no earlier item touched. It asks one concrete question with options (a) to (c) and a recommendation, and its rung-by-rung list matches the Safety text on the pages. Agree with (a).
9. **Safety.** Diving has real physical risk (water, pressure, gas), so this is gate-tier content. PACKET puts water in the gate list. With no can-dos, it is written as rung-page Safety text and held for Jordan, the Aviation (Piloting) pattern he approved. The shared paragraph is sound:
   - permission, the agency's medical statement and minimum ages;
   - a qualified instructor, pool first and swimming first;
   - never hold the breath, ascend slowly;
   - ears, medicines, flying after diving;
   - never alone, never borrowed gear.

   The rung additions fit each step: arm's reach at 10, a professional at 20, a buddy and the adult the agency requires for young divers at 30, analysed nitrox at 40, rescue only in training at 50, oxygen on site and youth-labor law at 60, dive team, supervisor, standby diver and the national rules at 70, analysed mixed gas at 80, and the stop-the-dive duty at 90 and 100. No numbers are given, so the text defers to the agencies.

## Fixes made

1. **PADI Course Director link** written as `https://www.padi.com/courses/course-director` (it was `https://padi.com/...`, the only padi.com address without `www`) in `ladder.yaml` and `rungs/100.md`.
2. **who_masters, Working well with others:** "from rung 70 works as a tender, a diver and a supervisor in turn" now reads "from rung 70 works as a tender and a diver in turn on a commercial or scientific crew, then trains to supervise one from rung 90". Supervising sits at 90 (trainee) and 100 on this ladder, not 70.

## Follow-ups (not blocking a Draft)

1. **IMCA "Trainee Air Diving Supervisor" at 90.** IMCA certifies supervisors only. Trainee time is a logged stage under its scheme (an approved course, then on-the-job hours), not an IMCA certificate. A maintainer may relabel the credential "trainee air diving supervisor (approved course and logged trainee time, IMCA scheme)" so it does not read as a card IMCA issues.
2. **TDI at 80 and 90.** Trimix and Advanced Trimix are personal diving qualifications, placed beside MSDT and Master Instructor. They are deep and demanding, but they are not leadership levels. A technical diving instructor should confirm them, or move them down one rung.
3. **AAUS Diver-in-Training at 50.** The AAUS standards ask only for entry-level certification, a medical and a watermanship test, so 40 may fit better. A scientific diving officer should say.
4. **CMAS instructors and ISO.** The CMAS page gives no ISO equivalence for its instructor stars. If a national federation's mapping puts One Star Instructor at ISO 24802-1, it belongs at 60.
5. **Unmapped agencies.** PADI TecRec, IANTD, GUE and the RAID and SDI recreational paths are not mapped (the dossier says so).
6. **Coverage refresh.** `gaps.csv` and `GAPS.md` still list this field as a gap until they are next regenerated. QUEUE C49 is still marked claimed (`[~]`).

## Not verified

- The iso.org pages (403) beyond the standard number 60460 found by search. The padi.com course pages other than the professional levels blog.
- The BSAC grade pages, TDI standards, O*NET ADCI cards, the DOL bulletin and the AAUS pages were checked for loading only, not read. BSAC Advanced Diver at 80 and First Class Diver at 90 rest on the drafter's read.

## Ready to merge

Yes, as a Draft, once the `checks` run passes. The Safety text waits for Jordan's ruling and does not block a Draft.

## Web use

Eleven page reads in all:

- **WebFetch (3):** the CMAS scuba (air) page, the PADI professional levels page, and iso.org 60460, which failed.
- **WebSearch (1):** to confirm the ISO 24801-1 page number.
- **curl (7):** PADI's EUF certificate PDF, the NAUI 2026 manual PDF, and the HSE, IMCA, DCBC, SSI and CMAS pages (CMAS answered 403).

Plus one HEAD status request for each of the 78 addresses, with GET retries where HEAD failed.
