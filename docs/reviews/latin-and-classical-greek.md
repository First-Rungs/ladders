# Review: Latin and Classical Greek 1.0.0 (field ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #390, branch `parallel-10/latin-and-classical-greek`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (0 failures), `npm run check` (309 ladders, all pass) and `node site/build.mjs` (309 ladders, 2400 rung pages) pass after the fixes. `api/_ladders.js` is unchanged.
2. **Format.** Authored field ladder, rungs 0, 5, 10, 15, 20, 25, then every ten to 100, each with a file. Three to six can-dos per rung, head, hands and heart on every rung, IDs `latin-and-classical-greek-<NN>-<facet>-<n>`, every can-do starts with "Can" and has a mentor check. No ages, percentages or points; "the learner" throughout; no "kid", Patrol Family idiom or hype. Required headings present. Duolingo is listed by name with `sponsor: false`, as on Spanish and Mandarin Chinese.
3. **Latin and Greek accuracy.** Restored classical pronunciation at rung 10 (hard c and g, v as w) is right. Sample sentences are grammatical ("Puella ambulat", "Marcus aquam portat", "Iulia rosam videt", "Salve! Mihi nomen est Maya"). The grammar order follows the usual school sequence: nominative and accusative of the first two declensions and present endings (15); three declensions and present, imperfect, future (20); all cases, prepositions and the perfect (25); five declensions and the full indicative, active and passive (30); subjunctive, participles, ablative absolute and indirect statement (40); dactylic hexameter (50). Authors fit their rungs (Phaedrus at 40; Caesar, Cicero's letters, Ovid, Xenophon at 50; Livy, Catullus, Homer, Plato at 70; Herodotus at 80). Greek starts as the alphabet at 10 and as sentences with the article at 25, with a Latin-only path, which is sensible.
4. **Exam placements.** National Latin Exam Introduction 20, Beginning 30, Intermediate 40, Advanced 50; National Greek Exam Introduction 30, Beginning 40, Intermediate 50, Homeric 60; AP Latin 60. Each note says "Proposal until the issuer or a maintainer confirms" and "Readiness, not requirement". The order is sensible: Greek is usually started later, so each Greek level sits one rung above its Latin counterpart.
5. **Calibration.** 0 to 30 has fine steps and real progress between them. 50 (authentic texts with a commentary) is the end of Explore; 60 (AP) to 70 (wide reading, composition) is the Commit zone; 80 is a strong classics undergraduate, 90 a capable graduate student or new teacher. Rung 100 as drafted leaned toward a senior teacher (leading a department, a commentary used in several schools) and had no reading can-do; fixed (finding 2). Against History, whose 80 is a thesis-writing undergraduate and 100 is master's-thesis depth, the ladder now lines up.
6. **Safety.** No physical risk; no Safety Gate needed.
7. **Automation check.** Rung 40 asks the learner to check a machine or published translation against the original; rung 100 now asks for the same judgement on a hard passage. Parsing and literal translation at 30 and 60 show how each form fits.
8. **Icon.** `icons/latin-and-classical-greek.svg`: 48 by 48, ink 2.25 round caps and joins, `fill="none"`, `<title>` set, one green idea (the Ionic capital). Contact sheet at 64 and 24 px beside History (hourglass), Archaeology (trowel and pot), Civics and Government (domed building), Museum Curation and Architecture: the single column reads at 24 px and is distinct from all of them. Civics also shows columns, but under a dome with a check mark; not confusable.
9. **Sources and links.** Six pages opened in review: AP Latin course page, Cambridge Latin Course (and its regional redirect to the Cambridge School Classics Project site), Dickinson College Commentaries, the Society for Classical Studies standards panel page, and the Hackett Familia Romana page (refused the automated fetch). Unverified: Hackett Familia Romana, Duolingo Latin, Classics for All, Logeion, Textkit, National Junior Classical League, Paideia Institute, Perseus (already live on Reading and Literature). The National Latin Exam and National Greek Exam pages were opened while drafting and not reopened.
10. **Originality.** Can-dos, summaries and bodies are in First Rungs' own words; nothing tracks exam or course wording.

## Findings, ranked
1. **AP Latin authors out of date (fixed).** The draft said AP Latin sets Caesar and Vergil. The current course page lists Vergil's Aeneid and Pliny the Younger's letters, with sight reading, translation and analysis. Rung 60, the crosswalk note, the AP source line and the dossier now say so. The rung 60 example (Aeneas and Dido, Aeneid 4) still fits.
2. **Rung 100 over-calibrated and missing reading (fixed).** "Lead a Latin or Greek department" and a commentary "used in several schools" read as several years into a career. Now: work at master's-thesis depth that readers in the field accept and use, a school course or reading group as the program example, plus a new hands can-do for sight reading in both languages and a new head can-do for judging a translation of a hard passage. Rung 100 now has six can-dos.
3. **Not-observable or misfaceted can-dos (fixed).** Rung 5 heart "Can enjoy trying old words" became trying new words aloud willingly; rung 20 "Can learn about two hundred words" became giving their meanings; rung 30 hands-2 ("Can explain Roman or Greek history and myth") was a head item and is now looking up a name in the notes or a reference and saying how it changes the meaning.
4. **Derivative example (fixed).** Rung 15's example said "porter" comes from "portat"; the path runs through French, so the example now uses "portable", matching the can-do.
5. **Not fixed, minor.** Textkit is listed as `kind: book` though it is a website offering books; on rung 80 it is the only book, so the kind was left. Rung 90 hands-1 bundles reading, a commentary and teaching; an expert may split it in a minor version. The dossier attributes the 2017 Standards to the American Classical League and the Society for Classical Studies; the panel page opened does not name them (believed right, unverified).

## Fixes made
- `ladders/latin-and-classical-greek/ladder.yaml`: AP Latin crosswalk note and source line (finding 1).
- `ladders/latin-and-classical-greek/rungs/060.md`: set authors (finding 1).
- `ladders/latin-and-classical-greek/rungs/100.md`: recalibrated, two can-dos added, summary, example and evidence updated (finding 2).
- `ladders/latin-and-classical-greek/rungs/005.md`, `020.md`, `030.md`: can-do wording (finding 3).
- `ladders/latin-and-classical-greek/rungs/015.md`: derivative example (finding 4).
- `docs/dossiers/latin-and-classical-greek.md`: AP authors and an Independent Review section on sources opened.

## Follow-ups
- `brand/ICON-MAP.csv`: add `latin-and-classical-greek,latin-and-classical-greek`.
- `ladders/reading` and `ladders/history`: add `latin-and-classical-greek` to their `builds_on` (this ladder lists them under `feeds`).
- Institutions: American Classical League, National Junior Classical League, College Board (AP Latin) as credential issuers, if not already listed.

## Ready to merge
Yes, as a Draft. No Safety Gate and no ruling needed.
