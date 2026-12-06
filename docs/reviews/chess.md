# Review: Chess 0.1.0 (third reference ladder)

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the draft). Pull request #71, branch `ladder/chess`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (42 pass, 0 fail), `node tools/check.mjs` (all pass, 42 ladders) and `node site/build.mjs` (42 ladders, 411 rung pages) pass before and after the fixes.
2. **Structure matches Mandarin and Spanish.** `kind: reference`, `external_standard` as a list, light rung pages (Summary, Evidence; credentials and ways to learn in front matter), no `can_dos` on any rung, every rung 0 to 100 has a file. Version 0.1.0, status draft: right for a first reference draft.
3. **Format.** No ages, percentages, points or "children" in rung text (the dossier's "24-year-old" and "1.9 percent" are working notes, not rung text). No borrowed brand words, no kid data. No physical risk, so no safety section; the dossier points to US Chess's Safe Play policy.
4. **Nothing copied.** Only class and title names, rating numbers and links. Rung summaries are short and our own.
5. **Icon.** `icons/chess.svg` is a knight on a base: 48 canvas, ink 2.25 stroke, the knight is the one green idea, base in ink, no text. Contact sheet rendered at 64 and 24 px; reads as a knight at 24 px, not confusable with any existing icon or family icon. A game piece, not a weapon. Paired in `brand/ICON-MAP.csv`.
6. **Links.** Every URL returns 200 with a browser user agent except scouting.org (403 to scripts, known) and the US Chess rating specifications PDF (404; fixed, finding 2).

## The questions the Coordinator asked
1. **100 = US Chess 2200+ (National Master) or FIDE CM/FM: credible.** 2200 is where both federations draw "master": the US Chess class chart names 2200 to 2399 Master, and FIDE's rating-only titles top out at FM (2300, no norms; Title Regulations 2024, 1.3.1–1.3.4 checked). A highly capable, seriously trained 24-year-old can reach it; it is rare (about 2 in 100 regular-rated members in the archived distribution). IM (2400 plus norms) and GM (2500 plus norms) are professional strength and rightly past 100, as ILR's top is past 100 on the language ladders. Putting IM at 100 would crush Class A to Master into 80 to 95. Kept.
2. **Expert at 90, Classes J and I at 10: confirmed.** The archived US Chess distribution chart (uschess.org/archive/ratings/ratedist.php) lists Senior Master (2400 and up), Master (2200–2399), Expert (2000–2199), then Class A down to Class J in 200-point bands (Class I = 300–399 row checked). The April 2026 rating specifications confirm the absolute floor of 100, so Class J is effectively 100–199. Two classes per rung at 10 and 20 is a reasonable reading of how fast beginners move. Caveat (not blocking): the chart is an archived page (2004 data); the current specifications do not list class names.
3. **FIDE at same-number rungs: labelled.** The FIDE note and the scope both say the federations have no official conversion and the same-number placement is First Rungs' approximation; each rating is placed on its own. FIDE's 1400 floor and five-game first rating confirmed in the Rating Regulations (7.1.2, 7.1.4). Kept.
4. **Scholastic state-champion tournaments: demoted to a note (fixed).** Event names and school stages are right (Ashley K-3, first held 2026; Rockefeller elementary; Barber middle school; Denker high school; Haring girls K-12). But entry is a selection by state with no rating bar, so eligibility gives no strength, and the draft gathered no field-strength data; its own dossier called this the weakest part. Rungs 50–90 could not be justified, so the `external_standard` entry is removed, the four rung-summary sentences are cut, and the scope now names the tournaments as noted but not mapped, with the rating as the guide.
5. **US Chess norm titles: confirmed on uschess.org (fixed).** US Chess's own document, The US Chess Title System (Ratings Committee, Feb 2016, linked from the new.uschess.org home page), gives Fourth to First Category at 1200/1400/1600/1800, Candidate Master 2000, Life Master 2200 and Life Senior Master 2400, five norms each, with an established-rating requirement from Candidate Master up. The draft's levels were right; the source now cites US Chess instead of Wikipedia, Candidate Master's wording is exact, Life Master by norms is added at 100, and Life Senior Master is named past 100. Still on Wikipedia only: the National Master title (earned on reaching 2200, kept for life). No US Chess page opened at review states it; the source entry now says so.

## Findings, ranked
1. **Invitational placements were guesses presented as a standard (fixed).** Demoted to a scope note (question 4).
2. **Broken source link (fixed).** The July 2025 rating specifications PDF now returns 404; replaced everywhere with the April 2026 edition linked from the US Chess home page (same floor, provisional/established and Life Master floor rules).
3. **Norm titles rested on Wikipedia (fixed).** Now cited to US Chess's Title System document; Life Master by norms added (question 5).
4. **Not fixed, minor:** National Master still sourced to Wikipedia; class bands from an archived page; Lichess and Chess.com absent from ways to learn because they block link checkers (dossier notes it); the merit badge at 20 is a proposal, as labelled.

## Fixes made
- `ladders/chess/ladder.yaml`: norm-title block rewritten and re-sourced; invitationals block removed and noted in scope; spec link and source list updated; Original Life Master named; class-note wording (names and bands are US Chess's, placements ours).
- `ladders/chess/rungs/050.md`, `070.md`, `080.md`, `090.md`, `100.md`: invitational sentences cut; Candidate Master credential re-linked; Life Master routes.
- `ladders/chess/CHANGELOG.md`, `docs/dossiers/chess.md`: review fixes recorded.
- `ops/LOG.md`, `ops/QUEUE.md`: verdict recorded.

## Ready to merge
Yes, as a Draft. Nothing for Jordan beyond the existing reference-rung-page ruling (option B), which does not block.
