# Career coverage: every career leads from a field ladder

Goal: every career in the most complete authoritative occupation and trade lists leads from at least one
First Rungs field ladder. These files record, career by career, which field ladder is the path into it today,
and which ladder still has to be written where none is.

Status: Draft. The mappings are judgments, made and then independently reviewed (see Method). Anyone may
propose a correction by pull request with a one-line reason.

## Files

| File | One row per | Rows |
|---|---|---:|
| `soc-coverage.csv` | O*NET-SOC 30.0 occupation (includes every SOC 2018 detailed occupation) | 1,016 |
| `esco-coverage.csv` | ESCO occupation (European Commission) | 3,043 |
| `isco-coverage.csv` | ISCO-08 unit group, rolled up from its ESCO occupations | 436 |
| `apprenticeship-coverage.csv` | U.S. Registered Apprenticeship occupation (RAPIDS code) | 1,530 |
| `crafts-coverage.csv` | NCCER craft, Canadian Red Seal trade, SkillsUSA skilled and technical contest | 205 |
| `trade-schools-coverage.csv` | Trade taught across large trade schools, Job Corps and the building-trades unions | 151 |
| `gaps.csv` | Ladder to write, ranked | 14 |

Columns in the coverage files:

- `status`: `covered` (a live field ladder is the path), `planned` (the path is a field ladder already in
  `catalog/catalog.csv` that is not yet written), or `new` (no live or catalogued field ladder fits; a new one is proposed).
- `live_ladders`: up to three live ladder IDs, best first.
- `fit`: `direct` when the first live ladder's upper rungs are a recognised path into the career; `partial` when
  a live ladder covers a real part of it but the career needs its own field; `none` otherwise.
- `planned_ladder` / `new_ladder`: the ladder that would make the career `covered`.

## Summary

| List | Careers | Covered by a live field ladder | Covered once a catalogued ladder is written | Needs a new field ladder |
|---|---:|---:|---:|---:|
| O*NET-SOC 30.0 | 1,016 | 1,002 (99%) | 8 (1%) | 6 (1%) |
| ESCO | 3,043 | 3,022 (99%) | 19 (1%) | 2 (0%) |
| Registered Apprenticeship | 1,530 | 1,523 (99%) | 7 (0%) | 0 (0%) |
| NCCER, Red Seal, SkillsUSA | 205 | 205 (100%) | 0 (0%) | 0 (0%) |
| Trade schools and building trades | 151 | 151 (100%) | 0 (0%) | 0 (0%) |

Writing the 39 catalogued field ladders that the gaps point to, plus 1 new field ladder, brings every career
in every list to `covered`, except five O*NET occupations that still need a ladder named: Coroners, Hearing Aid
Specialists, Crossing Guards and Flaggers, Stone Cutters and Carvers, and Cleaners of Vehicles and Equipment. The ranked order is in `GAPS.md`.

## Sources

- **O*NET-SOC 30.0**, `Occupation Data`, `Alternate Titles` and `Sample of Reported Titles`, O*NET Resource
  Center, U.S. Department of Labor, Employment and Training Administration, CC BY 4.0. Read from an unchanged
  public mirror of the `db_30_0_text` release because onetcenter.org was not reachable from the build
  environment; reconcile against the official release when the repository's O*NET data fetch lands.
- **ESCO** occupations and ISCO-08 groups, European Commission, ESCO classification (English, v1.2 series,
  latest modification 15 Dec 2025). ESCO is free to reuse with attribution. Read from a public mirror of the
  official CSV download.
- **Registered Apprenticeship occupations**, U.S. Department of Labor, Office of Apprenticeship, list of
  officially recognized apprenticeable occupations (public domain). Base list from a public mirror of an older
  edition (about 2017 to 2018) plus additions from the March 2020 revision. Known gap: occupations added after
  2020, and post-2018 additions with titles S to Z, are not yet in the file. Refreshed 6 Dec 2026 against the
  official 2020 list (Bulletin 2020-64, apprenticeship.gov): its 37 missing variant codes and 5 S to Z
  additions (42 rows) are in, rows whose code is not on the 2020 list say so in `note`, and 12 occupations added after
  2020 are in with codes read from their bulletins. All 190 occupation bulletins since 2020 are
  listed in `apprenticeship-bulletins.csv`; 92 have a code, 90 of them read in the bulletin (27 Dec 2026). `code_source` there says whether the code was
  read in the bulletin itself or matched by title to a Labor
  Department list of approved occupations (30 Oct 2026). Those lists often drop the CB or HY ending, so list codes are
  marked as not confirmed and are not used in `catalog.csv` or `apprenticeship-coverage.csv`.
- **NCCER** craft curricula (NCCER catalog), **Red Seal** trades (red-seal.ca, 55 trades), **SkillsUSA
  Championships** skilled and technical contests. Titles only.
- **Trade schools**: Job Corps training areas, North America's Building Trades Unions affiliates, Home Builders
  Institute, Associated Builders and Contractors, and the published program lists of large U.S. trade schools.
  Titles only. This list was assembled partly from secondary pages and is indicative, not exhaustive.
- Degree programs (CIP 2020, including the trade families 46 to 49) are covered separately in the degree
  coverage work, which shares the same list of proposed ladders.

Only titles and codes are reproduced. No source's descriptions are copied.

## Method

1. Fifteen mappers, split by SOC major group and ISCO group, mapped every O*NET and ESCO occupation against
   every live and catalogued field ladder (ID, name, scope and existing O*NET links). Three more fetched and
   mapped the apprenticeship, craft and trade-school lists.
2. Proposed new ladders (177 raw names) were merged into 60 fields, and the merge was reviewed for fields that
   are not coherent or that duplicate an existing ladder.
3. Independent review: a separate reviewer checked all 1,016 O*NET rows (9% corrected). A sample of ESCO and
   trade rows showed 14% (ESCO) and 31% (apprenticeship) errors, so every remaining ESCO and apprenticeship row
   then had a second, row-by-row review (11% and 29% corrected). In total 952 rows were corrected.
4. The `score` in `gaps.csv` counts the careers each ladder would close, weighting O*NET occupations 3,
   craft and trade-school trades 2, and ESCO and apprenticeship titles 1. It counts careers, not workers.

## Known limits

- A `covered` career has a ladder whose rungs lead toward it; it does not mean the ladder covers every
  specialty of that career.
- Residual "All Other" occupations are mapped by their sample titles.
- The apprenticeship and trade-school lists have the gaps named under Sources.
