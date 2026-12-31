# Review: Portuguese 0.1.0 (reference field ladder)

Written by the Independent Review (did not write the draft), on branch `ladder/portuguese`, 31 Dec 2026. Queue item C67.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and checks.** Results are listed under "Check results" below; every one passes after the fixes.
2. **Scope of the change.** The change covers:
   - `ladders/portuguese/` (ladder.yaml, CHANGELOG, eleven rung pages) and `docs/dossiers/portuguese.md`.
   - The `portuguese` row in `catalog/catalog.csv` (standards column and note).
   - New rows in `field-interests.csv` and `field-riasec.csv`, and the filled `field-traits.csv` row.
   - `live_ladder` set to `portuguese` on CIP 16.0904 and HECoS 101142, the two `direct` rows. The umbrella and area-studies rows are left alone, which is right.
   - The C67 entry in `ops/QUEUE.md`.
   The icon (`icons/portuguese.svg`, ICON-MAP `portuguese,portuguese`) and the breadth row (`portuguese,10,8`) were already on main.
3. **Format (reference, light rung pages, 6 Dec ruling option B).** Rungs 0 to 100 at every 10, each with a page: a summary in First Rungs' words, evidence, credentials in front matter and three kinds of ways to learn. There are no can-dos, no safety entries and no "What it looks like" or "Not yet". `external_standard` is a list of five (ACTFL, CEFR, CAPLE, Celpe-Bras, ILR).
   - Rung 0 is "Before the first words" (rung 10 is "First words and sounds").
   - Rung 100 is "Portuguese for translation and interpreting", the Spanish and Arabic pattern, without "master level".
   - Version 0.1.0, draft. Ladder credits name "First Rungs" only.
   - `who_masters` uses `basis: {method: authored}` like the other language ladders, and each `how_it_grows` line names rungs whose summaries say the same thing.
   - There is no first-job marker, which is right for a language (docs/FIRST-JOB.md).
