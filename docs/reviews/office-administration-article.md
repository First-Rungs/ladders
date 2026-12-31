# Review: What reaching Office Administration 100 opens up (article, draft)

Reviewed 31 Dec 2026 by the Independent Review thread (did not write the article). Branch `articles/office-administration`, PR #1092. Files: `articles/office-administration.md`, `articles/data/office-administration/*` (`pay.csv`, `growth.csv`, `employers.csv`, `charts.json`, `pay.svg`, `growth.svg`, `employers.svg`).

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and checks.** `node tools/check.mjs` passes before and after the fixes ("All checks passed"). `node site/build.mjs`: 709 ladders built. `node tools/internal-links.mjs`: "430559 links on 9220 pages, none broken". The links to Health Administration, Accounting and Archives and Records resolve.
2. **Charts against data.** `node tools/article-charts.mjs` reproduces all three SVGs byte for byte, before and after the fixes. `git status` shows no SVG changes anywhere. Every CSV row matches the table and text: pay $114,130, $76,590, $69,500, $55,570, $50,980 (all jobs, gray), $47,540, $45,930, $45,010, $41,340, $38,630, $38,010; growth +5.2%, +4.8%, +3.5% (all jobs, gray), +0.1%, 0.0%, −1.7%, −5.2%, −6.0%, −6.0%, −25.5%, −26.0%; employers 32%, 13%, 11%, 8%, 5%. The undrawn columns (`soc`, `jobs_2025`, `change_2025_35`, `openings_per_year`) match Table 1.2. The table's row order is not sorted by pay; this is acceptable.
3. **Sources.** BLS Table 1.2 (two parts of the page, offsets 0 and 150000), the four Handbook pages (Secretaries and Administrative Assistants read twice to get the exact AI wording), DOL Fact Sheet #43, the IAAP CAP handbook PDF, the ILO May 2025 brief, and the BFI working paper page and PDF were read with the web tool. The BLS exposure categories page was not refetched; the bullet uses the same facts verified in earlier reviews (Coaching, 28 Dec).
4. **Exposure bands.** In `catalog/automation-exposure.csv` (`overall_band`, `driver`): 43-4171.00, 43-2011.00, 43-9021.00, 43-9061.00, 43-6011.00, 43-6012.00, 43-6013.00, 43-6014.00 and 43-1011.00 are higher, ai; 11-3012.00 is some, ai. This matches the bullet. (General office clerks have a robot band of "some", but the overall band is higher and the driver is AI, so "mostly to AI" holds.) The `<!-- automation-exposure -->` marker is on its own line after the exposure bullets.
5. **Crosswalk and rungs.** Checked against `ladders/office-administration/ladder.yaml` and `rungs/*.md`. `workforce_entry` is rung 30 with receptionist, office clerk and data entry clerk. Rung 30's summary has supervised shifts at a front desk, school office or clinic reception. The article's rung descriptions match the rung titles: 40 team assistant, 50 daily administration, 60 executives, 70 office and staff, 80 designing systems. Crosswalk: MOS Associate is rung 40, MOS Expert 50, CAP 60, CAP with Organizational Management 70, CRM 80, and a master's in public administration or organizational management with a record of designing systems and training others is 100. All match and are marked as proposals. "What the ladder asks" matches rung 40 head-1, rung 60 hands-2 and rung 80 (the hands can-do and the summary). The rung 100 sentence said the person "trains the people who run them". Rung 100 says "who lead them" (title: "trains their leaders"), so the article was fixed to match.
6. **Wording.** Formal and plain. The status line "Draft — numbers as of December 2026" opens the body. "Kid" and "kids" do not appear, and the close uses "young person". There are no exclamation marks or hype. There is no career advice, and the article says so at the top and the end.
7. **Originality.** Five sentences followed source wording too closely and were reworded (see Fixes). No direct quotes from sources. The shared bullet labels are house labels used in other reviewed articles.

## Numbers checked

BLS Employment Projections Table 1.2 (2025 employment and median wage, 2025–35 projections; page meta-date 27 Aug 2026). The source gives figures in thousands:

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Office and administrative support 43-0000 | 18.8 million, about one in nine; −752,100, −4.0%; 1,727,700 openings | 18,792.7 (11.0% of all); −752.1, −4.0; 1,727.7 | OK |
| Receptionists 43-4171 | 947,500; −1.7%; 105,100; $38,010 | 947.5; −16.0, −1.7; 105.1; $38,010; HS, short-term OJT | OK |
| Switchboard operators 43-2011 | 35,400; −26.0%; 3,100; $38,630 | 35.4; −9.2, −26.0; 3.1; $38,630 | OK |
| Data entry keyers 43-9021 | 131,800; −25.5%; 7,700; $41,340 | 131.8; −33.6, −25.5; 7.7; $41,340 | OK |
| Office clerks, general 43-9061 | 2,600,000; −6.0%; 249,000; $45,010 | 2,600.0; −156.2, −6.0; 249.0; $45,010 | OK |
| Secretaries, except legal, medical, executive 43-6014 | 1,889,800; −6.0%; 163,900; $47,540 | 1,889.8; −114.1, −6.0; 163.9; $47,540 | OK |
| Medical secretaries 43-6013 | 979,000; +4.8%; 89,200; $45,930 | 979.0; 47.1, 4.8; 89.2; $45,930; moderate-term OJT | OK |
| Legal secretaries 43-6012 | 157,600; −5.2%; 18,100; $55,570 | 157.6; −8.3, −5.2; 18.1; $55,570; moderate-term OJT | OK |
| Executive secretaries 43-6011 | 489,300; 0.0%; 43,300; $76,590 | 489.3; −0.1, 0.0; 43.3; $76,590; less than 5 years' experience | OK |
| First-line supervisors 43-1011 | 1,506,100; +0.1%; 127,400; $69,500 | 1,506.1; 0.9, 0.1; 127.4; $69,500 | OK |
| Administrative services managers 11-3012 | 279,000; +5.2%; 22,000; $114,130; bachelor's | 279.0; 14.4, 5.2; 22.0; $114,130; bachelor's, less than 5 years | OK |
| Total, all occupations | 170.3 million; +3.5%; $50,980 | 170,280.8; 5,917.6, 3.5; 17,461.8; $50,980 | OK |

