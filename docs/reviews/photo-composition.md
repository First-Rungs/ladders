# Review: Photo Composition 1.0.0 (skill ladder)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #342, branch `parallel-05/photo-composition`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** The branch was behind main and its diff showed unrelated ladders as deletions; origin/main was merged in cleanly first. After that the diff touches only the allowed files. `npm test` (0 failures), `npm run check` (273 ladders, all pass) and `node site/build.mjs` (273 ladders, 2156 rung pages) pass before and after the fixes.
2. **Sources.** 16 URLs. Ten are already used in merged live ladders (4-H Illinois, Scouting America, NPPA, Content Credentials, Snapseed Help, Ted Forbes, Getty Education, Strobist, Routledge, the Photography field ladder) and count as checked. The six new ones were opened, all OK:
   - Purdue Extension Rule of Thirds handout: nine parts, four points of interest, horizons on a third line; nothing on breaking the rule. Matches the dossier.
   - Michigan State University course on Coursera: Glendinning and Sullivan; design elements (shape, texture, tone, line, pattern, color), visual weight, symmetry and asymmetry, peer review in each early module. Matches.
   - Magnum Contact Sheets: an exhibition and book showing how photographers chose and edited frames. Matches, and `kind: book` fits.
   - Google Keyword on Google Photos AI tools: generative Erase in Magic Editor, Magic Eraser, Portrait Light and a strength slider; no mention of labelling edits. Matches.
   - FTC consumer alert on deepfakes and the Take It Down Act: ask before sharing, do not share explicit images or deepfakes even as a joke, tell a trusted adult, platforms must offer removal. The source note overstated this as "never making or sharing altered images of real people" (fixed). The dossier said it was dated October 2026 while its address says September (fixed).
   - Apple Support camera tools: tap to focus and the Grid setting. Matches.
   No unverified links. No ways_to_learn link replaced.
