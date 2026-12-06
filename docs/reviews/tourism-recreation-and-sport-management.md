# Review: Tourism, Recreation and Sport Management 1.0.0 (field ladder, new draft)

Reviewed by the Independent Review (did not write the draft). Pull request #499, branch `parallel-10/tourism-recreation-and-sport-management`. Business & money. Rungs 0 to 100 by tens, 45 can-dos. Wave three, batch 10 (row 10 of `catalog/coverage/new-ladders.csv`).

**Verdict: PASS WITH FIXES** (as a Draft). The top two rungs were set too high and are recalibrated; the CPRP moves from rung 80 to 70; three wording fixes. No new Safety Gate.

## Checks
1. **Build and tests.** `npm test` (0 failures), `npm run check` (396 ladders, all checks passed), `node site/build.mjs` (396 ladders, 2991 rung pages) pass before and after fixes. `api/_ladders.js` changes only by the one line `tools/ladder-ids.mjs` adds for this id. The check reports this ladder has no row in `catalog/breadth.csv` or `catalog/field-interests.csv` (see Follow-ups).
2. **Format.** Rungs 0 to 100 by tens, each with its own file; 3 to 5 can-dos per rung with head, hands and heart on every rung; IDs `tourism-recreation-and-sport-management-<NN>-<facet>-<n>` (plain id; no skill ladder holds the name); every can-do starts with "Can", is yes/no observable and has a mentor check; required headings present; three or more kinds of ways to learn on every rung. No ages, percentages, points, "kid"/"kids", Patrol Family words, hype or dates in ladder text. Version 1.0.0 and credit "First Rungs" are right.
3. **Catalog row.** O*NET codes 11-9072.00 (Entertainment and Recreation Managers, Except Gambling), 39-9032.00 (Recreation Workers), 39-7011.00 (Tour Guides and Escorts), 39-7012.00 (Travel Guides), 41-3041.00 (Travel Agents) and 13-1011.00 (Agents and Business Managers of Artists, Performers, and Athletes) are real O*NET-SOC codes and all appear (as SOC) in the new-ladders.csv row. CIP codes 03.0207, 31.0101, 31.0301, 31.0504, 31.0508, 52.0903, 52.1905 and 52.1906 are real CIP 2020 codes and match the row; the row's catch-all codes 31.0399 and 31.9999 are left out, which is reasonable. Family Business & money matches the row's category.
4. **who_masters.** Five habits (reaching out to people, adjusting to change, taking the lead, thinking before acting, steady under pressure), each with its plain name and code from `catalog/work-styles.csv`, each framed as a tendency that grows on named rungs; every rung named does hold the can-do described. No fixed-gift words. `basis: authored` is explained in the dossier, the CHANGELOG and the batch file: the field has honest O*NET careers, but `catalog/field-traits.csv` is not built yet, so the block is to be rebuilt with `basis: onet-careers` when it lands. "Reach out to people easily" was softened (see Fixes).
5. **Links.** Opened this review: NRPA CPRP and CPRE eligibility page, The Travel Institute CTA page, COSMA home page, Project Play home page, BLS Occupational Outlook Handbook travel agents page (all resolve and support their use). The UN Tourism Global Code of Ethics page refused the fetch tool; a search shows the same URL indexed under that title, so it is kept and marked unverified here. Not opened (unverified): BLS recreation workers page, Sports merit badge page, the two Open Library search links, DECA compete and collegecompete pages, Recreation.gov, NPS Find a Park, Leave No Trace, NPS Junior Ranger, Khan Academy (the last seven are already live in other ladders). Six pages opened, one search.

## Sources verified
- **NRPA CPRP:** every path needs the exam; a degree from a COAPRT-accredited program needs no further experience; a related bachelor's needs one year full-time, an unrelated bachelor's two, an associate four, a high school diploma six; part-time or seasonal work counts at half. The dossier's summary is correct. **CPRE** needs a current CPRP and, by degree, three (master's) to ten years of full-time management experience, with no part-time credit. Both facts drive the calibration fixes below.
- **The Travel Institute CTA:** enrolment by a year selling travel or a qualifying score on its proficiency test, self-paced online coursework, a proctored exam; designed for working travel advisors. The dossier and source note are correct. Rung 70 is a fair fit.
- **COSMA:** accredits sport management programs at bachelor's, master's and doctoral level. Correct.
- **Project Play:** the Aspen Institute Sports and Society Program's initiative on youth sport access and quality, with resources for parents, coaches and communities. Correct.
- **BLS travel agents:** typical entry education a high school diploma. Fits its rung 50 use as career reading.
- **Books:** Goeldner and Ritchie, *Tourism: Principles, Practices, Philosophies* (Wiley) and Pedersen and Thibault (eds.), *Contemporary Sport Management* (Human Kinetics) are real standard texts with those authors and publishers; the Open Library search links were not opened.

