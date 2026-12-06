# Career satisfaction (Draft)

Each career in `catalog/career-data.csv` can carry one satisfaction band: **higher**, **typical** or **lower**
than U.S. workers as a whole. Careers with too few survey answers carry no band; no band is ever guessed.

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

1. GSS occupations map to SOC 2018 through the U.S. Census Bureau's 2010-to-2018 occupation crosswalk. A Census
   occupation that covers several SOC codes counts toward each, split evenly.
2. For each O*NET-SOC career, its SOC code's answers are pooled. With fewer than 10 answers, the career gets no band.
3. The share "very satisfied" is shrunk toward its SOC minor group (for example 29-1, healthcare diagnosing or
   treating practitioners) as if 30 more answers at the group's rate were added, so small samples cannot produce
   extreme results.
4. Band: **higher** when that share is at least 7 points above all workers (47% very satisfied, 2010 to 2024),
   **lower** when at least 7 points below, otherwise **typical**.

`satisfaction_pct` is the shrunk share very satisfied; `satisfaction_n` the number of answers; `satisfaction_years`
the survey years.

## Limits

- Several O*NET careers share one Census occupation, so they share one result.
- The GSS asks about the respondent's own job; it does not separate early-career from experienced workers.
- Satisfaction is one survey question. Pages should show it as "How satisfied people in this work say they are",
  never as a promise.
