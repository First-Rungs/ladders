# Upholstery: source dossier (1.0.0)

Drafted 24 Dec 2026 by the Ladder Factory (drafted with AI; status draft until Independent Review and review by people in the field, ideally a master upholsterer who works in both traditional and modern methods, a soft furnishings workroom owner, an automotive or marine trim upholsterer and a 4-H, school or adult-class upholstery teacher). Queue item C42; coverage gap rank 15 in `catalog/coverage/GAPS.md` (score 15: 1 O*NET, 6 ESCO and 5 apprenticeship or trade titles with no live field ladder).

**Kind and size.** One authored field ladder (Trades & making), id `upholstery` (existing catalog row, priority 3; plain id because no skill ladder holds the name). Rungs 0 to 100 by tens, eleven in all, 50 can-dos. No finer rung was needed: the first staple gun (20), the first workshop machines and adhesives (40), the first paid work and customer visits (50), the first site, vehicle and boat work (60) and the first historic restoration (80) each fall on a ten and each carries its own gate.

## Scope decisions

- **One ladder, three paths from rung 60.** The trade's training splits three ways: furniture upholstery (England's ST0656 has Modern and Traditional options; France's CAP tapissier en siège), soft furnishings (France's CAP tapissier en décor; the window decoration in the German Raumausstatter master project) and vehicle trim (Germany's Sattler apprenticeship has a vehicle saddlery branch; RAPIDS 0639 Automobile Upholsterer; marine fabricators). Rungs 0 to 50 cover all three, because home projects, classes and first shop jobs do. From rung 60 the main hands can-dos name each path with an example, as Leatherwork does from 70 and Makeup and Costume from 60. The ESCO marine, railway car and motor vehicle upholsterer titles sit in the trim path.
- **Traditional and modern both run through the furniture path.** Rung 30 asks the learner to explain both; rung 40 builds a sprung or foam seat; rung 70 asks for either a traditional sprung piece with stitched edges or a modern piece from frame to cover; rung 100's master piece joins both, following the German master project.
- **Sewing Basics counts toward rung 20.** Rung 20's cushion-cover can-do restates Machine Basics, and its gate is Sewing Basics' machine and iron gate word for word; rung 20 lists Machine Basics as a prerequisite beside rung 10. Sewing Basics moves to 1.0.2 (`counts_toward` and `feeds` gain this ladder; scope sentence). Its garment and alteration rungs go beyond what this ladder needs, which the scope says.
- **Tailoring and Sewing** already named this ladder for furniture covers and lists it in `feeds`; no change.
- **Neighbour scope sentences.** Leatherwork (1.0.1) said Upholstery was "in the catalog"; Textile and Apparel Manufacturing (1.0.2) said upholstery had "its own catalog row"; Cabinetmaking and Furniture (1.0.2) did not mention it and now names it for upholstering seats and sofas, with `feeds: [upholstery]`. Each is a patch bump with no can-do changed.
- `builds_on`: sewing-basics, tailoring-and-sewing. `feeds`: interior-design.
- **Out of scope:** frame joinery and furniture finishing (Cabinetmaking and Furniture), carpets and floor coverings (Flooring, Insulation and Building Envelope; the German Raumausstatter also lays floors, which this ladder leaves out), design schemes (Interior Design), factory foam and textile production (Textile and Apparel Manufacturing), marine canvas beyond what a trim upholsterer makes.

## How 100 was anchored

- **Raumausstattermeister.** The 2024 master's regulation (RaumausMstrV 2024, § 4, opened with the fetch tool; gesetze-im-internet.de resets automated curl connections): the master project is a simulated customer order, planned, carried out, checked and documented over seven working days; among its tasks are an upholstered seat with seat, back and arms using classic upholstery and springing together with modern methods, a multi-part window decoration and a sun-protection system, with a costing and a follow-up calculation. Parts III and IV add business, law and trainer examinations. The BIBB master profile (loads) is cited. Rung 100's head-1 and hands-1 follow the project's shape (advise, plan, cost, make, document, defend) in First Rungs' own words.
- **Vehicle trim.** The German Sattler- und Feintäschnermeister (already cited by Leatherwork) is the master route for the vehicle saddlery branch.
- **United Kingdom.** The Worshipful Company of Upholders' Master Certificate Scheme, run with City & Guilds (read): Craftsman (Level 3 or AMUSF Stage 3 enrolment, or three years in the trade, with distinction-level Level 2 work), Journeyman (Level 3 or AMUSF Stage 3 at distinction, a portfolio and normally five years' employment after training) and Master (Level 4 or senior roles, normally fifteen years since qualifying, a portfolio and evidence of teaching). Placed at 70, 80 and 100 in skill, each note saying the time it asks for means many reach it later.
- **Rung 100's five can-dos:** a master piece planned and costed (head-1), running the workshop as a business (head-2), making and defending the master piece (hands-1), leading a historic restoration (hands-2), and training apprentices in a workshop where anyone may stop unsafe work (heart-1).

