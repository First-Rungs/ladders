# Review: Physiology and Pharmacology 1.0.0 (field ladder)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #517, branch `parallel-08/physiology-and-pharmacology`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** After fixes: `npm test` 198 pass, 0 fail (one earlier run showed a single failure that did not repeat on rerun, so it is not this ladder); `node tools/check.mjs` all checks pass (405 ladders); `node site/build.mjs` built 405 ladders, 3045 rung pages. The build notes no breadth row and no field-interests row for this ladder (shared files; see follow-ups).
2. **Format.** Rungs 0 and 10 to 100, one file each. 3 to 6 can-dos per rung, head, hands and heart on every rung, IDs follow `physiology-and-pharmacology-<rung>-<facet>-<n>` and the mentor-check lists match the front matter. Every can-do starts with "Can"; no ages, points, percentages, "kid", hype or Patrol Family words. "The learner" in summaries.
3. **Sources and links.** Five new URLs opened (below); the rest unverified. No broken link found.
4. **Originality.** Can-dos and summaries are in First Rungs' own words. The BPS curriculum, NC3Rs 3Rs and FDA drug development pages are cited as sources and not reworded.
5. **Who masters.** Basis onet-careers, O*NET 31.0, careers 19-1042.00, 19-1029.04, 25-1042.00 match `catalog/catalog.csv`. All five habits appear in those careers' top styles in `catalog/career-traits.csv` (trait branch); element IDs and plain names match `catalog/work-styles.csv`. Written as tendencies; no gift words. Two how-it-grows lines named rungs that did not hold the habit (fixed).

## Points checked hardest
- **Never teaches a dose or how to give a medicine: holds.** Rung 20 reads a Drug Facts label for the active ingredient, uses and warnings only, with an adult holding the box. Rung 40 reads potency from published graphs, never giving anything to a person or animal. Rung 50 reads a half-life from a published curve. Rung 70 explains how exposure limits are set. Self-experimenting is named as never part of the science (40 heart-1). The scope says so.
- **Lab safety against Biology 35 and Chemistry 25: fixed.** The draft put scalpel dissection at rung 30, before the learner had met either approved lab rung. The dissection moved to rung 40 (hands-3, with a virtual dissection allowed, as on Biology 40), with its own safety entry, and rung 40 now lists Biology 35 and Chemistry 25 as prerequisites. Rung 30's human fair test stays: harmless activities only, nothing swallowed, volunteers who agree, an adult overseeing.
- **Calibration against Biology, Chemistry and Medicine 30 to 50.** Rungs 0 to 30 are small steps. Rung 40 (feedback loops, dose and response from graphs, a risk-assessed practical, a simple test of difference) sits near Biology 50. The draft mapped AP Biology at 40; Biology and Chemistry map AP (4 or 5) at 60. Moved to the start of rung 50 (first university level here). From 50 up this ladder runs about one rung ahead of Biology (degree at 70 here, Biology's independent project and Chemistry's degree at 80). Degree at 70 is common on live knowledge ladders, so it stays; an expert reviewer should confirm.
- **Rung 100 at master level: fixed.** Head-1 asked for "the depth a board-certified toxicologist or senior pharmacologist would expect", which is past a capable 24-year-old (DABT needs a degree and years of work). Now "a strong master's graduate". DABT stays at 100 as a knowledge marker that usually comes after it.
- **Research rungs 50 to 100.** Institutional approvals for people, animals, hazardous materials and radioactive tracers are flagged at 50, 60 and 70; rung 80 hands-1 (leading a study) had no safety entry (fixed). A minor works in a research lab only through a program built for minors.

## Findings, ranked
1. **Dissection before the lab-safety rungs (fixed).** Moved from 30 to 40 with Biology 35 and Chemistry 25 as prerequisites.
2. **AP Biology mapped 20 below the sister ladders (fixed).** Now rung 50, score 4 or 5, in the crosswalk, the rung front matter and a Credentials section.
3. **Rung 100 head-1 above master level (fixed).**
4. **Rung 80 hands-1 missing a safety entry (fixed).**
5. **Who masters lines named the wrong rungs (fixed).** "Improves a lab method at rung 60" (no such can-do) and "first pulse chart at rung 20" (the chart is at rung 10).
6. **Automation (fixed).** 50 hands-2 asked for a paper summary, which AI does routinely; it now asks the learner to explain the paper's question, method, result and one weakness in their own words. Rungs 80 and 100 already direct and check AI tools.
7. **Ways-to-learn title (fixed).** The LibreTexts page credits LibreTexts, not NIGMS; retitled "Medicines by Design, open edition (Chemistry LibreTexts)".
8. **Minor.** Rung 0 mentor check "tummy" changed to "stomach". Rung 40 retitled, since it no longer claims AP-level biology.
9. **Open, not blocking.** The ladder runs about one rung ahead of Biology from 50 to 80; an expert may widen 50 to 70 in a minor version.

## Fixes made
- `ladders/physiology-and-pharmacology/rungs/030.md`: removed the dissection can-do, its safety entry and body mentions; LibreTexts title.
- `ladders/physiology-and-pharmacology/rungs/040.md`: added hands-3 dissection with safety entry and Safety text; prerequisites Biology 35 and Chemistry 25; removed the AP credential; new title, summary, evidence.
- `ladders/physiology-and-pharmacology/rungs/050.md`: AP Biology (4 or 5) credential and Credentials section; hands-2 reworded.
- `ladders/physiology-and-pharmacology/rungs/080.md`: safety entry for hands-1.
- `ladders/physiology-and-pharmacology/rungs/100.md`: head-1 at master's depth; DABT evidence note.
- `ladders/physiology-and-pharmacology/rungs/000.md`: wording.
- `ladders/physiology-and-pharmacology/ladder.yaml`: AP crosswalk to 50; DABT note; two who-masters lines.
- `docs/dossiers/physiology-and-pharmacology.md`: dissection at 40, AP at 50, sources opened in review.

## Sources opened in review
Verified: Medicines by Design open edition (Chemistry LibreTexts; public domain; opens with "ABCs of Pharmacology"), O*NET OnLine DABT certification summary (American Board of Toxicology; education plus work experience and an exam), BPS undergraduate pharmacology core curriculum (knowledge, skills, attitudes), SOT K-12 Toxicology Resource Collection, SOT Undergraduate Toxicology Curriculum Resources. All other URLs unverified.

## Safety Gate for Jordan
None. Lab work follows the approved Biology 35 and Chemistry 25 patterns, now prerequisites of rung 40; human tests at 30 use only harmless everyday activities; research rungs defer to institutional approvals.

## Ready to merge
Yes, as a Draft, after the shared-file follow-ups (breadth row, field-interests row) are made by the batch.
