# Review: Sociology and Anthropology 1.0.0 (field ladder)

Written by the Independent Review (did not write the draft), on branch `ladder/sociology-and-anthropology`, 17 Dec 2026. Queue item C24 (catalog priority 3).

**Verdict: PASS WITH FIXES** (final, second review). The first review's verdict was FIX AND RESUBMIT. The drafter made one fix pass, and all three must-fix and all five should-fix items are now resolved in the files. Two new Safety Gates are held for Jordan.

## Second review: the fixes, checked in the files

I reread every changed rung in full (10, 20, 30, 50, 60, 70, 80, 90, 100), with rung 40, the scope note, CHANGELOG, dossier and FOR-JORDAN bullet.

| First-round item | Now |
|---|---|
| **1 (must).** The 50-hands-1 gate did not ask for approval of the study, each person's consent, or assent and a parent's permission for minors, which the cited Society for Science rules require | **Resolved.** A review board approves the plan and forms before any contact, invitation or visit; with no board, the can-do waits. The leader's permission never replaces each person's consent; a minor needs assent and a parent's written permission; changes go back to the board. This is stricter than I asked and matches the cited page. The can-do, mentor check, example, "Not yet" and evidence agree |
| **2 (must).** 30-hands-1 tested the survey on two people before approval | **Resolved.** Approval, then the two-person trial, then approval of any change. The gate's closing sentences, mentor check, example and "Not yet" say the same |
| **3 (must).** 30-heart-1 sent results back to the group studied, which the cited rules prohibit for student studies | **Resolved.** Results are shared only as the approved plan allows. 50-hands-2 now says "a fair, a symposium or a class". Returning findings is asked at 100, under the institution's ethics process |
| **4 (should).** "Institutions" and "social change" were promised in the scope note but not asked for | **Resolved.** Both are in 60-head-1 |
| **5 (should).** 60-heart-1 repeated 70-head-2 | **Resolved.** It is now about care for the people behind transcripts and data sets |
| **6 (should).** The rung 20 note seemed to forbid 20-hands-2 | **Resolved.** Talk with an adult relative at home is not a study; questions for a project or fair wait for rung 30 |
| **7 (should).** 30-hands-2 did not mention the research gate | **Resolved** in a closing sentence |
| **8 (should).** 10-hands-1 could name other children | **Resolved.** No names or photographs, and the mentor checks for that |

**The rung 70 gate was also changed.** The protocol must now be approved before any contact with participants; each participant consents as it sets out; a minor takes part only with assent and a parent's permission unless the board rules otherwise. That exception matches how review boards work, and an institution stands behind every study at this rung. The change only tightens the gate, and nothing else in it was loosened. By script, the text is identical at 80, 90 and 100 apart from the closing sentence.

**Also checked again.** Reused gates and notes are still word for word, with changes only in the bracketed closing text, which narrows them or explains them. Front matter and the Safety and mentor-check sections agree on every rung. 55 can-dos, each still one yes/no outcome in plain words; 30-hands-1 is long, but its steps are the order that matters. The FOR-JORDAN bullet matches both gates as they now read, its counts are right (2 new, 3 that apply the second, 3 that reuse approved gates), its recommendation gives the right reasons, and the diff still adds one line only. The dossier describes the changes accurately and counts the extra page read (46 in all). Catalog and coverage files are unchanged since the first round. The six-word overlap, run again on the new text, still finds only titles and organization names.

No further fixes were needed in this round.

## First review: short record

Verdict FIX AND RESUBMIT, 17 Dec 2026, for the items in the table above. Calibration, balance, originality and catalog data were sound then and are unchanged. The checks below were made in the first round; results of the final run are in check 1.

## Checks

