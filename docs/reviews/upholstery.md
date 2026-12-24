# Review: Upholstery 1.0.0 (new field ladder)

Written by the Independent Review (did not write the draft), on branch `ladder/upholstery`, 24 Dec 2026. Queue item C42, catalog priority 3, coverage gap rank 15, Trades & making. Also covers the patch bumps to Sewing Basics 1.0.2 (now counts toward rung 20 here), Leatherwork 1.0.1, Textile and Apparel Manufacturing 1.0.2 and Cabinetmaking and Furniture 1.0.2 (scope sentences, `feeds` and `counts_toward` only).

**Verdict: PASS WITH FIXES** (two small objective fixes. (1) A crosswalk note was out of date: City & Guilds' Level 3 Diploma in Furnishings (5780-31) closed to new registrations on 31 Aug 2026, but the note said it "is closing". (2) The edited rows in five CRLF coverage files had lost their carriage returns, and these are restored. No can-do changed. The five new or adapted Safety Gates stay held for Jordan.)

## Checks

- `npm test`: 424 of 424 pass on the draft and again after the fixes.
- `npm run check`: all checks passed on the draft and after the fixes (685 ladders; 48 field ladders still have no first-job marker, not this one).
- `node site/build.mjs`: built 685 ladders and 5,598 rung pages, before and after the fixes. GitHub answered 401 to the request and adopt counts, so those were skipped.
- `node tools/internal-links.mjs`: 413,591 links on 8,872 pages, none broken (before and after the fixes).
- `node tools/outbound.mjs`: 9,572 files, no third-party requests.
- `node tools/page-weight.mjs`: all 8,872 pages are within their limits. The median page is 9.8 KB gzipped.
- **Links.** All 42 unique addresses in `ladder.yaml` and the rung files were requested with curl (GET, browser user agent, following redirects).
  - 39 answered 200. The Open Library search for *Automotive Upholstery Handbook* timed out at first and answered 200 on a retry.
  - The three gesetze-im-internet.de links did not connect from curl: RaumausMstrV 2024, SaAusbV 2005 and SattlFeintMstrV. The dossier notes that this site resets automated connections, and Leatherwork already cites the last two. RaumausMstrV § 4 was opened with the fetch tool (see point 1).
  - Every credential link was among the 42.

## Points checked hardest

1. **Calibration.** 100 is master-craftsperson level: a master upholsterer who runs a workshop.
   - **Rung 100 checked against its source.** I opened RaumausMstrV 2024 § 4 with the fetch tool. The master project matches a customer order and takes seven working days. Its tasks are planning with costing; an upholstered seat with seat, back and arm parts, using classic upholstery and springing plus modern methods; a multi-part window decoration; a sun or privacy protection system; and a follow-up calculation and documentation. It also includes flooring and wall work, which the scope rightly leaves to other ladders. Rung 100's head-1 and hands-1 follow this shape in First Rungs' own words.
   - **Steps are even:**
     - 0: before the first covered cushion
     - 10: a hand-sewn cushion cover
     - 20: a drop-in seat re-covered and a machine-sewn cushion (Sewing Basics)
     - 30: a seat built from the bare frame
     - 40: a workshop class (sprung seat, piped boxed cushion, industrial machines)
     - 50: first shop job
     - 60: apprentice in a chosen path
     - 70: journey level
     - 80: commissions, contract work and restoration, and training others
     - 90: leading a workshop's work and prototyping
     - 100: master piece, business and heritage restoration

     No leap stands out. 30 to 40 is the biggest step, from hand tools at home to industrial machines, and it has its own gate.
   - **Against neighbours.** The ladder mirrors Leatherwork, its closest neighbour: first job at 50, Level 2 and CAP at 60, journeyman examination, Level 3 and RAPIDS completion at 70, and the Sattler- und Feintäschnermeister at 100 on both. Tailoring and Sewing and Cabinetmaking and Furniture put a completed US registered apprenticeship at 80, while Leatherwork and this ladder put it at 70. That inconsistency was already in the standard and is not new here. It is noted as a follow-up.
   - **The drafter's flags:**
     - **England Level 2 (ST0203 Modern upholsterer) at 60.** Consistent with Leatherwork's Level 2 Saddlery at 60. Fine.
     - **First job at 50 against 60 on Tailoring and Sewing.** O*NET 51-6093.00 shows Job Zone 1-2 with "a few days to one year of on-the-job training", which I confirmed on the page. Shops hire assistants to strip and prepare work. Tailoring's first role is an apprentice tailor, which is a higher bar. 50 is plausible and matches Leatherwork and Cabinetmaking (both 50).
   - **Credentials checked against fetched pages:**
     - **City & Guilds 5780.** 5780-01 Level 1 has last registration 31 Aug 2027 (accurate). 5780-31 Level 3 Furnishings has last registration 31 Aug 2026 and last certification 31/08/2029. This led to fix 1.
     - **ST0656.** Advanced upholsterer, typical duration 24 months. The page says Skills England is considering retirement for new starts and asks for views by 25 Jan 2027. The note is accurate.
     - **ST0203.** The Modern Upholsterer option is open for new starts. The Foam Convertor and Upholstery Cushion Manufacturer option is retired. Accurate.
     - **Upholders' Master Certificate Scheme.**
       - Craftsman: enrolled on a Level 3/AMUSF Stage 3 course, or three years employed, with workmanship at Level 2 distinction.
       - Journeyman: Level 3/AMUSF Stage 3 at distinction or the equivalent of five years' training, plus normally five years' employment after training.
       - Master: Level 4 and/or senior roles with a minimum of 15 years since qualifying.

       All three notes are accurate and honest that many reach these later.
     - **Marine Fabricators Association.** The page says it is "developing a new Certification Program". Accurate.
     - **Inforoute FPT DEP 5080.** 1,350 hours; the content includes vehicles, boats and aircraft. Accurate.
     - **BIBB Raumausstatter profile:** loads.
     - **RAPIDS 0097/0639:** not separately verified. The apprenticeship.gov page loads.
2. **Can-dos.** There are 50. All start with "Can", and each has one mentor check. Every rung has 4 or 5 can-dos with head, hands and heart present (18 head, 21 hands, 11 heart).
   - Each is yes/no observable.
   - Heads are knowledge and judgment: layers of a seat, traditional against modern methods, fire labels, cutting plans, workshop hazards, pricing and quoting, refer-or-refuse, contract fire standards, planning and business.
   - Hands are doing.
   - Hearts are conduct: finishing and redoing, respecting the owner's choice, acting on a judge's comment, a safe bench for others, keeping promised dates, records and owning mistakes, honesty with customers and refusing unsafe requests, training juniors, partnership, and a workshop where anyone may stop work.
   - **Wording.** No ages, percentages, points, "kid"/"kids", hype or fixed-gift words. Rung 0 is "Before the first covered cushion", which names rung 10's first achievement. Rung 100 is "Master upholsterer leading a workshop" (five words, no "master level"), which follows Leatherwork's accepted "Master saddler running a workshop".
   - **who_masters.** It matches the replaced field-traits row: attention to detail, dependability, cautiousness, perseverance and innovation (the distinctive styles are innovation and attention to detail). Every how-it-grows sentence matches the rung it names.
3. **Originality.** I ran a seven-word overlap scan of `ladder.yaml` and all eleven rung files against ten fetched source pages: Upholders, City & Guilds, ST0656, ST0203, MFA, Specialty Fabrics Review, Inforoute, BIBB, I-CAR and O*NET.
   - The only shared runs are names and titles: "Federal Institute for Vocational Education and Training", "Level 3 Diploma in Furnishings, Traditional Upholstery", "Level 1 Certificate in Furniture Making and Furnishings" and "Master Certificate Scheme, the Worshipful Company of Upholders".
   - Rung 100's summary of § 4 is a paraphrase of the project's structure, not a translation of its text.
4. **Automation check** (PACKET authoring order):
   - 70-head-2 judges parts from computer-controlled cutters and software patterns against the frame and fabric, and says when hand drafting serves better.
   - 90-head-2 decides which machines, scanning, software and materials a workshop adopts.
   - Stripping, hand springing, stitched edges, fitting on site and restoration are hands-on work.

   Passes.
5. **Safety.**
   - **Tiers.** There are 19 entries: 18 gates and 1 parent note.
     - 5 new or adapted gates: 20-hands-1, 40-hands-1, 50-hands-2, 60-hands-2 and 80-hands-2.
     - 9 applying gates: 30-hands-1 and 30-hands-2; 60, 70, 80, 90 and 100 hands-1; 70-hands-2; and 100-hands-2.
     - 4 reused gates: 20-hands-2, 40-hands-2, 50-hands-1 and 100-heart-1.
     - 1 note: 30-heart-1, selling pieces under fire and labelling rules.

     These counts match the dossier, the CHANGELOG and FOR-JORDAN. Every gate sits on a hands can-do that does the risky thing (staple guns, tacks and old furniture; industrial machines, foam cutters and adhesives; customer visits; ladders, drills, vehicles, boats and aircraft; old upholstery with mould, pests, lead or asbestos). The exception is 100-heart-1, the Technical Theater stop-work gate, which earlier ladders also reuse on a heart can-do. No head can-do that only explains a hazard is gated. The parent note is the right tier.
   - **Applying entries.** I checked each one by script. Each contains its base gate character for character, plus one closing sentence. 100-hands-2 has no closing sentence.
   - **Reused wording.** I checked each claimed reuse by script against the source rung files:
     - 20-hands-2 contains Sewing Basics `sewing-basics-3-heart-1` (ratified);
     - 40-hands-2 contains Tailoring and Sewing `tailoring-and-sewing-50-hands-1` (ratified);
     - 50-hands-1 contains Leather and Footwear Production `leather-and-footwear-50-hands-1` (approved by Jordan on 7 Dec 2026 per `ops/ratified/held-safety-gates-2026-12-06.csv`);
     - 100-heart-1 contains Technical Theater `technical-theater-100-heart-2`.

     All match character for character.
   - **Adapted gates.** These are genuinely derived from their sources and correctly called "adapted", not "word for word":
     - 50-hands-2 follows the structure of Interior Design's `interior-design-50-hands-3` client gate.
     - 80-hands-2 follows Leatherwork's `leatherwork-80-hands-2`, which is still held in Leatherwork's FOR-JORDAN item, as the new item says.
   - **Airbag wording** (drafter's flag), in 60-hands-2. Seats with airbags, belt tensioners or occupant sensors are disconnected and removed only by or under a trained technician, by the maker's procedure (battery disconnected and the stated waiting time kept). Airbag parts are never opened, cut, sewn, glued or stapled through. A cover over a seat airbag is made and fitted only as the maker specifies. This is sound and conservative. The cited I-CAR page is a vehicle-specific OEM restraints page (a 2025 Mini), which suits its "example" label.
   - **FOR-JORDAN.** `git diff ops/FOR-JORDAN.md` shows one added line and no earlier item touched. It is a concrete question with three options ((a) approve, (b) airbag seats adults only, (c) gate 1 as a note) and a recommendation, (a). I agree with (a). Gate 1 as a gate rather than a note is the cautious choice the PACKET asks for (flying staples, old stuffing, possible lead paint).
6. **Neutrality.** `grep -i patrol` finds nothing in the ladder, rungs, dossier or icon. Credit is "First Rungs, founding maintainer (drafted with AI)". `npm test` passes, including its neutrality checks.
7. **Icon.** `icons/upholstery.svg` was already in the repository, and `brand/ICON-MAP.csv` has `upholstery,upholstery`. The ladder sets `icon: upholstery`.
   - **Style:** viewBox 0 0 48 48, ink `#14181F` at 2.25, round caps and joins, `fill="none"`, `<title>Upholstery</title>`.
   - **Picture:** a sofa with legs and one green idea, a dashed stitch line across the seat. No text.
   - **Rendered:** at 64 and 24 px beside Interior Design, Cabinetmaking and Furniture, Tailoring and Sewing, Leathercraft and Textile and Apparel Manufacturing. It reads. Its green dashed stitching echoes Leathercraft's, but the sofa silhouette and the armchair-and-lamp of Interior Design tell them apart.
8. **Catalog and coverage.**
   - **Coverage rows:** SOC 51-6093.00, ESCO (5 direct, mattress maker partial), RAPIDS 0097, 0213, 0606 and 0639, trade schools and CIP 48.0303 all move to covered with notes that match the rungs.
   - **New rows:** field-interests (RCA) and field-riasec are added, and the field-traits row is replaced. All six careers exist in `catalog/careers.csv` (51-6093.00 added).
   - **AMUSF has no link** (drafter's flag). It is named only through the Upholders' page, which itself cites AMUSF stages. Not linking an unconfirmed site is correct.
9. **Neighbour patch bumps.** Each changes only the version, scope sentences, `feeds` or `counts_toward`, and a CHANGELOG entry. No rung file changed, so no can-do or ID changed.
   - Sewing Basics' counts-toward claim holds. Machine Basics covers machine parts, seams and a simple machine project, and Upholstery 20-hands-2 accepts an envelope-back cover as well as a zipped one.
   - Rung 20 lists `sewing-basics` `machine-basics` as a prerequisite, and `npm run check` accepts it.

## Fixes made

1. **City & Guilds Level 3 Diploma in Furnishings note** (`ladder.yaml`, credential crosswalk). It now says registration closed on 31 Aug 2026 and learners already registered can still be certified until 31 Aug 2029, instead of "it is closing to new learners". The City & Guilds page lists 5780-31's last registration as 31 Aug 2026, which has passed. The dossier's rung 70 line and its "credentials considered" line are updated to match.
2. **Line endings.** The edited rows in five CRLF coverage files had been written with LF only. Their carriage returns are restored, so each file's carriage-return count again equals its line count, as on main: `apprenticeship-coverage.csv`, `cip-coverage.csv`, `esco-coverage.csv`, `soc-coverage.csv` and `trade-schools-coverage.csv`. No content changed.

## Follow-ups (not blocking a Draft)

1. **Expert placement questions** (also in the dossier): soft furnishings as its own ladder; Level 2 at 60 and ST0656 at 70; a rung 100 marker outside Germany.
2. **Neighbour inconsistency (existing):** a completed US registered apprenticeship sits at 70 on Leatherwork and Upholstery but at 80 on Tailoring and Sewing and Cabinetmaking and Furniture. A calibration pass across the Trades & making craft ladders could settle one placement.
3. **70-hands-2's closing sentence** ("once the learner is an adult or the employer's training and youth-labor rules allow it") reads as if it could loosen the base gate's "While a minor, the learner works on site only with the supervising upholsterer present". It does not strictly contradict that rule: "beside" differs from "present". A maintainer could trim it to "once the learner is an adult" at the next patch, or Jordan could do so when ruling on gate 4.
4. **80-hands-2** drops Leatherwork's "handled as contaminated until a conservator or a test says otherwise" line for pieces with past pesticide treatment, while still naming the residues. A maintainer could add it back when the Leatherwork gate is ruled.
5. **ST0656** is under retirement consultation until 25 Jan 2027. If it is retired for new starts, its crosswalk note should say so.
6. The **lead paint line** in 20-hands-1 ("older than 1978") is a US date. A minor version could add the UK and EU equivalents or say "old painted frames".
7. `gaps.csv`, `GAPS.md`, `isco-coverage.csv` and the README totals still show this field as planned until they are next regenerated. QUEUE C42 says "independent review pending" until the PR updates it.

## Not verified

- **Not fetched for content:** the ONISEP CAP pages, the National Careers Service profile, BIBB's Polster- und Dekorationsnäher PDF and master profile, the SaAusbV and SattlFeintMstrV texts (the site refuses curl), the MSU archive booklets, Chipstone, MFA Boston, the eCFR and legislation.gov.uk texts, apprenticeship.gov's RAPIDS terms, and the Open Library books. All loaded except the gesetze-im-internet.de pages.
- **Claims resting on the drafter's read:** the 1950 booklet's use for rungs 0 to 30, the Graves and Howlett conservation approach, and the 2011 MFC requirements. That last article was fetched for the overlap scan, but its specifics were not compared line by line.

## Ready to merge

Yes, as a Draft, once the `checks` run passes. The five held gates ratify with the ladder and do not block a Draft.

## Web use

No web searches. One WebFetch (RaumausMstrV 2024 § 4). Curl: 42 link checks plus one retry, and 10 text fetches for the claim checks and the overlap scan. No bot blocks were met apart from gesetze-im-internet.de, as the dossier noted.
