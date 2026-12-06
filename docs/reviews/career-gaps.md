# Independent review: Career gaps (PR #784, branch catalog/career-gaps)

Reviewer: Independent Review run, 6 Dec 2026. I did not draft this change.

**Verdict: PASS WITH FIXES**

## What was reviewed

- `catalog/coverage/soc-coverage.csv`: 139 careers moved from "No ladder yet" to a live field ladder. Every row was read, not just a sample. Each was checked against the target ladder's `summary` and, where in doubt, its scope notes and rungs. The test: the field ladder's upper rungs clearly lead to the career.
- `docs/coverage/career-gaps.md`: the counts, the 52 candidate ladders and their ranking. All of it was recomputed from `catalog/coverage/soc-coverage.csv`, `catalog/career-data.csv` and the live ladders in `ladders/`.
- `ops/QUEUE.md`: the 15 career-gap items (G1 to G15), placed after the unpaid callings.

## Mappings

Most mappings hold. Examples: gambling and amusement careers to Gaming and Recreation Operations, mining and oil-field careers to Mining and Extraction, protective-service careers to Law Enforcement, Firefighting and Security Management, machinists and tool and die makers to Machining, metal production careers to Metal Production, postal careers to Postal and Courier Services, Air Traffic Controllers and Flight Attendants to Air Transport Operations (both named in the ladder), and Opticians to Optometry and Vision Care (named in its summary).

**Removed (12).** In each case the named ladder does not lead to the career. Each row now has no ladder and a review note naming the kind of ladder it needs.

| Career | Draft mapping | Why removed |
|---|---|---|
| Skincare Specialists | cosmetology | Cosmetology's own scope note leaves skin care to an esthetics ladder not yet drafted |
| Manicurists and Pedicurists | cosmetology | Cosmetology leaves nail work to the Nail Art skill ladder; licensing is separate |
| Spa Managers | cosmetology (partial) | Ladder ends at master stylist or barber, not spa management |
| Personal Service Managers, All Other | cosmetology (partial) | Same |
| Hearing Aid Specialists | optometry-and-vision-care | Hearing care, not sight |
| Regulatory Affairs Specialists | law (partial) | Product regulation, not the practice of law |
| Regulatory Affairs Managers | law (partial) | Same |
| Government Property Inspectors and Investigators | law (partial) | Government inspection, not legal practice |
| Coroners | forensic-science (partial) | Medicolegal death investigation, not laboratory examination |
| Crossing Guards and Flaggers | security-management (partial) | Traffic control |
| Cleaners of Vehicles and Equipment | building-maintenance-and-services (partial) | Ladder leads to facility management. The Car Washing and Detailing skill ladder covers part of the work |
| Stone Cutters and Carvers, Manufacturing | sculpture (partial) | Sculpture leads to an art practice, not production stone fabrication |

**Remapped to a better live ladder (7) or refitted (2).**

- Facilities Managers: building-maintenance-and-services first, because its master level is a facility manager. Then management. Fit is now direct.
- Medical Records Specialists and Health Information Technologists and Medical Registrars: health-informatics and health-administration, not allied-health-technology. The draft missed Health Informatics, which is live and maps no careers yet.
- Medical Transcriptionists: health-administration and health-informatics.
- Patient Representatives: health-administration (front desk and patient access).
- Laundry and Dry-Cleaning Workers: personal-and-household-services, which names garment care and dry cleaning. Fit is now direct.
- Agents and Business Managers of Artists, Performers, and Athletes: arts-and-entertainment-management first, because it names managing emerging artists. The draft missed this ladder, which is live and maps no careers yet.
- Transportation Inspectors and Transportation Vehicle, Equipment and Systems Inspectors: still mapped to quality-and-inspection, but changed from direct to partial. That ladder centres on product quality.

After these fixes the change maps 127 careers. Thirteen remain "left for review" (Models plus the twelve above).

Kept, with a note. These fits are borderline, but the ladder's path does pass through the career:
- Compliance Officers and Compliance Managers on Law (partial).
- Parking Enforcement Workers on Law Enforcement.
- Packaging and Filling Machine Operators on Paper and Packaging (partial). That ladder names running packaging lines.
- Aircraft Structure Assemblers on Aviation Maintenance (partial).

## Arithmetic

Every number was recomputed with the doc's stated rule.

- 340 careers had no ladder before the change. The draft left 201 still without one: 200 needing a new ladder, plus Models. The counts match.
- All 52 candidate groups, their career counts and their ranking match.
- One error. Manufacturing Technology treated Cooling and Freezing Equipment Operators (51-9193) and Etchers and Engravers (51-9194) as one BLS figure because both show 800 openings. They are separate occupations with different wages and outlooks. Corrected: Manufacturing Technology is 233,600, not 232,800. The total is 5,632,300, not 5,631,500. The top fifteen total 5,349,600, not 5,348,800. The rank order does not change. Team Assemblers and Assemblers and Fabricators, All Other do share one figure (138,700, with the same wage and outlook), so counting that once is right.
- "47 already have a catalog row" is correct. However, Funeral Service and Plastics and Rubber Processing were labelled "Catalog row" when they have none. They are now labelled "No catalog row yet; reserved".

## Queue

G1 to G15 sit after the unpaid callings (U1 to U50). They are the top fifteen candidates in rank order. Religious Ministry is skipped because U5 already queues it, and the six wave-three reservations are excluded. Each item gives its careers, its openings and a one-line reason. G6's openings figure was corrected to 233,600. The removals do not change the top fifteen. However, Cleaners of Vehicles and Equipment (51,500 openings) would rank 11th if it became its own candidate, so this is flagged in the doc for Catalog & Taxonomy.

## Checks

All three passed after merging main: `npm test`, `node tools/check.mjs` and `node site/build.mjs` (553 ladders built). The built pages were spot-checked. Facilities Manager now leads with Building Maintenance and Services, and the removed careers (for example, Skincare Specialist and Hearing Aid Specialist) no longer get a career page.

## For Jordan

No rulings are needed. The career pages are already public, and the Coordinator approved landing these mapping fixes.
