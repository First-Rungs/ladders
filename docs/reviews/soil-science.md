# Review: Soil Science 1.0.0 (field ladder, new draft)

Reviewed by an Independent Review subagent (did not write the draft). Pull request #733, branch `parallel-03/soil-science`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build.** origin/main merged into the branch (no force-push); catalog CSV and ops conflicts kept both sides; `catalog/field-riasec.csv` row added with `tools/field-riasec.mjs`. `node tools/check.mjs` passes; CI `checks` is the gate.
2. **Calibration.** Not a licensed field. First job at 50 (soil or agricultural technician, sampling and routine tests); bachelor's and the Fundamentals of Soil Science exam at 70; experienced soil scientist or Certified Crop Adviser at 80; graduate research at 90; master's-level practice at 100; CPSS past 100 (same as Conservation and Natural Resources).
3. **Step sizes.** Finer rungs at 5, 15, 25; jar test, infiltration, Web Soil Survey, garden soil test, profile description, judging, lab methods. Even steps.
4. **Can-dos.** 52, head, hands and heart on every rung, all "Can…", observable, with mentor checks. "The learner" throughout. "Kids" appears only inside the proper name Soils 4 Kids, which tools/check.mjs allows. Automation: 80 judges digital soil maps and AI predictions against field data; 100 decides where AI tools belong.
5. **Safety.** Every entry has a tier. Gates: soil pits at 25 (811 call, adult present, never into a pit deeper than knee height unless sloped or shored), lab chemicals and furnace at 40 (Chemistry 25 and Biology 35 pattern), paid field and lab work at 50 (youth agricultural hazardous occupations rules). Notes at 20 (fertilizer by label) and 60. Gates are new and held for Jordan in the batch file and ops/FOR-JORDAN.md; the ladder merges as Draft with them recorded as held.
6. **Originality.** Seven-word overlap scan against Soils 4 Kids, Certified Crop Adviser, Web Soil Survey and GLOBE soil pages: no hits.
7. **Links.** 20 URLs: 200 except envirothon.org (406), soils.org, dol.gov and scouting.org (403), all known bot-blocking and already used elsewhere in the repo.
8. **Icon.** `icons/soil-science.svg`, house line style (soil layers and a seedling).

## APSS: 70 here, 80 on Conservation and Natural Resources
The Associate Professional Soil Scientist credential asks for a bachelor's degree with soils coursework and a passed Fundamentals of Soil Science exam, with no years of experience (experience is what moves a holder on to CPSS). soils.org blocks scripts, so this rests on the requirements both ladders already state, which agree. The credential therefore belongs on each ladder's bachelor's rung. Soil Science puts the bachelor's and the exam at 70 ("Entry professional soil scientist"; 80 is experienced). Conservation puts the bachelor's at 80 ("Ready for the profession"; 70 is its technician and first-job rung) and also places the Associate Wildlife Biologist there. Moving it on either ladder would break that ladder's own scale, so neither placement is wrong and Conservation gets no patch. The repo is split about evenly between 70 and 80 for a bachelor's degree; a catalog-wide rule would settle such pairs (noted in the batch file's follow-ups).

## Fixes made
- `ladder.yaml` APSS note: the reason given for the difference ("soil is one strand of that broader field") was wrong; it now says the credential needs no experience and sits at each ladder's bachelor's rung.
- Dossier: the unverified soils.org line now says the APSS and CPSS requirements match those already reviewed on Conservation and Natural Resources.
