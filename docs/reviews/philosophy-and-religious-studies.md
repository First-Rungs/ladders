# Review: Philosophy and Religious Studies 1.0.0 (new field ladder)

Written by the Independent Review (did not write the draft), on branch `ladder/philosophy-and-religious-studies`, 27 Dec 2026. Queue item C50, catalog priority 3, coverage gap rank 23, Heritage & history. Also covers the patch bumps to Debate and Rhetoric 1.0.2, Faith Leadership and Ministry 1.0.1 and Sociology and Anthropology 1.0.1 (scope sentences and `feeds` only), the catalog and coverage rows, the dossier `docs/dossiers/philosophy-and-religious-studies.md`, the QUEUE entry and the new FOR-JORDAN item.

**Verdict: PASS.** No fixes were needed. Every check passes, the reused safety wording matches its sources character for character, and the one gated can-do whose wording is still held for Jordan (80-hands-2) is listed in FOR-JORDAN as a concrete question. That held gate ratifies with the Sociology and Anthropology ruling and does not block a Draft.

## Checks

- `npm test`: 429 of 429 pass.
- `npm run check`: all checks passed (693 ladders; 48 field ladders still have no first-job marker, not this one).
- `node site/build.mjs`: built 693 ladders and 5,689 rung pages. GitHub answered 401 to the request and adopt counts, so those were skipped.
- `node tools/internal-links.mjs`: 417,849 links on 8,991 pages, none broken.
- `node tools/icon-lint.mjs philosophy-and-religious-studies`: 1 icon checked, 0 with problems.
- **Links.** 45 unique addresses from `ladder.yaml` and the rung files were requested with curl (GET, browser user agent, following redirects, through the proxy).
  - 43 answered 200 at once. Two Open Library works (OL19910999W, *What Do You Believe?*; OL1883665W, *The Elements of Moral Philosophy*) timed out on the first try. Their `.json` records then loaded and gave the right titles.
  - The title of every Open Library work in ways to learn was checked against its `.json` record. All 15 match the book named.
  - The ibo.org pages (four) were not requested. The dossier and the crosswalk notes already say ibo.org gives scripted checks a 403, as on other ladders. The BBC In Our Time page answered 200 to curl. The dossier says `tools/linkcheck.mjs` gets a 403 from it, so it shows as "unsure".
  - Every credential link is https. The issuers fit the credentials (AQA, OCR, IB, NHSEB at the Parr Center, APPE, the IPO under FISP, the John Locke Institute, QAA, SJSU, UT Austin).
- **Line endings.** The five CRLF coverage files (`cip-coverage.csv`, `esco-coverage.csv`, `hecos-coverage.csv`, `isced-coverage.csv`, `soc-coverage.csv`) keep the same carriage-return count as on main (2,326, 3,044, 1,093, 92 and 1,017, every line). No other changed file had carriage returns before or after. The new files are LF, like other ladders.

## Points checked hardest

