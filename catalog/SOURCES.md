# Sources — Catalog & Taxonomy, first pass

All pages opened on 3 Dec 2026. Only short official titles and codes were taken; no descriptions or requirements copied.

## Opened and used for codes or titles
| Source | URL | Used for |
|---|---|---|
| O*NET-SOC 2019 Taxonomy, full occupation list (National Center for O*NET Development) | https://www.onetcenter.org/taxonomy/2019/list.html | Every O*NET code in catalog.csv (1,016 occupations parsed; codes checked by script) |
| O*NET 31.0 Database, Career Interest Types.txt (USDOL/ETA, CC BY 4.0), saved unchanged on the data/career-sources branch | https://www.onetcenter.org/database.html | Occupational Interest scores (1 to 7) in career-interests.csv and their field means in field-riasec.csv, built by tools/field-riasec.mjs (6 Dec 2026) |
| O*NET OnLine, Find by Career Cluster | https://www.onetonline.org/find/career?c=0 | The 14 career clusters (Advanced Manufacturing … Marketing & Sales), used to check family coverage |
| NCES IPEDS CIP 2020, browse by family | https://nces.ed.gov/ipeds/cipcode/browse.aspx?y=56 | Every 2-digit CIP code in catalog.csv (checked by script) |
| DOL Office of Apprenticeship, List of Officially Recognized Apprenticeable Occupations (as posted by Mass.gov) | https://www.mass.gov/doc/list-of-apprenticeable-occupations/download | Apprenticeship titles and RAPIDS codes in the first pass. Superseded 6 Dec 2026 by the official 2020 list (row below) |
| Apprenticeship.gov, Apprenticeship Occupations | https://www.apprenticeship.gov/apprenticeship-occupations | Opened; JavaScript app, no list readable |
| DOL Office of Apprenticeship, Bulletin 2020-64 and its attached List of Occupations Officially Recognized as Apprenticeable (public domain) | https://www.apprenticeship.gov/sites/default/files/bulletins/Bulletin%202020-64%20List%20of%20Apprenticeable%20Occupations.doc | Every RAPIDS code and title in the `apprenticeship` column of catalog.csv and the added rows of coverage/apprenticeship-coverage.csv (6 Dec 2026) |
| Apprenticeship.gov, Bulletins (CSV export of the bulletin index) | https://www.apprenticeship.gov/about-us/legislation-regulations-guidance/bulletins | Numbers, dates and titles in coverage/apprenticeship-bulletins.csv (6 Dec 2026) |
| DOL OA bulletins 2020-97, 2020-109, 2022-18, 2022-27, 2024-42, 2025-30, 2025-63, 2025-77, 2025-91, 2025-102, 2025-122, 2025-170 | links in coverage/apprenticeship-bulletins.csv | RAPIDS and O*NET-SOC codes of 12 occupations added after 2020 (6 Dec 2026) |
| NCES CIP 2020, full code list (CIPCode2020.csv), from a public GitHub copy of the official file | https://nces.ed.gov/ipeds/cipcode/resources.aspx?y=56 | All 2,325 six-digit codes and titles in catalog/coverage/cip-coverage.csv (6 Dec 2026; diff against the official download still to do) |
| NCES and BLS CIP 2020 to SOC 2018 Crosswalk, from a public GitHub copy of the official workbook | https://nces.ed.gov/ipeds/cipcode/resources.aspx?y=56 | soc_2018 column in catalog/coverage/cip-coverage.csv (6 Dec 2026) |
| Jisc/HESA Higher Education Classification of Subjects (HECoS) with CAH, CC BY 4.0, from a public GitHub copy | https://www.hesa.ac.uk/node/140187 | Codes and labels in catalog/coverage/hecos-coverage.csv (6 Dec 2026) |
| UNESCO Institute for Statistics, ISCED Fields of Education and Training 2013, from a public copy | https://uis.unesco.org/en/files/isced-fields-education-and-training-2013-en-pdf | Detailed-field codes and short titles in catalog/coverage/isced-coverage.csv (6 Dec 2026) |
| Scouting America, Merit Badges A–Z | https://www.scouting.org/skills/merit-badges/all/ | Merit badge titles (144 badge pages linked) |
| National 4-H Council, Programs | https://4-h.org/programs/ | Four program areas (STEM, Agriculture, Healthy Living, Civic Engagement) |
| Utah State University Extension (Sanpete), Current 4-H Project Areas | https://Extension.usu.edu/sanpete/files/Current4-HProjectAreas.pdf | 4-H project area titles |
| Web search: apprenticeable occupations list; 4-H project area lists | (search results only) | Finding the two lists above |

