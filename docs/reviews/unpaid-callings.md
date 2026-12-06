# Independent Review: unpaid and volunteer callings list (PR #525)

Reviewer: Independent Review thread (did not write this list). Date: 6 Dec 2026.
Branch `catalog/unpaid-callings`. Not a ladder: checked `catalog/coverage/unpaid-callings.csv`, `catalog/coverage/UNPAID-CALLINGS.md` and the ops/LOG.md line against catalog.csv, coverage/new-ladders.csv, ops/PACKET.md and brand/VOICE.md.

## Verdict: PASS WITH FIXES

## 1. Against the catalog
- CSV parses; 16 columns on every row; ranks 1 to 50, unique; ids unique. Status counts match the log (39 new, 3 broaden, 8 existing).
- Every existing and broaden id is in catalog.csv with the same size, kind and family. No new id collides with a catalog id or a new-ladders.csv slug.
- Every `catalog_match` and `proposed_parents` id exists in catalog.csv, in new-ladders.csv (the six `pending:` ids) or as another row. Every category is one of the twelve families.
- Fix: five rows named a skill ladder in `proposed_parents`, which UNPAID-CALLINGS.md and catalog.csv's `parent_field` reserve for fields (emergency-radio-communications, school-and-parent-group-leadership, pastoral-care-and-chaplaincy, youth-ministry, grandparenting). The skill ids moved to the notes so the link is kept.

## 2. Facts (sources opened)
Confirmed: NVFC 62% volunteer firefighters (NFPA); NAC and AARP 63 million caregivers, about 1 in 4 adults; NHERI 3.408 million homeschool students, 2024-25; National CASA/GAL 79,000 volunteers, 214,000 children, 2024; EAC 770,000+ poll workers, 47.9% of jurisdictions; Project Play 26% of coaches with recent safety training, 2024; Hartford Institute about 373,000 congregations; BLS 33.1% religious main organization, 2015; CEV 2017 activity shares (fundraising 36.0, food 34.2, tutor or teach 23.0, coach or referee 12.0); AmeriCorps CEV 2023 over 28% formal, over 54% informal; AFCARS 328,947 on 30 Sep 2024; FEMA 3,200+ CERT programs, Teen and Campus CERT, Train-the-Trainer; CAP 33,000+ cadets, 12 to 18; Alzheimer's Association nearly 13 million caregivers, 19 billion+ hours in 2025. NHPCO is correctly named as the National Alliance for Care at Home.
- Fix: the EAC figure now says jurisdictions had difficulty recruiting or retaining poll workers, as the source reports.

## 3. Voice and neutrality
No "kid"/"kids", exclamation marks, hype words or other companies. Faith rows teach how to lead and care, not doctrine; civic rows are nonpartisan.
- Fix: row 10 said "patrol leader" outside a credential name; now "youth leadership positions in Scouting".
- Fix: charitable-giving named only tithing and zakat; now names several traditions' giving alongside secular giving.

## Left for the author
- Fatherhood is filed under Leadership & service and Motherhood under Health & care; consider one category for both.
- Not opened: Census family and household shares, HRSA 26.2%, 4-H and Scouting America volunteer counts, Red Cross and MRC counts, CoCoRaHS, NPS youth volunteers, BLS 3% environmental and animal care.

## Checks
`npm run check` passes.
