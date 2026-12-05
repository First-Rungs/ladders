# Review: Negotiation 1.0.0 (skill ladder)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #391, branch `parallel-05/negotiation`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 failures), `npm run check` (308 ladders, all pass) and `node site/build.mjs` (308 ladders, 2386 rung pages) pass before and after the fixes. The branch is six commits behind main, but its own diff (`git diff origin/main...HEAD`) touches only `ladders/negotiation/`, `docs/dossiers/negotiation.md`, `icons/negotiation.svg` and `ops/parallel-200/batch-05.md`, plus this review. The checks passed, so origin/main was not merged in.
2. **Format.** Four named rungs with 5, 5, 6 and 6 can-dos. Head, hands and heart are on every rung. IDs use the rung order (`negotiation-3-hands-2`). Every can-do starts with "Can", is observable and has a mentor check. Each rung has 3 or 4 kinds of ways to learn and all the required headings. No ages, percentages, points, "kid" or "kids", Patrol Family words or hype words. "Children" is not used. Credit goes to "First Rungs".
3. **Rung logic.** Wants and Reasons → Options and Fair Standards → Preparing and Making Offers → Closing and Keeping Agreements. Each rung is a real step up: listening and interests at home, then options, standards and saying no with friends and groups, then a written plan with a walk-away point and evidence-based prices, then a real negotiation, a written agreement and keeping it.
4. **Sources (6 opened with WebFetch, all loaded; 3 reused from merged live ladders and counted as checked).**
   - PON "Principled Negotiation" (Katie Shonk): confirmed. It covers separating people from the problem, interests beneath positions, creating value with more options, agreeing on standards in advance, and comparing any deal with the BATNA.
   - PON BATNA tag page: confirmed. It says the BATNA is the measure for judging any proposed agreement and that a strong BATNA adds power, and its articles cover estimating the other side's alternative.
   - Harvard Negotiation Project page: confirmed. HNP was created in 1979 as a founding organization of the PON consortium, and the page names Getting to Yes (Fisher, Ury, Patton) and Difficult Conversations (Stone, Patton, Heen).
   - Open Library OL1837566W: confirmed as Getting to Yes (Fisher, Patton, Ury).
   - NSW Department of Education, peer mediation: confirmed. Its aims are dialogue, active listening, problem solving and ownership of one's own disputes. It says bullying is an abuse of power and "not a conflict between equals," so it is not mediated.
   - JA Essential Skills for Work: confirmed. It runs in grades 10 to 12 as a simulated internship at a fictional company. It names collaboration, active listening and professional writing and leads to JA's Essential Work Skills Credential. Negotiation is not mentioned.
   - Reused and not reopened: JA Company Program (Entrepreneurship, Sales), DOL YouthRules (Occupational Safety, OSHA 10), the FTC seller-scam alert (Sales, Collecting).
   - No ways_to_learn link is dead or unverified.
5. **Originality.** The can-dos, summaries and bodies use First Rungs' own wording. The ladder names interests versus positions, options for mutual gain, fair (objective) standards and the best alternative to an agreement, which are the method's concepts and not its sentences. The examples are its own. PON's article uses siblings planning an anniversary party, and the ladder uses siblings sharing a living room. The book's well-known orange example is not used. Getting to Yes is cited as a book record only, and the PON pages are cited as articles. No merit badge title is used.
6. **Automation check.** Sound. Rung 3 asks the learner to judge an AI role-play counterpart's moves. Rung 4 asks them to check an AI-drafted agreement against what was actually agreed. The learner owns the deal.
7. **Icon.** It shows two speech bubbles facing each other with one green two-way arrow (a single green idea), in ink at a 2.25 stroke on a 48 viewBox. There is no text, and `<title>Negotiation</title>` is set. It reads at 24 px and is clearly different from Sales' handshake and from the Language & communication family icon (two plain speech bubbles), because the green arrow carries the meaning. A second look at the contact sheet during consolidation is worthwhile, since the family icon is also two bubbles.