1. **Build and checks, observed on the final tree.** `npm run check` (667 ladders, all checks passed; notice: 48 field ladders without a first-job marker, not this one), `node site/build.mjs` (667 ladders, 5389 rung pages), `node tools/internal-links.mjs` (390,611 links on 8,593 pages, none broken), `node tools/outbound.mjs` (9,286 files, no third-party requests), `npm test` (392 tests, 392 pass, 0 fail). `npm test` also passed 392 of 392 twice in the first round; one first-round run was cut off by my own time limit and is not counted.
2. **Scope of the change.** The ladder (11 rungs, 55 can-dos, counted by script), CHANGELOG and dossier; one new row each in career-traits (19-3022.00), field-interests and field-riasec; the ladder's own row changed in catalog.csv and field-traits; 6 ESCO and 7 SOC rows; one FOR-JORDAN bullet; one QUEUE entry. No other row changed.
3. **Line endings.** Both coverage files are CRLF on every line, as at HEAD (ESCO 3044 of 3044, SOC 1017 of 1017). The other CSVs are LF, as at HEAD.
4. **Traits data.** I ran `tools/who-masters.mjs` in a copy of the repository: the field-traits and career-traits rows for this ladder come out identical. The tool does rewrite many unrelated rows, as the dossier says. ICS is right on the numbers (I 5.61, C 4.25, S 4.2).
5. **Format.** Head, hands and heart on every rung; every can-do starts with "Can"; mentor checks and safety text in the body match the front matter (script). No ages, percentages or points in rung text, no "kid". Titles follow the rule: rung 0 "Before the first portrait of a group" (rung 10 "Makes a portrait of one group"); rung 100 "Original ethnography and social research" (five words).
6. **Calibration.** 100 is a defended master's thesis or applied project. It fits the San José State, North Texas, CU Denver and Hunter outcomes and the QAA Sociology 2026 master's list, all read. It is level with Psychology and History at 100. Bachelor's at 80 matches Psychology, History and Geography; Economics has it at 70, as the dossier says. ISEF awards at 50 and 70 match Psychology. Steps are even; the largest is 40 to 50, from coursework to several weeks in the field, and rung 30's small study prepares it. Regression at 70 is later than on Economics and Statistics (60), which suits a field where it is one method among several.
7. **First job at 80.** O*NET places Social Science Research Assistants in Job Zone 4 and Sociologists in Job Zone 5 (both read). Same rung as Psychology and Statistics; Economics and Archaeology use 70. Accepted.
8. **Both disciplines.** Kinship, comparison of societies, participant observation and ethnography stand beside surveys, public data, stratification and regression. 60 requires both. The balance is good through 60 and at 90 and 100.
9. **Even-handedness and respect.** 40-head-1 asks for three standard kinds of explanation and what each misses; 40-head-3 for more than one tested explanation; 40-heart-1 for a fair statement of a view the learner does not hold. The ladder takes no side. Communities are shown as partners with a say, and their customs are not ranked.
10. **Automation.** 60-hands-3 checks AI-suggested codes, 80-hands-2 directs and audits transcription, coding and summaries, 100-hands-3 sets a team's rules. Nothing rests on work a tool now does alone. `catalog/automation-exposure.csv` agrees with the dossier (85 and 82, "higher"; Anthropologists 65, "some").
11. **Reused safety wording, by script.** 30-hands-1 and 50-hands-2 carry the whole Psychology 25-hands-1 gate word for word; 30-hands-2 the whole Broadcasting and Podcasting 25-hands-1 gate; 60-hands-3 and 80-hands-2 the whole Oral History 3-hands-2 note; 20-hands-1 the Psychology 20-hands-2 note with only the rung number changed, as stated. The ratified CSV holds questions and rulings, not full gate texts, so wording can only be compared with the source ladders. It does hold the Psychology rung 25, Broadcasting and Podcasting rung 25 and Community Volunteering rulings, each approved as written. The rung 70 gate is word for word the same at 80, 90 and 100, apart from the closing sentence.
12. **The rung 70 gate.** Sound. Home visits in pairs or with staff always while a minor, as the ratified Gerontology ruling requires; institutional approval, a supervisor, a safety plan and limits on AI tools. The tiers are right elsewhere, and no head or heart can-do is gated.
13. **FOR-JORDAN bullet.** One question, three options and a recommendation; the counts are right (2 new gates, 3 can-dos that apply the second, 3 that reuse approved gates). The diff adds this one line and alters no existing item. Updated in the fix pass and checked again above.
14. **Originality.** Six-word overlap of every ladder file against every cited page or PDF that gave text, including both full QAA statements, the ASA standards, the North Texas handbook and the Society for Science rules. Every shared run is a title or an organization's name. The IB and AAA pages refuse scripts, and the OpenStax, OSF and GSS Data Explorer pages return almost no text, so those were not compared.
15. **Links.** 53 distinct addresses in the ladder and dossier. 51 answered 200, and their titles match the page named, with these limits: OpenStax (two), OSF and the GSS Data Explorer are drawn by script, so only their titles were seen; the two PDFs have no page title and were opened as text. Two refuse scripts (403): ibo.org and americananthro.org. Both opened through WebFetch: the IB page offers the course at standard and higher level and shows no notice of withdrawal, and the AAA page lists the principles by title and links the full statement. Two old addresses redirected and were updated (see Fixes made by the reviewer).
16. **Credentials.** CLEP content and level, CITI series, ISEF category, AACS certification, and the San José State and CU Denver outcomes are as described, and each sits at its crosswalk rung. The University of Texas summer school page still shows its August 2025 session; it is a four-day course, right as a way to learn and nothing more.
17. **Coverage claims.** Fair. Criminologist, thanatology researcher and the two catch-all codes are marked partial. Survey Researchers, one of this ladder's six careers, is mapped only to Statistics, Data Science and Psychology; this ladder could be added later.
18. **Icon.** Rendered at 64 and 24 px beside Psychology and Community Volunteering. Ink line, one green idea, readable, not confusable, in the icon map.
19. **Neutrality.** No Patrol Family words and no borrowed missions in the ladder, dossier or diff.
20. **Dossier.** Honest: the web-use figures add up (13 searches, 3 fetches and 30 page reads are 46, and it says this is over target), the nine unusable reads are listed and add up, and partly read sources are named as such.

