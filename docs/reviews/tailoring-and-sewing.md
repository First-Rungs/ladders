# Review: Tailoring and Sewing 1.0.0 (field ladder, new draft)

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the draft). Pull request #81, branch `ladder/tailoring-and-sewing`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (42 pass, 0 fail), `node tools/check.mjs` (all 46 ladders pass) and `node site/build.mjs` (46 ladders, 458 rung pages) pass before and after fixes.
2. **Format.** Eleven rungs (every multiple of 10), 53 can-dos, 4 to 6 per rung, head, hands and heart on every rung. IDs follow `tailoring-and-sewing-<rung>-<facet>-<n>` (plain id; Sewing Basics holds a different name). New ladder, so no base-branch IDs to protect; 1.0.0 is right. Every can-do starts with "Can" and has a mentor check. No ages, percentages, points, "children" or borrowed brand words; no kid data. Founding maintainer credit matches the other ladders. No conflict markers.
3. **Links.** Every URL in the ladder, its rung pages and its sources returns 200 to curl.
4. **Sources checked by curl (the shared search budget was used up; no WebFetch used).**
   - Skills England, Bespoke cutter and tailor (ST0055): the current page (version 1.2, from 8 Dec 2025) confirms the name and the two options (Cutter, Tailor) and the employers (Savile Row and other bespoke houses). Its level loads by script, so the level was read from the version 1.0 page: Level 5, typically 24 months, options Cutter and Tailor, no set entry requirements but typically proficient in complex stitching. Confirmed.
   - Skills England, Garment maker (ST0846): Level 3, typically 24 months, approved for delivery; duties include working to specifications, hand work and reviewing fit, balance and drape. Confirmed; see finding 4.
   - Savile Row Bespoke Association apprentice scheme: 4 to 6 years cutting, 3 to 5 coats, 2 to 3 trousers; completion earns the Savile Row Bespoke Association Apprenticeship Diploma, assessed each June by a panel of master tailors from member houses. Confirmed. The page also presents The Golden Shears as a competition apprentices enter while qualifying (finding 3).
   - O*NET 51-6052.00: apprenticeship titles Alteration Tailor, Custom Tailor (Garment), Dressmaker, Shop Tailor (plus Furrier, Sample Stitcher), DOL-approved for registered apprenticeship. Confirmed.
   - FIT: Patternmaking certificate (draping, marker making, patternmaking, sample-making) and Menswear AAS (basic sewing and advanced tailoring techniques, required internship, a final collection). Confirmed.
   - CTDA: five classes (measuring, fitting and alterations, fabric, business, custom shirts, style) with exams, plus documented proof of more than four years in the custom clothing industry, for "Certified Custom Clothier". The draft's note left out the experience requirement (finding 5).
   - FCCLA Fashion Construction (display of skill samples), Wisconsin 4-H levels (beginner machine, seams, hem, casing, patterns; intermediate body analysis and fabric quality; advanced own pattern), Purdue/Indiana 4-H skills list (zippers, collar, sleeves, machine buttonholes in the grades 3 to 7 list), Sewing & Craft Alliance Trained Sewing Instructor (three-day teaching and business course for people who already sew). Confirmed.
   - Youth labor: DOL pages refused automated requests; 29 CFR 570.33 and the subpart E list were read on Cornell LII (finding 2).
5. **Originality.** Can-dos and pages are First Rungs' own wording; no Skills England, SRBA, FIT, CTDA, 4-H or FCCLA descriptor text is reused.
6. **Automation check.** Sound: software and 3D patterns are judged against a real fitting at 80, body-scan and AI-made patterns against a figure at 100; fitting, hand finishing, advice and training stay human.

