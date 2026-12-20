# Independent review: dead links, sixth batch (queue item 71)

Reviewed 19 Dec 2026 by a separate agent that did not draft the change. Branch `ladder/dead-links-6`: 13 old addresses replaced, across 13 ladders. Dossier: [dead-links-6-2026-12-19.md](../dossiers/dead-links-6-2026-12-19.md).

**Verdict: PASS WITH FIXES, for the seven new addresses the reviewer could open. The other six were not confirmed in review (listed below) and should be opened by a second person or agent before this is merged.**

**Coordinator's note, added after the review.** The batch was split on this verdict. Only the seven ladders whose new pages the reviewer opened are merged: microscopy, beading, pet-care, lifeguarding, ballet, apiculture and hip-hop-dance. The six under "Could not confirm" were taken out, keep their old links, and wait on the branch `ladder/dead-links-6-held`. The counts below are for the full batch as reviewed.

## How it was checked

The reviewer asked for all 13 new addresses. Seven opened and were read for each title, note, kind and source line that rests on them. Six were held for a permission that was not given in time, and were not tried another way. For those six, the only evidence is the drafter's own account.

| New page | What the reviewer saw | Supports its uses |
|---|---|---|
| Purdue Extension 4-H, Explore Nature | 15 minutes; leaves, seeds, soil, pond water; the magnifying glasses and field microscopes are both in an optional Foldscope kit; observations recorded, then discussed. Nothing on two sides of a leaf | Yes; see fix |
| Fire Mountain Gems, even and odd count peyote | A stop bead, size 8 beads to practice with, the first few rows "the most difficult", a beading needle, thread secured through adjacent beads; a video with written steps. The video was not watched | Yes |
| University of Missouri Extension, Pets | Pets 1 to 3 as the dossier gives them; housing in the overview; nutrition only under the separate guinea pig project | Yes; see fix |
| YMCA of Greater Seattle | The YMCA of the USA lifeguard course is offered, with first aid and CPR for the Professional Rescuer; the lifeguard instructor course described is the Red Cross one | Yes, for rung 2; rung 4 is follow-up 1 |
| ISTD, Cecchetti syllabus outline | Issued July 2024; the levels we map, in the same order; also Senior Certificates 1 and 2 and Performance Awards; says it is more current than the specification books. Contents and opening pages read, the rest searched | Yes; see fix |
| University of Florida, ENY155 | October 2013, filed under "Historical Fact Sheets" and described as archived content. The fact sheet opened; searched, not read cover to cover: years at each level, the oral exam before a review board, and the research project or county Extension program with an advisor match our notes | Yes |
| Rock and Roll Hall of Fame, DJ Kool Herc | The Bronx party of 1973, two turntables and a mixer, looped breaks, dancing. No b-boys or b-girls, no funk or soul | Yes, as reworded |

**Safety entries.** None names a replaced source. On the changed rungs, no can-do, safety entry or gate was found to rest on a point that left with an old page whose replacement the reviewer opened. On Paper Crafts rung 3 the craft-knife gate covers cutting a cover, and does not rest on the quilling page. On Kayaking, spray skirts stay out of the ladder because the ACA's Level 1 outline, still cited, says they do not belong at Level 1; the Level 2 document only added to that.

A script compared the 13 ladders with `origin/main`. On the 8 changed rungs only ways to learn differ: the 32 can-dos (ID, text, mentor check), the 9 safety entries with their tiers, and the text of every page are identical. No level, credential or status moved. Each ladder has one patch bump and one changelog entry. Every changed rung has at least three kinds of ways to learn, and none lists an address twice. None of the 13 old addresses is left in `ladders/`; older dossiers keep some as a record. `sponsor: false` is right throughout: the bead retailer is named as one. New text has no "kid" or "kids" of our own (KidsHealth is a name), and no copied wording was seen on the pages that opened. No unrelated file changed.

All 13 old addresses were asked again: eleven answered 404, the University of Florida's 410, and Washington State University's 403, as the dossier says.

After the fixes, `npm run check`: all checks passed. `npm test`: 409 of 409 passed. `node site/build.mjs` built 668 ladders and 5,400 rung pages and changed no tracked file; internal links: none broken; outbound: no third-party requests; page weight: all 8,609 pages within their limits.

Web use in review: no searches and 19 page requests, counting the six that were held. Asking the 13 old addresses again, one plain request each, is not counted in those.

## Fixes made in review

- **ballet, the Cecchetti note.** The outline also lists Senior Certificates 1 and 2 and Performance Awards. The note now names them as not mapped; the changelog and dossier say the same. No level moved.
- **pet-care, changelog and dossier.** They said the Missouri page does not name feeding. It names nutrition under its guinea pig project, so both now speak of Pets 1 to 3 only.
- **microscopy, source line and dossier.** Only the microscope was called optional. The magnifying glasses come in the same optional kit, and the wording now says so.

## Could not confirm

These six addresses were not opened in review. Open each and check it against the line given before merging.

| Address | Ladder | What to check |
|---|---|---|
| https://www.iowapbs.org/shows/craftspast/episode/7659/paper-quilling | paper-crafts, source line and rung 3 | A video with written steps; a slotted tool, glue along one edge; fifteenth-century French and Italian nuns; a pastime in eighteenth-century England |
| https://site-media.americanwhitewater.org/Safety-Code-24-Print.pdf | whitewater, source line | Signals, helmets and life jackets, parties of three, running alone, strainers, low-head dams, foot entrapment |
| https://americancanoe.org/education/for-aca-instructors/course-curriculum/ | kayaking, source line (the address was already listed) | That it names Level 2 Essentials of Kayak Touring and links its document |
| https://bulletin.stanford.edu/programs/graduate/comparative-literature/doctor-of-philosophy/learning-outcomes | literature, source line | The three outcomes, under the doctoral program |
| https://www.nemours.org/kidshealth/parents/articles/playground.html | gaming-and-recreation-operations, rung 0 | Playground safety, written for parents |
| https://www.nemours.org/kidshealth/teens/articles/nerves.html | modeling, rung 2 | Five ways to handle nerves before a performance, for teens |

Also not confirmed: what the Fire Mountain Gems video shows, and the reasons for the 21 links left alone, which are taken from the dossier. It says openly where no replacement was looked for.

## Follow-ups

1. Lifeguarding: the YMCA Lifeguard Instructor level (rung 4) links a page that describes no YMCA instructor course. The note says so plainly. Find a page that does, or take the level out.
2. Hip-Hop Dance rung 3: find an open source for the breaks of funk and soul records and for b-boys and b-girls. The text now leans on a book page never opened.
3. Microscopy rung 1: find a source that uses a handheld digital microscope and compares two sides of a leaf, as its can-dos do.
4. Apiculture: check the University of Florida's current program requirements against the 2013 notes.
5. The dossier's other follow-ups stand: the old edition behind the USA Hockey rulebook link, the two ACA instructor documents, and the videos to watch. The hockey link was not opened in review.
