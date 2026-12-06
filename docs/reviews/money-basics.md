# Review: Money Basics 1.0.0 (skill ladder, new draft)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #456, branch `parallel-04/money-basics`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** After merging `origin/main` (which brought in Economics, PR #447): `npm ci`, `npm test` (167 pass), `npm run check` (all pass), `node site/build.mjs` (370 ladders), before and after fixes.
2. **Format.** Four named rungs, 5 or 6 can-dos each, head, hands and heart on every rung, each with a mentor check. Every can-do starts with "Can" and is a yes/no observable. "The learner" throughout; no "kid(s)", ages, percentages, dates in rung text, Patrol Family words or merit badge titles. No bank, app or product is named or recommended, and no dollar amounts are set.
3. **Sources opened (WebFetch, 11 fetches).** FDIC Money Smart for Young People pre-K to grade 2 and grades 3 to 5; CFPB Money as You Grow hub and its young children page; CFPB building blocks of financial capability; CEE EconEdLink; Jump$tart National Standards page; University of Minnesota Extension 4-H Consumer Education and Money Management; Open Library entries for Rock, Brock, and the Savings Shock and A Chair for My Mother; Two Cents (PBS) channel.
4. **Unverified (not opened in this review):** none of the ladder's own URLs. The Jump$tart page confirms the 2021 National Standards (CEE and Jump$tart) but its grade 4 benchmarks sit in the PDF, which was not opened; the calibration claim against them rests on the drafter and on the live Personal Finance review.
5. **Originality.** Wording is First Rungs' own; no FDIC, CFPB, CEE or 4-H text copied or closely reworded. Rung 4 heart-1 and heart-2 read close to Personal Finance 20 heart-1 and heart-2; both are First Rungs' own text, and the overlap is what makes the counts_toward claim exact.
6. **Icon.** `icon: personal-finance` (piggy bank) is allowed by brand/ICONS.md: a skill that is its field's natural first step shares the field's icon. ICON-MAP row stays a follow-up.

## Points checked hardest
- **counts_toward Personal Finance 20.** Rung 20 has no gate. head-1 (work pays, skill and training pay more): 3-head-1. head-2 (compare price and quality and say why one was picked): 3-hands-1 compared and chose but did not ask why; fixed. hands-1 (spend, save, give split kept to): 4-hands-1. hands-2 (written record for several weeks): 4-hands-2. heart-1 (give money or time, say why): 4-heart-1. heart-2 (passwords private, tell a trusted adult): 4-heart-2. With the fix, the claim of 20 is honest. Personal Finance 30 (monthly budget, compound interest, reading a statement) is rightly `next`.
- **Economics 10 (now on main).** Checked can-do by can-do: economics-10-head-1 (money versus swapping, with a failing swap) = 1-head-2; head-2 (earning by providing goods or services, a business paying workers and materials from customer money) = 3-head-1; hands-1 (same item's price in two shops, ads or websites with an adult, one reason they differ) = 3-hands-1; heart-1 (keep one's side of a trade in a class market) = 2-heart-1. Rung 10 has no gate. The schema's `counts_toward` is an array and other skills list two targets (Bread Baking, Beekeeping), so Economics 10 was added, `feeds` gained `economics`, rung 4 `next` gained Economics 15, and the side-file follow-up was removed. Economics 15 and up (producers and resources, supply and demand, market games with recorded prices) are not met, so 10 is the honest placement and sits inside Economics' own expected 10 to 25.
- **No duplication of Personal Finance.** Money Basics adds what Personal Finance does not have at rung-level detail: coins and bills, counting and making change, checking change, why money beats barter, what a bank does with deposits and a simple-interest worked example. Its top rung mirrors Personal Finance 20 by design and stops below Personal Finance 30, Budgeting and Saving and Investing, which the scope names.
- **Real money and accounts.** Real money only with a parent there; play money or tokens in pretend shops and class markets; jobs for pay agreed with a parent; real purchases with a parent; a parent or guardian opens and oversees any account; the learner never opens an account, payment app or card alone. Giving money to a cause (4-heart-1) had no such note; added. No data about any child is collected; records stay with the family.
- **Sources match claims.** FDIC pre-K to 2 lessons (counting coins, earning, needs and wants, goals, saving with a bank as a safe place) match rungs 1 to 3; FDIC 3 to 5 (banks and interest, budgeting, donating) matches rungs 3 and 4; CFPB young children (earning, saving, planning, shopping, persistence) and building blocks (executive function, then habits and norms, then knowledge) match their use. The CFPB hub's `used_for` claimed "safety notes on parents guiding money choices", which the page does not give; reworded to the stage order and parent-led money talks. The hub now promotes a government-seeded child investment account; the ladder rightly names no account or product. 4-H project (needs and wants, goals, money records) matches the rung 4 mapping.
- **Safety.** No new Safety Gate needed: the ladder handles no physical risk beyond loose coins near toddlers (noted), and parent oversight of money is ordinary care, as on Personal Finance 20. Held for Jordan is rightly empty. Top rung is well below 30, so the ruling that a parent does not mentor their own child above rung 30 does not bite.

## Findings, ranked
1. **Personal Finance 20 head-2 not fully met (fixed).** 3-hands-1 now asks the learner to choose one "and say why".
2. **Economics 10 met but not listed (fixed).** Added to `counts_toward`, `feeds` and rung 4 `next`; scope, Next section, dossier and changelog updated; follow-up removed from the side file.
3. **Giving had no parent note (fixed).** Rung 4 safety: gifts of money made with a parent, online only through a parent's own account; giving time with a trusted adult present. Dossier safety paragraph to match.
4. **Minor (fixed).** CFPB hub `used_for` overstated what the page says.

## Fixes made
- `ladders/money-basics/ladder.yaml`: Economics 10 in `counts_toward`, `economics` in `feeds`, scope sentence, CFPB hub `used_for`.
- `ladders/money-basics/rungs/earns-saves-and-chooses.md`: 3-hands-1 "choose one and say why".
- `ladders/money-basics/rungs/plans-banks-and-gives.md`: `next` Economics 15, safety note on giving, Next section.
- `ladders/money-basics/CHANGELOG.md`, `docs/dossiers/money-basics.md`: the above.
- Merged `origin/main` into the branch (no conflicts).
- Side file: Economics counts_toward follow-up removed; Personal Finance pointer and ICON-MAP follow-ups kept.

## Ready to merge
Yes, as a Draft. No Safety Gate and nothing held for Jordan.
