# Review: Messaging follow-up (skill ladders as steps, not tasters)

Reviewed by the Independent Review subagent (did not write the change). Pull request #709, branch `site/messaging-followup`. Jordan approved this follow-up himself on 6 Dec 2026, 3:49 AM.

**Verdict: PASS WITH FIXES.** Wording only. Eleven "taster" lines on nine ladders now describe a skill ladder as a step toward a field, two catalog notes and the PUSH.md repository description follow the ruled purpose (brand/VOICE.md, "The purpose"). No can-do, rung or ID changed.

## Checks
1. **Accuracy against `counts_toward`.** Every field ladder and rung named in the new lines exists and matches the ladder's own data:
   - Citizenship: Civics and Government rung 30 (field). Matches.
   - Oral Health: Dentistry rung 20 (field). Matches.
   - Robot Building: Robotics 30 and Electronics 25, both field ladders. The line names both. Matches.
   - Machine Learning: Artificial Intelligence 40 (and Data Science 30); "the machine learning strand of the Artificial Intelligence field ladder" is right.
   - Finance and Investing (field): the line about Saving and Investing says it counts toward Personal Finance; its data says Personal Finance rung 30. Matches.
   - Home Repairs (Carpentry 15, Family Life 5), Magic Tricks (Theater Acting 10, Public Speaking 10), Welding Basics (Welding 35), Rock Climbing Basics (Climbing 30): the new lines name the craft, not a rung, and are true. Welding Basics' "foundations of welding" is also true in the defined sense: rung 35 is in the Foundations zone.
   - Catalog notes: Machine Learning and Oral Health notes now say "skill ladder"; their `counts_toward` columns are unchanged.
2. **Voice.** Plain and declarative; no hype, no "kid(s)", no Patrol Family words, no sampling phrases. `npm run check` passes (509 ladders), including the taster and sampling rules.
3. **Can-dos and versions.** Only `version`, `summary`, `why_it_matters` and `scope` changed in the YAML; no rung file touched. Each ladder is 1.0.0 to 1.0.1, a patch, with a dated CHANGELOG entry saying no can-do changed. Both CHANGELOG heading styles ("(6 Dec 2026)" and "— 6 Dec 2026") are already in use.
4. **Remaining "taste" words** (`rowing` summary "a first taste of club rowing", `stop-motion-animation` "a first taste" of lip-sync, `accounting` rung 60) describe an activity inside a rung, not the ladder as a sample. Left as they are.

## Fixes made (one commit)
- Finance and Investing scope: "covers the learner's own saving" now reads "covers the learner's own saving and investing", since that ladder covers both.
- ops/LOG.md: the line said "held for Jordan" and "needs review"; it now records Jordan's approval and this review.

## Tests, and the drafter's 12 local failures
- `npm run check`: passes. `node site/build.mjs`: builds 509 ladders and 4028 rung pages. CI `checks`: green.
- `npm test` locally: 209 pass, 12 fail, the same count the drafter saw. All 12 are tests that run `site/build.mjs` in a child process (app-build, contributions, controls, design-system, first-job, institutions, mentor-guide, social, videos). Each failed with `signal: 'SIGKILL'`: the build was killed for lack of memory while several jobs shared this machine. A standalone build was killed the same way (exit 137) three times, then passed once memory freed. No test fails on its assertions. The failures come from the machine, not this change, and do not matter for merging.
