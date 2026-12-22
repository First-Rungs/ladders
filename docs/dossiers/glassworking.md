# Glassworking: source dossier (1.0.0)

Drafted 22 Dec 2026 by the Ladder Factory (drafted with AI; status draft until Independent Review and a studio glassblower, a scientific glassblower and a stained glass craftsperson review it). Queue item C32; coverage gap rank 5 in `catalog/coverage/GAPS.md` (1 O*NET, 7 ESCO and 8 apprenticeship titles with no live field ladder).

**Kind and size.** One authored field ladder (Trades & making), id `glassworking` (existing catalog row, priority 3). Rungs 0 to 100 by tens plus 35 and 45, thirteen in all, 66 can-dos. Rung 35 is a finer rung because the first hot glass (a torch and a glassblowing class) needs its own gate after home and bench work; rung 45 because gathering from the furnace yourself, lighting a bench torch and handling lead came are the largest safety steps before a first job, as Collision Repair uses 35 and 45.

## Scope decisions

- **Three paths from rung 60.** Hot glass (furnace blowing and hot sculpting), flameworking and scientific glass (torch, glass lathe, apparatus), and flat glass (kilnforming, cold working and stained glass). They follow the main training routes found: MFA and BFA glass programs on the studio side, Salem Community College's scientific glass degree and the German Glasapparatebauer trade on the scientific side, and England's stained glass craftsperson standard and the German Glasveredler trade on the flat side. Below 60 every learner touches all of them; from 60 one hands can-do names the three, and the mentor checks the path practised, as on Collision Repair, Roofing and Masonry. The paths meet at 100 in a master's piece.
- **Glazing** keeps installing glass in buildings and vehicles; its scope already names this ladder for blowing, fusing, lampworking and stained glass design. Installing a stained glass window on site is done with a glazing crew under Glazing's gates (named in the rung 60 gate). Not changed.
- **Glass and Ceramics Production** keeps plant manufacture; its scope already names this ladder for craft glassblowing and lists it in `builds_on`. ESCO's glass forming machine operator now lists that ladder first. Not changed.
- **Ceramics, Sculpture, Jewelry Making** already name this ladder for glass. Their kiln, dust and torch gates are reused here. Not changed.
- **Beading** strings glass beads and leaves lampworking out of scope; it was considered for `counts_toward` and rejected: it makes no glass, so it meets no whole rung here. It is listed in `builds_on`. No skill ladder for glass exists yet; a stained glass or flameworking skill ladder would be a natural one to count toward rungs 20 to 35.
- **Optical lens work** belongs to Dental and Optical Technology and (catalogued) Photonics and Optics; **museum conservation of glass** is named and climbed only as far as studio repair and restoration.

## How 100 was anchored

There is no U.S. license or master title for glassworkers, and the American Scientific Glassblowers Society (read: founded 1952, about 650 members; symposium, the journal Fusion, a junior member training program and a mentor program) gives no individual credential. The top follows three models:

- **The German master examination in glass apparatus making (GlAppMstrV, 1990, amended 2022; sections 1 to 5 read in German).** The trade covers designing, making and repairing glass instruments and apparatus and making utility and art objects; its profile lists hot forming, stress control, cold working, glass-to-metal and glass-to-ceramic seals, ground joints and valves, vacuum technology, calibration and drawing. The master's piece is two complex apparatus from a list of ten (a diffusion pump, a bubble-cap distillation column with a vacuum jacket, a Soxhlet apparatus, a heat exchanger and others), with sketches and a cost estimate approved first; a work sample of two smaller items (stopcocks, flasks, a glass-to-metal joint); and written theory in technical maths, drawing, trade technology, materials and costing. Parts III and IV are the general business and training parts.
- **The German Glasveredler trade (GlasVMstrV, section 1 read).** Edge and surface finishing, grinding, engraving, sandblasting, acid etching, glass painting and firing, bending and fusing, mirrors and glazing.
- **The MFA in glass (RISD page read).** Two years, ending with a thesis committee, a written thesis and an independent exhibition; hot glass, casting, mouldmaking and coldworking.

Rung 100's six can-dos follow this in First Rungs' words: plan and justify the master's piece or thesis (head-1), defend it in critique or interview (head-2), run the studio as a business (head-3), the master's piece on the learner's path (hands-1), faults others could not solve (hands-2) and training others to journey level (heart-1). The Stained Glass Association of America's Accredited Professional Membership (page read: its highest recognition, by peer review of craft, ethics and business) recognises studios, not people, and is placed at 100 with that note.

## How the other rungs were anchored

