# Independent review: dead links, third batch (queue item 71)

Reviewed 19 Dec 2026 by a separate agent that did not draft the change. Branch `ladder/dead-links-3`: dead links replaced across 24 ladders and 3 articles. Dossier: [dead-links-3-2026-12-19.md](../dossiers/dead-links-3-2026-12-19.md).

**Verdict: PASS WITH FIXES**

## How it was checked

The reviewer asked for all 30 new addresses. Twenty-eight opened by a plain request, two of them (the ABO-NCLE pages) showing their text only in a browser. The woodturning library opened in a browser. Paddle UK's page refused both ways. Long PDFs were turned into text and searched for the lines each title, note and source rests on; they were not read cover to cover.

| New page | What the reviewer saw | Supports its uses |
|---|---|---|
| U.S. Figure Skating flyer, 2023 | The federation's logo, dated 29 June 2023. Every former and new name on the ladder is there. Pairs and free dance start at Bronze; adult levels run in the ladder's order | Yes |
| Learn to Skate USA, The First Day of Skating | All beginning skaters should wear a helmet; helmet fit and skate fit | Yes; see follow-up 1 |
| IAABC Credentials page and 2025 handbook | Certification: 3 years and 400 hours recommended, not checked, three case studies. Accreditation: 2 years and 100 hours, for trainers and shelter staff | Yes |
| CCPDT, CBCC-KA exam | 200 questions, four content areas, and a pointer to the handbook. It gives no experience requirements, and the note claims none | Yes |
| DePaul, MS in Marketing Analysis | The core courses the note names; consumer behavior is an elective. Analysis, communication and ethics are learning outcomes | Yes |
| GOBELINS Paris | "Master in Character Animation and Animated Filmmaking", with scriptwriting, storyboarding, directing, an end-of-studies film in mixed teams, demo reel and portfolio | Yes |
| ABO-NCLE Advanced and Master | Advanced: active Basic, held three years. A degree in opticianry lifts the wait, but Basic must still be passed. Master: Advanced through one renewal cycle, with articles or courses, or for contact lenses a fellowship | After a fix |
| World Athletics, Teaching Athletics and its four card sets | Rotational throw cards at Levels 2 and 3 only; throwing and running games at Level 1; run over obstacles at Levels 2 and 3. Hop, Step, Jump, Precision Discus and Scissor High Jump are each in the set named. No films | Yes |
| Mississippi State Extension, Junior Master Gardener | Two levels by school grade; group and individual activities and a community service project; certification in the national program. Nothing on composting | Yes |
| Chill Foundation, skateboarding | Lessons, boards, helmets and pads at no cost, for youth who come with partner agencies | Yes |
| American Association of Woodturners: Teaching Safely, Safety, Getting Started, Educators, FUNdamentals | Every point the source lines name. Getting Started has no videos. The site says FUNdamentals is for members only | After a fix |
| GIA; Cal Poly; Pratt | Each point the notes and source lines name. Pratt's page does not mention prototyping, and the line no longer does | Yes |
| American Music Therapy Association, four pages | The route to the MT-BC; at least 1,200 hours, the three foundations, functional instruments and a culminating project in the standards; the code of ethics; the standards of clinical practice | Yes |
| US Department of Energy guide | Home assessments, and a whole-house plan covering comfort, health and safety | Yes |
| American Classical League exams | The Greek exam, "from beginning to advanced"; no level names | Yes, for the two ways to learn |
| Paddle UK, regulated qualifications | Refused | See below |

A script compared all 24 ladders with `origin/main`. On the 64 changed rungs, the 269 can-dos (ID, text, mentor check) and 53 safety entries, with their tiers, are identical. No crosswalk or level placement moved. The only credentials that differ are the GOBELINS name and the paddlesports split, where each half keeps its rung. Each ladder has one patch bump and one changelog entry. Every changed rung has at least three kinds of ways to learn, and none lists an address twice.

All the old addresses were asked again: 404, except the Texas 4-H page (403) and the two music therapy addresses the dossier says still answer. None is left outside changelogs, dossiers, reviews and `ops/`, apart from the National Greek Exam link, as the dossier says. New text was checked for "kids" (only World Athletics' program name, in quotes), ages, percentages, copied wording and sponsor names: none.

`npm test`: 404 of 404 passed, on the files as fixed. `npm run check`: all checks passed. `node site/build.mjs` built 668 ladders and 5,400 rung pages; internal links: none broken; outbound: no third-party requests.

## Fixes made in review

- **dental-and-optical-technology, ABO and NCLE Advanced.** The note read as if a degree in opticianry could replace Basic certification. The page says it lifts only the three-year wait. Note, changelog entry and dossier row corrected. The Master source line now also names the fellowship route for contact lenses.
- **woodturning, Teaching Safely.** The source line credited it with "every safety entry". Neither the page nor the PDF it links covers hand saws, bench grinders or oily rags, so it now says the safety entries for work at the lathe. The old line had the same fault. No safety entry changed. Changelog and dossier follow.
- **Dossier.** It now says that the Energy Saver Guide is listed as an article on Flooring and Insulation rung 80 and as a book everywhere else, and that the old helmet wording is also on rungs and in one safety entry.

## Could not confirm

- **Paddlesports, Coach Awards at 70 and 80.** Paddle UK's page refused a plain request and a browser. The split rests on the second batch, whose dossier and review both record the coach awards by sheltered, moderate and advanced water. No placement depends on it.
- The CCPDT's current handbook was not looked for, and no woodturning library article was opened.

## Follow-ups

1. Figure Skating (scope and rungs 0 to 25) and a safety entry on Ice Skating's First Steps still say Learn to Skate USA puts a helmet in its "first equipment check". The new source supports the advice, not that phrase. Change all of them together, because one is a safety entry.
2. Flooring and Insulation rung 80 needs a better third kind of way to learn, such as a course on estimating or leading a crew. A home energy guide is thin for that rung.
3. The woodturning safety entries on hand saws, grinders and oily rags have no source named for them. Add one.
4. The dossier's own follow-ups on the CCPDT handbook, the Junior Master Gardener page and the World Athletics file addresses stand, as does finding a page that names the National Greek Exam's levels.
