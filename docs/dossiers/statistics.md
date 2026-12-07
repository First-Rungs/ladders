# Statistics: source dossier (1.0.0)

Drafted 7 Dec 2026 by the Ladder Factory (drafted with AI; status draft until Independent Review and an expert in statistics review it).

**Scope.** The science of learning from data when answers vary: statistical questions, study design (samples, surveys, experiments, observational studies), probability, modelling, estimation and testing, Bayesian inference, causal reasoning, communicating uncertainty, reproducible statistical computing and ethics. Proof and probability theory studied for their own sake stay in Mathematics. Data pipelines, databases, production machine learning and analytics products stay in Data Science and Analytics and in Databases and Data Engineering. Data and Statistics Basics counts toward rung 20.

## How 100 was anchored

- **Master's program outcomes.** The University of Iowa's MS in Statistics outcomes (theory behind common methods, choosing methods for the data, applying them well, spotting poor practice, helping non-statisticians collect and interpret data, communicating results) and Stanford's MS in Statistics aims (probability, theoretical and applied statistics, independent work, consulting or capstone) set the shape. Cal Poly's MS outcomes, read through a stored copy, agree (choosing and justifying methods, reading software output with care, collaborating with researchers); its catalog page did not load from this run, so it is not cited in ladder.yaml.
- **What rung 100 asks.** Master's-depth theory and methods including generalized linear, mixed and Bayesian models; a causal method chosen for a question about cause, with its assumptions and a sensitivity analysis; a study designed with power, measurements and an analysis plan and defended to a review board or funder; a reproducible analysis that directs software and AI tools, every number traceable; uncertainty explained so decision-makers can act; honesty under pressure (ASA Ethical Guidelines for Statistical Practice). All can-dos are written fresh; no outcome text is reused.
- **Credentials.** The ASA's GStat recognizes an advanced degree with no experience required, so it sits at 100. The ASA's PStat asks for an advanced degree and at least five years of statistical work; the Royal Statistical Society's CStat asks for an accredited or equal degree and at least five years in a statistical role (both routes). A highly capable 24-year-old with a fresh master's cannot hold either, so both sit past 100 and appear in the Beyond 100 note. The RSS's GradStat recognizes a statistics-based degree and sits at 80.

## How 50 and the middle were anchored

- **Rung 50: AP Statistics.** The College Board's course (revised for 2026-27 to match introductory college statistics) has five units (one-variable data and collecting data; probability; inference for proportions; inference for means; regression) and four skill categories (formulate questions, collect data, analyse data, interpret results). Rung 50 asks for that toolkit chosen and checked with care, plus checking a tool's output. It closes the Foundations zone.
- **Rungs 60 to 80.** The ASA's Curriculum Guidelines for Undergraduate Programs in Statistical Science (2014) name five areas a graduating major needs: statistical methods and theory, data management, computation, mathematical foundations and statistical practice. Rung 60 is early college (probability distributions, multiple regression, reproducible code, a written analysis plan), rung 70 upper-level major (likelihood, generalized linear models, designed experiments, bootstrap, Exam P for probability only), rung 80 a strong graduate (theory linked to assumptions, a messy-data report, survey design, presenting to non-statisticians, ethics). The GAISE College Report (2016) informs 50 and 60.
- **Rung 90.** First-year master's depth: matrix linear models, mixed and hierarchical models, Bayesian modelling with convergence and posterior predictive checks, supervised consulting, reviewing others' and AI-made analyses.

## How 0 and the bottom were anchored

GAISE II (ASA and NCTM, 2020) builds statistical problem solving as a cycle (formulate a question, collect or consider data, analyse, interpret) across three levels. Rung 10 is early Level A (a question whose answers vary, tallies, picture and bar graphs). Rung 20 is Level A into B (centre and spread, sample-to-sample variation, a full investigation); it equals the top rung of Data and Statistics Basics. Rung 30 is Level B (comparing groups, two-way tables and scatterplots, simulation of chance, random samples). Rung 40 starts Level C (randomized experiments, confounding, normal distributions, randomization tests). Rung 0 is "Before the first data question": sorting and counting objects, which rung 10 turns into a real question.

