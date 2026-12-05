# Food Safety and Handling: source dossier (0.1.0 draft)

**Kind and size.** The catalog lists `food-handling` as a reference skill ladder in Food & farming that counts toward `culinary-arts` (and `hospitality-management`, not live yet). Food safety already has strong public and accredited standards: the federal four steps for home cooks, youth 4-H food projects, ANAB-accredited food handler certificate programs, ANAB-CFP accredited food protection manager certification, and the FDA Food Code as the model rule behind them. First Rungs therefore writes no can-dos: it maps those levels side by side onto three named rungs, by level name and link only. Shaped like the two live reference skill ladders, CPR and AED and Lifeguarding (`kind: reference`, `size: skill`, version 0.1.0, light rung pages).

**The three rungs.** (1) Safe Food at Home: FoodSafety.gov's clean, separate, cook, chill (HHS with USDA, FDA and CDC) and the 4-H Food and Nutrition project (Wisconsin 4-H as the example; beginner, intermediate and advanced levels all carry food safety). No card. (2) Food Handler Certificate: any ANAB-accredited food handler certificate (ServSafe Food Handler as the best-known example); the Food Code's food employee role. (3) Certified Food Protection Manager: a proctored manager certification from an ANAB-CFP accredited certification body (ServSafe Manager as the example); the Food Code's person in charge.

**What the top means.** The person who answers for a food operation's safety holds a current manager certification. The ladder stops there. HACCP plans and FSMA preventive controls in processing plants belong to food science and food processing ladders; a fourth rung for them was considered and left out (no source opened, and it is plant work rather than handling).

**counts_toward.** culinary-arts 40. Culinary Arts places ServSafe Food Handler at about rung 40 "for food-safety knowledge only" and ServSafe Manager at about 80. Rung 2 here fully meets the food-safety can-do of Culinary Arts 40 (`culinary-arts-40-hands-3`, hot and cold holding and when to throw food out) and the food-safety can-dos at 20 and 30; the rest of rung 40 is group cooking and leading helpers, which no food safety ladder supplies. That follows the CPR precedent (counts_toward names the rung where the credential counts). Rung 3 meets only the food-safety part of Culinary Arts 80, beside an associate degree, apprenticeship and ACF certificates, so counts_toward stays at 40; rung 3 points to 80 in `next`. This is above the batch's usual 10 to 30 because Culinary Arts already set 40 for the food handler card; staying consistent with the live parent wins.

**Placement decisions to check hardest.** (1) All three 4-H levels at rung 1 (youth project work with no workplace certificate). (2) FDA Food Code mapped to its two roles (food employee at 2, person in charge at 3) so the model rule appears in the table; the Food Code page opened did not itself mention those roles, so the role names come from the drafter's knowledge of the code, not an opened page (check this). (3) ANAB food handler accreditation listed as its own standard beside ServSafe, so other accredited providers (StateFoodSafety, Premier Food Safety and others, not opened and not named in the ladder) count the same. (4) The ANAB manager directory page loaded but its list did not render in the fetch, so no certification body other than ServSafe is named.

**Build workaround.** As in CPR, each skill rung file carries `rung: <order>` beside `slug` and `order`, because `site/build.mjs` matches `level_mapping.rung` against the rung file's `rung` field. It can go when the build matches skill rungs by `order`.

**Rung pages.** Light pages (Summary, Evidence, Safety; credentials and ways to learn), option B of the pending reference-ladder ruling, as in Mandarin Chinese, CPR and Lifeguarding. No "What it looks like" or "Not yet".

**Safety.** No temperatures, times or procedures appear anywhere; each comes from the guidance or the course, and the local health department's rule comes first. Rung 1 points to the Culinary Arts rung 15 gate for knives and the stove. Rung 2 notes that paid food work while a minor follows employer and federal and state youth-labor rules, with power slicers, grinders and commercial mixers barred to younger workers (as Culinary Arts 60 and 70 say). No new Safety Gate: a food handler card is a credential, not a hazard, and a reference ladder has no can-dos to attach a gate to.

**Automation check.** Probe thermometers with alerts, cooler loggers and digital checklists now record temperatures; the person still decides what to do when a reading is wrong, and the manager (rung 3) runs and checks those systems.

**Icon.** Own icon, `icons/food-handling.svg`: a dial probe thermometer with a green check in the dial. Culinary Arts' chef's hat fits cooking, not food safety.

## Sources opened (8 web calls: 3 searches, 5 fetches)
- ANAB, Food Protection Manager Certification Body directory: https://anab.ansi.org/resource/food-protection-manager-certification-body-directory/ (loaded; list did not render)
- ANAB, Comparison of Certification Versus Certificate in ANAB-CFP Accreditation: https://anab.ansi.org/certification-certificate
- FDA, FDA Food Code: https://www.fda.gov/food/retail-food-protection/fda-food-code (model rule, four-year editions, latest full edition 2026)
- FoodSafety.gov, 4 steps to food safety: https://www.foodsafety.gov/keep-food-safe/4-steps-to-food-safety
- Wisconsin 4-H, Food and Nutrition project: https://4h.extension.wisc.edu/projects/family-home-health/food-and-nutrition-project/

Reused from live, reviewed ladders and not reopened: ServSafe Food Handler, ServSafe Manager and the ServSafe difference page (Culinary Arts); CDC no raw dough (Bread Baking).
