# Independent Review: Cleanup C, data refresh (PR #891)

Reviewed Mon 7 Dec 2026 by a reviewer that did not write the change. Branch `cleanup-7dec/data-refresh`.

## Verdict: PASS

## Career gaps rerun
- **Method reproduces 6 Dec.** I ran `tools/career-gaps.mjs` against the tree that first added docs/coverage/career-gaps.md (98996d9b, #784). It gives 213 careers in "No ladder yet", 13 with an unclear fit, and 200 needing an unwritten field ladder in 52 candidates, 5,632,300 openings: the 6 Dec figures exactly.
- **Counts on this branch.** The tool reports 1,016 careers, 82 with no ladder yet, 0 mapping fixes left, 13 with an unclear fit, and 69 needing one of 30 candidates, 210,200 openings a year. These match the PR, docs/coverage/career-gaps.md and the QUEUE preface. The diff makes 21 mapping fixes in `soc-coverage.csv`, as claimed.
- **Mappings spot-checked (12).** Each was checked against the live ladder's own scope and rung text. Every target is a live `size: field` ladder:
  - Funeral Home Managers, Embalmers and Crematory Operators to funeral-service
  - Clergy, Directors of Religious Activities and Education, and Religious Workers, All Other (partial, rightly) to religious-ministry
  - Shoe Machine Operators to leather-and-footwear ("machine work in a program")
  - Stationary Engineers and Boiler Operators, and Wellhead Pumpers, to process-plant-operations (scope names boilers, pumping and compressor stations)
  - Tire Builders to plastics-and-rubber-processing (scope names tire building)
  - Subway and Streetcar Operators to rail-operations
  - Bridge and Lock Tenders to maritime-operations (scope names locks and bridges)

  All fit.
- **G16 to G30 ranking.** These are the tool's top fifteen candidates, in strictly descending order of openings (24,700 down to 3,900). The careers count and openings on each queue line match the tool. G24 is correctly flagged as a new id that needs a catalog row first. The queue lines say "not yet approved by Jordan", as G1 to G15 did when #784 merged.

## AI bands (wave 5 part 2)
I checked 15 jobs across the 8 articles against `catalog/automation-exposure.csv` `overall_band`. Every one matches, including:
- chiropractors (some)
- opticians and ophthalmic lab technicians (some), optometrists (lower)
- probation officers and health education specialists (higher)
- criminal justice teachers (higher)
- police (some), with parking enforcement correctly called higher
- massage, recreational and orthotist and prosthetist roles (lower)

The wording matches earlier articles. Sources are named, not copied.

## Questionnaire
The `field-riasec.csv` change refreshes Food and Beverage Service, which gains 35-3011.00, with small score moves. The Human Resources line is unchanged in value. The check and questionnaire tests pass.

## Voice
Plain and formal. No "kid"/"kids", no Patrol Family wording.
