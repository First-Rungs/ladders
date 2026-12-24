# Review: Makeup and Costume 1.0.0 (new field ladder)

Written by the Independent Review (did not write the draft), on branch `ladder/makeup-and-costume`, 24 Dec 2026. Queue item C41, catalog priority 3, coverage gap rank 14, Arts. Also covers the patch bumps to Cosplay 1.0.3 (now counts toward rung 20 here), Technical Theater 1.0.2, Cosmetology and Barbering 1.0.2, Esthetics and Nail Technology 1.0.1 and Fashion Design 1.0.1 (scope sentences only).

**Verdict: PASS WITH FIXES** (one out-of-date link: England's costume technician apprenticeship ST0783 now points to its current version 2.0 instead of version 1.1, which closed to new starts on 9 Dec 2026. The dossier note says so. No can-do changed. The five new or adapted Safety Gates stay held for Jordan.)

## Checks

- `npm test`: 424 of 424 pass on the draft and again after the fix.
- `npm run check`: all checks passed on the draft and after the fix (684 ladders; 48 field ladders still have no first-job marker, not this one).
- `node site/build.mjs`: built 684 ladders and 5,587 rung pages. GitHub answered 401 to the request and adopt counts, so those were skipped. `api/_ladders.js` did not change, so it is not stale.
- `node tools/internal-links.mjs`: 412,884 links on 8,857 pages, none broken.
- `node tools/outbound.mjs`: 9,557 files, no third-party requests.
- Links: 10 cited addresses were fetched with curl (GET, browser user agent, following redirects). All 10 answered 200: California Public Law section 7319, Local 706 how to join, Skills England ST0918 v1.0, ST0783 v1.1 and v2.0, the BIBB Maskenbildner profile, Thespys Makeup Design, the Costume Designers Guild membership page, the UMass MFA benchmarks and Yale's design program page. The ST0783 v1.1 page says it is not the latest version, and its version log shows v2.0 (assessment plan revised, new starts from 10 Dec 2026). That led to the fix.

## Points checked hardest

1. **Calibration.** The field has no base license, so 100 is the ruled default: what a highly capable 24-year-old can do at master's depth. Here that is designing and leading a large production's costume or hair and makeup at the depth of an MFA thesis production or a professional design credit.
   - **Steps are even:** before the first character look (0), a dress-up look from home (10), a full character costume (20, Cosplay), a school show crew (30), first work on other people's bodies (40), first paid job (50), apprentice or college technician (60), qualified technician (70), department head, key artist or cutter and draper (80), designing productions (90), leading a large production's design (100). No leap stands out. 80 and 90 are separate tracks in real life (a wardrobe supervisor is not a junior designer), but the order holds for one learner climbing toward design.
   - **First job at 50** (`job-data`): dresser, wardrobe assistant, costume shop assistant. O*NET 39-3092.00 (Job Zone 1 to 2) and the National Careers Service profile support it. Makeup assistant work is placed here only where state law allows, and O*NET's Job Zone Three for 39-5091.00 puts the qualified makeup technician at 70. Plausible.
   - **Credentials checked against their sources:**
     - **Thespys** at 50: the Makeup Design page asks for five renderings, a support portfolio with research, budget notes and a makeup plot, and a presentation. This is accurately summarized.
     - **ST0918** at 60: Level 3, 24 months, life casting, mould making, foam latex and silicones. The employers named include the RSC, the National Theatre and Shakespeare's Globe. Accurate. Placing two-year Level 3 programs at 60, below the German three-year training at 70, is defensible and is an open question in the dossier.
     - **ST0783** at 60: the title "Costume technician - stage and screen" is confirmed. Level 3 is not shown in the page text (rendered by script). It is the standard's known level and was not changed.
     - **Maskenbildner** at 70: BIBB gives 36 months (IH), under the training ordinance of 8 Feb 2002. Accurate.
     - **UAL bachelor's degrees** at 70: not fetched (the drafter notes UAL refuses automated requests). Plausible.
     - **Local 706** at 70: the page gives 60 days in each of 3 years within 5 years, a cosmetology license for hair stylists and a color blindness test for makeup artists. Accurate. The thirty-days stage route was not seen in the extract but rests on the drafter's read.
     - **Local 892 (CDG):** the Costume Designer classification needs a screen credit with documentation and three letters, and live entertainment does not count. Assistant Costume Designer needs documented assistant work and letters. Accurate. Placement at 100 ("many earn it just past") and at 80 is honest.
     - **Yale** at 100: the third year culminates in "the design of a professional production" with an established director. Accurate.
     - **UMass benchmarks** at 100: budgeting, millinery and crafts with safe use of paints, chemicals and dyes. Accurate.
     - **California B&P section 7319(c)** exempts persons employed to render barbering, cosmetology or electrolysis services incidental to theatrical, radio, television or motion picture production employers. The ladder's wording is accurate and says it is not legal advice.
   - **Neighbours.** Technical Theater (school crews at 30 to 40, department head at 80 to 100), Tailoring and Sewing (industrial machines at 50), Cosmetology and Esthetics (base license at 70) and Fashion Design (MFA depth at 100) all line up, as the dossier's calibration section says.
2. **Can-dos.** There are 53. All start with "Can", each has one mentor check, and every rung has 4 or 5 with head, hands and heart present (13 head, 29 hands, 11 heart).
   - Each is yes/no observable. Heads are knowledge and judgment (what clothes tell an audience, hygiene and the infections each rule prevents, a costume plot, role and legal limits, period research, script breakdown and budget, AI and digital tools, design concepts and defence). Hands are doing. Hearts are conduct (asking before touching, kindness without body comments, skin tone is not a costume, dressing-room privacy, taking notes, calm in the wings, taking critique, respecting the designer and the performer, dignity and complaints, crediting and designing across cultures, a culture of safety and consent).
   - **Wording.** No ages, percentages, points, "kid"/"kids", hype or fixed-gift words in rung text. (The one "kids" is inside the sewing.org URL, which Cosplay, Sewing Basics and Tailoring and Sewing already cite.) "Child" appears only in rung 0's mentor check and "Not yet", which brand/VOICE.md allows. Rung 0 is "Before the first character look", which names rung 10's first achievement. Rung 100 is "Leads a production's costume or makeup design" (six words, no "master level").
   - **who_masters.** It matches the new field-traits row: attention to detail, dependability, innovation, social orientation and adaptability, which are the strongest and most distinctive styles. Every how-it-grows sentence matches the rung it names.
3. **Originality.** I ran a seven-word overlap scan of ladder.yaml and all eleven rung files against the ten pages fetched. The only shared runs are names, titles and URL slugs: "David Geffen School of Drama at Yale", "hair, wigs, make-up and prosthetics technician", "assistant costume designer, costume supervisor or costumer", "Federal Institute for Vocational Education and Training", "the design of a professional production" and the California code path. No can-do, summary or "What it looks like" copies a source. The merit badge appears only as a cited credential.
4. **Automation check** (PACKET authoring order):
   - 70-head-2 judges AI references, renderings and automated pattern or fit tools against the script, the body and the design.
   - 100-head-2 decides where AI images, 3D scanning and printing and digital makeup belong, and judges their output.
   - The rest is hands-on work on real bodies. Passes.
5. **Safety.**
   - **Tiers.** There are 23 entries: 16 gates and 7 parent notes. Gates: 5 new or adapted (40-hands-1, 40-hands-2, 50-hands-3, 60-hands-2, 70-hands-1), 4 applying (60-hands-3, 80-hands-2, 90-hands-2, 100-hands-1) and 7 reused. Notes: 3 reused (20-hands-3, 30-hands-1, 60-hands-1) and 4 new (00-hands-2, 10-hands-2, 30-hands-3, 70-hands-2). This matches the dossier, the CHANGELOG and FOR-JORDAN.
   - **Coverage.** Every risk in the brief is gated:
     - chemicals, adhesives, latex and solvents: 60-hands-2 and 70-hands-1, with data sheets, ventilation, gloves, respirators where asked, latex allergy questions and flammables away from heat;
     - hot tools: the Cosplay wig gate at 20, the steam gate at 40, and the Cosmetology heat tool rule in 70-hands-1;
     - life casting: 60-hands-2, with a second trained person, the airway never covered, a release plan, plaster never enclosing a limb, and minors on practice heads or assisting only;
     - touching and dressing other people: the makeup gate at 40 (consent, open room, hygiene, free work only), the dressing gate at 40 (adult lead, rehearsed changes, base layers, no closed doors with minors, scenery paths) and the paid makeup gate at 50 (state law, department head, youth labor).

     Lenses and teeth are sent to eye-care and dental professionals. No head or heart can-do that only explains a hazard is gated. The learner's own face paint and makeup are notes, which is the right tier.
   - **Reused wording.** I compared each claimed reuse with the source rung files by script. All ten contain the source `why` character for character:
     - 20-hands-1 contains Sewing Basics `sewing-basics-3-heart-1`;
     - 20-hands-2 and 20-hands-3 contain Cosplay 4-hands-3 and 5-hands-3;
     - 30-hands-1 and 50-hands-2 contain Tailoring and Sewing 50-heart-1 and 50-hands-1;
     - 40-hands-3 and 60-hands-1 contain Fashion Design 25-hands-3 and 25-heart-1;
     - 50-hands-1, 80-hands-1 and 100-heart-1 contain Technical Theater 70-heart-1, 100-heart-1 and 100-heart-2.

     Each closing sentence only names the source or narrows the entry. The 29 CFR 570.33 sentence after 50-hands-2 is a shortened form of Tailoring and Sewing rung 60's sentence, not word for word. It drops "manufacturing workrooms", which does not apply to a costume shop. FOR-JORDAN describes it as the sentence Tailoring and Sewing uses, not as word for word, which is accurate.
   - **FOR-JORDAN.** `git diff ops/FOR-JORDAN.md` shows one added line and no earlier item touched. It is a concrete question with three options and a recommendation, and its ids and counts match the rung files. I agree with (a). Gate (2) as a gate rather than a note is the cautious choice the PACKET asks for when there is real physical risk (dark wings, moving scenery, hands on bodies).
6. **Neutrality.** `grep -i patrol` finds nothing in the ladder, rungs, dossier, icon or catalog rows. Credit is "First Rungs, founding maintainer (drafted with AI)".
7. **Icon.** `icons/makeup-and-costume.svg` was already in the repository, and `brand/ICON-MAP.csv` has `makeup-and-costume,makeup-and-costume`.
   - **Style:** viewBox 0 0 48 48, ink `#14181F` at 2.25, round caps and joins, `fill="none"`, `<title>Makeup and Costume</title>`.
   - **Picture:** a face with a smile, one green idea (a star painted around the eye) and a brush at opacity .55. Three shapes and no text.
   - **Rendered:** at 64 and 24 px beside Cosmetology, Cosplay, Technical Theater, Esthetics and Nail Technology and Fashion Design. It reads. Its face is the nearest to Esthetics' face, but the star and brush tell them apart.
8. **Catalog and coverage.**
   - **CIP:** "50;12" was a stub. 50.0510 (Costume Design) and 12.0406 (Make-Up Artist/Specialist) are the CIP 2020 codes that `cip-coverage.csv` already mapped to this ladder, and both rows now name it as the live ladder. 50.0599 and 12.0411 (permanent makeup) are correctly left alone.
   - **Apprenticeship:** RAPIDS 0494 Wardrobe Supervisor (39-3092.00) moves from planned to covered, direct, with the note "wardrobe supervisor at rung 80". That matches rung 80's text and the catalog row's "y: Wardrobe Supervisor (RAPIDS 0494)".
   - **Other coverage:** SOC (2 rows), ESCO (8 rows: 6 direct, plus body artist and mask maker as partial with honest notes) and HECoS (2 rows) are consistent with the rungs.
   - **New rows:** field-interests (ARC) and field-riasec are added and the field-traits row is replaced. All six careers exist in `catalog/careers.csv`. The breadth row already existed.
   - **Line endings:** the five changed coverage files are CRLF, and their carriage-return counts still equal their line counts, as on main. The catalog files stay LF.
9. **Neighbour patch bumps.** Each bump changes only the version, one scope sentence and a CHANGELOG entry. Cosplay also adds `counts_toward` makeup-and-costume rung 20 and `feeds`. No rung file changed, so no can-do or ID changed. Rung 20 here lists Cosplay's top rung as a prerequisite, and its five can-dos restate Cosplay's, so the counts-toward claim holds.

## Fixes made

1. **ST0783 link.** In `ladder.yaml` (credential and source) and `rungs/060.md` (credential and way to learn), `st0783-v1-1` now reads `st0783-v2-0`, the current version. Version 1.1's page says it is not the latest, and its log shows 1.1 closed to new starts on 9 Dec 2026. The source's `used_for` and the dossier now say so. The standard's content is unchanged (2.0 revised the assessment plan only), so no claim changed.

## Follow-ups (not blocking a Draft)

1. **Expert placement questions** (also in the dossier): one ladder or two (split at 60); Level 3 apprenticeships at 60 against 70; the makeup side's rung 100 marker (no master's in makeup design was found).
2. **Wording in 40-hands-1's gate.** It is titled "makeup and hair on another person", but the can-do covers makeup only. Hair on others first appears at 50 (pin curls and wig preps). A maintainer could trim "and hair" at the next patch, or add a hair can-do at 40.
3. **50-head-1** asks about "their state's cosmetology rules", which assumes the United States. A minor version could say "their state's or country's rules".
4. **60-hands-3** is an applying gate whose `why` only points to the rung 50 gates. That is acceptable, because the can-do does the risky thing, but a maintainer could add one concrete limit to it, as the 80-hands-2 entry does.
5. **The icon** shows only the makeup half of the field. A later icon batch could consider a costume cue.
6. `gaps.csv`, `GAPS.md`, `isco-coverage.csv` and the README totals still show this field as planned until they are next regenerated. QUEUE C41 is still marked claimed (`[~]`) until the PR lands.

## Not verified

- **Not fetched:** the UAL BA pages (the drafter notes they refuse automated requests), NYU Tisch, the National Careers Service profiles, the FDA, UCOP, Ontario, Actsafe, OSHA and Cornell LII pages, USITT, Local 798, Seamly2D, the Costume Society of America, Open Library and Illinois 4-H.
- **Claims resting on the drafter's read:** the guidance in the gate texts attributed to UCOP, Ontario and Actsafe, and Local 706's thirty-days stage route.
- **ST0783's Level 3** is not shown in the fetched page text (rendered by script).
- **Scouting America** pages were not requested; earlier reviews found that they refuse automated requests.

## Ready to merge

Yes, as a Draft, once the `checks` run passes. The five held gates ratify with the ladder and do not block a Draft.

## Web use

No web searches and no WebFetch. Ten curl GETs with a browser user agent: the nine cited pages above plus ST0783 v2.0 to confirm the fix. No bot blocks were met.
