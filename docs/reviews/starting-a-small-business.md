# Review: Starting a Small Business 1.0.0 (skill ladder)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #294, branch `parallel-04/starting-a-small-business`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (0 failures), `npm run check` (all checks passed), `node site/build.mjs` all pass, before and after fixes.
2. **Format.** Five named rungs (Spots a Need, Runs a One-Day Stand, Writes a One-Page Plan, Runs an Ongoing Business, Decides What Comes Next), 4 to 5 can-dos each, head, hands and heart on every rung, IDs by rung order (`starting-a-small-business-3-head-2`). Every can-do starts with "Can", is a yes/no observable and has a one-line mentor check. Four body headings plus Safety on every rung. Ways to learn have three or more kinds on every rung; no sponsor links.
3. **Voice.** No "kid"/"kids", no Patrol Family words, no hype, no ages, percentages or dates in rung text. Uses "the learner".
4. **Scope.** The PR touches only `ladders/starting-a-small-business/`, `docs/dossiers/starting-a-small-business.md` and this review. `icon: entrepreneurship` matches the existing `brand/ICON-MAP.csv` row; no new icon needed.
5. **Originality.** Can-dos and bodies are First Rungs' own words. The FTC warning signs are restated, not copied. Several can-dos at rungs 1, 3 and 5 reuse the live Entrepreneurship ladder's own wording for its rungs 20 and 30, which is deliberate (same tasks, our own text) and supports the counts_toward mapping.

## Points checked hardest
- **counts_toward entrepreneurship 30: honest.** Each Entrepreneurship 20 can-do is met: price covering costs and time (3 head-1), which customers came back and why (5 head-1), written record of every job (4 hands-1), showing up and finishing to the agreed standard over weeks or a season (4 hands-2), owning up and offering a fix or refund (4 heart-1). Each Entrepreneurship 30 can-do is met: dropping an idea for a better one with a stated reason (1 hands-2, 5 hands-1), the customer's problem, today's workaround and reason to switch (1 head-1), talks with several likely customers before building (1 hands-1), one-page plan with payback sales (3 hands-1), spotting where the plan could mislead or harm (3 heart-1). Rung 40 (team company, backers, income statement) is not claimed. Fallback to 20 is not needed.
- **Selling and records kept to basics.** Serving customers, one written record per sale and monthly profit or loss; pitching, marketing and full books are left to Selling and Bookkeeping, as asked. Those two ladders are not live yet; the scope names them as forward references, which is fine.
- **Safety and parent involvement: sound, no gate needed.** Rung 1 customer talks (known people, public or parent nearby, parent-approved online channels); rung 2 adult within sight, money kept safe, never leaving with a customer, food under local cottage food rules checked by an adult; rung 3 parent-approved AI tools, no personal details, permits checked with a parent; rung 4 a parent agrees to each customer and home, holds any marketplace, payment app or bank account and signs any contract, online buyers met only in public with an adult; rung 5 YouthRules before anyone is paid to help, tax and license questions to a parent or qualified adviser, no money to any offer without a parent's check. These follow the Entrepreneurship entries already in ops/FOR-JORDAN.md (recommended (a)). No can-do carries physical risk of its own; risky jobs defer to their own ladders and gates. No Held-for-Jordan entry is needed.
- **Legal and tax pointers: accurate, no advice.** YouthRules is DOL Wage and Hour's youth labor page and says the stricter of federal and state law applies; the ladder only points to it. The IRS self-employed tax center says self-employed people generally pay self-employment tax as well as income tax; the ladder only says income "may" bring tax duties for a parent or adviser to check, with no figures. The contract note ("a minor often cannot be held to one") is general and hedged.
- **Program and credential claims.** SBA: traditional and lean plans, lean plans typically one page (confirmed). SCORE: free, confidential mentoring, funded in part through a cooperative agreement with the SBA (confirmed). FTC: promised income, pressure to decide fast, payment before research, recruiting over selling (confirmed). Lemonade Day: youth start, own and operate a stand; goal setting, saving and philanthropy among its stated outcomes (confirmed; source note adjusted). JA BizTown: grades 4 to 5, simulated town (confirmed). JA Company Program: high school students start and run a company (confirmed). Entrepreneurship merit badge: ideas narrowed, a written business plan, then an imagined (not real) launch, so mapping it to the plan rung, not the season rung, is right; its title is used only as Scouting America's credential, not as ours. 4-H Be the E: products and pricing, marketing, a business plan (confirmed). NFTE: the page supports project-based learning, mentors and competitions, not "a plan, a pitch and real customers" (fixed).

## Findings, ranked
1. **Food safety pointer overclaimed (fixed).** Rung 2 said the Food Safety and Handling ladder's Safe Food at Home rung covers allergen labels; it has no allergen can-do. The safety entry and Safety section now ask that each item lists its ingredients so buyers can check for allergens, and keep the Safe Food at Home pointer for clean hands and safe storage.
2. **NFTE source note overclaimed (fixed)** in ladder.yaml and the dossier.
3. **Lemonade Day source note (fixed)** to match what the source page says.
4. **Rung 2 food safety entry sits on head-1 (minor, not changed).** The cost list is where the food choice is made, so it is defensible; an expert may move it to hands-2 (selling).
5. **Credentials are proposals (fine).** Lemonade Day participation and the merit badge are marked "Readiness, not requirement", matching the parent ladder.

## Fixes made
- `ladders/starting-a-small-business/rungs/runs-a-one-day-stand.md`: allergen wording in the safety entry and Safety section.
- `ladders/starting-a-small-business/ladder.yaml`: NFTE and Lemonade Day `used_for` notes.
- `docs/dossiers/starting-a-small-business.md`: NFTE description.

## Unverified URLs
Not opened this review (all already cited on live ladders): https://4-h.org/, https://www.strategyzer.com/library/the-business-model-canvas, https://openlibrary.org/works/OL17052302W, https://openlibrary.org/works/OL3522354W, https://openlibrary.org/works/OL23982116W. The Khan Academy entrepreneurship page opened but its video content could not be confirmed from the fetched text.

## Ready to merge
Yes, as a Draft. No Safety Gate is pending. Follow-ups in the batch side file (feeds back-link on Entrepreneurship, Management parent when live) stand.
