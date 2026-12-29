# Review: What reaching Food and Beverage Service 100 opens up (article, draft)

Reviewed 29 Dec 2026 by the Independent Review thread (did not write the article). Branch `articles/food-and-beverage-service`, PR #1075. Files: `articles/food-and-beverage-service.md`, `articles/data/food-and-beverage-service/*` (`pay.csv`, `growth.csv`, `employers.csv`, `charts.json`, `pay.svg`, `growth.svg`, `employers.svg`).

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and checks.** `node tools/check.mjs` passes before and after the fixes ("All checks passed").
2. **Charts against data.** `node tools/article-charts.mjs` reproduces all three SVGs byte for byte, before and after the fixes, and no other article's SVGs changed (`git status` shows only the article). Every CSV row matches the table and text: pay $69,390, $50,980 (all jobs, gray), $44,080, $35,360, $35,230, $34,340, $33,980, $31,200, $31,200; growth +5.8%, +5.8%, +5.4%, +5.3%, +5.0%, +4.5%, +3.5% (all jobs, gray), +3.4%, +2.0%; employers 81%, 4%, 4%, 3%, 2%. Undrawn columns (`soc`, `jobs_2025`, `change_2025_35`, `openings_per_year`) match Table 1.2. The all-jobs `soc` is `00-0000`.
3. **Sources.** BLS Table 1.2 (both parts of the page), the four Handbook pages, the BLS TED of 22 Sep 2026, the NRAEF release, the Court of Master Sommeliers About page and the Yoon IDEAS/RePEc page read with the web tool. The BLS exposure categories page could not be fetched this run (the web tool's permission request timed out); the bullet uses the same facts (four levels, relative, not a forecast of job loss, updated 30 Nov 2026) verified in the Coaching review of 28 Dec and used in other reviewed articles.
4. **Exposure bands.** In `catalog/automation-exposure.csv` (`overall_band`, `driver`): 35-9011.00 higher, robots; 35-3031.00 some, both; 35-3011.00 some, both; 35-3023.00 some, both; 35-9031.00 some, both; 35-3041.00 some, robots; 35-1012.00 some, ai; 11-9051.00 some, ai. Matches the bullet. The `<!-- automation-exposure -->` marker sits on its own line after the exposure bullets.
5. **Crosswalk and rungs.** Checked against `ladders/food-and-beverage-service/ladder.yaml`: `workforce_entry` rung 30 with busser, host and counter worker; serving a section rung 40, every front-of-house station rung 50, person in charge rung 70 (rung titles). Crosswalk: ServSafe Food Handler 30; ServSafe Allergens, ServSafe Alcohol (where the law allows) and SCA Barista Skills Foundation 50; WSET Level 2 Wines 60; ServSafe Manager and Certified Sommelier 70; Advanced Sommelier, WSET Level 4 Diploma or a master's in hospitality management with a record of training service professionals 100; Master Sommelier past 100. All match and are marked as proposals. "What the ladder asks" matches rung 70 hands-2, rung 80 heart-1 and rung 100 heart-1. The rung 100 description matches the calibration note and the rung 100 title.
6. **Wording.** Formal and plain. Status line "Draft — numbers as of December 2026" opens the body. "Kid" and "kids" do not appear; "young person" at the close. No exclamation marks or hype. No career advice; said at the top and the end.
7. **Originality.** Four sentences followed Handbook wording closely and were reworded: the alcohol-age and alcohol-course sentences (Waiters and Waitresses), the responsible-server sentence (Bartenders) and the food safety certification sentence (Food Service Managers). No direct quotes from sources. No other sentence copied from BLS, NRAEF, the Court or Yoon.

## Numbers checked

BLS Employment Projections Table 1.2 (2025 employment and median wage, 2025–35 projections; page dated 27 Aug 2026), thousands in the source:

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Food and beverage serving workers 35-3000: jobs 2025, 2035, %, openings, median | 7,199,200; 7,520,100; 4.5%; 1,420,500; $33,400 | 7,199.2; 7,520.1; 4.5; 1,420.5; $33,400 | OK; group membership now stated (hosts and attendants are in 35-9000, not this group) |
| Waiters and waitresses 35-3031 | 2,284,400; +46,500, 2.0%; 423,100; $35,230 | 2,284.4; 46.5, 2.0; 423.1; $35,230 | OK |
| Bartenders 35-3011 | 762,600; +37,900, 5.0%; 121,200; $34,340 | 762.6; 37.9, 5.0; 121.2; $34,340 | OK |
| Fast food and counter workers 35-3023 | 3,855,900; +223,300, 5.8%; 827,400; $31,200 | 3,855.9; 223.3, 5.8; 827.4; $31,200 | OK |
| Hosts and hostesses 35-9031 | 444,200; +15,300, 3.4%; 107,100; $31,200 | 444.2; 15.3, 3.4; 107.1; $31,200 | OK |
| Dining room attendants and bartender helpers 35-9011 | 546,600; +28,900, 5.3%; 95,300; $33,980 | 546.6; 28.9, 5.3; 95.3; $33,980 | OK |
| Food servers, nonrestaurant 35-3041 | 296,300; +13,300, 4.5%; 48,800; $35,360 | 296.3; 13.3, 4.5; 48.8; $35,360 | OK |
| First-line supervisors 35-1012 | 1,236,400; +67,100, 5.4%; 171,500; $44,080; HS diploma, less than 5 years | 1,236.4; 67.1, 5.4; 171.5; $44,080; same | OK |
| Food service managers 11-9051 | 344,300; +19,900, 5.8%; 38,800; $69,390 | 344.3; 19.9, 5.8; 38.8; $69,390 (30.6% self-employed) | OK |
| Entry for the six serving jobs | no formal credential; no experience; short-term OJT | same | OK |
| Total, all occupations | 170.3 million; +5,917,600, 3.5%; 17,461,800; $50,980 | 170,280.8; 5,917.6, 3.5; 17,461.8; $50,980 | OK |

Other sources:

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Handbook, Food and Beverage Serving and Related Workers: occupations in the group | counter workers, hosts, attendants, nonrestaurant servers | same | OK |
| Same: hourly median, 10th / 90th, May 2025 | $15.24; $10.98 / $20.67 | same | OK |
| Same: employer shares and medians | 81, 4, 4, 3, 2; $15.00, $17.12, $17.02 | 81, 4, 4, 3, 2; $15.00, $17.12, retail $16.72, schools $17.02, hotels $16.82 | OK |
| Same: more 16- to 19-year-olds than any other occupation | yes | yes | OK |
| Same: part-time, shifts, seasonal; training days to weeks and its topics | yes | yes ("several weeks") | OK |
| Same: growth reasons (dining out, takeout, delivery; fast food and casual dining; groceries, hospital and care cafeterias); no technology in outlook | yes | yes | OK |
| Same: replacement openings | "Most openings" | "Many of those openings" | Fixed |
| Handbook, Waiters: $16.94; $8.70 / $31.12; tips included; 85% restaurants and bars; 2% growth tied to self-service technology (kiosks) and carryout | yes | same | OK |
| Waiters: serving age 18 in most states, higher in some; alcohol training a few hours in some states, counties, cities | yes | same | OK; reworded |
| Handbook, Bartenders: $16.51; $9.67 / $35.47; 41% full-service restaurants, 25% bars; responsible-server course; schools, community colleges; optional certification; no technology in outlook | yes | same | OK; reworded |
| Handbook, Food Service Managers: $45,960 / $107,640; 31% self-employed; HS diploma and years of experience; began as cooks, servers, supervisors; food safety certification; FPMC by exam; no technology in outlook; modified 29 Oct 2026 | yes | same | OK; certification sentence reworded |
| Food Service Managers: self-employed "many of them running their own restaurant" | yes | not on the page | Fixed (replaced with the page's 55% in restaurants and bars) |
| Food Service Managers: upscale employers prefer "a two- or four-year degree in hospitality or restaurant management" | yes | page says employers may prefer postsecondary education, especially upscale restaurants and hotels | Fixed |
| TED 22 Sep 2026: 25%, 5.3 million of 21.3 million aged 16–24, July 2026 | yes | same | OK |
| TED: leisure and hospitality "includes restaurants, bars and hotels" | yes | page defines it as arts, entertainment and recreation plus accommodation and food services | Fixed (uses the page's definition) |
| NRAEF, 27 Jun 2024: more than 214,000 students, 2,100 high schools, 50 states and DC, 2023–24, two-year | yes | same; program is "career and technical education" in culinary and restaurant management | Fixed (description) |
| Court of Master Sommeliers: four exams; 299 worldwide; 176 Americas; first exam London 1969 | yes | same | OK |
| Yoon, *Technology in Society* 74 (2023), doi 10.1016/j.techsoc.2023.102336, South Korea: little effect on worker numbers; lower part-time wages and fewer unpaid family members, driven by franchises; independents raised full-time wages | yes | same | OK |
| Yoon: author's reading "rather than replacing less skilled ones" | yes | abstract cites skill-biased technological change and efficiency wage theory | Fixed (states both theories, plainly) |
| BLS exposure page: four levels, SI is BLS's term for AI, relative, not a forecast of job loss, updated 30 Nov 2026 | yes | not refetched this run (see Check 3) | Accepted on prior verification |

## Fixes made
- `articles/food-and-beverage-service.md`:
  - Big picture: names the jobs inside BLS's food and beverage serving workers group, so the 7.2 million figure is not read as including hosts and attendants; "most openings" changed to BLS's "many"; the leisure and hospitality gloss now uses BLS's definition; ProStart described as the release describes it.
  - Where the jobs are: dropped the uncited claim that many self-employed managers run their own restaurant; added the page's 55% share in restaurants and bars.
  - How people get there: alcohol-age, alcohol-course and responsible-server sentences reworded away from the Handbook; the manager education sentence corrected to "education after high school".
  - Degrees and credentials: food safety sentence reworded.
  - AI section: Yoon's interpretation restated to match the abstract.
- No CSV, `charts.json` or SVG changes.

## Follow-ups (not blocking)
1. The NRAEF release says "2,100 high schools" in its summary and "2,100 classrooms" in its body; the article follows the summary. A maintainer could check NRAEF's newer ProStart fact sheet (2025) and cite that instead.
2. The BLS exposure categories page should be refetched in a later run (permission timed out this run).
3. The table's short job descriptions were not checked line by line against each Handbook's What They Do tab; they are plain descriptions.
4. The data links in the captions point to `github.com/.../blob/main/...` and will 404 until the PR merges (as with other articles).
5. `charts.json` `note` fields are still not drawn in the SVGs (open since the Leadership review).
6. The article and the rung 100 text use British "centre" and "at weekends"; other articles mostly use American spelling. A house spelling rule is not in `brand/VOICE.md`; worth a ruling or a check.

## Web use
18: 6 searches; 11 page fetches (BLS Table 1.2 twice, at offsets 0 and 100000; Handbook Food and Beverage Serving twice; Waiters and Waitresses; Bartenders; Food Service Managers; TED; NRAEF release; Court of Master Sommeliers; IDEAS/RePEc), plus 1 fetch refused (BLS exposure categories, permission timed out).

## Ready to merge
Yes, as a Draft, once the `checks` run succeeds.
