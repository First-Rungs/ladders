# Review: Regulatory Affairs and Compliance 1.0.0 (new field ladder)

Written by the Independent Review (did not write the draft), on branch `ladder/regulatory-affairs-and-compliance`, 23 Dec 2026. Queue item C37, catalog priority 3, coverage gap rank 10, Business & money.

**Verdict: PASS WITH FIXES** (two redirected links updated, one mislabelled facet on rung 0 corrected, and one factual slip on rung 20 corrected. The one new Safety Gate stays held for Jordan.)

## Checks

- `npm test`: 421 of 421 pass on the draft. After the fixes, one run showed 420 of 421 and gave no failing test name when it was run again; the next two full runs passed 421 of 421. That looks like a flaky timing test, not this ladder.
- `npm run check`: all checks passed on the draft and after the fixes (680 ladders; 48 field ladders still have no first-job marker, not this one).
- `node site/build.mjs`: built 680 ladders and 5,542 rung pages. GitHub answered 401 to the request and adopt counts, so those were skipped.
- `node tools/internal-links.mjs`: 410,151 links on 8,799 pages, none broken.
- `node tools/page-weight.mjs`: 8,799 pages within their limits.
- `node tools/outbound.mjs`: 9,499 files, no third-party requests.
- `node tools/calibration.mjs`: this ladder is in no drift group. The SIE (70) matches Finance and Investing. HOSA Medical Law and Ethics (40) matches Health Administration, which lists it inside a combined credential name.
- I requested all 59 addresses in the ladder and dossier with curl through the proxy, following redirects. After the fixes:
  - **Answer 200 (most):** most addresses answer 200 directly.
  - **Need a GET request:** Skills England answers 405 to HEAD and 200 to GET. FBLA, Regulations.gov, Up and Away and whistleblowers.gov answer 403 to HEAD and 200 to GET with a browser user agent.
  - **Blocked or unreachable:** acams.org (three addresses) blocks automated requests, as the ladder says. eCFR and federalregister.gov send automated requests to their "unblock" page. iCivics sends them to a Cloudflare challenge. The four Open Library search links timed out through the proxy, and so did openlibrary.org itself. The same link pattern is used on 353 ladders.

## Points checked hardest

1. **Calibration.** 100 is master's depth in regulatory affairs, regulatory science or compliance, with the practice to lead strategy and a program. I checked the anchors against their own pages:
   - Northeastern's MS has 34 semester hours and a capstone (RGA 6980, global regulatory affairs).
   - San Diego State's MS publishes degree outcomes.
   - USC Gould's CCB-accredited certificates make students eligible for a CCB exam taken within 12 months of finishing.
   - ST0586 is level 7, typically 30 months, listed as a non-degree qualification, in revision with a revised version from 27 Aug 2027.

   Rung 100's six can-dos match a highly capable master's graduate: an unsettled question answered with its risks, judging AI tools and real-world evidence, a defended capstone, designing a compliance program and reporting it to a board, leading a meeting with a regulator, and setting the ethical tone. The title "Leads regulatory strategy and compliance programs" has six words and does not say "master level". Rung 0 is "Before the first rule explained", which names rung 10's "Follows and explains everyday rules".

   The steps are even: everyday rules (10), labels and checklists (20), who makes rules and a club code (30), finding a product's rules in the official code (40), a mock pathway report and records review (50), supervised support work (60), submission sections and gap assessments (70), owning one product plan or program area with a bachelor's (80), several jurisdictions and inspection readiness (90). No leap stands out.
   - **Credentials verified on the issuers' pages:**
     - RAC eligibility (bachelor's plus three years, master's plus two, doctorate plus one, or ten years) is quoted correctly. Mapping the RAC at 100 as readiness only and earning it beyond 100 is honest.
     - The FRA asks for no experience and tests "basic recall", so 60 and 70 fit.
     - The CCEP and CHC ask for a year in a full-time compliance role (or 1,500 hours) within two years plus 20 CEUs, or a CCB-accredited university program. At 90, a year after the bachelor's at 80, the placement is honest.
     - ST0362 is level 3, typically 15 to 18 months, and a version 2.0 assessment plan is dated 11 Sep 2026. The ladder's "about fifteen months" and its version note are fair.
     - RAPIDS 2062HY is on the DOL list in `apprenticeship-coverage.csv`. Its work processes were not confirmed, and the ladder says so.
     - CAMS (acams.org blocks automated requests) was not re-read. Forty credits from a bachelor's (20) plus two years of work (10 each) puts it about two years after 80, which fits 90.
   - **Neighbours.** Law puts supervised legal work at 50 and the license at 80. Accounting puts the CPA Exam at 80 and the first job at 70. Finance and Investing puts the entry analyst at 80 and the SIE at 70. Health Administration puts the front-desk first job at 50 and HOSA at 40. Public Administration puts the first supervised public role at 60. Quality and Inspection puts the first job at 50. This ladder's bachelor's at 80, SIE at 70 and HOSA at 40 sit in line with them.
   - **First job at 60** (`rung-text`). I agree with 60. Rung 60's can-dos are paid supervised support work: keeping registrations and training records complete, tracking rule changes, clearing flagged items by procedure and observing audits. ST0362 hires at that point. The note says plainly that O*NET puts both occupations in Job Zone Four and that most associate posts are filled at 80, as the GIS and Mapping review accepted for its technician posts. All three roles read correctly after "a".
