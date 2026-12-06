# Review: Nail Art 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #705, branch `parallel-05/nail-art`. Reviewed 6 Dec 2026.

**Verdict: PASS WITH FIXES** (one Safety Gate with two new parts held for Jordan; the ladder merges as a Draft meanwhile, per `ops/parallel-200/README.md`: "A pending gate never blocks the merge of a Draft ladder")

## Checks
1. **Build and tests.** `origin/main` merged in with a normal merge, no conflicts. `npm run check`: all checks passed. Local `npm test` and `node site/build.mjs` runs were killed for memory on a shared review machine (as on the other reviews this run); the GitHub `checks` run gates the merge.
2. **Format and step sizes.** Four named rungs (nail care and hygiene; polish application, water-based first; dotting, striping, stamping and freehand; design sets, a portfolio and nails for others), 20 can-dos (5, 4, 5 and 6; the PR body says 21), head, hands and heart on every rung, IDs by rung order, every can-do starts with "Can" and is yes/no observable, mentor checks present. Steps are even.
3. **Top rung and counts_toward.** The top rung fully meets no Cosmetology and Barbering rung: that ladder's rungs 0 to 15 are written for hair. The claim, Cosmetology 20, rests on the open "part of a rung" reading (cosmetology-20-head-1, -hands-1 and -heart-1 met; the 19 unmet hair can-dos of rungs 0 to 20 listed by ID on rung 4), the same reading Polymer Clay (#623) merged under and already flagged "For the Coordinator" in the batch file. Kept on that precedent; if partial rungs are ruled out, the claim is removed, as the PR says.
4. **Can-do quality.** Genuine head (nail anatomy, labels, cleaning versus disinfecting versus sterilizing, judging whether a design works at nail size), hands (trimming and filing, polish application and removal, dotting, striping, stamping, freehand, a themed set, a clean station, painting another person's nails) and heart (not sharing tools, leaving hangnails alone, crediting design sources, an honest consultation that turns down gel, acrylic and glue).
5. **Voice.** "The learner"; no "kid"/"kids" (the AAD URL path is the publisher's own), ages, hype or Patrol Family words.
6. **Originality.** Four rung 4 can-dos followed Cosmetology and Barbering wording closely (0.75 to 0.84 difflib), fixed below; after the fix the highest match is 0.69. Spot-checked with curl: the FDA nail care products page (nail products can catch fire from a pilot light, a cigarette or a curling iron; methacrylate monomer traces in artificial nails) and the AAD gel manicure page (acetone needed to remove gel; sunscreen before a gel manicure). The ladder states these in its own words.
7. **Icon.** Own icon `icons/nail-art.svg`: polish bottle beside a fingertip with a green nail; 48 viewBox, ink stroke 2.25, one green accent, `<title>` set; distinct from Cosmetology's comb and Hair Braiding's braid. Fits brand/ICONS.md. ICON-MAP row is a consolidation follow-up.
8. **Safety.** Gates (`tier: gate`) on solvent polish and remover (2-hands-2) and painting another person's nails (4-hands-2); notes on stamping with solvent polish under the rung 2 gate (3-hands-2), disinfectants (4-hands-1) and posting photos (4-hands-3). Tiers correct under ops/PACKET.md (chemicals; working on other people). Linked parts follow ratified gates (Drawing and Painting 25 solvents, Chemistry 25 via Fiber Arts 25, Cosmetology 25 consent and blood exposure). Two parts are new and not in `ops/ratified/held-safety-gates-2026-12-06.csv`: the product limit (no gel, acrylic, dip powder, curing lamps, electric files, nail glue or cuticle nippers while a minor) and nail rules for other people's hands, written in the batch file with options and a recommendation and now also in `ops/FOR-JORDAN.md`.

## Links (curl, 6 Dec 2026)
200: Open Library (Milady text), AAD healthy nail tips, AAD gel manicures, AAD nail salon safety, FDA nail care products, OSHA nail salon chemical hazards, Tennessee manicurist licence page. 403 to automated requests (CDC, live on many ladders): CDC clean hands and nail hygiene, unverified here.

## Fixes made
- Reworded in nail terms, meaning and IDs kept: `nail-art-4-head-1` (cleaning, disinfecting, sterilizing), `nail-art-4-hands-1` (the nail station), `nail-art-4-hands-2` (painting another person's nails), `nail-art-4-heart-1` (the consultation).
- `ops/parallel-200/wave2-batch-05.md`: line 20 ticked with the verdict. `ops/FOR-JORDAN.md`: the Nail Art gate added under Safety Gates.

## Held for Jordan
- **Nail Art rungs 2 and 4: product limit and other people's hands.** Options: (a) approve as written; (b) allow gel polish at home while a minor under stated conditions; (c) water-based and peel-off polish only while a minor. Recommendation (a); this review agrees.

## Follow-ups (consolidation)
- As in the batch file: ICON-MAP row `nail-art,nail-art`, `feeds` on Cosmetology and Barbering, and the "part of a rung" reading for the Coordinator.
