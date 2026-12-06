# Wave three, batch 06: new fields from the coverage work

Owner: parallel drafting thread 6. Only this thread edits this file. Rows 6, 16, 26, 36, 46, 56, 66 and 76 of `catalog/coverage/new-ladders.csv` (batch N takes data rows N, N+10, N+20 and so on). Each pull request adds the ladder's row to `catalog/catalog.csv` first, then follows the Ladder Factory loop in `README.md`: draft, independent review, merge as Draft; Safety Gates held for Jordan. Field ladders carry the `who_masters` block (docs/WHO-MASTERS.md).

Status marks: `[ ]` not started · `[~]` claimed (PR open) · `[x]` merged · `[!]` held. Add the PR link and review verdict to the line when you tick it.

## Ladders

1. [x] `information-systems` Information Systems (field; Technology) — merged [#531](https://github.com/First-Rungs/ladders/pull/531), review: PASS WITH FIXES
2. [ ] `complementary-and-integrative-health` Complementary and Integrative Health (field; Health & care; **likely Safety Gate:** hands-on practice, evidence framing)
3. [x] `fisheries-and-aquaculture` Fisheries and Aquaculture (field; Food & farming; **likely Safety Gate:** water, boats and gear) — merged [#533](https://github.com/First-Rungs/ladders/pull/533), review: PASS WITH FIXES
4. [ ] `fermentation-and-brewing` Fermentation and Brewing (field; Food & farming; **likely Safety Gate:** alcohol, adult-age rungs)
5. [ ] `telecommunications` Telecommunications and Low-Voltage Systems (field; Trades & making; **likely Safety Gate:** ladders, heights, power)
6. [ ] `wood-products-manufacturing` Wood Products Manufacturing (field; Trades & making; **likely Safety Gate:** machinery)
7. [ ] `databases-and-data-engineering` Databases and Data Engineering (field; Technology)
8. [ ] `pyrotechnics-and-special-effects` Pyrotechnics and Special Effects (field; Trades & making; **likely Safety Gate:** explosives, licensed adults only)

## Held for Jordan

- **Safety Gate: Fisheries and Aquaculture (draft, field ladder, PR #533), rung 35, hatchery, fish farm and survey crew work. Patterns: Swimming and Aquatics (water), Marine Biology 35 (boats and permitted handling; itself held in wave2-batch-03), Biology 35 and Chemistry 25 (labels and safety data sheets), Fishing and Angling 15 and Culinary Arts 15 (knives).** Should a learner who is a minor help at a hatchery, fish farm or fisheries survey crew without an adult beside them (an adult still on site), once a qualified adult has watched several sessions and signed off? As written: the learner names the hazards, reads chemical labels and safety data sheets, follows the site's safety plan every time (a fastened life jacket on boats, docks and pond banks, a buddy, check in and out, footbaths and gear disinfection), passes the program's water skills check after Swimming and Aquatics rung 20, and stops work to report problems. While a minor: boat work only with a qualified adult skipper, never running a boat or setting or hauling gear from one; never mixing concentrates, applying treatments or anaesthetics, or handling liquid oxygen; electrofishing only by trained adult crew; wading only where the leader judges safe, never alone, never in cold, fast or rising water; knives under the Fishing and Angling rung 15 rule. Deck work on commercial fishing vessels is adult work only (rung 60). Reagent water-test kits only at school or a club under a trained adult (rung 15, as the pending water-test-kit ruling in wave2-batch-03). Options: (a) approve as written; (b) shore, dock and hatchery-floor work only while a minor (no boat work of any kind); (c) as (a), plus a qualified adult beside the minor for any boat or in-water work. Recommendation: (a); it matches the Marine Biology 35 recommendation and the Aquatics and Biology 35 gates, and (b) would stop most survey-crew experience that rungs 40 to 60 build on. (Independent Review agrees with (a).)

## Follow-ups

- Fisheries and Aquaculture: rows in catalog/field-interests.csv, breadth.csv and field-traits.csv, then rebuild who_masters; catalog/careers.csv has no row for 45-1011.00; ICON-MAP row; back-links on Fishing and Angling, Marine Biology, Conservation and Natural Resources, Animal Science and Aquatics; align AFS credential rungs with Fishing and Angling; institutions rows for AFS and its Fish Health Section; align Marine Biology 15's reagent-kit note with the water-test-kit ruling.
- Information Systems: rows in catalog/field-interests.csv and catalog/breadth.csv; regenerate field-traits/career-traits and consider rebuilding who_masters with basis onet-careers (a local run gave Innovation, Intellectual Curiosity, Tolerance for Ambiguity, Adaptability, Initiative as distinctive); ICON-MAP row; institutions rows for IIBA, PeopleCert, ABET if missing.

## Log

- Fisheries and Aquaculture 1.0.0 field merged (PR #533). Rungs 0 to 35 finely stepped, AFS Associate at 70, Auburn MS at 100; who_masters authored; catalog row added. New Safety Gate proposed: rung 35 hatchery, farm and survey crew work.
- Information Systems 1.0.0 field merged (PR #531). Rungs 0 to 100 with finer 5/15/25; bachelor's 70 (ABET, IS2020), CMU MISM at 100; who_masters authored; catalog row added. No Safety Gate.
