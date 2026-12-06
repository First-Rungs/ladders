# Review: Goalball 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #757, branch `skills-wave/goalball`, skills wave batch 06, line 3.

**Verdict: PASS WITH FIXES** (merges as Draft; the new contact gate and the eyeshades court gate stay held for Jordan in ops/FOR-JORDAN.md and ops/skills-wave/batch-06.md, as in batch precedent)

## Checks
1. **Build and tests.** `origin/main` merged into the branch with a normal merge (catalog and ops conflicts were rows already on main from #749 and #747; main's side kept, so the PR now adds only the ladder). `node tools/check.mjs` passes locally; the GitHub `checks` run is the record and must be green before landing.
2. **Format.** Four named rungs, 18 can-dos (4, 4, 5, 5), Head, Hands and Heart on every rung, IDs by rung order, every can-do starts with "Can" and is yes/no observable. Required headings and three or more kinds of ways to learn on every rung.
3. **Counts toward.** Fitness and Strength Training rung 10, as `ops/skills-wave/GAPS.md` allows until a Paralympic and adaptive sport field exists. Every rung-10 can-do is covered across the ladder: parts of fitness (3-head-1), the talk test, balance and slow stretching (3-hands-2), steady effort (4-hands-1), pain that means stop (1-heart-1), choosing to be active and inviting someone (4-heart-2). Accurate.
4. **Can-do quality.** Observable and specific: finding a position by the tactile lines, tracking a rolled ball by ear, a full-length block and recovery, shifting as a line of three, throwing on time to a named target, a full match without fading.
5. **Accuracy against IBSA and USABA.** IBSA Goalball Rules and Regulations 2025 (goalball.sport; read through the fetch tool, the direct download was unreachable): eyeshades worn for the whole half and taken off only as the officials allow (rule 6); ball of 1.250 kg with two bells (rule 4.1); the ball must touch the floor by the high-ball line and in the neutral area (rules 24 and 25); penalties include high ball, long ball, eyeshades, ten seconds and noise, followed by a penalty throw defended by one player. The USOPC overview (opened by curl) supports the three defending positions, the ten-second throw, the common penalties, eyeshades that block all vision, elbow and knee pads, tactile lines and silence during play, and USABA as the route to clubs. The Youth Sport Trust card (opened) supports play by anyone in eyeshades, removing the time limit for beginners and a lightweight ball. Rules are pointed to, never restated. IBSA does not itself require pads (it limits their size); the gate's pad requirement follows the USOPC equipment list and is stricter, which is acceptable.
6. **Language about disability.** "Players who are blind or have low vision", "blind, with low vision or sighted", "sighted or not": the terms USABA and the IPC use. No deficit framing. The eye-doctor question is a parent note and no health information is recorded.
7. **Voice.** "The learner" throughout; no "kid"/"kids"; no ages, percentages, hype or borrowed idiom.
8. **Originality.** Seven-word-run comparison against the USOPC overview and the Youth Sport Trust card: none shared.
9. **Links.** All URLs curled: 200, except `cdc.gov/heads-up` (403, bot block; the same URL is cited by live sport ladders), marked unverified.
10. **Icon.** `icon: fitness-and-strength` until Brand draws a goalball icon; the icon exists.
11. **Safety.** Every entry has a tier: six contact gates, one eyeshades-on-court gate, one parent note. The contact gate follows the coach-run contact pattern (Water Polo, Goalkeeping) with the CDC HEADS UP rule, but its goalball lines (slow and lighter balls first, pads, nobody on court during throws, moving in eyeshades) are new, so it is held, as the draft says.

## Fixes made
- Book author spelled as published: Chrös McDougall (the Open Library record drops the umlaut).
- Batch file line 3 marked merged with this review.

## Held for Jordan
The contact and eyeshades gates (ops/FOR-JORDAN.md).

## Follow-ups (consolidation pass)
- `feeds` back-link on Fitness and Strength Training; ICON-MAP row `goalball,fitness-and-strength`; a goalball icon later.
- Re-point `counts_toward` when a Paralympic and adaptive sport field ladder exists.
- Consider citing the IBSA Goalball Rules and Regulations as the published rules the head can-dos point to.
