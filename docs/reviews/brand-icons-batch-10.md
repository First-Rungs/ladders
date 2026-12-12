# Independent Review: icons batch 10

Reviewed Sat 12 Dec 2026 by an Independent Review subagent that did not draw the icons. Branch `brand/icons-batch-10` (uncommitted working tree on top of 215f455). Checked against `brand/ICONS.md`. Rendered and viewed: the batch at 64 px and 24 px, plus comparison sheets against the nearest existing icons: painting a room, drawing and painting, railroading, family-transportation-and-logistics, shipbuilding and ship repair, seamanship and boating, supply chain and logistics, forestry, wood products manufacturing, woodturning, glassworking, ceramics, manufacturing technology, leathercraft, textile and apparel manufacturing (the trades); sustainability practices, environmental science, environmental engineering, emergency management, search and rescue basics, family-public-safety-and-law, mentoring, babysitting, communication studies, law, charitable giving, speech-language pathology, psychology (the service icons); running and athletics, cross-country running, jump rope, throwing and catching, goalkeeping, volleyball, basketball, para swimming, cabinetmaking and furniture, carpentry (the athletics icons); wind and brass, violin and strings, guitar, drawing and painting, family-technology, drone operations, skateboarding, figure skating, architecture, interior design, CAD and drafting, landscape architecture (the rest). `node tools/check.mjs` passes after the fixes. No web use.

## Verdict: PASS WITH FIXES

One icon redrawn (Wheelchair Basketball, an empty chair), eight moved inside the padding (one of them also re-centred). Nothing left blocks merging.

## Icons

