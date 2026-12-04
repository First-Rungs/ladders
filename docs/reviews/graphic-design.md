# Review: Graphic Design 1.0.0 (field ladder)

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the draft). Pull request #45, branch `ladder/graphic-design`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** After merging origin/main (one ops/LOG.md conflict, both sides kept): `npm test` (42/42), `node tools/check.mjs` (all pass, 18 ladders), `node site/build.mjs` (18 ladders, 165 rung pages) all pass. `npm run calibration`: no drift; Graphic Design adds no cross-ladder conflict.
2. **Format.** 11 rungs, 0 to 100 by tens, 59 can-dos, 4 to 6 per rung, head, hands and heart on every rung. Every can-do starts with "Can" and has a one-line mentor check. No ages, percentages or points; "kids", never "children"; no founding-maintainer words outside the credits. IDs follow `graphic-design-<NN>-<facet>-<n>`; version 1.0.0 is right for a first draft. Every rung has 3+ kinds of ways to learn.
3. **Calibration.**
   - **40, Graphic Arts merit badge.** Checked the badge page: printing processes (offset, screen, digital, relief, gravure), continuous-tone, line and halftone art, design and produce a printed piece and justify type and layout, print a run (20 to 50 copies), finishing and binding, careers. Rung 40's printing-methods, file-prep and print-a-run can-dos match; the real client, matching set and contrast check sit beyond the badge, which is right for "readiness, not requirement".
   - **50, SkillsUSA Advertising Design state medal.** The SLCC host page confirms the contest (written test, recreate an ad in industry software against the clock, a creative design problem). State at 50 and national near 60 is sound. The recreate-an-ad task is rightly kept out of the can-dos (automation check).
   - **60, AP 2-D 4 or 5 and Scholastic Graphic Design Gold Key.** College Board lists the course as "an introductory college course in 2-D art and design" and names graphic design among the work. The Scholastic categories page has a Graphic Design category (applied work with a defined use; work on existing brands must be original). Both match Writing (AP Language 60, Scholastic Gold Key 60) and Reading (AP Literature 60).
   - **80, NASAD-accredited BFA.** AIGA's degree page confirms that AIGA and NASAD treat the accredited four-year professional communication design degree as preparation for entry to the profession, and two-year programs as technical support preparation. 80 for the professional degree matches Writing and Nutrition.
   - **90 to 100.** Leading a client identity project to rollout with strategy, plan and budget (90); setting direction across brand and product, a design system with tokens and a contribution process, written team standards for AI, licensing and credit, mentees who lead, and declining harmful work (100). That is a credible highly capable 24-year-old a few years into practice, and art or creative direction sits correctly in Beyond 100.
4. **Accessibility accuracy.** Rung 40's "WCAG minimum for normal and large text" is SC 1.4.3 (AA), correctly not restating the ratios in rung text; the dossier's 4.5:1 and 3:1 are right. Rung 70's AA list (contrast, text alternatives, visible keyboard focus, resizable text) are all within AA conformance. Rung 20's grayscale check is a rough habit, not a WCAG claim, and is worded that way. Rung 50 adds "never color alone" with a simulator.
5. **Ethics strand.** Present at every rung from 10: say what was copied (10), only pictures one may use (20), Creative Commons and AI disclosure (30), sources in the portfolio (50), AI terms of use (60), rights in a job, confidentiality, respectful portrayal (70), refusing deceptive design (80), holding firm on honesty (90), team standards and declining harmful work (100). AIGA's Statement on AI (checked) supports disclosure and respect for authorship as used.
6. **Originality.** Grepped for National Core Arts Standards anchor wording and AIGA phrasing: none in rung text. NASAD's evaluation list (usefulness, usability, desirability, feasibility, viability, sustainability) is reworded in plain words at 80 head-2 and shortened; AP's term "sustained investigation" appears at 60 hands-1 as the program's name for the task, not its descriptor text.
7. **Safety Gate (ops/FOR-JORDAN.md).** Well framed: concrete risks (blades, inks and emulsions, heat presses; adult clients outside the family), tied to the two can-do IDs, three real options and a recommendation. It parallels the Entrepreneurship entry. All existing FOR-JORDAN entries kept.
8. **Sources and links.** All cited sources and non-Open-Library links resolve (aiga.org and scouting.org refuse scripts but load via fetch). Open Library was rate-limiting during this review; Logo Design Love (OL15474033W) matched; the other five work IDs were not re-checked.

## Findings, ranked
1. **Rung 100 is ambitious at the top (expert reviewers, not blocking).** A design system used by several teams and a mentee who now leads projects is at the high end for a few years of practice. Keep; flag to expert reviewers.
2. **Rung 70 assumes an internship or studio job.** Mentor checks lean on a printer, developer or senior designer. Fine for the rung, but a school-studio equivalent could be named in a later minor version.
3. **NASAD crosswalk URL points to AIGA, not NASAD.** Acceptable (AIGA's page states the standard), but a NASAD link would be stronger.
4. **Open Library IDs partly unverified** in this session (rate-limited). The nightly link check should cover them.

## Fixes made
- `ladder.yaml`: the merit badge source note said "raster and line art"; the badge asks for continuous-tone, line and halftone artwork. Corrected.
- `rungs/080.md`: credential issuer tidied (doubled parentheses in the rendered Credentials line).
- `CHANGELOG.md`: status line records this review.
- `ops/LOG.md`, `ops/QUEUE.md`: "needs review" replaced with this verdict.

## Ready to merge
Yes, as a Draft. Safety Gate awaits Jordan's ruling in the morning digest.
