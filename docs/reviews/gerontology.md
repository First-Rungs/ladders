# Review: Gerontology 1.0.0 (field ladder, new draft)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #597, branch `parallel-04/gerontology`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** origin/main merged first (conflicts in `catalog/catalog.csv`, `breadth.csv`, `careers.csv` and `field-interests.csv` resolved by keeping both sides' rows; `api/_ladders.js` merged cleanly and adds only `'gerontology'`). `npm test` (224 pass, 0 fail), `npm run check` (all pass) and `node site/build.mjs` pass after the merge and after fixes.
2. **Format.** Fourteen rungs (0, 5, 10, 15, 20, 25, 30, then every 10), head, hands and heart on every rung, every can-do starts with "Can" and has a mentor check. Voice uses "the learner"; no "kid", no dates in ladder text, nothing about Patrol Family, no ages or percentages. The Genealogy merit badge is cited only as a source in the house form.
3. **Catalog.** `catalog.csv` row: CIP 30.1101 matches the coverage row (data row 34 of `catalog/coverage/new-ladders.csv`); O*NET 19-3099.00, 19-1042.00, 21-1022.00, 21-1093.00, 11-9111.00 and 29-1125.00 all exist in `catalog/onet-occupations.csv`; notes line present. One row each in `breadth.csv`, `field-interests.csv` (SIC) and `field-traits.csv`; `careers.csv`, `career-traits.csv` and `career-data.csv` add only the three careers new to the catalog (21-1022.00, 21-1093.00, 29-1125.00), each present once. No unrelated churn.
4. **Who masters.** Follows docs/WHO-MASTERS.md: leads with the field row's distinctive styles (Empathy, Sincerity, Social Orientation), then Cooperation and Dependability from `styles`; tendencies, not gifts; every habit names rungs; basis lists the six careers of the field-traits row.
5. **Sources spot-checked (7 web uses).** NAB HSE FAQ (education route: bachelor's from an HSE-accredited program and an AIT of at least 1,000 hours; national line-of-service exams; "the state will continue to issue a license"). Dementia Friends USA (anyone of any age, online or live, administered by USAging). GSA Program of Merit (voluntary designation covering associate, bachelor's, master's, certificate and other programs; not accreditation). GSA 2025 competencies PDF (11 core, 8 selective; no separate level sets). CDC falls key points (leading cause of injury death for older adults; STEADI, medicines review). One web search and the California Department of Public Health NHA page for licence eligibility (bachelor's or equivalent, 1,000-hour AIT, state and NAB national exams).
6. **Originality.** Wording is First Rungs' own; no GSA, NAB, CDC or Dementia Friends text reused.

## Points checked hardest
- **Credential placement.** Dementia Friend at 30: honest (open to anyone, signals only part of the rung, as the note says). Associate 60, bachelor's 70, master's 100: consistent with Health Administration and the Program of Merit levels. **Nursing home administrator licence at 80: honest.** States require a bachelor's (or long experience), an administrator-in-training placement (1,000 hours in California) and the state and NAB national exams; the licence follows the bachelor's at 70 by about a year, inside the packet's 70 to 80 band for a licensed base, and is scoped to learners who run a nursing home. HSE at 90 sits above it correctly (it adds the RCAL and HCBS lines).
- **Low rungs, dignity and privacy.** Rungs 0 to 40 never involve personal care, lifting, feeding, transfers, wheelchairs or medical tasks; each care-setting page says staff do these. Rung 5 interviews happen with a parent present after the person agrees, and the family keeps the recording. No rung collects older people's personal or health information or photographs them; rung 10 keeps passwords, money and settings with the relative. Rungs 0 to 30 are real, doable steps toward the field (family, letters through an agreed program, an intergenerational program, falls and hearing, Dementia Friends).
- **Data about children (fixed).** Rung 40's example surveyed classmates. Rewritten so the study surveys senior-center members and compares with published data on young people's views; the safety entry now says participants at this rung are adults and the learner collects no data about other children.
- **Gates.** Rungs 20 and 40 reuse Nursing 40 and Health Administration 40 (facility's own volunteer rules, staff present). Rung 40 research reuses the pending Psychology 25 gate, plus the facility's written permission. Rung 50 reuses Health Administration 50 (other people's information) and Nursing 40/50 (care settings; personal care only after a nurse aide or home health aide program).
- **Rung 50 home visits: new, kept in Held.** Babysitting's live gates cover a sitter in a home whose family the sitter's parent knows and approves job by job; Pet Sitting 4 (itself held) covers an empty home of owners the family already knows; Nursing covers facilities and certified aides. None covers a minor alone in the private home of an unrelated adult matched by an agency, so the element is new. Independent Review recommends (b) (pairs or staff for a minor, whatever the agency's rule), in line with the Tailoring and Sewing 50 second-adult rule; (a) is acceptable. Recorded in the side file.
- **Overlap.** Nursing keeps hands-on care; Psychology keeps general mind science; Health Administration keeps health services management (it does not cover long-term care specifically, so 80 does not duplicate it); Oral History keeps release forms and archives. Scope names each boundary.
- **Icon (fixed).** The draft's green accent was the cane, making a mobility aid the thing that defines older people. Redrawn: an upright older person with a cane in ink, holding hands with a smaller, lighter figure; the joined arms are the green accent. Distinct from Babysitting (adult bust with green child) and Family Life (house). Checked at 256 and 24 px.

## Findings, ranked
1. Icon accent on the cane leaned toward a frailty stereotype (fixed).
2. Rung 40 example collected data from classmates (fixed; safety line added).
3. Dossier listed arts and humanities among GSA's core competencies; it is selective (II.5) (fixed).
4. Rung 30 safety entry began with a stray "Wellbeing rule." label used nowhere else (removed).
5. Merge conflicts with main in four catalog CSVs (resolved, both sides kept).

## Fixes made
- `icons/gerontology.svg` redrawn; dossier and side-file icon notes updated.
- `rungs/040.md`: example study and safety entry (adults only, no data about other children).
- `rungs/030.md`: removed "Wellbeing rule." label.
- `docs/dossiers/gerontology.md`: GSA competency categories corrected.
- Side file: Held entry now cites PR #597 with the Independent Review view.

## Unverified URLs
nabweb.org home, acl.gov, eldercare.acl.gov, alz.org, aarp.org, gu.org, nia.nih.gov/health, nidcd.nih.gov hearing loss page, the WHO safe-listening news item, ncoa.org, usaging.org, mealsonwheelsamerica.org, dol.gov YouthRules, societyforscience.org human participants rules, about.citiprogram.org, StoryCorps support page and YouTube channel, oralhistory.org best practices, OpenStax books, Khan Academy, Open Library searches, onetonline.org, scouting.org Genealogy page, geron.org home.

## Ready to merge
Yes, after the Held decision on rung 50 home visits and a coordinator check that the catalog rows merge cleanly with other wave-three PRs.
