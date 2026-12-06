# Review: Creative Arts Therapy 1.0.0 (new field ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #529, branch `parallel-07/creative-arts-therapy`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** At first `npm run check` against origin/main failed, because main had moved on (Tourism, Recreation and Sport Management and Arts and Entertainment Management had merged). origin/main is now merged in. The only conflict was the last lines of `catalog/catalog.csv`. All three new rows are kept, and `api/_ladders.js` was regenerated with `tools/ladder-ids.mjs`. `npm test` (216/216), `BASE_REF=origin/main npm run check` (all checks pass) and `node site/build.mjs` pass after the fixes.
2. **Files touched.** The diff against origin/main touches only the ladder folder, the dossier, this review, `icons/creative-arts-therapy.svg`, this ladder's own row in `catalog/catalog.csv`, the regenerated `api/_ladders.js` and one row in `catalog/field-traits.csv`. To check that row, review reran `tools/who-masters.mjs` on the O*NET 31.0 data in the repository (Work Values from 30.2). The creative-arts-therapy row it produced is byte for byte the same as the draft's. The script also produced rows for seven other new fields and 14 `career-traits.csv` rows; none of them is in this PR, and all were reverted. The row holds only this field's line, as wave three allows.
3. **Format.** There are 14 rungs: 0 to 100 by tens, plus 5, 15 and 25. There are 65 can-dos (3/4/4/4/4/5/5/5/5/5/5/5/5/6). Every rung has head, hands and heart, and every can-do starts with "Can" and has a mentor check. IDs follow `creative-arts-therapy-<rung>-<facet>-<n>`. This is a new ladder, so 1.0.0 is correct. All required headings are present. Every ways_to_learn list has three or more kinds. There are no ages, percentages or points in rung text. "Art for Kids Hub" and "PBS KIDS" are proper names on the VOICE allow list. There is no hype and no Patrol Family wording.
4. **who_masters.** The five habits are the field row's five `distinctive` styles in order: Empathy, Social Orientation, Optimism, Sincerity and Cooperation. Each uses the plain name from `catalog/work-styles.csv`. The summary says "tend to" and "usually", and there are no fixed-gift words. Every rung named in `how_it_grows` was checked against its page. One reference was wrong: self-care "at rungs 80 and 90" (rung 90 has no self-care can-do). It now names rungs 50 and 80.
5. **Sources.** The agent proxy refused direct `curl -sIL` to every outside host (403, "no rule or network setting allows this host"), so all 42 URLs were checked through WebFetch or marked unverified.
   - **Opened and claims confirmed:**
     - AMTA educational requirements: bachelor's degree from an approved program, 1,200 clinical training hours with a supervised internship, the CBMT exam, the MT-BC needed for practice, and New Jersey and Rhode Island licenses. The page says it is current as of February 2021.
     - AMTA standards for education and clinical training: functional piano, guitar, percussion and voice; at least 180 pre-internship hours across three or more populations; an internship of at least 900 hours; master's advanced competencies and a culminating project (thesis, clinical paper or demonstration project).
     - AATA "Becoming an art therapist": master's degree for entry; studio art in two- and three-dimensional media; developmental and abnormal psychology; a practicum of at least 100 hours and an internship of at least 600; CAAHEP accreditation through ACATE.
     - AATA credentials: ATR-P, ATR, ATR-BC and ATCS from the ATCB; ATR-P on completing education with a supervisor in place; 12 states license art therapists and 5 regulate them under another license.
     - ATCB required education: the ATR's graduate coursework and at least 700 supervised practicum and internship hours.
     - ADTA "Become a dance/movement therapist": master's entry through approved programs or the alternate route; R-DMT on acceptance by the DMTCB, then the BC-DMT; a broad dance background; volunteering in human service settings; shadowing limited by confidentiality.
     - NADTA education and credentials: the RDT is master's-level, through accredited programs or alternative training under a BCT, with an internship and work experience.
     - BLS, recreational therapists: bachelor's degree with an internship; certification by exam or by an equivalency path; licensure in a few states; therapists use art, drama, music, dance, sports and outings. The page does not name the CTRS.
     - NCTRC home page: names the CTRS.
     - Nationwide Children's teen volunteering: a real teen program with its own age rule, application, health requirements and an orientation on infection control, boundaries and privacy. It supports the rung 25 gate.
     - Ohio University news article on music therapy.
     - Scouting America Health Care Professions page. It opens, but it is the badge's announcement page rather than its requirements page.
   - **Unverified (not opened by review):** AATA ethics; AMTA code of ethics and standards of clinical practice; NADTA scope of practice; ADTA approved programs; CAAHEP program finder; the two Malchiodi book pages; Scouting America's Art, Music, Theater and Disabilities Awareness badge pages; Special Olympics Unified Sports; Red Cross volunteering; CDC clean hands; NCCIH; CASEL; Chrome Music Lab; PBS KIDS; the two YouTube channels; National Dance Institute; ACMI seals; 4-H; HOSA; OpenStax; Crash Course; PubMed; Explore Health Careers; the CITI Program. Most of these are already live in other ladders, and the claims made about them are modest.