2. **Can-dos.** All 56 start with "Can". Each is yes/no observable and has exactly one mentor check. Every rung has 4 to 6 can-dos, with head, hands and heart present.
   - **Heads** are knowledge and judgment: kinds of rules, warning words, law versus regulation versus policy, routes to market, elements of a compliance program, enforcement documents, how rules change, the CTD, privacy duties, comparing US and EU systems, duties after sale, whether a program works, unsettled questions, judging AI tools.
   - **Hands** are doing: rule-making in a group, package checklists, recall lookups, tracing a story to the agency notice, a club code, a cited rule table, docket summaries, interviews, a pathway report, a records review, record keeping, clearing flags, observing audits, submission sections, gap assessments, training, strategy, monitoring tests, investigations, mock inspections, a capstone, program design, regulator meetings.
   - **Hearts** are real conduct: telling the truth about a broken rule, asking calmly about a disliked rule, reporting without gossip, listening to opposing views, stepping back from a conflict of interest, confidentiality and reporting one's own mistake, telling a senior person "I am not sure", protecting a reporter and treating the accused fairly, refusing to sign something misleading, telling leaders unwelcome facts.
   - **Weak points.** One facet was mislabelled and is fixed (fix 2). 40-heart-1 (argue both sides and keep fact apart from opinion) is the weakest heart: it reads mostly as a debate skill (follow-up 2).
   - **Wording.** No ages, percentages, points, "kid"/"kids", hype words or fixed-gift language appear. The `who_masters` habits match the field-traits row's five distinctive styles (integrity, cautiousness, leadership orientation, intellectual curiosity, attention to detail), use the plain names in `catalog/work-styles.csv`, and every rung they name holds the activity described.
3. **Originality.** I ran a six-word overlap scan of ladder.yaml, every rung, the changelog and the dossier against eight source pages fetched for this review: RAPS RAC and FRA, the CCB eligibility article, SDSU's outcomes, Northeastern's catalog, USC Gould's CCB page, and Skills England ST0362 and ST0586. The only shared runs are names and titles (programme names, "Society of Corporate Compliance and Ethics", page headings in URLs) and one factual eligibility phrase from the CCB ("a year in a full-time compliance role or 1,500 hours"), which is acceptable. The SDSU outcomes are summarized in First Rungs' words. Credits point to the institutions and claim nothing of theirs.
4. **Automation check.** Each of these can-dos puts the learner in charge of the machine:
   - 60-hands-2: clear screening and label-check flags by procedure, with notes a reviewer can follow.
   - 70-hands-1: check every claim, figure and citation in machine-drafted text.
   - 80-hands-2: design a monitoring test and read its results honestly.
   - 100-head-2: decide whether to rely on AI drafting or screening tools and set the checks a person still makes.

   No can-do asks only for routine document drafting or screening. Passes.
