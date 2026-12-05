# Review: Mental Math 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Working tree, uncommitted.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 failures), `npm run check` (269 ladders, all pass), `node site/build.mjs` (269 ladders, 2133 rung pages) all pass, before and after the fixes.
2. **Sources.** Six fetches. Common Core (CCSSO PDF) confirmed for every standard the ladder leans on: 2.OA.2, 2.NBT.5, 2.NBT.8, 2.MD.8, 3.OA.7, 3.NF.2, 4.NF.6, 4.NF.7, 4.MD.3, 4.OA.3 (reasonableness by mental computation and estimation, which backs rung 5) and 4.OA.5. NCTM process standards: the cited address without "www" fails; the "www" address opens and covers communicating thinking and evaluating others' strategies (fixed). Math Kangaroo USA: a K to 12 problem-solving contest, as claimed. Scholarship merit badge: grades, study habits, conduct, reports; no calculation, so citing it only as a scope boundary is right. Khan Academy Early math resolves. NRICH, youcubed and MATHCOUNTS were opened by the drafter and not reopened (unverified by this review); the other ways-to-learn links are reused from the live Mathematics ladder.
3. **Originality.** Can-dos and bodies are First Rungs' own words. Rung 1 head-2 repeats Mathematics 10 head-1 word for word and rung 5 hands-1 is close to Mathematics 20 hands-2; both are First Rungs' own text, so this is reuse, not copying. No Common Core wording copied; no Scouting text; no merit badge title used.
4. **Template and rules.** Five named rungs, 25 can-dos (five on each rung), with head, hands and heart on every rung. IDs use the rung order (`mental-math-3-hands-2`). Every can-do starts with "Can", is yes/no observable and has a mentor check. "The learner" throughout; no ages, points, percent, "kid(s)", Patrol Family idiom, hype or company apps. All worked numbers checked (62 - 29, 57 x 4, 25 x 16, 398 x 6, change from ten dollars, breaths a day, half of three-quarters of a cup).
5. **Calibration.** See below. No credentials mapped; MATHCOUNTS kept above the ladder, consistent with Mathematics 30 and 40.
6. **Safety.** No physical hazard; no Safety Gate needed or added. Agree.
7. **Icon.** Thought cloud with a green plus and times sign. Style rules met. The two trailing thought-bubble dots overlapped into one blob (a key-ring shape at 64 px, a smudge at 24 px). Fixed to one dot. Now reads at 24 px and is distinct from Mathematics (four symbols), Head (profile with spark), Psychology (person under a green cloud) and Meteorology (cloud with lightning).
8. **Automation check.** Sound: rung 5 hands-3 asks the learner to judge a calculator, spreadsheet or AI answer and find the slip; estimating before computing is a habit on rung 5.

## Points checked hardest
- **Top rungs against Mathematics 20 (all six can-dos): met in full.** 20 head-1 (multiplication facts, use them to divide) by `mental-math-3-head-1`; 20 head-2 (fractions on a number line, which is bigger) by `4-head-1`; 20 hands-1 (area and perimeter of rectangles and composite rectangles, which a job needs) by `3-hands-2`; 20 hands-2 (multi-step problem with whole numbers, fractions or decimals, checked by estimating) by `5-hands-1`; 20 hands-3 (growing pattern, extend, rule in words) by `3-head-2`; 20 heart-1 (explain to a classmate, listen to a different method) by `2-heart-1`. Each is met by a single can-do, none is narrowed, and nothing later contradicts it. Mathematics 30 (ratio, negatives, equations) is not met, so 20 is right.
- **Does counts_toward need the lower field rungs too? No: the target rung only.** Precedent: Birding counts toward Ecology and Wildlife Biology 20, and its review checked rung 20's can-dos "on the top rung alone". Birding does not teach Ecology 10 head-1 (sorting animals into mammals, reptiles, amphibians and the rest), Ecology 15 head-1 (the life cycle of an animal that changes form) or Ecology 15 hands-1 (a habitat map), and that mapping is live. Sewing Basics happens to cover most of Tailoring and Sewing 10 to 30, but because the field ladder was later written to match it, not because a rule asked for it; even there Tailoring 0 hands-2 (sorting stretch and non-stretch scraps) is not taught. The Scientific Investigation and Oral History reviews state the rule as "the highest rung it meets whole", meaning the target rung's own can-dos. So Mathematics 10's ruler-measuring, story-problem and survey-graph can-dos need not be taught here; the scope already says the learner meets them on the field ladder. Dossier updated to cite this precedent instead of leaving the question open.
- **Placement inside the ladder.** Money with cents at rung 2 (counting up for change) comes before decimals at rung 4; this follows Common Core 2.MD.8, which handles money in grade 2, so it is not a sequencing error.

## Findings, ranked
1. **NCTM source address broken (fixed).** `https://nctm.org/...` fails; replaced with `https://www.nctm.org/...` in `ladder.yaml` and the dossier.
2. **Icon thought-bubble dots merged (fixed).** Two overlapping circles replaced by one dot.
3. **Dossier left the counts_toward rule to the reviewer (fixed).** Now states the target-rung-only precedent (Birding).
4. **Four sources marked "not reopened" (fixed).** Common Core, NCTM, Math Kangaroo and Scholarship opened and confirmed; `used_for` notes and the dossier updated.
5. **`brand/ICON-MAP.csv` has no `mental-math,mental-math` row (open).** Outside this review's files; for the Coordinator or Brand to add when merging. Checks pass without it.
6. **Rung 3 mixes content (minor, not changed).** "Times Tables and Breaking Apart" also holds patterns and area and perimeter, added to meet Mathematics 20. Each can-do is sound; an expert may rename the rung in a minor version.
7. **Spelling (minor).** "metres" on rung 4; no house rule yet.

## Fixes made
- `ladders/mental-math/ladder.yaml`: NCTM URL; source `used_for` notes updated to what was confirmed.
- `docs/dossiers/mental-math.md`: NCTM URL; sources section now lists what this review opened and confirmed; counts_toward precedent stated.
- `icons/mental-math.svg`: one thought-bubble dot instead of two overlapping ones.

## Ready to merge
Yes, as a Draft, once `brand/ICON-MAP.csv` gets its row (finding 5). No Safety Gate and no ruling needed.
