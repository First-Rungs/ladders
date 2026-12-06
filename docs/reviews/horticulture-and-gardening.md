# Review: Horticulture and Gardening 1.0.0 (field ladder, new draft)

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the draft). Pull request #66, branch `ladder/horticulture-and-gardening`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (42 pass, 0 fail), `node tools/check.mjs` (all ladders pass), `node site/build.mjs` and `npm run calibration` (0 drift; nothing new explained or flagged for this ladder) all pass, before and after fixes.
2. **Format.** Twelve rungs (every multiple of 10 plus a Safety Gate at 35), 61 can-dos, 4 to 6 per rung, head, hands and heart on every rung. IDs follow `horticulture-and-gardening-<rung>-<facet>-<n>` (plain id; no skill ladder holds the name). New ladder, so 1.0.0 is right and there are no base-branch IDs to protect. Every can-do starts with "Can" and has a mentor check. No ages, percentages, points, "children" or borrowed brand words in rung text; no kid data. Founding maintainer credit matches the other ladders. No conflict markers.
3. **Icon.** `icons/horticulture-and-gardening.svg`: seedling in a pot, ink pot, green seedling as the one accent, 48 grid, 2.25 stroke, title set, mapped in `brand/ICON-MAP.csv`. Rendered at 64 and 24 px beside Food & farming (wheat stalk), Biology and Nutrition: reads clearly and is not confusable. Passes `brand/ICONS.md`.
4. **Links.** curl returned 200 for O*NET APH and CH, EPA WPS FAQ, EPA label page, both FFA CDE pages, the PSA online course, The Market Gardener, RHS Level 3 and eCFR. Texas 4-H and Oklahoma State return 403 to curl; Oklahoma State opened through the fetch tool. The EPA WPS URL's capital "Epa.gov" was normalised to `www.epa.gov`.
5. **Sources spot-checked.**
   - RHS MHort: a Level 6 award, "degree-level equivalent", about four years of work with a year supervising, a Level 3 qualification, eight units over three years, a dissertation, professional practice exams and a viva. Matches the ladder's description.
   - ASHS APH (O*NET 8943-A): for people short of the work experience full certification needs, exam-based. Matches.
   - Oklahoma FFA Nursery/Landscape CDE: general knowledge exam, plant, pest and equipment identification, garden plan and pruning practicums. Matches.
   - Virginia Tech and Utah State Master Gardener: 50+ hours of training (VT) or 13 to 14 weeks of college-level classes (USU), then 40 to 50 volunteer hours before certification; topics include diagnosis, pesticides and IPM. Matches. Neither page states a minimum age.
   - DOL Fact Sheet #40: hired youth under the farm minimum age may not run tractors over 20 PTO hp, non-walking rotary tillers, hay mowers or power saws including chainsaws, or handle chemicals labelled Danger, Poison or Warning; exemptions for parents' farms and for 4-H or vocational training certificates. Matches, and the walk-behind tiller is not on the list.
   - 29 CFR 570.33(e): in non-farm jobs, younger teens may not operate any power-driven machinery, including lawn mowers, trimmers, cutters, weed-eaters and edgers. The draft did not mention this; see finding 1.
6. **Originality.** Can-dos and page text are First Rungs' own wording; no merit badge, Junior Master Gardener, FFA, RHS or Wisconsin outcome text is reused beyond short common phrases.
7. **Automation check.** Sound: rung 80 directs climate controllers, timers and plant ID apps and checks them against the plants; rung 100 judges yield models, disease forecasts, robotic weeders and AI diagnosis against field evidence.

## Points checked hardest
- **Safety Gate at 35.** Walk-behind tiller or mower, pruners, loppers and pruning saw, watched several times by a mentor or qualified adult before solo use; jams cleared with the engine off and the spark plug wire or battery removed; product labels read for signal word, protective gear and days before harvest. Riding mowers, chainsaws, chippers and tractors are outside the gate (35) and chainsaws, tree climbing and tall ladders are for trained adults (50); nothing later implies a kid on that equipment. Framed well in `ops/FOR-JORDAN.md` with three options and a recommendation. Reviewer agrees with (a).
- **Youth labour rules (fixed).** The farm-side wording was accurate but vague ("under the legal limit from many farm machines") and the stricter non-farm rule was missing, which matters because a teen's first paid gardening job is usually a landscaping crew or garden center, where hired younger teens may not run any power mower or trimmer at all. Now named on rung 35 and rung 80, in the FOR-JORDAN entry and in the dossier, with 29 CFR 570.33 added as a source. No ages in the rung text.
- **Pesticide wording.** "The label is the law" taught at 35; kids never handle restricted use pesticides or products labelled Danger or Warning; Caution products only by or with an adult hands-on (30 is stricter: adults apply); WPS handlers are trained adults except on the learner's immediate family's operation (70); restricted use pesticides only by or under a certified applicator (35, 70, 80, 90); applicator certification noted as adults only. Accurate against EPA's label page, the WPS FAQ and the certification standards.
- **Extension Master Gardener at 60.** Placement holds as a knowledge-and-teaching equivalent: a college-level short course plus dozens of hours answering the public from research-based sources, beside an FFA national CDE team and the rung's "answer gardeners' questions from Extension sources" can-do. Most programs enroll adults, and the draft already says so in the crosswalk note ("a teen may show the same rung through other evidence") and on the rung page ("where the program accepts the learner"). That is the right framing; no change.
- **RHS MHort at 90.** Confirmed Level 6, degree-level, with years of supervised work: sits correctly below a thesis master's at 100 and beside ASHS Certified Horticulturist.
- **Rung 80, commercial season.** A bachelor's-depth grower who has planned and run one season of a small market garden, orchard or greenhouse with a produce safety plan; the degree alone is explicitly not enough. Reachable by a capable grower in their early twenties; sits sensibly under 100's several seasons plus original research. Sound.

## Findings, ranked
1. **Non-farm youth labour rule missing; farm rule vague (fixed).** Rungs 35 and 80, FOR-JORDAN entry, dossier; eCFR source added to ladder.yaml.
2. **EPA WPS URL capitalised host (fixed).** ladder.yaml and dossier.
3. **Texas 4-H Junior Master Gardener page not re-checked (minor).** 403 to curl from this run; the drafter also logged a 403. Nightly link check will cover it.

## Fixes made
- `ladders/horticulture-and-gardening/rungs/035.md`, `080.md`: youth labour wording (front matter and Safety section).
- `ladders/horticulture-and-gardening/ladder.yaml`: 29 CFR 570.33 source; EPA URL host.
- `docs/dossiers/horticulture-and-gardening.md`: non-farm rule and source; EPA URL host.
- `ops/FOR-JORDAN.md`: paid-work sentence and reviewer agreement added to the Horticulture entry (all entries kept).
- `ops/LOG.md`, `ops/QUEUE.md`: review pending replaced with this verdict.

## Ready to merge
Yes, as a Draft. The rung 35 Safety Gate waits on Jordan in `ops/FOR-JORDAN.md`; as with the other ladders, gates are ratified with the ladder and do not block merging a draft.
