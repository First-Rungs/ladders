# Review: Career pages for every career a field ladder prepares for (still hidden)

Reviewed 6 Dec 2026 by an Independent Review run (did not write the work). Pull request #732, branch `careers/all-pages`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Still hidden.** The build writes 676 career pages plus the /careers/ index. Every one carries `noindex, nofollow`. No page outside /careers/ links to /careers/ (searched all built HTML), the site has no sitemap that lists them, and `write()` keeps analytics off. Nothing is made public; this matches the existing pilot.
2. **Accent.** The Careers accent is the blue tokens (`career-accent` = blue 700, soft blue 50, border blue 200; dark-mode blue), as Jordan ruled. Unchanged by this PR.
3. **No invented numbers.** Every page's pay and outlook tiles were compared by script with `catalog/career-data.csv` (which #720 checked against BLS): 0 mismatches. 22 pages show "Coming" for pay and 16 for outlook, each exactly where the data is blank (for example Actor, where BLS prints a dash, and the military careers BLS does not project). No page shows a lowest or highest tenth, since those fields are blank.
4. **Voice.** Template wording is the approved pilot's ("a young person", the learner-facing "you" in guidance), with no "kid"/"kids" and no hype words; `node tools/check.mjs` passes. Generated pages say "Draft for review" and that they were built from O*NET ratings.
5. **Build.** `node tools/check.mjs` and `node site/build.mjs` pass. `npm test`: 252 pass; two site tests (institutions page, Plausible) failed once on this crowded machine and pass when run alone; CI decides.

## Fixes made
- **Merged main** (#715 now reads Foundations and Life Skills from `catalog/foundations.csv`; kept that, plus this PR's generated pages, gap limit and tie-break) and regenerated `catalog/career-data.csv` from the merged catalog.
- **Singular job titles** (`site/careers.mjs`, `docs/CAREER-PAGES.md`). Generated pages used O*NET's plural titles ("Electrical Engineers"). They now use one job title, as the pilot pages do, where the change is mechanical: "Electrical Engineer", "Accountant or Auditor", "Nurse Midwife", "Computer Systems Engineer/Architect", "First-Line Supervisor of Retail Sales Workers", "Preschool Teacher, Except Special Education". Lists and catch-alls keep O*NET's wording ("Claims Adjusters, Examiners, and Investigators", "Engineers, All Other", "Physicians, Pathologists"); 553 of the 671 generated pages changed. Slugs follow the singular title. The meta description no longer lowercases the title into a sentence.
- **Report source line** (`site/public/js/report-pdf.js`): it claimed "lowest tenth to highest tenth" though only the median is shown. It now says "the middle (median) annual pay of U.S. workers" unless a shown career has the range.
- `docs/reviews/career-sources.md` (#707): corrected; six BLS medians are blank (a dash on bls.gov), not none. All six checked.

## Findings (not blocking)
1. 20 careers show their EP group's pay and outlook (for example Clinical Laboratory Technologist takes 29-2010) without naming the group. Name it before the pages go public.
2. The "Coming" text for pay says figures "will appear when the BLS data is added"; for the six dash occupations and the military careers BLS will not publish one. Reword before going public ("BLS does not publish a yearly median for this work").
3. Making /careers/ public remains Jordan's decision.
