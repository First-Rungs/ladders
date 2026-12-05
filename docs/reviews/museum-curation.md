# Review: Museum Curation and Conservation 1.0.0 (field ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #251, branch `parallel-10/museum-curation`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `npm run check` (184 ladders, all pass) and `node site/build.mjs` (184 ladders, 1493 rung pages) pass before and after the fixes. `api/_ladders.js` is unchanged.
2. **Format.** Rungs 0, 10, 20, 25, 30 and every ten to 100, each with a file. The finer rung at 25 (references, proper holders, honest trading) is justified: the step from a numbered home catalogue to a curated exhibit for strangers is large, and most learners sit in this band. Three to four can-dos per rung, head, hands and heart on every rung. IDs follow `<id>-<NN>-<facet>-<n>`. Every can-do starts with "Can", is observable and has a mentor check. No ages, percentages, points, "kid(s)", Patrol Family idiom or hype words. Required headings present; three or more kinds of ways to learn on every rung.
3. **Rung logic.** Looks closely, starts a collection, catalogues and displays, researches and cares for it, curates a small exhibit, volunteers with a museum collection, catalogues and interprets with provenance and law, plans and installs an exhibition, works as a technician or collections assistant, practises as a newly qualified curator or conservator, leads exhibitions or treatments, shapes collections at master level. Each is a real step, in the order the profession teaches it (handling and preventive care before treatment; registration and loans before leading exhibitions).
4. **Calibration against neighbours.** Rung 30 (a small exhibit for strangers, the three collecting badges) is a step of the same size as History 30 (a researched question with primary sources) and follows the badge placement on other field ladders. Rung 40 (volunteer collections work, condition reports) sits beside Archives and Records 40 (arranging and describing a small collection), as the dossier says. Rung 80 (master's graduate) matches Archives and Records 80 and Photography 80 (professional-degree level). The draft's rung 100 (leading a curatorial or conservation department recognised by peers, AIC Fellow) and rung 90 (major exhibitions, managing teams) overshot the scale, where 100 is what a highly capable 24-year-old can do; both are now recast to match the Archives and Records ruling in kind (see finding 1). History 100 already includes "lead a history project ... (an exhibit ...)", which fits the recast rung 100.
5. **Sources.** Opened by the review (6 pages):
   - AIC professional membership page: live. The credential is now **Professional Member**, not "Professional Associate" as the draft said; it asks for completed training, at least two years of independent decision-making after training, and a peer-reviewed application (fixed).
   - AIC Fellows page: live. Nominees need five years of Professional Membership, at least twelve years in the field, a service record and three Fellow sponsors. That is decades past a 24-year-old, so Fellow moves beyond 100 (fixed).
   - American Numismatic Association Scouts page: live; a free online course for the Coin Collecting merit badge requirements, counselor help and resources for young collectors. Title fits.
   - American Museum of Natural History agents of deterioration page: live; ten agents, including custodial neglect (dissociation). The draft's rung 40 list left dissociation out (fixed).
   - Smithsonian Learning Lab: live, free, "millions" of digital resources. Title fits.
   - Connecting to Collections Care (AIC): live; monthly webinars are free, but courses are "low-cost", not free (titles fixed on six rungs).
   - Not opened, unverified: AAM Code of Ethics for Museums and Code of Ethics for Collections Professionals (PDF), Canadian Conservation Institute agents of deterioration, NPS NAGPRA page, the three Scouting America merit badge pages (URL pattern matches other badge pages), AASLH, Library of Congress care pages and Crash Course Navigating Digital Information (the last three already pass in live ladders). None of the draft's URLs except those three were live elsewhere before this ladder.
6. **Originality.** Can-dos and bodies are First Rungs' own wording. Professional terms (accession, deaccession, provenance, condition report, agents of deterioration) are named, not quoted. Merit badge titles appear only as Scouting America credentials and ways to learn, never as First Rungs' own.
7. **Automation check.** Rungs 25 to 70 ask the learner to identify against references, check facts and cite sources, so machine-suggested identifications and catalogue text are checked by a person. Handling, condition judgment, treatment, community consultation and ethics stay human. Acceptable.
8. **Safety.** Low to moderate risk; no Safety Gate needed. Every safety entry names a can-do that exists on its own rung (checked): `25-heart-1` (a parent agrees to trades), `40-hands-1` (hazardous objects: arsenic, mercury, radioactive paint, old weapons), `80-hands-1` (solvents in a ventilated lab), and `60-hands-2` (added: surface cleaning can raise pesticide or mould dust). Each has a matching Safety section.
9. **Icon.** `icons/museum-curation.svg` is new: `viewBox="0 0 48 48"`, ink `#14181F`, stroke 2.25, round caps and joins, no fill, exactly one Rung Green idea (the vase), `<title>Museum Curation and Conservation</title>`, three shapes that read at 24 px. It is distinct from the nearest icons: the Heritage and history family icon (a columned building), History (an hourglass), Archives and Records (a box with a green label) and Woodturning (a lathe). The draft's vase floated four units above the plinth; it now sits on it (fixed). Contact sheet rendered and checked at 64 px and 24 px.

## Findings, ranked
1. **Rung 100 and rung 90 overshot the scale (fixed).** Leading a department "recognised by peers" and AIC Fellow (twelve years in the field) are long careers, not a highly capable 24-year-old. Rung 100 is now running curatorial or collections care work for a small museum or a major program within a larger one, setting one collection area's direction, and contributing through an article, talk, course or standards work. Heading a department, directing a museum and Fellow status move to the Beyond 100 note; Fellow leaves the crosswalk and rung 100's credentials. Rung 90 now leads an exhibition or a complex treatment with a small team, and its example is scaled from a touring to a regional exhibition.
2. **AIC credential misnamed (fixed).** "Professional Associate" is now "Professional Member" in the crosswalk, sources, rung 90 credentials and dossier, with its actual requirements in the crosswalk note.
3. **Credential written as a can-do (fixed).** Rung 90 hands-2 was "Can meet the bar of professional peer review, such as Professional Associate status". It is now a capability: independent decisions written up well enough to hold up to outside peer review. The credential stays in the rung's credentials list.
4. **Surface cleaning hazard not flagged (fixed).** Safety entry and section added on `60-hands-2`.
5. **Evidence labels outside the vocabulary (fixed).** "supervisor-attested", "peer-attested", "teacher- or mentor-attested" and "parent- or mentor-attested" now use the three evidence levels.
6. **Agents of deterioration incomplete (fixed).** Rung 40 head-1 now names all ten, including dissociation.
7. **Connecting to Collections Care mislabelled (fixed).** Courses are low-cost, not free.
8. **Icon vase floating above the plinth (fixed).**
9. **Spelling (minor, kept).** British spellings ("catalogue", "colour", "labelled"), as in other drafts; no house rule yet.

## Fixes made
- `ladders/museum-curation/ladder.yaml`: Beyond 100 note, Professional Member crosswalk (Fellow removed), source note.
- `ladders/museum-curation/rungs/025.md`, `030.md`, `050.md`, `070.md`: evidence labels; 070 also the C2C title.
- `ladders/museum-curation/rungs/040.md`: head-1 (ten agents), evidence label, C2C title.
- `ladders/museum-curation/rungs/060.md`: safety entry and Safety section on hands-2, evidence label, C2C title.
- `ladders/museum-curation/rungs/080.md`: evidence label, C2C title.
- `ladders/museum-curation/rungs/090.md`: hands-1, hands-2 replaced, Professional Member credential, summary, example, evidence, C2C title.
- `ladders/museum-curation/rungs/100.md`: head-1, hands-1, hands-2, credentials, ways to learn (Fellows link replaced by professional membership), summary, example, evidence, C2C title.
- `icons/museum-curation.svg`: vase moved down to sit on the plinth.
- `docs/dossiers/museum-curation.md`: rung 100 and 90 definitions, AIC requirements, safety note, sources opened by the review.

## Follow-ups
- Consolidation pass: ICON-MAP row `museum-curation,museum-curation`; institutions.csv rows for the American Institute for Conservation, the American Alliance of Museums and the American Numismatic Association if not already there.
- `feeds` back-links: this ladder lists `collecting`, `archives-and-records`, `history` and `archaeology` under `feeds`; Archives and Records and History could list Museum Curation as related when next edited. The planned Collecting skill ladder should count toward rung 20 to 30 here.
- Calibration note for the Coordinator: like Archives and Records, this ladder treats the master's as an entry credential at 80, with an AIC peer-reviewed credential at 90; reconcile with History (master's depth at 100) when a curator or conservator reviews it.

## Ready to merge
Yes, as a Draft. No Safety Gate or ruling.
