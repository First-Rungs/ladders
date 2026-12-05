# Review: Raising Goats 1.0.0 (skill ladder, new draft)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #336, branch `parallel-04/goat-raising`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (0 fail), `npm run check` (255 ladders, all pass) and `node site/build.mjs` (255 ladders, 2051 rung pages) pass before and after fixes.
2. **Format.** Five named rungs, head, hands and heart on every rung, every can-do starts with "Can", is observable and has a Mentor Check. No ages, percentages or dates in rung text; no Patrol Family idiom, no hype. The goat term appears once, in curly quotes, in rung 1's life-stage vocabulary; elsewhere "newborn" or "newborn young" reads naturally ("a doe with newborn young"). One awkward use ("dry newborn young with clean towels") was changed to "dry each newborn with clean towels". The voice check passes.
3. **Sources opened (9 fetches, 2 searches).** URI FAMACHA: barber pole worm the most economically important pasture parasite of small ruminants; a five-category card; deworming only animals that need it to slow resistance; videos, an assessment and a demonstration video earn a Certificate of Competence that lets the holder buy a card through LSU; the program sets a minimum age (not printed in the ladder, rightly); co-administered by URI and LSU and endorsed by the American Consortium for Small Ruminant Parasite Control. All matched. CDC About Q fever: goats, sheep and cows; birth products, urine, feces and milk; spread by contaminated dust; pregnant people and people with weak immune systems ask about their risk; avoid animals giving birth and raw milk; no US vaccine. Matched. CDC Raw Milk: germs listed, higher-risk groups, pasteurization. The ladder only says milk for drinking is pasteurized and points to the CDC: right. CDC About Orf Virus (added): spread from an animal's lip and mouth sores, or contaminated equipment, to cuts and scrapes; gloves and hand washing. Oregon State Extension: sheep are vulnerable to copper toxicity, so goat mineral goes where sheep cannot reach it. Matched. Langston: production handbooks, nutrient calculators, parasite and FAMACHA workshops, Goat Field Day, DHI milk testing; no youth program. Matched in the ladder; the dossier's "web training" was removed. University of Minnesota Extension dairy goat project: management, health, feeding, milking, fitting, breeding, pedigrees, quality assurance, genetics, showing; quality assurance training required of state fair exhibitors. It does not mention pygmy goats (fixed, below). NYS 4-H Animal Science Programs (Cornell) Goat Hoof Trimming (added): shears, a milk stand or a helper holding the goat, wall level with the sole, stop at the pink on overgrown hooves. Matches rung 4.
4. **Originality.** Can-dos and pages are First Rungs' own wording; no copied or closely reworded source text; no merit badge or 4-H title used as a rung name.

## Points checked hardest
- **`counts_toward` Animal Science rung 20 (merged in #326): honest.** Checked against main. Rung 20's four can-dos are met by 3-head-1 (ruminant, pig, chicken and rabbit compared), 3-head-2 (six nutrient classes on a feed tag; "say what each does in the body" was missing and is added), 3-hands-1 (feed and growth record with average daily gain) and 5-heart-1 (honest records with mistakes). Rungs 10 and 15 are met (needs, growth and pregnancy, body systems, breeds, weighing and graphing, ending handling). Rung 25 (genetics, pedigrees, judging) is not taught, so `next` at 25 is right.
- **`counts_toward` Livestock and Ranching rung 25: honest.** Rung 20 (feed tag, healthy and sick signs, several weeks of care with a record, catching a calm animal, animals before plans) and rung 25 (ruminant digestion, biosecurity, body condition scoring by feel with an Extension chart, haltering and leading a calm goat through a gate with an adult beside them, noticing discomfort) are each met. Rung 30 (a project season shown at a fair with quality assurance) is `next`.
- **Bucks and does with newborns.** Kept with adults on rungs 1, 2 and 5, citing the Livestock and Ranching rung 35 rule; escape gate in every pen; the learner's chores are in pens with calm does and wethers only. No new Safety Gate is needed: no rung moves the learner to working without an adult, and Livestock and Ranching rung 20 already allows daily care of a pair of small ruminants with an adult checking in.
- **Hoof trimming, kidding and milking.** Always with an adult beside the learner; the adult handles overgrown or bleeding feet, assisted births and the afterbirth; gloves and washing for Q fever; pregnant and immunocompromised people stay away from kidding, as the CDC advises. The learner never decides or gives medicine, dewormer or vaccine; milk withdrawal is the adult's.
- **Nutrition.** Ruminant digestion, measured grain changed slowly, latched feed bins, bloat reported at once, goat minerals with copper kept from sheep, poisonous plants from an Extension list, no doses or mineral levels printed. Sound.
- **Credentials.** FAMACHA crosswalk at rung 4 is honest (readiness, the program's own age rule, scoring beside a trained adult until then). The 4-H crosswalk named "dairy, meat or pygmy goat" against a page that covers dairy goats only (fixed). No ADGA or Penn State claims are made, so none needed checking.
- **Icon.** Rendered at 64 and 24 px beside Livestock and Ranching, Animal Science, Raising Poultry and the Food & farming family icon. A goat head with horns and a single Rung Green beard: one green idea, reads at 24 px, distinct from the cow head. Passes brand/ICONS.md.

## Findings, ranked
1. **Orf described as spreading "from scabs" of goats "while looking healthy" (fixed).** CDC says orf comes from an animal's visible lip and mouth sores or contaminated equipment into cuts and scrapes. Rung 1 safety and rung 5 head-2 reworded; CDC orf page added as a source and a rung 5 way to learn.
2. **Animal Science rung 20 nutrient can-do not fully met (fixed).** Rung 3 head-2 now asks what each nutrient class does in the body.
3. **4-H crosswalk overstated the Minnesota page (fixed).** Now "4-H dairy goat project ... meat goat and other goat projects vary by state", with the page's own topic list in the note.
4. **Hoof trimming had no source (fixed).** NYS 4-H (Cornell) Goat Hoof Trimming added to sources and rung 4 ways to learn.
5. **Stale notes (fixed).** Animal Science source no longer "draft in review"; dossier no longer says it was read from a branch; Langston "web training" removed.
6. **Follow-ups stand** in the side file: `feeds` back-links on Livestock and Ranching and Animal Science, ICON-MAP row, institutions rows, a possible VOICE_ALLOW entry for goat terms.

## Fixes made
- `ladders/goat-raising/rungs/meeting-goats.md`: orf safety wording.
- `ladders/goat-raising/rungs/feeding-a-ruminant.md`: nutrient classes "say what each does in the body".
- `ladders/goat-raising/rungs/health-checks-and-hoof-care.md`: Cornell NYS 4-H hoof trimming way to learn.
- `ladders/goat-raising/rungs/kidding-milk-and-the-goat-year.md`: orf wording in head-2, "dry each newborn", 4-H credential name, CDC orf way to learn.
- `ladders/goat-raising/ladder.yaml`: 4-H crosswalk name and note, CDC orf and Cornell hoof trimming sources, Animal Science source title.
- `docs/dossiers/goat-raising.md`: Animal Science merged, Langston and Minnesota notes, sources added by this review.

## Ready to merge
Yes, as a Draft. No Safety Gate is held for Jordan.

## Unverified
CDC Tips for Staying Healthy at Animal Exhibits, Temple Grandin flight zone page, National FFA SAE, 4-h.org, Merck Veterinary Manual and the Cornell Small Farms YouTube channel (all reused from live ladders and their reviews, not reopened here).
