# Review: Sign Making and Graphics Installation 1.0.0 (field ladder)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #601, branch `parallel-08/sign-making`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `node tools/check.mjs` passes (459 ladders) and `node site/build.mjs` builds 459 ladders and 3623 rung pages, before and after the fixes. `npm test` shows 223 passed and 1 failed. The failure is "field profiles ... most field ladders have an interest profile". This is a repository-wide threshold on `catalog/field-interests.csv`, fixed separately in PR #600. Sign Making has no row there yet and is listed among the ladders left out of the questionnaire. No shared catalog file was edited.
2. **Format.** Rungs 0 to 100 every 10. Each rung has 4 to 5 can-dos with head, hands and heart, and rung 100 now has 5. IDs follow `sign-making-<NN>-<facet>-<n>`. Every can-do starts with "Can". The mentor-check lists match the can-dos. There are no ages, points, percentages, "kid" words, hype or Patrol Family words. "The learner" is used throughout.
3. **Sources and links.** Five URLs were opened (see Points checked hardest). The rest are unverified: OSHA ladder-safety eTool, OSHA Outreach, Access Board chapter 7, WebAIM, Google Fonts Knowledge, Inkscape, Canva, 4-H, PBS KIDS, Sesame Street and Safe Kids. The OSHA aerial-lifts page returned an error to the fetch tool. It is still listed, marked unverified, because OSHA pages often block automated fetches.
4. **Originality.** The can-dos and summaries are First Rungs' own wording. Nothing tracks the wording of the Skills England standard or the PDAA page.
5. **who_masters.** It uses `basis: {method: authored}`, which is right because there is no O*NET occupation. It has five habits with work-style IDs, and none of them are gift words. Several rung claims did not match the can-dos, and those are fixed (finding 4).

## Points checked hardest
- **PDAA (printing.org): opened.** The page names one certification only, the PDAA Master Certification, open to installers at member companies. It names no separate tracks for vehicle and fleet, architectural films or rigid signage. The crosswalk, rung 60 and the ways to learn now use the real name, with a note that it tests vinyl installation and does not mean mastery of the whole trade. It stays at 60, matching the calibration target that certifications sit around 60.
- **Skills England st0824: opened.** It is the Signage technician standard: Level 3, 24 months, covering design, manufacture, fabrication and installation, with work at height on ladders and platforms. It supports rungs 50 to 60. The crosswalk note now says what it covers.
- **ISA careers page: opened.** It is a promotional page and names no specific roles. Its `used_for` is softened to background. The rung 80 title "Training and events" did not match the page and is retitled.
- **ISA Signs 101 videos: opened.** The videos cover visibility, contrast, sign height and "Life of a Sign". They fit rungs 10 and 20. The rung 50 title "how signs are made and installed" overclaimed and is retitled.
- **Calibration against Carpentry, Electrical Trade and Graphic Design.**
  - Rungs 0 to 30 are small steps. Rung 30's file can-do asked for colour modes, which Graphic Design places at 40. It is trimmed to vector versus raster and resolution.
  - Rung 50 (shop or apprentice with OSHA 10) sits level with Carpentry 50 and Electrical 50 to 60.
  - The top overshot. Rung 80 ran a whole shop (Electrical puts that at 100), and rung 100 "shapes the trade's standards" goes past a master craftsperson at 24.
  - Rung 80 is now running production or major projects. Rung 100 now runs a sign business (new `sign-making-100-hands-3`, matching Electrical 100). Its head can-do is a concrete project judgement instead of "at the depth of a master". Its heart can-do is mentoring and giving back through an association or apprenticeship assessment, not sitting on standards bodies.
  - There is no base license in this trade, so no 70 to 80 license anchor applies. Illuminated-sign wiring stays with licensed electricians.

## Findings, ranked
1. **Work at height had no gate (fixed; Safety Gate below).** Rung 50 puts the learner, who may be a minor, on install crews for walls, windows and vehicles. The only safety line was "where youth labor law allows". Lifts and roofs for minors were not named.
2. **Missing risks (fixed).**
   - Rung 40: power saws and routers cutting rigid panels.
   - Rung 50: solvent inks, cleaners and adhesives (ventilation and safety data sheets), heat guns, guillotines.
   - Rungs 50 and 60: minors never run lifts.
   - Rung 70: cranes and boom trucks, run by a qualified operator and rigger.
