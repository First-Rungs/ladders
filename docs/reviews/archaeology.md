# Review: Archaeology 1.0.0 (field ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #274, branch `parallel-10/archaeology`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 fail), `npm run check` (208 ladders, all pass) and `node site/build.mjs` (208 ladders, 1689 rung pages) pass before and after the fixes. `api/_ladders.js` is unchanged.
2. **Format.** Rungs 0, 10, 20, 25, 30 and every ten to 100, each with a file. The finer rung at 25 (site law and ethics before any hands-on work) is justified: the most common harm young people do to sites is collecting, and the law should come before the trowel. Four can-dos per rung, head, hands and heart on every rung. IDs follow `<id>-<NN>-<facet>-<n>`. Every can-do starts with "Can", is observable and has a mentor check. No ages, percentages, points, "kid(s)", Patrol Family idiom or hype words. Required headings present; three or more kinds of ways to learn on every rung after the fixes.
3. **Rung logic.** Wonders what things tell us, reads the past from things left behind, investigates a site on paper, knows the law and the ethics, takes part in public archaeology, learns fieldwork in a youth field program, analyses finds, completes a field school, works as a field technician, practises as a professional, directs projects, advances the field at master level. Each is a real step in the order the field teaches it (law before digging, supervised public work before excavation, field school before paid work).
4. **Calibration against neighbours.** Rung 30 (public archaeology, the Archaeology merit badge) sits beside Museum Curation 30 and History 30. Rungs 80 to 100 now match Museum Curation and Archives and Records, both just merged: 80 a newly qualified professional finishing graduate study, 90 leading small projects and mentoring, 100 running a program and contributing to the field through an article, talk, course or synthesis. The draft's 100 ("results published in peer-reviewed venues" over a multi-year program, two papers) and 90 (directing a data recovery excavation) overshot what a highly capable early-career person reaches; recast (finding 2). The registration credential at 80 was wrong (finding 1).
5. **Sources.** Opened by the review (6 pages; the Register's page read three times for detail):
   - Register of Professional Archaeologists, Why register: live. **Registered Professional Archaeologist** needs a graduate degree with a thesis (or two primary-authored technical reports) **and 24 months in a supervisory capacity directing fieldwork**; a student field school does not count. The **Registered Archaeologist** category needs a degree, 24 months of supervised work for a professional organisation (field school counts for up to four weeks) and one technical report. The draft placed RPA at 80 and omitted the supervisory requirement (fixed).
   - National Park Service ARPA page: live. ARPA covers public (federal) lands and Indian lands, requires permits, sets criminal penalties and protects site location information. The draft said "public land" (fixed to federal and tribal land, with state laws named for state land and graves).
   - NPS "Learn the Law" ARPA lesson: live, a grades 9 to 12 lesson. Fits rung 25.
   - Crow Canyon CRM field school: live, a two-week course open to people not in college. Fits rungs 60 to 100.
   - Crow Canyon college field school: live, an undergraduate field school certified by the Register, but its federal funding has been rescinded and future seasons are under review. It was listed at rungs 30 and 40 as a youth program, which it is not (removed there; retitled at 50 and 60 with its status).
   - PBS Time Team America clip: live, a short clip about a Crow Canyon field school for high school students. Retitled to say so; it is the ladder's best pointer for rung 40.
   - Not opened, unverified: Scouting America Archaeology merit badge page (URL pattern matches other badge pages), BLM Project Archaeology, SAA Principles of Archaeological Ethics. NPS NAGPRA, National Register, Smithsonian Learning Lab and Library of Congress pages already pass in live ladders.
6. **Site law.** ARPA: now "federal and tribal land", with state laws on state land and graves; digging or collecting there without a permit breaks the law (true even for surface finds such as arrowheads, which other federal land rules cover where ARPA's own penalties do not). NAGPRA: now scoped to federal and tribal land with state burial laws named, and the first step (work stops, the authorities are told) stated. Reporting a find now keeps its location out of public view, as ARPA's confidentiality rule expects. RPA requirements: corrected as above. Youth-labor and trench depths (four feet for employed minors, five feet for protective systems) are from the federal rules as the review knows them, not opened: unverified.
7. **Originality.** Can-dos and bodies are First Rungs' own wording. Field terms (stratigraphy, typology, data recovery, principal investigator) are named, not quoted. The merit badge appears only as a Scouting America credential and way to learn.
8. **Automation check.** Rung 100 now asks the learner to judge where lidar and drone data point to sites and where only walking the ground will tell; rung 50 classifying and counting stays as lab practice with interpretation and limits on top. Context, excavation by hand, consultation and ethics stay human. Acceptable.
9. **Safety.** Every safety entry names a can-do that exists on its own rung (checked): `25-heart-1`, `30-hands-1`, `40-hands-1`, and `60-hands-1` (added). Each has a matching Safety section. See the Safety Gate below.
10. **Icon.** `icons/archaeology.svg` is new. The draft met the format (48 viewBox, ink `#14181F`, stroke 2.25, one green idea, `<title>Archaeology</title>`), but its green half-circle rising from a horizon line was nearly the same picture as the Outdoors family icon (a green sunrise on a horizon), and its tool read as a pick rather than a trowel. Redrawn: a pointing trowel in Rung Green above a ground line, two fainter soil layers below, and a pot buried in them. Three shapes, one green idea, round caps and joins, no fill. Distinct from Outdoors, Museum Curation (green vase on a plinth), Earth Science and Geology, Horticulture and Gardening, History and the Heritage and history family icon. Contact sheet rendered and checked at 64 px and 24 px.

## Findings, ranked
1. **Wrong registration at rung 80 (fixed).** Registered Professional Archaeologist needs a graduate degree and two years directing fieldwork, which sits past 100 for a highly capable early-career person. Rung 80 now names the Register's Registered Archaeologist category (a degree, two years of supervised work, a technical report), in the can-do, credentials, crosswalk (with requirements in the note), sources and dossier. RPA moves to the Beyond 100 note.
2. **Rungs 90 and 100 overshot (fixed).** Rung 100 now runs a program of research or preservation and contributes through a peer-reviewed article, talk, course or synthesis, matching Museum Curation 100 and Archives and Records 100; its example is a two-season survey and one article. Rung 90 now directs small projects as principal investigator; its example is a small testing project.
3. **Site-law wording (fixed).** ARPA scoped to federal and tribal land; NAGPRA scoped and the first steps stated; reports keep site locations private.
4. **Icon confusable with the Outdoors family icon (fixed).** Redrawn as above.
5. **College field school misused as a youth program (fixed).** Removed from rungs 30 and 40; retitled at 50 and 60 with its certification and uncertain future.
6. **Field school safety missing (fixed).** Rung 60 had no safety entry; field schools mean heat, remote sites and units deep enough to need shoring. Entry and Safety section added on `60-hands-1`.
7. **"Accredited" field school (fixed).** Field schools are certified by the Register, not accredited; rung 60 hands-1 reworded.
8. **Evidence labels outside the vocabulary (fixed).** Supervisor-, peer- and teacher-attested now use parent-attested, mentor-attested and credentialed.
9. **Rubbish study (fixed).** Rung 10 now studies clean recycling or a room, not a household bin (sharps and hygiene).
10. **Spelling (minor).** "artefact" changed to "artifact" to match the cited institutions and most live ladders; other British spellings kept, as in other drafts.
11. **Time Team clip at rungs 70 to 100 (minor, kept).** A short clip about a high school field school is a weak pointer at professional rungs, but it supplies the third kind of way to learn there. A professional reviewer may swap in a better video.

## Safety Gate (for Jordan)
**Archaeology (draft, PR #274): digging, collecting and metal detecting (rungs 25, 30, 40).** As written after review: rung 25, never dig, collect or metal-detect on any archaeological site except under a professional archaeologist's supervision, with the landowner's permission and any permit the law requires; human bones mean stop, leave everything in place, and an adult tells the authorities; finds are reported without sharing their location publicly. Rung 30, public programs under a professional archaeologist, with their own entry rules and a parent's consent. Rung 40, excavation only under a professional archaeologist in a structured program; deep units only for trained adults; a minor employed on a site stays out of trenches deeper than four feet (federal youth-labor rules). Rung 60 adds field school safety and protective systems at five feet.

Question: **How far may a minor dig or collect on the Archaeology ladder?**
- (a) Approve as written.
- (b) As (a), plus no surface collecting even on private land with the owner's permission while a minor.
- (c) No excavation at all while a minor except in structured youth programs run by an archaeological organisation (not commercial cultural resource management sites).

**Recommendation: (a).** Rung 25's rule already covers every archaeological site whatever the land, so collecting on private land without a professional archaeologist is barred; (b) mostly restates it and would stretch to ordinary finds in a family's own garden, which no adopter could audit. (c) would rule out the supervised public digs that state archaeology programs, museums and universities run for families, the setting most learners reach at rung 30; the risk it targets, minors on commercial sites, is already covered by rung 40's structured-program rule and the youth-labor line. Like the Cybersecurity and Web Development gates, (a) puts the rule on the can-dos that carry the risk and follows the field's own law and ethics. (c) is the choice if Jordan wants commercial sites named.

## Fixes made
- `ladders/archaeology/ladder.yaml`: Beyond 100 note (RPA), Registered Archaeologist crosswalk at 80, source notes.
- `ladders/archaeology/rungs/010.md`: hands-1 and example (clean recycling), evidence label, video title.
- `ladders/archaeology/rungs/020.md`, `070.md`: artifact spelling, evidence labels; 020 video title.
- `ladders/archaeology/rungs/025.md`: head-1 (ARPA scope, state laws), head-2 (NAGPRA scope, first steps), hands-1 (location kept private), evidence label, video title.
- `ladders/archaeology/rungs/030.md`, `040.md`: college field school removed, video title; 040 safety entry and section (youth-labor trench rule), evidence label.
- `ladders/archaeology/rungs/050.md`: college field school retitled.
- `ladders/archaeology/rungs/060.md`: hands-1 (certified, not accredited), safety entry and Safety section, college field school retitled, evidence label.
- `ladders/archaeology/rungs/080.md`: hands-2 and credential (Registered Archaeologist), example, evidence.
- `ladders/archaeology/rungs/090.md`: hands-1 (small projects), example, evidence.
- `ladders/archaeology/rungs/100.md`: hands-1 (runs a program), hands-2 (contribution), summary, example, evidence.
- `icons/archaeology.svg`: redrawn (trowel, soil layers, buried pot).
- `docs/dossiers/archaeology.md`, `ladders/archaeology/CHANGELOG.md`: rung 80 and icon notes, sources opened in review.

## Follow-ups
- `ops/FOR-JORDAN.md`: add the Safety Gate above under Safety Gates.
- `brand/ICON-MAP.csv`: row `archaeology,archaeology`; Archaeology Fieldwork should get its own icon or share this one, recorded there.
- `ops/parallel-200/batch-10.md`: tick line 19 on merge. The Archaeology Fieldwork draft should point to this ladder's rung 25 and 40 rules rather than restate them, and count toward rung 30 or 40.
- Institutions list: Register of Professional Archaeologists, Society for American Archaeology, Crow Canyon Archaeological Center, if not already there.

## Ready to merge
Yes, as a Draft, with the Safety Gate held for Jordan.
