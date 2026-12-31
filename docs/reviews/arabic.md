# Review: Arabic 0.1.0 (reference field ladder)

Written by the Independent Review (did not write the draft), on branch `ladder/arabic`, 31 Dec 2026. Queue item C66.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and checks.** Results are listed under "Check results" below; every one passes after the fixes.
2. **Scope of the change.** `ladders/arabic/` (ladder.yaml, CHANGELOG, eleven rung pages), `docs/dossiers/arabic.md`, the `arabic` row in `catalog/catalog.csv` (standards column and note), new rows in `field-interests.csv` and `field-riasec.csv`, the filled `field-traits.csv` row, `live_ladder` set to `arabic` on CIP 16.1100, 16.1101 and 16.1199 and HECoS 101192 and 101432, and the C66 entry in `ops/QUEUE.md`. The icon (`icons/arabic.svg`, ICON-MAP `arabic,arabic`) was already on main.
3. **Format (reference, light rung pages, 6 Dec ruling option B).** Rungs 0 to 100 at every 10, each with a page: a summary in First Rungs' words, evidence, credentials in front matter and three kinds of ways to learn. There are no can-dos, no safety entries and no "What it looks like" or "Not yet". `external_standard` is a list (ACTFL, ILR, CEFR). Rung 0 is "Before the first letters" (rung 10 is "First letters and words"). Rung 100 is "Arabic for translation and interpreting" (four words, no "master level"), the same pattern as Spanish. Version 0.1.0, draft. Ladder credits name "First Rungs" only. `who_masters` uses `basis: {method: authored}` as the other language ladders do. Every `work_style` code is valid, and each `how_it_grows` line names rungs whose summaries say the same thing. There is no first-job marker, which is right for a language (docs/FIRST-JOB.md).
4. **Writing and neutrality.** "The learner" throughout. No "kid"/"kids", no ages, no percentages, no points. "More than twenty countries" is written in words. No Patrol Family or Kapow! words and no borrowed idiom anywhere in the ladder or dossier. Religion gets one neutral, factual sentence (the language of the Qur'an and of worship for Muslims; the ladder measures the language only), and no religious programs are used as ways to learn. Diglossia is handled even-handedly. Modern Standard Arabic and the spoken varieties are both placed, no variety is ranked above another, the variety rated is to be recorded, and heritage learners are placed skill by skill without any deficit framing. All of this is sound.
5. **Originality.** I compared the rung summaries with the ILR speaking descriptions (govtilr.org, read with curl) and with what ACTFL and the CEFR are known to say. The summaries are short, general and in First Rungs' words. No descriptor sentence is reproduced, and the level names are the only borrowed terms. Rung 60's "handling an unexpected turn" echoes an ACTFL Advanced idea but not its wording, which is acceptable. The ILR scale is linked, not quoted.
6. **Links.** All 29 distinct URLs are https. curl with a browser user agent returned 200 for 23 of them. The other six:
   - alkitaabtextbook.com returned 403 without an Accept header and 200 with one (a WordPress.com quirk). The title confirms it is Georgetown University Press's Al-Kitaab program site.
   - coe.int and atanet.org return 403 to scripts, as known.
   - cchicertification.org and nap.nationalacademies.org also return 403 to scripts. I read the CCHI and ATA pages through a fetch tool.
   - The ACTFL guidelines URL redirects to ACTFL's terms page. That is ACTFL's own gate, and the Spanish and Mandarin ladders use the same URL.
7. **Icon.** `icons/arabic.svg` follows brand/ICONS.md:
   - It uses the shared speech bubble of the language set, in ink at 2.25 with round caps.
   - The one green idea is the letter ʿayn (ع), a real script mark, which the style allows for a language. No religious symbol and no flag. The letter is not misleading.
   - I rendered a contact sheet with Mandarin, Spanish, Japanese and Korean, and it reads clearly at 24 px. It is distinct from the others in the set. At 24 px it could just possibly be read as a Latin ε, which is not a problem.
   - `icon-lint` reports 0 problems.
8. **Catalog rows.** The new `field-interests.csv`, `field-riasec.csv` and `field-traits.csv` rows are byte-identical (after the id) to Spanish, Mandarin Chinese, Japanese, Korean and French. That is the same SAE career set and the same values. All six careers are in `catalog/careers.csv`. Line endings are unchanged: the two coverage files are CRLF on every line (2,326 and 1,093), as on HEAD, and the other CSVs are LF, as on HEAD. The diff is 11 insertions and 7 deletions with no whole-file churn. A breadth row (`arabic,12,10`) already exists.

## Points checked hardest
- **Calibration of 100.** 100 is ACTFL Distinguished, the Arabic of a top graduate of a translation and interpreting master's. That is the same anchor as Spanish, Mandarin Chinese, Japanese and Korean, so it is consistent. Middlebury Institute has no Arabic track. I confirmed this on its overview page, which lists Chinese, French, German, Japanese, Korean, Russian and Spanish. Setting 100 against Leeds, Kent State and HBKU is therefore a sound substitute:
  - Leeds offers Arabic as an AB pathway (both ways) and an ACC pathway (into English), confirmed.
  - Kent State's Arabic specialization translates English and Arabic in legal, medical, technical, literary and commercial work, confirmed.
  - The HBKU catalog PDF describes "a two-year program designed to train highly skilled translators" with "Arabic Stylistics for Translators", confirmed.
- **Step sizes.** The ACTFL spine and the CEFR block are identical to Spanish, Mandarin Chinese, Japanese and Korean: one sublevel per rung, Novice Low and Novice Mid sharing 10, and the receptive CEFR offset noted. So the step sizes match the other language ladders exactly.
- **ILR on rungs: sound and explained.** On Spanish the ILR appears only in the beyond-100 note and as a way to learn. Here it is mapped because LTI's OPI page lists "Arabic (MSA)" under "ACTFL & ILR" and Levantine, Algerian, Egyptian, Iraqi, Jordanian, Lebanese, Libyan, Moroccan, Palestinian, Sudanese, Syrian, Tunisian and Yemeni under "ILR (only)". I confirmed this with curl on 31 Dec 2026.
  - Without an ILR column, a spoken-variety rating could not be placed at all, so the departure from Spanish is justified. The scope, the ILR note, the changelog and the dossier all explain it.
  - The correspondence used (ILR 0 Novice, 0+ Novice High, 1 Intermediate, 1+ Intermediate High, 2 Advanced, 2+ Advanced High, 3 and up Superior) is the standard one.
  - ILR 1 and 2 each span two rungs, and the notes and rung Evidence say a rating shows the band, not the half. That is the same honesty the Spanish review asked for on DELE.
  - ILR 3 and 3+ at 90 and ILR 4 at 100 are labelled as First Rungs' judgment. The Arabic Flagship capstone's ILR 3 target (Arizona page: students "should aim to achieve ILR3") supports 90.
- **Credential placements.**
  - The Seal of Biliteracy (40), AAPPL (40) and STAMP 4S (50) match the American Sign Language and other language placements. AAPPL lists Arabic, and STAMP lists Arabic (Modern Standard), both confirmed.
  - The OPI at 60 matches Spanish.
  - CHI-Arabic is placed at 80, ATA at 90 and DipTrans at 90. The Translation and Interpreting ladder places them at 70, 70 and 80. Each departure carries a "Calibration" note: this ladder measures the Arabic itself, and professional translation or interpreting presupposes stronger language than the interpreting rung shows. That follows the Spanish AP Literature precedent and is defensible.
  - CHI (healthcare interpreting, spoken) sits one rung below ATA and DipTrans (written translation calling for Superior reading or writing), and the notes give a reason for the gap. This is new ground, because no other language ladder lists these three. It is a follow-up for an expert, not a blocker.
- **Facts.** I checked each of these against its source:
  - There is no AP Arabic exam. The College Board's 2016–2025 list has Chinese, Italian and Japanese but no Arabic.
  - CHI is "available for interpreters of Spanish, Mandarin and Arabic" (CCHI, through a fetch tool).
  - ATA lists Arabic into English and English into Arabic (fetch tool).
  - CIOL DipTrans lists Arabic (MSA) both into and out of English (July 2027 combinations).
  - The capstone year runs MSA, media Arabic and the local dialect.
  - The National Academies Table D-1 could not be read row by row through the fetch tool. The correspondence the draft cites is the widely used one and matches ACTFL's own history, so I accept it.

## Findings
1. **The OPI's top rating was misstated for the ILR scale (fixed).** Rung 90 Evidence said "An ACTFL or ILR rating at Superior or level 3 (the OPI's highest rating)", and the OPI crosswalk note said only that the OPI rates Novice Low to Superior. LTI's page says "An ILR OPI will rate between ILR 0 (No Communicative Ability) and ILR 5 (Mastery)". This matters most on this ladder, because spoken varieties are rated on the ILR scale only.
   - Rung 90 now reads "An ACTFL rating at Superior (the highest rating an ACTFL-scale OPI gives), an ILR rating of 3 or 3+, or …".
   - The crosswalk note now says the ACTFL-scale range and adds "an OPI requested on the ILR scale rates from ILR 0 to 5".
   - Rung 100 Evidence now says speaking at this rung can be shown "by an ILR-scale rating of 4 (an OPI can be requested on the ILR scale, which runs to 5), not by an ACTFL-scale OPI".

