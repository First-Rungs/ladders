# Review: Selling 1.0.0 (skill ladder)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #301, branch `parallel-04/selling`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (0 failures), `npm run check` (all checks pass) and `node site/build.mjs` pass before and after the fixes.
2. **Format.** Five named rungs, 22 can-dos (4, 4, 4, 5, 5). Head, hands and heart on every rung; IDs use the rung order (`selling-4-hands-1`); every can-do starts with "Can", is observable and has a mentor check. No ages, percentages, points, dates, "kid(s)", Patrol Family words or hype. Ways to learn have three or more kinds on every rung.
3. **Sources opened (9 fetches, 1 search).** FTC Truth In Advertising: ads must be truthful, not misleading and, when appropriate, backed by evidence; matches the honesty thread. FTC Cooling-Off Rule: covers some sales at the buyer's home, workplace, dorm or a seller's temporary location, with cancellation until midnight of the third business day and exclusions; rung 4 head-2 ("some sales made at the buyer's home can be cancelled within a few days") is accurate as a pointer, restates no thresholds and gives no legal advice. Salesmanship merit badge page: a sales plan, a presentation, and one real project (unit fundraiser, services to neighbors, or retail) with a cost sheet; the rung 4 mapping is fair. DECA Professional Selling: individual event with a prepared entry, a 100-question marketing cluster exam, and a presentation and role-play with the judge as the buyer; the top-rung calibration and "above this ladder, readiness only" are right. JA Company Program: a student-led company for grades 9 to 12 that meets a community need with volunteer mentors; the page does not say it "markets and sells a real product" (source note softened). University of Minnesota 4-H page: wants versus needs, goals, tracking money, "informed consumer"; it does not mention judging ad claims (source note corrected). Open Library entries for Carnegie and Bernstein resolve to the right books.
4. **Originality.** Can-dos and bodies are First Rungs' own words. The merit badge is cited as a source and a crosswalk entry only; its title is not used as a rung or ladder name, and the rung structure differs (truth about flaws, listening first, accepting a no, online listing, judging AI copy).

## Points checked hardest
- **counts_toward entrepreneurship 10: honest.** Every Entrepreneurship 10 can-do is met: goods cost (4 head-1), item, price, payment and change (1 hands-1, 4 hands-1), totaling in and out (4 hands-2), thanks and a polite no (3 heart-1), giving what was promised (4 heart-1, 5 heart-1). Declining rung 20 is right: its price that covers costs and pays for the learner's time is not selling work (it is Starting a Small Business rung 3), and "which customers came back and why" is only partly met by 5 head-1.
- **Overlap with Starting a Small Business (now live, PR #294).** Clean split: that ladder holds needs, costs, pricing, permits, profit and keep-or-stop decisions; Selling holds the conversation, the ask, a no, a fundraiser drive's records and online listings. Light overlap in complaint handling (Selling 5 hands-2 vs that ladder's rung 4) and records (Selling 4 hands-1 vs its rung 4 hands-1), acceptable because the contexts differ (a drive and single listings vs a season-long business). One wording mismatch: that ladder's scope sends "marketing" to Selling, while Selling's scope sends marketing to Sales and Entrepreneurship. Follow-up for the Coordinator, not blocking.
- **Sales field ladder.** Not on main yet, so counts_toward stays Entrepreneurship 10 only; the follow-up to add Sales stays open.
- **Ethics.** No sales target; pressure tactics named and rejected (3 head-2); a no is accepted the first time (3 heart-1); poor fits turned away (2 heart-1); flaws disclosed even at the cost of the sale (5 heart-1); truth about where fundraiser money goes (4 heart-1). Strong.
- **Safety.** No Safety Gate is needed; entries follow the Entrepreneurship pattern already with Jordan: family buyers first with a parent nearby (1); public places or events with an adult nearby (2, 3); door-to-door only with a parent or trusted adult alongside, daylight, known neighborhoods, never inside a home, parent-approved list, organization's fundraiser rules first (4); parent-held accounts, parent-approved listings and messages, no personal details, public hand-overs with a parent (5). Gap found: nothing covered the common scams aimed at online sellers (fake payment notices, overpayment refunds, verification codes). Added from the FTC's alert.
- **Automation check.** 5 head-2 asks the learner to judge AI-written copy for unproven, overstated or misleading claims and fix it, not to produce copy. Right framing; parent approves any AI tool and no personal details go in.
- **Icon.** Price tag with its hole and string in Rung Green: one green idea, ink and green only, reads at 24 px, not confusable with Entrepreneurship's shopfront, Budgeting's envelope, Personal Finance's piggy bank or Saving and Investing's coins (contact sheet checked).

## Findings, ranked
1. **Online-seller scams not covered at rung 5 (fixed).** Safety entry, Safety section and Not yet now say nothing ships until a parent confirms payment, no refunds of claimed overpayments, no verification codes read to a buyer; FTC alert added as a source and a ways-to-learn article.
2. **JA Company source note overstated the page (fixed).**
3. **4-H source note claimed claim-judging the page does not mention (fixed);** now cited for rungs 1 and 2 as the buyer's side (wants versus needs, informed consumer).
4. **Scope wording mismatch with Starting a Small Business on "marketing" (open, follow-up).**
5. **Weak ways-to-learn fit at rung 2 (minor, not changed).** The 4-H money project and Khan Academy entrepreneurship interviews touch listening only loosely; an expert reviewer may swap in a better listening or customer-conversation resource.

## Fixes made
- `ladders/selling/rungs/sells-online-and-learns-from-results.md`: scam rules in the safety entry, Safety section and Not yet; FTC scam alert added to ways to learn.
- `ladders/selling/ladder.yaml`: FTC scam alert added to sources; JA Company and 4-H source notes corrected.
- `docs/dossiers/selling.md`: safety summary, Starting a Small Business now live, sources opened in review.

## Unverified URLs
- https://www.khanacademy.org/college-careers-more/entrepreneurship2 (cited on live ladders, not opened here)

## Ready to merge
Yes, as a Draft. No Safety Gate; no Held-for-Jordan entry.