## Fixes made by the reviewer
- `ladders/sociology-and-anthropology/ladder.yaml`, sources: the Society for Applied Anthropology ethics statement and the Hunter College outcomes now use the addresses the old ones redirect to, and the Hunter title names the page that loads (the school's outcomes page, which holds the Anthropology MA list). No can-do, gate, rung or catalog row was changed.

## Safety Gates for Jordan
Two new gates, at 50-hands-1 and 70-hands-1 (the second also applied at 80, 90 and 100). Both are ready for his ruling, and I agree with recommendation (a). Gates ratify with the ladder and do not block a Draft.

## Ready to merge
Yes, as a Draft, once the `checks` run passes.

## Follow-ups, not blocking
- The dossier's questions for a sociologist, an anthropologist and a sociology teacher stand, including whether several weeks of participant observation is practical under a school review board. Requiring a board at 50 will put that can-do out of reach where a school or fair has none; that is the right trade for safety, but a teacher should say how common it is.
- Spelling mixes American ("analyze") and British ("summarise", "recognised", "neighbourhoods"). Neighbouring ladders mix too; a maintainer may want one rule.
- Add this ladder to the Survey Researchers coverage row; remove or verify the "4-H: Social Science" catalog entry; regenerate the gaps files.

## Web use
- WebSearch 0, WebFetch 2 (IB and AAA).
- curl page reads beyond link checks, 2 (the two full QAA statements). Other sources were read from the copies saved by the link check.
- Link checks with curl, not counted: 53 addresses, and the two replacements.
- Second review: none. The rules page was read from the copy saved in the first round.
