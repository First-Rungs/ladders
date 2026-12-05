# Review: Kayaking 1.0.0 (skill ladder, new draft)

Independent Review (did not write the draft). Pull request #199, branch `parallel-01/kayaking`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 fail), `npm run check` (all pass) and `node site/build.mjs` pass before and after fixes. The branch touches only the allowed paths: `ladders/kayaking/`, `docs/dossiers/kayaking.md`, `icons/kayaking.svg`, `ops/parallel-200/batch-01.md`, and now `docs/reviews/kayaking.md`.
2. **Format.** Authored skill ladder, four rungs, 5 or 6 can-dos per rung with head, hands and heart, IDs in pattern, "Can ..." throughout, mentor checks matching the body list, a prerequisites and next chain (Swimming Water Competent before rung 2, Deep-Water Swimmer before rung 3, Paddlesports 25 next), safety on every rung, three or more kinds of ways to learn, and the required body headings.
3. **Sources opened in review (4 calls: 3 WebFetch, 1 WebSearch; curl to outside hosts is refused by this session's proxy).**
   - ACA Level 1 Introduction to Kayaking skills course (ACA's own PDF): flat water protected from wind, waves and outside traffic, within swimming distance of shore; no prior paddling experience; the outline says spray skirts are not appropriate for Level 1; topics are preparing to depart, launching and boat handling with communication signals, rescue principles and boat-based rescues, and technical knowledge; followed by Level 2 Essentials of Kayak Touring, Level 2 Essentials of River Kayaking and Level 2 Sit-On-Top Surf Kayaking.
   - ACA Level 2 Essentials of Kayak Touring skills course (ACA's own PDF, found by search): name confirmed; protected water within a short distance of shore; no prior paddling experience required, so "sets its own entry requirements" is accurate; skirted and unskirted kayaks, with skirt exits taught there.
   - Scouting America Kayaking merit badge: safety equipment including a throw bag, a capsize and exit, re-entry with a buddy boat and a kayak-over-kayak rescue, and a list of forward, reverse, sweep, draw and stern strokes. Used for topics only.
4. **Links.** The ACA Level 1 and Level 2 PDFs and the merit badge page were opened. The USCG life jacket page, ACA certified instructor policies, Red Cross swim lessons and YouTube channel and the Scouting America swimmer test are reused unchanged from the live, reviewed Paddlesports and Canoeing ladders and were not reopened. No link was status-checked by script: left to the nightly link check.
5. **Originality.** Rung text is in First Rungs' own words. The ACA outlines are lists of topics and skills; no list or sentence was carried over beyond course names and common stroke names. The merit badge name appears only as a cited credential.
6. **Voice.** "The learner" throughout; no "kid" (only inside a Red Cross URL), ages, percentages, points, Patrol Family words, hype or dates in new text.
7. **Automation check.** Sound; the dossier's note holds.
8. **Icon.** Own `icons/kayaking.svg`, redrawn in review (see findings); rendered at 64 and 24 px and compared with `paddlesports`.

## Points checked hardest
- **ACA Level 2 Essentials of Kayak Touring (fixed, now verified).** The draft cited an event listing. The ACA's own skills course PDF was found and opened; the source now points there. It stays a "Ready for" line only, consistent with Paddlesports placing Level 2 touring at rung 30. (The ACA hosts it at a `wp-content` address; no `download/` address for this outline turned up in search.)
- **Spray skirt and wet exit (fixed).** No can-do names either; confirmed against the ACA Level 1 outline. But rung 4's Safety Gate said a spray skirt and wet exit are "practised only in a course", which implies they belong to this rung, while its credential is ACA Level 1, where skirts are not appropriate. Rungs 3 and 4 now say spray skirts are not part of the rung and leaving a kayak with a skirt fastened is learned only in a later certified course. The rung 3 guided capsize drill (no skirt) covers the merit badge's capsize and exit.
- **Edging as outcome only (fixed).** The draft explained how to edge ("tilting it with the hips while the upper body stays upright") and the Not yet line contrasted body lean with boat tilt: both teach technique. Now the can-do asks for "holding the kayak on edge through a turn as the instructor teaches", and Not yet says "cannot yet ... hold the kayak on edge through a turn". Rung 2's grip text ("blades square to each other ... right blade face forward") was also technique, and wrong for feathered paddles; it now reads "the right way up and the right way round, as the instructor shows".
- **Paddlesports 10 and 20 with a solo kayak (fixed).** Paddlesports 10 names "a tandem canoe or a kayak", so the boat is fine, but its partner can-do (paddle in step, call signals, share the work) and its standing-up item had no match until rung 4. The dossier also said kayaks are not paddled in tandem, which is wrong. Now rung 2 replaces the water-bottle pass with paddling beside a partner, keeping pace and calling signals (`kayaking-2-hands-3`), and adds never standing in a floating kayak (`kayaking-2-hands-1`). Paddlesports 20 asks for steering strokes "solo and with a partner": rung 4 now has a steering stroke at the stern and allows a tandem kayak where the program uses one, alongside paddling beside a partner. Every Paddlesports 15 and 20 can-do is met; the top stays at 20 (25 needs rowing, a written trip plan, right-of-way and a group day trip).
- **Not the Canoeing ladder with words swapped (fixed in part, accepted in part).** Shared wording stays on purpose where the pattern is approved (area rules, safety rules, deep-water float, capsize drill, capsize decisions, rescue order, rescue bag, cold partner), as in the Canoeing review. Kayak value now: sit-on-top versus sit-inside (rungs 1 and 3), drip ring and foot braces, a light kayak in wind, double-bladed paddle, keeping the bow from swinging on the straight (rung 3), edge, stern steering, tandem kayak option and getting back onto a sit-on-top or into an emptied sit-inside kayak (rung 4).
- **Icon at 24 px (fixed).** The draft's thin lens hull and stick paddle with tiny end bars read as a stick across a line. Redrawn: a fuller hull, a long green paddle with a leaf-shaped blade at each end so the double blade reads at 24 px, and one faint wave. Distinct from the Paddlesports canoe with a single blade.

## Findings, ranked
1. Edging and paddle grip taught as technique. Fixed.
2. Spray skirt and wet exit implied at rung 4 against ACA Level 1. Fixed.
3. Paddlesports 10 partner and standing items unmet below rung 4; dossier's "no tandem kayak" claim. Fixed.
4. Rung 4 lacked a steering stroke and kayak-specific re-entry. Fixed.
5. Rung 2 safety lines attached to the wrong can-dos (launching text on the weather can-do). Fixed.
6. Icon hard to read at 24 px. Fixed (redrawn).
7. ACA Level 2 Essentials of Kayak Touring cited from an event listing. Fixed (ACA's own outline PDF).
8. Ways-to-learn links reused from Paddlesports and Canoeing not script-checked (curl refused): unverified, not blocking.

The ladder is a sound kayak-specific taster that fully meets Paddlesports 20 and reads as its own path, not the Canoeing ladder renamed.
