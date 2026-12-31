# Review: Russian 0.1.0 (reference field ladder)

Written by the Independent Review (did not write the draft), on branch `ladder/russian`, 31 Dec 2026.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and checks.** Results are listed under "Check results" below; every one passes after the fixes.
2. **Scope of the change.** The change covers:
   - `ladders/russian/` (ladder.yaml, CHANGELOG, eleven rung pages) and `docs/dossiers/russian.md`.
   - The `russian` row in `catalog/catalog.csv` (standards column now "ACTFL Proficiency Guidelines; CEFR; TORFL; ILR", and a note in the same form as Portuguese's).
   - New rows in `field-interests.csv` and `field-riasec.csv` (riasec in alphabetical position), and the filled `field-traits.csv` row.
   - `live_ladder` set to `russian` on CIP 16.0402 and HECoS 100330 and 101157, the three `direct` rows that pointed to `literature`. The Slavic umbrella rows (CIP 16.0400, 16.0499), the area-studies rows and Russian history are left alone, which is right: a general Slavic row pointed at Russian would make Russian stand for Ukrainian, Polish, Czech and the others.
   - The icon (`icons/russian.svg`, ICON-MAP `russian,russian`) and the breadth row (`russian,8,6`) were already on main.
   - There is no entry in `ops/QUEUE.md` (Portuguese's change carried its C67 entry); see follow-ups.
3. **Format (reference, light rung pages, 6 Dec ruling option B).** Rungs 0 to 100 at every 10, each with a page: a summary in First Rungs' words, evidence, credentials in front matter and three or more kinds of ways to learn. There are no can-dos, no safety entries and no "What it looks like" or "Not yet" (confirmed by search; there is no can-do-like text anywhere, so the can-do rules have nothing to apply to). `external_standard` is a list of four (ACTFL, CEFR, TORFL/ТРКИ, ILR).
   - Rung 0 is "Before the first letters" (rung 10 is "First letters and words"), the Arabic pattern.
   - Rung 100 is "Russian for translation and interpreting", the Spanish, Arabic and Portuguese pattern, without "master level".
   - Version 0.1.0, draft. Ladder credits name "First Rungs" only, as "founding maintainer (drafted with AI)", the standard format.
   - `who_masters` uses `basis: {method: authored}` like the other language ladders. All five `work_style` codes are the Portuguese set, and each `how_it_grows` line names rungs whose summaries say the same thing (20 and 40, 40 and 60, 70 and 100, 10 to 30 to 80, 90 and 100).
   - No first-job marker, which is right for a language (docs/FIRST-JOB.md).
4. **Automation check (PACKET authoring order).** There are no can-dos to reframe. The why-it-matters sentence ("Machines now translate everyday text well, so the people who matter most are the ones who can judge, correct and carry meaning live between languages") frames the top toward judging and directing, as on Portuguese.
5. **Writing and neutrality.** "The learner" throughout. No "kid"/"kids", no ages, no percentages, no points. No Patrol Family or Kapow! words and no borrowed idiom in the ladder or dossier. Politically neutral:
   - No claims about politics, sanctions or travel. No institution on a rung page is in Russia; St Petersburg University is linked only as the publisher of the TORFL level table, and the rung pages name the issuer as "Authorized TORFL testing organizations (Russian state testing system)", not a single centre.
   - Regional and community varieties sit on the same rungs, none ranked above another, the skill rated is to be recorded, and heritage learners are placed skill by skill without deficit framing.
   - Ukrainian, Belarusian, Polish and the other Slavic languages are named as languages of their own with their own ladders. Rung 0's note that a reader of Ukrainian, Bulgarian or Serbian Cyrillic may recognise many letters is about script only.
   - The drafter flagged the official-status sentence in why-it-matters as unsourced. The UN fact is now sourced; "the Caucasus" is dropped so the reach matches the cited Flagship page; official status in Russia, Belarus, Kazakhstan and Kyrgyzstan is accurate as worded ("has official status" covers both state-language and officially-used status, as in Kazakhstan) and is kept, with a primary source as a follow-up (finding 1).
6. **Originality.** The rung summaries are short, general and in First Rungs' words, and largely share wording with the already-reviewed Arabic and Portuguese pages, which is First Rungs' own text. A seven-word overlap check of every new file against the ILR scale and St Petersburg University's TORFL page found one match, the test's own name ("Test of Russian as a Foreign Language"). The dossier paraphrases the centre's TORFL-IV description ("near-native ... required for degrees in Russian philology") rather than quoting it.
7. **Links.** There are 33 distinct URLs in the new files as submitted, all https; one more (the UN page) was added by the review. curl with a browser user agent returned 200 for 31 of the 33, and 200 for the UN page. The other two and one redirect:
   - coe.int and nap.nationalacademies.org return 403 to scripts, as known.
   - The ACTFL guidelines URL redirects to ACTFL's terms page. That is ACTFL's own gate, and the other language ladders use the same URL.
   - The STAMP link already uses Avant's current `/tests/stamp/4s` URL, and the Seal of Biliteracy links ACTFL's page rather than the suspended sealofbiliteracy.org, as the Arabic and Portuguese reviews asked.
8. **Icon.** `icons/russian.svg` follows brand/ICONS.md and matches `icon: russian` in ladder.yaml:
   - The shared speech bubble of the language set, in ink at 2.25 with round caps and joins.
   - The one green idea is the Cyrillic letter Я, drawn correctly (stem on the right, bowl and leg on the left), a real script mark that the style allows for a language. No flag.
   - I rendered a contact sheet with Spanish, Arabic, Portuguese, Mandarin Chinese and Korean. It reads at 24 px and is not confusable with the others.
   - `icon-lint` reports 0 problems.
9. **Catalog rows.** The `field-interests.csv`, `field-riasec.csv` and `field-traits.csv` rows are byte-identical to Portuguese's after the id. All six careers are in `catalog/careers.csv`. Line endings are unchanged: the two coverage files are CRLF on every line (2,326 and 1,093), as on HEAD. The diff is one line per changed row, with no whole-file churn. The catalog note follows Portuguese's form.

## Points checked hardest
- **Calibration of 100 and step sizes.** 100 is ACTFL Distinguished, the Russian of a top graduate of a translation and interpreting master's: the same anchor as Spanish, Arabic and Portuguese. The ACTFL spine, the CEFR block and the ILR column are identical to Arabic and Portuguese (one sublevel per rung, Novice Low and Novice Mid sharing 10; B1, B2, ILR 1 and ILR 2 each spanning two rungs with "band, not half" Evidence; ILR 3 and 3+ at 90; ILR 4 at 100 as labelled First Rungs' judgment). Step sizes therefore match the other language ladders exactly.
- **TORFL (ТРКИ).** Confirmed on St Petersburg University's TORFL page: six levels, Elementary A1, Basic A2, TORFL-I B1, TORFL-II B2, TORFL-III C1, TORFL-IV C2, with TORFL-IV described as near-native and required for master's and doctoral degrees in Russian language and literature. Its "about" page confirms Order No 471 of the Ministry of Science and Higher Education, 6 July 2019, and the "state-approved certificate". TORFL is placed through its CEFR levels, B1 and B2 span two rungs as on CAPLE and DELE, and TORFL-IV reaches 100 as the top of its scale, the DUPLE pattern on Portuguese. Sound.
- **Credential placements.**
  - Seal of Biliteracy (40), AAPPL (40), STAMP 4S (50) and the OPI or OPIc (60) match Arabic and Portuguese. AAPPL, STAMP 4S and the OPIc all list Russian (confirmed). LTI's OPI page lists Russian under "ACTFL & ILR", and says "An ILR OPI will rate between ILR 0 (No Communicative Ability) and ILR 5 (Mastery)", which supports the ILR column and the rung 100 Evidence (confirmed).
  - NEWL Russian at 50 (strong score). American Councils' page describes NEWL as "AP-equivalent", for high school students in Arabic, Korean, Portuguese and Russian, with a College Board endorsement for credit and placement and use toward state seals (confirmed). ACTR says it was "Formerly known as the Russian Prototype AP Exam" (confirmed). No ACTFL rating is published, so 50 (where AP Chinese and AP Japanese sit) is a reasonable proposal and is labelled so.
  - No AP Russian: confirmed. The College Board PDF lists Chinese, French, German, Italian, Japanese and Spanish language exams only.
  - ATA and DipTrans at 90 carry the same "Calibration" notes as Arabic and Portuguese. CIOL lists Russian into and out of English (confirmed). Kent State's certification page lists Russian among ATA's combinations (confirmed); the O*NET record is linked as on the precedents.
  - Rung 100 programs. Unlike Arabic and Portuguese, the Middlebury Institute has a Russian track. Its Russian page says "For students starting in fall 2025, Russian is only available as a C language" and points A or B applicants to fall 2026, as the crosswalk note says (confirmed). Leeds lists "Russian into English / English into Russian" and "Russian into English" (confirmed). Kent State lists a Russian concentration and RUSS 62010, The Practice of Russian Translation (confirmed).
- **Ways to learn.** The Russian Language Flagship capstone is at Al-Farabi Kazakh National University with a professional internship (confirmed). The Olympiada page names middle and high school students, conversation, poetry recitation and culture (confirmed). The *Golosa* authors (Robin, Evans-Romaine, Shatalina) match the Routledge page. Every rung has three or more distinct kinds, and lower rungs carry a book, as the Portuguese review suggested.

## Findings
1. **Why-it-matters carried unsourced reach claims (fixed, partly).** The drafter flagged it. The UN's official-languages page ("There are six official languages of the UN. These are Arabic, Chinese, English, French, Russian and Spanish") is now a source with `used_for: why it matters`. "Spoken across Central Asia, the Caucasus and Eastern Europe" is now "spoken across Central Asia and in many parts of Eastern Europe", matching the Flagship page, whose `used_for` now names why-it-matters too. Official status in Russia, Belarus, Kazakhstan and Kyrgyzstan is kept as written; I could not read a primary source within this run (my fetch of the CIA World Factbook's Kazakhstan page was not approved in time, and its pages do not render for curl), so it is a follow-up. The dossier sentence is updated and marked as corrected by the review. The same edit rewraps one over-long line in the folded block (no change to the rendered text beyond the above).