## Points checked hardest
- **counts_toward Sales 15 ("part of a rung"): right. The met/unmet listing is accurate.**
  - Each Sales can-do was checked against main. `sales-15-head-1` is met by `negotiation-1-head-2` (questions before proposing). `sales-15-head-2` is met by `negotiation-3-hands-2` (a price from cost, time and comparable items).
  - `sales-15-hands-1` is met only when the real negotiation in `negotiation-4-hands-1` is a fair-table sale, and rung 4 says so.
  - `sales-15-heart-1` is unmet. Lower-rung matches (`sales-00-head-2`, `sales-00-heart-1`, `sales-05-heart-1`) are correct. Every unmet ID listed for Sales 0, 5 and 10 exists and is correctly described.
  - **A higher rung would not fit better.** Sales 20 asks for a full sales plan with costs, a record of every person asked, complaint handling and a records-based review, and the ladder teaches none of these. Sales 25 is a Safety Gate (online selling to strangers, first paid sales job), which this ladder deliberately leaves out. Sales 30 has negotiation-flavoured can-dos (`sales-30-head-2` on false deadlines, `sales-30-hands-2` on accepting a no, `sales-30-heart-1` on staying calm), and `negotiation-3-heart-1` and `negotiation-1-heart-1` touch them, but Sales 30 is store work in a job. Sales 50's walk-away is a professional skill.
  - 15 is the right claim, and rung 4 `next: sales 20` is the right next step.
- **Calibration on the master scale.** A written plan with a walk-away point, a real small negotiation with a parent agreeing, and a written, kept agreement is a fair top for a short skill ladder at the Explore zone (rung 15). It sits below a first sales or service job.
- **Junior Achievement citation: accurate and modest.** JA Essential Skills for Work is cited only for collaboration, listening and professional writing. Its credential is correctly not mapped because negotiation is not named. JA Company Program is cited for group decisions only.
- **Safety for negotiating over money while a minor: adequate. No Safety Gate is needed.**
  - Rung 4 keeps every money or valuables negotiation with an adult outside the family or a stranger either with a parent present or, for a neighbor the family knows, with a parent's agreement before it starts. Meetings are in public or at home with a parent there, never in a stranger's home. Money goes to the adult in charge.
  - Online deals with strangers are excluded and left to the Sales rung 25 gate. Pressure, secrecy offers and threats mean stop, say no and tell an adult. A parent checks any paid job against youth employment rules.
  - Rung 2 requires a parent's agreement for trades of money, devices, game accounts and valuables, and no trades with people known only online. Rung 1 sends bullying and threats to a trusted adult, in line with the NSW guidance. Rung 3 covers AI tool use: no personal details and a parent's agreement.
  - This matches Sales rungs 10 and 15 (entries, not gates) and stays below the Sales 25 gate. The ruling on that gate (with Selling rung 5 and Entrepreneurship) should be checked against rung 4's entry once it is made. It is noted below and needs no new gate.

## Findings, ranked
1. **The concepts were credited only in ladder.yaml and the dossier, not on the rung pages that use them (fixed).** Rung 1 now names positions and interests as the distinction from the Harvard Negotiation Project's Getting to Yes. Rung 3 now says the best alternative is the idea Getting to Yes named BATNA. Both summaries stay within three sentences.
2. **`sales-15-hands-1` is met only conditionally (open, not blocking).** It holds only when the rung 4 negotiation is a fair-table sale. A mentor signing Sales 15 should confirm which kind of negotiation it was. Rung 4 already says this.
3. **Bundled can-do (minor, not changed).** `negotiation-4-hands-1` joins a plan, questions, offers and a close or walk-away in one can-do. All parts are observable in one event, so it stands. An expert may split it in a minor version.
4. **Safety alignment with the pending Sales 25 ruling (follow-up).** If Jordan picks Sales 25 option (c), which bars all selling to strangers while a minor, rung 4's fair-table and yard-sale negotiations still sit below it, because they are face to face with a parent present, as in Sales 15. Recheck the wording when the gate is ruled.
5. **Spelling (minor).** "Practise" (British verb) appears beside "neighbor" (US). There is no house rule yet, so this is left for Brand.

## Fixes made
- `ladders/negotiation/rungs/wants-and-reasons.md`: the Summary credits the positions-and-interests distinction to Getting to Yes (Harvard Negotiation Project).
- `ladders/negotiation/rungs/preparing-and-making-offers.md`: the Summary credits the term BATNA to Getting to Yes.
- `ops/parallel-200/batch-05.md`: the line 20 PR link and verdict, and the Log line verdict and review fetches.

## Ready to merge
Yes, as a Draft. No Safety Gate is raised. Findings 2 and 4 are follow-ups for the Coordinator and do not block the merge.
