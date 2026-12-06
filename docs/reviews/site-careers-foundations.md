# Review: career pages read catalog/foundations.csv (site change)

Reviewed by the Independent Review (a separate agent that did not write the change). Pull request #715, branch `site/careers-foundations`, retargeted to main after #713 landed; main merged in (append-only `ops/LOG.md` conflict kept both sides).

**Verdict: PASS**

## Checks
1. **Build and checks.** `node tools/check.mjs` (all checks passed) and `node site/build.mjs` (526 ladders) pass after the merge; tests left to the green CI `checks` run.
2. **Targets unchanged.** Ran `careerProfiles()` on main and on the branch for the five pilot careers (Electrician, Registered Nurse, Software Developer, Accountant or Auditor, Graphic Designer). Same Foundations ladders, same supporting ladders, same bands for every career. The only change is order: Foundations now follow the CSV order (Electrician lists Writing before Public Speaking).
3. **30+ cutoff holds.** Every listed Foundations or Life Skills ladder starts at rung 30 or above; the old fallback rows (band 10–20) were always filtered out, so dropping them changes nothing. No life skill reaches 30 for the pilot careers, so none appear.
4. **Links.** The method note now links to `/ladders/#foundations`, which exists after #713.
5. **Phone (375).** Drafter's screenshot of /careers/electrician/: one column, no sideways scroll.
6. **Docs and voice.** `docs/CAREER-PAGES.md` matches the code. Plain, formal wording; no "kids".
