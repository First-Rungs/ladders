# Review: History 1.0.0 (new field ladder)

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the draft). Queue item 50, branch `ladder/history`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (83/83), `npm run check` (53 ladders, all pass) and `node site/build.mjs` (53 ladders, 530 rung pages) pass before and after the fixes.
2. **Format.** 11 rungs, 0 to 100 by tens, 57 can-dos (4, 5, 5, 5, 5, 6, 5, 5, 6, 5, 6). Head, hands and heart on every rung. Every can-do starts with "Can", can be answered yes or no, and has a one-line mentor check that matches the body list. No ages, percentages or points. "Children" and "child" do not appear. Words are plain, and terms of art (finding aid, historiography) are explained by their context. IDs follow the pattern. None exist on main, so 1.0.0 is right. The credit reads "First Rungs".
3. **Calibration (mastery framing).**
   - 0–40 explore: from then and now, through a first primary source, to corroboration and short cited arguments. This follows Reading Like a Historian's order (sourcing, then context, then corroboration).
   - 50 commit: one original project carried from question to public result (an NHD regional or affiliate entry). It is defined by its can-dos (months of research, a source found beyond a search engine, an annotated list that judges each source, revision after criticism), so a thin middle-school entry would not meet it.
   - 60: AP U.S., World and European History at 4 or 5, and an NHD National Contest entry. AP sits at 60 on Writing and Reading and at 50–60 on Mathematics, so this matches.
   - 70: archival work and historiography, about a college junior's seminar.
   - 80: a bachelor's with a thesis, measured against the AHA History Discipline Core. Same placement as Reading 80 and Writing 80.
   - 90: a master's student partway through (field reading list, approved proposal, a public history product made with a partner).
   - 100: a top MA graduate in history or public history (a defended thesis, a project led to a public result, judging any historical work, honesty standards). Doctorates and books go Beyond 100, as Leadership does.
   - Steps are even. No rung is overloaded. Rung 100 asks for what one strong MA year actually produces.
