# Review: Open-Water Swimming 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #754, branch `skills-wave/open-water-swimming`, skills wave batch 06, line 1.

**Verdict: PASS WITH FIXES** (merges as Draft; the open-water gate stays held for Jordan in ops/FOR-JORDAN.md and ops/skills-wave/batch-06.md, as in batch precedent)

## Checks
1. **Build and tests.** `origin/main` (with the batch 06 catalog rows, #749) merged into the branch with a normal merge. `node tools/check.mjs` passes locally; the GitHub `checks` run (npm test, check, build) is the record and must be green before landing.
2. **Format.** Four named rungs, 19 can-dos (5, 5, 5, 4), Head, Hands and Heart on every rung, IDs by rung order, every can-do starts with "Can" and is yes/no observable. Required headings and three or more kinds of ways to learn on every rung.
3. **Counts toward.** Aquatics rung 20 is fully met: sizing up a swim spot (1-head-2), resting by treading and floating (1-hands-2), the buddy system (1-heart-1), and the deep-water swim test through the Swimming Deep-Water Swimmer entry prerequisite. Same reading as Water Polo, Snorkeling and Multisport. Aquatics 30 not claimed; the top rung points to it as next.
4. **Can-do quality.** Concrete and observable (sighting without stopping, buoy turns both ways, response to the emergency signal, drafting and passing without contact). Step sizes are even, from a first guarded loop to a guarded race.
5. **Accuracy.** USA Swimming's "Safety management for open water workouts" PDF (opened by curl) supports every claim the ladder makes of it: water quality and temperature checks, wetsuits by temperature, boat traffic, "when in doubt, don't swim", course boundaries and buoy courses, safety staff on paddleboards or kayaks able to reach a swimmer quickly, an emergency signal to swim to shore, and a head count in and out. Lightning is **not** in that PDF: the draft's ladder sources do not claim it, but the batch file attributed it to USA Swimming (fixed). Swim England's outdoor-swimming safety page (opened) supports the bright hat, tow float, entering slowly against cold-water shock, swimming parallel to the shore, never alone and beginners under lifeguards. Temperature limits and race rules are pointed to, never restated.
6. **Voice.** "The learner" throughout; no "kid"/"kids" outside a Red Cross URL; no ages, percentages, hype or borrowed idiom.
7. **Originality.** Seven-word-run comparison against the USA Swimming PDF (none shared) and the Swim England safety page (only the page's own title, used as a citation).
8. **Links.** All URLs curled: 200.
9. **Icon.** `icon: swimming`, as Aquatics and Water Polo.
10. **Safety, gate by gate against the source gates on main.** Every entry has `tier: gate`.
    - *Water Polo deep-water gate:* lifeguard on duty or a coach holding a current lifeguard or water safety certificate the program accepts, head count and buddy checks, a tired or cold swimmer out at once, "Passing a swim test does not mean ... without supervision": carried over in the same words (swimming for playing).
    - *Multisport open-water rule:* guarded area, never alone, never the learner's own plan: carried over. **One loosening:** Multisport says "a guarded area with a lifeguard on duty and a qualified adult in charge"; this draft also allows "safety staff on kayaks, paddleboards or boats" in place of lifeguards, and allows a guarded swim area with no one on the water. That mix is new and is why the gate is held (option (b) in the question).
    - *Swimming head-first entry rule:* reused and made stricter (never dive into open water at all; wade in or start in the water).
    - *Artistic Swimming breath-holding line:* the draft dropped "no hyperventilating"; restored (fixed). That gate is itself still held with PR #728.
    - *New lines:* lightning clears the water; bright cap and tow float; the daily go/no-go decision from USA Swimming's plan.

## Fixes made
- Breath-holding line on every gate now matches the Artistic Swimming source: no hyperventilating, no breath-holding games, no underwater distance swims, one breath for each time under.
- ops/FOR-JORDAN.md and ops/skills-wave/batch-06.md no longer say the gate is "built only from approved gates": the breath line is still held (#728) and the lightning and safety-craft lines are new. Lightning no longer attributed to USA Swimming. Added the reviewer note below to the question.
- Batch file line 1 marked merged with this review.

## Held for Jordan
The open-water gate (ops/FOR-JORDAN.md). Reviewer note for the question: USA Swimming's plan says supervising from shore "is not a replacement for in the water safety", which supports option (b) for training sessions.

## Follow-ups (consolidation pass)
- `feeds` back-links on Aquatics, Multisport (triathlon) and Lifeguarding; ICON-MAP row `open-water-swimming,swimming`.
