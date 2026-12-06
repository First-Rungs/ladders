# Career satisfaction (Draft)

Each career in `catalog/career-data.csv` can carry one satisfaction band: **higher**, **typical** or **lower**
than U.S. workers as a whole, with its scope: the career itself, or its occupation group when too few people in
the career itself answered. Careers whose group also has too few answers carry no band.

## Source

The General Social Survey (GSS) is a project of the independent research organization NORC at the University of
Chicago. Since 1972 it has asked working adults: "On the whole, how satisfied are you with the work you do? Would
you say you are very satisfied, moderately satisfied, a little dissatisfied, or very dissatisfied?" (SATJOB).
First Rungs uses survey years 2010 on, weighted with the GSS's own weight (WTSSPS), tabulated by occupation
(OCC10, Census 2010 codes) by `.github/workflows/career-sources.yml` on the `data/career-sources` branch. Only
answer counts by occupation are kept; no respondent rows.

Citation: Davern, Bautista, Freese, Herd and Morgan, General Social Survey 1972-2024 [machine-readable data file],
NORC at the University of Chicago. https://gss.norc.org/

Glassdoor and similar review sites are not used: their terms bar reuse of their data.

## Method (`tools/career-data.mjs`)

1. Each GSS occupation (Census 2010 code) is matched to SOC 2018 through its own 2010 SOC code: unchanged codes map
   directly; changed, split or residual ("all other") codes take the SOC 2018 codes the Census Bureau's 2010-to-2018
   crosswalk lists for them. When one GSS occupation covers several SOC codes, each of those careers takes that
   occupation's whole result, because the survey cannot tell them apart.
2. A career needs at least 30 answers for a band of its own (`satisfaction_scope` = `career`). Otherwise it takes
   the result of its SOC minor group, for example 47-2, construction trades workers (`satisfaction_scope` = `group`),
   when that group has 30 or more answers. Pages must name the group when they show a group-scope band.
3. The band compares the weighted share answering "very satisfied" with all workers (47%, 2010 to 2024).
   **Higher** or **lower** only when the 90% interval around that share, widened for the survey's weighting
   (design effect 1.5), lies wholly above or below 47%. Otherwise **typical**. A typical band can mean the
   sample is too small to tell, not that the career is average.

`satisfaction_pct` is the weighted share very satisfied for the career or group; `satisfaction_n` is the number
of people who answered (unweighted); `satisfaction_years` the survey years.

## Limits

- Several O*NET careers share one Census occupation, so they share one result, and every career with a group-scope
  band shares its group's result.
- A group result can hide a career that differs from its group (roofers within construction trades, for example).
- The GSS moved most interviews to the web in 2021; answers may not be fully comparable across that change.
- One GSS category, military with rank not specified, matches no SOC code and is left out.
- The GSS asks about the respondent's own job; it does not separate early-career from experienced workers.
- Satisfaction is one survey question. Pages should show it as "How satisfied people in this work say they are",
  never as a promise.
