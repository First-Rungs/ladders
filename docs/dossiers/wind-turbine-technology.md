# Wind Turbine Technology: source dossier (1.0.0)

Drafted 25 Dec 2026 by the Ladder Factory (drafted with AI; status draft until Independent Review and a lead wind technician, a wind site manager and a GWO training provider review it). Queue item C44; coverage gap rank 17 in `catalog/coverage/GAPS.md`.

**Kind and size.** One authored field ladder (Trades & making), id `wind-turbine-technology` (existing catalog row, priority 3). Rungs 0 to 100 by tens plus 45, twelve in all, 62 can-dos. Rung 45 is a finer rung because climbing and rescue need their own gate, in a training centre, before any real turbine, as Electrical Trade and Solar Installation have a rung 45 before the job site.

## Scope decisions

- **The trade, onshore and offshore.** Scheduled service, troubleshooting, installation and commissioning, blade repair and leading crews and sites. From rung 70 one hands can-do names four paths (service and troubleshooting; installation and commissioning; blade repair; offshore service) and the mentor checks the path practised. O*NET lists blade inspection and repair and help with assembly among the occupation's tasks, so blade repair and installation stay here rather than in ladders of their own.
- **Energy Systems** keeps generation, storage and the grid as engineering, wind farm development and plant operation. Its scope already named this ladder as the owner of "climbing and servicing turbines"; it now drops "(catalogued)" (1.0.2). Wind Energy Development Managers stay there.
- **Power Line Work** keeps the lines from the site's substation outward; its scope drops "(catalogued)" for this ladder and for Solar Installation (1.0.1).
- **Electrical Trade** keeps building wiring and the electrician licenses; its scope now lists this ladder among the field ladders it touches only as a building electrician needs (1.0.2). The coverage files had sent wind technicians to Electrical Trade as a partial fit; it stays second in `live_ladders`.
- **Industrial Maintenance** shares drive trains, hydraulics, bolting and condition monitoring; its scope now sends wind turbines here (1.0.1). **Mechatronics** shares controls and automation; its scope does not name wind and was left unchanged.
- **Composites Fabrication** (catalogued) will own making composite parts; this ladder owns repairing blades in place. **Drone Operations** owns flying; here the learner judges inspection results only.
- **Solar Power Projects** builds a small wind turbine on its last rung, and its model-turbine gate is reused here at 20. It does not count toward this ladder: only one of its can-dos is about wind, so a `counts_toward` link would mislead. A maintainer may want a short wind skill ladder later.

## How 100 was anchored

No master title for wind technicians was found in the United States, England or Germany (searches in English and German).

- **The trade's own top roles.** O*NET's Wind Energy Operations Managers (11-9199.09, page read) lists titles such as wind site supervisor, wind technician leader and wind plant manager, and tasks of supervising crews for quality and safety, training, tracking site performance and downtime, overseeing maintenance of towers, transformers and collector systems, budgeting and estimating repair costs. Rungs 90 and 100 take the maintenance side of this; budgets for a whole fleet and the owner's business sit beyond 100.
- **The master examination.** Germany's Geprüfter Industriemeister in electrical engineering or mechatronics, which Mechatronics and Industrial Maintenance already use for 100: a master who plans, costs, leads and improves technical work and trains others. Applied to wind sites, that gives rung 100's commissioning, repowering and major repair of whole sites, procedures and training. The examination regulation was not read this run; the description follows the two neighbour ladders' dossiers, and one chamber's page is linked after a loading check.
- **The knowledge side.** The Technical University of Denmark's MSc in Wind Energy (curriculum page read) has a core course in turbine technology and aerodynamics and electives in loads, aerodynamics and control, aeroelasticity, measurement technique, offshore wind, composites, power systems and wind, solar and storage drive trains. Rung 100-head-1 asks for enough of this to question an engineer's failure analysis, not to do the engineering; the degree itself is an engineering path beyond this ladder.

## How the other rungs were anchored

