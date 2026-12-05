# Review: Heritage Crafts 1.0.0 (field ladder)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #260, branch `parallel-05/heritage-crafts`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and scope.** `npm test` (0 failures), `npm run check` (all checks passed) and `node site/build.mjs` pass before and after the fixes. Against the merge base, the PR touches only `ladders/heritage-crafts/`, `docs/dossiers/heritage-crafts.md`, `icons/heritage-crafts.svg`, `ops/parallel-200/batch-05.md` and now this review. (A plain diff against the newest main shows other ladders as deleted only because the branch is behind main; the drafting thread should merge `origin/main` before merging.)
2. **Sources.** 36 distinct URLs; 23 already used in merged live ladders (counted as checked). Of the 13 new ones, 11 opened and were spot-checked:
   - Indian Arts and Crafts Board, the Act: unlawful to offer, display or sell a good in a way that falsely suggests it is Indian produced; an Indian is a tribal member or a person certified as an Indian artisan by a tribe. Confirmed; the dossier states it correctly.
   - WKU MA in Folk Studies: the page reports the MA suspended (notice November 2022, updated August 2023) and lists Public Folklore, Historic Preservation, Museum Studies and Research Thesis concentrations. Confirmed. It is cited only in `sources` as a description of graduate depth, not as a ways to learn or credential, which is the right treatment.
   - Scouting America Basketry: tool hazards and first aid, identify plaited, coiled, ribbed and wicker baskets, three weaves, a square basket, a round basket and a campstool seat. Confirmed; rung 20 matches.
   - Scouting America Leatherwork: history and uses, care, stitching, lacing, and braiding or plaiting an article (four-strand round braid). Confirmed in outline; the page loads its detailed text dynamically.
   - John C. Campbell Folk School: Little/Middle Folk School, Intergenerational Week, Traditional Craft Mentorship, Work Study, Student Host; 700+ classes in 40+ subjects (the page also says 860). Confirmed.
   - Pennsylvania Council on the Arts: a year-long master artist and apprentice partnership in techniques, artistry and cultural context. Confirmed.
   - NEA National Heritage Fellowships: "the nation's highest honor in folk and traditional arts", artistic excellence and lifetime achievement. Confirmed.
   - Maine Arts Commission, Student Craft Institute: three-day, residential, for high school juniors and seniors at Haystack. Confirmed; it does not say the program is juried (fixed, see below).
   - Library of Congress, Folklife and Fieldwork fourth edition: for people without ethnographic training; planning, ethics, recording and archiving. Confirmed; the post links the free download.
   - SUNY Oneonta Cooperstown: required Collections Care and Management and Culture and Collections I and II; elective American Material Culture I and II. Confirmed; the dossier's required/elective split is right.
   - Heritage Crafts Red List: opens, but it is a news archive (2023 and 2025 additions confirmed); the assessment criteria behind rung 90 head-1 are not on that page. **Unverified** in detail; the can-do's measures (makers, trainees, suppliers, buyers) are general enough to stand.
   - **Unverified:** Scouting America Pioneering (not opened; used lightly at 15 and 30 and in `sources`).
3. **Originality.** Can-dos and bodies are First Rungs' own wording. Merit badges appear only as credentials and ways to learn under their own names, as readiness, not requirement. No badge text is reused; no badge title is used as a rung title.
4. **Template and voice.** 14 rungs (0 to 100 by tens, plus 5, 15 and 25), 3 to 6 can-dos each, head, hands and heart on every rung, every can-do starts with "Can", IDs follow the field pattern, every can-do has a mentor check, 3+ kinds of ways to learn on every rung, required headings present. Formal register, "the learner"; "Tate Kids" is a proper name and allowed. No ages, percentages, points or Patrol Family idiom.
5. **Calibration.** The 0 to 30 shape matches Fiber Arts and Drawing and Painting (same finer rungs, same rung 25 gate) and is well stepped: noticing (0), paper weaving and lacing (5), a reed basket and braid (10), learning from a person plus two blade-free tool skills (15), a sound piece (20), the knife gate (25), a second craft with care (30). The upper rungs read as a fair master-scale climb: a year-long state apprenticeship at 60, juried professional work at 70, craft-school teaching and archived fieldwork at 80, and master artist plus master's-level documentation at 100, with the NEA Fellowship beyond 100.
6. **Safety.** Edge tools are kept out of rungs 0 to 20 (scissors, blunt needles, stamps, pre-cut and pre-punched leather), gated at 25, and later entries cover splitting tools, harvesting and chainsaws, consent, teaching and selling while a minor, and old finishes. The gate is already written under "Held for Jordan" in batch-05.md with three options and a recommendation following the Culinary Arts 15 and Robotics 35 patterns.
7. **Automation and icon.** Automation check at 50, 80 and 100 is sensible (judging machine-made and AI-designed work against the tradition; materials, hand skill, teaching and community trust stay human). The icon follows brand/ICONS.md: 48 viewBox, ink stroke 2.25, round caps, one green element (the handle), a basket that reads at small size.

