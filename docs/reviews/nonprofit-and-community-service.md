# Review: Nonprofit and Community Service 1.0.0 (field ladder)

Written by the Independent Review (did not write the draft), on branch `ladder/nonprofit-and-community-service`, 16 Dec 2026. Queue C17, catalog priority 3, Leadership & service.

**Verdict: PASS WITH FIXES.** The ladder is well calibrated, original and safe to merge as a Draft. This review fixed three source links that had moved and corrected one count in the new FOR-JORDAN item. Two Safety Gates (60-hands-1 and 70-hands-1) are held for Jordan. The follow-ups below can be done after merge. The one about the 90-hands-1 gate entry should be settled before the item goes into a digest.

## Checks
1. **Build and checks**, run after the fixes. `npm test`: 390 tests, 390 pass, 0 fail. `npm run check`: 660 ladders, all checks passed (the first-job notice lists 48 older ladders, not this one). `node site/build.mjs`: 660 ladders, 5312 rung pages. `node tools/internal-links.mjs`: 385,945 links on 8,490 pages, none broken. `node tools/outbound.mjs`: 9,181 files, no third-party requests.
2. **Scope of the change.**
   - The ladder: 11 rungs, 49 can-dos and a CHANGELOG.
   - The dossier and the icon, with the ICON-MAP row moved from `planning-a-service-project` to the ladder's own icon.
   - Catalog rows: the catalog note filled in; careers and career-interests rows for 11-2033.00 and 13-1131.00; a career-traits row for 11-2033.00; a new field-interests row (ESC) and field-riasec row; the field-traits row rebuilt over six careers.
   - 23 coverage rows moved to covered (4 SOC, 17 ESCO, 2 apprenticeship).
   - Patch bumps on four skill ladders.
   - One new FOR-JORDAN item.
3. **Format.** Rungs run 0 to 100 at every 10, with 3 to 5 can-dos per rung and head, hands and heart on every rung. IDs follow the pattern. Every can-do starts with "Can", has one mentor check, and the body list matches the front matter. Rung text has no points, percentages, ages, hype or fixed-gift words. "Kid" and "kids" appear nowhere, and "the learner" is used throughout. Rung 0 is "Before the first service project" and names what rung 10 does. Rung 100 is "Leads a nonprofit organization" (four words, no "master level"; the rung 100 summary says "works at master level", as other ladders do).
4. **Catalog rows.** The six questionnaire codes are real O*NET-SOC codes with the right titles in careers.csv. The field-riasec scores E 6.07, S 4.5 and C 4.35 give ESC, which matches field-interests. The five habits use element IDs and plain names from catalog/work-styles.csv. They match the rebuilt field-traits row: four of its five most distinctive styles, plus Integrity from the strongest. The breadth row already existed.
5. **Line endings.** The three coverage files use CRLF on every line, before and after: soc 1017/1017, esco 3044/3044, apprenticeship 1482/1482. `git diff --numstat` shows equal adds and deletes in each file, so the rows were changed in place.
6. **FOR-JORDAN.** `git diff ops/FOR-JORDAN.md` shows one added item (2 lines) and no existing item altered. The item asks a concrete question, gives three options and recommends one.
7. **Icon.** `icons/nonprofit-and-community-service.svg` follows the house style: viewBox 0 0 48 48, ink `#14181F` at 2.25, round caps and joins, `fill="none"`, and `<title>Nonprofit and Community Service</title>`. It shows an open door with one green idea, a heart in the doorway: three shapes, no text, flag or logo. I rendered it at 64 and 24 px beside Planning a Service Project, Community Volunteering, Charitable Giving, Fundraising, Service Club Leadership, Board Service, Mentoring, Community Organizing, Public Administration, Leadership and Counseling and Social Work. It reads as a door at 24 px. It shares only the heart motif with Planning a Service Project (a heart over a hand), and the two are not confusable. No other icon uses the door path.