4. **Writing and neutrality.** "The learner" throughout. No "kid"/"kids", no ages, no percentages, no points. The CAPLE school versions are described as "for younger teens" with no ages (CAPLE's own page gives the ages; they are not copied). No Patrol Family or Kapow! words and no borrowed idiom in the ladder or dossier. British spellings ("recognise", "memorised") match Arabic's rung 30. Pluricentricity is handled even-handedly:
   - Brazilian, European and African Portuguese sit on the same rungs, and none is ranked above another.
   - The variety rated is to be recorded.
   - Heritage learners and Spanish speakers are placed skill by skill without deficit framing.
   The automation sentence in why-it-matters ("machines now translate everyday text well, so the people who matter most are the ones who can judge, correct and carry meaning live") frames the top toward judging and directing, as PACKET's automation check asks.
5. **Originality.** The rung summaries are short, general and in First Rungs' words. I compared them with the ILR scale and with what ACTFL, CAPLE and the Celpe-Bras level descriptions say, and no descriptor sentence is reproduced. The level names are the only borrowed terms, and the Celpe-Bras descriptions are summarised in the dossier, not quoted, apart from one two-word phrase.
6. **Links.** There are 43 distinct URLs in the new files, all https. curl with a browser user agent returned 200 for 37 of them. The other six:
   - Four return 403 to scripts, as known: coe.int, atanet.org, nap.nationalacademies.org, and the two gov.br addresses (the Celpe-Bras service page and INEP's Edital 189 PDF). I read the Edital through a fetch tool.
   - The ACTFL guidelines URL redirects to ACTFL's terms page. That is ACTFL's own gate, and the other language ladders use the same URL.
   - Two links redirect to a live page:
     - `avantassessment.com/stamp4s` goes to `/tests/stamp/4s`. Arabic and seven other files use the same short URL, so I left it (see follow-ups).
     - The Middlebury Institute `.../overview` URL goes to `.../program-details`. I fixed it.
7. **Icon.** `icons/portuguese.svg` follows brand/ICONS.md:
   - It uses the shared speech bubble of the language set, in ink at 2.25 with round caps.
   - The one green idea is "ão" with its tilde, a real script mark that is typical of Portuguese, which the style allows for a language. There is no flag.
   - I rendered a contact sheet with Spanish, Italian, Arabic and French. It reads at 24 px. The tilde echoes Spanish's ñ, but the two letters below it keep the icons apart.
   - `icon-lint` reports 0 problems.
8. **Catalog rows.** The `field-interests.csv`, `field-riasec.csv` and `field-traits.csv` rows are byte-identical to Arabic's after the id. All six careers are in `catalog/careers.csv` (as on Arabic). Line endings are unchanged: the two coverage files are CRLF on every line (2,326 and 1,093), as on HEAD. The diff is one line each, with no whole-file churn.

## Points checked hardest
- **Calibration of 100 and step sizes.** 100 is ACTFL Distinguished, the Portuguese of a top graduate of a translation and interpreting master's. That is the same anchor as Spanish, Italian and Arabic. The ACTFL spine, the CEFR block and the ILR column are identical to Arabic:
  - one sublevel per rung, with Novice Low and Novice Mid sharing 10;
  - B1, B2, ILR 1 and ILR 2 each span two rungs, with "band, not half" Evidence;
  - ILR 3 and 3+ sit at 90, and ILR 4 sits at 100 as First Rungs' judgment.
  So the step sizes match the other language ladders exactly.
- **Rung 100 programs.** Middlebury Institute has no Portuguese track. Its page lists Chinese, French, German, Japanese, Korean, Russian and Spanish (confirmed). Both substitutes check out:
  - Leeds lists "Portuguese into English / English into Portuguese" and "Portuguese into English" pathways and is AIIC-listed (confirmed).
  - Kent State lists a Portuguese concentration, on site and online (confirmed).
- **CAPLE: publisher (drafter unsure).** The University of Lisbon is right. CAPLE's "about" page says it is a unit of the Faculty of Letters, that it is the only Portuguese body certifying Portuguese as a foreign language, and that its certificates carry the University's seal. It also says the certificates are recognised by the state through Camões, Instituto da Cooperação e da Língua (for the Ministry of Foreign Affairs), the Directorate-General of Education and the immigration service. So Camões recognises the certificates but does not publish them. The draft did not say this, and the dossier said CAPLE's pages name only the University; both are fixed (finding 1).
  - The CIPLE and DUPLE pages state A2 and C2, as the draft says. The school versions exist for A1 to B2, as the draft says.
- **Celpe-Bras CEFR alignment through CRUE (drafter unsure).** Confirmed. CRUE's Portuguese table puts Celpe-Bras Intermediário at B1, Intermediário Superior at B2, Avançado at C1 and Avançado Superior at C2, with nothing at A1 or A2. INEP publishes no CEFR link, so a recognised third party's table is the honest route, and the notes say so.
  - From Edital 189 (15 Dec 2026), read through the fetch tool, I confirmed:
    - item 1.6, Portuguese "na variante brasileira";
    - item 15.2, the four levels above "Sem Certificação";
    - items 13.8 and 15.1, the lower of the written and oral parts sets the level.
  - I could not see the full Avançado Superior text, only a summary. That summary describes fluent, autonomous, well-formed use, so I can neither confirm nor rule out the "rare slips" the draft cites for placing it at 90 only.
  - The 90-only placement departs from the CEFR column, where C2 reaches 100. The note labels it First Rungs' judgment, and a level that INEP itself describes in general terms reaching Distinguished would be the larger claim. I accept it, and it goes to the expert.
- **OPI varieties at LTI (drafter unsure).** Confirmed. The OPI page lists "(European) Portuguese" under "ACTFL & ILR". The OPIc page lists "Portuguese (Brazilian), Portuguese (European)", though only for commercial and government customers. The OPI page also says "An ILR OPI will rate between ILR 0 ... and ILR 5", which matches the crosswalk note.
- **No AP Portuguese (drafter unsure).** Confirmed. The College Board's 2016–2025 list has Chinese, Italian and Japanese language exams and no Portuguese.
- **Other credential placements.**
  - Seal of Biliteracy (40), AAPPL (40), STAMP 4S (50) and the OPI (60) match Arabic and Spanish.
  - AAPPL lists "Portuguese", and STAMP 4S lists "Portuguese (Brazilian)" (both confirmed).
  - ATA and DipTrans at 90 carry the same "Calibration" notes as Arabic. CIOL lists Portuguese both into and out of English for July 2027 (confirmed). The ATA language page refuses scripts, so I did not re-read it; the record is linked through O*NET as on Arabic.
- **Portuguese Language Flagship.** The page says the capstone year is in Brazil and includes a professional internship (confirmed).

## Findings
1. **CAPLE's link to Camões was understated (fixed).** CAPLE's own "about" page says its certificates are recognised by the Portuguese state through Camões, Instituto da Cooperação e da Língua, among others. The draft had the publisher right but said nothing of this, and the dossier said CAPLE's pages name only the University of Lisbon.
   - The CAPLE `external_standard` note now adds that its certificates "carry the University of Lisbon's seal and are recognised by the Portuguese state, through Camões, Instituto da Cooperação e da Língua, among others".
   - The "Sobre o CAPLE" source's `used_for` now mentions the recognition.
   - The dossier sentence is corrected and marked as corrected by the review.
2. **Redirecting source link (fixed).** The Middlebury Institute source URL `.../translation-interpretation/overview` now points to its target, `.../program-details`, whose title matches the source's title.

## Fixes made
- `ladders/portuguese/ladder.yaml`: findings 1 and 2.
- `docs/dossiers/portuguese.md`: finding 1.
- `npm run check` passes after the change.

## Follow-ups (not blocking)
- **Expert review (a Portuguese translation and interpreting practitioner, ideally one who knows both Celpe-Bras and CAPLE):**
  - Celpe-Bras Intermediário at B1 (rungs 40 to 50). The lowest passing level may sit nearer upper A2, which the dossier also flags.
  - Avançado Superior at 90 only, against DUPLE reaching 100.
  - ATA and DipTrans at 90.
- **A Portuguese-speaking-world program at 100.** Lisbon, NOVA or Porto would balance Leeds and Kent State. Their pages failed during drafting (dossier).
- **STAMP short URL (repo-wide).** `avantassessment.com/stamp4s` now redirects to `/tests/stamp/4s`. The language ladders could switch together in one change.
- **ILR on Spanish and Italian (consistency, informational).** Portuguese maps the ILR because Arabic does. Spanish and Italian are also offered as ACTFL & ILR OPIs, so either they could add the same column, or a maintainer could record why only some language ladders carry it.
- **US court-interpreter exams in Portuguese** and IB or Edexcel Portuguese are not placed (dossier). These are possible later additions.
- **No book kind** on any rung. This is acceptable, because three distinct kinds are present, but a standard textbook such as *Ponto de Encontro* (Pearson) would round out the lower rungs.

## Check results
- `npm test`: 449 tests, 449 pass, 0 fail (about 11 minutes) on the draft as submitted, and 449 of 449 again after the fixes.
- `npm run check`: all checks passed (710 ladders), before and after the fixes.
- `node site/build.mjs`: built 710 ladders and 5,876 rung pages after the fixes. It changed no tracked file. The GitHub request and adopt counts were skipped with a 401, as usual offline.
- `node tools/internal-links.mjs`: 431,082 links on 9,233 pages, none broken.
- `node tools/icon-lint.mjs portuguese`: 0 problems.

## Web use
One fetch with the fetch tool: INEP's Edital 189 PDF, which refuses curl. No searches. I used curl for link status on all 43 URLs, and to read:
- the CAPLE about, CIPLE and DUPLE pages;
- the CRUE table PDF and the College Board AP PDF;
- LTI's OPI, OPIc and AAPPL pages and Avant STAMP 4S;
- Leeds, Kent State, CIOL DipTrans, The Language Flagship and the Middlebury Institute.
