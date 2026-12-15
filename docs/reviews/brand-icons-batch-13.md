# Independent Review: icons batch 13

Reviewed Tue 15 Dec 2026 by an Independent Review subagent that did not draw the icons. Branch `brand/icons-batch-13` (PR #959), uncommitted work. Checked against `brand/ICONS.md`. The batch gives 10 skill ladders that borrowed a field icon an icon of their own. Rendered and viewed at 64 px and 24 px, with comparison sheets against the old borrowed icons and near neighbours: becoming-a-father, parenting, grandparenting, midwifery, babysitting, family-caregiving, family-family-and-home, family-life; interior-design, architecture, floor-plan-drawing, painting-a-room, upholstery; carpentry, metalworking-basics, home-repairs, building-maintenance-and-services, appliance-and-equipment-repair, family-trades-and-making, family-hospitality-and-tourism; cabinetmaking-and-furniture, wood-carving, woodturning, wood-products-manufacturing; cad-and-drafting, industrial-design, 3d-fabrication, architectural-models; personal-safety, know-your-rights, app-making, ux-design, cybersecurity, cryptography-and-codes, keyboarding, it-and-networking, web-development, digital-content-creation; writing, editing-and-publishing, technical-writing, creative-writing, journalism, e-commerce; reading, literature, read-aloud, book-reviewing, debate-and-rhetoric; photography, photo-editing, photo-composition, archives-and-records, family-history, family-heritage-and-history, geography. Padding measured with stroke included. `node tools/check.mjs` passes after the changes. No web use.

## Verdict: PASS WITH FIXES

All ten icons kept; none reverted. Two were redrawn in part (Social Media Safety, Photo and Document Preservation), two had their green element redrawn (Motherhood, Hand Tool Basics), and four were nudged inside the padding. Nothing left blocks merging.

## Icons

**Style.** All files use `viewBox="0 0 48 48"`, ink `#14181F`, width 2.25, round caps and joins, `fill="none"`, and only `#14181F` and `#0B7A53`. Secondary lines use opacity .45 to .55. No text. Each icon has one green idea (four vertices of one model, the teeth of one saw and the four mount corners of one photo each count as one idea). After the fixes every icon stays inside x/y 3.9 to 44.4 with stroke. Every `<title>` matches its ladder's `name:`, including "3D Modeling (CAD)" and "Motherhood" (id `becoming-a-mother`).

**Nothing off-limits.** No brands, platform logos, characters, flags, weapons or religious symbols. Social Media Safety shows a generic phone and speech bubble, no network's mark. The saw and hammer are tools in use, not pointed at anyone.

**Motherhood and Fatherhood.** Parallel: one centred adult in ink, the same plain head-and-shoulders figure, with the child in green (Fatherhood: a child on the shoulders; Motherhood: an infant held in the arms). No gendered stereotyping, nothing anatomical. Kind and respectful.

**ICON-MAP and ladder files.** `brand/ICON-MAP.csv` gains 10 `ladder_id,icon` rows, each `<id>,<id>`. All 10 `ladder.yaml` `icon:` lines match their rows (previously parenting, architecture, carpentry, industrial-design, digital-content-creation ×2, literature, archives-and-records, cabinetmaking-and-furniture, cybersecurity).

| Icon | Result |
|---|---|
| becoming-a-mother | **Green redrawn, nudged.** The infant was a small green circle and dash; at 24 px the icon read as Parenting (head, curved arm, small green dot). Now a green swaddled bundle with its head, held across the arm, which reads as a baby at both sizes and keeps Parenting (off-centre figure, child beside) apart. Distinct from Midwifery (bundle in hands, no adult). Shoulders reached y = 45.1; raised 1. |
| room-design | Pass. A bed with a green picture on the wall: a bedroom. Distinct from Interior Design (armchair and lamp), Floor Plan Drawing and Painting a Room. |
| hand-tool-basics | **Green redrawn.** Toolbox with a green hammer. The hammer head was a single short line, so the green read as a stick and the box came close to Hospitality & tourism's suitcase at 24 px. Now a proper hammer head; the wide, lidded box and the tool keep it apart from the suitcase, Carpentry (hammer and square) and Trades & making (crossed tools). |
| 3d-modeling | **Nudged.** Wireframe pyramid with green vertices; distinct from CAD and Drafting's cube with dimension line and from Industrial Design and 3D Fabrication. Top vertex reached y = 3.6; moved down 1. |
| social-media-safety | **Redrawn in part.** Was a phone with a green shield and check at lower right, which at 24 px was the same picture as Know Your Rights (a page with a green shield at lower right), and nothing in it said social media. Now a smaller phone, a faint speech bubble coming from it (social), and the green shield with check below the bubble. Distinct from Know Your Rights, Personal Safety (phone with green handset) and Cybersecurity (shield with keyhole). Also pulled inside the padding (was y = 2.9). |
| blogging | **Nudged.** Laptop with faint text lines and a green pen; distinct from Web Development (browser window), Digital Content Creation (monitor with play), Writing (pencil) and Journalism (newspaper). Laptop base reached x = 2.9 and 45.1; narrowed by 1 each side. |
| book-discussion | Pass. Open book with a green speech bubble; distinct from Reading (book with bookmark), Read-Aloud (book with sound waves), Literature (books on a shelf) and Debate and Rhetoric. |
| photo-and-document-preservation | **Redrawn in part.** Was a framed photo inside green corner brackets: at 24 px close to Photo Editing (picture inside green crop marks) and Photo Composition (corner brackets), and it showed no document. Now a photo in front of a faint page with a folded corner, held by four green photo-album mount corners: preserving photos and papers. Distinct from Archives and Records (box) and Know Your Rights. |
| woodworking-basics | **Nudged.** A handsaw with green teeth over a board with faint grain; distinct from Metalworking Basics (hacksaw over a green bar), Wood Carving (knife and block), Cabinetmaking (cabinet) and Carpentry. Board reached x = 2.9 and 45.1; narrowed by 1 each side. |
| cyber-hygiene | **Nudged.** A password field with dots and a green check; distinct from Cybersecurity (shield), Keyboarding (keyboard) and Web Development. Field reached x = 2.9 and 45.1; narrowed by 1 each side. |

## Weakest at 24 px

Social Media Safety (the faint bubble is small; the phone and green shield carry it) and Photo and Document Preservation (three layers; the green corners and photo carry it). Woodworking Basics is third: the saw handle is fine detail, but the diagonal blade over a board reads. None is confusable with another icon.

Not in this batch, noted only: `becoming-a-father.svg` (batch earlier) reaches y = 3.4 and 45.1 with stroke, outside the 3.9 to 44.4 band. Left unchanged.

## What changed on the branch

- `icons/social-media-safety.svg`: phone narrowed, faint speech bubble added, green shield with check moved under it (was confusable with Know Your Rights; top was outside the padding).
- `icons/photo-and-document-preservation.svg`: photo with green mount corners in front of a faint folded-corner page (was confusable with Photo Editing and Photo Composition).
- `icons/becoming-a-mother.svg`: infant redrawn as a green swaddled bundle (read as Parenting); figure raised inside the padding.
- `icons/hand-tool-basics.svg`: hammer head drawn as a head, not a line.
- `icons/3d-modeling.svg`, `blogging.svg`, `woodworking-basics.svg`, `cyber-hygiene.svg`: moved inside the padding.
- `brand/sheets/batch-13.png`: re-rendered with the batch and its neighbours and viewed after the changes.