## Points checked hardest
- **Calibration of 100.** 100 is master's depth in nonprofit management, an MPA with a nonprofit concentration or philanthropic studies, plus the practice of leading a small organization. The dossier maps NACC's sixteen graduate curricular areas onto the five can-dos. The example is a first year leading a small community health nonprofit straight after a master's. That is ambitious but fits a highly capable 24-year-old, and the summary also allows "a large part of one". Large, multi-site organizations and foundations sit past 100, which is right.
- **Step sizes.** The rungs climb as follows:

  | Rung | What it asks |
  |---|---|
  | 0 | Noticing helpers |
  | 10 | A shift beside a parent |
  | 20 | A season through one organization |
  | 30 | A small partner project |
  | 40 | Honest fundraising, a volunteer role description, a Form 990 |
  | 50 | A youth seat, a logic model, a season-long program |
  | 60 | First paid program work |
  | 70 | Bachelor's depth: a volunteer program cycle, a grant, a program budget |
  | 80 | A program or department, finance, outcome measurement |
  | 90 | Deputy level: strategy, major gifts, data and AI rules, lawful advocacy |
  | 100 | Leading the organization |

  The steps are even. The largest are 50 to 60 and 60 to 70 (paid work, then degree depth), as on Public Administration.
- **First job at 60 (not 50).** Rung 50 is still unpaid youth service and does not say the learner is ready to be hired, so it is not the "ready" rung. Rung 60 is the first rung of paid, supervised work in the field. O*NET 21-1093.00 confirms the entry pattern, and the job-data basis cites it. Program assistant, volunteer coordinator and development assistant are all real nonprofit entry titles. Volunteer coordinator is sometimes posted above entry level, but it is common as a first post at small organizations. Keep it. AmeriCorps is rightly treated as a stipended entry route, not the paid first job. 60 is right and matches Public Administration.
- **Credentials.** I checked each placement against the sources:

  | Credential | Rung | Basis and verdict |
  |---|---|---|
  | CNP | 70 | Nonprofit Leadership Alliance page read: 10 core competencies, collegiate, service-year and professional tracks, earned mostly alongside a bachelor's. Right. |
  | NACC-accredited bachelor's | 70 | The depth marker. Right. |
  | BoardSource Certificate of Nonprofit Board Education | 70 | A short board-education certificate. It could sit lower, but 70 is acceptable because it is "about this rung" and the youth board seat is at 50. |
  | Chartered Institute of Fundraising certificate level | 80 | See below. |
  | CVA | 90 | O*NET's certification page confirms "more than two years of work experience". Right. |
  | Master's | 100 | Right. |
  | CFRE | 100 | cfre.org confirms Education, Professional Practice (months of employment as a professional fundraiser) and Professional Performance points, then an exam across six knowledge domains. The note that most holders meet the work requirement past 100 is right. |

  **Chartered Institute of Fundraising at 80.** The qualifications page builds its list with a script. Search results show the Institute's Certificate in Fundraising is a level 4 course (course handbook "4CIF") taken by early-career fundraisers. That suggests 70 rather than 80. The page linked from search answered 404 to curl, so I did not change the placement. The dossier already lists this as an open question; it is a follow-up for the fundraiser reviewer.
- **Overlap with Public Administration.** A seven-word scan of can-do, summary, example and not-yet text against every other ladder finds 8 shared runs with Public Administration, all at rung 60. Both rung 60 heart can-dos read "the same courtesy ... whatever their background or manner, keep their information private". The rest of that can-do differs: this ladder passes safety concerns to the supervisor, and Public Administration sends residents to the right place. No other rung shares text. At 70 to 90, both ladders cover budgets, program management and evaluation, but written from inside a nonprofit here (grants, donors, volunteers, boards, lawful advocacy) and inside government there. Acceptable; see follow-ups.
- **Other internal overlap.** These matches are intended, because they let the skill ladders count toward this one:

  | This ladder | Matches | Shared runs |
  |---|---|---|
  | 20-heart-1 | Community Volunteering 3-heart-1 | 16 |
  | 10-head-1 | Planning a Service Project 1-head-1 | 4 |
  | 50-hands-1 | Board Service rung 1 | 5 |

  The rest are stock phrases such as "at the depth of a bachelor's degree" and "can write a one page plan for".