## Calibration
- **Rung 100 was too high (fixed).** The draft defined 100 as an experienced director: leading national or international events or policy, advising governments and serving on accreditation or certification bodies. That is a career of fifteen or more years, past the CPRE, which itself needs a CPRP plus at least three years of full-time management after a master's. Rung 100 is now a highly capable young professional with a master's in the field: a research or evaluation study presented to the profession, a program designed from evidence and run through its first cycle, a review against a published outside standard, and mentoring. The old content moves to the "Beyond 100" note in `scope`.
- **Rung 90 was too high (fixed).** "Directs an organisation" becomes an assistant director or strong master's student: writes the strategic plan, leads the response to a crisis in their area, wins funding, makes fair trade-offs. Directing a department is past 100.
- **CPRP moved from 80 to 70 (fixed).** A COAPRT-accredited graduate can sit it at once, and rung 70 is that graduate with an internship. CTA stays at 70.
- **Rungs 70 and 80** (accredited degree with internship; a manager of a division, venue or major event) fit the brief's degree and certification band. The step from 80 to 90 is now even.
- **Bottom (0 to 50).** Realistic for young learners: play and site rules (0), a family outing and a site map (10), running a game for younger children (20), a costed day trip and an event volunteer shift (30), junior counselor and a small tournament (40), a senior counselor leading a program day with a weather plan (50). These are real steps.
- **Neighbours.** Outdoor Leadership and Guiding (live) runs a program's field season at 90 and designs programs and develops guides at 100, a young-master bar; the recalibrated 90 and 100 here now sit level with it. Event Planning, Hospitality and Food Service Management and Coaching are catalogued but not live, so no rung-by-rung comparison was possible; the scope keeps can-dos out of their lanes.

## Can-do quality and automation
- Every can-do is observable with a matching mentor check. Heart lines (inclusion, residents, complaints, fair trade-offs, mentoring) are genuine.
- **Automation (fixed).** `-70-hands-1` asked the learner to "schedule a facility ... and solve clashes", which booking tools now do routinely. It now asks the learner to set the scheduling rules and priorities, check what a booking tool or colleague produces against them, and settle clashes fairly. The upper rungs already ask for judgement (honest impact figures at 80, trade-offs at 90).
- `-40-head-1` said a park "pays for itself" through taxes and donations, which is not what that phrase means; now "is paid for".

## Safety
- Rung 40 (helping with younger children only inside a run program, never alone out of sight of other adults, reporting injuries and worries) and rung 50 (leading groups only under the program's safeguarding policy, emergency plan and ratios, with the first aid and CPR it asks for; water, climbing and other high-risk activities left to staff certified for them) are sound and follow the existing youth-helper pattern in Coaching and Aquatics. They are safety notes, not a new Safety Gate. Rung 60's risk plan for a road race is planning work, not a hazardous activity. No new gate is needed and nothing is held for Jordan.

## Originality
Can-dos, summaries and examples are First Rungs' own words. The NRPA, Travel Institute and COSMA pages are summarised in the dossier, not copied. The Sports merit badge, DECA events and Junior Ranger appear only as outside programs under their owners' names in ways to learn; no merit badge title is used as First Rungs' own.

## Findings, ranked
1. **Rungs 90 and 100 set at experienced-director level (fixed).** Recalibrated to the master-level scale; old content moved past 100.
2. **CPRP at rung 80 (fixed).** Moved to 70 in the crosswalk and the rung pages; CPRE named past 100.
3. **Scheduling can-do at 70 is routine tool work (fixed).** Reframed toward setting and checking the rules.
4. **"Pays for itself" at 40 (fixed).**
5. **Sports merit badge at rungs 0 and 10 does not fit play and family outings (fixed).** Replaced there by the NPS Junior Ranger program, already live in other ladders.
6. **who_masters summary "reach out to people easily" (fixed).** Reads as an ease some have and others lack; now "tend to enjoy reaching out to people". Summary also now says "leading the response to a storm", matching the new rung 90.
7. **Missing breadth and questionnaire rows (open; follow-up).**
8. **UN Tourism page unverified (open, minor).** It refused the fetch tool; search confirms the URL and title.

## Fixes made
- `ladders/tourism-recreation-and-sport-management/ladder.yaml`: summary and scope (Beyond 100) recalibrated; CPRP crosswalk rung 80 to 70; who_masters summary wording; two source notes.
- `rungs/000.md`, `rungs/010.md`: Sports merit badge replaced by the NPS Junior Ranger program.
- `rungs/040.md`: head-1 wording.
- `rungs/070.md`: hands-1 reframed with a new mentor check; CPRP added to credentials and evidence.
- `rungs/080.md`: CPRP removed from credentials and evidence.
- `rungs/090.md`: title, head-1, hands-1, summary and example recalibrated.
- `rungs/100.md`: head-1, hands-1, hands-2, summary, example and evidence recalibrated (IDs unchanged).
- `CHANGELOG.md` and `docs/dossiers/tourism-recreation-and-sport-management.md`: calibration and credential placement updated; dossier points to this review.

## Follow-ups
- `catalog/breadth.csv` and `catalog/field-interests.csv` need rows for this field (PACKET.md asks for both; shared files, for the consolidation pass).
- `brand/ICON-MAP.csv` row for `icons/tourism-recreation-and-sport-management.svg` (consolidation pass).
- Rebuild `who_masters` with `basis: onet-careers` once `catalog/field-traits.csv` exists.
- `feeds` names Event Planning, Hospitality and Food Service Management and Coaching, which are not live yet; when each is drafted, check its rungs against this ladder's and add the back-link there.
- `catalog/institutions.csv` rows for NRPA, The Travel Institute and COSMA if not present.

## Ready to merge
Yes, as a Draft, after the checks pass on this commit. No Safety Gate or ruling is held for Jordan.
