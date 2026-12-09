# Independent Review: icons batch 7

Reviewed Wed 9 Dec 2026 by an Independent Review subagent that did not draw the icons. Branch `brand/icons-batch-7` (PR #912), commit f53c4be against main. Checked against `brand/ICONS.md`, `catalog/catalog.csv` and `ops/QUEUE.md` (G24, for Water and Wastewater Treatment, which has no catalog row yet). Rendered and viewed: the batch at 64 px and 24 px, plus comparison sheets against the nearest existing icons: microcontrollers, electronics, computer building, electrical engineering, electrical trade and solar power projects (computer hardware, semiconductor, energy systems); cybersecurity, forensic science and IT and networking (digital forensics); web development, retail and selling (e-commerce); manufacturing technology, supply chain, industrial maintenance, quality and inspection and process plant operations (industrial engineering); robotics (mechatronics); chemistry and lab safety (materials, chemical engineering); prosthetics and first aid (biomedical); nuclear science basics, environmental science, sustainability practices, petroleum engineering and conservation (nuclear, environmental engineering); plumbing and waste and hazardous materials (water treatment); shipbuilding and seamanship (marine engineering); mining and extraction (mining engineering); geography, map and compass and geocaching (GIS, surveying); statistics, insurance and risk, data science and stock market basics (actuarial science); skiing, cross-country running, avalanche safety, climbing and hiking (the three snow icons); search and rescue basics, first aid and EMS (ski patrol); Spanish, French, Mandarin Chinese and translation (the three language icons). No web use.

## Verdict: PASS WITH FIXES

One icon was redrawn and two were nudged inside the padding. Nothing left blocks merging.

## Icons

**Style.** All 25 files use `viewBox="0 0 48 48"`, ink `#14181F`, width 2.25, round caps and joins, `fill="none"`, no other colours, fills or gradients. Secondary lines all use opacity .45. Each icon has one green idea. Every `<title>` matches the catalog name (or the QUEUE name for Water and Wastewater Treatment), including "Backcountry Skiing and Ski Mountaineering", "Marine Engineering and Naval Architecture" and "Mechatronics and Automation".

**Script marks.** Only the three language fields carry script, and each is a correct glyph: Arabic shows the isolated letter ʿayn (ع: the small open hook over the larger open bowl, both opening to the right); Portuguese shows "ão" with the tilde over the a; Russian shows Я with the bowl on the left, the stem on the right and the leg running down-left. All three sit in the same speech bubble as Spanish, French and Mandarin and differ from them by the mark alone, which is the established pattern.

**Nothing off-limits.** No weapons, brand logos, characters, religious symbols or country flags. The backcountry summit pennant is a plain unmarked flag. The ski-patrol plus is the generic first-aid cross, as on the existing First Aid icon, not an organisation's emblem.

**ICON-MAP.** `brand/ICON-MAP.csv` has a row for each of the 25 ladders, each pointing to its own icon.

| Icon | Result |
|---|---|
| water-and-wastewater-treatment | Pass. A settling basin with a green drop; distinct from Plumbing (tap) and Sustainability Practices (drop in a house). |
| arabic | Pass. Correct ع (see above). |
| portuguese | Pass. Correct "ão". |
| russian | Pass. Correct Я. |
| digital-forensics | Pass. A monitor with a green magnifier; distinct from Forensic Science (test tube and magnifier) and Cybersecurity (shield). |
| mechatronics | Pass. A robot arm on a base; distinct from Robotics (robot head) and Manufacturing Technology (factory). |
| gis-and-mapping | Pass. A green pin over stacked map layers; distinct from Geocaching (pin over a box) and Geography (globe), though the nearest pair in the batch. |
| surveying | Pass. A tripod and instrument with a green sight line. |
| chemical-engineering | Pass. A process tank piped to a green flask; distinct from Process Plant Operations (tanks and stack with a gauge) and Chemistry (ring). |
| biomedical-engineering | Pass. A bone with a green implant plate; distinct from Prosthetics (leg) and First Aid. |
| environmental-engineering | Pass. A tapered stack with a green leaf. Checked closely against Nuclear Engineering: one narrow straight stack against a wide curved tower with a cloud and an outbuilding, distinct at 24 px. |
| industrial-engineering | **Redrawn.** Was a conveyor belt with boxes, which at 24 px was confusable with Industrial Maintenance and Millwright (batch 6: a conveyor belt with a wrench). Now a stopwatch timing a product on a line (time-and-motion study) with a green hand; no other icon uses a stopwatch. |
| materials-engineering | Pass. A crystal cube with green atoms at the corners; a hexagon outline like Chemistry, but the corner nodes and inner edges keep it apart at 24 px. |
| nuclear-engineering | Pass. A cooling tower with a green steam cloud; distinct from Nuclear Science Basics (meter). |
| computer-hardware-engineering | Pass. A circuit board with a green chip and trace; distinct from Microcontrollers (chip with pins) and Computer Building (tower). Busy at 24 px but readable. |
| energy-systems | Pass. A battery with a green bolt; distinct from Electrical Trade (plug). |
| mining-engineering | Pass. A loaded mine cart with green ore; distinct from Mining and Extraction (headframe and pick). |
| marine-engineering | Pass. A stern with shaft and a green propeller over water; distinct from Shipbuilding (hull on a hoist) and Seamanship (boat). |
| semiconductor-technology | Pass. A flat-edged wafer with a grid and one green die; distinct from Geography (globe). |
| actuarial-science | Pass. Bars under a green falling curve; distinct from Statistics (bell curve) and Insurance and Risk (umbrella). |
| event-planning | Pass. A calendar with a green star; no other calendar in the set. |
| e-commerce | Pass. A browser window with a green shopping bag; distinct from Web Development (window with a bar) and Retail (bag alone). |
| cross-country-skiing | Pass. A striding skier with green skis and faint poles; distinct from Skiing (mountains and skis) and Cross-country Running. |
| backcountry-skiing | **Fixed.** A peak with a green skin track and a summit pennant; distinct from Avalanche Safety and Skiing. The pennant reached y = 3, inside the padding; shortened to start at y = 4. |
| ski-patrol-and-mountain-rescue | **Fixed.** A rescue toboggan with a green cross; distinct from First Aid (case) and Search and Rescue Basics. The toboggan's tail reached x = 3; moved in one unit. |

## What changed on the branch

- `icons/industrial-engineering.svg`: redrawn (stopwatch and product) to stop confusion with Industrial Maintenance.
- `icons/backcountry-skiing.svg`: pennant shortened to respect the padding.
- `icons/ski-patrol-and-mountain-rescue.svg`: toboggan moved one unit in from the left edge.
- `brand/sheets/batch-7.png`: re-rendered and viewed after the changes.
