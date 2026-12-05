# Review: Calligraphy and Lettering 1.0.0 (skill ladder)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #189, branch `parallel-05/calligraphy-and-lettering`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 failures), `npm run check` (118 ladders, all pass) and `node site/build.mjs` (118 ladders, 1024 rung pages) pass before and after the fixes. Against the merge base, the diff touches only `ladders/calligraphy-and-lettering/`, `docs/dossiers/calligraphy-and-lettering.md`, `icons/calligraphy-and-lettering.svg` and `ops/parallel-200/batch-05.md` (plus this review). The branch is behind main, so a plain diff against `origin/main` shows other ladders' later merges as deletions; that is not part of this change.
2. **Format.** Five named rungs, 21 can-dos (4 to 5 per rung). Head, hands and heart on every rung. IDs use the rung order (`calligraphy-and-lettering-4-head-1`), as ruled for skill ladders. Every can-do starts with "Can", is yes/no observable and has a matching mentor check, repeated in the body. Required headings present. Ways to learn have 3 or more distinct kinds on every rung. Credential crosswalk uses the rung order (4), as other skill ladders do.
3. **Voice.** Formal and plain; "the learner" in summaries; no kid/kids, Patrol Family idiom, hype words, ages or percentages. "Younger children" in a safety line is allowed. Credit is "First Rungs".
4. **Rung logic.** Tools and Strokes, Foundational Hand, Italic and Brush, A Finished Piece, Lettering and Fonts. Each is a real step up, and the order (foundational before italic, per the broad-edge teaching tradition and the CLAS Certificate script list) is sound for rungs 0 to 30 learners.
5. **Originality.** Can-dos, summaries and bodies are First Rungs' own words. CLAS and Cal Poly Pomona material is summarised, not reworded line by line. No merit badge title is used. CLAS, Friends of Calligraphy, Cal Poly Pomona and Johnston are credited as the sources they are.
6. **Automation check.** Sound. Script fonts and AI tools make finished-looking lettering; the ladder keeps spacing by eye, page planning, distance and grayscale checks, judging AI or font output against a trained eye, and disclosure. A mentor may supply the AI example, so no learner has to use an AI tool.
7. **Icon.** Nib in ink with its slit, green broad-edge ribbon stroke. One green idea, ink and Rung Green only, no fills, `<title>` set. Rendered at 64 and 24 px beside Writing, Creative Writing and Logo and Poster Design: reads at 24 px and is not confusable with them.

## Sources
New URLs opened with a web fetch (5, all OK):
- CLAS Certificate of Calligraphy: confirmed one script per entry on three sheets; scripts include Foundational Hand, Basic Italic, Roman and italic capitals, uncial, blackletter and copperplate; no pass mark; every assessed entry is awarded a certificate, with a mark for each of five aspects and written comments; the page flags poor placement on the paper and poor spacing of letters and words. Entered by post for a fee.
- CLAS Ladder of Progress: confirmed Certificate, then National Diploma (Foundation, Intermediate, Advanced), then Fellow; the Diploma is "an assessment procedure", not a course, for Western, Roman-alphabet calligraphy.
- Friends of Calligraphy resources: confirmed guilds by US state and Canadian province, supply sellers and lecture and instructional videos.
- Cal Poly Pomona calligraphy and illumination guide: confirmed three traditions (European, Islamic, East Asian) and five Latin hands (uncial, Carolingian minuscule, blackletter, italic, roundhand).
- Project Gutenberg, Johnston, Writing and Illuminating, and Lettering: confirmed free, public domain in the USA.

The other 10 URLs (Google Fonts Knowledge, SIL OFL FAQ, Butterick's Practical Typography, AIGA Statement on AI, Common Sense AI Literacy Lessons, CalArts Introduction to Typography, GIMP, National Core Arts Standards PDF, Tate Kids, Cooper Hewitt video channel) are already used in merged live ladders and count as previously checked. None unverified.

## Points checked hardest
- **counts_toward Graphic Design 20: right, and every can-do is fully met (after fix 2).** 20-head-1 (first, second, third) is rung 4 head 1. 20-hands-1 (a poster, card or slide in a digital tool, text and a picture lined up along shared edges) is rung 5 hands 1, scanned lettering placed beside type in a digital card, poster or slide. 20-hands-2 (across-the-room test and fix) and 20-hands-3 (strong light and dark difference checked in grayscale) are rung 4 hands 2. 20-heart-1 (only pictures the learner may use, and say where each came from) is rung 5 heart 1. Graphic Design 10 is met along the way (emphasis by size and weight, contrast, "I copied this from" at rung 3 heart 1). Graphic Design 30 is not met: no grid layout, color palette from a scheme, Creative Commons license reading or give-and-take critique. So 20 is the right target, and `next: graphic-design 30` from the top rung is right.
- **CLAS crosswalk claim: accurate, with one overstatement fixed.** The note said "every entry gets a certificate"; the page says every assessed entry. It now also says the work is sent by post for a fee and compared with national standards. Mapping the Certificate to rung 4 as outside feedback rather than proof of a rung is sound: it assesses one script, which rungs 2 and 3 cover, and judges placement and spacing, which rung 4 adds; with no pass mark it cannot prove a rung. The Diploma levels sit above this ladder, as the dossier says.
- **Safety: no Safety Gate needed.** Ready-made nibs, brush pens and AP-sealed water-based inks stay below the approved patterns (Drawing and Painting 25 for artist-grade materials; Culinary Arts 15 knives). Knife-cut quills and reed pens, solvent inks and gilding are named as out of scope. Safety entries cover dip nibs and bottled ink, lettering for someone outside the family, AI tools within their own rules through an adult-controlled account, and posting while a minor. No gate added.

## Findings, ranked
1. **Rung 5 hands 1 did not name a card, poster or slide (fixed).** Graphic Design 20 hands 1 asks for a poster, card or slide in a digital tool; "a simple digital layout" left room for doubt. The can-do and its mentor check (now a watched task) name a digital card, poster or slide. Text change on a 1.0.0 draft not yet merged; ID unchanged.
2. **Crosswalk note overstated the CLAS Certificate (fixed).** "Every entry" is now "every assessed entry", with the five marked aspects, written comments, postal entry and fee.
3. **Heritage Crafts parent left for later (open, not blocking).** Already logged under Follow-ups in batch-05.md; decide `counts_toward` once Heritage Crafts is live.
4. **Rung 1 head 2 asks for a stroke with a pointed pen (minor, not changed).** A family must buy a pointed nib and holder for one can-do. Acceptable at this cost; an expert may let a mentor's demonstration stand in.
5. **Spelling (minor).** "practise" and "neighbour" beside "center" and "color"; no house rule yet.

## Fixes made
- `ladders/calligraphy-and-lettering/ladder.yaml`: CLAS credential crosswalk note corrected and filled out.
- `ladders/calligraphy-and-lettering/rungs/lettering-and-fonts.md`: rung 5 hands 1 text and mentor check (front matter and body) name a digital card, poster or slide.
- `docs/reviews/calligraphy-and-lettering.md`: this review.

## Ready to merge
Yes, as a Draft. No Safety Gate; Follow-ups for the Graphic Design back-link, ICON-MAP row, institutions and Heritage Crafts are already in batch-05.md.