3. **Originality.** Can-dos, summaries and bodies are in the ladder's own words. Nothing is copied from the Purdue, FTC or Google pages. The merit badge is cited, its title is not used for a rung, and institutions are credited as sources. The rung 4 example closely repeated Photography rung 20's grandparent-baking-bread example (our own text, but duplicated). It now uses a different scene (fixed).
4. **Template and voice.** There are 4 named rungs with 5, 5, 5 and 6 can-dos. Every rung has head, hands and heart. IDs follow `photo-composition-<order>-<facet>-<n>`. Every can-do starts with "Can" and has a mentor check. All required headings are present. Each rung has three or more ways_to_learn kinds. The voice is formal, uses "the learner", and has no kid/kids (only inside the FTC URL), no ages, percentages, hype or Patrol Family words.
5. **Calibration.**
   - **Photography rung 20 (claimed fully met), checked can-do by can-do:**
     - 00-head-1 by 1-head-1. 00-hands-1 and 00-hands-2 by 1-hands-1 and 1-hands-2. 00-heart-1 by 1-heart-1.
     - 10-head-1 by 3-head-1. 10-hands-1 and 10-hands-2 by 1-hands-1.
     - 10-heart-1 (say who took a photo when sharing it) was only partly met by 2-heart-1, which credited a borrowed idea (fixed, see findings).
     - 20-head-1 by 2-head-1. 20-hands-1 by 4-hands-1. 20-hands-2 by 4-hands-3. 20-hands-3 by 3-hands-2. 20-heart-1 by 4-hands-3 and 4-heart-1. 20-heart-2 by 4-heart-2.
     - 30-hands-2 and 30-heart-1 are also met. Exposure and copyright keep rung 30 out of reach.
     - Counting toward 20 is right.
   - **Filmmaking and Video rung 10, "part of a rung" reading:**
     - Rung 10 is met except `filmmaking-10-hands-3` (voice), as listed.
     - The listing missed rung 0: `filmmaking-00-head-1` (retelling a film's first, next and last and how a character felt) is not taught here (fixed).
     - The 20-head-1 and 30-head-2 "also met" claims hold.
     - The three-clip can-do (4-hands-2) fits a composition ladder because it is framed as shot sizes and steady framing. However, the scope said moving pictures belong to Filmmaking, which contradicted it (fixed).
   - The rungs step well from subject, to arrangement, to light and moment, to sequence and selection.
6. **Safety.**
   - Photographing people (rung 1): ask first, respect a no, parent or caregiver agreement for younger children, no strangers' children.
   - Location hazards (rung 3): an adult is present while the learner is a minor, following Photography rung 30. This also covers Filmmaking rung 10's street and water note.
   - Posting while a minor (rung 4): parent- or guardian-approved accounts only, no location tags, names, schools or routines, and a trusted adult and the platform's removal process for altered or explicit images.
   - Generative edits of real people (rung 4) are refused.
   - No Safety Gate is needed. This matches Photography rungs 0 to 40, and no approved gate pattern applies. Filmmaking rung 0's "parent sets up the device" note is ordinary care that Photography does not repeat, so it is not added.
7. **Automation check and icon.**
   - The AI can-do (4-head-1) compares an auto or AI crop with the learner's own, tells simple corrections from generative edits, refuses them in a true record and labels them elsewhere. That is properly simpler than Photography 60-head-2 (labelling heavy manipulation and AI) and leaves directing AI work to rung 90.
   - The icon uses a 48 viewBox, an ink stroke of 2.25, round caps, the secondary grid at opacity .45 and one green idea (the point on a crossing). It follows brand/ICONS.md.

## Findings, ranked
1. **Filmmaking rung 0 can-do missing from the met/unmet listing (fixed).** `filmmaking-00-head-1` is now listed as unmet on rung 4, in the scope, sources note, dossier, changelog and the batch-05 Coordinator note. A mentor signing the field rung now checks two can-dos.
2. **Photography 10-heart-1 only partly met (fixed).** `photo-composition-2-heart-1` now also asks the learner to say who took any photo they share, and its mentor check matches.
3. **Scope contradicted the rung 4 clips (fixed).** The scope now says the only video is three framed clips at rung 4, and that sound, storyboards and video editing belong to Filmmaking.
4. **FTC source overstated (fixed).** The source note now says "explicit images or deepfakes". The dossier gives the date from the address and notes that the ladder's wider no-generative-edits rule is its own.
5. **Rung 4 example duplicated Photography 20 (fixed).** It now uses a neighbour repairing a bicycle.
6. **Merge from main (done).** The branch was behind; origin/main was merged with no conflicts.
7. **Minor, not changed.**
   - 3-head-1 brings in hard and soft light, which Photography places at 40-head-1 in more depth (size, distance, shaping a portrait). The simpler reading is fine here.
   - Shared-file follow-ups (`builds_on` back-links on Photography and Filmmaking, ICON-MAP, institutions) are listed in batch-05 for the Coordinator.

## Fixes made
- `ladders/photo-composition/ladder.yaml`: the scope covers the clips and `filmmaking-00-head-1`; the calibration source note and FTC note are corrected.
- `ladders/photo-composition/rungs/thirds-lines-and-layers.md`: heart-1 text, mentor check and checklist line.
- `ladders/photo-composition/rungs/story-and-selection.md`: new example scene; the Credentials section lists `filmmaking-00-head-1` as unmet and the rung 0 can-dos that are met.
- `ladders/photo-composition/CHANGELOG.md`, `docs/dossiers/photo-composition.md`: the same filmmaking correction, plus the FTC wording and date.
- `ops/parallel-200/batch-05.md`: the Coordinator note names both unmet Filmmaking can-dos; the review verdict is recorded on the checklist line and the log line.

## Ready to merge
Yes, as a draft. There is no Safety Gate and nothing is held for Jordan. The shared-file follow-ups wait for the Coordinator, as listed in batch-05.md.
