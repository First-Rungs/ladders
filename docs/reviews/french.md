# Review: French 0.1.0 (third reference ladder)

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the draft). Branch `ladder/french`, uncommitted in the worktree.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (102 pass, 0 fail), `BASE_REF=origin/main npm run check` (all pass, 55 ladders), `node site/build.mjs` (55 ladders, 555 rung pages) and `npm run calibration` pass before and after the fixes. Calibration shows no French drift; French appears only under "within one ladder" (DELF, DELF Prim, DELF junior, DALF, TCF, TEF and the OPI listed on each rung they cover), as Spanish and Mandarin do.
2. **Same rungs as Spanish.** The CEFR and ACTFL `level_mapping` blocks are identical to Spanish's (checked by parsing both files). Only their notes differ, by one added sentence each ("Same placement as the Spanish and Mandarin Chinese ladders"; "(First Rungs' placement)" after Distinguished = 100). Rung titles, the rung-10, 50, 90 and 100 summaries and the evidence pattern follow Spanish.
3. **DELF and DALF, DELF Prim, DELF junior and scolaire, TCF, TEF.** All sit where the CEFR level they report sits, as DELE and SIELE do on Spanish. Every B1 and B2 split is labelled First Rungs' own in the note, and the rung pages say a DELF diploma shows the level, not its half. DELF Prim A1.1 at rung 10 is labelled as our placement. DELF Prim is not listed above rung 30 and DELF junior not above 70, which is right.
4. **Credential crosswalk.** Consistent with Spanish: Seal of Biliteracy about 40 (varies by state or district), AP French Language and Culture 50 (same as AP Spanish Language), ACTFL OPI rates 10 to 90 and is listed at 60, Middlebury MA at 100, all marked as proposals. No AP French literature exam exists, so nothing sits at 70; the dossier says so. The Middlebury Institute French Translation and Interpretation page resolves and lists Translation, Translation and Interpretation, and Conference Interpretation.
5. **Reference-ladder rules.** `external_standard` is a list of five standards side by side; no `can_dos`; summaries are short and in our own words. Spot-check against the usual CEFR, ACTFL and DELF wording (for example "slowly and clearly", "prepared to help", "spontaneously", "paragraph-length", "with ease", "virtually everything") found none of it. coe.int and France Éducation international cannot be read by automated clients, so the check was against known descriptor phrasing rather than the live pages.
6. **Voice.** No ages, percentages or points; no "kid" or "kids"; "the learner" throughout; "children" only in the scope's heritage-speaker sentence (allowed). No borrowed brand words. No physical risk, so no safety section.
7. **Icon.** `icons/french.svg`: `viewBox 0 0 48 48`, ink `#14181F` 2.25 round caps and joins, `fill="none"`, `<title>French</title>`. The same speech bubble as Spanish and Mandarin with one green idea, ç, a real script mark (the same rule Spanish applies with ñ). Contact sheet rendered at 64 and 24 px: the cedilla reads at 24 px and ç, ñ and 中 are distinct. Not the Language & communication family icon (two bubbles). `brand/ICON-MAP.csv` adds `french,french`.
8. **Links.** `tools/linkcheck.mjs` on a copy of `ladders/french` alone: 26 unique links, all pass except coe.int (403 to link checkers, known on Spanish and Mandarin). Every rung has 3 distinct `ways_to_learn` kinds, all https. Duolingo, Kwiziq, Anki and Le Robert are commercial or freemium products shown plainly by name with `sponsor: false`, which is accurate (none is a sponsor) and matches how Spanish lists Duolingo, SpanishDict and Anki.

## Findings, ranked
1. **TEF A1 to C2 rested on an inactive register record, and one claim was wrong (fixed).** The draft tied the TEF to CEFR A1 to C2 through France Compétences RS319 (inactive since 2021) and said TEF IRN "reports A2 to B2". The publisher's TEF IRN results page (lefrancaisdesaffaires.fr) says the tests are assessed on the CEFR scale, A1 to C2, with below A1 when A1 is not reached, and links a TEF to CEFR correspondence table (a 2024 PDF matching scores out of 699 to the CEFR in bands of 100; it read once in review and now returns 404, so it is not cited). The TEF note now cites the publisher, drops the A2-to-B2 claim, and says versions made for one use may set their own required level. The results page is added as a source; the dossier explains.
2. **France Éducation international link-check claim was not reproducible (fixed in the dossier).** The dossier said a made-up path returns 404. From here, the real paths, a made-up path and `/diplome/delf-junior` all return the same 200 holding page (2,065 bytes). The URLs were instead confirmed by search-engine listings of the same paths (delf-tout-public, delf-prim, delf-junior-scolaire, tcf-tout-public; dalf is the long-standing path). The dossier now says this.
3. **Not fixed, minor (follow-ups):**
   - TCF C2 and TEF C2 stop at rung 90 ("top of the scale"), while CEFR C2 and DALF C2 also reach 100. Defensible (a test band is not a diploma), but it reads inconsistently on the standards table. A maintainer could add a rung-100 row for each, as DALF has, or keep 90 and say why.
   - Rung 90's "(the tops of their scales, for speaking and writing)" is carried over from Spanish and is unclear; it means ACTFL's speaking and writing crosswalk. Fix on both ladders together.
   - The OPI is listed from rung 10 here and on Spanish, but from 30 on Mandarin (already noted in the Spanish review).
   - `feeds: [reading, writing]` as on Spanish and Mandarin.
   - coe.int returns 403 to link checkers (known). France Éducation international's bot check makes its URLs unprovable by status code; the nightly link check will pass them whether or not they exist.
   - The dossier's ACTFL crosswalk facts were not reopened for this draft (relies on the Spanish and Mandarin reviews, which read the PDF).

## Fixes made
- `ladders/french/ladder.yaml`: TEF note rewritten and TEF IRN results page added as a source (finding 1).
- `docs/dossiers/french.md`: TEF section, link-check note, the `/diplome/delf-junior` claim and the sources list (findings 1 and 2).

## Ready to merge
Yes, as a Draft, after the pull request is opened. Nothing for Jordan beyond the existing reference-rung-page ruling (option B), which does not block.
