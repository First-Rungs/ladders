# Independent Review: icons batch 9

Reviewed Fri 11 Dec 2026 by an Independent Review subagent that did not draw the icons. Branch `brand/icons-batch-9` (PR #930), commit ae4f15a against main. Checked against `brand/ICONS.md` and `catalog/catalog.csv`. Rendered and viewed: the batch at 64 px and 24 px, plus comparison sheets against the nearest existing icons: swimming, lifeguarding, lifesaving, scuba and diving, snorkeling, triathlon, rowing, kayaking, paddlesports, whitewater, water skiing, fishing and angling, fly fishing, sailing, seamanship, volleyball, gymnastics, trampoline, cheerleading, figure skating and dance (the five aquatics icons); software development, web development, game development, esports, databases, information systems, statistics, data science, management, event planning, planning a service project, running a meeting, office administration, construction management, supply chain and industrial engineering (the coding and planning icons); first aid, nursing, medicine, pharmacy, physical therapy, dental and optical technology, emergency medical services, wilderness medicine, biology, neuroscience, medical lab science, medical imaging, prosthetics, podiatry, complementary health, allied health technology, physician assistant, microscopy, photography, public health, nutrition and family-health-and-care (the five health icons); poetry, public speaking, voice and singing, broadcasting and podcasting, audio production, storytelling, choir singing, machining, instrument making, logo and poster design, graphic design, advertising, tourism recreation and sport management, family-hospitality-and-tourism, public administration, mammal tracking, birding, taxidermy, goat raising, livestock and ranching, animal science, veterinary medicine, ecology and wildlife biology, conservation, rifle shooting and shooting sports (the rest). `node tools/check.mjs` passes after the fixes. No web use.

## Verdict: PASS WITH FIXES

Seven icons were redrawn (two of them near-duplicates of existing icons) and two were nudged inside the padding. Nothing left blocks merging.

## Icons

**Style.** All 20 files use `viewBox="0 0 48 48"`, ink `#14181F`, width 2.25, round caps and joins, `fill="none"`, and only `#14181F` and `#0B7A53`. Secondary lines use opacity .45 or .5 (the spine's guide lines, the physiology trace). Each icon has one green idea. Measured with stroke included, every icon now stays inside x/y 3.9 to 44.4, the same extent Swimming's two waves already use; two did not before (see the table). Every `<title>` matches the catalog name, including the ones that differ from the ladder id: "CPR and AED", "Springboard Diving", "Spoken Word Poetry", "Precision Instruments, Watches and Clocks", "Sign Making and Graphics Installation" and "Gaming, Amusement and Recreation Operations".

**Nothing off-limits.** No weapon anywhere: Hunting and Game Management is a deer standing in the open, no gun, bow or sight. No brand logos, characters, flags or religious symbols. Competitive Programming's trophy is a plain cup, not any contest's mark. CPR and AED uses a heart and a push arrow, not the ISO AED sign.

**Para Swimming.** The submitted icon was an empty wheelchair at the pool edge beside the water, with no swimmer. Judged not good enough on respect: the athlete is absent, so the picture defines the sport by the chair alone and reads as "the person is gone" as easily as "the person is swimming"; it also implies every para swimmer uses a wheelchair. Redrawn so the swimmer is the subject: the same head-and-stroking-arm swimmer as Swimming, in the water, with the wheelchair parked on the deck beside the pool as context. The chair still separates it from Swimming at 24 px. Worth a human look in the PR, since this is a judgement about depicting disability; the open question is whether a chair is needed at all.

**ICON-MAP.** `brand/ICON-MAP.csv` gains 22 well-formed `ladder_id,icon` rows with no duplicate ladder ids: 20 point to their own new icons, and two are shares with the catalog parent field, `wilderness-first-aid,wilderness-medicine` and `emergency-radio-communications,emergency-communications`. Every icon named in the whole file exists in `icons/`, and all 22 `ladder.yaml` `icon:` lines match their rows. The `ICONS.md` rule line (no borrowing from a ladder that is neither the field nor one of its skills) is clear and consistent with the existing sharing rules.

**Pre-existing, not from this batch.** Ten ladders' `ladder.yaml` disagree with their ICON-MAP row on main: `budgeting` (yaml budgeting, map personal-finance), `watercolor` (yaml watercolor, map drawing-and-painting), and eight that the map says have their own icon but whose yaml still borrows another: `hospice-volunteering` (family-caregiving), `crisis-line-volunteering` (psychology), `election-work` (civics-and-government), `board-service` (leadership), `school-and-parent-group-leadership` (family-education), `fundraising` (sales), `food-security-volunteering` (food-handling) and `pastoral-care-and-chaplaincy` (religious-ministry). The last eight break the new no-borrowing rule and their own icons already exist; a follow-up should point each yaml at its own icon (or fix the map for budgeting and watercolor). `tools/check.mjs` does not compare yaml with the map, which is why this passes.

| Icon | Result |
|---|---|
| computer-science | **Redrawn.** Was a box over a green diamond over two boxes; at 24 px it was the same top-box-to-boxes tree as Management's org chart. Now a vertical flowchart: start pill, green decision diamond, end box, with a branch line looping from the diamond to the end. Distinct from Management, Information Systems and Software Development's brackets. |
| block-coding | Pass. Three snapping code blocks, the middle one green; no other puzzle-block icon in the set. |
| competitive-programming | Pass. A trophy with green `< >` on the cup; distinct from Software Development and Esports. |
| project-management | Pass. A Gantt chart (axes and three offset bars, the middle one green). Nearest is Data Science (axes with a scatter); the bars keep it apart at 24 px. |
| time-management | **Redrawn.** Was a stopwatch, which at 24 px matched Industrial Engineering's stopwatch. Now an alarm clock (two bells, legs, green hands): the only alarm clock in the set, distinct from Precision Instruments' wristwatch and Public Administration's clock tower. |
| planning-an-event | Pass. A clipboard with a green balloon; distinct from Event Planning (calendar and star) and Planning a Service Project. |
| slam-poetry | Pass. A stand microphone with green lines of verse. Poetry (lines and quill) and Broadcasting and Podcasting (microphone) are its nearest; it is the only one with both, and reads as words spoken aloud. |
| cpr | **Redrawn.** Was a heart with a green heartbeat line, identical at both sizes to the Family & health and care family icon. Now a heart with a green arrow pressing into it (chest compressions); distinct from First Aid, Emergency Medical Services and the family icon. |
| diving | **Redrawn.** Was a board with a thin diagonal line ending in a small circle, which read as a fishing rod and bobber beside Fishing and Angling. Now a diver head-first into the water (legs, body, head between arms joined to a point) below the board, with a green splash. |
| water-polo | Pass. A water polo ball above Swimming's green waves; the ball keeps it apart from Swimming and the waves from Volleyball. |
| artistic-swimming | **Nudged and tidied.** Legs in a V above the water. The waves sat one unit lower than Swimming's and reached y = 45.4 with stroke; moved up to Swimming's 34 and 41. The pointed feet were made a little clearer so the V reads as legs, not a letter. Weakest read in the batch, but a recognised position and nothing else in the set looks like it. |
| open-water-swimming | Pass. A swimmer heading for a green buoy; the buoy separates it from Swimming. |
| para-swimming | **Redrawn.** See "Para Swimming" above: swimmer in the water, wheelchair on the deck, green waves. |
| chiropractic-and-osteopathy | Pass. A stack of vertebrae with one green, between faint guide lines; the only spine in the set. |
| optometry-and-vision-care | Pass. An eye with a green iris; distinct from Dental and Optical Technology (tooth and glasses) and Photography (camera lens). |
| physiology-and-pharmacology | **Nudged.** A faint heartbeat trace over a capsule with a green half. The capsule reached y = 46.4 with stroke, in the padding; moved up 3 and left 1. Distinct from Pharmacy (bottle with cross). |
| precision-instruments-and-horology | Pass. A wristwatch with green hands; distinct from the new alarm clock and from Machining (nut). |
| sign-making | Pass. A hanging sign on a post, the board green; distinct from Logo and Poster Design and Tourism's flag on a building. |
| gaming-and-recreation-operations | **Nudged.** A Ferris wheel with a green car at the top; the car reached y = 3.4 with stroke, so its radius went from 2.5 to 2. The only ride in the set. |
| hunting-and-game-management | **Redrawn.** Was a deer's head with green antlers, the same picture at 24 px as Taxidermy (deer head with green antlers on a plaque). Now a whole deer standing in profile with green antlers, no weapon; distinct from Taxidermy, Goat Raising (goat's face), Livestock and Mammal Tracking. |

## What changed on the branch

- `icons/computer-science.svg`: redrawn as a vertical flowchart (was confusable with Management).
- `icons/time-management.svg`: redrawn as an alarm clock (was confusable with Industrial Engineering).
- `icons/cpr.svg`: redrawn as a heart with a compression arrow (was identical to family-health-and-care).
- `icons/hunting-and-game-management.svg`: redrawn as a standing deer (was confusable with Taxidermy).
- `icons/diving.svg`: redrawn as a head-first diver (read as a fishing rod).
- `icons/para-swimming.svg`: redrawn with the swimmer in the water and the chair on the deck (empty chair only).
- `icons/artistic-swimming.svg`: waves moved into the padding, feet clarified.
- `icons/physiology-and-pharmacology.svg`: capsule moved inside the padding.
- `icons/gaming-and-recreation-operations.svg`: top car shrunk inside the padding.
- `brand/sheets/batch-9.png`: re-rendered with the 20 icons and viewed after the changes.
