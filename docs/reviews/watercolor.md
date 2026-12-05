# Review: Watercolor 1.0.0 (skill ladder)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #146, branch `parallel-05/watercolor`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (0 failures), `npm run check` (81 ladders, all pass) and `node site/build.mjs` (81 ladders, 763 rung pages) pass before and after the fixes. Against the merge base, the diff touches only `ladders/watercolor/`, `docs/dossiers/watercolor.md`, `icons/watercolor.svg` and `ops/parallel-200/batch-05.md` (plus this review). `git diff origin/main` also shows other ladders as deleted only because main has moved on since the branch was cut; the branch itself does not touch them.
2. **Format.** Four named rungs with 4, 5, 5 and 5 can-dos. Head, hands and heart on every rung. Every can-do starts with "Can", is yes/no observable and has a mentor check; IDs use the rung order (`watercolor-3-hands-2`). Required headings present. Ways to learn have three or more kinds on every rung. Voice is formal; no ages, percentages, points, "kid" or Patrol Family words ("Art for Kids Hub" is a channel's own name, which brand/VOICE.md allows). Version 1.0.0, status draft, credit "First Rungs".
3. **Sources.** Thirteen distinct URLs. Nine were already used in merged live ladders and count as previously checked (4-H Visual Arts, ACMI seals, OEHHA Art Hazards List, Open Library Color and Light, Urban Sketchers, Scouting America Painting, WCSU studio safety, James Gurney and Art for Kids Hub YouTube channels). The four new ones were opened by web fetch and all resolve: 4 ok, 0 unverified, 0 dead.
   - National Gallery of Art, An Eye for Art: Winslow Homer. Confirmed: Homer used watercolor on working trips because it was portable, painted outdoors from direct observation, used quick strokes for waves and changing light, and left paper white for sunlight; a "Watercolor Sketch" activity wets the paper first, lets light strokes spread, and adds details once dry.
   - Art Institute of Chicago, Watercolors by Winslow Homer. Confirmed: pan-and-zoom high-resolution images with technical and art-historical notes from a team of curator, conservators and conservation scientist.
   - Golden Artist Colors, health and safety labeling. Confirmed that cobalt is on California's Proposition 65 list. The cadmium claim was slightly loose (see fixes): the page says all Golden cadmium colors carry the European "harmful" symbol, used to warn against spray application.
   - handprint (Bruce MacEvoy). Confirmed: watercolor reference with sections on papers, brushes, paints, palettes, technique and color theory.
4. **Originality.** Can-dos, summaries and bodies are First Rungs' own wording. The NGA activity is described, not quoted. No merit badge title is used as ours; the Painting merit badge is cited only as a scope boundary (house and surface painting), and the Art merit badge is correctly left out of the crosswalk.
5. **Automation check.** Sound. Rung 4 head 2 asks the learner to judge a generated "watercolor-style" image against how real paint behaves and to name their own choices; the hands can-dos stay with real pigment, water and paper.
6. **Icon.** `icons/watercolor.svg` follows brand/ICONS.md: 48 viewBox, ink stroke 2.25, round caps and joins, no fills, one green idea (the water drop), a pan tin with three pans, `<title>Watercolor</title>`. Two shapes; reads at 24 px; distinct from Drawing and Painting's brush and Sketching's sketchpad. Own icon rather than the parent's is justified (watercolor is one medium among several, not the field's natural first step).

## Calibration: counts_toward Drawing and Painting 20, can-do by can-do
The drafter's claim holds. Each of the six can-dos of Drawing and Painting rung 20 is met:
- `drawing-and-painting-20-head-1` (warm, cool and complementary colors on a painted color wheel): `watercolor-2-head-1`, same check.
- `drawing-and-painting-20-hands-1` (lamp-lit object with highlight, shadow side, cast shadow): `watercolor-3-hands-1`, with the highlight saved as white paper.
- `drawing-and-painting-20-hands-2` (still life of three or more objects, overlapping, in proportion): `watercolor-3-hands-2`, same check.
- `drawing-and-painting-20-hands-3` (at least three media, saying what each does well): `watercolor-4-hands-2` (watercolor plus two others). As drafted, "a pencil underdrawing" could count as a second medium, which is weaker than the parent asks; tightened (see fixes).
- `drawing-and-painting-20-heart-1` (sketchbook added to most weeks without being reminded): `watercolor-4-heart-1`, a stricter version (dates and places on outdoor pages).
- `drawing-and-painting-20-heart-2` (look at a painting in a museum, gallery or book; what they notice, a feeling, a reason): `watercolor-4-head-1`, with the same three parts. It sits under head here rather than heart, which does not affect coverage.

Rung 15 (observation, tint and shade, keeping going) is met on the way, with one honest difference now noted in the dossier: the parent makes a tint with white, watercolor with water. Rung 4's `next` correctly points to Drawing and Painting 25, the studio-materials gate this ladder stays below.

Stepping: Water and Washes sits near Drawing and Painting 10 in difficulty, Mixing Color near 15, Light and Form and Painting from Life together reach 20. Each rung is a real step up and the first rung is approachable for a beginner. Compared with Sketching (counts toward Drawing and Painting 15), a top at 20 is right for a ladder that adds color and form. 

## Safety
No new Safety Gate is needed, and none was added. The ladder keeps to AP-sealed paints and water-based AP-sealed ink. Rung 2 carries a safety entry (an adult chooses the set; cadmium and cobalt colors wait for the Drawing and Painting rung 25 gate, already held for Jordan in batch-05.md under the Culinary Arts 15 and Robotics 35 patterns). Masking fluid, craft knives and spray fixatives are explicitly deferred to that gate. Rung 4 carries a qualified-adult entry for painting outdoors while a minor (parent agreement, adult nearby in busy places and near water, no posting of location or identifiable people), matching Sketching. Rungs 1 and 3 restate the basic rules (no paint in the mouth, no pointing brushes with the lips, no kitchen dishes).

## Findings, ranked
1. **Rung 4 hands 2 could be met with a pencil underdrawing as a "medium" (fixed).** Reworded so the other media appear in finished pieces, matching the parent's "work in three media" check. ID unchanged.
2. **Golden cadmium claim slightly overstated (fixed).** The page's European harmful symbol on cadmium colors is a warning against spraying; the source note and dossier now say so. The safety rule itself (adult keeps cadmium and cobalt colors back below rung 25) still stands on ACMI, OEHHA and Proposition 65.
3. **Rung 15 "met on the way" glossed the tint difference (fixed in dossier).**
4. **Facet placement of the museum can-do (minor, not changed).** Parent puts it under heart; here it is head. Coverage is unaffected.
5. **Follow-ups already listed in batch-05.md** (ICON-MAP row, `builds_on` back-link on Drawing and Painting, institutions.csv rows): correct; for the consolidation pass.

## Fixes made
- `ladders/watercolor/ladder.yaml`: Golden source note made precise.
- `ladders/watercolor/rungs/painting-from-life.md`: `watercolor-4-hands-2` text tightened.
- `docs/dossiers/watercolor.md`: Golden claim made precise; rung 15 tint difference stated.

## Ready to merge
Yes, as a Draft. No Safety Gate is pending for this ladder; it relies on the Drawing and Painting rung 25 gate already held for Jordan.
