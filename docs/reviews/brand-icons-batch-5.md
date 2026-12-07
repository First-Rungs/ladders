# Independent Review: icons batch 5

Reviewed Mon 7 Dec 2026 by an Independent Review subagent that did not draw the icons. Branch `brand/icons-batch-5` (PR #858), commit 0361a511 against main. Checked against `brand/ICONS.md`, `catalog/catalog.csv`, `catalog/coverage/unpaid-callings.csv` and `ops/QUEUE.md` (for the 20 queued callings not yet in the catalog). Rendered and viewed: the batch at 64 px and 24 px, plus comparison sheets against election and civics, animal, retail and selling, inspection, mechanics, aviation and boating, hands and hearts, open books, clipboards, frames and speech bubbles, jars and pots, padlocks, the Hospitality suitcase, and the faith, care and nature icons already in `icons/`. No web use.

## Verdict: PASS WITH FIXES

Six icons were redrawn or corrected on the branch. Nothing left blocks merging.

## Icons

**Style.** All 25 files use `viewBox="0 0 48 48"`, ink `#14181F`, width 2.25, round caps and joins, `fill="none"`, and no other colours, fills, gradients or text. Secondary lines use opacity .45 to .55. Each icon has one green idea (Service Club Leadership's clapper and ring lines are one idea: the bell ringing). Every `<title>` matches the catalog or queue name, including the five where the name differs from the ID: "Food Bank and Meal Service", "Grandparenting and Kinship Care", "Trail and Park Stewardship", "Docent and Interpretive Guiding", "Home Building for Others".

**Nothing off-limits.** No weapons, brand logos, characters or country flags. Service Club Leadership is a bell, not any club's emblem; Civil Air Patrol Service is a plain plane, not the CAP emblem; Habitat Building is a house frame and hammer, not Habitat for Humanity's mark. Pastoral Care is a lantern with a flame and Interfaith Cooperation is three plain roof shapes (dome, gable, spire) under one arc: no crosses, crescents, stars or other symbols, so both stay neutral.

**One line per icon**

| Icon | Result |
|---|---|
| hospice-volunteering | Pass. A bed with a green potted plant: gentle and literal; distinct from the care, nursing and gerontology icons. |
| crisis-line-volunteering | Pass. A handset with a green heart; distinct from Personal Safety's phone and Emergency Communications' headset. |
| election-work | Pass (note). A curtained voting booth with a green "voted" sticker; distinct from Student Government's ballot box and Civics' capitol. It is the weakest read at 24 px (the curtain can look like a grille); redraw if it is ever shown without its name. |
| board-service | Pass. A boardroom table seen from above, one green seat; distinct from Running a Meeting. |
| school-and-parent-group-leadership | Pass (note). A parent with a green school bag; distinct from Mentoring and Parenting (second person) and the Family & home house. At 24 px the bag is close to Security Management's padlock in outline; the person beside it keeps them apart. |
| fundraising | Pass. The goal thermometer; distinct from Kitchen Science's dropper and Meteorology's cloud. |
| food-security-volunteering | Pass. A food box with a loaf and a green apple; distinct from Food Handling. |
| pastoral-care-and-chaplaincy | Pass. A lantern with a green flame; neutral, distinct from Religious Ministry's doorway and Candle Making. |
| interfaith-service | Pass. Three different roofs under a green arc; neutral. |
| grandparenting | Dropped from this batch: the Grandparenting ladder (#868) merged first with its own icon, which stands. |
| partnership-and-marriage | **Fixed.** Two interlocked rings side by side, level, which at 24 px recalled a card-payment brand mark. The rings are now offset on a diagonal (as wedding rings are usually drawn), still one ink and one green. |
| citizen-science | **Fixed.** An open book with green tally marks was the same silhouette as Reading (open book, green bookmark) and Worship Music Leadership (open book, note); at 24 px only the green mark differed. Now a spiral-bound field notebook with green tally marks: binding on the left keeps it apart from the clipboards (Scientific Investigation, Building Inspection). |
| trail-stewardship | Pass. A trail with a green shovel; distinct from Hiking and Leave No Trace. |
| docent-and-interpretation | **Fixed.** A figure pointing at a framed picture was near-identical to Teaching (figure pointing at a board) at 24 px. Now a framed landscape with a green speech bubble: talking about the work. Distinct from Customer Service (bell and bubble), Photo Composition and Museum Curation. |
| animal-shelter-volunteering | Pass (note). A pet carrier with a green heart; distinct from Pet Sitting's paw house and Animal Training's dog. Both it and the reserved Hospitality suitcase are boxes with a handle; the grille door, feet and heart keep it apart at 24 px. Avoid adding another handled box. |
| service-club-leadership | Pass. A meeting bell, green clapper and ring lines; no club emblem. |
| habitat-building | Pass. A framed house with a green hammer; the open studs keep it apart from Home Repairs and Carpentry. |
| charitable-giving | **Fixed.** A hand holding a green sprout was the same hand, in the same place, as Planning a Service Project's hand holding a green heart (the pair batch 4 already had to separate). Now a giving jar with a grey coin inside and a green heart going in. Distinct from Food Preservation's lidded jar, Horticulture's pot, Personal Finance's piggy bank and Chemistry. |
| community-organizing | Pass. Three people under a green sign; distinct from Student Government and Leadership. |
| civil-air-patrol-service | **Fixed.** The side-view plane read as a boat hull over green waves and was confusable with Seamanship and Boating at 24 px. Now a top-view plane over green mountains (search over terrain). Distinct from Aviation Piloting (front view with wings), RC Aviation, Air Transport Operations and Skiing. |
| retail-and-customer-service | Pass. A shopping bag with a green price tag; the bag keeps it apart from Selling (tag alone), Customer Service (bell) and Sales (handshake). |
| heavy-equipment-operation | Pass. An excavator with a green bucket; distinct from Construction Management's crane. |
| pharmacy | **Fixed.** The capsule's dividing line ran along the capsule, not across it, so at 64 px it read as a leaf. The divider now rotates with the capsule (and a stray `rotate(0)` is gone). Distinct from Medicine. |
| building-inspection | Pass. A clipboard with a house and green check; distinct from Quality and Inspection's magnifier. |
| diesel-and-heavy-equipment-mechanics | Pass (note). A large gear with a green wrench; distinct from Automotive Technology's car and Small Engine Repair. Farm Mechanics is the reverse (wrench with a green gear); at 24 px the big round gear against the diagonal wrench keeps them apart. Avoid another gear-and-wrench pairing. |

## Shares

| Ladder | Icon | Judgment |
|---|---|---|
| co-op-teaching | home-education | Accepted. Home Education is Co-op Teaching's first parent field and in the same family (Family & home), and teaching a class in a co-op is the natural next step for a home-educating parent; the house with an open book fits both. It does not "count toward several fields and belong to none": it belongs to Home Education. The alternative would be Teaching's board, which Tutoring and Teaching a Skill already share, so the house carries more meaning here. |

`brand/ICON-MAP.csv`: 26 new rows, no duplicate ladder IDs, every mapped icon exists. None of the 26 ladders has a `ladders/<id>/` folder yet except Home Education (which keeps its own icon), so no `icon:` field needed setting; when Co-op Teaching is drafted its `ladder.yaml` needs `icon: home-education` (ICONS.md, Process step 4).

**Contact sheet.** `brand/sheets/batch-5.png` re-rendered with the redrawn icons (the 25 new icons, then home-education).

## Checks run

`node tools/check.mjs` (all checks passed, 561 ladders), `npm test` (329 pass, 0 fail), and a style lint of the 25 files (header attributes, colours limited to ink and Rung Green, opacities within .35 to .55, no text, fills or gradients).
- Co-op Teaching: the proposed share with home-education is withdrawn; the Co-op Teaching ladder (#867) merged first with its own icon.
- Docent and Interpretive Guiding: withdrawn; its ladder merged first with its own icon, which stands.

## Withdrawn before merge (7 Dec 2026)
Ladder Factory pull requests reached main or opened with their own icons while this batch waited, so the Brand drawings for these ladders are withdrawn and the ladder PRs' icons stand: grandparenting (#868), docent-and-interpretation (#874), co-op-teaching (#867), interfaith-service (merged), animal-shelter-volunteering (#875), charitable-giving (#877), citizen-science (#879), civil-air-patrol-service (#878), community-organizing (#881), habitat-building (#880), heavy-equipment-operation (#860), partnership-and-marriage (#872), pharmacy (#853), retail-and-customer-service (#854), service-club-leadership (#876), trail-stewardship (#873). Ten icons ship: hospice-volunteering, crisis-line-volunteering, election-work, board-service, school-and-parent-group-leadership, fundraising, food-security-volunteering, pastoral-care-and-chaplaincy, building-inspection, diesel-and-heavy-equipment-mechanics. Sheet re-rendered with these ten.
