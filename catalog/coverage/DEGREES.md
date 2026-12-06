# Degree coverage: every higher-education program on a ladder

Draft, 6 Dec 2026. Goal: every program in the most complete official lists of higher-education programs maps to at least one First Rungs field or skill ladder. This file explains the matrices in this folder, the gaps they found and the order in which to close them.

## Sources

| List | Owner | What it is | Rows used | Licence |
|---|---|---|---|---|
| Classification of Instructional Programs (CIP) 2020 | U.S. National Center for Education Statistics (NCES) | The U.S. federal list of postsecondary programs, used by every accredited U.S. institution to report degrees awarded | All 2,325 six-digit codes | U.S. government work, public domain |
| CIP 2020 to SOC 2018 Crosswalk | NCES and the U.S. Bureau of Labor Statistics | Links each program to the occupations its graduates enter | 6,096 links | U.S. government work, public domain |
| Higher Education Classification of Subjects (HECoS) | Jisc / HESA, United Kingdom | The UK's subject list for every higher-education course | All 1,092 subjects | CC BY 4.0 |
| ISCED Fields of Education and Training 2013 (ISCED-F 2013) | UNESCO Institute for Statistics | The international classification of fields of education | 91 detailed fields | Codes and short titles cited for reference |

The NCES and UK hosts were not reachable from the build environment, so the files were taken from public copies on GitHub of the official releases. The CIP copy has 2,848 codes (2-, 4- and 6-digit), the count NCES publishes for CIP 2020. Before the matrices are treated as final, the Catalog & Taxonomy thread should diff them against the official downloads: https://nces.ed.gov/ipeds/cipcode/resources.aspx?y=56 and https://www.hesa.ac.uk/node/140187.

CIP was the backbone because it is the most complete list of degree programs any government publishes, and its crosswalk to SOC lets this work join the occupation coverage in `soc-coverage.csv`. HECoS and ISCED-F were used to find programs that are named or grouped differently outside the United States.

## Files

- `cip-coverage.csv`: one row per CIP 2020 program. Columns: `cip`, `title`, `soc_2018` (official crosswalk), `ladders` (catalog ids, best first), `match`, `live_ladder` (the first listed ladder that is live today), `new_ladder` (proposed new ladder, if any), `note`.
- `hecos-coverage.csv`: the same for every UK HECoS subject.
- `isced-coverage.csv`: the same for every ISCED-F 2013 detailed field.
- `new-ladders.csv`: the combined list of proposed new ladders from this degree work and the occupation-coverage work (`soc-coverage.csv` and its neighbours), one row per ladder. `source_thread` says which work proposed it; `priority` gives each list's own order.

`match` values:
- **direct**: the top rungs of a listed ladder cover the core of the program. A graduate of the program would be climbing that ladder.
- **partial**: a broader or neighbouring ladder covers most of the program, and the program's specialty is a body of knowledge the ladder only touches. The program counts as covered, and `new_ladder` or a `BROADEN:` note says how to close the rest.
- **none**: no ladder covers the program.

## Method

1. Each CIP 2-digit family was mapped by its own agent against all 583 catalog ladders (374 live, the rest planned), using the crosswalk occupations and each live ladder's scope. HECoS and ISCED-F were mapped the same way.
2. A separate reviewer checked a random sample of 152 rows, scanned every row for coverage that was too generous, and checked every proposed slug against the catalog and against the others. It disagreed with 6 of 120 CIP rows sampled (5%) and 5 of 24 HECoS rows (21%). Its main finding was that HECoS had been mapped by subject group rather than subject by subject. Every change it proposed was applied, and HECoS was remapped one subject at a time.
3. Proposed ladders were merged so that one ladder absorbs a whole family of programs (one World Languages reference ladder rather than one per language, for example), and slugs were made consistent across the three lists.

## Results

| List | Programs | Direct | Partial | None | Reserved codes | A live ladder today |
|---|---|---|---|---|---|---|
| CIP 2020 | 2,325 | 1,027 | 1,264 | 4 | 30 | 1,926 |
| HECoS | 1,092 | 692 | 400 | 0 | 0 | 817 |
| ISCED-F 2013 | 91 | 62 | 29 | 0 | 0 | 74 |

