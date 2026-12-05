# Review: Skating 0.1.0 (reference field ladder)

Written by the Independent Review thread (did not write the draft) on branch `parallel-02/figure-skating`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 fail), `npm run check` (all pass, 185 ladders) and `node site/build.mjs` (185 ladders) pass before and after the fixes. `git diff --name-only origin/main...HEAD` shows only `ladders/figure-skating/`, `docs/dossiers/figure-skating.md`, `icons/figure-skating.svg` and this review.
2. **Reference-ladder rules.** `kind: reference`, `size: field`, version 0.1.0, `external_standard` a list of four standards side by side (Learn to Skate USA; U.S. Figure Skating standard tests; pairs and free dance; adult tests), `credential_crosswalk`, no can-dos. Rungs 0 to 100 with finer rungs 5, 15 and 25, each justified (the Basic levels get a rung per pair).
3. **Rung pages.** Each page has Summary, Evidence and Safety, with credentials and ways to learn in front matter. This is option B of the pending ruling, which Piano, French and American Sign Language already use, plus a Safety section. The live reference skill ladders (Ballet, CPR, Lifeguarding, Food Handling and others) already carry Safety sections, so this does not go beyond what is live, and the dossier says the pages can be dropped if the ruling goes to A. It does not pre-empt the ruling.
4. **Voice.** "The learner" throughout; no "kid(s)", exclamation marks, emoji, Patrol Family words or dates (the only year is inside a club PDF's URL, as on Piano). No named adviser.
5. **Icon.** `icons/figure-skating.svg`: 48 viewBox, ink `#14181F`, 2.25 round stroke, no fill, `<title>Skating</title>`. A boot with laces in ink and the blade with its two stanchions in green: one green idea. Reads as a skate; distinct from Skiing.
6. **Links.** All https, `sponsor: false`, three kinds per rung.

## Points checked hardest
- **Level names (key risk).** U.S. Figure Skating's test structure page confirms the renaming, the Gold Medalist title for the final test, and still speaks of "juvenile-senior levels" for competition. It does not list the names; its flipbook and the competition requirements chart PDF did not read. A second, independent club notice (Washington Figure Skating Club) gives the same skating skills and singles renaming as the Skate Louisville chart (Pre-Juvenile to Pre-Bronze, Juvenile to Bronze, Intermediate to Pre-Silver, Novice to Silver, Junior to Pre-Gold, Senior to Gold) and says adult names did not change. An adult-skater guide confirms the adult order. The mapping is correct as far as can be checked, but rests on secondary sources; now labelled unverified in the yaml and dossier.
- **Pairs and free dance names.** The Washington notice lists them as renamed but also says dance and pairs names are not changing. Labelled unverified. It also lists a Pre-Bronze Pairs test the draft does not map; added to the dossier's open questions.
- **PSA and compliance.** PSA rating names and order (Registered, Certified, Senior, Master, in order after a basic accreditation exam) confirmed on a member club's page, not on the PSA site; placements remain proposals. The coach compliance page was not opened; contents marked unverified.
- **Low rungs.** Rungs 5 to 25 map Snowplow Sam, Basic 1 and 2, 3 and 4, 5 and 6, then Pre-Free Skate to Free Skate 2, with concrete, welcoming summaries and a parent's or instructor's report accepted as evidence. The dossier tells the Ice Skating skill to count toward 20 (Basic 6 standard) or 15. Learn to Skate USA pages were opened by the drafter and not re-opened here (unverified by the review).
- **Calibration.** Gold (formerly Senior) at 100 is senior-level skating, the right top for a working-life field ladder; Free Skate 5 and 6 beside Preliminary at 40 and the adult track compressed into 30 to 70 are reasonable and stated as First Rungs' placements. PSA Master at 100 for coaching depth is a proposal.
- **Originality and attribution.** Notes and summaries are in our own words; only level names and structure are used. Every program name is attributed to its publisher ("set by Learn to Skate USA and U.S. Figure Skating; First Rungs only places them").
- **Safety.** Helmet for beginners (citing Learn to Skate USA's equipment check), supervised sessions, jumps and spins only from a qualified coach and never first tried on a crowded public session (25 up), pairs lifts, throws, twists and dance lifts only from a qualified coach for that discipline (50 up), return after injury or a head blow only with a health professional's clearance, and coach safeguarding. Nothing teaches a procedure.

## Findings, ranked
1. **Test names rested on one club chart (fixed by labelling).** Corroborated by a second club and an adult guide; labelled unverified against U.S. Figure Skating's own chart; two sources added.
2. **Pairs and free dance names uncertain (fixed by labelling).** Contradictory club notice; now labelled unverified; Pre-Bronze Pairs noted as unmapped.
3. **PSA names unconfirmed (partly fixed).** Names and order confirmed on a club page, now cited; placements stay proposals.
4. **Coach compliance unverified (labelled).** Not opened in draft or review.
5. **Minor, not fixed:** the PSA credentials carry no URL (the PSA's own site was never opened).

## Fixes made
- `ladders/figure-skating/ladder.yaml`: notes on the standard, pairs and free dance and adult columns state what is confirmed and what is unverified; PSA and compliance notes updated; sources added (Washington FSC, Adults Skate Too, St. Louis Skating Club).
- `docs/dossiers/figure-skating.md`: review findings in the test structure and crosswalk paragraphs, two open questions, and a "Checked by the Independent Review" section.
- `ladders/figure-skating/CHANGELOG.md`: a line for the review fixes.

## Follow-ups
- Before promotion: confirm the level names against U.S. Figure Skating's own chart (a readable copy of the grandfathering chart or the rulebook), and the PSA ratings on the PSA's site.
- Safety Gate: the draft has no Safety Gate entry in ops/FOR-JORDAN.md; a short entry like Ballet's (jumps from 25, lifts and throws from 50) is proposed in the hand-off for the coordinator to add.

## Ready to merge
Yes, as a Draft. The reference rung page ruling (option B) is pending and does not block.
