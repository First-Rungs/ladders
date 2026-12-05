# Review: Sketching 1.0.0 (skill ladder)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #137, branch `parallel-05/sketching`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test`, `npm run check` and `node site/build.mjs` pass before and after the fixes. Against the merge base, the diff touches only `ladders/sketching/`, `docs/dossiers/sketching.md`, `icons/sketching.svg` and `ops/parallel-200/batch-05.md`, plus this review. (A plain `git diff origin/main` also lists other batches' ladders because main has moved on since the branch was cut; they are not changed by this PR.)
2. **Format.** 4 named rungs, 22 can-dos (4, 6, 6, 6). Head, hands and heart on every rung. IDs use the rung order (`sketching-3-hands-4`), as ruled. Every can-do starts with "Can", is observable and has a mentor check. Ways to learn have 3 or more kinds on every rung. Required headings present. No ages, percentages, points, "kid"/"kids", Patrol Family words or hype. "Art for Kids Hub" is a proper name and stays.
3. **Sources.** Five new URLs, all opened by web fetch (curl to outside hosts is blocked by the session proxy). The other eleven (Open Library, Tate Kids, Art for Kids Hub, Drawabox, Proko, James Gurney, Studio JJK, CSU Extension 4-H Visual Arts, National Core Arts Standards, Scouting America Art) are already used by merged live ladders and count as previously checked. Spot-checked claims:
   - Utah Museum of Fine Arts, Sketching in the Museum: graphite pencil only, keep at least four feet back, tell the welcome desk and check with security, no easels. Confirmed.
   - NPS Kenai Fjords, Nature Journal Tips and Tricks: date, location and weather on each entry; I Notice, I Wonder, It Reminds Me Of as the base of each entry. Confirmed ("each entry", not "each page"; the rung text says "the page", which is fine).
   - Urban Sketchers home page: on-location drawing, local chapters and a chapter search. Confirmed. Wikipedia: founded 2007 as a Flickr group, 501(c)(3) in December 2009, manifesto on direct observation and a record of time and place. Confirmed.
   - Georgia Tech ID 4418 syllabus: line, shape, perspective, light and shadow, observational drawing, ideation and exploration. Confirmed.
   - Unverified: none.
4. **Originality.** Wording is First Rungs' own. The NPS and Urban Sketchers ideas are restated, not quoted. Rung 4 head-1 and heart-1 deliberately echo Illustration rung 20's own can-dos (First Rungs text) so the counts_toward claim can be checked line by line; that is reuse of our own standard, not of a source. The Art merit badge is cited only as a boundary; its title is not used as ours.
5. **Automation check.** Sensible: the ladder keeps looking, planning and judging in human hands, and rung 4 head-2 asks the learner to judge a generated image against their own sketch.
6. **Icon.** `icons/sketching.svg` follows brand/ICONS.md: 48 viewBox, ink stroke 2.25, round caps and joins, no fills, one green idea (the sketched line), title present, three shapes. Distinct from Drawing and Painting's brush and Illustration's easel.

## Points checked hardest
- **Drawing and Painting 15 via colored-pencil tint and shade: fair, after one fix.** Rung 15 asks for a tint made by adding white and a shade made by adding black or a darker color, both used in one painting. What it tests is the idea of a lighter and a darker version of one color, made on purpose; paint handling arrives at rung 20 and later. The draft's can-do ("by changing pressure and layering") let a learner meet it with pressure alone and never use the two together. It now names light pressure or a layer of white for the tint, a darker color or black for the shade, and asks for both in one sketch; the mentor check asks the learner to say which is which. With that, the claim stands. The other rung 15 can-dos are met: elements (rung 1 head-1, with color now in rung 4 head-1), an object drawn while glancing back (rung 1 hands-2), and keeping going after a mistake (rung 2 heart-1).
- **Not Drawing and Painting 20: right.** The ladder meets the lamp-lit object and the sketchbook habit, but not the painted color wheel, the overlapping still life of three objects or the museum response to a painting.
- **Illustration 20: met, after two fixes.** Elements in a picture-book illustration (rung 4 head-1, which left out colors; fixed), an object from life in proportion (rung 1 hands-2 and rung 2 hands-3), a story in three or four pictures (rung 4 hands-2), three materials and what each is good for (rung 4 heart-1, which left out the second half; fixed), and a weekly sketchbook (rung 4 heart-1). Illustration 30 (multi-panel comic with consistent characters, group critique) is not met, so 20 is right. Rung 3 already covers Illustration 30's light-and-shadow head can-do, which is fine for a taster.
- **Stepping.** Seeing shapes, contour and gesture with sighting, light and tone with perspective, then sketchbook practice. Each is a real step, and the whole sits at field rungs 15 to 20, which suits the 0 to 30 audience.
- **Safety.** No Safety Gate needed: dry AP-sealed media and a sharpener; craft knives, solvents and fixatives are scoped out to the Drawing and Painting rung 25 gate. The rung 4 entry for sketching away from home (parent agreement, adult nearby, ask before drawing people, nothing identifying posted without a parent) and the rung 3 dust note are proportionate. No gate added.

## Findings, ranked
1. **Tint and shade can-do too loose for the Drawing and Painting 15 claim (fixed).**
2. **Colors missing from rung 4 head-1, which both parent rungs name (fixed).**
3. **"Say what each material is good for" missing from rung 4 heart-1, which Illustration 20 asks for (fixed).**
4. **Follow-ups already listed by the drafter** (ICON-MAP row, `builds_on` back-links, institutions rows): correct and left for the consolidation pass.
5. **Rung 4 heart-1 now bundles habit, three materials and their uses (minor, not changed).** All observable from one sketchbook look-through.

## Fixes made
- `ladders/sketching/rungs/light-and-tone.md`: hands-4 text and mentor check (how the tint and shade are made, both in one sketch, say which is which); What it looks like updated to match.
- `ladders/sketching/rungs/sketchbook-practice.md`: head-1 adds colors; heart-1 and its mentor check add what each material is good for.
- `docs/dossiers/sketching.md`: the open tint-and-shade question now records the review's answer.

## Ready to merge
Yes, as a Draft, once the drafter ticks the batch line with this verdict.
