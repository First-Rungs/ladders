# Review: Conducting 1.0.0 (new field ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #602, branch `review/conducting` (the draft commit ef975faa).

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** origin/main was already contained in the draft (merge was a no-op). `npm test`, `BASE_REF=origin/main npm run check` and `node site/build.mjs` pass after the fixes. The diff against origin/main touches only the ladder folder, its dossier and review, this field's own rows in `catalog/catalog.csv`, `catalog/field-interests.csv` and `catalog/field-traits.csv`, and the regenerated `api/_ladders.js`. `npm run calibration` shows no drift for any credential this ladder uses.
2. **who_masters.** `node tools/who-masters.mjs` reproduces the `conducting` row in `catalog/field-traits.csv` exactly (O*NET 31.0, six careers); its changes to other rows were reverted. The five habits match the row (Social Orientation, Innovation, Optimism, Leadership Orientation as distinctive styles; Dependability as strongest overall), are written in First Rungs' words, and every `how_it_grows` sentence points at a can-do that is really on the named rung. The questionnaire row (ASE) matches the row's interest averages (A 5.57, S 5.09, E 3.62); review moved it into alphabetical order.
3. **Format.** Thirteen rungs (0 to 100 by tens, plus 15 and 25), 63 can-dos, head, hands and heart on every rung, every can-do starts with "Can" and has a Mentor Check, IDs follow the pattern. Version 1.0.0, status draft, credits "First Rungs". No ages, percentages, points, dates in plans, "kid", hype or Patrol Family words.
4. **Sources.** `curl -sIL` was refused by the proxy for every outside host, so the key sources were opened with the fetch tool:
   - LCM Examinations, Diplomas in Conducting syllabus (UWL): confirmed. DipLCM is "consistent with" a Level 4 (first-year) undergraduate module, ALCM Level 5 (second year), LLCM Level 6 (final year), FLCM a master's-level module; minimum ensembles of eight, eight, twelve and twenty; a score discussion from LLCM. The syllabus speaks of module level, not a whole year of study; the notes now say so.
   - ACDA Student Conducting Masterclass: the cited guidelines page is the 2021 cycle (virtual, full-time students, ACDA student members only). The 2027 call (application information PDF) chooses up to four undergraduate and four graduate conductors from video for the National Conference, open to degree students full or part time who hold active or student membership. Source, credential URLs and notes now point to the 2027 call.
   - University of Kansas BME: confirmed (Conducting I, rehearsal and conducting clinics in band, choral and orchestra plus an advanced clinic, choral and instrumental methods, student teaching and internship, Kansas PreK-12 licensure with the Praxis II music exam).
   - UMKC MM in Conducting: confirmed (gesture, rehearsing and finding faults in pitch, rhythm, intonation, precision and balance, style periods, core repertory, analysis; choral, orchestral and wind areas; one public performance and one rehearsal or lecture demonstration).
   - League of American Orchestras, Bruno Walter National Conductor Preview: confirmed (assistant, associate and fellow conductors, chosen from many applicants, rehearse a professional orchestra before search committees; "poised for music directorships").
   - Rice MMus in Orchestral Conducting: **unverified** in review (not reopened to stay inside the fetch budget). Its claims are modest and used only alongside UMKC at rung 100.
   - All ways_to_learn links are reused from live ladders (Music Performance, Choir Singing, Marching Band, Teaching and others); not reopened, **unverified** in review.
5. **ABRSM and Trinity.** The ladder maps neither. The dossier says only that ABRSM once offered diplomas in music direction and that no ABRSM or Trinity conducting grades were found. Nothing wrong is claimed; review did not reopen this (**unverified**, not load-bearing).
6. **Originality.** Can-dos are written fresh. The UMKC outcomes, the KU course list and the LCM syllabus are paraphrased in the dossier and never reworded into rung text. No merit badge title is used as our own (the Music merit badge appears only as a way to learn).

