# Career sources (fetched 2026-12-06)

Public source files for First Rungs' career facts, fetched by .github/workflows/career-sources.yml.
Do not edit by hand.

- data/onet/31.0/: Includes information from the O*NET 31.0 Database by the U.S. Department of Labor,
  Employment and Training Administration (USDOL/ETA), used under the CC BY 4.0 license. O*NET is a trademark
  of USDOL/ETA. https://www.onetcenter.org/database.html . Work Values from the O*NET 30.2 Database (same credit) in data/onet/30.2/
  (O*NET dropped Work Values after 30.2 and advises using 30.2's). FILES.txt lists the full release.
- data/bls/: not here yet. bls.gov refuses automated downloads, so the BLS files are added by hand:
  data/bls/oews-national-may<YYYY>.xlsx (OEWS national, the newest May release), data/bls/ep-occupation.xlsx
  (Employment Projections occupational tables) and data/bls/ep-onet-crosswalk.xlsx (its O*NET-SOC crosswalk),
  each with its sheets as CSV. Until then pay and outlook stay empty in catalog/career-data.csv.
- data/gss/satjob-by-occ10.csv: counts of answers to the job satisfaction question (SATJOB) by occupation
  (OCC10, Census 2010 codes), survey years 2010 on, tabulated from the GSS cumulative file. The General
  Social Survey (GSS) is a project of the independent research organization NORC at the University of Chicago.
  Davern, Bautista, Freese, Herd and Morgan, General Social Survey 1972-2024, NORC. https://gss.norc.org/
- data/census/occ-2018-crosswalk.xlsx: U.S. Census Bureau 2018 occupation code list and crosswalk
  (Census 2010 codes to SOC 2018). Public domain. https://www.census.gov/topics/employment/industry-occupation/guidance/code-lists.html
- *.csv beside each workbook: each sheet as CSV, converted by the workflow.