5. **Neutrality.** `grep -ri patrol` finds nothing in the ladder, dossier, icon, catalog rows or the FOR-JORDAN item, and no borrowed brand word or mission appears. The voice scan's only hit was the plain word "points" in the scope ("points to whenever a question needs counsel"), which is not a score. Credit is "First Rungs, founding maintainer (drafted with AI)".
6. **Icon.** `icons/regulatory-affairs-and-compliance.svg` already exists and `brand/ICON-MAP.csv` has `regulatory-affairs-and-compliance,regulatory-affairs-and-compliance`.
   - **Style:** viewBox 0 0 48 48, ink at 2.25, round caps and joins, `fill="none"`, `<title>Regulatory Affairs and Compliance</title>`.
   - **Picture:** an approval stamp drawn in ink, with its stamped line in Rung Green as the one green idea. It uses three shapes.
   - **Rendered:** at 64 and 24 px beside Quality and Inspection, Law and Public Administration. It reads at 24 px and is not confusable with them, and no other icon is a stamp.
7. **Safety.**
   - **Tiers.** There are 7 entries: 3 gates and 4 parent notes.
     - Gates: 40-hands-3 (interviewing a professional outside the family), 60-hands-3 (observing audits and inspections at working sites) and 80-hands-3 (internal investigations).
     - Notes: 20-hands-2 (recall lookup with a parent), 40-hands-2 (a public comment goes online, often with a name), 50-hands-2 (club records with others' details) and 60-heart-1 (a first job with confidential information, youth-labor hours).
     - Each note is something a parent sets up or watches, with no hands-on danger. No head or heart can-do that only explains is gated. Office record work and screening are correctly not gated.
   - **Reused wording.** I compared each entry character for character:
     - 40-hands-3 equals the Broadcasting and Podcasting rung 25 gate. `ops/ratified/held-safety-gates-2026-12-06.csv` records it as "recommendation approved".
     - 60-hands-3 begins with the whole first Occupational Safety rung 45 gate, ratified with "recommendation approved". Its closing passage only adds the auditor or inspector as escort, the employer's own site rules, and no touching of samples, chemicals or equipment in labs, so it is stricter. OS 45's second gate (notes kept from employers and regulators) is rightly not carried, because at 60 the write-up goes to the lead auditor.
   - **New gate (80-hands-3).** Internal investigations fall under the PACKET's "real legal risk" and touch strangers at work. The gate names the hazard (harm to the reporter, wrong to the accused, damage to the case) and the adult (a compliance officer or counsel who approves the plan and every interview). Its conditions are sound: a second trained person in every interview, no recording without the person's knowledge, no promises beyond policy, no minors, and no legal advice. Choosing a gate over a note is right under the PACKET's "when unsure, choose gate".
8. **FOR-JORDAN.** `git diff ops/FOR-JORDAN.md` shows one added line and no earlier item touched. The item is a concrete question with three options and a recommendation. Its gate and note lists match the rung files: 1 new gate, 2 reused gates and 4 notes. I agree with recommendation (a). This review changed nothing in FOR-JORDAN.
9. **Catalog and coverage.** Twelve CSV files are changed, by whole-line edits or added rows, for this field only:
   - Catalog row: youth programs and notes filled in.
   - Rows added: three careers (11-9199.01, 13-1041.04, 13-1041.07) to careers, career-interests and career-traits.
   - This field's rows: field-interests (CEI, six careers), field-riasec (C 6.21, E 4.98, I 3.21, which make CEI) and field-traits (five careers with data; 11-9199.02 has none).
   - Coverage: CIP 51.0720 now names this ladder as live. One ESCO row, one apprenticeship row (2062HY, rung 70) and five SOC rows moved from planned to covered, and 13-2061.00 gained this ladder.

   The four coverage files are CRLF, and carriage returns still equal line counts before and after (1,501; 2,326; 3,044; 1,017). The catalog files are LF and unchanged in that respect.

## Fixes made

1. **Links.**
   - The DOJ Evaluation of Corporate Compliance Programs (ladder.yaml source; rungs 50 and 90) is now `https://www.justice.gov/criminal/criminal-fraud/page/file/937501/dl?inline`. The old `/criminal-fraud/.../download` address redirects there.
   - ICH Guidelines (rung 70) is now `https://ich.org/guidelines-products/`. The old `/page/ich-guidelines` address redirects there.
2. **Facet.** Rung 0's "point to the warning symbol or words on a household product and say it is for adults" is recognition, not hands-on doing, and matches 10-head-2, which is labelled head. It was `00-hands-2` and is now `regulatory-affairs-and-compliance-00-head-2`, placed after head-1 in both the front matter and the mentor-check list. The ID is new in this draft, so no published ID changed. Rung 0 still has head, hands and heart.
3. **Wording, rung 20 (20-head-1).** The can-do asked the learner to find "the allergens" on a Nutrition Facts label, but allergens are declared on the food package, not in the Nutrition Facts panel. It now reads "find the serving size, the active ingredient, the warnings and the directions, and the allergen statement on the food package". The meaning is otherwise unchanged.

## Follow-ups (not blocking a Draft)

1. **Rung 0 title and 00-head-1.** The title "Before the first rule explained" follows the rule, but 00-head-1 already asks the learner to say what a rule keeps safe or fair. A maintainer may want "Before the first rule written" (rung 10's group rule-making) or a lighter head-1 ("say which of two rules is about safety").
2. **40-heart-1** could carry its attitude in the can-do itself, for example "Can give a fair hearing to the people a rule costs and the people it helps, stating each side's case as they would, before saying what they think." That would be an ID-preserving rewording at a minor version.
3. **Expert placement questions** in the dossier stand: first job at 60 (agreed here), CCEP and CHC at 90, RAPIDS 2062HY at 70 (work processes not confirmed), and CIPP/US at 70. The CIPP/US is a demanding practitioner exam with no experience rule. A privacy expert may prefer 80.
4. **Health Administration** could add the CHC at 90 and `regulatory-affairs-and-compliance` to its related ladders in a consolidation pass. Law and Public Administration could list it in `related_ladders` too.
5. `gaps.csv`, `GAPS.md`, `isco-coverage.csv` and the README totals still show this field as planned until they are next regenerated.

## Not verified

- **ACAMS.** The CAMS eligibility credits rest on the drafter's read of the 2020 handbook, because acams.org refuses automated requests.
- **Pages not read.** The RAPS Regulatory Competency Framework is members-only. The DOJ ECCP PDF was not re-read: it answered 200, and its structure is well known. FBLA, HOSA and the Ethics Bowl pages answered but were not read.
- **Open Library.** The four search links could not be reached through the proxy.

## Ready to merge

Yes, as a Draft, once the `checks` run passes. The one new gate ratifies with the ladder and does not block a Draft.

## Web use

No web searches and no WebFetch. I read 8 pages with curl for the overlap scan and fact checks: RAPS RAC, RAPS FRA, the CCB eligibility article, SDSU MSRA outcomes, the Northeastern catalog, USC Gould CCB, and Skills England ST0362 and ST0586. I made one status request for each of the 59 addresses, GET retries for 10 of them, and three requests to confirm the two new link targets and the ICH and iCivics page titles.