Other sources:

| Item | Article | Source | Result |
|---|---|---|---|
| Handbook, Secretaries and Administrative Assistants (modified 30 Nov 2026): $35,360 / $77,720; employers 32, 13, 11, 8, 5; most full time; legal and medical several months' training; executive several years' experience; all openings from replacement | yes | same | OK |
| Same: technology including SI/AI and digital tools; managers doing assistants' tasks | sentence close to the source | same facts | Fixed (reworded) |
| Handbook, Receptionists (modified 29 Oct 2026): hourly $13.83 / $24.01, no annual tails; 42% healthcare; most full time, some evenings and weekends in hospitals and nursing homes; few days to a month of training; may advance; all openings from replacement | yes | same | OK |
| Same: growth limited by automation | "keep automating, for example with software, websites and mobile apps" | "automate or consolidate"; software, websites, mobile apps used to interact with the public | Fixed (consolidation added, reworded) |
| Handbook, General Office Clerks (modified 29 Oct 2026): hourly $14.57 / $31.10; 14, 11, 10, 10; part-time common; up to 1 month of training; may advance, often depending on experience; all openings from replacement | yes | same | OK |
| Same: technology "automates document preparation and other clerical tasks" | yes | the source says technology automates clerical tasks; electronic filing and file sharing let other workers do clerks' tasks | Fixed ("document preparation" removed; reworded) |
| Handbook, Administrative Services and Facilities Managers (modified 29 Oct 2026): $67,100 / $207,720; 13, 11, 11; some work over 40 hours; bachelor's and experience showing managerial and leadership ability; growth from emphasis on efficiency and process improvement | yes | same | OK |
| Same: certification not required, may give an advantage | wording close to the source | same | Fixed (reworded) |
| DOL Fact Sheet #43 (rev. Dec 2016): 3 hours on a school day, 18 in a school week, 7 a.m.–7 p.m., 9 p.m. June 1–Labor Day | yes | same | OK |
| Same: "may work in most office jobs" | yes | lists "office work" among permitted jobs; "most" is not stated | Fixed |
| IAAP CAP handbook (06.2024): 2/3/4 years by degree, within past 10 years; 3-hour exam, 200–225 multiple-choice questions; recertify every 3 years | yes | same | OK |
| Same: "paid" work experience | yes | not stated; the handbook says internships and work-study do not qualify | Fixed |
| ILO Research Brief, May 2025: clerical occupations still most exposed; greatest effect is transforming work | yes | same | OK |
| Humlum and Vestergaard, BFI WP 2025-56 (15 Apr 2025): about 25,000 workers, 11 occupations including office clerks; 2.8% of hours saved; no significant effect on earnings or recorded hours in any occupation; admin data to 2024 | yes | same | OK |
| Same: "also NBER Working Paper 33777" | yes | NBER w33777 is now titled *Still Waters, Rapid Currents: Early Labor Market Transformation under Generative AI*, a revised version that may differ | Fixed (removed) |
| BLS exposure page: four levels, SI is BLS's term for AI, relative, not a forecast of job loss, updated 30 Nov 2026 | yes | not refetched (see Check 3) | Accepted on prior verification |

## Fixes made
- `articles/office-administration.md`:
  - Opening: rung 100 "trains the people who run them" changed to "who lead them", to match rung 100.
  - Big picture: the replacement-openings sentence now also cites the Secretaries Handbook page, which it covers.
  - How people get there: the Fact Sheet #43 sentence no longer says "most office jobs" and was reworded.
  - Degrees and credentials: the certification sentence was reworded. "Paid" was removed from the CAP eligibility sentence, and the handbook's exclusion of internships and work-study was added.
  - AI section: the secretaries, clerks and receptionists sentences were reworded away from Handbook wording. The clerks sentence no longer adds "document preparation". The receptionists sentence now includes consolidation. The NBER number was removed.
- No CSV, `charts.json` or SVG changes.

## Follow-ups (not blocking)
1. The BLS exposure categories page should be refetched in a later run.
2. The table's short job descriptions were not checked line by line against each Handbook's What They Do tab. They are plain descriptions.
3. Switchboard operators, data entry keyers and first-line supervisors have no Handbook page of their own and are left unlinked. This is correct.
4. The data links in the captions point to `github.com/.../blob/main/...` and will 404 until the PR merges (as with other articles).
5. `charts.json` `note` fields are still not drawn in the SVGs (open since the Leadership review).
6. The ladder uses British "organised", "practised" and "centre". A house spelling rule is still not in `brand/VOICE.md`.

## Web use
13: 1 search (NBER w33777); 12 page fetches (BLS Table 1.2 twice, at offsets 0 and 150000; Handbook Secretaries and Administrative Assistants twice; Receptionists; General Office Clerks; Administrative Services and Facilities Managers; DOL Fact Sheet #43; IAAP CAP handbook PDF; ILO brief; BFI page; BFI PDF).

## Ready to merge
Yes, as a Draft, once the `checks` run succeeds.
