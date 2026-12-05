# Review: Tree Identification 1.0.0 (skill ladder)

Written by the Independent Review (did not write the draft) on branch `parallel-02/tree-identification`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 failures), `npm run check` (all checks passed, 135 ladders) and `node site/build.mjs` (135 ladders, 1118 rung pages) pass before and after the fixes. `git diff --name-only origin/main...HEAD` shows only `ladders/tree-identification/`, `docs/dossiers/tree-identification.md`, `icons/tree-identification.svg` and this review.
2. **Format.** Four named rungs, 22 can-dos (5, 6, 5, 6), head, hands and heart on every rung. Every can-do starts with "Can", is yes/no and has a mentor check; the "How a mentor checks it" lists match the front matter. IDs use the rung order (`tree-identification-3-hands-1`). Body headings present. Version 1.0.0, status draft. No ages, percentages or points. ways_to_learn has three or more kinds on every rung.
3. **Voice.** "The learner" throughout; no "kid(s)", exclamation marks, emoji, hype, Patrol Family words or idiom, dates, months or years; no named adviser. Seasons ("autumn", "winter") only. A few British spellings (colour, centre) changed to the repo's dominant American spelling.
4. **Icon.** Own icon to brand/ICONS.md: a round-crowned tree in ink with a green name tag, `<title>` is the ladder name, one green idea. Contact sheet rendered at 64 and 24 px beside Forestry (stump with rings, from the forestry branch), Wilderness Skills (tent and tree), Plant Identification (leaf and lens), Botany, Horticulture and Ecology. At 24 px it reads as a single broadleaf tree with a tag; Forestry's stump and Wilderness Skills' small conifer beside a tent are not confusable with it. Owning an icon is right: naming trees is drawn differently from managing forests.
5. **Sources.** Opened at review (6 fetches): Arbor Day Foundation tree identification page (step-by-step leaf key starting from the region; Tree Guide of more than 200 trees and shrubs; What Tree Is That? pocket guide for North America; matches `used_for`); Virginia Tech Basics of Tree Identification (leaves, fruit, twigs, bark and form, recognize as many as possible together; it does not cover winter twig parts or dichotomous keys, and the ladder does not cite it for those); Virginia Tech Dendrology factsheets (over 1,100 woody species, searchable by state and province; matches); EDDMapS (public reports to a national network of expert verifiers; the page names no operator, so naming the publisher only as EDDMapS is right); CDC Preventing tick bites (trail center, EPA-registered repellent, full-body check, shower within two hours; matches); Project Learning Tree activities for families (family nature and forest activities; PLT is an initiative of the Sustainable Forestry Initiative Inc.; matches). Previously checked on live ladders (grep): iNaturalist, OpenStax Biology 2e, National Capital Poison Center plant article (Plant Identification, Botany), NPS YouTube channel (Wilderness Skills, Leave No Trace). Checked by the Forestry review in this batch: the Forestry merit badge page and Texas 4-H Forestry. Not opened by any review: the plt.org home page (cited in `sources` only; the family-activities page on the same site was opened). Nothing else is unverified.
6. **Originality.** Can-dos, summaries and bodies are First Rungs' own words. The Forestry merit badge and 4-H forestry appear only as cited programs and ways to learn, never as rung names, and are not mapped as credentials. Rung 4's can-dos deliberately restate Forestry 15 (a First Rungs ladder), which is the intended way to show the top rung meets it.