1. **Calibration.** 100 is "Writes and defends original scholarship" (five words, the field's own terms, no "master level"): a defense or comprehensive exam, a written review of any work in the field (AI-generated analysis included), original research at master's-thesis depth, applied or public work that gives reasons rather than verdicts, and the field's standards. That is a strong MA graduate in philosophy or religious studies, as the PACKET's knowledge-field rule asks. The doctorate, college teaching and HEC-C clinical ethics certification sit beyond 100 in the scope note. Rung 0 is "Before the first big question", which names what rung 10 ("Asks big questions and gives reasons") achieves.
   - **Steps are even:**
     - 0: open questions versus closed ones, a "because" reason, knowing that families keep different beliefs
     - 10: Philosophy for Children discussion, reasons for and against
     - 20: meanings of words, counterexamples, describing two traditions in members' own words
     - 30: arguments set out step by step, everyday fallacies, a respectful guest visit, reporting a belief versus judging it
     - 40: three approaches to ethics (one from outside Europe), comparing traditions, an interview, Ethics Bowl, GCSE 7 to 9
     - 50: central problems with rival answers, insider and outsider study, a real essay, facilitating discussion, IB Theory of Knowledge (end of Foundations)
     - 60: primary texts, propositional logic, sacred texts read with academic methods, repairing an AI essay, A-level and IB HL
     - 70: university depth in one area, theories of religion and their critics, cited papers, an IPO-style timed essay
     - 80: bachelor's breadth, a senior thesis, a field study under a protocol, research-assistant checking (first job)
     - 90: a research proposal, original-language reading, a conference reply, leading a seminar
     - 100: as above

     No leap stands out. 40 to 50 and 70 to 80 are the largest steps, each about two years of study, as on History.
   - **Against neighbours.** End-of-school courses at 60 (A-level A/A*, IB HL 6 or 7) match History's AP 4 or 5 and Sociology and Anthropology's IB HL at 60. Bachelor's with thesis at 80 and MA at 100 match both. The regional Ethics Bowl at 40 matches Regulatory Affairs and Compliance. The national Ethics Bowl at 60 matches Debate and Rhetoric's national qualification at 60. The research assistant at 80 matches Sociology and Anthropology and Psychology.
2. **Can-dos.** There are 51. All start with "Can", each has one mentor check, and every rung has 4 or 5 with head, hands and heart present. IDs follow the pattern and match file, rung and facet (`npm run check`).
   - Each is yes/no observable, and each mentor check names something to watch, ask or read.
   - **Heads** are knowledge and judgment: question types, word senses, argument form, fallacies, ethical theories, central problems, insider and outsider study, logic, theories of religion, command of the discipline, finding gaps, original languages, defense, judging any work.
   - **Hands** are observable doing: answering "why?" aloud (0, the lightest, but spoken and observable, as on Debate and Rhetoric's low rungs), discussion, a two-column list, testing a claim, a visit account, an interview write-up, an Ethics Bowl round, an essay, facilitating, text study, marking an AI essay, a cited paper, a timed essay, a thesis, a field study, checking a reading list, a conference paper, leading a seminar, original research, applied work.
   - **Hearts** are conduct: listening without mockery, friendly disagreement, changing one's mind for a reason, reporting rather than judging, stating an opposing view fairly, keeping a mixed-belief discussion fair, taking criticism, a joint presentation with an opponent, scholarly duties, holding one's own worldview to the same standard, public correction.
   - **Wording.** No ages, percentages, points, "kid"/"kids", fixed-gift words or borrowed idiom (grep and check 9; the only grep hits for "mission" are inside "permission" and "admission"). The register is formal and plain.
   - **who_masters.** The `basis` careers match the new `field-traits.csv` row (six careers). The habits lead with the row's three most distinctive styles: Intellectual Curiosity, Innovation and Tolerance for Ambiguity. They add Integrity (strong overall) and Social Orientation (distinctive). Each habit names the rungs where it is practised. Leadership Orientation is left out, and the dossier gives a reasonable reason.
3. **Originality.** I ran a seven-word overlap scan of every file in the ladder folder against three fetched source texts: the UW–Madison Philosophy MA learning outcomes (PDF), the SJSU MA objectives page and the AAR Religious Literacy Guidelines page. No seven-word run is shared. The rung 90 and 100 can-dos cover the same ground as the UW outcomes (critical evaluation, accurate reading of hard texts, interpretive charity, frankness about one's own limits) and the SJSU objectives (article-length research, audiences of specialists and non-specialists, global traditions, teaching undergraduates). They use different words and a different structure, and they turn the outcomes into observable work. The QAA and IB pages appear only as summaries in the dossier and crosswalk notes.
4. **Automation check.** AI-routine output is always framed as something the learner judges, checks or defends:
   - 60-hands-2 marks the fallacies, unsupported premises and misquotations in an AI-written essay and repairs its weakest step.
   - 70-hands-1 discloses AI use.
   - 80-hands-3 checks an AI-compiled reading list and its summaries against the sources (the research assistant's work).
   - 100-head-2 judges AI-generated analysis among other works.

   Live work runs through the ladder: facilitating (50), answering judges (40), a timed essay without notes (70), a commentator's reply (90), a defense (100). 60-head-2 (symbolizing arguments and testing them with truth tables) is something AI does routinely. It is a Head foundation of understanding, not a work product, so it passes; noted as follow-up 2.
5. **Neutrality.**
   - The scope says the ladder is academic and non-devotional. It never favors or disparages a tradition, never teaches doctrine or practice, and never asks the learner to adopt or give up a belief. The can-dos keep to this. 30-heart-1 separates reporting a belief from judging it, 50-heart-1 forbids pressing anyone toward or away from a belief, and 90-heart-1 turns the same standard on the learner's own worldview, "religious or not".
   - The examples always set traditions side by side: Diwali and a humanist naming ceremony; a gurdwara; Confucian and Ubuntu ethics; a Buddhist neighbor; prayer, meditation and silence; Plato, Descartes, the Mengzi and Nagarjuna; the Gospels and the Gita; the Hajj and the Kumbh Mela; a mosque youth program and a humanist society; Akan personhood; Indian and European views on testimony. Non-religious worldviews appear at 20, 40, 50, 80 and 90. I found no rung that leans toward or against any tradition.
   - `grep -i patrol` finds nothing in the ladder folder or the dossier, and the founding supporter is not named. The ladder credit is "First Rungs, founding maintainer (drafted with AI)". `npm test`, including its supporter-placement test, passes. All ways to learn are `sponsor: false`, which is right. The John Locke Institute note says its paid summer programs are not needed to enter the competition.
6. **Safety.** There are 3 entries: 2 gates and 1 parent note.
   - **30-hands-1 (note):** a guest visit to a place of worship or worldview gathering, with a parent or family adult, or by the community's own virtual tour. Checked against `ladders/interfaith-service/rungs/a-respectful-guest.md` (Interfaith Cooperation, rung order 1). It matches character for character, followed only by a sentence that names the source and exempts virtual tours. The tier follows that precedent. The visit is always with a family adult, in a place that welcomes guests, so a note rather than a gate is consistent. If Jordan ever moves the Interfaith note to a gate, this entry should follow it.
   - **40-hands-1 (gate):** interviewing a member of a worldview community. Checked against `ladders/broadcasting-and-podcasting/rungs/025.md`. It matches character for character. The closing sentence only extends it to video calls and written interviews, which narrows it. Sociology and Anthropology rung 30 uses the same gate the same way.
   - **80-hands-2 (gate):** a field study under an approved ethics protocol. Checked against `ladders/sociology-and-anthropology/rungs/070.md`. The text is identical up to the source's provenance sentence ("New gate, held for Jordan, 17 Dec 2026 ..."), which is replaced by a sentence naming the source and that it is held. That is the right way to reuse it.
   - Every gate sits on a hands can-do that does the risky thing (meeting people outside the family; fieldwork with people). Discussion, reading, writing, the conference paper (90, an adult university setting) and the applied work at 100 need no entry. None was added.
   - **FOR-JORDAN.** `git diff ops/FOR-JORDAN.md` shows one added line (1 insertion, 0 deletions), and no earlier item was touched. It is a concrete question (may 80-hands-2 apply the held Sociology and Anthropology rung 70 gate word for word?) with three options ((a) whatever Jordan rules there applies here; (b) adults only; (c) drop the field study) and a recommendation, (a), with a reason. I agree with (a).
7. **Icon.** `icons/philosophy-and-religious-studies.svg` already existed. `brand/ICON-MAP.csv` maps it, and the ladder sets `icon: philosophy-and-religious-studies`.
   - **Style:** viewBox 0 0 48 48, ink `#14181F` at 2.25, round caps and joins, `fill="none"`, `<title>Philosophy and Religious Studies</title>`; lint clean.
   - **Picture:** an oil lamp with a green flame, the one green idea. A lamp of learning is used across many traditions and none. It is not the symbol of any single religion, so it meets the ICONS.md rule.
   - **Rendered:** at 64 and 24 px beside Faith Leadership and Ministry, Interfaith Cooperation, History and Debate and Rhetoric. It reads, and none of them is confusable with it. The flame sits about 4 units off the spout's tip rather than on it (follow-up 6; existing icon, not part of this change).
8. **First job.** `workforce_entry` is rung 80, "research assistant", method `job-data`.
   - O*NET 19-4061.00 does show Job Zone Four (checked).
   - Rung 80's thesis and 80-hands-3 describe the work of a new research assistant, and the note correctly puts college teaching at 100 and beyond.
   - The placement is honest under docs/FIRST-JOB.md and matches Sociology and Anthropology and Psychology. O*NET's occupation is a social-science one, though, and History leaves its marker unset. The dossier flags this as open question 1. It is for the expert reviewer, not a blocker.
9. **Catalog and coverage.**
   - `catalog/catalog.csv`: the existing row gains O*NET 25-1126.00, CIP 30.5101, youth programs and a note; columns intact.
   - The new `field-interests.csv` row (SIC, six careers) and the `field-riasec.csv` row agree. The `field-traits.csv` row is rebuilt with the same six careers. 25-1062.00 is added to `careers.csv` and `career-interests.csv`, and all six careers exist in `careers.csv`.
   - SOC 25-1126.00 changes from planned to covered (direct). Six ESCO rows change from planned to covered, with notes that match the scope (master's at 100, doctorate beyond).
   - CIP 38.*, 30.2502 and 51.3201, the HECoS philosophy and religious-studies rows and ISCED 0223 now name this ladder as live. HECoS theology, divinity and pastoral studies keep Faith Leadership and Ministry. 38.0102 Logic now names this ladder over Mathematics. That fits CIP 38 being philosophy's code and the scope keeping formal logic as mathematics with Mathematics.
10. **Neighbour patch bumps.** Each changes only the version, a scope sentence, `feeds` and a CHANGELOG entry. No rung file changed, so no can-do or ID changed. The three scope sentences agree with this ladder's scope: Ethics Bowl here, competitive debate there; fieldwork method there with its rung 70 gate applied here; devotional ministry there. The new scope lines are wrapped to the files' usual width.

## Fixes made

None.

## Follow-ups (not blocking a Draft)

1. **Expert placement questions** (also in the dossier): first job at 80 or unset, as on History; whether to name the APA or AAR at 90; a neutrality read by reviewers from more than one tradition and from a non-religious worldview; re-map IB World Religions to Religion and Society when its guide is published (first assessment May 2029).
2. **60-head-2 and automation.** An expert may prefer that the logic can-do say the learner judges or corrects a machine's symbolization, not only produces one.
3. **30-hands-1 tier** follows the Interfaith Cooperation note. It should move with that note if Jordan ever makes guest visits a gate.
4. **Crosswalk issuer text.** On rungs 80 and 100 the rung files' `issuer` strings are longer than the matching `credential_crosswalk` entries in `ladder.yaml` (they add the QAA or the example universities). Harmless; a maintainer could make them identical.
5. **Rung 60 ways to learn** lists the AQA A-level specification pages as `kind: course`. They describe a course rather than being one. Acceptable; `website` would be more exact.
6. **Icon (existing):** the green flame floats slightly above the spout's tip. A future icon batch could join them.
7. `gaps.csv`, `GAPS.md`, `isco-coverage.csv` and the README totals still show this field as planned until they are next regenerated. QUEUE C50 is still `[ ]` until the PR updates it.

## Not verified

- **Not fetched for content:** the QAA statements, the IB pages (bot-blocked), the IPO statutes, NHSEB "how it works", the APPE pages, the AQA and OCR specifications and the UT Austin catalog. All except ibo.org loaded with 200. Claims about them (IPO's four-hour essay in a non-native language, the IB Religion and Society dates, GCSE content) rest on the drafter's read.

## Ready to merge

Yes, as a Draft, once the `checks` run passes. The held fieldwork gate ratifies with the Sociology and Anthropology ruling and does not block a Draft.

## Web use

No web searches and no WebFetch. Curl: 45 link checks and 16 Open Library `.json` title lookups (link checks, not counted), plus 5 text fetches for claim checks and the overlap scan: the UW–Madison outcomes PDF, the SJSU objectives page (twice, the first parse came back empty), the AAR guidelines page and the O*NET 19-4061.00 page for the job zone.