3. **PDAA credential misnamed (fixed).** See above.
4. **who_masters rung claims did not match can-dos (fixed).** These claims were removed or corrected:
   - "applies a wrap" at 50
   - "fall protection ... power isolation" at 60 and 70
   - "tests materials" at 40
   - "dates promised at 50 to 70"
   - "group mural" at 20

   Each habit now names rungs whose can-dos really contain it.
5. **Top rungs over-calibrated (fixed).** See above.
6. **Stepladder sign-off by a "mentor" (fixed).** Rung 40 now asks a qualified adult to watch several setups first, following the Technical Theater rung 25 pattern.
7. **Weak rung 0 resources (titles fixed).** PBS KIDS, Sesame Street and Safe Kids point to home or channel pages, and their titles claimed sign-specific content. They are now retitled honestly. A follow-up could swap in more specific pages.
8. **Spelling (minor, not changed).** The ladder uses British "colour". Graphic Design uses "color". There is no house rule yet.

## Fixes made
- `ladders/sign-making/ladder.yaml`: PDAA crosswalk name and note, st0824 note, source `used_for` lines, who_masters habit sentences, summary.
- `rungs/000.md`: heart-1 (walk signal instead of a stop sign); ways-to-learn titles.
- `rungs/020.md`, `030.md`: safety whys; 30 head-1 trimmed.
- `rungs/040.md`: safety for power saws and the stepladder sign-off.
- `rungs/050.md`: Safety Gate for work at height; chemical, heat-gun and machine safety; licensed electricians; video title.
- `rungs/060.md`: PDAA name; no minors on lifts.
- `rungs/070.md`: safety entry for cranes and crews; PDAA name.
- `rungs/080.md`: title and hands-1 recalibrated; hands-2 made concrete; resource title.
- `rungs/090.md`: PDAA name.
- `rungs/100.md`: title, head-1, heart-1 and body recalibrated; new hands-3 (runs a sign business).
- `CHANGELOG.md` and `docs/dossiers/sign-making.md`: record the gate and the recalibration.

## Safety Gate for Jordan
**Sign Making and Graphics Installation (draft, field ladder, PR #601): work at height at rung 50.**

The ladder teaches no fall-protection, rigging or electrical procedure. Through rung 40 the learner works from the ground or a low stepladder, and only after a qualified adult has watched them set it up and climb it several times. Power saws and routers on rigid panels stay with a qualified adult.

Rung 50 is the gate. Before any work above a low stepladder (extension ladders, scaffolds, lifts, roofs, vehicle tops), a qualified adult in charge of installs signs that the learner understands falls, dropped objects and ladder and scaffold rules, and knows the youth labor limits. That adult is present whenever the learner works at height. While the learner is a minor, federal rules keep them off aerial and scissor lifts and roofs, and keep the youngest working teens off ladders and scaffolds. Illuminated signs are wired only by licensed electricians.

Later rungs add the following:
- Rung 60: trained fall protection and authorised lift operators.
- Rung 70: cranes and boom trucks run by a qualified operator and rigger.

Options:
- (a) Approve as written. It follows the Technical Theater rung 45 and Carpentry 40 to 60 height pattern.
- (b) Move the gate to its own finer rung 45, like Technical Theater 45 and Electrical Trade 45, so a learner is cleared for height before shop work counts.
- (c) Keep minors off all work above a low stepladder at every rung.

Recommendation: (a). Rung 50 is the first page that puts the learner on install crews. The gate is signed by a qualified person, and federal law already bars minors from lifts and roofs. (c) is the cautious choice if adopters will read rung 50 as inviting school-age apprentices onto scaffolds.

## Ready to merge
Yes, as a Draft, once PR #600 clears the questionnaire threshold. The Safety Gate waits on Jordan and does not block merging a draft. Follow-ups for shared files:
- Add a `catalog/field-interests.csv` row. This needs O*NET proxy careers, for example 27-1024 Graphic Designers and 47-2141 Painters, Construction and Maintenance.
- Add this gate to `ops/FOR-JORDAN.md`.
- Consider `electrical-trade` and `carpentry` under related ladders.
- The ladder still uses the Graphic Design icon and needs an ICON-MAP row once it has its own.
