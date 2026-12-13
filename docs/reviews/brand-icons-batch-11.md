# Independent Review: icons batch 11

Reviewed Sun 13 Dec 2026 by an Independent Review subagent that did not draw the icons. Branch `brand/icons-batch-11` (uncommitted working tree on top of c576fc0). Checked against `brand/ICONS.md`. Rendered and viewed: the batch at 64 px and 24 px, plus comparison sheets against every former field icon (filmmaking, architecture, dance, audio production, reading, climbing, cybersecurity, teaching, emergency management, aviation piloting, game development, ice hockey, industrial design, landscaping, law, aerospace engineering, photography, gymnastics, mechanical engineering, fitness and strength) and the nearest look-alikes: charitable giving, community, food security, animal shelter, crisis line and hospice volunteering, personal safety, fire safety, occupational safety, avalanche safety, lifeguarding, lifesaving, locksmithing, logic puzzles, postal and courier services, law enforcement, family-public-safety-and-law, wheelchair basketball, para swimming, family caregiving, model UN; photo composition, CAD and drafting, graphic design, creative writing, writing, technical writing, printing and bookbinding, storytelling, public speaking, DJing, music composition; engineering design process, electrical engineering, entrepreneurship, RC aviation, model rocketry, mountaineering, horticulture and gardening, model building, chain reaction machines, goalkeeping, ceramics, wind and brass; sailing, seamanship and boating, board game strategy, carpentry, wood carving, electrical trade, cycling, bicycle mechanics, robotics, app making, amateur radio. Bounds measured in a browser with stroke included. `node tools/check.mjs` passes after the fixes. No web use.

## Verdict: PASS WITH FIXES

Two icons redrawn (Screenwriting, Flight Simulation), four moved inside the padding (one also scaled), two re-centred. Nothing left blocks merging.

## Icons

**Style.** All 25 files use `viewBox="0 0 48 48"`, ink `#14181F`, width 2.25 (dots at 3.5 for holds, brads and the gavel's block, as earlier batches do), round caps and joins, `fill="none"`, and only `#14181F` and `#0B7A53`. Secondary lines use opacity .45 or .55. Each icon has one green idea (Beat Making's one lit pad, Hip-Hop Dance's two speakers, Lawn Care's grass tufts, Hockey Goaltending's cage and Ballet's tutu with its pleats each count as one). No text. After the fixes every icon stays inside x/y 3.9 to 44.1. Every `<title>` matches `name:` in the ladder's `ladder.yaml`, including those that differ from the id: "Reading Aloud", "Codes and Ciphers" and "Olympic Weightlifting".

**Nothing off-limits.** No logos, flags, religious symbols or weapons. The gavel in Mock Trial is a courtroom gavel, not a weapon. Disability Awareness uses a person in a wheelchair beside a walking friend, drawn as people (not the access sign); the wheelchair user is the subject, with the friend secondary. Worth a human look in the PR, as with Para Swimming and Wheelchair Basketball, since it is a judgement about depicting disability and shows only one kind.

