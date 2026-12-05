# Review: Microscopy 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Working tree, uncommitted.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 failures), `npm run check` (259 ladders, all pass), `node site/build.mjs` (259 ladders, 2070 rung pages) pass before and after fixes.
2. **Sources.** Six fetches, all on links the dossier marked cited but not opened. Society for Science PHBA rules: confirmed (no culturing at home even at BSL-1; unknown microbes BSL-1 only while sealed; nothing above BSL-2). NSTA Safety, 4-H STEM, HHMI BioInteractive: live and as described. Crash Course Biology topic page: live, with episodes on microscopes, the cell and mitosis. OpenStax Biology 2e: book page live; chapter contents not checked (unverified). The four sources the drafter opened (MSA K-12, FSU Molecular Expressions, Wisconsin 4-H DOTS, Stanford Foldscope), iNaturalist and Science Olympiad were not reopened (unverified by this review). No broken links found.
3. **Originality.** Wording is First Rungs' own; no merit badge text or title used (the ladder is named Microscopy, a plain field name, and no Scouting source is cited).
4. **Template and rules.** 5 named rungs, 3 to 6 can-dos each, head, hands and heart on every rung, every can-do starts "Can" and has a mentor check, IDs `microscopy-<order>-<facet>-<n>`, all headings present. No ages, points, percentages, "kid(s)", Patrol-Family words, hype or company apps (iNaturalist is a nonprofit tool; the AI app is unnamed).
5. **Calibration.** See below; `counts_toward: []` is correct.
6. **Safety.** Gated correctly; see below.
7. **Icon.** Follows the style (ink lines, one green element, the stage), reads as a microscope at 24 px on a rendered sheet beside Biology (magnifier and leaf), Lab Safety (goggles) and Chemistry. Not confusable.
8. **Automation check.** Sound: the AI app's identification and cell counts are things the learner checks against a key and their own count (rungs 3 and 5); focusing, slide-making, calibration, drawing and honest image handling stay hands-on.

## Points checked hardest
- **counts_toward [] (agree).** Under the strict rule a skill counts only toward a field rung its top rung fully meets. Biology 40: microscopy meets head-1 (cells, parts, division) and hands-1 (wet mount, low to high power, drawing to scale) but not inheritance, natural selection, the quadrat or transect survey, or the dissection heart can-do. Biology 20: the hand lens can-do only; not life cycles, adaptations, field-guide identification or rules of a place. Biology 0, 10, 30 and 35: not met by this ladder's own can-dos. Botany and Plant Science 10: the hand lens can-do only. Botany 20, 25, 30 and 40: need keying of plants, families, tissues, surveys and fair tests the ladder does not teach. Botany 35 is a separate plant lab gate (greenhouse, field plan) and is not met. No rung is fully met.
- **Lab gate on rungs 4 and 5 (agree).** Rung 4 lists `lab-safety-and-technique/ready-for-the-bench` (order 5, the Safety Gate) as a prerequisite, and its safety entries put stains, blades and lab specimens there with a qualified science teacher in the room. Rung 5 requires rung 4, so it sits behind the same gate, and its safety section repeats it. No new gate is written, matching the Biology 35 / Chemistry 25 pattern.
- **Nothing hazardous at home (agree).** Rungs 1 to 3 use a hand lens, a student or paper microscope, prepared slides and plain water wet mounts; onion skin is peeled by hand, not cut; pond water is collected with an adult, gloves on, never from scum or near sewage, returned the same day; no culturing at home (confirmed against Society for Science rules). Sun-through-lens and broken glass are covered. Stain steps are stated at the level of "draw the stain under the cover slip as the teacher directs", which is not a hazardous procedure.

## Findings, ranked
1. **Source notes said "not opened" for links now checked (fixed).** `ladder.yaml` and the dossier updated.
2. **Crash Course link was generic (fixed).** Rung 4's title now points to the microscopes, cell and mitosis episodes the page carries.
3. **Icon not yet in `brand/ICON-MAP.csv` (open).** Outside this review's files; for the Coordinator to add `microscopy,microscopy`.
4. **OpenStax chapter contents unverified (open, minor).** The book is already cited by Biology and Botany.
5. **Bundled can-dos (minor, not changed).** Rung 4 head-1 and rung 5 hands-2 each carry several parts; all observable. An expert may split them in a minor version.

## Fixes made
- `ladders/microscopy/ladder.yaml`: source notes for OpenStax, BioInteractive and the Society for Science rules now record this review's check.
- `ladders/microscopy/rungs/stained-cells.md`: Crash Course ways-to-learn title names the relevant episodes.
- `docs/dossiers/microscopy.md`: added "Opened by the Independent Review".

## Ready to merge
Yes, as a Draft. No new Safety Gate; rungs 4 and 5 reuse the live Lab Safety and Technique rung 5 gate. Finding 3 goes to the Coordinator.
