# Review: Editing and Publishing 1.0.0 (new field ladder)

Written by the Independent Review (did not write the draft), on branch `ladder/editing-and-publishing`, 23 Dec 2026. Queue item C38, catalog priority 3, coverage gap rank 11, Language & communication.

**Verdict: PASS WITH FIXES** (two links that redirected to the wrong pages replaced, and one existing ladder mapping restored in the SOC coverage file. No new Safety Gate.)

## Checks

- `npm test`: 421 of 421 pass on the draft and after the fixes.
- `npm run check`: all checks passed on the draft and after the fixes (681 ladders; 48 field ladders still have no first-job marker, not this one).
- `node site/build.mjs`: built 681 ladders and 5,553 rung pages. GitHub answered 401 to the request and adopt counts, so those were skipped.
- `node tools/internal-links.mjs`: 410,795 links on 8,813 pages, none broken.
- Links: I requested all 56 addresses in the ladder, rungs, changelog and dossier with curl (GET, browser user agent, following redirects).
  - **All answer 200 after the fixes.** Three timed out on the first pass (Emerson's library guide and two Open Library searches) and answered 200 on a retry.
  - **Status 200 but the wrong page (fixed):** the NCTE REALM address `ncte.org/awards/realm-awards/apply` now redirects to NCTE's "Build Your Stack" guidelines, and the UChicago Graham School editing certificate address redirects to the general programs list. I found no live Graham editing certificate page.
  - editors.ca and poynter.org answered 200 to GET with a browser user agent. I read the page titles of 22 cited pages to confirm each is the page named.

## Points checked hardest

1. **Calibration.** 100 is master's depth in publishing with the practice to lead a list and set editorial standards.
   - **Rung 100 anchors.** NYU's MS (thirty-six credits, a capstone business plan) and Oxford Brookes' MA are cited correctly. Rung 100's five can-dos cover a position on changes in publishing and AI copyright, planning and reporting on a list, a defended business plan, editorial standards with an AI-use policy and training, and editorial independence. They match the NYU capstone and a strong graduate's first leadership work.
   - **Titles.** Rung 100, "Builds and leads a publishing list", has five words and does not say "master level". Rung 0, "Before the first spotted mistake", names rung 10's "Spots mistakes and makes a little book".
   - **Steps are even:** picture-book awareness (0), planted mistakes and a stapled book (10), a checklist and asking before changing words (20), a club zine with proofreading marks (30), a section editor who knows the four kinds of edit, fact-checks and judges tool suggestions (40), leading a student publication (50), first paid editorial work (60), book-length copyediting with legal flags and permissions (70), structural editing, production, rights and the money of a title (80), acquisitions and launches (90), leading a list (100). No leap stands out. The 80 to 100 band asks a lot of a 24-year-old, because acquiring at 90 and leading a list at 100 are usually senior posts. "List or publication" lets a small press or magazine count, so I accept it (follow-up 3).
   - **Neighbours.** Writing puts the ACES certificates at 70, 80 and 90 and Editors Canada certification at 100, and this ladder does the same. Journalism has a student newsroom at 50 to 60 and the entry journalist at 80. Creative Writing has publishing beyond school at 70. Printing and Bookbinding puts its first job at 50, and this ladder hands it print-ready files at 50 and production at 80. The student-publication band (30 to 50) lines up with Journalism's 40 to 60.
   - **First job at 60** (`rung-text`, editorial assistant, proofreader, publishing apprentice). Writing lists "editorial assistant" at 80 and Journalism lists "news assistant" at 80. I agree with 60 here. On this ladder the learner has already edited and led student publications from 30 to 50. Rung 60's can-dos are the assistant's actual tasks (proofing typeset pages, short copyedits with queries, title records, confidentiality). England's level 4 publishing professional apprenticeship (ST1442) hires school leavers into these roles. The note says plainly that O*NET puts editors and proofreaders in Job Zone Four and that many US posts are filled at 80, as the Regulatory Affairs and GIS reviews accepted. Writing reaches professional editing late because it spans all forms, so the difference is one of ladder breadth, not a contradiction. A consolidation pass could drop "editorial assistant" from Writing's roles or note this ladder (follow-up 1).
   - **Credentials checked on the issuers' pages:**
     - Editing Essentials: no membership, education or experience prerequisites; aimed at editors with under five years' experience; a pass earns an official letter. The ladder states this correctly.
     - Editors Canada certification: no formal prerequisites, with at least five years of editing strongly recommended. "Most editors earn it beyond 100" is honest.
     - The ST0532 and ST1442 pages are the named standards.
     - The CIEP grade pages exist. The ladder says honestly that the upgrade guide was not read.
2. **Can-dos.** All 60 start with "Can". Each has exactly one mentor check, and every rung has 4 to 6 with head, hands and heart present.
   - **Heads** are knowledge and judgment: parts of a book, fixing versus changing meaning, style guides, the four kinds of edit, ownership and public domain, the path from idea to reader, readability and accessibility, style manuals, legal risks, editorial standards, the money of a title, contract rights, market analysis, changes in publishing.
   - **Hands** are doing: planted mistakes, stapled books, checklists, dictionary look-ups, copyedits, a zine, editorial letters, fact-check lists, judging tool suggestions, running an issue, style sheets, layout and export, proofs, title records, permissions logs, structural edits, production, metadata, acquisitions, negotiation, launch plans, business plans, house standards.
   - **Hearts** are real conduct: trying a suggestion, kind feedback, asking before changing a writer's words, keeping the writer's voice, meeting the group's date, respect in disagreement, fair selection and kind declines, confidentiality and owning a mistake, flagging exclusionary language while leaving the decision to the author, deciding on sensitivity reads with the author, honest championing, coaching, editorial independence.
   - **Facets.** None is mislabelled. 00-head-2 (show where a book begins and turn the pages in order) is partly hands-on, but it is mostly about knowing how a book works, and rung 0 still has a hands can-do.
   - **Weak points.** 100-heart-1 joins two things (holding a line on independence and accuracy, and widening the range of authors and readers). Its mentor check tests only the first (follow-up 2). 50-heart-1 also joins choosing fairly and writing a decline note, but both are tested.
   - **Wording.** No ages, percentages, points, "kid"/"kids", hype words or fixed-gift language. "The learner" is used throughout. `who_masters` uses the field-traits row's two distinctive styles (Innovation, Intellectual Curiosity) and three strongest (Attention to Detail, Dependability, Perseverance), with the plain names from `catalog/work-styles.csv`. One how-it-grows sentence stretches its rung: "at rung 80 keeps a structural edit going through several drafts", while 80-hands-1 does not mention drafts (follow-up 4).
3. **Originality.** I ran a six-word overlap scan of ladder.yaml, every rung, the changelog and the dossier against 22 cited pages fetched for this review. The pages were Editors Canada (fundamentals of editing, certification, qualifying, Editing Essentials), CIEP (three pages), ACES and Poynter (four pages), NYU (bulletin and SPS page), Pace, Oxford Brookes, Emerson, Skills England ST0532 and ST1442, Polyphony Lit, NCTE and the Fair Use Index.
   - **The only shared runs** are names and titles (certificate names, "Chartered Institute of Editing and Proofreading", "structural editing, stylistic editing, copy editing and proofreading") and short topic lists inside credential notes and the dossier: Poynter's "grammar, working with writers, ethics, law", NYU's area names, and Emerson's list of skills across media. These are factual descriptions that cite their sources.
   - **No can-do, summary or "What it looks like"** shares a six-word run with any source. Credits point to the institutions and claim nothing of theirs.
4. **Automation check.** Each of these can-dos puts the learner in charge of the machine:
   - 40-hands-3: accept or reject each grammar-checker or AI suggestion, giving a reason for every rejection.
   - 70-hands-3: check every change an automated consistency checker proposes against the style sheet and the author's voice, and record the decisions.
   - 80-hands-3: judge machine-drafted metadata and copy against the book.
   - 100-hands-3: set the house policy on how AI tools are used and checked, and train editors in it.

   Proofreading (60-hands-1, 70) stays as human proofing against copy with the author's choices respected, which is the judging part of the work. Passes.
5. **Neutrality.** `grep -ri patrol` finds nothing in the ladder, dossier, icon or catalog rows, and no borrowed brand word or mission appears. Credit is "First Rungs, founding maintainer (drafted with AI)".
6. **Safety.**
   - **Tiers.** There are 5 entries: 1 gate (reused) and 4 parent notes.
     - Gate: 60-hands-1 (paid proofreading for an employer or paying client).
     - Notes: 30-hands-2 and 50-hands-1 (class and school publications: adult adviser approval, no identifying details, comments to the adviser), 40-hands-1 (an online magazine run for young writers: contact only through the program) and 60-heart-1 (a first job with unpublished manuscripts: the parent checks the supervisor, any agreement and youth-labor hours).
     - Each note is something a parent sets up or watches, with no hands-on danger. No head or heart can-do that only explains is gated.
   - **Reused gate.** The first sentence of 60-hands-1's `why` matches Illustration rung 70's gate (`illustration-70-hands-3`) character for character. `ops/ratified/held-safety-gates-2026-12-06.csv` records that gate as "recommendation approved". Illustration's pointer ("See ops/FOR-JORDAN.md, Safety Gates.") is replaced by a closing sentence. That sentence names the reuse, extends it to paid proofreading, editing and publishing work for clients outside the family, and says employee work follows the employer's rules and youth-labor hours. This is reasonable. It narrows nothing the gate requires for client work, and employee work is already covered by the 60-heart-1 note. The gate's "Commissions and sales" opening reads a little oddly for proofreading, but changing it would break the word-for-word reuse.
   - **FOR-JORDAN.** No new gate, so no FOR-JORDAN item is needed, and `ops/FOR-JORDAN.md` is unchanged.
7. **Icon.** `icons/editing-and-publishing.svg` and `brand/ICON-MAP.csv` (`editing-and-publishing,editing-and-publishing`) are present.
   - **Style:** viewBox 0 0 48 48, ink at 2.25, round caps and joins, `fill="none"`, `<title>Editing and Publishing</title>`.
   - **Picture:** a page with a folded corner and two grey text lines at `.45`. The green accent is one text line with an insert caret under it, a single idea (the editor's mark).
   - **Rendered:** at 64 and 24 px beside Technical Writing, Journalism, Writing and Printing and Bookbinding. It reads, and it is not confusable: Technical Writing's folded page carries a green gear, and Journalism has no fold. At 24 px the caret is very small, so the icon reads mostly as "a page" (follow-up 5).
8. **Catalog and coverage.** Twelve CSV files are changed for this field only:
   - Catalog row: youth programs (Polyphony Lit, NCTE REALM, NSPA) and notes filled in.
   - Rows added: Desktop Publishers (43-9031.00) and Agents and Business Managers (13-1011.00) to careers, career-interests and career-traits. All six careers in the field-interests row exist in all three career files.
   - This field's rows: field-interests (CAE, six careers), field-riasec (C 4.82, A 4.61, E 3.43, which make CAE) and field-traits (rebuilt for the six careers). The literary-agent career (13-1011) for the deal side is a fair choice.
   - Coverage: CIP 09.1001 now names this ladder as live, four HECOS rows likewise, nine ESCO rows and two SOC rows moved from planned to covered, and apprenticeship 0415 (proofsheet corrector) is now covered at 60 jointly with Printing and Bookbinding.
   - The five coverage files are CRLF, and carriage returns still equal line counts after the fixes (1,501; 2,326; 3,044; 1,093; 1,017).
   - One regression, fixed: the SOC row for Editors (27-3041.00) had dropped `literature` from its live ladders, although Literature lists 27-3041.00 among its `who_masters` careers (fix 3). The ESCO newspaper-editor row now lists Journalism and this ladder without Writing. The dossier explains this, so I left it.

## Fixes made

1. **Link, REALM (ladder.yaml credential and source; rung 50 credential and ways to learn).** The address is now `https://ncte.org/awards/student-writing-awards/realm-awards/`, NCTE's own REALM page (title "Recognizing Excellence in Art and Literary Magazines (REALM)"). The old `/awards/realm-awards/apply` address redirected to an unrelated "Build Your Stack" page.
2. **Link, rung 80 ways to learn.** "Graduate Certificate in Editing (University of Chicago Graham School)" redirected to Graham's general programs page, and no editing certificate page could be found. It is replaced by "Copyediting, proofreading and editorial skills courses (Chartered Institute of Editing and Proofreading)", `https://www.ciep.uk/learn-and-develop/training-courses.html`, a live course page from an institution the ladder already cites. The kind stays `course`.
3. **Coverage, `catalog/coverage/soc-coverage.csv`.** The Editors row now reads `editing-and-publishing;writing;journalism;literature`, restoring the `literature` mapping the draft had dropped. CRLF is kept.

## Follow-ups (not blocking a Draft)

1. **Writing's first-job roles.** Writing lists "editorial assistant" at 80 while this ladder places it at 60. In a consolidation pass, Writing could drop that title or add a note pointing to Editing and Publishing.
2. **100-heart-1** could be split or tightened to one behaviour, such as "Can hold a line on accuracy and editorial independence when a sponsor, owner or deal pushes against it." Widening the list could then move into 100-hands-1. This would be an ID-preserving rewording at a minor version.
3. **Expert placement questions** for the reviewing publisher or editorial director: acquiring at 90 and leading a list at 100 for a highly capable 24-year-old; Editing Essentials and ST0532 at 60; CIEP Intermediate at 80 and Professional at 90 (the ladder itself says Professional may sit nearer 100); the ACES certificates at 70, 80 and 90, matching Writing.
4. **who_masters, perseverance habit.** "at rung 80 keeps a structural edit going through several drafts" could become "sees a structural edit through to a manuscript the author can act on", which is what 80-hands-1 says.
5. **Icon at 24 px.** The green caret is small. A larger caret, or a caret with a short inserted stroke, would make "editing" read more clearly on a phone. This is not required.
6. **Rung 90 and 100 titles** share "builds a list". 100 could read "Leads a list, imprint or publication" so the two rungs are easier to tell apart.
7. `gaps.csv`, `GAPS.md`, `isco-coverage.csv` and the README totals still show this field as planned until they are next regenerated.

## Not verified

- **CIEP upgrade criteria.** The grade criteria (Intermediate and Professional) were not read. The ladder says so.
- **Pace's course list** was not re-read, and the dossier says it was not in the catalog text the drafter read.
- **Pages cited but not read.** The W3C EPUB Accessibility 1.1 page and the Student Press Law Center and NSPA pages answered 200 but were not read.

## Ready to merge

Yes, as a Draft, once the `checks` run passes. There is no new Safety Gate and nothing for Jordan.

## Web use

No web searches and no WebFetch.
- **Status requests:** one curl GET for each of the 56 addresses, plus three retries.
- **Pages read:** 22 cited pages, downloaded with curl for the title check, the overlap scan and the fact checks on Editing Essentials, Editors Canada certification and the CIEP training page.
- **Replacement search:** about 16 status requests to find live replacements for the REALM and Graham addresses, and two page reads to confirm the new targets.
