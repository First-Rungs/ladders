# Review: Italian 0.1.0 (reference field ladder)

Reviewed 6 Dec 2026 by an Independent Review run (did not write the draft). PR #777, branch `ladder/italian`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Same rungs as French, Spanish and German.** CEFR and ACTFL `level_mapping` blocks match French rung for rung (ACTFL spine, Distinguished = 100; B1 and B2 split across 40/50 and 60/70 and labelled as First Rungs' split). Light rung pages, no can-dos.
2. **CILS.** The Università per Stranieri di Siena levels page lists CILS A1, A2, UNO-B1, DUE-B2, TRE-C1 and QUATTRO-C2. Matches.
3. **CELI.** The CVCL (Perugia) pages list CELI Impatto (A1) and CELI 1 to 5 (A2 to C2), and CELI adolescenti for ages 12 to 18 at CELI 1, 2 and 3 (A2, B1, B2). Matches.
4. **PLIDA.** The Società Dante Alighieri page says PLIDA for adults offers A2, B1, B2, C1 and C2, and PLIDA Juniores (ages 13 to 18) offers A1 to B2. The draft listed an adult PLIDA A1 (fixed, below).
5. **AP Italian at 60.** The College Board course and exam description (apcentral PDF, read) states the Intermediate to Advanced ACTFL range and an upper-intermediate college equivalent, the same as AP French, German and Spanish Language. Consistent with #778.
6. **Rung 100.** Middlebury has no Italian translation and interpretation track, so rung 100 is set against the University of Bologna's second-cycle degree in Interpreting (Forlì). A sound choice of a leading institution; page resolves.
7. **Not copied; voice.** Summaries in First Rungs' words; "the learner"; "children" only in the heritage-speaker scope sentence; no ages in rung text beyond the publishers' own age bands for exam versions (as French's DELF Prim and junior notes); no brand words; no physical risk.
8. **Catalog and icon.** `catalog.csv` row (standards, priority 1, note); interests, riasec and traits rows use French's six careers and values; `icons/italian.svg` is the shared speech bubble with a green è, house style; `brand/ICON-MAP.csv` adds `italian,italian`.
9. **Links.** CILS, CVCL (both pages), PLIDA, Bologna, and the College Board pages return 200.

## Findings
1. **Rung 0 and rung 100 titles broke the 6 Dec ruling (fixed).** "Not started" and "Master level" are now "Before the first words" and "Italian for interpreting and translation".
2. **PLIDA A1 for adults does not exist (fixed).** A1 is offered only as PLIDA Juniores. The PLIDA note, the rung-20 mapping, the source line and rung 20's credentials, summary and evidence now say PLIDA Juniores A1.
3. **Minor, not fixed:** no dossier in `docs/dossiers/`.

## Fixes made
- `ladders/italian/ladder.yaml`: PLIDA note, rung-20 mapping, source line.
- `ladders/italian/rungs/000.md`, `020.md`, `100.md`.

## Ready to merge
Yes, as a Draft. Nothing for Jordan.
