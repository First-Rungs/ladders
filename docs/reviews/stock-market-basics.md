# Review: Stock Market Basics 1.0.0 (skill ladder, new draft)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #465, branch `parallel-04/stock-market-basics`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (all pass), `npm run check` (all pass), `node site/build.mjs` (370 ladders), before and after fixes.
2. **Format.** Four named rungs with 5, 5, 5 (after review) and 5 can-dos; head, hands and heart on every rung; every can-do starts with "Can" and is observable; mentor checks repeated under "How a mentor checks it". "The learner" throughout; no "kid(s)", ages, percentages, dates, Patrol Family words, merit badge titles or hype.
3. **Sources opened (WebFetch, 10 calls).** CEE National Investment Challenge; Investor.gov Crypto Assets spotlight; Investor.gov finfluencers page; Investor.gov Building Wealth roadmap for students; Investor.gov Introduction to Investing; FINRA Watch for Red Flags; Federal Reserve Education teaching resources; SIFMA Foundation Stock Market Game; FINRA UGMA and UTMA custodial accounts page; FINRA Investor Education Foundation.
4. **Unverified (not opened in this review):** https://www.investor.gov/ (home), https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator, https://brokercheck.finra.org/, https://www.councilforeconed.org/, https://www.federalreserveeducation.org/ (home), https://www.econlowdown.org/, https://www.khanacademy.org/economics-finance-domain/core-finance, https://www.youtube.com/@TwoCentsPBS, https://openlibrary.org/works/OL17052302W, https://openlibrary.org/books/OL29795941M/Random_Walk_down_Wall_Street (several are reused from live ladders or were opened by the drafter).
5. **Originality.** Wording is First Rungs' own; no SEC, FINRA, CEE, SIFMA or Federal Reserve text copied or closely reworded. Rung 3's can-dos deliberately reuse Finance and Investing 20's own wording, which is ours.
6. **Icon.** Own icon (a pie with one green slice pulled out) follows brand/ICONS.md: 48 grid, ink stroke 2.25, one green idea, two shapes, `<title>` set. Rendered at 64 and 24 px beside Cookie Baking, Personal Finance, Budgeting and Finance and Investing: reads clearly and is not confusable.

## Points checked hardest
- **Economics 25 (Incentives, banks and a market game).** All four can-dos met: head-1 by 4-head-2 (incentive, one reward and one cost); head-2 by 1-head-2 (banks keep deposits and lend, interest as the price of borrowing); hands-1 by 2-hands-2 (play-money trading game, each trade price recorded, convergence shown); heart-1 by 2-heart-1. Its gate (play money, tokens or cards; no account opened) is kept: the game uses play money or cards and quote and investor relations pages are read without an account. Honest.
- **Finance and Investing 20 (Runs a practice portfolio).** Before review four of five can-dos were met; only hands-2 (a company's products, yearly sales and profit or loss from its investor relations page, with sources) was missing. It fits naturally on rung 3, where the learner picks companies for the practice portfolio, so it was added as 3-hands-2 (rung 3 now has five can-dos, inside the limit) and Finance and Investing 20 listed as a second target. Rung 4's `next` moved from Finance and Investing 20 to 25 (annual reports).
- **Personal Finance.** Correctly left out: none of Personal Finance 10, 20 or 30 (needs and wants, earning, budget, savings account) is taught.
- **Safety.** Simulation only, as Finance and Investing 20 (school, club or parent-approved platform, no real money, never linked to a bank account or card). Real money only through Finance and Investing 40's custodial account where an adult custodian decides each trade, restated on rung 4; FINRA's custodial page confirms the custodian "makes all the investment decisions". Rung 4 hands-1 uses sample posts a mentor collects. No picks, no named share, fund, coin, broker or app to buy, no return target, no family figures. Nothing new needs a Safety Gate; Held for Jordan is rightly empty.
- **Sources against claims.** The Investor.gov crypto page covers relationship scams, impersonators on social media and in group chats, and false claims of SEC registration, as rung 4 cites. The finfluencers page covers paid promotion (archived but live). FINRA's red flags (guaranteed returns, unsolicited offers, secrecy, unregistered sellers, pressure) match rung 4's example. The National Investment Challenge is free, for high school teams of four with a coach, with a qualifier exam, state and national rounds, and five knowledge areas including Foundations and Markets, as the dossier says.
- **Neutral naming.** SIFMA Foundation and the NIC's investment-firm partner are noted neutrally; no firm is endorsed or named as a subject.

## Findings, ranked
1. **Finance and Investing 20 one can-do short (fixed).** Added 3-hands-2 and listed Finance and Investing 20 as a second `counts_toward`; the Follow-up asking the coordinator to do this was replaced by a catalog-target Follow-up.
2. **Rung 4 AI tool or app with no online-activity rule (fixed).** 4-hands-2 has the learner query an AI tool or app; rung 4's Safety now applies the WAVE-2 online-activity pattern (the platform's own rules on who may use it, a parent's approval and controls, no personal or family details, never a trading app signed in to a real account, or a mentor or parent fetches the answer). An existing pattern, not a new gate.
3. **SIFMA Foundation described loosely (fixed).** "The securities industry's foundation" is now "a nonprofit linked to SIFMA, the securities industry's trade association" (the Stock Market Game page calls it an independent 501(c)(3)), in rung 3, ladder.yaml and the dossier.
4. **Minor.** The Investor.gov Introduction to Investing page defines index funds but does not explain fees; the ladder cites Investor.gov broadly for fees, which its fee pages support. Left as is.

## Fixes made
- `ladders/stock-market-basics/rungs/spreads-risk-in-a-practice-portfolio.md`: new 3-hands-2 with mentor check, summary, example, evidence, Safety note on public pages, SIFMA wording.
- `ladders/stock-market-basics/rungs/tells-investing-from-hype.md`: Safety note for the AI tool or app; `next` to Finance and Investing 25.
- `ladders/stock-market-basics/ladder.yaml`: second `counts_toward`, summary and scope wording, SIFMA source line.
- `ladders/stock-market-basics/CHANGELOG.md`, `docs/dossiers/stock-market-basics.md`: the above.
- Side file: the counts_toward Follow-up now asks only for the catalog target change (`economics;finance-and-investing`).

## Ready to merge
Yes, as a Draft. No Safety Gate is needed and nothing is held for Jordan; the Follow-ups (ICON-MAP row, catalog targets, scope and feeds back-links, institutions rows) are correct.
