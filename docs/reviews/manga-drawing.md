# Review: Manga Drawing 1.0.0 (skill ladder)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #444, branch `parallel-05/manga-drawing`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** The branch was 9 commits behind main; origin/main was merged in first. `npm test` (0 failures), `npm run check` (360 ladders, all pass) and `node site/build.mjs` (360 ladders, 2740 rung pages) pass before and after the fixes. The diff touches only ladders/manga-drawing/, docs/dossiers/manga-drawing.md, docs/reviews/manga-drawing.md, icons/manga-drawing.svg and ops/parallel-200/wave2-batch-05.md.
2. **Sources.** Five new URLs, all opened and confirmed. Scottish Book Trust PDF (Chie Kutsuwada): circle, quarter guidelines and chin line; acting out expressions with a mirror; feeling symbols used sparingly; no single "ultimate" manga style. Ohio State University Libraries manga blog (Kapil Vasudev, Education Librarian): right to left then top to bottom for panels and balloons; throbbing veins and sweat drops; a Manga Journal personal-story activity. The post's real title is "A Brief Introduction to Manga for Teachers, Part 2" (fixed). Too Corporation inking page: the stages plot, storyboard, rough sketches, inking, manga screens, color; nibs, drawing pens and brush pens. The British Museum: the Citi exhibition Manga, 2019, with The National Art Center, Tokyo; a visual narrative art and a global phenomenon. Highlighting Japan: the Kyoto International Manga Museum opened in 2006 through Kyoto Seika University and the City of Kyoto, about 300,000 items, and the university's Faculty of Manga. The other 11 URLs already appear in merged ladders. 16 URLs ok, 0 unverified.
3. **Originality.** The can-dos and rung bodies use First Rungs' own wording. The Kutsuwada steps are summarised, not copied. No merit badge title is used. Japanese institutions and the British Museum are credited as sources, and the ladder claims no credit of theirs.
4. **Template and rules.** 4 named rungs, 21 can-dos (5, 5, 5, 6). Head, hands and heart are on every rung. Every can-do starts with "Can", can be observed and has a mentor check. IDs follow the skill pattern (`manga-drawing-4-head-2`). Every rung has 3 or more kinds of ways_to_learn, and all required headings are present. The voice is formal and uses "the learner". There are no ages, percentages, kid/kids or Patrol Family words.
5. **Calibration.** Every can-do of Comics and Cartooning rungs 0 to 15 was checked against the ladder:
   - 0 head-1 (fixed, see findings), 0 hands-1 by 1-hands-2 (happy and sad named), 0 hands-2 by 4-hands-1 with 4-heart-1, 0 heart-1 by 1-heart-2.
   - 5 head-1 by 4-head-1, 5 hands-1 by 4-hands-1, 5 hands-2 by 4-hands-2, 5 heart-1 by 4-heart-1.
   - 10 head-1 by 4-head-1 (manga right to left), 10 hands-1 by 4-hands-1, 10 hands-2 by 4-hands-2, 10 heart-1 by 1-heart-2.
   - 15 head-1 by 1-head-1 for the face and 2-head-1 for the body, 15 hands-1 by 1-hands-2, 15 hands-2 by 3-hands-3, 15 heart-1 by 4-heart-2.

   The full claim on rung 15 holds. Not claiming rung 20 (thumbnails or script, ruled lettering, reader test) is right.

   For Drawing and Painting 15 as a "part of a rung", the unmet list is correct and complete: 00-hands-2, 05-head-1, 05-hands-1, 05-heart-1, 10-hands-2 and 15-hands-2 are all paint can-dos. The rest are met. 00-head-1 and 15-head-1 ("color") are met by 3-head-1 only in a black-and-white sense; this is acceptable but soft (finding 5). Rungs 1 to 4 step up cleanly from face, to figure, to tone and effects, to a page.