## Opened to confirm a reference standard (title and URL resolve)
ACTFL Proficiency Guidelines https://www.actfl.org/educator-resources/actfl-proficiency-guidelines (redirects to terms page) ·
Chinese Testing International https://www.chinesetest.cn/ ·
PSIA-AASI certification https://www.thesnowpros.org/certification/ ·
US Chess https://new.uschess.org/ ·
FIDE Rating Regulations (effective 1 Mar 2024) https://handbook.fide.com/chapter/B022024 ·
FAA Certificated Remote Pilots https://www.faa.gov/uas/commercial_operators ·
FAA Airman Certification Standards https://www.faa.gov/training_testing/testing/acs ·
FAA TRUST https://www.faa.gov/uas/recreational_flyers/knowledge_test_updates ·
Academy of Model Aeronautics https://www.modelaircraft.org/ ·
NOCTI https://www.nocti.org/ ·
NGSS https://www.nextgenscience.org/ ·
AP Central courses https://apcentral.collegeboard.org/courses ·
ServSafe https://www.servsafe.com/ ·
Trinity College London https://www.trinitycollege.com/ ·
NCCER https://www.nccer.org/ ·
AIARE https://avtraining.org/ ·
Board for Certification of Genealogists https://bcgcertification.org/ ·
National Ski Patrol https://www.nsp.org/ ·
CompTIA certifications https://www.comptia.org/certifications ·
Toastmasters Pathways https://www.toastmasters.org/education/pathways ·
RCM examinations https://www.rcmusic.com/learning/examinations ·
NCEE https://www.ncee.org/ (checked; not used)

## Tried, blocked (403 / bot check) — not read
coe.int CEFR global scale · usskiandsnowboard.org · abrsm.org · redcross.org lifeguarding · osha.gov outreach · thecorestandards.org · fcc.gov amateur radio · nar.org high-power. Their rows in reference-standards.csv are marked "blocked" and their level names come from general knowledge; verify before mapping.

## Not opened
Rows marked "not opened" in reference-standards.csv (JLPT, TOPIK, RAD, Red Cross swim/first aid, AHA, NOLS, USTA, USGA, USA Gymnastics, US Figure Skating, PADI): URL and levels from general knowledge; verify when that ladder is built.
| NCES CIP 2020, CIPCode2020.csv (official download) | https://nces.ed.gov/ipeds/cipcode/Files/CIPCode2020.csv | Diff of coverage/cip-coverage.csv (no differences) and every six-digit CIP code in catalog.csv (13 Dec 2026) |
| Apprenticeship.gov, bulletin index CSV export | https://www.apprenticeship.gov/about-us/legislation-regulations-guidance/bulletins | No occupation bulletin after 2027-21 (13 Dec 2026) |
| DOL OA bulletins 2020-58, 2022-59, 2023-11, 2023-41, 2023-47, 2023-104, 2024-08, 2024-23, 2024-83, 2024-98, 2024-106, 2024-123, 2024-134, 2024-142, 2025-62, 2025-92, 2025-118, 2026-22, 2026-64 | links in coverage/apprenticeship-bulletins.csv | RAPIDS and O*NET-SOC codes (13 Dec 2026) |
| Council of Europe CEFR level descriptions; FCC Amateur Radio operator class; NAR HPR certification; OSHA Outreach Training Program; American Red Cross Lifeguarding | URLs in reference-standards.csv | url_checked of the formerly blocked rows (13 Dec 2026) |
| Apprenticeship.gov, bulletin index CSV export | https://www.apprenticeship.gov/about-us/legislation-regulations-guidance/bulletins | Five new occupation bulletins, 2027-30 to 2027-34, dated 21 Dec 2026 (read 27 Dec 2026) |
| DOL OA bulletins 2020-56, 2020-60, 2020-82, 2021-94, 2022-38, 2022-46, 2022-47, 2022-82, 2023-02, 2023-43, 2023-50, 2023-61, 2023-80, 2023-101, 2024-25, 2024-44, 2024-91, 2024-108, 2024-126, 2025-54, 2025-58, 2025-61, 2025-82, 2025-110, 2025-112, 2025-127, 2026-59, 2026-73, 2027-30, 2027-31, 2027-32, 2027-33, 2027-34 | links in coverage/apprenticeship-bulletins.csv | RAPIDS and O*NET-SOC codes as printed in each bulletin (27 Dec 2026); 2025-95 and 2025-124 refused |
| TOPIK home page; JLPT (maintenance page); AHA and NOLS (refused) | URLs in reference-standards.csv | url_checked column (27 Dec 2026) |
