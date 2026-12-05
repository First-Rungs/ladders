# Review: Rock Climbing Basics 1.0.0 (skill ladder)

Written by the Independent Review (did not write the draft), on branch `parallel-02/rock-climbing-basics`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 failures), `npm run check` (all checks pass) and `node site/build.mjs` pass, before and after fixes. `git diff --name-only origin/main...HEAD` shows only `ladders/rock-climbing-basics/`, `docs/dossiers/rock-climbing-basics.md` and this review.
2. **Format.** Five named rungs, 24 can-dos (4, 5, 6, 4, 5), head, hands and heart on every rung. IDs use the rung order (`rock-climbing-basics-4-hands-1`). Every can-do starts with "Can", is yes/no observable and has a mentor check; each page has Summary, What it looks like, Evidence, Not yet, mentor checks, safety, credentials and three or more kinds of ways to learn. Version 1.0.0 draft.
3. **Icon.** `icon: climbing` shares the live Climbing field ladder's icon. Right under brand/ICONS.md: this skill is the field's natural first step and the climbing wall with the green top rope fits it. No new SVG.
4. **Sources.** Reopened this pass (5 fetches): REI Indoor (Gym) Climbing Basics (gym provides or rents gear; belayer may be trained staff, a friend with belay certification, or an auto-belay), REI How to Get Started Bouldering (spotters protect head and shoulders rather than catch; crash pads; V-Scale), REI Gym to Crag (a certified guide or qualified instructor for first outdoor days; never borrow safety gear of unknown history; the Access Fund pledge), CWA Industry Practices contents page (4.06 facility orientation, 4.08 top-rope belaying test, 4.10 auto-belay orientation, 4.11 bouldering orientation for novices, 6.10 minors and adult supervision; the document is sold), and the Scouting America climbing safety moment ("Climb On Safely is Scouting America's procedure"; qualified instructors, a supervising adult, someone trained in first aid and CPR, fitted helmets). All say what the ladder uses them for. Every other URL (merit badge page, CWA CWI standard PDF, AMGA CWI and SPI pages, Access Fund pact, USA Climbing regions, Climbing magazine skills, Movement for Climbers and REI channels, Mountain Project, cwapro.org) is already cited on the live Climbing ladder, so it counts as previously checked.
5. **Originality.** Can-dos and pages are First Rungs' own words. Merit badge, CWA, AMGA, REI and Access Fund material appears only as topics. Rungs 4 and 5 reuse First Rungs' own Climbing 25 and 30 wording closely, on purpose, so the skill and field ladders say the same thing; that is our own CC BY text, not copying.

## Points checked hardest
- **counts_toward climbing 30: confirmed, can-do by can-do against `ladders/climbing/rungs/030.md`.** Head 1 (grades, three styles) = rung 5 head 1. Head 2 (crag and weather hazards; wait, move or leave) = rung 5 head 2, plus "an unstable base". Hands 1 (inspect, coil, store a rope; when to retire rope, harness, sling) = rung 5 hands 1, plus borrowed gear of unknown history. Hands 2 (climb, be lowered and rappel outdoors on instructor-built systems, helmet on) = rung 5 hands 2, with a certified instructor. Heart 1 (Leave No Trace and Climber's Pact at the crag) = rung 5 heart 1, with the same trails, durable ground, pack-out and tick-mark points. Climbing 30's prerequisites (Climbing 25 and First Aid at Everyday First Aid) are met by rung 4 and rung 5's First Aid prerequisite. Climbing 35 (lead) is not met, so 30 is the right target.
- **The outdoor rappel: keep.** Climbing 30 asks for it, and its own safety text treats it exactly as this draft does: instructor-built, checked and supervised, in a qualified group. Scouting America's safety moment covers rappelling under the same procedure. The learner builds nothing and never rappels without the instructor running the system; no procedure is described. Dropping it would only push the top to Climbing 25 without lowering the risk of anything the learner does.
- **Belay gate: the approved pattern, slightly tightened, not "without change".** Against `ladders/climbing/rungs/025.md` and the Climbing entry in ops/FOR-JORDAN.md, rung 4's can-dos match Climbing 25 (head 1 adds "lowering too fast"). The safety text differs in two ways: the backup stays "until the gym or program clears the learner to belay alone" (live 25 says "as the gym or program requires"; the FOR-JORDAN entry says "while a minor or new", which the draft's wording matches more closely), and one line is added ("never belays without a passed check, and never climbs on a rope held by someone who has not passed one"). Both are stricter and sound. The gate text and dossier now describe it as the Climbing 25 pattern with those additions.
- **Low rungs: concrete and welcoming.** Rung 1 is a first or second gym visit with staff handling every harness and rope; rung 2 is regular gym climbing on staff, cleared or auto-belay; rung 3 builds the tie-in and partner-check habit with a trained adult checking the knot; real steps between each. Spotting at rung 3 is learned from an instructor on low problems only. No knot, belay, anchor or rappel steps are taught anywhere; "usually a figure-eight follow-through" names the knot without teaching it, as Climbing 20 does.
- **Rung 5 supervision.** The draft's parenthesis tied the supervising adult and the first aid and CPR person to the Scouting example only. Now they apply to every group, and the minor line from the Climbing ruling's recommendation (b) is written in.

## Findings, ranked
1. **Rung 5 safety: supervising adult and first aid/CPR person read as Scouting-only; no qualified-adult line for minors outdoors (fixed).** Both now apply to every outdoor group, with "qualified adult" defined as in the Climbing review.
2. **"Climb On Safely" not clearly attributed (fixed).** Rungs 4 and 5 now say "Scouting America's Climb On Safely", so it is not read as a First Rungs procedure.
3. **Date in a source title (fixed).** "(April 2024)" removed from the CWA standard's title in ladder.yaml (no dates in the public repo).
4. **Dossier said the belay gate was reused "unchanged" and listed reused sources as unverified (fixed).** Now states the two tightenings and that the reused URLs are cited on the live Climbing ladder.
5. **Merit badge at rung 5 (not blocking).** Cited as Scouting America's credential, "about this rung", matching Climbing 30. Fine.

## Fixes made
- `ladders/rock-climbing-basics/rungs/belay-check.md`, `first-outdoor-day.md`: Climb On Safely attributed to Scouting America; rung 5 safety rewritten as above.
- `ladders/rock-climbing-basics/ladder.yaml`: date removed from a source title.
- `docs/dossiers/rock-climbing-basics.md`: safety and sources paragraphs corrected.

## Follow-ups (shared files, not edited here)
- Climbing field ladder: add `rock-climbing-basics` to `related_ladders` (feeds back-link) at consolidation.
- Climbing 025 says the backup lasts "as the gym or program requires"; consider aligning it with this ladder's "until the gym or program clears the learner" when Jordan rules the Climbing gate. Climbing's CWA source title also carries a date.
- Safety Gate below goes under "Held for Jordan" in batch-02, grouped with the Climbing belay pattern.

## Ready to merge
Yes, as a Draft. The Safety Gate is pending with Jordan and does not block the merge.