## Fixes made
- `ladders/arabic/rungs/090.md`, `ladders/arabic/rungs/100.md`, `ladders/arabic/ladder.yaml` (OPI crosswalk note): finding 1. `npm run check` passes after the change.

## Follow-ups (not blocking)
- **Link check (repo-wide).** sealofbiliteracy.org now serves a hosting "Account Suspended" page (it returns 200 after a redirect, so status-only link checks miss it). Fifteen ladder files link it, including Spanish, French, Japanese, Korean, American Sign Language and Translation and Interpreting. Arabic already links ACTFL's Seal of Biliteracy page instead. The other ladders should switch to that page, or to a state-level source, in a separate change.
- **Expert review (an Arabic translation and interpreting practitioner):**
  - CHI-Arabic at 80, ATA and DipTrans at 90.
  - ILR 3+ at 90 rather than nearer 100.
  - Whether rung 70 is the right place for moving between MSA and a spoken variety to begin.
- **Possible later additions, flagged in the dossier.** IB Arabic, Cambridge IGCSE and Edexcel GCSE Arabic are not placed because they publish no ACTFL or CEFR link. An Arabic alphabet skill ladder (like Hangul) is another possibility.
- **Mandarin consistency (informational).** CHI is also offered in Mandarin and Spanish. If the CHI-Arabic placement holds, the Mandarin Chinese and Spanish ladders could add CHI at the same rung.
- **Rung 100 Evidence (minor).** The Spanish version adds that ACTFL's reading and listening tests can rate Distinguished. Arabic could add the same sentence if ACTFL offers those tests in Arabic. I did not check this.

## Check results
- `npm test`: 443 tests, 443 pass, 0 fail (about 11 minutes).
- `npm run check`: all checks passed (709 ladders), before and after the fix.
- `node site/build.mjs`: built 709 ladders and 5,865 rung pages after the fix. It changed no tracked file (`api/_ladders.js` already held `arabic`). The GitHub request and adopt counts were skipped with a 401, as usual offline.
- `node tools/internal-links.mjs`: 430,526 links on 9,219 pages, none broken.
- `node tools/page-weight.mjs`: all 9,219 pages within their limits.
- `node tools/outbound.mjs`: no third-party requests.
- `node tools/icon-lint.mjs arabic`: 0 problems.

## Web use
Three fetches with the fetch tool: the CCHI CHI description, the ATA exam page and NAP Appendix D, the last of which was not legible. I also used curl for link status on all 29 URLs and to read LTI's OPI page, AAPPL, STAMP, CIOL DipTrans, the Arizona capstone page, Leeds, Kent State, the Middlebury overview, the HBKU catalog PDF, the College Board AP PDF, the ILR scale and sealofbiliteracy.org. No searches.
