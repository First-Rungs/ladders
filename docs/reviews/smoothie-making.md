# Review: Smoothie Making 1.0.0 (skill ladder)

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the draft). Pull request #22, branch `ladder/smoothie-making`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (0 failures), `node tools/check.mjs` (6 ladders, all pass), `node site/build.mjs` (6 ladders, 50 rung pages) all pass. All 13 URLs resolve (200).
2. **Format.** 4 named rungs, 19 can-dos (5, 5, 5, 4). Head, hands and heart on every rung. IDs use the rung order (`smoothie-making-2-hands-1`), as ruled for skill ladders. Every can-do starts with "Can" and has a mentor check. No ages, percentages, points, "children" or borrowed brand words in rung text. Version 1.0.0 is right for a first release. Founding maintainer credit matches the other ladders.
3. **No calorie counts or body goals.** None anywhere. Rung 3 head-2 sizes a smoothie to what the person would eat whole (AAP advice), with no numbers. Scope says so plainly.
4. **Rung logic.** First Blend (adult runs the blender) → On My Own (solo, behind a gate) → From What's on Hand (no recipe, balance, allergen-free batch) → Own Recipe, Taught to Others (judge, design, test, write, teach, run a group). Each step is a real step up, and the top is a fair finished-skill bar. Rung 4 head-1 (judge recipes from any source, including apps) covers the automation check.
5. **Sources spot-checked.** Penn State Extension (three parts, rinse produce, two-hour rule, blend hot soapy water to clean without touching blades): confirmed. Michigan 4-H / MSU Extension guide (sharp blades, adults supervise, know allergies ahead of time): confirmed. AAP HealthyChildren (no added sugar, no powders for kids, no more food than would be eaten whole, vegetables in the mix): confirmed. Wisconsin 4-H Cooking 101 (MyPlate, germs, measuring): confirmed. KitchenAid (all five operating rules): confirmed. ServSafe Food Handler (National Restaurant Association; no prerequisite, no stated minimum age): confirmed. UMaine page embeds a video: confirmed.
6. **Originality.** Can-dos and summaries are First Rungs' own wording. The AAP portion idea and Penn State's two-hour rule are restated in different words and structure; nothing is copied.

## Points checked hardest
- **counts_toward culinary-arts 10 and nutrition 10: plausible; reconcile later.** On a 0–100 scale where 100 is a master at 24, the finished smoothie ladder (safe tool use, hygiene, allergens and labels, food groups and portion, a tested written recipe, teaching) is a solid first-rung foundation. Nutrition 10 fits well (food groups, labels, allergens, balance without numbers). Culinary Arts 10 fits **if** that draft's rung 10 is no-heat prep, hygiene and following and writing a recipe. If its rung 10 requires knife work or stovetop cooking, smoothie making covers only part of it and should point to a finer rung (05) or stay at 10 as "counts toward" rather than "reaches". Action for the Coordinator: when culinary-arts and nutrition land, check both rung 10 pages against this ladder's rung 4 and update `counts_toward` and rung 4 `next` together.
- **Safety Gate at rung 2: sound.** It sits on the solo-blender can-do (hands-1), with a separate safety line for unplugging before clearing a stall (hands-2), and Not yet names the failure. Rung 1 keeps the blender in adult hands. The gate was not in `ops/FOR-JORDAN.md`; added there (Safety Gates go to Jordan).
- **Qualified adult at rung 4 and serious-allergy confirmation at rung 3: right.** "Qualified adult" was undefined; now defined on the rung as a parent, teacher or youth leader who knows the blender rules and has collected the group's allergies beforehand. Rung 3's allergy confirmation by a parent or the guest's own adult is right and backed by MSU 4-H and FDA.
- **KitchenAid as the blender-safety source: acceptable, now secondary.** FDA and USDA cover food safety, not appliance operation, so no federal page gives these rules; a targeted search found no neutral extension page that lists them either. A maker's manual is an honest source for operating steps, it is labelled as one example, it is not a ways-to-learn link and it carries no sponsor content. Fix: the source note now says the neutral basis for the safety steps is Michigan 4-H (sharp blades, adult supervision) and Penn State (cleaning without touching the blade), with KitchenAid as an example of the common manual rules. If a neutral page turns up (a 4-H or extension kitchen-safety sheet that lists them), swap it in.
- **ServSafe Food Handler: correctly marked a proposal** in both the credentials entry and the body. It is a food-worker credential with no prerequisite. It covers more than this ladder (temperature control, etc.), so "matches" is generous; keep it as a proposal, and expert reviewers may move it to Culinary Arts 10–20. It is listed as a paid course under ways to learn with `sponsor: false`, which is right (not a sponsor).

## Findings, ranked
1. **Safety Gate not surfaced to Jordan (fixed).** Added to `ops/FOR-JORDAN.md` with options and a recommendation.
2. **"Qualified adult" undefined at rung 4 (fixed).**
3. **Rung 2 body had a Credentials section** pointing to 4-H cooking pages (not a credential) while the front matter listed none (fixed: removed).
4. **KitchenAid as sole safety citation (fixed by note).** See above.
5. **counts_toward 10 needs reconciliation** with the parallel Culinary Arts and Nutrition drafts (open; for the Coordinator, not blocking).
6. **Bundled can-do (minor, not changed).** Rung 1 heart-1 joins waiting for the go-ahead with tasting before judging. Both are observable in one session; an expert may split them in a minor version.
7. **Spelling (minor).** Rung text uses "flavour"; sources use "flavor". No house rule exists yet; leave for Brand.

## Fixes made
- `ladders/smoothie-making/rungs/on-my-own.md`: removed the stray Credentials section.
- `ladders/smoothie-making/rungs/own-recipe.md`: defined "qualified adult" in the safety entry and the Safety section.
- `ladders/smoothie-making/ladder.yaml`: source notes for KitchenAid and Michigan 4-H now say which source carries the safety basis.
- `ops/FOR-JORDAN.md`: added the Smoothie Making Safety Gate.
- `ops/LOG.md`: replaced "needs review: #22" with this verdict.

## Ready to merge
Yes, as a Draft. The Safety Gate now waits on Jordan in `ops/FOR-JORDAN.md`; as with Skiing, gates are ratified with the ladder, so this does not block merging a draft. Finding 5 goes to the queue as a follow-up.