**Style.** All 25 files use `viewBox="0 0 48 48"`, ink `#14181F`, width 2.25, round caps and joins, `fill="none"`, and only `#14181F` and `#0B7A53` (Pixel Art's heart uses square caps and miter joins on purpose, so the pixel steps stay crisp; accepted). Secondary lines use opacity .45 only. Each icon has one green idea (CERT's two reflective bands, Roller Skating's two wheels and Clarinet's and Flute's key dots each count as one). Measured with stroke included, every icon now stays inside x/y 3.9 to 44.1; eight did not before (see the table). Every `<title>` matches `name:` in the ladder's `ladder.yaml`, including the ones that differ from the id: "Painting and Finishing (trade)", "Commercial Maritime Operations", "Logging and Forest Operations", "Leather and Footwear Production", "Community Emergency Response (CERT)", "Court Advocacy for Children (CASA)", "Long, Triple and High Jump", "Shot Put and Discus" and "Roller and Inline Skating".

**Nothing off-limits.** No text, logos, flags, religious symbols or weapons. Throwing Events shows a shot and a discus in flight, aimed at no one. CERT is a plain safety vest with no agency badge or wording. Electric Guitar is a generic offset body, not any maker's outline.

**Wheelchair Basketball.** The submitted icon was an empty wheelchair beside a circle with a cross through it; the athlete was absent (the same respect problem Batch 9 found in Para Swimming), and at 24 px the ball read as a plus or "add" button. Redrawn so the athlete is the subject: a player seated in the chair (head, body, legs, big wheel) with one arm raised to a green basketball with a horizontal seam and Basketball's curved side seam. Distinct from Basketball and Para Swimming at 24 px. Worth a human look in the PR, like Para Swimming, since it is a judgement about depicting disability.

**ICON-MAP and yaml.** `brand/ICON-MAP.csv` now has a `ladder_id,icon` row for each of the 25 ladders pointing at its own icon (seven replace a borrowed field icon, eighteen are new rows), with no duplicate ladder ids. All 25 `ladder.yaml` `icon:` lines match their rows. Each previously pointed at an unrelated ladder or its field (Goalball at fitness-and-strength, Pixel Art at game-development, App Making at software-development, CASA at law, the brass and woodwind instruments at wind-and-brass).

| Icon | Result |
|---|---|
| painting-and-finishing | **Nudged.** A paint pail with a brush dipping in, the bristles green. The brush reached y = 2.7 and x = 45.0 with stroke; moved 1 left and 1.5 down. Distinct from Painting a Room (roller) and Drawing and Painting (artist's brush). |
| rail-operations | **Nudged.** A side-view locomotive on a green rail. The rail ran x 2.9 to 45.1 with stroke; shortened to 5 to 43. Distinct from Railroading (front-on train with signal). |
| maritime-operations | Pass. A cargo ship with green stacked containers; distinct from Seamanship and Boating (small boat on waves) and Shipbuilding (hull with crane). |
| logging-and-forestry-operations | Pass. Three stacked log ends, the top one green, on the ground. Weakest read of the trades (three circles at 24 px), but nothing in the set looks like it and it is apart from Forestry's stump and Wood Products' log with planks. |
| glass-and-ceramics-production | Pass. A green bottle and a mug on a conveyor belt; the belt makes it production, distinct from Glassworking (goblet and flame) and Ceramics (vase). |
| leather-and-footwear | Pass. A low shoe with green stitching along the sole; distinct from Leathercraft (stitched wallet). |
| sustainability-and-esg | Pass. An office building beside a green leaf: the corporate side of sustainability. Distinct from Sustainability Practices (house with drop) and Environmental Science (globe with leaf). |
| cert | Pass. A safety vest with two green reflective bands; the only vest in the set, distinct from Emergency Management (umbrella over house). |
| casa-advocacy | Pass, with a note. A speech bubble holding a green person: speaking up for someone. It does not say "child" or "court" on its own, but it reads as advocacy and is distinct from Communication Studies (two bubbles), Psychology (person with thought cloud), Mentoring and Law. |
| jumping-events | Pass. A high-jump bar with a green dashed flight arc over it. Nearest is Hurdles (also a bar on two uprights); the dashed arc and open bar keep them apart at 24 px. |
| throwing-events | Pass. A shot on the ground and a green discus flying with faint speed lines. The discus could pass for a flying disc at 24 px, but no disc sport icon exists; distinct from Throwing and Catching. |
| hurdles | **Nudged.** A hurdle with a green top board and a faint second hurdle beyond. The ground line reached y = 44.6; moved to 43. At 24 px it is closer to a small table than ideal, but it is not confusable with Cabinetmaking and Furniture or Carpentry and is the only hurdle in the set. |
| goalball | Pass. A ball with bell holes and green sound waves; the sound is what makes it goalball. No bowling icon exists to confuse it with. |
| wheelchair-basketball | **Redrawn.** See "Wheelchair Basketball" above. |
| flute | Pass. A transverse flute on a diagonal with green keys; distinct from Clarinet (upright with bell) and Wind and Brass (saxophone). |
| clarinet | Pass. An upright clarinet with a flared bell and green keys. |
| trumpet | **Nudged.** A trumpet with valves and a green bell. The mouthpiece reached x = 2.9; moved 1 right. |
| trombone | **Nudged and re-centred.** A bell and a green slide. It sat high (y 6 to 28, well off-centre) and the bell reached x = 2.9; moved 1 right and 7 down. Distinct from Trumpet (valves, no slide). |
| cello | **Nudged.** A cello body on its endpin with a green bow across it. The scroll reached y = 3.4; moved 1 down. Distinct from Violin and Strings (upright violin with vertical bow). At 24 px the diagonal bow can read as a strike-through; acceptable, but a future pass could shorten it. |
| electric-guitar | **Nudged.** An offset solid body with green pickups. The headstock reached y = 2.9; shortened by 1 at the top. Distinct from Guitar (acoustic with sound hole). |
| pixel-art | Pass. A green pixel heart in a frame; the stepped edges read at 24 px. |
| app-making | **Nudged.** A phone with an app grid and a green plus where a new app goes. The phone ran y 2.9 to 45.1; shortened to y 5 to 43. Distinct from Family Technology (laptop with code). |
| fpv-flying | Pass. FPV goggles with a green signal arc; distinct from Drone Operations (quadcopter). |
| roller-skating | Pass. A quad skate boot with green wheels; distinct from Figure Skating (blade) and Skateboarding. |
| floor-plan-drawing | Pass. A floor plan with walls and a green door swing; distinct from Architecture (house with set square), Interior Design and CAD and Drafting. |

## What changed on the branch

- `icons/wheelchair-basketball.svg`: redrawn with the athlete in the chair and a seamed basketball (was an empty chair and a plus sign).
- `icons/trombone.svg`: moved 1 right and 7 down to centre it and clear the padding.
- `icons/painting-and-finishing.svg`, `icons/rail-operations.svg`, `icons/trumpet.svg`, `icons/hurdles.svg`, `icons/cello.svg`, `icons/electric-guitar.svg`, `icons/app-making.svg`: moved or shortened inside the 4-unit padding.
- `brand/sheets/batch-10.png`: re-rendered with the 25 icons and viewed after the changes.
