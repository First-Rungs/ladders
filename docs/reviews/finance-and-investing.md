# Review: Finance and Investing 1.0.0 (field ladder, new draft)

Reviewed 5 Dec 2026 by Independent Review (a fresh run that did not write the draft). Pull request #304, branch `expert-ladders/finance-and-investing`.

**Verdict: PASS WITH FIXES** (as a Draft). One Safety Gate set (money and minors) and two small rulings are open for Jordan; none blocks the merge of a Draft.

## Checks
1. **Build and tests.** `npm test` (0 failures), `BASE_REF=origin/main npm run check` (228 ladders, all checks passed), `node site/build.mjs` (228 ladders, 1835 rung pages) and `node tools/calibration.mjs` pass before and after the fixes. The calibration report lists no drift involving this ladder: CFP certification sits at 100 here and on Personal Finance.
2. **Format.** Twelve rungs (0 to 100 by tens plus 25), 59 can-dos, 3 to 6 per rung, head, hands and heart on every rung. Every can-do starts with "Can", is observable and has one Mentor Check, repeated in "How a mentor checks it". IDs `finance-and-investing-<rung>-<facet>-<n>`, two-digit `00`; new ladder, so 1.0.0. Front matter and bodies agree (safety, credentials). Every rung has 3 or 4 ways to learn in at least 3 kinds, all `sponsor: false`. No ages, percentages, points, dates, "kid(s)", Patrol Family words or hype in rung text.
3. **Facets.** Genuine on every rung. Heart sits on honesty with losses (20), checking summaries (25), checking who gives advice (30), keeping to a client's plan (40), refusing other people's money (50), disclosure (60), corrections (70), client first and compliance (80), conflicting duties (90), the Standards at a cost and mentoring (100).
4. **Related ladders.** Builds on Personal Finance, Mathematics (live) and Statistics, Economics, Accounting (catalog). Feeds Entrepreneurship and Data Science (live) and three catalog ids. Acceptable; links resolve once those ladders exist.

## Sources opened (this review)
- **FINRA SIE page:** open to anyone 18 or older; no firm association needed; passing alone does not qualify anyone to register; a person must be associated with a member firm to take a qualification exam (so Series 7 needs sponsorship); results valid four years. The draft is right on sponsorship; the crosswalk note now states the minimum age and validity.
- **CFA Program curriculum page:** Level I learn and describe (multiple choice), Level II analyse and evaluate (vignette item sets), Level III integrate and apply (item sets and constructed responses), pathways Portfolio Management, Private Markets and Private Wealth. Confirmed. The dossier said Level III was constructed responses only; corrected.
- **CFA Institute 2022 press release on candidate eligibility:** since 1 November 2022 a student with two years left in a bachelor's may sit Level I. This closes the dossier's one "not verified" item and supports Level I at about 70 to 80.
- **CFA charter page:** three exams, at least 4,000 hours of relevant experience in no fewer than 36 months (may be gained while studying), regular membership, two to three references. Confirmed; charter correctly placed past 100.
- **CFP Board, certification process:** Registered Program coursework before the exam; bachelor's in any field within five years of passing; exam; 6,000 hours (standard) or 4,000 hours (apprenticeship); Ethics Declaration and background check. The ladder's "needs work experience, so past 100" is correct.
- **CFA Institute University Affiliation Program:** recognises programs that "broadly align" degree programs with the CFA Program curriculum (cohort, accreditation, minimum semester hours). Confirmed; quoted words are not reused in the ladder.
- **Case Western Reserve MFin (bulletin):** states it is recognised by CFA Institute as a University Affiliated Program; 30 credit hours; the core courses the dossier lists, with a capstone. Confirmed. Naming one school as an example is acceptable; see ruling 2.
- **FINRA, UGMA and UTMA custodial accounts:** the custodian can be a parent, grandparent or other adult, makes all investment decisions, and control passes at the age of majority. Added as the gate's source (the Investor.gov glossary entry never rendered its text).
- **Wharton Global High School Investment Competition:** free, grades 9 to 12, teams of four to six with a teacher adviser, a case client, a required Investment Policy Statement, a simulator with virtual cash, judged on strategy and fit, not performance. Confirmed for rung 40.
- **CFA Institute Research Challenge:** university teams of three to five write a report on an assigned public company and give a ten-minute presentation; charterholder mentors critique. Confirmed for rung 70.