## Points checked hardest
- **Indigenous and community-owned crafts: sound, now balanced.** Rungs 40 and 100 say sacred and community-owned forms are not made, copied or sold by outsiders and that designs are used only with a community's agreement; rung 100's example (declining a ceremonial commission and referring the buyer) is well judged. Two gaps were fixed: rung 40 framed the topic only from the outsider's side, and its ways to learn linked the Act beside the sacred-forms can-do as if the Act governed it. Rung 40 now names a community member's own path (learning these forms from the community's own teachers, on its terms) and states that the Act governs sale claims, not which forms a community shares.
- **Indian Arts and Crafts Act claim: accurate, wording tightened.** The dossier's summary matches the Board's page. Rung 50 head-1 said "claims that a piece is Native American made"; it now follows the Act's terms (offering or selling work in a way that falsely suggests it is Indian-made, and who counts as an Indian artisan).
- **WKU MA citation: handled correctly.** Suspension confirmed; cited only as a description of graduate depth.
- **Rung 25 Safety Gate: sound.** Clear, observable, several watched sessions on different days, glove, clamping, straightedge, closed blades, stropping, adult blade changes, first aid. It fits the approved knife and tool patterns and lets Leathercraft and Wood Carving point to it.
- **Wood Carving merit badge at 30 here, 20 in Cabinetmaking and Furniture: acceptable.** Cabinetmaking lets a carving knife into one shaping can-do at 20; Heritage Crafts deliberately keeps all blades behind its rung 25 gate, so the badge's carving safety, sharpening and simple carvings cover rung 25 and the carving half of rung 30 here. Each ladder places the badge where its own rungs ask for that content, and the crosswalk note says so. When the Wood Carving skill ladder is drafted, its top rung should count toward heritage-crafts 30 only if it also asks for finishing and care.
- **Oral History overlap (15 and 40): acceptable.** Rung 15 is a short consented conversation with a known maker; rung 40 is a documented interview with photographs and process notes. That sits beside Oral History's interview rungs (which count toward Family History 30) without duplicating its ethics and archiving depth, and both ladders use the same Smithsonian and StoryCorps resources.

## Findings, ranked
1. **Indigenous treatment one-sided and the Act linked to a rule it does not make (fixed).** See above.
2. **Rung 50 Act wording loose (fixed).**
3. **Haystack program called "juried" in rung 40 evidence (fixed).** The source does not say so; now "residential".
4. **Off-field ways to learn at 60 (fixed).** Craft Yarn Council's Certified Instructors Program is for knitting and crochet teachers; removed (rung 60 keeps program, article and website kinds).
5. **Red List criteria and Pioneering page unverified (open, minor).** A later pass can open the Red List's "Categories of Risk" page and the Pioneering requirements.
6. **Minor, not changed.** Rung 30 links Spin Off's natural dyeing safety page though no rung 30 can-do dyes; Red List link at rung 10 is advanced for that rung. Harmless; an expert may swap them in a patch.
7. **Branch behind main (for the drafting thread).** Merge `origin/main` into the branch before merging the PR.

## Fixes made
- `ladders/heritage-crafts/rungs/040.md`: evidence says "residential", not "juried"; Safety body names the community member's own path and the Act's limits.
- `ladders/heritage-crafts/rungs/050.md`: head-2 follows the Act's own terms.
- `ladders/heritage-crafts/rungs/060.md`: Craft Yarn Council link removed.
- `ladders/heritage-crafts/ladder.yaml`: Act source `used_for` corrected (rungs 50 and 60; context only at 40).
- `docs/dossiers/heritage-crafts.md`: Act scope and community path stated; Haystack note; Craft Yarn Council dropped from the reused list.
- `ladders/heritage-crafts/CHANGELOG.md`: review status and fixes recorded.

## Ready to merge
Yes, as a Draft, after merging `origin/main` into the branch. The rung 25 Safety Gate already waits under "Held for Jordan" in batch-05.md; a pending gate does not block merging a draft.
