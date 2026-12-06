# Gunsmithing: source dossier (1.0.0)

**Scope.** Gunsmithing as a precision trade in metal and wood, with its law and safety: measuring, hand tools, fitting, wood and metal finishing, mechanisms, the history and law of the trade, safe handling inside certified courses, machining practice, cleaning, inspection, diagnosis and repair, stockwork, refinishing, barrel and custom work, restoration, running a licensed shop and training others. The catalog row (wave three, `catalog/coverage/new-ladders.csv`) closes the ESCO occupation "gunsmith" and apprenticeship titles such as ordnance artificer and model maker (firearms); no O*NET or CIP codes are attached, so `who_masters` is written with `basis: {method: authored}`.

**Boundaries.** Shooting, marksmanship and range coaching belong to Shooting Sports and Archery (catalogued, Safety Gate field, not yet live on main or in any open pull request when this draft was written, so its ladder and Safety Gate could not be read; see open questions). General woodworking belongs to Carpentry and Cabinetmaking and Furniture, metal joining to Welding; there is no live machining ladder, so rung 40 carries just enough lathe and mill practice for the trade. `builds_on` lists carpentry, cabinetmaking-and-furniture and welding.

**What 100 means.** A master gunsmith who runs a licensed shop, builds and restores firearms to the highest standard, keeps the shop lawful (records, storage, inspections) and trains the gunsmiths who come next. There is no state master's licence in gunsmithing; the federal firearms licence is a business licence. As in Carpentry and Welding, master craftsperson is read as journey level (80) plus juried specialty work and teaching (90) plus running the shop and growing others (100). Juried professional membership of the American Custom Gunmakers Guild (work samples voted on by professional members, from the Gun Digest article) sits at 90 as a custom-work signal.

**Where credentials sit (labels only, proposals).**
- 35: Rifle Shooting merit badge (Scouting America; its shooting and cleaning steps are done with a certified NRA rifle instructor and range safety officer, and it includes local and state gun laws) and a 4-H Shooting Sports project year with a certified instructor.
- 50: NRA summer gunsmithing short courses at host colleges (Trinidad State College shown; Lassen, Montgomery, Murray State and others host them per search results, not opened).
- 60: manufacturer armorer courses; AGI Certified Professional Gunsmith (home study, so knowledge only).
- 70: an associate degree from an accredited gunsmithing school (Colorado School of Trades: Associate of Occupational Studies, ACCSC accredited, project bolt-action rifle, armorer courses and a coatings course). Black River Technical College's page says only about ten accredited gunsmithing programmes exist nationally, a handful of them NRA-endorsed.
- 80: federal firearms licence Type 01 (ATF: engaging in the business of engraving, customizing, refinishing or repairing firearms makes a person a gunsmith, which falls under "dealer", citing 18 U.S.C. 921(a)(11) and (21) and 27 CFR 478.11). Placed where a journey-level gunsmith would open a shop; it is not a skill credential.
- 90: ACGG Professional member. Beyond 100: manufacturer's licence (Type 07) and manufacturing, firearms engineering, master engraving, programme faculty.
- Apprenticeship: no registered apprenticeship for "gunsmith" was confirmed, so the catalog `apprenticeship` column stays `n`. The ordnance artificer and model maker (firearms) titles were not verified in RAPIDS.