4. **Can-do quality.** Head, hands and heart are genuine. Head can-dos explain or judge, hands can-dos make or find something, heart can-dos are about care, fairness, honesty and humility (handling originals gently, "I don't know yet", steelmanning, discretion with private records, changing one's mind on evidence). One wording fix at 80 (see fixes).
5. **Originality.** I compared the drafted text with the source wording:
   - AHA History Discipline Core (all six competencies and their outcomes, read via WebFetch): rung 80 and the dossier share its concepts, but no sentence matches. "Revise analyses and narratives when new evidence requires it" and 80 heart-1 share an idea, not wording.
   - URI MA outcomes (five, read): 100 head-2 and hands-1 are fresh wording.
   - Hunter MA outcomes (read): the dossier's 10,000-word thesis and its approval by an adviser, a second reader and the graduate director are accurate.
   - NCPH graduate best practices PDF (read via WebFetch): internship with a significant work product, collaboration and shared authority, and a culminating thesis or public product. 90 and 100 are fresh wording.
   - College Board AP U.S. History overview: the page describes it as "introductory college-level". 60 hands-1's "point of view, purpose, audience or situation" uses AP's standard sourcing terms as names, reordered inside an original sentence. That is acceptable.
   - Historical Thinking Project (six concepts, read): concept names only.
   - Nothing was copied or closely reworded.
6. **Automation.** AI appears only as work to check or direct: correct an AI-drafted timeline (60), trace altered or invented citations (80), judge an AI-drafted history and disclose one's own AI use (100). Timeline-building at 20 requires checking each date in more than one place. Good.
7. **Neutrality.** No Patrol Family words, missions or band names anywhere in the ladder, dossier or icon. Contested history is handled as evidence and interpretation: 40 heart-1, 60 heart-1, 80 hands-3 and 100 heart-1 ask for fair accounts of every side plus what the evidence settles. The examples (mill, flood, strike, school closing, monument) take no side.
8. **Icon.** An hourglass, with the falling sand and its pile as the single green idea. It follows the style: 48 viewBox, ink #14181F at 2.25, round caps, `<title>History</title>`. It reads clearly at 24 px and cannot be mistaken for the columned building (family heritage and history), the tree (family history), the microphone and speech bubble (oral history) or the open book (reading). No other icon uses an hourglass. The ICON-MAP line is correct. Sheet rendered and viewed.
9. **Links.** All 49 unique URLs were requested with a browser-like User-Agent.
   - 200: all institutional, course, tool and YouTube links.
   - 403 to scripts: historians.org (AHA Core), the ncph.org PDF and the two scouting.org merit badge pages. All four exist: AHA and NCPH were read via WebFetch in this review, and scouting.org 403s are already accepted on merged ladders (see docs/reviews/writing.md).
   - www.docsteach.org returned 403 to scripts, but it is a redirect to the canonical https://docsteach.org/, which answers 200 even to the link checker's own User-Agent. Fixed.
   - tools/linkcheck.mjs treats 403 as broken (HEAD then GET, pass only on 2xx/3xx). The four bot-blocked URLs will show in the nightly report, as scouting.org already does. **Decision: keep them.** AHA is the defining source for 80 and has no reachable equal. NCPH appears only in `sources`. The sources entries already say "scripted link checks get a 403". Note: `node tools/linkcheck.mjs ladders/history` reports 0 links, because the tool expects the ladders root. Run it on `ladders`.
   - Open Library: confirmed by JSON title What Is History?, Letting Go?, Historical Thinking and Other Unnatural Acts, The Presence of the Past, Public History, Why Learn History, From Reliable Sources, A Little History of the World and Reading Like a Historian. Seven more answered 200 on the first pass, but their titles could not be confirmed under rate limiting. Two (Timelines of Everything, OL19760925W, and The Landscape of History, OL2865965W) only timed out and are **unverified**.
10. **Safety.** The entries are sensible and proportionate. At 50, contacting strangers and archives needs parent or guardian approval, goes through a teacher or the institution, uses public places and follows Oral History's consent rules. At 70, volunteering goes through the organization's youth program with a named supervisor. At 80, narrator releases are respected. At 90, the learner works under the partner's supervision. There are no physical hazards. **No Safety Gate is needed, and nothing goes to ops/FOR-JORDAN.md.**
11. **Scope and credentials.**
    - Borders are clean. Recording and consent stay with Oral History. Genealogy, family records and DNA stay with Family History. History takes interpreting memory as evidence in general (80 head-2), which Oral History's scope already hands to "a future History ladder". No can-do duplicates Family History's.
    - Credentials verified:
      - NHD: work moves from school to regional or affiliate contests with feedback and revision between levels, and the top two entries in each category at an affiliate contest are invited to the National Contest (nhd.org/contest).
      - AP U.S. History is "introductory college-level".
      - The Northeastern page is the MA in History with a Public History Concentration (300 hours of fieldwork).
      - Certified Archivist: the drafter's claim of "no education or work experience prerequisites" is **correct**. ACA removed all eligibility requirements starting with the 2026 exam (certifiedarchivists.org/get-certified). It is reasonably placed at 100 for the archival strand only.

## Fixes made
- `rungs/020.md`, `rungs/030.md`: DocsTeach URL changed from `https://www.docsteach.org/` (403 to scripts) to the canonical `https://docsteach.org/` (200).
- `ladder.yaml`: crosswalk name changed from "AP World History, Modern" to College Board's "AP World History: Modern", matching rung 60.
- `rungs/080.md` hands-1: "judged by faculty or an equal reader" changed to "judged by faculty or another qualified reader" (plain words). ID unchanged.

## Left for later (not blocking)
1. **Oral History scope** (`ladders/oral-history/ladder.yaml`, PR #65) still says interpreting oral histories as evidence belongs to "a future History ladder". Update it to name History rung 80 when either ladder next changes.
2. **Oral History counts_toward.** QUEUE item 50 calls History the "parent of oral-history and local-history", but Oral History counts only toward Family History. The Coordinator should decide whether Oral History also counts toward a History rung, and which one. It probably meets no whole History rung, so it may get no counts_toward entry, just as Family History 60 and 80 have none.
3. ~~Open Library IDs OL19760925W and OL2865965W~~ Resolved by the Coordinator after review: Timelines of Everything now links to Penguin Random House's page (200); The Landscape of History removed from rung 100 (it still has four other books).
4. **Bot-blocked links** (historians.org, ncph.org, scouting.org): they will keep appearing in the nightly link check. A future allowlist in tools/linkcheck.mjs for known bot-blocked institutional hosts would quiet them across all ladders.
5. **For expert reviewers:** whether an NHD National Contest entry belongs at 60 or nearer 55, given that NHD runs from grade 6.

## Sources verified vs unverified
- **Verified in this review:**
  - AHA History Discipline Core (WebFetch)
  - URI MA learning outcomes (WebFetch)
  - Hunter MA learning outcomes (curl)
  - NCPH graduate best practices PDF (WebFetch)
  - ACA Get Certified page (curl)
  - NHD Contest and National Contest pages (curl)
  - College Board AP U.S. History page (curl)
  - Historical Thinking Project concepts (curl)
  - Northeastern MA public history page (curl)
- **Link checked only:** Digital Inquiry Group pages (200), AP World and AP European pages, Scouting America merit badge pages (403), the rest of ways_to_learn.
- **Blocked to this review:** WebFetch permission prompts timed out for certifiedarchivists.org (curl was used instead), inquirygroup.org/history-lessons and docsteach.org (status checked by curl).

## Web use
About 12 WebFetch/curl page reads for content, plus one status sweep of 49 URLs and Open Library JSON retries, which hit rate limits. Within budget.

## Ready to merge
Yes, as a Draft.
