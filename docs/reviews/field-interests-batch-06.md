# Review: interest profiles for batch 06 fields

Reviewed by the Independent Review (did not write the change). Pull request #596.

**Verdict: PASS WITH FIXES**

## Scope

The change adds seven rows to `catalog/field-interests.csv` for violin-and-strings, voice-singing, wind-and-brass, information-systems, databases-and-data-engineering, fisheries-and-aquaculture and telecommunications. No other file changed. Every career code is listed in `catalog/careers.csv`, and `npm test` (223 pass) and `npm run check` pass after the fixes.

Interest codes of the key occupations were checked on O*NET OnLine.

## Findings

1. **Basis for four rows (fixed).** information-systems, databases-and-data-engineering, fisheries-and-aquaculture and telecommunications were marked `authored`. `docs/QUESTIONNAIRE.md` reserves `authored` for fields with no single occupation, and uses `linked-occupations` where `catalog/catalog.csv` lists O*NET codes for the field. All four list O*NET codes, and every other row with codes is `linked-occupations`. The basis is now `linked-occupations` for all four. The codes below were checked against those occupations.
2. **databases-and-data-engineering: ICR changed to CIR (fixed).** All three linked occupations are Conventional first on O*NET: Database Administrators (15-1242.00) CI, Database Architects (15-1243.00) CI and Data Warehousing Specialists (15-1243.01) CI. With a linked-occupations basis, ICR did not follow its own source. CIR also sits next to it-and-networking (CRI). Data engineering has an investigative side, but O*NET puts C first for every database occupation.
3. **information-systems CIE: fits.** Computer Systems Analysts are IC and Computer and Information Systems Managers are CEI. A Conventional-first code with an Enterprising third letter matches a field that sits between IT and business. The careers are systems analyst, IS manager, management analyst, database architect, network architect and software developer, all sensible.
4. **telecommunications RCI: fits.** Telecommunications installers (49-2022.00), line installers (49-9052.00) and radio and telecom installers (49-2097.00) are RC on O*NET, and Security and Fire Alarm Systems Installers (49-2098.00) are RCI. The code matches electrical-trade (RIC) and textile/waste trades in shape. The careers fit low-voltage work. Line Installers (49-9052.00) would be a closer sixth career than Audio and Video Technicians, but it is not in `catalog/careers.csv`, so the row stays as written.
5. **fisheries-and-aquaculture RIC: fits.** Fishing and Hunting Workers are RC, captains are RCE, and farm managers and farming/fishing supervisors are ERC. Agricultural Sciences Teachers are SI, and the ladder runs to stock assessment and survey biology at master's level. Realistic first and Conventional strong fit the occupations. Investigative second reflects the ladder's science scope and matches its neighbours fishing-and-angling (RIE) and horticulture-and-gardening (RIC). The careers are fisheries/wildlife biologist, fishing worker, aquaculture farm manager, agricultural sciences teacher, vessel captain and aquacultural farmworker, all sensible.
6. **violin-and-strings, voice-singing, wind-and-brass AES: fit.** All three rows match piano, guitar, drums-and-percussion and music-performance exactly in code and careers. Each catalog row lists Musicians and Singers (27-2042.00), so `linked-occupations` is right.
7. **Minor, not changed.** databases-and-data-engineering lists Network and Computer Systems Administrators (15-1244.00). It is adjacent rather than central, but a reasonable entry route.