**The bottom (extra care, 0 to 30): no firearms.** Every rung from 0 to 30 is safe at home, school or a community shop and uses scrap, practice blanks, pictures or household mechanisms. 0: what the trade is, the four universal safety rules as knowledge (stated in our words; the Shooting Illustrated article notes NRA's three rules cover the same ground), what to do on finding a firearm, naming tools. 5 (finer): rule and caliper, marking out. 10: vise, hacksaw and files on scrap. 15 (finer): shaping and oil-finishing a hardwood practice stock blank, with the oily-rag fire hazard. 20: exploded diagrams and simple mechanisms (locks, staplers, hubs); firearm action types from labelled diagrams only. 25 (finer): fitting a key to a slot and hand polishing; finishing chemicals named as knowledge, kept in professional shops. 30: law, history and ethics, plus checkering on a practice board.

**Safety and law.**
- Rung 35 Safety Gate (first real firearm): only inside a course led by a certified instructor (NRA-certified instructor, 4-H Shooting Sports certified instructor, Scouting America range programme), never alone; ammunition out of the room for handling and cleaning lessons; cleaning only under that instructor (the Independent Review removed the drafter's parent-or-guardian route, option (b), so no rung is evidenced by handling at home). Pattern: the supervised-instructor gates already in ops/FOR-JORDAN.md (Robotics 35 for tools; Welding 35, where the activity happens only in an approved shop with a qualified instructor). The Shooting Sports gate the task asked to reuse does not exist yet.
- From rung 50: real firearm work only in an accredited programme, an NRA summer short course or a licensed gunsmith's shop, at the minimum ages federal and state law and the programme set, never at home. Federal law (Youth Handgun Safety Act, ATF notice) restricts handgun possession by minors and handgun transfers to them; the ladder states no ages.
- The ladder never gives instructions for modifying firearms: no conversions, no making firearms at home, no 3D-printed firearms, no ammunition reloading. Professional can-dos (60 to 100) name competencies (replace a factory part, recrown, rebarrel, refinish) and leave the method to the programme or licensed gunsmith. Rung 80 "Not yet" names taking work that would alter a firearm's legal class.
- Youth labor (rungs 40, 60): the DOL hazardous occupations orders bar minors from several power-driven metal-forming, punching and shearing machines and power saws, and from work where explosives are made or stored, with apprentice and student-learner exemptions on some; whether a gun shop's ammunition stock falls under the explosives order was not checked. Rung 40 machine work is on practice parts in a school shop under a qualified instructor.
- Chemicals: oily rags (15, 50), hot bluing salts, acids and coating ovens only in a licensed shop under its chemical safety programme (70).
- Nothing on the ladder is legal advice; rung 30 says so.

**Automation check.** CNC machines and parts makers now produce nearly every part, and drop-in parts replace much hand fitting. The ladder keeps diagnosis (60), fitting and finishing where machines do not reach (25, 70), restoration (90), judging CNC, software and AI output against the specification and the law (90) and running a lawful shop and training (100) as the human work.

**Who masters this field (authored).** Thinking before acting (1.D.3.a), Attention to detail (1.D.3.b), Honesty in the work (1.D.3.d), Sticking with hard problems (1.D.1.h), Learning from others (1.D.2.a), each tied to rungs; no O*NET career matches.

**Calibration.** Carpentry (journeyperson 80, lead 90, master 100; finer gates at 15 and 35) and Welding (finer rungs 5 to 45, no hot work before 35, first hazardous step inside a school shop with an instructor) set the trade shape; Gunsmithing follows both, with its first real-firearm step at 35 matching Welding's first arc at 35.

**Open questions for review and Jordan.**
1. Whether First Rungs should host this field at all. It is a lawful trade with accredited schools, but it sits close to weapons; a ruling may be wanted before any version is published (see the Safety Gate entry).
2. Shooting Sports and Archery is not live, so its gate could not be reused; once it is drafted, the two gates should match.
3. Placement of the NRA short courses (50) and AGI certificate (60); whether the FFL belongs in the crosswalk at all.
4. Icon: a buttstock with green checkering on the grip, no barrel and nothing pointed, per brand/ICONS.md.

## Sources opened
- ATF, license needed for engraving, customizing, refinishing or repairing: https://atf.gov/node/26386
- ATF, federal firearms and explosives license types: https://www.atf.gov/resource-center/fact-sheet/federal-firearms-and-explosives-licenses-types
- ATF, Youth Handgun Safety Act notice: https://atf.gov/firearms/docs/guide/atf-i-53002-%E2%80%94-youth-handgun-safety-act-notice
- Scouting America, Rifle Shooting merit badge: https://www.scouting.org/merit-badges/rifle-shooting
- Shooting Illustrated, The Four Rules of Firearm Safety: https://www.shootingillustrated.com/content/the-four-rules-of-firearm-safety
- Trinidad State College, NRA summer program: https://trinidadstate.edu/gunsmithing/nra_summer.html
- Colorado School of Trades: https://schooloftrades.edu
- Black River Technical College, lack of accredited programs: https://blackrivertech.edu/academics/technical-programs/gunsmithing/the-need-for-gunsmiths/lack-of-accredited-programs
- American Gunsmithing Institute, our story: https://www.americangunsmith.com/our-story/
- Gun Digest, American Custom Gunmakers Guild: https://gundigest.com/more/how-to/gunsmithing/american-custom-gunmakers-guild

Reused from reviewed live ladders (not reopened): Red Cross first aid, 4-H programs and STEM, Colorado 4-H Woodworking, Woodwork and Model Design and Building merit badges, Paul Sellers, weldingtipsandtricks and Crash Course Kids channels, PhET Balancing Act, OpenStax Physics, WisTech Open Blueprint Reading, Understanding Wood and Understanding Wood Finishing (Open Library), DOL jobs off limits, SkillsUSA, Apprenticeship Finder, OSHA Outreach, Tinkercad.

Not opened (unverified): Michigan State and University of Idaho 4-H Shooting Sports pages (fetch returned no content); the ACGG site itself; RAPIDS titles; 27 CFR 478 text; state laws.
