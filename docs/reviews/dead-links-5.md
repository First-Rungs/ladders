# Independent review: dead links, fifth batch (queue item 71)

Reviewed 19 Dec 2026 by a separate agent that did not draft the change. Branch `ladder/dead-links-5`: 17 old addresses replaced or fixed, and three follow-ups from the fourth review done, across 18 ladders. Dossier: [dead-links-5-2026-12-19.md](../dossiers/dead-links-5-2026-12-19.md).

**Verdict: PASS WITH FIXES**

## How it was checked

The reviewer asked for all 19 new addresses by a plain request, and the University of Georgia's page, whose address did not change. Every one opened. Pages were read for each title, note, kind and source line that rests on them. Four files behind them (the acupuncture standards, the photograph guide, the modeler's guide and the cow's eye instructions) were turned into text and searched, not read cover to cover.

| New page | What the reviewer saw | Supports its uses |
|---|---|---|
| ACA, kayak instructor requirements | From 1 October 2026; Level 5 on class III-IV rivers; a Level 4 Whitewater Kayak Instructor with the Level 5 Skills Award; a Level 4 Swiftwater Rescue course or higher; wilderness first aid strongly suggested. Nothing on canoes | Yes, for the kayak half; see below |
| Nationwide Children's Hospital, cheerleading safety | Stunts only on spring floors or 4-inch landing mats, never on hard surfaces; lifting and falling; coach training and certification; concussion signs; an emergency plan. Nothing on wet surfaces or on how spotters are trained | Yes |
| US Equestrian, concussion and helmets | A neurosurgeon who rides; why to wear a helmet, concussion signs, what to do after a fall; "brought to you by Charles Owen". Nothing on safety standards. The video was not watched | Yes |
| University of Georgia, family life education | Ten content areas; provisional status, then full after two years of experience. The words "approved program" are not there | Yes, as reworded |
| Science Learning Hub, All in the dose | The dose-response relationship and a list of factors that affect toxicity, in plain words. No amounts | Yes |
| North American Drama Therapy Association | The scope of practice, dated 2017, with the education a registered therapist needs | Yes |
| CLAS, National Diploma | Foundation, Intermediate and Advanced; members only; assessed, not taught | Yes; see fix |
| LA County Library, Flat Braid | One page: cut, fold, knot, tape down, braid, knot. The braid uses two groups of strands, not the three-strand braid in the can-do | Yes, as a first how-to |
| Acupuncture accreditor, reference copy | File dated February 2026; two years of study before entry; a professional master's of at least three academic years; clinical hours set | Yes |
| American Institute for Conservation | Offers the photograph guide: handling by the edges, labels on the enclosure or in soft pencil, light, damp, pests and dust | Yes |
| American Nuclear Society, three pages | Amazing Atoms, Measuring Radiation and Realities of Radiation, one on each | Yes |
| AVIXA, certification overview | CTS before CTS-D or CTS-I, and what each shows | Yes |
| Exploratorium, cow's eye | Thirteen steps to watch; printed instructions to download, which use a scalpel or razor | Yes, for the virtual and the hands-on use |
| IPMS USA, modeler's guide | Dated February 2013; judging, weathering, classes and categories | Yes |
| Recognize to Recover, head and brain | Signs; "Remove, Evaluate and Rest"; return only after clearance | Yes |
| Crash Course; FDA; University of Chicago Press | The same series with the episodes on courts and civil liberties; each part of the Drug Facts label; the same book | Yes |

**Paddlesports 90.** The credential covers canoe or kayak and the link covers kayak only. The crosswalk note says so plainly, gives the kayak requirements correctly, and says the canoe criteria were read earlier and are gone. The rung page names the credential without showing the link. One search of the ACA's site found no canoe page. The placement has not moved and is still marked as a proposal.

**Equestrian 10.** The title names the sponsor, and so does the source line. `sponsor: false` is right: on earlier ladders (docs/reviews/building-a-family-tree.md) the flag marks a First Rungs sponsor, not a host's own.

**Safety entries.** None rests on a point that left with an old page. On Cheer Stunting, wet and uneven surfaces and spotters are on the American Academy of Pediatrics page the ladder already cites, which the reviewer opened. On Soccer 25, sitting out when in doubt and return only after clearance are on the page that stays. On Equestrian 10, the helmet standard is credited to Penn State, whose page was not opened here. On Optometry 40, the gate for scalpels covers the printed instructions.

A script compared the 18 ladders with `origin/main`. On the 28 changed rungs only ways to learn and credential links differ: the 130 can-dos (ID, text, mentor check), the 34 safety entries with their tiers, and the text of every page are identical. No credential moved rung. Each ladder has one patch bump and one changelog entry. Every changed rung has at least three kinds of ways to learn, and none lists an address twice. None of the 17 old addresses is left outside changelogs, dossiers, reviews and `ops/`. New text has no "kid" or "kids" and no copied wording was seen. No unrelated file changed.

Fifteen of the 17 old addresses (all but two of the Navigating Nuclear pages) were asked again, with the results the dossier gives: 404, no secure connection, or "Page Not Found".

After the fix, `npm run check`: all checks passed. `npm test`: 409 of 409 passed. `node site/build.mjs` built 668 ladders and 5,400 rung pages and changed no tracked file; internal links: none broken; outbound: no third-party requests; page weight: all 8,609 pages within their limits.

## Fix made in review

- **calligraphy-and-lettering, the Certificate's note.** The draft took out "the first step of the CLAS Ladder of Progress", and the dossier said no page we cite states it. The Certificate's own page, which that note links, says it in those terms. The note is back as it was, and the changelog and dossier are corrected.

The dossier also now says the Georgia page was opened in review.

## Could not confirm

- What is said in the US Equestrian video.
- The twenty links left alone. Only gysd.org was asked again, and it still does not connect securely. Their reasons are taken from the dossier, which says openly where no replacement was looked for.

## Follow-ups

1. Find a page for the ACA's Level 5 canoe criteria, or ask the ACA. The source entry "ACA course and instructor documents" on Paddlesports still names the canoe document among those opened.
2. The ACA notice also gives the Level 4 kayak requirements, so the rung 80 note that the criteria "were not opened" can be filled in.
3. Friendship Bracelets rung 1 still has no written how-to for the three-strand braid and the twisted cord in its can-do.
4. Someone should watch the US Equestrian video once.