6. **Originality.** The can-dos are First Rungs' own wording. Requirements are restated as facts (hours, degree levels), not as the associations' sentences. No merit badge title is used as a rung title. Badges appear only as named credentials at 15 and 20.
7. **Calibration.**
   - 0 (names feelings, makes things), 50 (commits to one discipline and meets program prerequisites) and 100 (a master's graduate practising under the ATR-P, the R-DMT or the MT-BC with supervision, with a thesis or capstone and an evaluated program) sit where the scale says.
   - The MT-BC and the CTRS sit at 70, matching the 4 Dec ruling that the base license sits around 70 to 80, and Nursing (clinical rotations at 65, license at 70).
   - Psychology 25 and this ladder's rung 25 both gate the first structured work with other people.
   - Rungs 0 to 30 step well: 5, 15 and 25 split the early climbs, and nothing below 60 asks the learner to choose activities for anyone's health.
   - One calibration fault was found and is fixed (finding 1).

## Findings, ranked
1. **Rung 70 did not fit three of the five professions (fixed).** Rung 70 asked every learner to complete "a full supervised internship" and plan full treatment cycles. Art, dance/movement and drama therapy have no undergraduate clinical internship. Their supervised hours start in the master's program (AATA's 100-hour practicum, ADTA, NADTA), so a learner on those routes could not meet the rung. Rung 70 now names both routes: the bachelor's internship and the MT-BC or CTRS, or enrolment in an approved or accredited master's program and completion of its first supervised practicum. The title, summary, evidence, mentor checks and dossier were changed to match.
2. **The scope left out programs the coverage row maps here (fixed).** `cip-coverage.csv` maps five more programs to this ladder: play therapy (51.2317), horticultural therapy (51.2316), animal-assisted therapy (51.2313), arts in medicine and health (51.3206) and pre-art therapy (51.1110). The scope named none of them. It now does, and they share the ladder's strands and Safety Gates. Their own credentials are a follow-up.
3. **The rung 20 helper role did not keep the adult present (fixed).** In the activity for younger children, the adult leader now stays present throughout, and the learner is never left in charge of the group or alone with a child. This matches the Early Childhood and Childcare rung 30 and 40 gate.
4. **The clinical gate named an accreditation that not every recreational therapy program holds (fixed).** The CTRS does not require an accredited program (BLS lists an academic path and an equivalency path). Rungs 60 and 70 now say "a recreational therapy degree program with a supervised internship".
5. **Recreational therapy was called a creative arts therapy (fixed).** It is a related profession that uses the arts among other activities. Rung 10 now names the four creative arts therapies and "the related profession of recreational therapy". The ladder's name and scope are unchanged.
6. **Wrong who_masters rung reference (fixed).** See check 4.
7. **Missing shared-file rows (follow-ups, not blocking).** There is no row in `catalog/field-interests.csv`, so the field is left out of questionnaire matches. There is no row in `catalog/breadth.csv`, so it sorts last in Health & care. `catalog/career-traits.csv` has no rows for 29-1129.01, 29-1125.00 and 25-1071.00. `npm run check` reports the first two as notices.

## Fixes made
- `rungs/070.md`: title, head-1, hands-1, head-2, heart-1, mentor checks, summary and evidence now cover both routes.
- `rungs/060.md` and `rungs/070.md`: the recreational therapy wording in the clinical gate.
- `rungs/020.md`: the adult leader is present throughout, in front matter and body.
- `rungs/010.md`: the four creative arts therapies, with recreational therapy as a related profession.
- `ladder.yaml`: the scope names play, horticultural and animal-assisted therapy, arts in health and pre-art therapy; the who_masters optimism habit names the right rungs.
- `docs/dossiers/creative-arts-therapy.md` and `CHANGELOG.md`: record the changes.
- origin/main merged in; `catalog/catalog.csv` conflict resolved by keeping all rows; `api/_ladders.js` regenerated.

## Safety Gate note
- **Rung 25, volunteering where people receive care.** Agree with the drafter's gate. Review recommends filing it under the Early Childhood and Childcare rungs 30 to 40 and Medicine rung 40 volunteering patterns, rather than First Aid and Lifeguarding. Those patterns have the same shape: volunteering only inside an organized program, under its staff and its own age rules and checks, with a parent's signature, and never alone with the people served. Approve as written.
- **Rung 60, clinical practice.** Agree, on the Nursing rung 65 pattern. Contact with clients in a therapy role happens only as an adult student in an approved degree program, at sites the program arranges, under a credentialed supervisor. The firm rule holds on every rung: no rung below 60 chooses activities for anyone's health, asks about their problems or observes therapy sessions, and every page says the learner never practises therapy on anyone, including friends and family. Approve as written.

## Ready to merge
Yes, as a Draft, with both gates held for Jordan.