## How 50 and 0 were anchored

- **50, the first job.** O*NET 51-6093.00 (read by direct request: Job Zone 1 to 2; reported titles include upholsterer, trimmer, upholstery cutter and stapler; apprenticeship titles Upholsterer, Furniture Upholsterer, Automobile Upholsterer, Upholsterer Inside) and England's National Careers Service upholsterer profile (loads). The roles are upholstery shop assistant, trainee upholsterer and soft furnishings workroom assistant. Youth-labor rules are named as on Leatherwork's rung 50.
- **0.** "Before the first covered cushion", naming rung 10's first achievement (a cushion cover sewn by hand).

## How the other rungs were anchored

- **10 to 30:** Sewing Basics and the Wisconsin 4-H Sewing project (beginner level at 20, machine part only); the Oregon State College booklet *Re-upholstering a Chair at Home* (1950, Michigan State University Extension archive copy, read for the order of layers and stripping, never copied) and *The Woodwright's Shop* episode on upholstering a seat (PBS). Rung 30 adds fire rules: the US federal flammability standard for upholstered furniture (16 CFR part 1640, eCFR) and the UK Furniture and Furnishings (Fire) (Safety) Regulations 1988 (legislation.gov.uk). No youth upholstery merit badge or 4-H upholstery project was found, so no youth credential is placed at 30.
- **40:** a training workshop (school, college, adult class, pre-apprenticeship). City & Guilds 5780 page (read): the Level 1 Certificate in Furniture Making and Furnishings has an optional upholstery finishing unit (registration to 31 Aug 2027), placed at 40 as a loose match.
- **60:** the apprentice. England's Furniture manufacturer standard (ST0203, read with curl; its Modern upholsterer option is open for new starts, its foam convertor option retired); Germany's two-year Polster- und Dekorationsnäher (BIBB regulation summary, read: two years); France's CAP tapissier en siège and en décor (ONISEP, load); Québec's DEP Rembourrage artisanal (Inforoute FPT, read: 1,350 hours; new and used furniture and vehicle seats).
- **70:** the qualified upholsterer. England's Advanced upholsterer (ST0656, read: Level 3, typically 24 months, Modern and Traditional options; frames, fillings, suspensions, flammability and British Standards, estimating, leading teams; Skills England is consulting until 25 Jan 2027 on whether to retire it for new starts, which the crosswalk note says); the German Raumausstatter journeyman's examination (BIBB profile, read: 36 months, including upholstery and decoration); the Sattler vehicle branch; RAPIDS 0097 and 0639 (no term confirmed from a source that opened; "few programs run today" as on Leatherwork); City & Guilds Level 3 Diploma in Furnishings, Traditional or Modern Upholstery (last registration 31 Aug 2026, last certification 31 Aug 2029, so already closed to new registrations; Independent Review corrected the crosswalk note); Upholders' Craftsman. The automation check sits here (70 head-2).
- **80:** commissions, contract work and restoration. Contract and transport fire standards (16 CFR 1640, 14 CFR 25.853 for aircraft cabins); restoration that keeps original work, following the Colonial Williamsburg upholstery conservation approach described by Graves and Howlett (Chipstone, loads) and the MFA Boston conservation project page (loads). Upholders' Journeyman; IFAI's Master Fabric Craftsman for marine trim (requirements read in a 2011 Specialty Fabrics Review article; the Marine Fabricators Association's page, read, says it is developing a new certification program, which the note says).
- **90:** leading a workshop's work, prototyping, choosing machines and materials (second automation can-do, 90 head-2).

## First job (workforce_entry)

Rung 50, roles "upholstery shop assistant", "trainee upholsterer" and "soft furnishings workroom assistant", method job-data (O*NET 51-6093.00, National Careers Service, 29 CFR 570.33). The BLS Occupational Outlook Handbook was not opened (it refuses automated requests in earlier runs).

## Calibration

- **Leatherwork:** first job at 50, journey level at 70, master at 100 on both; the German Sattler master at 100 on both; this ladder's workshop gate is modelled on Leatherwork's rung 60 gate but placed at 40, because upholstery classes put learners on pneumatic staplers and foam cutters before an apprenticeship, as Leatherwork's rung 40 does with program machines.
- **Tailoring and Sewing:** industrial machines at 50 there and 40 here (a class with a walking-foot machine before the first job), with its gate reused word for word. Its first job is at 60 (apprentice tailor); here at 50, because O*NET puts upholsterers in Job Zone 1 to 2 and shops hire assistants to strip and prepare work.
- **Cabinetmaking and Furniture:** frame repair here stops at re-gluing and preparing frames; joinery stays there.
- `npm test` (which includes the calibration tests) was run; see the PR for its result.

## Automation check

Computer-controlled foam and fabric cutters, pattern scanning, pattern software and factory stapling lines now do much of the routine cutting and fixing in furniture factories and trim plants. The can-dos ask the learner to judge machine-cut parts and software patterns against the real frame and fabric and to say when hand drafting serves better (70 head-2), and to decide which machines, materials and software a workshop should adopt (90 head-2). Stripping, fitting, hand springing, stitched edges, restoration and on-site fitting are hands-on work no tool does routinely.

## Who masters this field

From `catalog/field-traits.csv` (O*NET 31.0, values 30.2; `tools/field-riasec.mjs` and `tools/who-masters.mjs` were run and only this ladder's rows kept, because a full rerun rewrites many other rows). Six careers: Upholsterers (51-6093.00, added to `catalog/careers.csv`; it was already in `career-traits.csv` from the catalog row, and `career-interests.csv` gains its row), Tailors, Dressmakers, and Custom Sewers, Furniture Finishers, Cabinetmakers and Bench Carpenters, Interior Designers, and Sewing Machine Operators. The old one-career traits row is replaced. Strongest styles: attention to detail, dependability, cautiousness, perseverance, achievement orientation, innovation; distinctive: innovation (+0.15) and attention to detail (+0.12). Interests R 6.27, C 3.35, A 3.27 (code RCA). Habits chosen: trying new ways, attention to detail, following through, thinking before acting, sticking with hard problems.

## Safety

- **New or adapted, held for Jordan (5):**
  1. `upholstery-20-hands-1`, stripping and re-covering a seat at home or in a club: new (hand staple gun, magnetic tack hammer, staple and tack lifting with eye protection, adult check of second-hand furniture for insects, mould and damp, no sanding of frames that may carry lead paint, foam cut by the adult, no powered tools below 40). Applied at 30-hands-1 and 30-hands-2. Option (c) in FOR-JORDAN offers it as a parent note instead; kept as a gate because stripping old furniture adds flying staples, dust and possible lead paint.
  2. `upholstery-40-hands-1`, workshop machines and materials: new, modelled on the Leatherwork rung 60 and Flooring rung 40 gates (pneumatic and electric staplers, compressors, foam knives, foam bandsaws and hot-wire cutters, computer-controlled cutters run by trained staff, adhesives under hazard communication, dust, lifting, youth-labor rules). Applied at 60, 70, 80, 90 and 100 hands-1.
  3. `upholstery-50-hands-2`, customer visits: adapted from the Interior Design rung 50 client gate (named upholsterer, never alone with a customer while a minor, customer data kept in the employer's systems, two-person carries, no ladders, drilling, vehicles or boats until gate 4).
  4. `upholstery-60-hands-2`, fitting on site and work on vehicles, boats and aircraft: new (stepladders, cable detection before drilling, airbag-equipped seats only by or under a trained technician by the maker's procedure and airbag parts never cut, sewn, glued or stapled through, buoyancy aids and a second person afloat, approved access to boats on the hard, aircraft only in an approved repair station). The airbag rule follows the vehicle makers' disable procedures (an I-CAR RTS example page is cited). Applied at 70-hands-2 with a narrowing sentence.
  5. `upholstery-80-hands-2`, old and historic upholstery: adapted from the Leatherwork rung 80 old leather gate (held in Leatherwork's item); asbestos rule worded generally because no source read names a specific upholstery material. Applied at 100-hands-2.
- **Reused word for word (4 gates),** each with a closing sentence that names its source and narrows it: 20-hands-2 (Sewing Basics rung 3 machine and iron gate), 40-hands-2 (Tailoring and Sewing rung 50 industrial machine gate), 50-hands-1 (approved Leather and Footwear Production rung 50 first-job gate) and 100-heart-1 (Technical Theater rung 100 stop-work gate).
- **New parent note (1):** 30-heart-1 (selling upholstered pieces: fire and labelling rules).
- **Decided not to gate:** hand sewing and fabric shears at 10 (ordinary household risk); head and heart can-dos that only explain hazards or describe conduct (40-head-2, 50-head-2, the heart can-dos); template-taking with shears (60-hands-3); planning and design can-dos at 80 to 100.
- Every rung from 40 up with a gate closes its Safety section with a sentence that nothing is legal advice and that fire, labelling and youth-labor rules differ by place.

## Icon

`icons/upholstery.svg` already exists and `brand/ICON-MAP.csv` maps `upholstery,upholstery`: a sofa outline with two legs, and a green dashed stitch line across the seat (the one accent), 48 by 48 viewBox, ink stroke 2.25, round caps and joins, `<title>` "Upholstery". It meets brand/ICONS.md (one green idea, three shapes, no text or brand marks) and is not confusable with the Interior Design or Cabinetmaking icons. The ladder sets `icon: upholstery`. Nothing redrawn.

## Catalog and coverage

- `catalog/catalog.csv`: apprenticeship column adds Furniture Upholsterer (0213) and Automobile Upholsterer (0639) beside 0097; youth programs "4-H Sewing"; notes filled in. CIP 48.0303 unchanged.
- `catalog/field-interests.csv`: new row, RCA, six careers. `catalog/field-riasec.csv` new row, `catalog/field-traits.csv` row replaced, `catalog/career-interests.csv` and `catalog/careers.csv` gain 51-6093.00.
- `soc-coverage.csv`: 51-6093.00 planned → covered (direct). `esco-coverage.csv`: upholsterer, furniture upholsterer, motor vehicle upholsterer, marine upholsterer and railway car upholsterer → covered (direct); mattress maker → covered (partial; factory lines stay with Textile and Apparel Manufacturing). `apprenticeship-coverage.csv`: 0097, 0213, 0606 and 0639 → covered (direct). `trade-schools-coverage.csv`: Upholstery → covered. `cip-coverage.csv`: 48.0303 now has this ladder as its live ladder (48.0304, 48.0399 and 19.0605 left as they were). `isco-coverage.csv` (7534 Upholsterers and related workers), `gaps.csv` and `GAPS.md` left for the coverage refresh, as previous ladder PRs did.

## Credentials considered and not placed

- **AMUSF (Association of Master Upholsterers and Soft Furnishers) grades and stages:** named through the Upholders' Master Certificate page, which cites AMUSF Stages 2 and 3. No official AMUSF site was confirmed: amusf.com is an unrelated marine underwriters' society, and amusf.org returned 403. Not linked.
- **Guild of Traditional Upholsterers:** no official page found in the searches; not placed.
- **Australian Certificate III in upholstery (MSF30722 and related):** training.gov.au returned 503; not placed.
- **Red Seal:** no upholstery trade. **WorldSkills, SkillsUSA, NCCER:** no upholstery contest or curriculum found; not placed.
- **Meilleur Ouvrier de France (tapissier):** named beyond 100 in the scope, not linked.
- **City & Guilds Level 3 Diploma in Furnishings:** placed at 70 with a note that it closed to new registrations on 31 Aug 2026 (certification continues to 31 Aug 2029).

## Sources opened this run

Read: Skills England ST0656 (fetch) and ST0203 (curl text); RaumausMstrV 2024 contents and § 4 (fetch); Worshipful Company of Upholders Master Certificate Scheme (fetch); City & Guilds 5780 (fetch); Specialty Fabrics Review 2011 on IFAI certification (fetch); Marine Fabricators Association certification page (fetch); O*NET 51-6093.00 (curl text: job zone, titles, apprenticeship titles); BIBB Raumausstatter profile and Polster- und Dekorationsnäher summary (curl text); Inforoute FPT DEP 5080 (curl text); MSU Extension archive booklets e302 and e952 (first pages). Checked for loading (200): National Careers Service, ONISEP CAP en siège, en décor and trade profile, Québec trade profile 6345, legislation.gov.uk 1988/1324, eCFR 16 CFR 1640, 14 CFR 25.853 and 29 CFR 570.33, I-CAR RTS, apprenticeship.gov, Wisconsin 4-H, OSHA hazard communication, PBS Woodwright's Shop, Sailrite video page, FIRA YouTube channel, This Old House, Chipstone, MFA Boston, Icon, American Institute for Conservation, Upholders trade and soft furnishings pages, BIBB master profile and Sattler master profile, Open Library searches for the five books. Could not open or refused automated requests: gesetze-im-internet.de (connection reset to curl; § 4 opened through the fetch tool; the SaAusbV and SattlFeintMstrV links are the ones Leatherwork already cites), CPSC's upholstered furniture FAQ (403; eCFR cited instead), Colonial Williamsburg pages (403; the Chipstone article on its upholstery conservation cited instead), the V&A blog (202 bot challenge; not used), findapprenticeshiptraining (403), training.gov.au (503), amusf.org (403), the Massachusetts apprenticeable occupations list (403), and amusf.com (the fetch tool's permission prompt timed out; curl showed it is an unrelated site).

Web use this run: 16 searches and 9 fetches (one blocked); link checks by curl not counted.

## Open questions for review

- Should soft furnishings be a separate field ladder, splitting at rung 60, or stay a path here?
- Is England's Level 2 Furniture manufacturer (Modern upholsterer) right at 60 beside two-year qualifications, and ST0656 at 70?
- Is the home staple-gun gate right as a gate (option (c) would make it a note)?
- Should minors handle airbag-equipped seats at all (option (b))?
- Which credential best marks rung 100 outside Germany (the Upholders' Master certificate asks for many years)?
- Should Interior Design list this ladder in `builds_on` in a consolidation pass?