## Calibration
- **Against Music Performance.** Music Performance puts the performance bachelor's at 80 and its first college years at 70. Here a music education graduate with a license sits at 70. That is right: Teaching places the initial license at 70, the 4 Dec ruling puts base licenses at 70 to 80, and a BME carries one conducting course and four short clinics (confirmed on the KU page), which is broad but not deep conducting training. Directing an ensemble of one's own at 80 plays the part a senior recital plays at 80 on Music Performance. The master's at 100 matches.
- **LCM diplomas.** DipLCM 60, ALCM 70, LLCM 80, FLCM 100 is sound. Music Performance places ABRSM's ARSM (also first-year level) at 70, so DipLCM here sits ten lower; this is because rung 70 on this ladder is a graduate while rung 70 on Music Performance is mid-degree. Measured against each ladder's own 70 and 80 the two series agree: the final-year-level diploma sits at 80 on both (LRSM, LLCM) and the master's-level one at 100 on both (FRSM, FLCM). The DipLCM note "about rungs 60 to 65" is honest.
- **ACDA masterclass.** National selection of at most four undergraduates reads as a top undergraduate conductor: above the BME graduate at 70, about 75 to 80. Graduate selection at 90 fits a strong first-year master's conductor. Kept.
- **0 to 30.** Well stepped: following a leader (0), beating patterns and counting in (10), first leading a song (15), shaping the music with gesture on recordings (20), warm-ups and sectionals for a director (25), first short piece with a live ensemble (30). Rung 50 (a piece in public concert, keyboard and singing of lines) is a strong high school student conductor; 60 is college-ready.

## Findings, ranked
1. **ACDA facts out of date (fixed).** The cited page is the 2021 cycle; the eligibility stated (full-time, student members only) no longer holds. Now cites the 2027 call with its own terms.
2. **Youth protection at rung 50 sat on the wrong can-do (fixed).** It was attached to working with an accompanist (hands-2) instead of conducting the concert (hands-1).
3. **Student-leader wording unclear (fixed).** "who stays responsible, in the building and able to see in" read awkwardly; now "who stays responsible and in the building, with the room open to view" at 25, 30, 40, 50 and 60. Substance unchanged.
4. **Parent consent at rung 80 covered all members (fixed).** Community and church ensembles include adults; consent now applies to young members (rung 100 already said minors).
5. **LCM level wording (fixed).** The syllabus states module level; notes and dossier now say so and add LLCM's ensemble of twelve.
6. **Minor (fixed).** British spellings (programme, favour, favourite) to US; the questionnaire row moved into alphabetical order.
7. **No icon (follow-up, not blocking).** See below.

## Fixes made
- `rungs/025.md` to `rungs/060.md`: youth protection wording; `rungs/050.md`: safety moved to `conducting-50-hands-1`.
- `rungs/080.md`: young members' consent, spelling, ACDA URL. `rungs/090.md`: ACDA URL, spelling. `rungs/030.md`: spelling.
- `ladder.yaml`: ACDA source and credential notes and URL; LCM notes at module level.
- `docs/dossiers/conducting.md`: ACDA and LCM facts as confirmed. `CHANGELOG.md`: review fixes listed.
- `catalog/field-interests.csv`: own row moved into alphabetical order.

## Icon
No `icon` line and no `icons/conducting.svg`. Review does not add `icon: music-performance`: Conducting and Music Performance sit next to each other in Arts, and the same icon on both would make two different fields look like one. Sharing is meant for a skill that is a field's natural first step; conducting is a separate field. The site falls back to the generic ladder icon (as for Teaching and Leadership) until `icons/conducting.svg` is drawn to brand/ICONS.md (a baton over a beat pattern) and an ICON-MAP row is added.

## Safety Gate
The drafter raised no Safety Gate and offered one optional ruling. Review agrees no gate is needed: no rung lets a minor lead younger children without an adult from the program in the room, hearing (30), recording consent (60), student teaching (70) and adult directors leading minors (80, 100) follow live patterns from Music Performance and Teaching. Review supports the optional ruling, grouped with Teaching's student-leader pattern: student leaders (section leaders, drum majors, student directors) lead peers at 25 to 60 only inside a school or organized program, under its director's plan, with the director in the building and the room open to view, and with an adult in the room when younger children are present.

## Ready to merge
Yes, as a Draft, with the icon and back-links as follow-ups.
