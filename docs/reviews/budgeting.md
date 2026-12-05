# Review: Budgeting 1.0.0 (skill ladder)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #285, branch `parallel-04/budgeting`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (0 failures), `npm run check` (210 ladders, all pass) and `node site/build.mjs` (210 ladders, 1701 rung pages) pass before and after the fixes.
2. **Format.** Five named rungs, 25 can-dos (5 on each rung). Head, hands and heart on every rung. IDs use the rung order (`budgeting-4-heart-1`). Every can-do starts with "Can" and has a Mentor Check. No ages, percentages, points, dates, "kid(s)", Patrol Family words or hype in rung text. Each rung has 4 ways to learn in 3 or more kinds, all `sponsor: false`.
3. **Sources opened.** Penn State Extension, Budgeting with Irregular Income (fixed costs first; estimate from the lowest or average month; save from strong weeks for slow ones; track to find money leaks): confirmed. Utah State University Extension, non-monthly expenses (list each cost and when it is due, divide by the months left, set that aside each month): confirmed. CFPB Money as You Grow hub, school-age and teen pages (choosing how to spend, setting money aside, shopping around and comparing prices and features, a goal followed through, keeping personal information private): confirmed. CFPB Your Money, Your Goals toolkit (spending tracker, bill calendar, cash flow budget, goals for large purchases, spotting red flags, protecting identity): confirmed. Jump$tart and CEE National Standards page (2021 edition, current, K-12): confirmed. University of Minnesota Extension 4-H Consumer Education and Money Management (needs and wants, goals, tracking income and expenses; a project area, not a credential): confirmed. FDIC grades 3 to 5 and grades 9 to 12 pages: load. FTC on verification codes (never give one to anyone; anyone who asks is a scammer): confirmed, added as a source.
4. **Originality.** Can-dos and bodies are First Rungs' own wording and structure. The extension methods are restated, not copied. One phrase at rung 5 echoed a budgeting app's well-known slogan; reworded (Finding 3).

## Points checked hardest
- **counts_toward Personal Finance 20: honest, now fully met.** Personal Finance 20 has six can-dos. Covered: comparing price and quality (rung 2 head-2), the spend, save and give split (rung 2 hands-1), a written record for several weeks (rung 1 hands-1), passwords private and telling a trusted adult (rung 4 heart-1). Two were thin: giving to a cause "and say why it matters" was only a share of a split, and "why some jobs pay more" sat inside a long can-do with no Mentor Check for it. Both fixed (rung 2 hands-1 text and check; rung 4 head-1 check). Personal Finance 30 is rightly not claimed: rung 3 meets its monthly-budget can-do, but banking, interest, fees, deposit insurance and a savings statement are left to the field ladder. Rung 5 points next to Personal Finance 30.
- **Overlap with Meal Planning: clean.** Meal Planning holds the food budget, unit prices on food and judging an app's or AI's meal plan against a budget. Budgeting compares non-food items across sellers on full cost, and its event budget at rung 5 is a whole event, not a food plan. Scope says so.
- **Rung 1 on-ramp: genuinely easy.** Two weeks of entries on paper, adding two columns, needs and wants, an honest record. No account, app or arithmetic beyond adding. One fix: "how much they have left" now starts from the money held on day one, so the Mentor Check (match the record to the wallet) works.
- **Automation framed as judging.** Rung 4 hands-3 checks an app's or spreadsheet's automatic categories against receipts and fixes its rules; rung 5 hands-2 directs an AI or app draft and corrects prices, sums and missing costs against real quotes. Hand arithmetic stays at rungs 1 to 3. Sound.
- **Scam and account-privacy notes: now sound.** Rung 4 heart-1 said the learner refuses to give login codes to anyone "a parent has not checked", which implies a checked person may receive one. The FTC's rule is that a verification code goes to no one. Rewritten: never give a login or verification code to anyone; enter account details only in an app or site a parent has checked; tell a trusted adult about requests for codes or payment by gift card or wire. Safety section cites the FTC.
- **No data about the child; no endorsements.** No product, app or company is named or recommended; no sponsor links; no dollar amounts; a sample household or club is accepted at every rung. Parent or guardian controls any account and any app link to it (rung 4 safety entry). No Safety Gate is needed and none was missed: the activity carries no physical risk, and money and account risks are handled by the parent-controls note.
- **Icon.** Envelope with a green bill rising out of it, one green idea, ink line, reads at 24 px. Not confusable with Personal Finance's piggy bank or the Business and money family's bar chart.

## Findings, ranked
1. **Verification-code advice allowed sharing with a "checked" person (fixed).** Rung 4 heart-1, Mentor Check and Safety section.
2. **Personal Finance 20 coverage had two thin spots (fixed).** Giving and why it matters (rung 2 hands-1); why some work pays more (rung 4 head-1 Mentor Check).
3. **Rung 5 head-1 echoed a budgeting app's slogan (fixed).** Now describes a zero-based budget in plain words.
4. **Dead link (fixed).** FDIC Money Smart grades 6 to 8 at the old `/resources/consumers/money-smart/...` address returns an error; rung 3 now links the working grades 9 to 12 page. The same dead link is on live Personal Finance rungs 30 and 40 (follow-up).
5. **Rung 1 balance can-do lacked a starting amount (fixed).**
6. **Awkward sentence in rung 4 What it looks like (fixed).**
7. **4-H project as a credential (not changed).** It is a project area, not a credential; it is marked a proposal and readiness, matching its mapping on Personal Finance. Expert reviewers may move it out of credentials.

## Fixes made
- `ladders/budgeting/rungs/tracks-money-in-and-out.md`: hands-2 counts the starting money.
- `ladders/budgeting/rungs/saves-toward-a-goal.md`: hands-1 text and Mentor Check add why the cause matters.
- `ladders/budgeting/rungs/runs-a-monthly-budget.md`: dead FDIC grades 6 to 8 link replaced with grades 9 to 12.
- `ladders/budgeting/rungs/budgets-uneven-income.md`: heart-1 text and Mentor Check rewritten on verification codes; head-1 Mentor Check asks why some work pays more; Safety section cites the FTC; one sentence reworded.
- `ladders/budgeting/rungs/plans-a-shared-budget.md`: head-1 reworded (zero-based budget).
- `ladders/budgeting/ladder.yaml`: FTC verification-code alert added to sources.
- `docs/dossiers/budgeting.md`: FDIC link note and Personal Finance 20 coverage updated.
- Side file: follow-up for the dead FDIC grades 6 to 8 link on Personal Finance.

## Unverified URLs
Not opened in this review: CFPB building blocks page, Khan Academy personal finance, Econ Lowdown, Two Cents (PBS) on YouTube, Open Library entries for A Chair for My Mother and Rock, Brock, and the Savings Shock, Scouting America Personal Management merit badge page. All are also cited on live Personal Finance.

## Ready to merge
Yes, as a Draft. No Safety Gate; nothing held for Jordan.
