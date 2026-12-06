# Independent review: Safety Gate tiers (branch safety/gate-tiers)

Reviewer: a separate reviewer subagent that did not draft the change. Verdict: **PASS WITH FIXES**. All fixes below are made on the branch.

- Code: every place outside `site/app/` that decides whether a can-do is gated now ignores `tier: note` (site build, Climb Card, quickstart example, climb-card example tool, the reference check in `tests/mentor-check.test.mjs`, MENTOR-CHECKS section 8). `site/app/` is handled in the app's own PR.
- YAML: every rung file parses; every safety entry has exactly `can_do`, `why` and `tier`.
- Safety, fixed: the Electrical Engineering, Electronics, Electrical Trade and Plumbing rung 45 gates sat only on Head can-dos, so the hands-on can-do on each now carries its own gate. Rungs whose title or text says they are a Safety Gate keep all their original entries as gates. Ten downgrades with residual physical or in-person risk were raised back to gates (audio-production-40-hands-1, industrial-design-15-hands-1, game-development-20-hands-2, psychology-25-hands-1, marketing-25-hands-1, food-and-nutrition-2-hands-1, food-and-nutrition-4-hands-1, first-aid-2-hands-2, bmx-riding-3-hands-3, bmx-riding-4-hands-1).
- Wording, fixed: parent notes no longer open with "Safety Gate".
- Left as is: four rungs list the same can-do twice in `safety` (present before this change); rung Safety prose for removed entries stays as plain safety text.