- **90:** O*NET 11-9199.09 tasks (plans, cost, records, contractors) and GWO's Instructor Qualification Training for the training side.
- **80:** lead technician and troubleshooting specialist; GWO High Voltage (named on GWO's list, not read); Germany's Servicemonteur für Windenergieanlagentechnik, a chamber-regulated further qualification (BIBB entry read; content not read).
- **70:** the Office of Apprenticeship's competency-based framework for Wind Turbine Technician (RAPIDS 2000CB, Bulletin 2020-23, both read): safety and lockout, equipment care, commissioning new turbines, major component repair and replacement (hydraulics, laser alignment, generators, hoists and rigging, bearings), preventive and predictive maintenance, troubleshooting (schematics, circuit tracing, circuit boards, controller software, PLCs) and records with basic SCADA functions; two to three years and 288 to 432 hours of related instruction. England's ST0154 with its wind turbine technician option (occupation page read); the new ST1455 standard is in development and its page did not load. GWO Advanced Rescue Training and Blade Repair.
- **60:** a two-year wind energy technology program (Iowa Lakes Community College's AAS page read as one example), NCCER's Wind Turbine Maintenance Technician Level 1 (page read: a two-volume curriculum for a three-year program built on the former AWEA core skill set and the apprenticeship standards), GWO Control of Hazardous Energies.
- **50:** GWO Basic Safety Training (version 20, page read: first aid, manual handling, fire awareness, working at height, sea survival) and Basic Technical Training (version 11, page read; GWO says it prepares people for supervised basic tasks and does not make them trained to work alone), and the ACP and GWO entry-level guidelines (GWO announcement read; ACP's pages refused this environment).
- **45:** what a learner must show in a training centre before any turbine. **40:** a school, college or pre-apprenticeship lab. **30 to 0:** KidWind and the Department of Energy's materials for model turbines, wind data and how a turbine works.

## First job (workforce_entry)

Rung 50, method `credential`: wind technician trainee, entry-level wind turbine technician, apprentice wind turbine technician. O*NET puts the occupation in job zone 3 (training at a vocational school, earlier work in a related job or an associate degree, then a year or two of learning on the job). Entry technicians are hired after GWO Basic Safety and Basic Technical Training, often after a one- or two-year college program or into a registered apprenticeship. Rungs 40 to 50 cover that preparation, and the 50 can-dos are supervised tasks inside the lead technician's isolation. The BLS handbook page refused this environment and is not cited. No age is written in any rung: the gate at 50 says adults only on this ladder, because the work uses service lifts and power-driven hoists (Hazardous Occupations Order 7) and employers hire adults; GWO's pages state no minimum age.

## Calibration

- **Solar Installation:** helper at 50, journey-level limited license at 70, board certifications at 80, contractor at 90, German master at 100. Same shape; wind starts tower work at 50 under a lead, as solar starts roof work at 60, because a wind trainee is hired after a full safety course.
- **Industrial Maintenance and Mechatronics:** first job at 50, completed registered apprenticeship at 70, Industriemeister at 100. The same.
- **Power Line Work:** training yard at 50, apprenticeship 60 to 70, troubleshooter and lead at 80, foreman at 90, Netzmeister at 100. Close; wind puts its training tower at 45, so the first paid work can sit at 50.
- **Energy Systems:** maps GWO Basic Safety Training at its rung 70, for engineers who visit wind sites; here it sits at 50, because it is the technician's entry ticket. Both are right for their ladders.

## Automation check

`catalog/automation-exposure.csv` rates wind turbine service technicians "some" overall, driven by robots (AI "lower"), and wind energy operations managers "some", driven by AI. Condition monitoring, SCADA analytics, drone and crawler blade inspection and remote resets now find and clear many faults first (named from general knowledge and the task brief; no source on them was read). The can-dos ask for judgment of that work: 60-head-2 reads alarms and trends as a starting point for checks in the turbine, 80-head-1 sorts real defects from noise in monitoring and drone reports, 90-head-2 finds fleet-wide root causes from the records, 90-hands-2 tests new tools, robots and drone services against hand checks, and 100-head-2 judges new turbines and monitoring systems from evidence. Climbing, isolating, repairing and commissioning remain hands-on work.

## Who masters this field

New `field-interests.csv` row, code RCI from the profile (R 6.53, C 4.63, I 3.38, E 2.25): Wind Turbine Service Technicians; Wind Energy Operations Managers; Electrical and Electronics Repairers, Powerhouse, Substation, and Relay; Industrial Machinery Mechanics; Electro-Mechanical and Mechatronics Technologists and Technicians; Electricians. Wind Energy Operations Managers has no Work Styles data in O*NET 31.0, so `basis.careers` lists the other five. Strongest: Dependability (2.61), Attention to Detail (2.58), Cautiousness (2.34), Perseverance (1.78), Integrity (1.71). Most distinctive: Cautiousness (+0.61). One career was added to `careers.csv`. `tools/who-masters.mjs` and `tools/field-riasec.mjs` were run and the rows they rewrote for other fields and careers were put back as on main.

## Safety

Four new or adapted gates on eight can-dos, held for Jordan in `ops/FOR-JORDAN.md`; four can-dos apply them word for word with a closing sentence; five entries reuse approved wording word for word with a closing sentence that names the source or narrows it; two parent notes on drone inspection.

- **Read:** GWO's Basic Safety, Basic Technical and entry-level pages and the March 2026 update notice; the apprenticeship framework's safety competencies (lockout, electrical safety at low, medium and high voltage, job safety analysis).
- **Checked for loading only and cited by name:** 29 CFR 1910.147, 1910.146, 1910.269 and 1926.502, and Order 7 (29 CFR 570.58), all through Cornell's Legal Information Institute; NFPA 70E. osha.gov refused this environment, so OSHA's wind energy page is not linked.
- **From general trade knowledge or existing First Rungs gates, not traced to a leading source this run:** rotor locks and accumulator discharge before hub and hydraulic work, confined-space practice in hubs and blades, weather limits for wind, lightning and ice, tool tethering and drop zones, offshore transfer and sea-state limits, rope access with two ropes and a senior supervisor, and SPRAT and IRATA as the rope access schemes for blade work. A lead technician and a GWO training provider should check these lines first.
- Rungs 0 to 40 keep the learner away from real turbines; nothing below rung 45 climbs anything taller than a ladder at home.

## Icon

Reused: `icons/wind-turbine-technology.svg`, already in `brand/ICON-MAP.csv`: a tapered tower with three blades and the hub, the blades in Rung Green. It meets brand/ICONS.md (48 by 48 canvas with about four units of padding, ink stroke 2.25 with round caps and joins, no fills, one green idea, `<title>` with the ladder name).

## Catalog and coverage

- `soc-coverage.csv`: 49-9081.00 covered, direct (Electrical Trade second); 11-9199.09 covered, partial (Energy Systems second).
- `esco-coverage.csv`: onshore wind farm technician covered, direct; offshore renewable energy technician covered, partial (wave and tidal devices not mapped).
- `cip-coverage.csv`: 15.1704 and 47.0704 now lead here. `crafts-coverage.csv`: NCCER Wind Energy direct. `trade-schools-coverage.csv`: wind turbine technology direct. `apprenticeship-coverage.csv`: 2000CB and 2000HY direct.
- `catalog.csv` gains 11-9199.09, the 2000HY code, two youth programs and a dated note. `gaps.csv`, `GAPS.md`, `docs/coverage/career-gaps.md` and the README totals were not regenerated, as in recent changes.

## Credentials considered and not placed

- **Energy and Electricity merit badges** (Scouting America): scouting.org refused this environment in earlier runs, so the requirements were not read and neither is mapped. Energy Systems maps Energy at its rung 30.
- **NEED Project wind kits** and **EIA's energy pages for young readers**: refused this environment; not linked. KidWind and the Department of Energy are linked instead.
- **ANSI/ACP 5000-2** itself and **ACP's guideline:** cleanpower.org refused this environment; the crosswalk links GWO's entry-level page, which names both.
- **NCCCO rigger and signal person certifications:** nccco.org refused this environment; GWO Slinger Signaller is mapped at 60 instead.
- **Staatlich geprüfter Techniker, Windenergietechnik** (two-year German technical school): found in a search of state school rules; the Bremen curriculum refused this environment. It may fit 90 and a German reviewer should consider it.
- **Denmark's wind technician routes:** not searched this run, to stay within budget.
- **FAA Part 107 remote pilot certificate:** linked as a way to learn at 80; flying belongs to Drone Operations.

## Sources opened this run

WebSearch 7; WebFetch 5 (one redirect, one blocked by a permission timeout); page and file reads with curl 17 (two apprenticeship documents, O*NET twice, three GWO standard pages, the GWO news item, NCCER, Skills England, Iowa Lakes, DTU; BLS, ACP, the IG Metall glossary, Bremen and an old Mesalands file gave nothing usable). 29 in all. Status and title checks of links (about 60) are not counted.

Links: every address in the ladder and rung files answered 200 to curl on 25 Dec 2026. Linked after a status or title check only, not read: all ways to learn other than the GWO, O*NET, NCCER, Skills England, Iowa Lakes and DTU pages.

A six-word overlap check of every can-do, mentor check, summary, story, gate and note against the saved text of the pages read found only titles and names (course, framework and job titles, page addresses); two short phrases from the Iowa Lakes and O*NET pages were reworded.

## Open questions for review

- A lead wind technician: is the line at 50 right (no hub entry and no isolation by the learner), and is one path at 70 too much or too little?
- A GWO training provider: should Advanced Rescue Training sit before the learner's own hub entry at 60 rather than at 70?
- A German reviewer: does the Servicemonteur für Windenergieanlagentechnik belong at 80, and is there a wind-specific master or technician title that fits 90 or 100 better than the Industriemeister?
- A UK reviewer: when ST1455 is approved, should it replace ST0154 at 70?
