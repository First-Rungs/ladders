# Wave three, batch 06: new fields from the coverage work

Owner: parallel drafting thread 6. Only this thread edits this file. Rows 6, 16, 26, 36, 46, 56, 66 and 76 of `catalog/coverage/new-ladders.csv` (batch N takes data rows N, N+10, N+20 and so on). Each pull request adds the ladder's row to `catalog/catalog.csv` first, then follows the Ladder Factory loop in `README.md`: draft, independent review, merge as Draft; Safety Gates held for Jordan. Field ladders carry the `who_masters` block (docs/WHO-MASTERS.md).

Status marks: `[ ]` not started · `[~]` claimed (PR open) · `[x]` merged · `[!]` held. Add the PR link and review verdict to the line when you tick it.

## Ladders

1. [x] `information-systems` Information Systems (field; Technology) — merged [#531](https://github.com/First-Rungs/ladders/pull/531), review: PASS WITH FIXES
2. [ ] `complementary-and-integrative-health` Complementary and Integrative Health (field; Health & care; **likely Safety Gate:** hands-on practice, evidence framing)
3. [ ] `fisheries-and-aquaculture` Fisheries and Aquaculture (field; Food & farming; **likely Safety Gate:** water, boats and gear)
4. [ ] `fermentation-and-brewing` Fermentation and Brewing (field; Food & farming; **likely Safety Gate:** alcohol, adult-age rungs)
5. [ ] `telecommunications` Telecommunications and Low-Voltage Systems (field; Trades & making; **likely Safety Gate:** ladders, heights, power)
6. [ ] `wood-products-manufacturing` Wood Products Manufacturing (field; Trades & making; **likely Safety Gate:** machinery)
7. [ ] `databases-and-data-engineering` Databases and Data Engineering (field; Technology)
8. [ ] `pyrotechnics-and-special-effects` Pyrotechnics and Special Effects (field; Trades & making; **likely Safety Gate:** explosives, licensed adults only)

## Held for Jordan

## Follow-ups

- Information Systems: rows in catalog/field-interests.csv and catalog/breadth.csv; regenerate field-traits/career-traits and consider rebuilding who_masters with basis onet-careers (a local run gave Innovation, Intellectual Curiosity, Tolerance for Ambiguity, Adaptability, Initiative as distinctive); ICON-MAP row; institutions rows for IIBA, PeopleCert, ABET if missing.

## Log

- Information Systems 1.0.0 field merged (PR #531). Rungs 0 to 100 with finer 5/15/25; bachelor's 70 (ABET, IS2020), CMU MISM at 100; who_masters authored; catalog row added. No Safety Gate.
