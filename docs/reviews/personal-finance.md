# Review: Personal Finance 1.0.0 (field ladder)

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the draft). Pull request #41, branch `ladder/personal-finance`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (0 failures), `node tools/check.mjs` (all pass, 16 ladders) and `node site/build.mjs` (16 ladders, 156 rung pages) pass before and after the fixes.
2. **Format.** 11 rungs (0 to 100 by tens), 59 can-dos (3 to 6 per rung, head, hands and heart on every rung), all start with "Can", all have a mentor check. IDs follow `personal-finance-<rung>-<facet>-<n>`; plain id is right (no skill ladder holds the name). Semver 1.0.0 for a first field-ladder version matches the others. No ages, percentages, points or "children"; no borrowed brand words; credited as "First Rungs, founding maintainer"; no kid data.
3. **No dollar amounts, income or net-worth targets, or investment advice.** Grepped every file for `$`, `%`, "percent" and "dollar": the only `$` is in the name "Jump$tart"; "dollar" appears only in the guardrail sentences saying there are none. The emergency fund (60) is "sized to their own household's essential costs" with no amount; "savings targets" (70) are the learner's own. Investing can-dos compare kinds of investment (cash, bonds, stocks, funds, real estate) and never name a product; the rung 70 mentor check says "without naming a product to buy". Good.
4. **Rungs 80 and up stay clear of regulated advice.** Each has a Safety note that the work is education and counseling, that investment advice for pay needs registration or a license, and that the learner refers such questions on. Rung 90 heart-1 (refer to a lawyer, tax professional or licensed adviser) and 90 head-1 (who may legally give investment advice) build it into the can-dos. The note covered investment advice only; tax and legal licensing added (finding 3).
5. **Automation check.** 70 hands-3 (check an app's or AI tool's categories and forecasts against records), 80 hands-3 (judge a robo-advisor's or AI planner's recommendation) and 100 hands-2 (set the rules for AI planning tools) reframe work software now does toward judging and directing it. Good.
6. **Safety.** No physical risk; no Safety Gate needed. Account oversight by a parent or guardian is stated on every rung.

## Placements and sources (spot-checked)
- **CFP Board coursework and capstone, 100.** CFP Board's "what you'll learn" page confirms the eight principal knowledge domains exactly as listed (professional conduct and regulation through psychology of financial planning) and a capstone where the student develops and presents a comprehensive plan. Right. **But** CFP Board's education requirement page says the requirement has two parts: the Registered Program coursework and a bachelor's degree in any field, finished before the exam or within five years after it. The draft called the coursework alone "the education requirement" and listed the rest of certification as exam, experience and ethics, leaving out the degree (fixed, finding 2). Full certification in the Beyond 100 note is right.
- **Master's in personal financial planning, 100.** Missouri MS cited as one example (catalog refuses bots; known). Fine.
- **AFC, 90.** FINRA's listing confirms AFCPE issues it, with 1,000 hours of counseling experience verified by a supervisor, a proctored exam, and continuing education. Matches the dossier. Right; supervised multi-session counseling at 90 fits.
- **IRS VITA/TCE certification, 70.** The IRS page was blocked in this session (permission not granted in time), so not re-opened. Basic certification through Link & Learn is the entry level for volunteer preparers; "Basic level or higher" is consistent. Placement is sound: preparing others' returns under quality review is a real step past filing one's own at 50.
- **National Standards grade 12 and state courses, 50.** Jump$tart's page confirms the 2021 edition by Jump$tart and CEE and the expansion to six content categories. NGPF's dashboard confirms 30 guarantee states, 11 fully implemented and 19 in progress. Right.
- **Personal Management merit badge, 40.** Placement is right (budget, saving versus investing, credit, insurance). See finding 1 on the can-dos.
- **4-H, FDIC, CFPB building blocks, 0 to 30.** Reasonable; not re-fetched.
- **Open Library IDs.** OL3243597W (A Chair for My Mother) and OL1900976W (Personal Finance, Kapoor) confirmed. The other four (OL5835007W, OL20056163W, OL13655613W, OL21509514W) could not be re-checked: Open Library rate-limited every request this run. Re-check in the nightly link check.

## Findings, ranked
1. **Rung 40 tracked the merit badge (fixed).** No wording was copied, but five of six can-dos matched the badge's requirements one to one: saving versus investing with risk and return (req. 4), loans, APR and credit reports (req. 7), insurance (req. 6), a budget tracked against actuals over a school term (req. 2's thirteen weeks), and a savings plan for a large family purchase (req. 1). Rewritten on different, more observable tasks: sort three goals of different lengths into saving or investing; work a minimum-payment payoff on a calculator and compare it with paying more; work out from a sample policy summary what a family still pays after an accident; match one's own records against an account statement each month; check full cost, unit price or reviews, and return policy before a purchase with one's own money. Heart-1 (own goal, keep going after a setback) kept. Title, summary, example, evidence, Not yet and mentor checks updated; IDs unchanged. The badge stays mapped to 40 as readiness.
2. **CFP Board education requirement incomplete (fixed).** Bachelor's degree added in ladder.yaml (crosswalk note, Beyond 100 note), rung 100 credentials and Beyond 100, and the dossier; CFP Board's education requirement page added to sources.
3. **Safety notes at 80 to 100 named only investment advice (fixed).** Added that preparing returns for pay needs an IRS preparer number, representing someone before the IRS needs a credential such as CPA, enrolled agent or attorney, and drafting wills or trusts is a lawyer's work.
4. **Spelling (fixed).** "neighbour's" (rung 20) and "Neighbours" (dossier) changed to US spelling.
5. **Not fixed, minor.** Rung 100 hands-1 asks for "recommendations" in a capstone plan; that is the coursework's own task and the Safety note covers practice. The ladder is US-centred (IRS, CFPB, FDIC, CFP Board); fine for a draft, worth an international reviewer later. `feeds` names ladders not yet drafted (allowed).

## Fixes made
- `ladders/personal-finance/rungs/040.md`: finding 1.
- `ladders/personal-finance/ladder.yaml`, `rungs/100.md`: finding 2 (and merit badge note).
- `rungs/080.md`, `090.md`, `100.md`: finding 3.
- `rungs/020.md`, `docs/dossiers/personal-finance.md`: finding 4, plus dossier notes for findings 1 and 2.
- `ladders/personal-finance/CHANGELOG.md`: rung 40 title, review line.
- `ops/LOG.md`, `ops/QUEUE.md`: review verdict.

## Ready to merge
Yes, as a Draft. No rulings or Safety Gates needed from Jordan.