## Fixes made
- `ladders/russian/ladder.yaml`: finding 1 (why-it-matters wording, a new UN source, the Flagship source's `used_for`).
- `docs/dossiers/russian.md`: finding 1.
- `npm run check` and `npm test` pass after the change.

## Follow-ups (not blocking)
- **Primary source for official status** in Russia, Belarus, Kazakhstan and Kyrgyzstan (the constitutions, or the Factbook's Languages entries). If none is added, a maintainer could shorten the sentence to the UN fact alone.
- **Queue entry.** Add the Russian item to `ops/QUEUE.md`, as Portuguese's change did (C67).
- **Expert review (a Russian translation and interpreting practitioner):**
  - NEWL Russian at 50, which rests on the AP Chinese and Japanese analogy, not a published rating.
  - TORFL-IV reaching 100 (the centre's "near-native" wording supports it; Portuguese keeps Celpe-Bras's top at 90 only).
  - ATA and DipTrans at 90.
- **NREC eligibility wording.** ACTR's NREC page renders its body by script, so curl could not confirm "middle and high school learners, entered through a teacher". The contest is long-established and the wording matches the Olympiada page, which did confirm. A maintainer could check it in a browser.
- **Middlebury intake** changes year to year; check the Russian page each year.
- **A second TORFL source**, ideally the ministry's own list, and **St Petersburg University's school test** (A1 to C1), which the dossier leaves out; both are possible additions.
- **NEWL Portuguese (consistency).** NEWL is also offered in Portuguese, Arabic and Korean; those ladders could add it at the same rung.
- **Bath's Russian pathway** and IB or Edexcel Russian are not placed (dossier).

## Check results
- `npm test`: 449 tests, 449 pass, 0 fail (about 9 minutes) on the draft, and 449 of 449 again after the fixes and this review.
- `npm run check`: all checks passed (711 ladders) after the fix.
- `node site/build.mjs`: built 711 ladders and 5,887 rung pages after the fix. It changed no tracked file. The GitHub request and adopt counts were skipped with a 401, as usual offline.
- `node tools/internal-links.mjs`: 431,605 links on 9,246 pages, none broken.
- `node tools/page-weight.mjs`: all 9,246 pages within their limits.
- `node tools/outbound.mjs`: no third-party requests.
- `node tools/icon-lint.mjs russian`: 0 problems.

## Web use
One fetch attempted with the fetch tool (the CIA World Factbook's Kazakhstan page); it was not approved in time and was not read. No searches. I used curl for link status on all 34 URLs, and to read St Petersburg University's TORFL and about pages, Middlebury Institute's Russian page, Leeds, Kent State and its certification page, LTI's OPI, OPIc and AAPPL pages, Avant STAMP 4S, American Councils NEWL, ACTR's NEWL, NREC and Olympiada pages, The Language Flagship, CIOL DipTrans, Routledge, the College Board AP PDF, the ILR scale, the UN official-languages page and the Factbook (languages field and four country pages, which render by script and showed nothing).