- **90:** leading a hot shop, scientific glass shop or studio; developing techniques; judging new tools. From the master regulation's costing and business parts and general knowledge of studio and university glass shops.
- **80:** England's Level 4 stained glass craftsperson standard (ST0912; page read: 36 months, 626 minimum training hours, design, cutting, painting, leading, conservation and site fitting; under revision for May 2027), the German Glasapparatebauer journeyman examination (GlasappAusbV 2023 read: three years, borosilicate, quartz or soft glass, the examination centred on making apparatus), and completed RAPIDS 0219 or 0768 apprenticeships (term not read).
- **70:** a BFA in glass (RISD and Alfred pages checked for loading only).
- **60:** Salem Community College's AAS in Scientific Glass Technology (page read: four semesters, drawing by hand and computer, apparatus to specification) and its Glass Art program (not read in detail).
- **50:** entry to paid work (below).
- **45, 40, 35:** studio classes and teen programs. Pittsburgh Glass Center (page read) runs a Teen Boot Camp in glassblowing, flameworking, kilnforming and coldworking and teens-only workshops; UrbanGlass lists high school and youth classes. **30 to 0:** home, family classes and makerspaces.

## Apprenticeship

The catalog says "y: Glass Blower (RAPIDS 0219)". The national RAPIDS listing was not opened. `apprenticeship-coverage.csv` now marks covered 0219 Glass Blower and 0768 Glass Blower, Lab Apparatus (completion at 80), 0218 Glass Bender, 0243 Glass-Blowing-Lathe Operator, 0178 Engraver (Glass Products), 0222 Glazier, Stained Glass and 0382 Stained Glass Artist (direct), and 0100 Decorator (Glass Manufacturing) in part.

## First job (workforce_entry)

Rung 50, method `job-data`: studio assistant in a glass studio, apprentice scientific glassblower, stained glass apprentice. O*NET (read by curl) puts 51-9195.04 in job zone 1-2 (high school diploma or less; little or no experience, up to a year). The English and German apprenticeships begin with first-year work under a skilled maker. Rung 50 holds what such a hire needs: how work moves through the shop, reading a drawing, assisting and making simple pieces to a sample. Collision Repair and Glazing place their first jobs at 50; Jewelry Making places its first bench job at 60 and Ceramics its studio assistant at 70 (corrected by Independent Review, 22 Dec 2026).

## Calibration

- **Ceramics:** kiln run by an adult while a minor, wheel and dust gate at 25, emerging potter and first job at 70, master at 100. Glass kilns follow the same rules here (20 and 30); hot glass needs a studio, so its first rung (35) sits higher than the potter's wheel.
- **Jewelry Making:** torch gate at 25, casting at 50, entry-level bench jeweler at 60. The bench torch here starts at 35 in a studio class, one step later, because glass at the torch is larger and hotter work than soldering.
- **Collision Repair and Glazing:** first job at 50; completed apprenticeships at 80 (Glazing puts its completed apprenticeship at 70; this ladder follows the newer Collision Repair placement at 80, since ST0912 is Level 4 and the German journeyman examination sits at 80 on Collision Repair).

## Automation check

`catalog/automation-exposure.csv` rates 51-9195.04 "some" (robots). Machines press, blow and draw most container, flat and tube glass, CNC glass lathes and waterjet cutters are common in shops, and kiln controllers run programs (general knowledge; no source read). The can-dos ask for direction and judgment of that work: 60-head-2 corrects drawings and machine-cut parts by hand; 60-hands-2 judges pieces with a polariscope and gauges; 90-head-1 tests CNC lathes, waterjet cutters, programmable kilns, printed moulds and AI design aids against hand work.

## Who masters this field

New `field-interests.csv` row, code RAC from the profile (R 6.08, A 3.98, C 3.43): Glass Blowers, Molders, Benders, and Finishers; Craft Artists; Etchers and Engravers (added to `careers.csv`, with its row in `career-interests.csv` and `career-traits.csv`); Painting, Coating, and Decorating Workers; Glaziers (stained glass glaziers, RAPIDS 0222); Fine Artists. Strongest: Attention to Detail (2.15), Dependability (1.64), Innovation (1.23), Perseverance (1.21), Achievement Orientation (1.21), Cautiousness (1.08). Most distinctive: Innovation (+0.46). Work values: Independence, Achievement, Support. `tools/who-masters.mjs` and `tools/field-riasec.mjs` were run; every row they rewrote for other fields and careers was put back as on main, so only this field's rows and the new career changed.

## Safety

