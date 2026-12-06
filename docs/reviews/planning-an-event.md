# Review: Planning an Event 1.0.0 (skill ladder)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #446, branch `parallel-08/planning-an-event`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (156 pass, 0 fail), `node tools/check.mjs` (359 ladders, all checks passed), `node site/build.mjs` (359 ladders, 2735 rung pages) pass before and after the fixes.
2. **Format.** Four named rungs (Party Helper, Small Gathering, Event Team, Event Plan), 18 can-dos (4, 4, 4, 5). Head, hands and heart on every rung. IDs use the rung order (`planning-an-event-4-hands-3`), numbered in file order per facet. Every can-do starts with "Can", is observable and has a matching line under "How a mentor checks it". No ages, points, percentages, "kid/kids", hype or Patrol Family words. No dates outside the changelog version line.
3. **Sources.** Opened: FDA Serving Safe Buffets (hot food hot, cold food cold, two-hour rule; confirmed), FDA Food Allergies: What You Need to Know (nine major allergens, reactions can be serious, avoidance and labels; confirmed), FARE Parties (exists, but see finding 1). Unverified here: UF/IFAS 4H299, PMIEF library, 4-H programs, Google Sheets (all already used on live ladders).
4. **Originality.** Rung text is First Rungs' own. Event Plan repeats Project Management rung 20's four can-dos word for word; that is First Rungs' own text, used on purpose for calibration. No source text is copied or closely reworded.
5. **Automation check.** Invitations, templates and plan drafts are routine for apps and AI tools. The ladder centres on choosing a purpose, including guests, judging risks, accounting for money and leading the review, which a tool does not do for the learner.

## Points checked hardest
- **Counts toward Project Management 20: met.** Event Plan carries every can-do of rung 20 (scope, time and money trade-off; one-page plan with goal, tasks, timeline, budget and roles carried out with an adult; risk list with likelihood, harm and response; updates, thanks and a review) and adds a money record that balances against receipts. It does not reach rung 25 (stakeholders, work breakdown with dependencies, meeting records), so 20 is the right target.
- **Step from Event Team to Event Plan: real.** Event Team is about the day: dates worked back, roles, a run sheet, staying calm. Event Plan adds the whole written plan, a budget and the trade-offs behind it, a risk list, a money record and leading a review. That is a distinct step in judgment and accountability, not a restatement.
- **Overlap with Planning a Service Project: acceptable.** Its Project Planner and Project Leader rungs also write a plan with a budget and schedule, keep receipts and lead a reflection. The difference is the beneficiary: a service project answers to the people it serves and needs their agreement; an event answers to its guests and hosts. Both scopes name the other. The icon is shared on purpose.
- **Safety.** Candles, hot food and furniture (rung 1); invitations and addresses with the approved online pattern, allergies and food temperature (rung 2); venue capacity, exits and an adult leader (rung 3); cash, takings and online payments run by an adult (rung 4). No new Safety Gate: nothing here needs more than ordinary adult oversight, and the online parts follow the approved pattern.

## Findings, ranked
1. **FARE Parties was the wrong page (fixed).** It is written for allergic adult guests and covers bartenders, mixed drinks and alcohol; it does not guide a host asking guests about allergies. Replaced in `ladder.yaml` and rungs 1 and 2 by FDA's Food Allergies: What You Need to Know, already used on live ladders.
2. **Rung 1 safety front matter was empty (fixed)** while the body named candles, hot food, sharp things and heavy furniture. Added a safety entry on `planning-an-event-1-hands-2` (setting up and tidying).
3. **Rung 3 Safety said nothing about candles or hot food (fixed)** and left capacity implicit; it now says the adult keeps the guest count under the room's limit and handles candles, hot food and cooking equipment.
4. **Rung 4 Safety (fixed):** now says the learner does not enter card or bank details, and points food back to the Small Gathering rule on allergies.
5. **Word-for-word copy of PM 20 (minor, not changed).** Exact reuse makes calibration certain but means a future edit to PM 20 must be mirrored here. Note for maintainers.
6. **Spelling (minor, not changed).** "rota", "programme" in the changelog and dossier; no house rule yet.

## Fixes made
- `ladders/planning-an-event/ladder.yaml`: FARE Parties source replaced by FDA Food Allergies: What You Need to Know.
- `ladders/planning-an-event/rungs/party-helper.md`: safety entry for hands-2; allergy link replaced.
- `ladders/planning-an-event/rungs/small-gathering.md`: allergy link replaced.
- `ladders/planning-an-event/rungs/event-team.md`: Safety section adds capacity and candles, hot food and cooking equipment.
- `ladders/planning-an-event/rungs/event-plan.md`: Safety section adds card and bank details and food allergies.
- `docs/dossiers/planning-an-event.md`: sources line and sources opened updated.

## Safety Gate for Jordan
None.

## Ready to merge
Yes, as a Draft. Follow-ups for shared files: add `planning-an-event` to Project Management's `related_ladders` (it has no back-link), and confirm the ICON-MAP row sharing the Planning a Service Project icon.
