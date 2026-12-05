# Review: Logo and Poster Design 1.0.0 (skill ladder)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #177, branch `parallel-05/logo-and-poster-design`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 failures), `npm run check` (110 ladders, all pass) and `node site/build.mjs` (110 ladders, 957 rung pages) pass before and after the fixes. Against the merge base, the diff touches only `ladders/logo-and-poster-design/`, `docs/dossiers/logo-and-poster-design.md`, `icons/logo-and-poster-design.svg` and `ops/parallel-200/batch-05.md`, plus this review. (A plain diff against the current `origin/main` also shows other batches' ladders, because main has moved on since the branch was cut. The branch does not change those files.)
2. **Format.** Five named rungs, 27 can-dos (5, 5, 5, 5, 6). Every rung has head, hands and heart. Every can-do starts with "Can", is a yes-or-no observable and has a mentor check that matches the body list. IDs use the rung order (`logo-and-poster-design-5-heart-2`). Each rung has at least three kinds of ways to learn. All required headings are present. Version 1.0.0, status draft, credited to "First Rungs".
3. **Voice.** Formal and plain, with "the learner" throughout. It has no "kid" or "kids" outside the proper names Tate Kids and Art for Kids Hub. It has no Patrol Family idiom, hype words, ages, points or percentages.
4. **Originality.** The can-dos, summaries and scenes are First Rungs' own words. The Graphic Arts merit badge is cited only as a youth source and a way to learn at the top rung, not under its title as ours, and no Scouting text is used. The OFL FAQ and Creative Commons are pointed to and not restated. Inkscape, SIL, Google, CalArts, AIGA and W3C are credited.
5. **Automation check.** It is sound. AI can now make a logo or layout on request, so the ladder keeps the parts that stay human at this level: writing the brief, testing a mark small, in one color and reversed, judging an AI-made mark against the brief, and disclosing how each piece was made. A mentor may supply the AI example, so the learner never has to use an AI tool.
6. **Icon.** It follows brand/ICONS.md: a 48 by 48 canvas, ink at 2.25, one green idea (the triangle mark at the head of a poster sheet), a title and three shapes. It reads at small size. It cannot be confused with Graphic Design's three loose shapes or Digital Illustration's screen and stylus.

## Calibration against Graphic Design (counts toward 30)
Every Graphic Design 30 can-do is fully met:
- The typeface kinds and their uses: rung 3 head 1.
- Reading a Creative Commons license: rung 4 head 1.
- A one-page layout on a grid with alignment and white space: rung 4 hands 1.
- A palette from a color scheme used consistently: rung 4 hands 2, which goes further and keeps the palette across a logo and a poster.
- Critique given and taken: rung 4 heart 1.
- Saying when AI made or changed a piece: rung 5 heart 2.

Graphic Design 10 and 20 are met along the way: reading order (rung 3 head 2), digital layout and the room and grayscale tests (rung 3 hands 1 and 2), and image permission (rungs 4 and 5).

Rung 5 also covers two of the six Graphic Design 40 can-dos, raster and vector with RGB and CMYK, and a matching set. It covers part of a third: ideas shown to the person the design is for (rung 2) and delivery by an agreed date (rung 5). It leaves out printing methods, a print-ready file with bleed and a print run, the WCAG contrast check, and a brief from a real person outside the family. So **30, not 40, is right**, and `next` pointing to Graphic Design 40 is right.

The rungs step evenly. Rung 1 (markers and basic shapes) sits near Graphic Design 10. Rungs 2 and 3 sit around 15 to 25. Rung 4 is 30. Rung 5 is a stretch past 30. This suits the many learners in the 0 to 30 zone.

## Overlap with Digital Illustration
The two ladders have distinct scopes. Digital Illustration covers raster painting, layers, characters and comics. This ladder covers vector marks, type, grids and palettes. Each ladder's scope hands the other's work across. Rung 5 deliberately mirrors the structure of Digital Illustration's Ready to Share: export twice and compare the print, an AI result set beside one's own plan, and a credit note that names AI. The objects differ (a vector logo and poster in a PDF here, a painted picture there), and so does the yardstick (a written brief here, the learner's own sketch there). A learner who climbs both meets the same habits twice in two crafts. That is acceptable, but an expert reviewer may want to vary the wording. Not blocking.

## Sources
Ten URLs were opened with WebFetch. The 9 ways-to-learn and source URLs already used in merged ladders count as previously checked.
- **SIL Open Font License FAQ:** ok. The FAQ allows logos and posters, including commercial work, with no extra permission. Credit on the artwork is optional. The fonts may not be sold by themselves. All three dossier claims are confirmed.
- **Inkscape tutorials page:** ok. Basic, Shapes and Advanced are "highly recommended for beginners".
- **Inkscape Elements of design:** ok. The page names more elements (texture) and more principles (pattern, gradation, composition) than the draft listed, so the wording was changed to "among them" (fixed).
- **Google Fonts Knowledge, Choosing type:** ok, but only the description loads; the lessons render with scripts. This matches what the dossier says.
- **Graphic Arts merit badge (Scouting America):** ok. The page lists printing processes, artwork types, designing and printing a piece, finishing and binding, and careers. This confirms it sits above this ladder, at about Graphic Design 40.
- **CalArts Introduction to Typography (Coursera):** ok.
- **"Brand New Brand (CalArts, Coursera)" at coursera.org/learn/brand:** wrong course. It opens Brand Management (University of London and London Business School). It was replaced with https://www.coursera.org/learn/brand-new-brand, which was opened and is the CalArts course (fixed).
- Totals: 10 URLs opened (7 ok, one wrong link fixed, plus its replacement checked). The 9 reused links were not reopened.

## Safety
No Safety Gate is needed, and the drafter was right not to add one. The ladder uses paper, markers, safety scissors, ordinary computers and home or library printers. Its safety entries are sound:
- Designing for someone outside the family, with a parent or mentor involved (the Graphic Design 40 wording).
- AI tools only within their own rules, through an account an adult controls, with no uploads of real people or other designers' work.
- Posting while a minor.
- Trimming with scissors or a guarded hand trimmer only. Guillotines and shop machines wait for Graphic Design 40 and a qualified adult.

## Findings, ranked
1. **Wrong course link at rung 5 (fixed).** "Brand New Brand" pointed to a different Coursera course. The same wrong link is live on Graphic Design rung 90. That ladder is outside this PR, so it is logged under Follow-ups in batch-05.md.
2. **Inkscape elements and principles listed as complete (fixed).** They were a subset. The ladder.yaml `used_for` and the dossier now say "among them" or "such as".
3. **Parallel wording with Digital Illustration rung 5 (open, minor).** See the overlap section above.
4. **Rung 5 reaches into Graphic Design 40 content (note).** It covers raster and vector, RGB and CMYK, and a matching set. That is fine as a stretch, and counts_toward stays at 30 because three of the six Graphic Design 40 can-dos are missing.

## Fixes made
- `ladders/logo-and-poster-design/rungs/print-screen-and-critique.md`: Brand New Brand URL corrected.
- `ladders/logo-and-poster-design/ladder.yaml`: Inkscape Elements of design `used_for` reworded.
- `docs/dossiers/logo-and-poster-design.md`: Inkscape elements wording, and a note on the corrected Coursera link.
- `ops/parallel-200/batch-05.md`: follow-up for the wrong link on Graphic Design rung 90.

## Ready to merge
Yes, as a Draft, once checks pass. No Safety Gate goes to Jordan.
