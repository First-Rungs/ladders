# Review: Career sources (data/README.md credits and the BLS Employment Projections 2025-35 file)

Reviewed 6 Dec 2026 by an Independent Review run (did not write the work). Pull request #707, branch `data/career-sources`.

**Verdict: PASS**

## Checks
1. **Credits in data/README.md.** O*NET is credited as the O*NET 31.0 Database with the USDOL/ETA CC BY 4.0 wording and the trademark line; Work Values is credited separately to the O*NET 30.2 Database, and data/onet/30.2/Work Values.txt is present. Each BLS file is named: the one present (data/bls/ep-occupational-projections-2025-35.csv, with its source table title, URL, columns and transcription date) and the three still to add by hand (OEWS national, ep-occupation, ep-onet-crosswalk). The GSS (NORC, Davern et al.) and Census 2018 crosswalk credits are correct and their files are present. The README lists only files that exist or are clearly marked as still to add.
2. **BLS file against the source.** The table at bls.gov/emp/tables/occupational-projections-and-characteristics.htm was read with WebFetch in its three pages (offsets 0, 100000, 200000). 66 rows (plus the six dash rows above) were compared field by field (SOC code, change percent, annual openings, median wage), spread across the whole table: 11-1011 through 11-3121, 11-9151, 13-1121, 13-2081, 15-1299, 17-2071, 17-3022, 19-1032, 19-3034, 19-4061, 21-1093, 25-1031, 25-1071, 25-2011, 25-4011, 27-1023, 27-3011, 29-1011, 29-1128, 29-1211, 29-1222, 29-2036, 29-9092, 31-9096, 33-3052, 35-2019, 37-3012, 39-4011, 39-9099, 41-9021, 43-3099, 43-4199, 43-9022, 45-4011, 47-2071, 47-2221, 47-5011, 49-2022, 49-3051, 49-9062, 51-2028, 51-4031, 51-4192, 51-6064, 51-8091, 51-9083, 53-1041, 53-3032, 53-4013, 53-7011, 53-7062, 51-9199 and 53-7199 (the last line item). **All 66 match.** No mismatches, so no fixes were needed.
3. **Shape.** 830 data rows, no duplicate SOC codes, no summary (xx-0000) rows. Six medians are blank: 27-2011, 27-2031, 27-2042, 27-2091, 27-2099 and 45-3031, where BLS prints a dash (pay published hourly only, or not at all); all six were checked against the table (corrected 6 Dec, during the #732 review; the first version of this review said none were blank). Physician wages such as 29-1211 at 391,490 are printed in full, not top-coded.
4. **Build.** `npm test` and `node tools/check.mjs` pass; the `checks` run is green. The PR changes no site pages.

## Findings
None blocking. Note for later runs: the openings column is in thousands, as the header says; any page that shows it must multiply by 1,000 or say "thousand".