6. **Safety.** The only `safety` can_do ID, `manga-drawing-3-hands-2`, exists. The gate links are correct. Craft-knife cutting of tone sheets is tied to Drawing and Painting rung 25 (`drawing-and-painting-25-hands-2`). Dip pens and India ink are tied to Comics and Cartooning 25 hands-3. Online posting and events are tied to Comics and Cartooning 25 hands-2 and heart-1, and the online part runs through Digital Content Creation 20, as the dossier says. Public-place sketching (rung 2) is done with an adult nearby, and recognisable people are not posted without their agreement. The ladder needs no new gate, and none was added.
7. **Automation check and icon.** The automation check is sound: 3-heart-1 asks the learner to judge, remove and name what tools or AI add, and drawing from life runs through rungs 1 to 3. The icon is 48 by 48, stroke-only, in ink #14181F with one green #0B7A53 accent (the eyes), and has a title. It follows brand/ICONS.md.

## Points checked hardest
- **Cultural respect: sound.** Manga is named as a Japanese tradition with worldwide reach, which both museum sources support. The learner names a Japanese manga artist they have read and credits the tradition when showing work. No published characters appear in any example. Life study keeps the style grounded without treating manga as a set of tricks to copy.
- **Fan art and copyright: wording fixed.** 4-head-2 said fan art "is fine to practise and share with credit". That reads as a legal permission, and crediting the creator does not by itself make sharing lawful. It now says the character belongs to its creator, so fan art is kept for practice and shared only with credit, never sold or entered as original work. The scope and dossier now say this is a First Rungs rule for the climb, not legal advice on copyright. It matches Comics and Cartooning 20 head-2 and Comic Making's fan-art can-do.
- **Overlap with Comic Making: acceptable.** Rung 4 repeats Comic Making's story-in-panels and balloons can-dos (balloon meaning, beginning-middle-end, reading aloud, reading order) and its comics jam. Most of that is unavoidable, because both ladders must meet the same field can-dos. Manga keeps to one right-to-left page, while scripts, thumbnails, pacing, multi-page work and minicomics stay in Comic Making. Each scope names the other, and rung 4 `next` points to Comic Making script-and-thumbnails. A learner who climbs both re-proves the jam; that is not blocking.

## Findings, ranked
1. **Fan-art can-do implied a legal permission (fixed).** See above.
2. **Comics and Cartooning 0 head-1 was only partly met (fixed).** The field can-do asks the learner to say what happens between two pictures. 4-head-1 asked only for reading order. It and its mentor check now ask what happens between two panels that follow each other.
3. **Ohio State source mistitled (fixed).** "Teaching with manga, part 2" is now the post's real title, in ladder.yaml, rung 4 ways_to_learn and the dossier.
4. **Unsupported claim in why_it_matters (fixed).** "One of the main reasons young people start drawing" is now "Manga brings many young people to drawing".
5. **Soft match on Drawing and Painting 00-head-1 and 15-head-1 (open, not blocking).** These can-dos ask about "color" in a black-and-white art. A learner can name black, white and grays, or color digitally. A reviewer with expertise may move 00-head-1 into the unmet list.
6. **Safety text consistency (fixed).**
   - The dossier said rungs 2 and 4 use AP-sealed materials, but their Safety sections did not say so. Both now do.
   - The rung 3 dip-pen line now includes the AP-sealed ink and the "keep ink off skin and out of the mouth" rule from Comics and Cartooning 25 hands-3.
7. **Bundled can-do (minor, not changed).** 3-head-1 joins naming the art elements, light and dark, and why tone replaces gray. All three can be observed, and the bundle mirrors two field can-dos.

## Fixes made
- `ladders/manga-drawing/ladder.yaml`: why_it_matters softened; scope notes that the fan-art rule is not legal advice; Ohio State source title corrected.
- `ladders/manga-drawing/rungs/a-short-manga-page.md`: 4-head-1 and its mentor check add what happens between two panels; 4-head-2 fan-art wording; AP-seal line in Safety; Ohio State title.
- `ladders/manga-drawing/rungs/figures-hair-and-clothes.md`: AP-seal line in Safety.
- `ladders/manga-drawing/rungs/tone-lines-and-effects.md`: dip-pen rule aligned with Comics and Cartooning 25 hands-3.
- `docs/dossiers/manga-drawing.md`: fan-art rule marked as a First Rungs rule, not legal advice; the 0 head-1 mapping note; Ohio State title.
- `ops/parallel-200/wave2-batch-05.md`: review log line.

## Ready to merge
Yes, as a Draft. No new Safety Gate is needed: knives tie to Drawing and Painting 25, and dip pens, online posting and events tie to Comics and Cartooning 25, both already held for Jordan. Finding 5 is for the expert reviewer.
