# Independent Review: icons batch 6

Reviewed Tue 8 Dec 2026 by an Independent Review subagent that did not draw the icons. Branch `brand/icons-batch-6` (PR #905), commit a002f8f1 against main. Checked against `brand/ICONS.md` and `catalog/catalog.csv`. Rendered and viewed: the batch at 64 px and 24 px, plus comparison sheets against the nearest existing icons: ceramics, chemistry, wheel throwing and lab safety (glassworking); electrical engineering, electrical trade, telecommunications, construction management, occupational safety and ironworking (power line work); bioinformatics and biology (genetics); solar power projects, sustainability practices and roofing (solar installation); cabinetmaking, tailoring and quilting (upholstery, interior design); journalism, writing, creative writing, research and citation and literature (editing, technical writing); marine biology, tide pooling, meteorology and seamanship (oceanography); cybersecurity and security management (locksmithing); automotive technology, car detailing and safe driving (collision repair); mechanical engineering, manufacturing technology and supply chain (industrial maintenance); first aid, medicine, nursing, insurance and risk, emergency management and family health (public health); microscopy, cosmetology and food science (lab science, microbiology); theater acting, cosplay, cosmetology and nail art (makeup and costume); psychology, neuroscience and public speaking (speech-language pathology); the speech-bubble icons (linguistics); the people-group icons (sociology); landscaping, urban planning, architecture and map and compass (landscape architecture); guitar and violin (instrument making); ironworking, welding and metal production (blacksmithing); horticulture and botany (floral design); reading, library science, archives, keyboarding, handwriting and citizen science (printing and bookbinding). No web use.

## Verdict: PASS WITH FIXES

Four icons were redrawn and one cleaned up on the branch. Nothing left blocks merging.

## Icons

**Style.** All 25 files use `viewBox="0 0 48 48"`, ink `#14181F`, width 2.25, round caps and joins, `fill="none"`, and no other colours, fills, gradients or text. Secondary lines use opacity .45 to .55. Each icon has one green idea. Every `<title>` matches the catalog name, including the three where the name differs from the ID: "Industrial Maintenance and Millwright", "Musical Instrument Making and Repair", "Oceanography and Hydrology".

**Nothing off-limits.** No weapons, brand logos, characters, religious symbols or country flags. The blacksmith's hammer and the collision-repair hammer are tools at work, not pointed at anyone. Makeup and Costume is a plain face with a painted star, not a theatre-mask logo.

**One line per icon**

| Icon | Result |
|---|---|
| printing-and-bookbinding | Pass. A hardback book with green stitching on the spine; distinct from Reading (open book), Citizen Science and Keyboarding. |
| industrial-maintenance | Pass. A conveyor belt with a green wrench; distinct from Mechanical Engineering (gears), Manufacturing Technology (factory) and Diesel Mechanics (gear and wrench). |
| speech-language-pathology | Pass. A head in profile with green sound waves from the mouth; distinct from Psychology (person and cloud), Neuroscience (brain) and Public Speaking (person at lectern). |
| interior-design | Pass. An armchair beside a green floor lamp; distinct from Upholstery and Cabinetmaking. |
| floral-design | Pass. A pot of three flowers, the centre bloom green; distinct from Horticulture (sprout in a pot) by the blooms. |
| collision-repair | Pass. A car with a green body hammer; same car family as Automotive Technology (green wheels) but the hammer carries the difference at 24 px. |
| upholstery | Pass. A padded ottoman with a green stitched seam; distinct from Interior Design's armchair and from Tailoring's needle. |
| blacksmithing-and-metalsmithing | Pass. An anvil, hammer and a green bar; distinct from Ironworking (beam), Welding and Metal Production. |
| glassworking | Pass. A goblet beside a green flame; distinct from Ceramics (vase), Chemistry (molecule), Wheel Throwing and Fire Building. |
| locksmithing | Pass. A door plate with a keyhole and a green key; distinct from Cybersecurity (shield) and Security Management (padlock). |
| instrument-making-and-repair | **Fixed.** A tilted guitar with a green neck was simply a guitar at 24 px, too close to Guitar and Violin and Strings, with nothing saying "making or repair". The neck is now ink and a green chisel works at the body. |
| solar-installation | Pass (note). A house with a green panel on the roof; distinct from Solar Power Projects (panel and sun). It shares the house outline with Sustainability Practices (green drop inside) and Habitat Building; the green on the roof keeps it apart. Avoid another plain house with a green roof detail. |
| wind-turbine-technology | Pass. A turbine with green blades. |
| power-line-work | **Fixed.** A pole with green sagging wires was the same idea as Electrical Engineering (pylon with green wires) at 24 px. A first redraw with a bucket on a boom read as Construction Management's crane, so it is now a wooden pole with crossarm, insulators and ink wires, and green climbing steps up the pole: the lineworker's climb. Distinct from the pylon, the crane and Ironworking. |
| landscape-architecture | Pass. A site plan with two trees and a green path; distinct from Landscaping (rake and mound), Urban and Regional Planning (grid) and Map and Compass. |
| makeup-and-costume | Pass. A face with a green painted star and a brush; distinct from Theater Acting (two masks), Cosplay (mask and shield) and Cosmetology (comb). |
| genetics-and-molecular-biology | **Fixed.** The outline X (a chromosome) read as a close or delete mark at 24 px. Now a plain double helix with green base pairs, tilted, so it is the thing a child draws for genes; Bioinformatics keeps the upright helix in code braces, and the tilt and missing braces keep them apart. |
| microbiology | Pass. A petri dish with green colonies; distinct from Microscopy and Food Science. |
| oceanography | Pass. A buoy with green signal lines on waves; distinct from Marine Biology (whale tail), Tide Pooling and Seamanship (boat). |
| sociology-and-anthropology | Pass. Three people joined by green lines; distinct from Community Organizing (three people under a sign) and the Leadership & service family (two people and a heart). |
| public-health | **Fixed.** An umbrella with a green plus was near-identical to Insurance and Risk (umbrella with green handle) and close to Emergency Management (umbrella over a house). A redraw with a plus above a house read as a church, so it is now a row of three houses under a green heartbeat line: the health of a whole town. Distinct from Family Health and Care (heart with pulse), First Aid and Urban Planning. |
| medical-laboratory-science | Pass (note). A rack of test tubes, one with a green sample line; distinct from Chemistry and Lab Safety. At 24 px the rack's bars and tubes are the busiest outline in the batch and sit near Cosmetology's comb; the round tube bottoms keep them apart. |
| editing-and-publishing | Pass (cleaned). A page with a green strike-through and insert caret (proofreading marks). Removed a duplicate ink line drawn underneath the green one. Distinct from Journalism (newspaper), Writing (pencil) and Research and Citation (page and magnifier). |
| technical-writing | Pass (note). A page with a green gear; distinct from Editing and Publishing by the gear and from Software Development. Both are dog-eared pages, so do not add a third dog-eared page with a small green mark. |
| linguistics | Pass. One speech bubble holding a green syntax tree; distinct from the Language & communication family (two bubbles), Communication Studies and Translation (two pages). |

## Map

`brand/ICON-MAP.csv`: 25 new rows, each ladder mapped to its own icon, no duplicate ladder IDs, every mapped icon exists. None of the 25 ladders has a `ladders/<id>/` folder yet, so no `icon:` field needed setting.

**Contact sheet.** `brand/sheets/batch-6.png` re-rendered with the redrawn icons.

## Checks run

`node tools/check.mjs` (all checks passed, 631 ladders) and a style lint of the 25 files (header attributes, colours limited to ink and Rung Green, opacities within .35 to .55, no text, fills or gradients). `npm test` did not finish within the review's time limit here; rely on the `checks` run on the PR.