**Own icon or shared.** All 25 replace a borrowed icon. Twenty-four previously used their field's icon, Disability Awareness used Teaching's board (an unrelated ladder, which ICONS.md forbids). Each is a distinct activity a child would draw differently from its field (a goalie mask, not Ice Hockey's stick; a mower, not Landscaping's rake; a crop, not Photography's camera), and Reading Aloud counts toward both Reading and Giving a Speech. The closest call is Emergency Preparedness, which counts toward Emergency Management at rung 15 and whose umbrella over a house would fit household readiness. Kept as its own icon because the flashlight is a different picture and Disaster Relief Volunteering also counts toward that field, so the umbrella would otherwise cover three ladders. Jordan may rule the other way; reverting is a three-line change.

**ICON-MAP and yaml.** `brand/ICON-MAP.csv` has a `<id>,<id>` row for each of the 25 ladders, with no duplicate ladder ids. All 25 `ladder.yaml` `icon:` lines match. Every icon named in ICON-MAP and in any `ladder.yaml` exists in `icons/`.

| Icon | Result |
|---|---|
| disaster-relief-volunteering | Pass. A closed relief box with a green heart. Nearest is Food Security Volunteering (open crate with an apple); the closed cube and heart keep them apart at 24 px. |
| action-camera-filming | **Re-centred.** A bike helmet with a green camera on top. It sat high (y 3.9 to 34.1); moved 5 down. Nearest is Occupational Safety (hard hat with a check below); the camera on top and the vents keep it apart, but it is the weakest read of the batch at 24 px. |
| screenwriting | **Redrawn.** The submitted page with three green brads and lines read at 24 px the same as Printing and Bookbinding (a page with green stitches down the left and grey lines). Redrawn as a script page with centred dialogue lines under a green clapper stick: writing for film. Distinct from Filmmaking (wide box, ink stick with green stripes) by its tall page and lines. |
| video-editing | Pass. Two timeline tracks with cuts and a green playhead. |
| inventing | Pass. A light bulb with a green filament. The only bulb in the set; distinct from Industrial Design (lamp). |
| beat-making | Pass. A pad controller with one green pad. Distinct from DJing (decks) and Audio Production (faders). |
| ballet | Pass. A bodice with a green tutu and legs. Distinct from Dance (leaping figure) and Gymnastics. |
| book-reviewing | Pass. A closed book with a green star. Distinct from Reading (open book with bookmark) and Printing and Bookbinding. |
| read-aloud | Pass. An open book with green sound arcs. Distinct from Reading (bookmark) and Public Speaking (person with waves). |
| cryptography-and-codes | **Nudged and scaled.** A cipher wheel with a green pointer. The pointer reached y = 1.9; the wheel was shrunk from r 17 to 16, moved 1 down and the pointer brought inside. At 24 px it is close to a ship's wheel or life ring; Lifesaving (ring with rope) and Bicycle Mechanics (wheel with wrench) stay distinct by their green parts. |
| game-modding | **Re-centred.** A game controller with a green wrench. It sat high (y 4.9 to 35.8); moved 4 down. Distinct from Game Development (controller with green plus) by the wrench. |
| paper-airplanes | Pass. A folded paper dart with a green centre fold. Distinct from Aerospace Engineering (rocket) and Aviation Piloting (wings). |
| flight-simulation | **Redrawn.** The submitted plane (three green crossing lines over a grey horizon) read at 24 px as a plus sign on a monitor, and was close to Model Building (a frame holding a plane top view). Redrawn as a monitor on its stand showing a clear green airliner silhouette; the stand keeps it apart from Model Building's wheels. |
| bouldering | Pass. A boulder with holds above a green crash pad. Distinct from Climbing (wall with rope). |
| weightlifting | Pass. A lifter holding a green barbell overhead. Distinct from Fitness and Strength (dumbbell) and Gymnastics (figure on a beam). |
| lawn-care | Pass. A push mower with green grass tufts. Distinct from Landscaping (mound with rake). |
| mock-trial | Pass. A gavel striking a green sound block. Distinct from Law (scales) and Carpentry (hammer with a set square). |
| disability-awareness | Pass, with a note. See above. Distinct from Wheelchair Basketball (ball) and Family Caregiving (two standing people). |
| architectural-models | **Nudged.** A model house on a green base board. The board ran x 2.9 to 45.1; narrowed to stay inside. Distinct from Architecture (house with set square). |
| rhythmic-gymnastics | Pass. A stick with a green ribbon swirl; the only ribbon in the set. |
| emergency-preparedness | **Nudged.** A flashlight with green rays. The top ray reached y = 1.9; moved 2 down. Distinct from Emergency Management (umbrella over a house) and the safety icons. |
| hip-hop-dance | Pass. A boombox with green speakers. Distinct from Audio Production and DJing. It names the music rather than the dancer, which is acceptable and keeps it apart from Dance. |
| simple-machines | Pass. A lever on a green fulcrum with a box and a push arrow. Distinct from Mechanical Engineering (gears) and Chain Reaction Machines. |
| hockey-goaltending | Pass. A goalie mask with a green cage. Distinct from Ice Hockey (stick and puck); no fencing icon exists. |
| photo-editing | **Nudged.** A photo inside green crop marks. The marks reached x/y 2.9; moved 2 right and 2 down, which also centres it. Distinct from Photography (camera) and Photo Composition (corner brackets with a grid). |

## What changed on the branch

- `icons/screenwriting.svg`: redrawn as a script page under a green clapper stick (was a page with brads, confusable with Printing and Bookbinding).
- `icons/flight-simulation.svg`: redrawn with a green airliner on the monitor (was a plus-like cross over a horizon).
- `icons/cryptography-and-codes.svg`: wheel scaled to r 16 and moved 1 down; pointer inside the padding.
- `icons/architectural-models.svg`, `icons/emergency-preparedness.svg`, `icons/photo-editing.svg`: moved or narrowed inside the 4-unit padding.
- `icons/action-camera-filming.svg`, `icons/game-modding.svg`: moved down to centre them.
- `brand/sheets/batch-11.png`: re-rendered with the 25 icons and viewed after the changes.