## Points checked hardest
- **Rung 30 vs Sewing Basics' top rung.** Can-dos map one to one onto Sewing Basics' First Garment and Mending and Alterations rungs (measure and choose a size; judge a repair and how far a seam lets out; cut on grain, change length, casing, finished seams, try on before hemming; patch, hem to a worn mark, take in or let out; unpick and redo, mend for someone to what was agreed). Rung 30 asks nothing beyond them, and Evidence says finishing Sewing Basics shows the rung. One slip: the page listed `sewing-basics` `mend-and-alter` as a prerequisite of rung 30. That rung is the same level and also asks the kid to teach a beginner, so as a prerequisite it asked more than rung 30 itself. Removed (fixed). Rungs 10 and 20 match Needle and Button / Hand Sewing and Machine Basics; rung 20 reuses the Machine Basics gate, so no kid is gated twice.
- **Buttonholes, zippers, collars, sleeves start at 40.** Confirmed: none appear on 0 to 30; rung 40 opens all four plus darts, facings, knits and the serger.
- **Bespoke credentials at 90 and 100.** Names verified (above). Placement holds: a Level 5 two-year standard entered with complex stitching already in hand, and the SRBA maker diplomas, are bespoke level; the SRBA cutting diploma (4 to 6 years) with commission work at 100 fits a highly capable 24-year-old who started early, with the note that a fast learner reaches it at or just past 100. But rung 90 asks for both cutting and making, while each credential shows one half: ST0055 is taken as either the cutter or the tailor option, and an SRBA maker's diploma does not cover cutting (trousers narrower than coats). Notes and the rung 90 Evidence now say which half each shows (fixed).
- **U.S. registered apprenticeship at 80.** Holds. The 80 page asks for custom garments through a fitting, so alteration-only work does not reach it; first year at 60 is fair.
- **FIT at 70.** Menswear AAS fits (advanced tailoring through a collection). The Patternmaking certificate shows drafting and sample-making, closer to 60's drafting can-dos than to 70's tailored jacket; its crosswalk note already says so, but the rung 70 Evidence let it count alone. Evidence now names the Menswear AAS only and says what the certificate shows (fixed).
- **Rung 50 Safety Gate.** Well framed in `ops/FOR-JORDAN.md`: concrete options, recommendation, IDs that exist on the page, and the rule repeated at 60 where paying customers start. A separate rung 45 is not clearly better: no rung 50 can-do needs an industrial machine, so putting the machine gate on 50 simply clears it before the alterations room at 60. Review view added to the entry; entry and all others kept.
- **Youth labor rules.** The draft cited nothing (DOL not opened). 29 CFR 570.33 (read on Cornell LII) bars the youngest working teens from manufacturing workrooms and from power-driven machinery other than office equipment; the subpart E hazardous-occupation orders name no sewing machine or cloth cutter (the saw order defines band saws by teeth, which a smooth band-knife cutter is not clearly). Rung 60's safety note now cites 570.33 without ages and points to subpart E and state rules; source added to ladder.yaml; dossier and FOR-JORDAN updated (fixed).

## Findings, ranked
1. **Rung 30 prerequisite asked more than the rung (fixed).** Sewing Basics' top rung removed from rung 30's prerequisites.
2. **Youth labor rules uncited (fixed).** 29 CFR 570.33 cited on rung 60, age-free; source added.
3. **The Golden Shears in Beyond 100 (fixed).** SRBA presents it as a competition for apprentices while qualifying, so it is not a beyond-master marker; removed from the scope note, dossier updated.
4. **Bespoke and Garment maker credentials each cover part of their rung (fixed by note).** Rung 90: cutter vs maker halves; trousers narrower than coats. Rung 80: Garment maker Level 3 shows making and fit review against a specification, not customer fitting and alteration.
5. **CTDA note incomplete (fixed).** Adds the five exams and the years in the trade; stays knowledge only at 70.
6. **FIT Patternmaking certificate counted alone as rung 70 evidence (fixed).**

## Fixes made
- `ladders/tailoring-and-sewing/ladder.yaml`: Beyond 100 note; CTDA, Garment maker, Bespoke Level 5 and SRBA maker notes; 29 CFR 570.33 source.
- `ladders/tailoring-and-sewing/rungs/030.md`: Sewing Basics prerequisite removed.
- `ladders/tailoring-and-sewing/rungs/060.md`: youth-labor safety note.
- `ladders/tailoring-and-sewing/rungs/070.md`, `090.md`: Evidence.
- `ladders/tailoring-and-sewing/CHANGELOG.md`, `docs/dossiers/tailoring-and-sewing.md`: review fixes and sources opened.
- `ops/FOR-JORDAN.md`: youth-labor wording and review view in the Tailoring and Sewing entry (all entries kept).
- `ops/LOG.md`, `ops/QUEUE.md`: "needs review" replaced with this verdict; review entry added.

## Ready to merge
Yes, as a Draft. The rung 50 Safety Gate waits on Jordan in `ops/FOR-JORDAN.md`; as with other ladders, gates are ratified with the ladder and do not block merging a draft.
