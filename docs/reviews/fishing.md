# Review: Fishing 1.0.0 (skill ladder, new draft)

Independent Review (did not write the draft). Pull request #244, branch `parallel-01/fishing`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 fail), `npm run check` (all pass) and `node site/build.mjs` pass before and after fixes. The branch touches only the allowed paths: `ladders/fishing/`, `docs/dossiers/fishing.md`, `ops/parallel-200/batch-01.md`, and now `docs/reviews/fishing.md`.
2. **Format.** Authored skill ladder, five rungs, six can-dos per rung with head, hands and heart, IDs in pattern, "Can ..." throughout, mentor checks matching the body list, a prerequisites and next chain ending at Fishing and Angling 25, safety on every rung, three or more kinds of ways to learn, and the required body headings.
3. **Sources opened in review (5 WebFetch; curl to outside hosts is refused by this session's proxy).**
   - Scouting America, Fishing merit badge: safety, including explaining how to remove a barbed hook lodged in someone's arm; two types of outfit and their parts and care; use of two types of equipment; five named knots (improved clinch among them); five lures and five baits; Leave No Trace, the Outdoor Code and catch and release; local regulations; sportsmanship; catching and identifying one fish; cleaning and cooking a fish where rules and health allow. No ages. Used for topics only.
   - Take Me Fishing (RBFF), how to boat and fish: offers a state lookup of licenses, laws and regulations. It does not say licenses and rules come first; the source note said so and is fixed.
   - Take Me Fishing (RBFF), how to fish: page titles include setting the hook, reeling in, releasing a fish, live bait and lures. No knots, spincast, spinning or unhooking page. The ladder cites titles only; the source note now lists them accurately.
   - Texas Parks and Wildlife, fishing for beginners: license, the Outdoor Annual rules, gear assembly, safe casting and cleaning and storing a catch, as cited. It states a license age; that is on the linked page only, and no age appears in rung text.
4. **Links.** The four pages above answered. The Red Cross YouTube channel and First Aid online course are reused unchanged from the live, reviewed Fishing and Angling ladder and were not reopened. No link was status-checked by script: left to the nightly link check.
5. **Originality.** No text from Scouting America, RBFF or Texas Parks and Wildlife is carried over beyond the badge name, knot names and page titles. The merit badge name appears only as a cited credential.
6. **Voice.** "The learner" throughout (review changed "a child" in `fishing-1-head-2`); no "kid", ages, percentages, points, Patrol Family words, hype or dates in new text.
7. **Automation check.** `fishing-5-head-2` asks the learner to check a fish identification app's answer against the agency guide. Sound.
8. **Icon.** Shares `icons/fishing-and-angling.svg` (present); fits as the field's natural first step.

## Points checked hardest
- **Mapping to Fishing and Angling 0 to 20 (fixed).** Every one of the 28 parent can-dos maps one to one, as the dossier says, and each is met. But the draft met them by copying: 24 of 30 can-dos were the parent's sentences with a word or two added ("spincast or spinning", "such as an improved clinch knot"), and the rung 3 summary was the parent rung 10 summary. Review rewrote all 30 can-dos and mentor checks in fishing terms, keeping IDs: push-button spincast reel versus open spinning reel, a worm under a bobber, a tackle box sorted into hooks, lures and baits, length, daily-limit and season rules in the agency summary or app, unhooking a small fish with a tool, a panfish cleaned under the gate, checking the drag, and carrying home line others left. Each still meets its parent can-do (rechecked one by one; "gently" restored at `fishing-3-hands-3`). Only the life jacket line and the knife gate keep the parent's approved safety wording. The top stays at 20: rung 25 needs boat and ice fishing with an adult.
- **Hook removal (fixed).** The draft never let the learner take a hook out of a fish, while rung 4 called itself "the gate to handling hooks", which read as forbidding ordinary unhooking. Now: at rungs 1 and 2 the adult takes the hook out; `fishing-3-hands-3` has the learner unhook a small fish with pliers or a hook remover with the adult close by (outcome only, no technique), with a safety line sending deeply hooked or spiny fish to the adult; `fishing-4-head-1` asks the learner to explain the difference between unhooking a fish and a hook in a person's skin, which the learner never removes; `fishing-5-hands-2` unhooks on the learner's own set-up. The rung 4 safety text now calls a hook in skin first aid for an adult or a doctor.
- **Merit badge crosswalk at rung 5 (fixed).** The badge's hook requirement is about a hook lodged in someone's arm, not a fish. The ladder deliberately does not teach it, so the crosswalk note and the rung 5 Credentials now say so, and say the badge covers most of rung 5 while a mentor adds the five-fish identification and the rung 4 gate sign-off. The rung 5 Evidence line matches. Still a proposal.
- **Improved clinch knot (fixed).** Now "such as an improved clinch knot or another the instructor chooses"; rung 5 names two knots by purpose only.
- **Minors' rules.** `fishing-2-head-2` says rules differ for minors from state to state; the scope says the same; no ages anywhere in rung text.
- **Safety.** Never-alone, adult-within-reach, life jacket on a dock, a boat or near deep water, and the water rescue pattern on every rung; the Safety Gate on `fishing-4-hands-2` matches the Culinary Arts 15 form and the Fishing and Angling 15 gate; rung 5 refers back to it and adds the parent's adult check of hooks, knots and gear. No casting, unhooking, cleaning or first aid technique is described.

## Findings, ranked
1. Can-dos copied from the parent with words swapped (24 of 30); rung 3 summary copied. Fixed (rewritten in fishing terms, IDs stable, mapping rechecked).
2. Unhooking a fish missing, and rung 4 wording implied hooks were off limits until the gate. Fixed.
3. Crosswalk note did not say the badge's hook requirement is about a person's arm and is not a can-do here. Fixed.
4. Take Me Fishing source notes overstated the pages ("licenses and rules come first"). Fixed.
5. "A child" in `fishing-1-head-2`. Fixed ("the learner").
6. Improved clinch knot could read as required. Fixed.
7. Red Cross links reused from the parent not reopened, and no link status-checked by script: unverified, not blocking.

The ladder is now a fishing-specific first taster that fully meets Fishing and Angling 20 in its own words.
