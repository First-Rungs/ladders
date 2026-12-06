# Review: Biology 1.0.0 (field ladder, new draft)

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the draft). Pull request #57, branch `ladder/biology`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (42 pass, 0 fail), `node tools/check.mjs` (25 ladders, all pass), `node site/build.mjs` (246 rung pages) and `npm run calibration` (drift 0, nothing explained or flagged for biology) all pass, before and after fixes.
2. **Format.** Twelve rungs (every multiple of 10 plus a Safety Gate at 35), 63 can-dos, 4 to 6 per rung, head, hands and heart on every rung. IDs follow `biology-<rung>-<facet>-<n>` (plain id; no skill ladder holds the name). New ladder, so no base-branch IDs to protect; 1.0.0 is right. Every can-do starts with "Can" and has a mentor check. No ages, percentages, points, "children" or borrowed brand words; no kid data. Founding maintainer credit matches the other ladders. No conflict markers.
3. **Icon.** `icons/biology.svg` (magnifying glass over a leaf, leaf in Rung Green) follows `brand/ICONS.md`: 48 canvas, ink stroke 2.25, round caps and joins, no fills, one green idea, `<title>Biology</title>`, two shapes. Rendered at 64 and 24 px beside Sciences & math (flask), Nutrition (apple), Food & farming (wheat) and Health & care: reads clearly and is not confusable. `brand/ICON-MAP.csv` row added. Watch for a future Horticulture icon not reusing a lone leaf.
4. **Links.** 9 spot-checked URLs return 200 (NC3Rs, CITI, NSF REU, NIH animal welfare, Crash Course, BioInteractive, NSTA, Society for Science vertebrate rules, OpenStax). CDC BMBL, scouting.org and FeederWatch return 403 to curl (bot blocking, as on earlier reviews); Utah, AP Biology, USABO, ISEF and the biological agents rules opened through the fetch tool.
5. **Sources spot-checked.**
   - **USABO (usabo-trc.org, About the Exams):** round 1 Online Open Exam for any high school biology student, with Certificate of Merit and Honorable Mention certificates; round 2 Online Semifinal for top Open scorers who are US citizens or permanent residents (its own awards: Recognition of Academic Excellence, Honorable Mention, Certificate of Merit); round 3 National Finals for the top Semifinal scorers (National Finalist). Names confirmed; see finding 1.
   - **AP Biology (College Board):** "introductory college-level biology course", eight units from Chemistry of Life to Ecology, science practices including statistical tests and argumentation. Confirmed; 60 matches AP placements on Reading, Writing and Graphic Design.
   - **Regeneron ISEF:** finalists come from affiliated fairs and are judged by doctoral-level scientists; 22 categories, none called "life science". See finding 2.
   - **Potentially Hazardous Biological Agents rules:** no student work above BSL-2; BSL-1 in a BSL-1 or higher lab with a supervisor; BSL-2 in a BSL-2 lab with a Qualified Scientist; no culturing at home; unknown cultures count as BSL-1 only while the dish stays sealed (opening it except for disposal needs BSL-2); prior approval by a fair SRC, IBC or IACUC. Rung 35, 50 and 70 wording matches.
   - **University of Utah Biology MS outcomes:** six outcomes (conduct original research, literature mastery, communicate the research, a publishable thesis, a grant proposal, a professional portfolio). Rungs 90 and 100 paraphrase them; nothing copied. See finding 3.
6. **Originality.** Can-dos, summaries and pages are First Rungs' own words; no NGSS performance expectation, merit badge, AP or USABO text reused.
7. **Automation check.** Sound: rung 20 checks an ID app against a field guide; 70 checks AI-drafted code; 100 judges predicted structures, automated image counts and literature summaries against data.

## Points checked hardest
- **Safety Gate at 35, before dissection and microscopes at 40.** Clear and correctly placed: chemicals (label and safety data sheet), sharps (own can-do and disposal), bench practice, biosafety levels 1 to 4 by name with student work stopping at 2, a sealed unknown dish, and reporting accidents at once. Sign-off by a science teacher or lab supervisor, an adult always in the lab. Rung 40's microscope, field-survey and dissection safety entries point back to the gate; culture work waits until 70. The `ops/FOR-JORDAN.md` entry names chemicals, sharps and BSL 1 to 4, gives three options and a recommendation. Review added a note: option (b) mostly restates the ladder (rung 40 surveys are always with an adult; rung 80 already asks for first aid), so the real choice is (a) or (c). Agrees with (a).
- **AP Biology 4 or 5 at 60.** Sound (see above).
- **USABO at 50/60/70 (fixed).** The draft put Open Exam Certificate of Merit at 50 and Open Exam Honorable Mention at 60: two certificates from the same exam that differ too little to span a full rung, and it left the Semifinal and Finals sharing 70. Re-cut to the three rounds: Open Exam certificate (either) at 50, Semifinal at 60, National Finalist at 70, with a note that the Semifinal is limited to US citizens and permanent residents, so a strong Open result is equal evidence for others.
- **ISEF finalist at 70 beside undergraduate research.** Sound: finalists are judged by doctoral-level scientists and often did their projects in research labs; rung 70's can-dos (primary papers, protocols, notebooks, sterile BSL-1 culture, checked code, honest reporting, approved protocols after training) fit a strong high school researcher in a summer program as well as an undergraduate.
- **100 anchored on one university (fixed by wording).** The rung pages themselves describe a research master's graduate in general terms. The dossier said Utah's outcomes "set the bar" and the source line said "defining rungs 90 and 100". Reframed in the dossier, source, crosswalk note and rung 100's ways-to-learn title as one worked example of research master's outcomes, not the standard. The credential name keeps the "(example, …)" form Robotics already uses for Carnegie Mellon.
- **Ethical treatment of animals.** Present at every stage: gentle handling and release (0, 30), backboned animals only watched at home (30), respectful dissection or a virtual alternative (40), the 3Rs and no studies causing more than brief, slight discomfort or death (50), approved animal care protocols after training and no euthanasia by pre-college students (70), committee approvals (90), responsibility for the animals in a project (100).

## Findings, ranked
1. **USABO bands (fixed).** As above. `ladder.yaml` crosswalk and source note, rungs 50, 60 and 70 credentials, dossier, CHANGELOG.
2. **ISEF "life science category" is not an ISEF category (fixed).** Renamed to "in a biology category", with example category names in the note (rungs 50 and 70, crosswalk, dossier).
3. **Utah MS presented as the bar (fixed).** Dossier, source `used_for`, crosswalk note, rung 100 ways-to-learn title.
4. **FOR-JORDAN option (b) overlaps existing safety entries (noted, entry kept).** Review note added to the entry; all other entries untouched.
5. **Three URLs 403 to curl (minor).** Bot blocking; the nightly link check will cover them.

## Fixes made
- `ladders/biology/ladder.yaml`, `rungs/050.md`, `060.md`, `070.md`, `100.md`, `CHANGELOG.md`, `docs/dossiers/biology.md`: findings 1 to 3.
- `ops/FOR-JORDAN.md`: review note on the Biology entry.
- `ops/LOG.md`, `ops/QUEUE.md`: "review pending" replaced with this verdict.

## Ready to merge
Yes, as a Draft. The rung 35 Safety Gate waits on Jordan in `ops/FOR-JORDAN.md`; as with Carpentry, Culinary Arts and Robotics, gates are ratified with the ladder and do not block merging a draft.
