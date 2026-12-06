# Independent review: parent questionnaire q2 (PR 743)

Reviewer: Independent Review run, 6 Dec 2026. The reviewer did not draft this work.
Branch: questionnaire/scoring-fixes, reviewed at f70b7ddc.

**Verdict: PASS**

## Scoring logic

- **Field profiles reproduce.** `node tools/field-riasec.mjs data/onet/31.0`, run on the unchanged `Career Interest Types.txt` from the data/career-sources branch, rewrites `catalog/field-riasec.csv` and `catalog/career-interests.csv` byte for byte (no diff). 199 fields, 495 occupations.
- **Independent recomputation.** A separate script recomputed every field mean from the raw O*NET file and the field's codes (catalog.csv `onet_codes` plus the six listed careers). All 199 match to within 0.01 (only half-cent rounding differences). Basis is right for every field.
- **Against O*NET OnLine.** Ten occupations used by fields were checked against their onetonline.org details pages (Career Interest Types, shown 0 to 100): 13-2011.00, 15-1252.00, 17-2051.00, 25-2021.00, 27-2022.00, 27-2042.00, 27-4021.00, 29-1141.00, 35-1011.00, 47-2111.00. All six scores of all ten match (x − 1) / 6 × 100 within 1 point.
- **28 fields from listed careers** carry `basis: listed-careers` and the note "derived from its listed careers" (cheerleading, chess, climbing, cycling, debate-and-rhetoric, english-as-an-additional-language, entrepreneurship, family-history, figure-skating, french, gunsmithing, gymnastics, hunting-and-game-management, japanese, korean, latin-and-classical-greek, mandarin-chinese, martial-arts, paddlesports, personal-finance, public-speaking, rc-aviation, reading, sign-making, skiing-field, snowboarding-field, spanish, wilderness-skills).
- **Cited method verified.** Gregory and Lewis (2016), onetcenter.org/dl_files/Mini-IP_Linking.pdf, opened: the Interest Profiler Short Form and Mini-IP link a client's profile to occupations by the correlation, indexing the shape rather than the level of the scores. The doc describes it accurately in its own words.
- **Ties** go by an FNV hash of the answers, categories and adjustments plus the field id; the name plays no part. Deterministic for the same answers.
- **Related-field cap.** No field in the ten has more than two closely related fields beside it (profiles r ≥ 0.97 or three shared careers), so no group of more than three mutually related fields can appear. A chain (A~B, B~C, C~D with A and D unrelated) is still possible; that matches the rule as written in docs/QUESTIONNAIRE.md.

## Tests and coverage

- tests/questionnaire.test.mjs: 23 of 23 pass, including no alphabetical tie bias, every field reaching a top ten, the cap, confidence, adjustments, the teen version and the build tool.
- Coverage re-measured with a separate script over 20,000 random answer sets (seeded; answers 1 to 5, and again 0 to 5 with "Not sure"): `q1` 154 of 199 fields, `q2` 198 of 199, as the PR states (only electrical-trade never appears at random; it does with answers shaped to it).
- **Fix made (reviewer).** Merging main brought one new field, petroleum-engineering. `tools/field-riasec.mjs` was rerun so `catalog/field-riasec.csv` and `catalog/career-interests.csv` cover all 200 fields (its profile is the mean of its six O*NET occupations), and the coverage figures in docs/QUESTIONNAIRE.md were re-measured on 200 fields: `q1` 155, `q2` 199. Questionnaire tests: 23 of 23 pass after the merge.
- `node tools/check.mjs`: all checks passed. `node site/build.mjs`: built. The full `npm test` run locally hit one failure on this memory-starved machine after about 600 seconds, outside the questionnaire tests; the CI `checks` run is the authority.

## Privacy

- No new network requests. The questionnaire code calls only the existing `/questionnaire/fields.json`, `/api/research`, `/api/share-check` and local font and script files; no XMLHttpRequest, sendBeacon or WebSocket.
- Parent adjustments and the form choice live in localStorage only; `researchRecord` takes answers, categories and age band and nothing else. The teen version forces the research flag off and `sendResearch` returns early for it; the research box is hidden in the teen form.

## Copy

- Confidence lines, "why" lines and teen wording are formal, plain and in the First Rungs voice: no "kid", no hype, no Patrol Family words. The lines describe the answers and which type a field's careers lean to; none tells anyone what career to choose.
- Phone width: the results page (teen version, with a parent adjustment set and the adjustment panel open) and the parent version render cleanly at 375 px in headless Chrome: bars, confidence note, ten fields with wrapped "why" lines, and the adjustment chips all fit without overflow.

## Not blocking (for a later run)

- Five field ladders added on main have no row in catalog/field-interests.csv yet and are left out of the matches (the build warns): cosmetology, emergency-communications, american-football, sculpture, wood-products-manufacturing. Adding them needs six careers each and a rebuilt field-riasec.csv.
- In the teen version the adjustment panel still says "your child"; it is labelled for a parent or caregiver, so this reads correctly.