## Points checked hardest
- **counts_toward forestry 15: agree.** Read against the reviewed Forestry rung 15 on the forestry branch (wording unchanged by its review). Each of the six can-dos is met by one rung-4 can-do, usually as a superset: head-1 (adds habitat and which features work in winter), hands-1 (same), hands-2 (same), head-2 (adds the harm and how a sighting is reported), hands-3 (adds correcting the record), heart-1 (adds habitat and places where collecting is not allowed). Forestry 15's safety entry (adult or known route, poison ivy and stinging plants learned first, low branches only, no climbing) is carried in full. Forestry 20 (rings, succession, measurement, wildfire) is not taught, so 15 is the right rung, and `next` to Forestry 20 is right. This ladder must merge after Forestry; the checks pass without it on main, but the counts-toward link only resolves once Forestry is live.
- **Botany and Plant Science not counted: agree.** Botany 10 asks for the flowering plant life cycle and pollinators and a hand lens; Botany 15 for photosynthesis, seed travel, seasonal flowering and wildflowers keyed with a picture key. This ladder teaches none of the first three, so no rung is fully met. The scope says why in one sentence.
- **Calibration.** Rung 1 is concrete and welcoming (broadleaf or conifer, sorting fallen leaves, a few named trees, poison ivy, nothing in the mouth) and sits near Forestry 5 and Plant Identification rung 1. Real steps follow: vocabulary, a picture key, a notebook and a first app check (2); dichotomous keys, winter twigs and stopping at genus (3); ten trees on sight, native and invasive, judging the app (4). Rung 4 hands-2 (key a tree, steps shown) repeats rung 3 hands-1 at a lower bar; kept, because it is the Forestry 15 can-do restated, and rung 4 adds real new work elsewhere. The dossier is right to leave the merit badge and 4-H project year off the crosswalk: Forestry maps both at 30.
- **Automation check: passes.** Apps now name trees from a photo routinely. No can-do makes app naming the end skill: rung 2 checks the app against a picture key and records agreement and why; rung 4 judges the app against leaves, bark, twigs and the key, says when it is wrong or unsure, and corrects or holds back the record. The rung 2 and rung 4 examples (app suggests walnut, key says ash; app guesses ash, key says black walnut) model the judgment well and are botanically accurate.
- **Safety: no Safety Gate, agree.** No can-do needs a qualified or certified adult. Poison ivy and poison oak (including hairy vines on trunks, still harmful in winter), nothing tasted with the poison center named, ticks, no climbing, leaves from the ground or low branches, no branches broken from living trees, winter twigs snipped only by an adult with permission, cold, frozen water and high wind, invasives reported and not removed (removal only at an organized event with an adult in charge, no herbicide or pesticide by the learner), parent-set accounts with no home location, and collecting rules and permission are all on the right rungs. This matches the Plant Identification and Botany pattern.

## Findings, ranked
1. **`tree-identification-3-head-2` has two parts but its mentor check tested only one (fixed).** The can-do asks for winter twig parts and the common opposite-branching trees; the mentor check now also asks which common local trees have opposite branching (front matter and body).
2. **"Calls every conifer a 'Christmas tree'" in rung 1 Not yet (fixed).** A holiday name is not needed to make the point; now "Calls every conifer a pine".
3. **British spellings (fixed).** "colour" (rungs 1 and 2) and "centre" (ladder.yaml) changed to "color" and "center", the repo's dominant spelling.
4. **Rung 1 video is a general channel (minor, not changed).** The National Park Service YouTube channel is checked and suitable but not about trees; a tree-specific video could replace it in a later version.
5. **Rung 4 hands-2 repeats rung 3 hands-1 (minor, not changed).** See calibration.
6. **US-centered sources (minor, open).** The dossier already asks for a western or Canadian key and a check of the ten-tree bar in grassland and desert regions.

## Fixes made
- `ladders/tree-identification/rungs/keys-and-winter-twigs.md`: `3-head-2` mentor check, front matter and body.
- `ladders/tree-identification/rungs/first-trees.md`: Not yet wording; spelling.
- `ladders/tree-identification/rungs/leaves-bark-and-fruit.md`: spelling.
- `ladders/tree-identification/ladder.yaml`: spelling in a source note.
- Icon and dossier unchanged.

## Safety Gate
None proposed and none needed.

## Follow-ups for shared files
- Merge after Forestry, so the counts-toward link to Forestry rung 15 resolves.
- `feeds` back-link on Forestry to `tree-identification` (consolidation pass).
- `brand/ICON-MAP.csv`: `tree-identification,tree-identification`.

## Ready to merge
Yes, as a Draft, once Forestry is on main. Status stays `draft` until a forester, dendrologist or Extension educator reviews it.