- Of the 2,295 real CIP programs, 2,291 already map to at least one catalogued ladder. The four that do not are funeral service and mortuary science (12.03).
- 365 CIP programs are covered only by planned ladders. The planned ladders that carry the most programs are pharmacy (39), law (29), religious ministry (18), counseling and social work (15), sociology and anthropology (14), medical laboratory science (13), public health (12), military service (11), physical therapy and rehabilitation (11), cosmetology (10), hospitality management (10), office administration (10) and law enforcement (10). Drafting these first closes the most degree coverage per ladder.
- Partial rows are honest coverage, but 328 CIP programs, 151 HECoS subjects and 11 ISCED-F fields point to a proposed new ladder that would cover them fully.

## What to do, in order

### First: broaden five existing ladders (no new ladders needed)

| Ladder | Broaden to cover | Programs affected |
|---|---|---|
| `civics-and-government` | Political science, political theory and public policy research at rungs 60 to 100 | 7 CIP, 14 HECoS, 1 ISCED-F |
| `military-service` | Military science, strategic studies and professional military education | 18 CIP |
| `speech-language-pathology` | Communication sciences and disorders, including audiology | 3 CIP, 1 HECoS |
| `sociology-and-anthropology` | Demography and population studies | 3 CIP, 1 HECoS |
| `industrial-engineering` | Operations research and systems engineering | 2 CIP, 3 HECoS |

Each affected row carries a note starting "BROADEN:".

### Then: add new ladders

The full list with codes is `new-ladders.csv`. The order weighs how many programs each ladder absorbs, how many students those programs enrol, and how far young people can explore the field before college.

1. World Languages (reference template; 111 programs and subjects)
2. Criminal Justice and Corrections
3. Special Education
4. Health Administration
5. Physician Assistant
6. Information Systems
7. International Relations
8. Physiology and Pharmacology
9. Neuroscience
10. Tourism, Recreation and Sport Management
11. Public Relations and Strategic Communications
12. Allied Health Technology
13. Health Informatics
14. Urban and Regional Planning
15. Education Administration
16. Complementary and Integrative Health
17. Creative Arts Therapy
18. Optometry and Vision Care
19. Engineering Science
20. Arts and Entertainment Management
21. Veterinary Technology
22. Air Transport Operations
23. Soil Science
24. Agricultural and Biosystems Engineering
25. Petroleum Engineering
26. Fisheries and Aquaculture
27. Midwifery
28. Chiropractic and Osteopathy
29. Podiatry
30. Prosthetics and Orthotics
31. Water and Wastewater Treatment
32. Security Management
33. Intelligence and National Security
34. Gerontology
35. Funeral Service
36. Fermentation and Brewing
37. Ground Transportation Operations (skill ladder)
38. Modeling (skill ladder)

### Not ladders by design

- Liberal arts, general studies and interdisciplinary catch-alls (CIP 24.01, 30.0000, 30.9999; HECoS combined and general subjects; ISCED-F "inter-disciplinary" fields) are not single fields. They map partially to their neighbouring ladders with the note "Not a single field; no field ladder by design".
- Medical, dental, veterinary, pharmacy and nursing residencies and fellowships (CIP 60 and 61) are specialty training after a professional degree. They map partially to the profession's ladder, whose 100 is set by the licensed-fields ruling.
- High school diplomas (CIP 53) and personal-interest programs (CIP 32 to 37) are not degrees. They are mapped anyway, mostly to skill ladders.

## Limits

- Coverage is judged against ladder names, catalog notes and live scopes. Planned ladders have no scope yet, so a planned ladder's final scope may cover more or less than assumed here.
- CIP definitions and HECoS descriptions were applied from the classifications' titles and the mappers' knowledge of them, not re-read code by code.
- Everything here is Draft. Corrections are welcome by pull request, with a short reason.