- **Can-do quality.** Every can-do is observable, and its mentor check can be done. Head can-dos are genuine knowledge: who a helping place serves, how a nonprofit is paid for, Form 990 lines, board duties, logic models, program rules, restricted gifts and political activity, financial statements and overhead, lobbying limits, and theory and evidence. Hands can-dos are real work, from a shift to a whole organization's finances. Heart can-dos are genuine conduct: offering help, privacy and dignity, honest reporting, accepting a no, putting the people served first, equal courtesy, refusing a gift that bends the work, shared credit, and the voice of the people served. Facet labels are correct. 10-hands-2 (thanking with a card) is light for a hands can-do, but it is a real act.
- **Automation.** 60-hands-2 checks AI-drafted letters, grant sections, figures and donor lists against the organization's records. 80-hands-2 directs how staff and software sort donors and draft appeals, and checks every message. 90-hands-3 sets the organization's rules for data and AI tools. 70-hands-2 (write a grant proposal) does not frame drafting as directing and checking, although the can-do is the whole job, including the logic model, budget, evaluation plan and on-time reports. Acceptable; see follow-ups.
- **Originality.** I ran a six-word overlap scan of the ladder folder and the dossier against the fetched texts of 13 pages:
  - NACC curricular guidelines
  - NLA CNP
  - CFRE certification
  - CVA home
  - BoardSource board roles
  - O*NET 11-9151.00, 21-1093.00 and 13-1131.00
  - O*NET CVA certification
  - Community Tool Box logic model
  - IRS lobbying
  - Fundraising Regulator code
  - CIoF qualifications

  The only matches are titles and names (NACC's guidelines title, O*NET occupation titles, the Council for Certification in Volunteer Administration, "Measuring Program Outcomes: A Practical Approach", "Code of Fundraising Practice"), O*NET's "more than two years of work experience", quoted with credit, and the legal term "duties of care, loyalty and obedience". No sentence or list is copied or closely reworded. Institutions are credited, and no credit is claimed.
- **Neutrality.** The ladder is strictly nonpartisan: 70-head-1, 90-head-1 and the 90 "not yet" keep advocacy away from candidates and parties. `grep -i patrol` finds nothing in the ladder, dossier, icon, catalog rows or FOR-JORDAN item. Credits name "First Rungs" as founding maintainer only. The borrowed word "mission" is avoided ("purpose" throughout). Nothing identifies a child.
- **Safety Gates and notes.**
  - **Reused gates.** I compared each against its source by script. The text before the credit line matches word for word in every case: 20-hands-1 (Community Volunteering rung 2), 30-hands-2 and 50-hands-2 (Planning a Service Project rung 4), 40-hands-1 (Fundraising rung 1, the ratified Selling rung 4 gate) and 50-hands-1 (Board Service rung 1).
  - **Reused parent notes.** The five reused notes also match their sources word for word.
  - **New gates.** 60-hands-1 covers first paid work with participants and records. It names the hazard and the adults (the employer and a named supervisor), and it sets out the rules: training and checks, no unsupervised one-to-one unless policy allows, no home visits or driving unless policy allows, program channels only, no personal devices or unapproved AI, immediate escalation, and ages left to the law. It is consistent with the approved Mentoring 70 and Public Administration 60 gates. 70-hands-1 (a volunteer program placing volunteers with vulnerable people) puts screening and safeguarding before any placement, as the Mentoring 80 gate does. Both fall under PACKET's "working for clients" and care-setting risk, so tier gate is right.
  - **New notes.** 60-hands-2 and 80-hands-3 are proper parent notes.
  - **Not gated.** Head and heart can-dos are not gated, and rungs 0 and 10 rightly have no entry.
  - **One misfit.** 90-hands-1 (leading a strategic plan with the board and staff) carries an "applies the rung 60 and 70 gates" entry, but the can-do itself does nothing hands-on with participants. PACKET says to gate the can-do that does the risky thing. See follow-ups. 80-hands-1 (managing staff and volunteers in a program) and 100-hands-3 (an evaluation with input from the people served) are fair applications.
- **counts_toward edits on other ladders.** No can-do ID or wording changed on the four skill ladders. Each is bumped to 1.0.1 with a dated CHANGELOG entry.
  - Community Volunteering → rung 20: I checked can-do by can-do against its four rungs, and rungs 0, 10 and 20 are met whole. Honest.
  - Planning a Service Project → rung 10: rungs 0 and 10 are met by Service Helper and Project Leader. Rung 20 (a season through one organization) is not met, so 10 is the right claim under the house rule, even though its top rung meets most of 30.
  - Charitable Giving and Service Club Leadership: these add `feeds` only and claim no rung, which is right.

## Findings, ranked
1. **FOR-JORDAN count wrong (fixed).** The new item said "6 other entries reuse approved wording word for word", but it lists five reused gate entries (20-hands-1, 30-hands-2, 40-hands-1, 50-hands-1, 50-hands-2). Five parent notes are reused as well, so six matches neither count. Changed to 5.
2. **Three source links redirected (fixed).** See fixes.
3. **90-hands-1 gate entry (follow-up).** The entry applies the participant and volunteer gates to strategic planning, which has no hands-on risk. It should be dropped, together with the matching words in the FOR-JORDAN item, dossier and CHANGELOG, or moved to a can-do that works with participants. I left it unchanged because a safety entry is a content decision held for Jordan. Being over-cautious here is not a hazard.
4. **CIoF certificate at 80 (follow-up).** The evidence points to level 4 and early-career use, which suggests 70; see credentials above.
5. **60-heart-1 nearly matches Public Administration 60-heart-1 (follow-up).** The two share one clause at the same rung. Acceptable for a Draft.

## Fixes made
1. `ladder.yaml` (sources) and `rungs/090.md` (ways to learn): the Charity Commission's The essential trustee (CC3), from `.../the-essential-trustee-what-you-need-to-know-cc3` (redirects) to `https://www.gov.uk/government/publications/the-essential-trustee-what-you-need-to-know-what-you-need-to-do-cc3`.
2. `ladder.yaml` (sources) and `rungs/090.md` (ways to learn): IRS political campaign intervention, from `.../the-restriction-of-political-campaign-intervention-by-section-501c3-tax-exempt-organizations` (redirects) to `https://www.irs.gov/charities-non-profits/charitable-organizations/restriction-of-political-campaign-intervention-by-section-501c3-tax-exempt-organizations`.
3. `ladder.yaml` (credential crosswalk) and `rungs/070.md` (credentials): NACC accredited programs, from `.../nacc-accredited-programs/` (redirects) to `https://www.nonprofit-academic-centers-council.org/accreditation/nacc-accredited-programs/`.
4. `ops/FOR-JORDAN.md`, the new Nonprofit and Community Service item only: "6 other entries" changed to "5 other entries".

`npm test`, `npm run check`, `node site/build.mjs`, `node tools/internal-links.mjs` and `node tools/outbound.mjs` were run after the fixes, and all pass (counts above).

## Safety Gates for Jordan
Held in ops/FOR-JORDAN.md:
- one new gate, 60-hands-1 (first paid work with participants and their records);
- one adapted gate, 70-hands-1 (running a volunteer program);
- three entries that apply them (80-hands-1, 90-hands-1 and 100-hands-3; see finding 3 on 90-hands-1);
- five reused gates, word for word.

The review sees no safety reason to block option (a).

## Ready to merge
Yes, as a Draft, once the `checks` run passes. Settle finding 3 before the item goes into a digest.

## Follow-ups (not in this change)
- **Drafter or Coordinator:** drop the 90-hands-1 gate entry, or move it to a can-do that works with participants. Then update the FOR-JORDAN item ("3 more can-dos that apply them"), the dossier's Safety section and the CHANGELOG to match.
- **Fundraiser reviewer:** confirm the Chartered Institute of Fundraising placement. The Certificate in Fundraising (level 4) probably belongs at 70, and the Diploma (level 5) may fit 80. Name the qualification in the crosswalk once confirmed.
- **Drafter, at the next minor version:** consider rewording 70-hands-2 so that the learner directs and checks drafted grant text against the program's records, as 60-hands-2 and 80-hands-2 do.
- **Coordinator:** align or differentiate 60-heart-1 here and in Public Administration (one shared clause on equal courtesy and privacy).
- The Key Club link at 40 redirects to a PDF officer guide while its title calls it an example of a teen service club. It works, but `https://www.keyclub.org/` may suit the title better.
- **Reviewers, as the dossier lists:** a nonprofit executive director, a fundraiser (ideally CFRE), a volunteer program leader (ideally CVA), a nonprofit management faculty member, and a parent or teacher for 0 to 30.
- **Catalog & Taxonomy:** refresh GAPS.md, gaps.csv and the coverage README totals.

## Web use
- **Curl status checks:** all 48 distinct non-Open Library URLs in the ladder folder. All return 200, and the redirects are noted above. Open Library search links and firstrungs.org links were not rechecked; the dossier explains both.
- **Fetched as text:** 13 source pages for the overlap scan and credential checks, plus one CIoF page (404).
- **Searches:** one WebSearch, for the CIoF certificate level.
- **WebFetch:** none.