Eight new or adapted gates on eight can-dos, held for Jordan in `ops/FOR-JORDAN.md`, and nine more can-dos that apply them (30-hands-2 applies the reused Ceramics kiln gate); four entries reuse existing gate wording word for word with a closing passage (Glazing rung 10 cutting, itself held; Ceramics rung 25 kiln; Jewelry Making rung 25 torch; Ceramics rung 80 kiln repair); three parent notes (new at 0 and 10, the Ceramics rung 60 teaching note at 70).

- **Read:** 29 CFR 570.33 and 570.65 were checked for loading only; the younger-teen manufacturing limit and Order 14 are stated from the regulations' titles and the ratified gates that cite them.
- **Named, not read this run:** OSHA's lead standard (29 CFR 1910.1025) and silica standard (29 CFR 1910.1053). The lines on lead dust brought home, patina chemicals, cadmium and selenium colours, quartz light, hydrogen and oxygen at the lathe, flashback arrestors, hydrofluoric acid and calcium gluconate, and sandblasting grit rest on common studio and lab-safety knowledge and should be checked first by a studio glass technician, a scientific glassblower and an industrial hygienist.
- **Choices beyond the law:** while a minor, no hot glass at home and no lead came at home; no gathering below 45; furnace running, the glass lathe, quartz, hydrofluoric acid and toxic colours from 60 for adults and registered apprentices only.

## Icon

Reused: `icons/glassworking.svg`, already in `brand/ICON-MAP.csv` (a goblet beside a green flame; Brand batch 6). `ladder.yaml` names it with `icon: glassworking`.

## Catalog and coverage

- `catalog.csv`: the row's notes column dates the draft and names the paths and anchors. No codes changed (the CIP column still reads "50;48"; Catalog & Taxonomy may wish to give six-digit codes such as 50.0799 and 50.0201).
- `soc-coverage.csv`: 51-9195.04 covered, direct, with Glass and Ceramics Production beside it. `esco-coverage.csv`: glass engraver, glass polisher, glass-blower, glass painter, glass artist and glass beveller covered; glass forming machine operator covered by Glass and Ceramics Production with this ladder second. `hecos-coverage.csv`: 100724 glass crafts now leads here. `apprenticeship-coverage.csv`: as above.
- `careers.csv`, `career-interests.csv`, `career-traits.csv`: Etchers and Engravers (51-9194.00) added. `field-interests.csv`, `field-riasec.csv` and `field-traits.csv`: this field's rows. `gaps.csv`, `GAPS.md`, `docs/coverage/career-gaps.md` and the README totals were not regenerated, as in recent changes.

## Credentials considered and not placed

- **American Scientific Glassblowers Society:** no individual credential; linked as a way to learn at 60 to 90.
- **The German Glasmacher (hot glass) and Glasbläser training regulations:** found, not read.
- **Corning Museum of Glass Studio classes and residencies:** cmog.org refuses this environment (403), so only its YouTube channel is linked.
- **Glass Art Society:** glassart.org refuses this environment (403); not linked.
- **WorldSkills and SkillsUSA:** no glass contest found.
- **Scouting America:** no glass merit badge found.

## Sources opened this run

WebSearch 7; WebFetch 12 attempts (9 answered: the master and training regulations in glass apparatus making and two pages of the Glasveredler regulation, Salem, ASGS, Skills England, National Careers Service, RISD; one answer dropped by the reader and retried; 2 refused by the permission system: O*NET and the SGAA home page); page reads by curl 10 (O*NET twice, SGAA home and accreditation pages, Pittsburgh Glass Center twice, UrbanGlass and Penland link lists, two Open Library search pages), 13 Open Library search queries to confirm the books, and one batch of seven pages saved for the overlap check. Status checks of links are not counted.

Links: every address in the ladder was checked with curl on 22 Dec 2026; results are in the pull request. Linked after a status check only, not read: the ways to learn other than the pages named above, and the Open Library and Internet Archive books (found by search, not opened).

A six-word overlap check of the ladder and every rung page against the saved text of seven pages read found only titles, organisation names and addresses after one phrase from Salem's page was reworded.

## Open questions for review

- A studio glassblower: is gathering at 45 in a program right, or should the first gather alone wait for 50?
- A scientific glassblower: are the rung 60 and 70 apparatus fair for the AAS and a skilled worker, and is the GlAppMstrV master's piece the right model for 100?
- A stained glass craftsperson: should lead came wait for adults (option (b) in the held gate question), with copper foil and zinc came below?
- An industrial hygienist: the lead, patina, colour, quartz and hydrofluoric acid lines in gates (1), (5) and (7).
