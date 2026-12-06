# Review: Writing 1.0.0 (new field ladder)

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the draft). Pull request #31, branch `ladder/writing`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (33/33), `node tools/check.mjs` (all pass, 9 ladders) and `node site/build.mjs` (9 ladders, 77 rung pages) pass, before and after the fixes. Every Writing URL was requested: all answer 200 except editors.ca (two pages) and scouting.org (two merit badge pages), which answer 403 to scripts but load in a browser, and one YouTube link (429, rate limit). All four Open Library work IDs match their titles.
2. **Format.** 11 rungs, 0 to 100 by tens, 60 can-dos (4, 5, 5, 6, 6, 6, 6, 5, 6, 5, 6). Head, hands and heart on every rung; every can-do starts with "Can", is yes/no and has a mentor check. No ages, percentages or points; "kids" rule kept ("children" does not appear). IDs follow the pattern; none exist on main, so 1.0.0 is correct for a first ladder on the master scale. Credit reads "First Rungs, founding maintainer", as on the other ladders; no borrowed brand words. No kid data. Safety: none needed (no physical risk); the posting-privacy line on each page is the right size.
3. **Sources spot-checked (WebFetch).**
   - Poynter ACES: three levels exist, named Introductory, Intermediate and Advanced Certificate in Editing; developmental editing is only in Advanced. Matches 70 / 80 / 90.
   - College Board calls AP English Language "an introductory college-level composition course"; skill categories (rhetorical situation, claims and evidence, reasoning and organization, style) as the dossier says.
   - San José State MFA outcomes: a publishable full-length work in a primary genre, and high proficiency in a second genre. Matches 90 hands-3 and 100 hands-1.
   - Editors Canada: four single designations (Certified Proofreader, Copy Editor, Stylistic Editor, Structural Editor) and Certified Professional Editor for all four; program active (exams each November). It recommends **at least five years of full-time editing before any exam**, not only before full CPE. The draft's note said otherwise; fixed.
   - California Department of Education page: holds the College and Career Readiness Anchor Standards for Writing (text types and purposes, production and distribution, research, range). The page itself does not say "Common Core"; California adopted the Common Core anchors as written. Acceptable as a stand-in for corestandards.org (blocked to the drafter); now noted in the dossier.
4. **Calibration.**
   - End-of-high-school anchor standards at about 50 and AP Lang 4–5 / first-year composition at 60 line up with Reading (AP Lit at 60). Bachelor's with thesis at 80 and MFA at 100 match Reading's honors thesis at 80 and MA at 100.
   - The editing strand climbs cleanly: proofread own work (40), line edit (70), copy edit with style sheet and fact-check (80), structural edit and editorial letter (90), choose and give the right level of edit (100).
   - **Rung 100 was overloaded.** It asked for a book-ready manuscript, a body of published work across several forms and editing at every level, on top of a defense, an AI brief and mentoring a writer to publication. Published work in two forms is already 80, and each editing level is already a lower rung. Trimmed (see fixes) to what a top MFA graduate at 24 has actually done.
   - Bottom (0–30) follows the stages of early writing sensibly; 10 hands-2's sound spelling is the right first-grade target.
5. **Overlap with Reading.** Literary-analysis essays stay on Reading (scope says so; Writing's arguments are on questions in the world). Writing 10 head-1 (say a word's first sound and pick a letter) is encoding, the reverse of Reading 10's letter-sound naming and phonemic awareness; it is close to Reading 10 hands-2 but distinct and earns its place. Writing 60 head-1 (rhetorical analysis of a speech or op-ed) is AP Lang's task and sits beside Reading 60's cold analysis of a poem or passage without repeating it.
6. **Originality.** Rung 60 against the AP page and WPA headings, 100 against SJSU outcomes, 80 heart-1 against the Editors Canada fundamentals: concepts shared, wording and order not reused.
7. **Automation.** 50 (credit AI help), 60 (judge an AI draft), 80 (direct an AI tool line by line), 100 (write the brief, judge output, say what a human adds). Fact-checking and reader testing anchor the middle. Good.

## Findings, ranked
1. **Rung 100 overloaded (fixed).** See fixes.
2. **Editors Canada experience advice misstated (fixed).** Five years of full-time editing is advised before any exam, so even one designation usually comes past 100 in practice. Kept at 100 as readiness of skill, with an honest note; flag to expert reviewers whether it belongs in Beyond 100 instead.
3. **Bachelor's degree credential links to the WPA first-year outcomes (minor, open).** That page is about first-year composition, not a degree. Swap for a real program's outcomes page in a patch version.
4. **70 hands-1 and 80 hands-3 gate on outside publication (note for experts).** Acceptance by an outside editor is the right signal but depends partly on luck and access; the "judge" and "organization's publication" options keep it reachable.
5. **Common Core cited through California's page (noted).** Acceptable; replace with corestandards.org when it can be fetched.

## Fixes made
- `rungs/100.md`: hands-2 now asks to place work in the main form with a selective publication (not a body of work across several forms); hands-3 now asks to judge which level of edit a manuscript needs and give it to a professional standard (not edit at every level). IDs kept. Summary, evidence, example, not-yet and Beyond 100 text updated to match.
- `ladder.yaml`: summary wording; Editors Canada note and Beyond 100 scope note corrected to the five-year advice.
- `CHANGELOG.md`, `docs/dossiers/writing.md`: matching wording; dossier notes that the California page does not name Common Core.

## Ready to merge
Yes, as a Draft. Finding 3 is a patch-version follow-up.
