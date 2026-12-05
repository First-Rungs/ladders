# Review: Bookkeeping 1.0.0 (skill ladder)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #312, branch `parallel-04/bookkeeping`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (0 failures), `npm run check` (all pass) and `node site/build.mjs` pass before and after the fixes, on the branch and with current main (which now holds Accounting) merged in a trial run.
2. **Format.** Five named rungs, 25 can-dos (5 on each rung). Head, hands and heart on every rung. IDs use the rung order (`bookkeeping-4-hands-3`). Every can-do starts with "Can" and has a Mentor Check. No ages, percentages, points, dates, dollar amounts, "kid(s)", Patrol Family words or hype. Every rung has 3 or more kinds of ways to learn, all `sponsor: false`.
3. **Sources opened.** IRS Publication 583: lists supporting documents (sales slips, paid bills, invoices, receipts, deposit slips, canceled checks), describes single-entry and double-entry systems and record retention, and says to keep the business account apart from personal checking: confirmed for rungs 1, 3, 4 and 5. SBA, Manage your finances: bookkeeping tasks include accounts receivable, accounts payable and bank reconciliation, and it suggests a CPA, a bookkeeper or an online service; no accounting software named: confirmed. AIPB Certified Bookkeeper: four-part national exam, two years full-time or 3,000 hours part-time or freelance experience, signed Code of Ethics: confirmed, and correctly placed as a next step beyond the ladder. FBLA high school competitive events: Accounting is an objective test on financial statements, journal entries and the accounting cycle; Advanced Accounting and Financial Statement Analysis also listed: confirmed. JA Company Program and JA BizTown pages load and match their use. OpenStax Principles of Accounting, Volume 1: loads, free (added).
4. **Originality.** Can-dos and bodies are First Rungs' own wording. Publication 583's list of documents is pointed to, not copied. The Entrepreneurship merit badge is cited as a source only; its title is not used as ours.

## Points checked hardest
- **counts_toward Entrepreneurship 20: real, slightly stretched in one place, kept.** Each of the five Entrepreneurship 20 can-dos has a bookkeeping counterpart that a mentor can observe: a price that covers costs and time, worked from the books (5 head-1); which customers came back and why (5 hands-2); a record of every job (1 hands-1, 2 hands-1); showing up and finishing to the agreed standard (5 hands-1, monthly closes on the owner's agreed day); owning up when something goes wrong (5 heart-1). The "agreed standard" match is an analogue (the owner is the bookkeeper's customer) rather than a customer job, and 5 hands-2 was plainly added to fit, but it is a fair use of sales records and the catalog names Entrepreneurship as a parent. Rung 2's own invoicing and customer reminders support it. Acceptable; a human reviewer may prefer Accounting alone.
- **counts_toward Accounting 20: added (Accounting is now live on main).** Accounting 20's can-dos are fully met: profit or loss (rung 3), records with a receipt for each entry (rung 1), a short written report to the adult in charge (rungs 3 and 5), and two people counting shared money and both signing (rung 2 hands-3, which now asks for both signatures). Accounting 15's monthly check against the statement is met at rung 4. Accounting 30 is close (double entry, journal, trial balance, open corrections) but Accounting 25 (accounting equation, balance sheet) and the debit and credit rules for each account type are not taught, so 30 is not claimed. The top rung's next now points to Accounting 25 as well as Entrepreneurship 30. The drafter's Accounting follow-up is replaced by a feeds back-link follow-up.
- **Double entry and reconciliation: accurate.** Every entry touches at least two accounts with debits equal to credits; a trial balance whose totals agree; reconciliation listing deposits in transit and unrecorded fees. The rung 4 example described the in-transit deposit loosely ("arrived after month end"); reworded to a deposit made on the last day that the statement does not show yet.
- **Overlap with Budgeting and Starting a Small Business: clean.** Budgeting holds one's own money and a personal app's categories; Starting a Small Business holds a record of every sale and a monthly profit or loss. Bookkeeping starts at business papers and goes further (numbered invoices, open invoices, cash counts, a category ledger, double entry, reconciliation, books kept for someone else). Scope says so.
- **No tax advice; no endorsements.** Sales tax, payroll, income tax, retention and youth labor questions are "know who to ask" points only (5 head-2 and its safety note). No product is named; "bookkeeping software" and "a free spreadsheet" stay generic; software-vendor certifications are mentioned only as existing, unlinked and unendorsed.
- **Automation framed as judging.** 4 hands-3 checks a month of software or AI categories and matches against receipts, corrects them and names the tool's common errors; hand posting stays at rung 3. Sound.
- **Parent holds every account.** Rungs 4 and 5 say a parent or the owner or an adult treasurer holds every bank or payment account and signs every payment; the learner holds no login and never moves money; no customer details in general AI chatbots. No Safety Gate is needed (no physical risk); cash counts are with an adult, out of public sight, never carried alone.
- **Icon.** Ledger with ruled lines and one green check; distinct from Budgeting, Personal Finance and Entrepreneurship. Note: Accounting's own icon should be compared by the coordinator for likeness.

## Findings, ranked
1. **Accounting parent missing now that Accounting is live (fixed).** counts_toward Accounting 20, feeds, rung 5 next, dossier and changelog updated.
2. **Accounting 20's two-signature count not met (fixed).** Rung 2 hands-3 and its Mentor Check now ask both counters to sign.
3. **Entrepreneurship 20 match is partly by analogy (not changed).** Judged acceptable; noted above for expert review.
4. **Deposit-in-transit example imprecise (fixed).** Rung 4 What it looks like.
5. **No book among ways to learn (fixed).** OpenStax Principles of Accounting, Volume 1 added to rung 4 and to sources.
6. **AIPB URL differs from Accounting's** (`/certification-program/certification-individual/` here, `/certification-individual/` there). Ours loads; not changed.

## Fixes made
- `ladders/bookkeeping/ladder.yaml`: counts_toward Accounting 20; feeds Accounting; OpenStax source.
- `ladders/bookkeeping/rungs/bills-customers-and-counts-the-cash.md`: hands-3 and Mentor Check add both counters signing.
- `ladders/bookkeeping/rungs/balances-the-books.md`: OpenStax book added; deposit-in-transit example reworded.
- `ladders/bookkeeping/rungs/keeps-the-books-for-a-season.md`: next adds Accounting 25.
- `docs/dossiers/bookkeeping.md`, `ladders/bookkeeping/CHANGELOG.md`: Accounting placement recorded.
- Side file: Accounting follow-up replaced with a feeds back-link follow-up.

## Unverified URLs
Not opened in this review: Khan Academy accounting and financial statements (the fetch returns only the page title, as the drafter also found; the shortened slug is Khan's own form), Khan Academy entrepreneurship, 4-H home, Scouting America Entrepreneurship merit badge. The last three are cited on live ladders.

## Ready to merge
Yes, as a Draft. No Safety Gate; nothing held for Jordan.
