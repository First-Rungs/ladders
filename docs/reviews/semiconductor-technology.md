# Review: Semiconductor Technology 1.0.0 (new field ladder)

Written by the Independent Review (did not write the draft), on branch `ladder/semiconductor-technology`, 20 Dec 2026. Queue item C27, catalog priority 3, coverage gap rank 20, Technology. Also covers the Electronics 1.0.1 and Materials Engineering 1.0.1 patches.

**Verdict: PASS WITH FIXES** (a skin-absorbed poison missing from the safety text was added to the gates; one gate now covers shared research cleanrooms too; two small factual wordings corrected; two new Safety Gates still held for Jordan)

## Checks
1. **Build and checks on the draft, before any edit.** `npm test`: 410 tests, 410 pass, 0 fail. `npm run check`: 670 ladders, all checks passed (notice: 48 field ladders without a first-job marker, not this one). `node site/build.mjs`: 670 ladders, 5422 rung pages. `node tools/internal-links.mjs`: 402,405 links on 8,638 pages, none broken. `node tools/outbound.mjs`: 9,333 files, no third-party requests. `node tools/page-weight.mjs`: 8,638 pages within their limits.
2. **After the fixes.** The same six commands were run again: 410 of 410 tests pass, all checks passed on 670 ladders, 5422 rung pages, 402,405 internal links with none broken, no third-party requests on 9,333 files, 8,638 pages within their limits.
3. **Format, by script.** 11 rungs, 61 can-dos (4, 5, 5, 5, then 6 on every rung from 40). Every mentor check and every safety text in a rung's body matches its front matter. 14 gates and 3 parent notes. No ages, points or percentages in rung text; "Kids" appears only in the channel name SciShow Kids.
4. **Scope of the change.** The ladder and dossier; interest, trait and career rows; the catalog row; 1 CIP, 1 HECoS, 11 ESCO and 4 SOC rows; two neighbour ladders; one FOR-JORDAN item; one queue item. Every ladder named in the changed coverage rows and in `related_ladders` exists. The interest averages were recomputed from the six careers and match (R 5.91, I 5.07, C 4.68).
5. **Line endings.** The four coverage files are CRLF on every line before and after; the other CSV files are LF before and after. No unrelated row changed.
6. **Icon.** Rendered at 64 and 24 px beside Materials Engineering, Electronics and Computer Hardware Engineering. A wafer with a flat edge, a faint grid and one green chip: on style, one green idea, readable at 24 px, not confusable with its neighbours.
7. **Links.** 76 distinct URLs in the draft: 74 answered 200 (sunprints.org by adding a trailing slash). The two YouTube videos answered 429 to scripts; YouTube's oEmbed service confirms both exist, with the right channels. All 13 Google Books pages show the named book. The two sources added in review answer 200.
8. **Neutrality.** A search for the borrowed words listed in brand/VOICE.md over the ladder, dossier and icon finds nothing. Credits name First Rungs only.

