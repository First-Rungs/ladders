# Independent Review: icons batch 8

Reviewed Thu 10 Dec 2026 by an Independent Review subagent that did not draw the icons. Branch `brand/icons-batch-8` (PR #922), commit 2917469 against main. Checked against `brand/ICONS.md` and `catalog/catalog.csv`. Rendered and viewed: the batch at 64 px and 24 px, plus comparison sheets against the nearest existing icons: first aid, wilderness skills, wilderness survival, hiking, climbing, avalanche safety and backcountry skiing (wilderness medicine, mountaineering); gunsmithing (the three shooting icons); snorkeling and swimming (scuba); civics and government, student government and family-heritage-and-history (public administration); family-language-and-communication, negotiation, debate and rhetoric and leadership (mediation); community organizing, sociology and anthropology and psychology (counseling); geography (cultural studies); machining, blacksmithing and metalsmithing, welding, sheet metal, metal production and carpentry (metalworking); home repairs, sustainability practices, flooring and insulation, home escape planning, HVAC and family-family-and-home (the three house icons); fire building, forestry and firefighting (wildland fire, the campaign hat); tailoring and sewing and family-athletics (team sports, military service); drawing and painting, museum curation, photography and photo composition (art history); calligraphy and lettering and Mandarin Chinese (Chinese calligraphy); history and family-public-safety-and-law. `npm run check` passes after the fixes. No web use.

## Verdict: PASS WITH FIXES

One icon was redrawn and one was nudged inside the padding. Nothing left blocks merging.

## Icons

**Style.** All 22 files use `viewBox="0 0 48 48"`, ink `#14181F`, width 2.25, round caps and joins, `fill="none"`, and no other colours, fills or gradients. Secondary lines use opacity .45 or .5. Each icon has one green idea (several draw it in more than one path: the jersey's two stripes, the scuba bubbles, the counseling hand, the mediator's head and shoulders, the clay target and its rim). Every `<title>` matches the catalog name, including "Shooting Sports and Archery", "Military Service and Leadership", "Mediation and Conflict Resolution", "Home Energy Auditing" and "Youth Movement History". Team Sports drops the catalog's parenthetical "(soccer, basketball, baseball, volleyball, hockey)", as Fiber Arts, Paddlesports, Wilderness Skills and the other parenthetical names already do in the set; accepted.

**Script mark.** Chinese Calligraphy is a writing-system field, so its script is allowed: the hanging scroll carries 人 (the left-falling stroke from the top, the right-falling stroke from its middle), a correct glyph and different from Mandarin's 中 in a speech bubble.

**Nothing off-limits.** No weapon points at anyone: the rifle points up and to the right, away from the viewer, with no person in the picture; the bow and arrow point right at nothing; the Shotgun Shooting icon shows only a flying clay target and its dotted path, with no gun. No brand logos, characters or country flags. Military Service uses plain rank chevrons and a five-point star, not any branch's emblem or a flag. The campaign hat for Youth Movement History is a generic wide-brimmed hat (also worn by park rangers), not any organisation's badge. Philosophy and Religious Studies is an oil lamp of learning with a green flame, no religious symbol. Nothing from Patrol Family.

**ICON-MAP.** `brand/ICON-MAP.csv` gains 24 well-formed `ladder_id,icon` rows with no duplicate ladder ids: 22 point to their own new icons, and two are shares, `asl-basics,american-sign-language` (ASL Basics is the natural first step of American Sign Language, its catalog parent) and `scuba-certification,scuba-and-diving` (Scuba Diving, parent Scuba and Diving). Every icon named in the whole file exists in `icons/`.

| Icon | Result |
|---|---|
| wilderness-medicine | Pass. Mountains with a green cross; distinct from First Aid (case) and Wilderness Skills (tent and tree). |
| mountaineering | Pass. A peak with a faint snow line and a green ice axe; distinct from Climbing (wall), Backcountry Skiing (skin track) and Avalanche Safety. |
| shooting-sports | Pass. A target on an easel with a green bull; the only target in the set. |
| team-sports | Pass. A jersey with green stripes; no other shirt in the set. |
| golf | Pass. A green flag in a faint hole with a ball; no other flag on a pin. |
| scuba-and-diving | Pass. A tank and valve with green bubbles; distinct from Snorkeling (mask and snorkel). Shared by Scuba Diving. |
| counseling-and-social-work | Pass. A person held in a green cupped hand; distinct from Psychology (person and thought cloud). |
| wildland-fire | Pass. A tree on a slope beside a green flame; distinct from Fire Building (flame over logs) and Forestry (stump). |
| military-service | Pass. Three chevrons under a green star; distinct from Family-athletics (medal with star). |
| public-administration | Pass. A town hall with a clock tower (green clock); distinct from Civics and Government (domed capitol) and the columned family icon. |
| mediation | Pass. Two speech bubbles with a green person between them. Nearest pair: Negotiation (two bubbles with arrows) and the Language & communication family icon (two overlapping bubbles); the person in the middle keeps it apart at 24 px. |
| art-history | Pass. A hanging framed landscape with a green hill and sun; distinct from Photography (camera) and Drawing and Painting (brush). |
| philosophy-and-religious-studies | **Fixed.** An oil lamp with a green flame. The handle reached x = 3, inside the padding; tightened to stay at x = 4. |
| cultural-studies | Pass. A globe with a green woven band; distinct from Geography (globe on a stand with a pin). |
| historic-preservation | Pass. A house with green scaffolding; distinct from Home Repairs (wrench). |
| metalworking-basics | **Redrawn.** Was two boxes on a bar with a green upright, meant as a vise; at 64 px and 24 px it read as two computer monitors on a desk, not metalwork. Now a hacksaw (frame, toothed blade, pistol grip) over a green metal bar; no other icon in the set is a saw, and it is distinct from Sheet Metal, Machining (nut), Blacksmithing (anvil), Welding and Carpentry (hammer). |
| energy-auditing | Pass. A house with a green gauge. The weakest-separated icon in the batch: it joins Home Repairs, Sustainability Practices and Family & home in the house-plus-green-mark pattern and differs by the mark alone, which is the established pattern for these, and the gauge reads at 24 px. |
| chinese-calligraphy | Pass. A hanging scroll with a green 人 (see above); distinct from Calligraphy and Lettering (nib) and History (hourglass). |
| archery | Pass. A drawn bow with a green arrow pointing right at nothing. |
| rifle-shooting | Pass. A rifle pointed up and away with a green scope; distinct from Gunsmithing. |
| shotgun-shooting | Pass. A green clay target on a faint dotted flight path; no gun shown. |
| heritage-of-scouting | Pass. A campaign hat with a green band. Nearest neighbour is Firefighting (domed helmet with a green shield); the peaked crown and the band against the shield keep them apart at 24 px, but it is the closest cross-set pair in this batch. |

## What changed on the branch

- `icons/metalworking-basics.svg`: redrawn (hacksaw over a metal bar) because the vise read as two monitors.
- `icons/philosophy-and-religious-studies.svg`: lamp handle pulled in one unit to respect the padding.
- `brand/sheets/batch-8.png`: re-rendered with American Sign Language and viewed after the changes.