## Calibration against neighbours

- **Mathematics.** Mathematics puts confidence intervals and significance tests at 60 within a calculus rung and places 100 at a master's in mathematics with proof at the centre. Here inference reaches 50 because Statistics is the field's own ladder and spends its lower rungs on design and inference; the upper rungs ask for derivations (rung 70) only where a statistician uses them, never proof for its own sake.
- **Data Science and Analytics.** Data Science places AP Statistics at 40 and an entry analyst at 50, because its first job opens from a portfolio of data handling and reporting. Statistics places AP depth at 50 and the first job at 80, because statistician-track roles open from a statistics degree. Data Science 100 leads data science projects and machine learning for an organization; Statistics 100 designs studies and defends inferences. The two meet at 20 (both take Data and Statistics Basics) and diverge after 40.
- **Breadth and family.** Sciences & math, beside Mathematics. Breadth row already present (life 30, work 35).

## First job (workforce_entry)

Rung 80, method `job-data`. O*NET's Statistical Assistants profile (Job Zone Four; most respondents say a bachelor's degree is required; sample titles include research assistant, research associate and statistical technician) matches a strong graduating major. O*NET's Statisticians profile and the ASA's credential structure (GStat for an advanced degree) put statistician roles at the master's level, rung 100. Roles: statistical assistant, research assistant, junior statistical analyst. The BLS Occupational Outlook Handbook page was not opened (the permission request timed out), so it is not cited.

## Who masters this field

From the `statistics` row of catalog/field-traits.csv, rebuilt with six careers (Statisticians, Biostatisticians, Survey Researchers, Epidemiologists, Actuaries, Data Scientists). Distinctive styles lead: Intellectual Curiosity (+1.56), Innovation (+1.1), Tolerance for Ambiguity (+0.9); then Attention to Detail and Integrity from the top styles. Interests I and C lead (I 6.35, C 5.17, S 2.57), so the Holland code is ICS. Work values: Independence, Achievement, Recognition.

## Automation check

Software and AI tools compute summaries, fit regressions and draft reports. No can-do asks the learner only to compute. Rung 50 asks the learner to check a tool's answer against design and conditions; rung 60 to write a rerunnable analysis and a plan made before the result; rung 90 to review AI-made analyses; rung 100 to direct software and AI tools and stand behind every number.

## Safety

No physical risk. The risk is to the people behind the data. Parent notes (`tier: note`), following the Data Science precedent: rung 20 (surveys outside the family go through a school, club or program with a responsible adult's approval, anonymous, nothing sensitive), rung 80 (real organizational data stays under its privacy rules) and rung 90 (consulting on studies of people follows the institution's ethics review). Experiments at rung 40 use plants or objects, not people. No Safety Gate: no can-do asks the learner to meet people outside the family in person on their own, so nothing goes to ops/FOR-JORDAN.md.

## Icon

The existing `icons/statistics.svg` (a bell curve over a baseline, the mean drawn as a dashed green line) fits brand/ICONS.md: the 48 by 48 canvas, ink strokes at 2.25, one green idea, readable at 24 px, and the thing a learner would draw for the field. Data and Statistics Basics already shares it, as the icon guide asks for a skill and its field. The ladder id equals the icon name, so ladder.yaml needs no `icon:` field.

## Sources opened this run

- ASA, Accreditation (PStat and GStat); RSS, GradStat and Routes to Chartered Statistician
- ASA, Curriculum Guidelines for Undergraduate Programs in Statistical Science
- University of Iowa, Statistics MS learning outcomes; Stanford, Statistics MS learning outcomes; Cal Poly, Statistics MS outcomes (stored copy, not cited)
- College Board, AP Statistics (AP Central)
- ASA, GAISE reports page (GAISE II and the College Report links)
- O*NET OnLine, Statistical Assistants
- Every ways-to-learn and credential link was checked with a browser user agent on 7 Dec 2026.

Note for maintainers: `https://www.amstat.org/education/census-at-school`, used by 18 other ladder files, now returns 404; this ladder links to `https://ww2.amstat.org/censusatschool/`, which loads.
