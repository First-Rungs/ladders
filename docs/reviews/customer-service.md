# Review: Customer Service 1.0.0 (skill ladder, new draft)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #521, branch `parallel-04/customer-service`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** origin/main (with Management, PR #502) merged into the branch first. `npm ci`, `npm test` (0 fail), `npm run check` (all pass), `node site/build.mjs` (406 ladders), before and after fixes.
2. **Format.** Five rungs, 4 or 5 can-dos each, head, hands and heart on every rung, every can-do starts with "Can" and has a mentor check. No ages, percentages, dates, "kid(s)", Patrol Family words, merit badge titles or hype. The ladder says "the learner" throughout.
3. **Sources opened (9 WebFetch calls).** NRF Foundation RISE Up Customer Service and Sales (intermediate course for youth and adult learners in customer-facing roles; exam; paid; includes closing sales, so readiness only is right); FBLA high school competitive events (Customer Service: an objective test and a role play); ADA.gov Title III primer (effective communication with customers who have vision, hearing or speech disabilities, relay calls treated like other calls, service animals admitted); DOL YouthRules (federal and state rules for young workers; pointer only); JA Company Program (student-run company, volunteer advisers, grades 9 to 12); JA BizTown (simulated town, grades 4 and 5); University of Minnesota Extension 4-H Consumer Education and Money Management (informed consumer; mostly personal money management); DECA compete (role-play series events in retail merchandising, hospitality and business management); Open Library customer service subject (219 works).
4. **Unverified (not opened in this review):** https://firstrungs.org/ladders/digital-content-creation/ (First Rungs' own page; the ladder exists in the repo).
5. **Originality.** Wording is First Rungs' own. The ADA primer's points are restated, not quoted; no NRF, FBLA or DECA text reused.
6. **Icon.** Own icon (a service counter bell on its base, a green speech bubble) follows brand/ICONS.md: 48 grid, about 4 units of padding, ink stroke 2.25, round caps and joins, one green idea, no text or brand marks, three shapes, reads at 24 px. Not confusable with Selling, Negotiation, Entrepreneurship or Management.

## Points checked hardest
- **counts_toward Management 20, can-do by can-do against the merged rung.** head-1 (checklists, float, handover note): rung 5 head-1, same items plus what the customer notices. hands-1 (a rota across several shifts, swapping names): rung 5 hands-1. hands-2 (open with the checklist, serve politely, count supplies and money with an adult, handover note): rung 5 hands-2, a superset (adds training a helper and open requests in the note). heart-1 (listen to an unhappy customer, apologize, fix what is within the job, bring an adult): rung 5 heart-1. Management 20's safety entry (Entrepreneurship 10, an adult within sight, never leaving with a customer, food and permit checks, money counted with an adult, the adult keeps the cash box) is carried word for word in substance into rung 5. `next: management 25` is right: Management 25 (delegating through a club meeting) is the next step up.
- **Safety.** Aggressive customers: rung 3 stops serving, steps back and gets the adult at once; the learner never blocks, follows, argues with or physically stops anyone, including a shoplifter (Sales 30 pattern). No meeting anyone: rungs 1, 2 and 4. No personal details: rung 1 (first name only), rung 2 phone and written replies. Written messages: Digital Content Creation 20 (adult-managed account, each reply approved, no private channels). YouthRules appears only as a pointer, with no legal advice. AI tools: adult-approved, no personal details typed in. Nothing genuinely new, so the drafter's empty Held section is right.
- **Data about children.** The rung 4 request log said only "without customers' personal details", and the rung 2 phone message records a caller's name and number with no rule on what happens to it. Both tightened (see fixes); a caller or customer could be a child.
- **No duplication.** Selling and Sales keep asking for the sale, objections and one complaint can-do after a sale; Starting a Small Business keeps costs, prices and profit and one can-do on answering customers. This ladder takes complaint handling, accessibility, phone and message manners and the service shift as its core, and its scope sends selling and pricing to those ladders.
- **Calibration.** Rung 1 (greet, listen, repeat back) is a real first step at a family or class stand; rung 2 adds sorting questions and messages; rung 3 complaints and unsafe customers; rung 4 serving every customer and keeping promises; rung 5 meets Management 20. Each a real step, all within field rungs 0 to 20, as WAVE-2 note 3 asks.

## Findings, ranked
1. **Rung 4 request log could hold data about children (fixed).** Safety entry now says the log holds requests only: no names, contact details, photos or descriptions of any customer and nothing about any child; contact details a follow-up needs stay with the adult in the organization's own system.
2. **Rung 2 phone message slip had no handling rule (fixed).** The slip goes straight to the adult; the learner keeps no copy and no list of callers.
3. **FBLA credential note said "a judged role play" (fixed).** The event is an objective test and a role play; ladder note and dossier corrected.
4. **4-H source overclaimed (fixed).** The page is mostly personal money management with an informed-consumer aim; `used_for` now says so, pointer only.
5. **Moot follow-up (fixed in side file).** Management is on main and already lists this ladder in `feeds`; the "merge #502 first" follow-up is dropped and the dossier no longer says "not yet on main".

## Fixes made
- `ladders/customer-service/rungs/answers-and-knows-when-to-ask.md`: phone slip safety entry and Safety section.
- `ladders/customer-service/rungs/serves-every-customer.md`: request log safety entry and Safety section.
- `ladders/customer-service/ladder.yaml`: FBLA credential note; 4-H source `used_for`.
- `ladders/customer-service/CHANGELOG.md`, `docs/dossiers/customer-service.md`: the above; Management now merged.
- Merged origin/main into the branch.
- Side file `/home/user/work/customer-service.batch.md`: PR number and review agreement on the "None held" note; moot follow-up dropped.

## Ready to merge
Yes, as a Draft. Nothing held for Jordan. Follow-ups (ICON-MAP row, NRF Foundation institutions row, optional Sales and Selling back-links) are correct.