## Points checked hardest
- **Calibration.** 100 (trade-offs across device, process, yield, reliability, package and cost; rules for automated control; a project to tested, packaged parts; defended original work; a transfer plan) is what a strong master's graduate can show, and matches Materials Engineering and Electrical Engineering at 100. 100-hands-3 asks for a plan that is written and defended, not for a transfer that is carried out, so it is within reach. 70 is the accredited bachelor's degree on all three engineering ladders. 50 is a trade entry, as on Electronics and Mechatronics, and not degree-ready as on Materials Engineering. The steps are even from 0 to 60. The step from 60 to 70 is the largest: a learner who goes straight to university finds no can-do on the secondary-school mathematics and physics the degree needs. Left as written, for an engineer to judge.
- **Technical accuracy.** Read rung by rung; no error in the can-dos. Specific points confirmed on general knowledge: thinning teeth in an over-exposed sun print; an LED that lights only above the gate threshold; choosing plasma over wet etching for a narrow, deep trench; a slow run in one direction as a control-chart signal; threshold voltage moving with oxide thickness at the wafer edge; an edge ring of failures from a worn polishing part; a late hot step bending a membrane. **Fixed:** the rung 100 example spoke of a gas whose warming effect "cannot be captured"; fabs destroy these gases, and the text now says so.
- **Can-do quality.** Every can-do starts with "Can" and can be answered yes or no. Some join two linked acts (50-hands-1 dressing and wafer handling; 40-hands-2 a circuit or a layout). Accepted, since one check covers each. Heart can-dos are genuine: reporting an unseen dropped wafer, an honest handover, saying what the data does not show, stopping a process.
- **Automation.** From 50 up the learner checks a software plan, judges alarms, tests a model on unseen wafers, judges an optimizer and sets the limits of automation. 60-hands-1 (running certified tools) is the one can-do that fabs increasingly automate. Kept: pilot lines and shared labs still work this way and it is how people learn to judge the tools.
- **First job at 50.** Supported. O*NET's page, read today, gives Job Zone 1-2, and 84 in a hundred respondents ask for a high school diploma. **Fixed:** the note said the federal framework "starts trainees on" certain topics. The framework lists tasks and classes in no required order; the note now says it trains apprentices in them.
- **Credentials.** Read today: SEMI Foundation page and its December 2026 announcement (names, NOCTI, 50-question tests, two-part maintenance certification with practical sites to be announced), SEMI store page (22 courses, exam, three years), Purdue (free, 11 to 15 hours, joint certificate), DOL bulletin (RAPIDS 3096, February 2025, 2,700 to 4,000 hours), Hudson Valley, Penn State capstone, BIBB profile, RIT bachelor's and master's, UT Austin (four tracks, two laboratory courses, report with a research and an industry adviser), San José State. Each is described as its page says and sits at a sensible rung. The announcement was not in the ladder's sources although the crosswalk notes rest on it; **added**.
- **Safety.**
  - Reused gates compared by script: 10-hands-2 and 30-hands-1 with Basic Circuits `basic-circuits-2-heart-1`, 40-hands-1 with Chemistry `chemistry-25-hands-2`, 60-hands-2 with Manufacturing Technology `manufacturing-technology-50-hands-2`. All four hold the source text in full, followed by a narrowing sentence. Chemistry rung 25 and Manufacturing Technology rung 50 are in ops/ratified; the Basic Circuits gate is not, as the FOR-JORDAN item says.
  - **Fixed, the main finding:** neither new gate named tetramethylammonium hydroxide (TMAH), the common photoresist developer. The University of Pennsylvania's fact sheet gives the 25% solution's warning as fatal in contact with skin, and says no antidote exists. Concentrated TMAH now sits with hydrofluoric acid in the list kept to trained, authorized adults (50, 70, 90). TMAH developer is ruled out of the school lab session at 40. Dilute developer stays under the bench and protective-equipment rule.
  - **Fixed:** rung 60 includes work in a shared nanofabrication lab, but its gate names only production sites. It now says the rung 50 gate applies as well in a university or shared research cleanroom.
  - Hydrofluoric acid, silane, arsine, phosphine, diborane, chlorine, plasma, radio-frequency power, lasers, furnaces, beams and high voltage are all covered. No minor handles the listed chemicals at any rung. No Head or Heart can-do is gated. 40-hands-3 (a remote microscope) rightly has no entry. Not over-gated.
  - The FOR-JORDAN item is one added line; every other line is unchanged. Its counts are right (2 new, 8 that apply them, 4 reused). It asks a concrete question with three options. I agree with recommendation (a).
- **Originality.** A six-word overlap of the ladder and dossier against the saved text of the source pages finds names of credentials, programs and documents, plus two short factual phrases about RIT's degrees ("a research project or thesis"; the dossier's line on the only accredited program). No can-do, summary or example shares a run with a source. San José State's outcomes and O*NET's tasks were also compared by eye: 50-hands-1 and 50-hands-2 cover the same work as two O*NET tasks in different words.

## Fixes made
- `rungs/050.md`, `070.md`, `090.md`, `040.md`: TMAH in the gate text, front matter and body.
- `rungs/060.md`: shared-cleanroom sentence in the 60-hands-1 gate.
- `rungs/100.md`: the warming gas in the example.
- `ladder.yaml`: first-job note; two sources added (I-Connect007 announcement, University of Pennsylvania fact sheet).
- `docs/dossiers/semiconductor-technology.md` and this ladder's item in `ops/FOR-JORDAN.md`: brought into line.
- `ops/QUEUE.md`: C27 records this review.

No can-do, mentor check, rung, ID or catalog row was changed.

## Not verified
- Stanford's TMAH fact sheet: the page could not be opened.
- The calcium gluconate and second-person lines, and the youth-labor rules, against a primary safety or legal source.
- Whether the RAIN remote microscope service still takes school bookings. The page offers a request form but shows no recent date.
- ASTM E3059 beyond what the dossier says of its summary, and the German regulation's full text (its BIBB profile was read).
- Learning links other than the credential pages: status and, for books and videos, title only.

## Ready to merge
Yes, as a Draft. Follow-ups, not part of this change:
- **Jordan:** the two new gates, recommendation (a).
- **A fab safety officer:** both gates, above all the gas list, TMAH, hydrofluoric acid and second-person lines.
- **A process or integration engineer:** the step from 60 to 70 and whether a can-do on mathematics and physics belongs at 50 or 60; the order of 80 and 90 for someone who studies before working.
- **A fab technician or trainer:** SEMI's technician certification at 50 or 60; the end of an apprenticeship at 60.
- **A German trainer:** Mikrotechnologe at 60 or 70.
- **An educator:** how often a school can run 40-hands-1; the RAIN service.
- **Catalog & Taxonomy:** an apprenticeship-coverage row for RAPIDS 3096; refresh gaps.csv.

## Web use
- 2 web searches; 2 pages read with WebFetch (I-Connect007, University of Pennsylvania) and 1 not opened (Stanford).
- 13 pages or files read with curl: RIT (2), UT Austin, San José State, O*NET, SEMI Foundation, SEMI store, Purdue, Penn State (2), BIBB, Hudson Valley, DOL bulletin.
- Link and title checks not counted.
