# Review: opportunities articles, wave5-0 (8 field ladders, draft)

Reviewed 6 Dec 2026 by an Independent Review run (did not draft the batch). Pull request #753, branch `opportunities/wave5-0`. Files: `articles/<id>.md` and `articles/data/<id>/*` for conducting, fashion-design, sculpture, stunt-and-circus-performance, wind-and-brass, basketball, arts-and-entertainment-management and gaming-and-recreation-operations, plus one line in `ops/LOG.md`.

**Verdict: PASS WITH FIXES** (all eight articles)

| Article | Verdict |
|---|---|
| Conducting | PASS WITH FIXES |
| Fashion Design | PASS |
| Sculpture | PASS |
| Circus, Variety and Stunt Performance | PASS |
| Wind and Brass Instruments | PASS |
| Basketball | PASS |
| Arts and Entertainment Management | PASS WITH FIXES |
| Gaming, Amusement and Recreation Operations | PASS WITH FIXES |

## Checks

1. **Structure.** Each article follows `ops/opportunities-backfill/BRIEF.md`: front matter, Draft line with data years, rung 100 paragraph, big picture, jobs table with the all-jobs row ($50,980; +3.5%), growth, how people get there, degrees and credentials ending with the ladder crosswalk, the AI section with the BLS exposure categories bullet, the `<!-- automation-exposure -->` marker, the no-advice sentence and Sources with the accessed date. Every `pay.csv` carries `soc` and `onet_soc`.
2. **New BLS figures.** Read with the web fetch tool on 6 Dec 2026 (May 2025 wages, 2025–35 projections), all match:
   - *Public Relations and Fundraising Managers* (modified 27 Aug 2026): fundraising managers $125,470 ($75,130 / $222,350), 48,800 jobs, +5%, +2,600; openings 9,800 given only with PR managers; bachelor's degree, 5 years or more, "some positions may require a master's degree"; social media line; no AI.
   - *Fundraisers* (modified 27 Aug 2026): $72,550 ($46,630 / $115,820), 140,900, +6%, +7,800, 10,000 openings; bachelor's, no experience; experience such as internships or volunteering preferred; the state registration hedge ("states may require"); no AI.
   - *Gaming Services Workers* (modified 29 Oct 2026): group $37,460 ($24,960 / $83,620), 146,500, +3%, +5,000, 20,200 openings (mostly replacement); gambling managers $93,220, 5,600, +4%, +200; supervisors $63,820, 27,200, +4%, +1,000; dealers $34,320, 88,900, +3%, +3,000; licensing, photo ID, fee, background check and drug test, age varies by state; dealers and supervisors typically a high school diploma, managers vary; online betting "a largely automated process"; no AI.
   - *Data for Occupations Not Covered in Detail* (dated 27 Aug 2026): agents and business managers of artists, performers and athletes 26,900, $82,890, +2,600, +10%; fabric and apparel patternmakers 3,000, $62,750, −500, −15%; entertainers and performers, sports and related workers, all other 43,700, no wage, +2,100, +5%; supervisors of entertainment and recreation workers 109,300, $48,560, +5,800, +5%; amusement and recreation attendants 408,400, $32,150, +15,200, +4%. The table gives no pay range or openings, as the articles say.
3. **Reused figures.** Every other row (music directors and composers, musicians and singers, college art, drama and music teachers, high school teachers, fashion designers, tailors via O\*NET, craft and fine artists, museum technicians and conservators, athletes, coaches and scouts, officials, actors, dancers, producers and directors, event planners, recreation workers) matches main exactly in pay, percentiles, jobs, change and openings, checked by script against every `articles/data/*/` CSV on main. Hourly figures and the reused claims (self-employment shares, live-music demand, AI named for actors and illustrators, video in sports work, officials' registration) match the same text on main.
4. **Charts.** `node tools/article-charts.mjs` redraws every committed SVG byte for byte. Chart values match the CSVs and the tables; hourly-only and unpaid rows are left out of the pay charts and said so.
5. **Small or missing data.** Sports and arts articles do not overstate: each says government statistics do not count the field on its own, names the neighbouring BLS jobs as neighbours, flags group-only percentiles and openings, and says that many people at this level work alongside other jobs. The stunt article shows the other-performers group as "not given" for pay rather than estimating.
6. **Bands.** The "AI and robots, job by job" bullets match `catalog/automation-exposure.csv` for every O\*NET code, including "Not rated" for 27-2099.00 and the higher band for fundraising managers, agents, gambling managers and gambling supervisors.
7. **Crosswalks.** Every rung matches `credential_crosswalk` (and, for Wind and Brass, the ABRSM, RCM and Trinity `external_standard` mappings) in each `ladder.yaml`: for example the LCM diplomas at 60 to 100 on Conducting, the SAG-AFTRA roster past 100 on Circus and Stunt, the USA Basketball Coach License at 60, CPRP at 70 on Gaming. Arts and Entertainment Management has an empty crosswalk and the article says so.
8. **Voice and advice.** Formal and plain; "young people", never "kid" or "kids"; no hype, exclamation marks or Patrol Family words. No career advice. No sentence copied from a source; quotes are short and attributed. BLS hedges stay hedges.
9. **Links.** Non-BLS links opened with curl resolve, except AAAE, SAG-AFTRA and ABRSM (403 to scripts) and Parsons (429, rate limit); all four are the URLs the ladders already cite.
10. **Tests.** `npm test` (254 pass), `npm run check` and `node site/build.mjs` pass.

## Fixes made (separate commit)

- **Gaming.** "BLS says all gaming services workers must be licensed" added "all" and used the group's other name; now "gambling services workers must be licensed", as the page says.
- **Arts and Entertainment Management.** The growth bullet said "each of these jobs" grows 4% to 10%, but the four jobs it lists grow 4% to 6%; the 10% is agents and business managers. Now says so.
- **Conducting.** "Many conductors earn much of their living teaching" was an uncited claim about income; softened to "Many conductors also teach in schools and colleges".

## Left for later

Nothing blocking. No rulings for Jordan.