**Unverified in this review:** curl was blocked for every URL from this sandbox, so the remaining ways-to-learn links were not reopened: SIFMA Stock Market Game, BrokerCheck, Investor.gov home, finfluencer article and calculator, CFA Code and Standards page, SEC EDGAR search, Khan Academy, MIT OCW 15.401, Damodaran Online, Federal Reserve Education, Econ Lowdown, CFPB, FDIC, Jump$tart, cfp.net home, and the four Open Library pages. The drafter reports opening most of them; Open Library pages were never opened by anyone.

## Originality
Can-dos and bodies are First Rungs' own sentences. CFA topic areas, level verbs ("describe", "analyse and evaluate", "integrate and apply") and Standards headings are cited by name, not copied; no learning outcome statement or Standards text is reused. Competition and program descriptions are summarised. No merit badge title is used as a rung title.

## Duplication with Personal Finance and Saving and Investing
- **Personal Finance:** clean. Personal Finance compares investment kinds for a household (70) and covers fiduciary duty, rules on advice and CFP-level planning (90 to 100). This ladder looks at companies and markets from 10 and at the investment profession from 60. The one shared idea, fiduciary duty, is framed here as a firm's duty to clients under the CFA Standards (80 to 100), not household planning.
- **Saving and Investing** is not "planned": it is live (PR #290) and counts toward Personal Finance 30 only. Its "Weighs Risk and Return" and "Judges Investing Claims" rungs overlap this ladder's 20 (simulated portfolio across several holdings, a reason for each trade, compared with an index) and 30 (index funds and fees, checking registration and paid promotion). That overlap is the intended skill-to-field relation, and each rung here adds something the skill ladder lacks (20: a company's own figures; 25: reading the annual report; 30: time value, price ratios and a stock pitch). The scope sentence claimed the skill ladder already counts toward this one; reworded. **Follow-up:** add `counts_toward: {ladder: finance-and-investing, rung: 10}` on Saving and Investing (it covers 10's share, owning-versus-lending and warning-sign can-dos; following one share price against news is the thin spot). Rung 20 would also need 20-hands-2.

## Calibration
- **Is 100 credible for a highly capable 24-year-old?** Yes, on a fast route. With Level I open two years before graduation, a strong student can pass Level I in the final year of a bachelor's, Level II the following year, and Level III alongside or just after a one-year MFin. The charter's 36-month experience rule puts the charter itself past 100, which the ladder states. Rung 100's "What it looks like" put the learner two years into a job after a master's, which pushes past the scale's age; changed to the first year.
- **Steps.** 0 to 30 are even, youth-sized steps; 25 is a justified finer rung (annual report before discounted cash flows). 40 (high school competition) to 50 (valuation and panel defence) is a real but fair step. 60 (core of a finance degree, student fund) to 70 (graduate ready for an analyst seat, SIE) to 80 (entry job, Level I or sponsored qualification exam) to 90 (Level II, graduate depth) to 100 (Level III and master's) track the CFA levels one a rung and are even. 70 and 80 overlap slightly, since Level I can be passed before graduation; acceptable.
- **Neighbours.** Mathematics 50 and 60 line up with 50 and 60 here (DCF and NPV need only school algebra and spreadsheets at 50; CAPM, duration and IRR need college statistics at 60). Data Science's predictive models sit near 90 here (backtesting, overfitting, look-ahead bias). Entrepreneurship 55 to 80 (term sheets, raising money) is the founder's side of what 60 analyses. Personal Finance and this ladder both place CFP at 100 as readiness.
- **Bottom for young learners.** 0 and 10 are concrete and gentle (prices on several visits, a share price in a table with an adult, warning signs taken to a trusted adult). 20 suits a class or club simulation. Good.

## Safety (checked hardest)
- **No financial procedure taught where it should not be.** No can-do recommends a product, security, fund, app or platform, sets a dollar amount or a return target, or asks for real money. Ways to learn are public-interest, educational and textbook sources; no broker or trading app is named.
- **Rung 40 gate fixed.** It said a custodial account that "a parent or guardian opens and controls", with the parent "approving each trade". Under UGMA and UTMA the custodian can be any adult and makes all investment decisions; the learner does not trade with approval. Rewritten: a custodial account (UGMA or UTMA) held by an adult custodian, usually a parent or guardian, who makes the investment decisions; the learner may propose a trade and the custodian decides on each one. Matches Saving and Investing's wording. The minors' exclusion list (margin, options, leveraged or inverse funds, short selling, crypto lending or yield products, day-trading) is sound and conservative.
- **Rung 50 entry.** Refusing to take or pool others' money: correct and important. "Needs a licence" changed to "needs registration" (US securities and adviser terms; the safety note already said registration).
- **Rung 60** (student-managed fund: faculty adviser, written rules, no front-running in a personal account) and **rung 80** (client work only as an employee of a registered firm under a supervisor after the required exams and registration): sound.
- **Scams** are taught as can-dos at 0, 10, 25 and 30, which is the right place, not gated.
- No data about children; "the learner" throughout; no Patrol Family; no dates in plans.

## Icon
`icons/finance-and-investing.svg`: three candlesticks on a baseline, the last one green, ink #14181F, stroke 2.25, `<title>` present. Rendered at 64 and 24 px beside Personal Finance (piggy bank), Saving and Investing (coins and growth arrow), Entrepreneurship (shopfront), Budgeting (envelope), Mathematics, Data Science and the Business and money family icon (bars with an arrow). Reads as a market chart at 24 px. It is the closest to the family icon (both are bar shapes), but the wicks and floating bodies separate it. Acceptable. ICON-MAP row is a consolidation-pass item.

## Fixes made
- `ladders/finance-and-investing/rungs/040.md`: custodial-account safety entry (front matter and body).
- `ladders/finance-and-investing/rungs/050.md`: `finance-and-investing-50-heart-2` "licence" to "registration".
- `ladders/finance-and-investing/rungs/100.md`: "What it looks like" timing.
- `ladders/finance-and-investing/ladder.yaml`: scope sentence on Saving and Investing; SIE crosswalk note (minimum age, four-year validity); custodial source replaced with FINRA's UGMA and UTMA page.
- `docs/dossiers/finance-and-investing.md`: Saving and Investing is live and overlaps 10 to 30; Level III format; gate wording; custodial source; CFA Level I eligibility and SIE facts now verified.
- `ladders/finance-and-investing/CHANGELOG.md`: review line.

## Open items for Jordan
- **Safety Gate: Finance and Investing (draft, PR #304): money and minors (20, 40, 50, 60, 80).** Practice only on a school, club or parent-approved simulation with no link to a bank account or card (20); simulations meet rung 40 in full, and any real money while a minor sits in a UGMA or UTMA custodial account whose adult custodian, usually a parent or guardian, makes the decisions, with no margin, options, leveraged or inverse funds, short selling, crypto lending or day-trading (40); never take or pool others' money outside a supervised school or university fund (50); student-managed funds only under the faculty adviser and written rules (60); client advice only as an employee of a registered firm, after the required exams and registration (80). Options: (a) approve as written; (b) also say that a real-money account is never needed for any rung, so adopters cannot require one; (c) drop real money from rung 40 entirely. Recommendation: (a). Pattern followed: Entrepreneurship and Saving and Investing (money and minors; an adult holds accounts; regulated work only inside a registered firm). (Independent Review agrees with (a); (b) is already true in the entry's words "a simulated portfolio meets this can-do in full" and in the scope.)
- **Ruling: SIE at 70.** The SIE needs no firm and is open at 18, so a strong student could pass it well before 70. Options: (a) keep it at 70 as the credential that fits a graduate ready for an analyst seat; (b) move it to 60. Recommendation: (a); the SIE's content (products, markets, regulation, prohibited practices) matches 60 to 70 knowledge, and 70 is where it is useful. Independent Review agrees with (a).
- **Ruling: naming one university as the master's example at 100.** Case Western's MFin is verified as a CFA Institute University Affiliated Program. Options: (a) keep one named example, as on other ladders; (b) link only CFA Institute's affiliated-university search. Recommendation: (a) for now, with (b) when an expert reviewer prefers neutrality. Independent Review agrees with (a), noting that (b) avoids any appearance of endorsement.

## Follow-ups (not for this PR)
- Saving and Investing: add `counts_toward` Finance and Investing 10 (see above).
- ICON-MAP row `finance-and-investing,finance-and-investing`.
- Reopen the unverified ways-to-learn links from a network that allows them.

## Questions for expert reviewers
1. Is CFA Level III plus a finance master's the right master bar for 24, or should a working portfolio manager's or equity analyst's judgment, not exam depth, define 100?
2. Do 70 (SIE, graduate) and 80 (Level I, first job) separate cleanly, or should Level I sit at 70?
3. Is the rung 40 list of instruments barred to minors complete and fair (for example, covered calls in a custodial account), and should crypto be named more broadly?
4. Is the investment policy statement plausible at high school level (40), as the Wharton competition suggests, or a stretch for most learners?
5. Is rung 90's mix (Black-Scholes and Greeks, VaR, backtest bias) the right graduate depth, or too quant-heavy for the advising path?
6. Outside the United States, which credentials and regulators should the crosswalk add (for example, UK CISI or FCA qualifications)?

## Ready to merge
Yes, as a Draft. Web use for this review: 11 fetches or searches; curl link check blocked entirely.
