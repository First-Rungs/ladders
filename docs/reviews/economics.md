# Review: Economics 1.0.0 (field ladder, new draft)

Reviewed by the Independent Review subagent (did not write the draft). Pull request #447, branch `parallel-04/economics`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (all pass), `npm run check` (all pass), `node site/build.mjs` (357 ladders), before and after fixes.
2. **Format.** Fourteen rungs (0, 5, 10, 15, 20, 25, 30, then every ten to 100), 4 to 5 can-dos each, head, hands and heart on every rung, mentor checks repeated under "How a mentor checks it". Every can-do starts with "Can" and is observable. No ages, percentages, "kids", Patrol Family words or hype. One historical date reference in an example (rung 40) replaced with "several decades".
3. **Sources opened (WebFetch, 11 calls, one refused by robots).** CEE National Economics Challenge; Federal Reserve National High School Fed Challenge; Federal Reserve College Fed Challenge overview; NABE CBE candidate information; AEA resources for students; EconEdLink; Crash Course economics topic; Khan Academy economics (loads, content not readable); Open Library economics subject; BLS CPI.
4. **Unverified (not opened in this review):** https://fred.stlouisfed.org/, https://ocw.mit.edu/ (also on live ladders), and the drafter-opened pages not reopened (AP Micro and Macro course pages, SJSU MA outcomes, OpenStax, CORE Econ, CEE home, American Business merit badge page); Econ Lowdown, Federal Reserve Education and JA BizTown are reused from live ladders.
5. **Originality.** Wording is First Rungs' own; no College Board, CEE, Federal Reserve, NABE, SJSU or Scouting America text copied or closely reworded.
6. **Icon.** Own icon (axes, supply and demand lines, green equilibrium point) follows brand/ICONS.md: 48 grid, ink stroke 2.25, one green idea, secondary line at .55, distinct from Statistics' bell curve, Mathematics' symbols and the finance neighbours.

## Points checked hardest
- **National Economics Challenge.** CEE confirms two divisions: David Ricardo for first-year economics students, Adam Smith for AP, IB and honors students (and past competitors); teams of three or four with a coach; qualifier exam, state round, semifinals, finals. Ricardo at 40 (first high school course) and Adam Smith at 50 (AP depth) are honest.
- **AP Microeconomics and Macroeconomics at 50 (passing score).** Matches AP United States Government and Politics at 50 on Civics and Government. Rung 50 head can-dos (monopoly deadweight loss, AD-AS with fiscal and monetary policy) sit inside the AP units.
- **High School Fed Challenge.** Grades 9 to 12, a written team research paper on a yearly theme judged by the Federal Reserve Bank of New York, no prior economics needed. There is no presentation, but the draft's rung 50 example had a Fed Challenge judge questioning the learner. Fixed (below). Placement at 50 is fair for a strong paper.
- **College Fed Challenge.** Up to five undergraduates present conditions, a forecast, risks and a monetary policy recommendation, then take judges' questions. About 60 to 70 is right; listed at 70 with that note.
- **Degrees and CBE.** Bachelor's at 70 and master's at 100 match Civics and Government. NABE's CBE needs two years of applied work, NABE membership, an exam and two courses, so it belongs in the Beyond 100 note; the note now says so precisely.
- **Merit badge.** American Business is listed only as an external credential at 40, with a note limiting it to its economic-system parts, exactly as Accounting and Entrepreneurship list it at 40. Its title is not used as a rung title or wording. The source `used_for` line was made to match the siblings' form.
- **Neighbours.** No duplication: banks at 25 are what banks do in the economy (Personal Finance 30 is the learner's own account); shares at 30 are how savings reach firms (Finance and Investing 20 is portfolios); price comparison at 10 asks why prices differ. No bookkeeping or venture running. Real money: play money and tokens only, stock simulations as Finance and Investing 20, any real-money investing while a minor as Finance and Investing 40 (custodial account, adult decides each trade). No new gate needed.
- **Neutrality.** Can-dos at 20, 30 and 40 separate "is" from "should" and ask for each side; mentor checks judge balance, not the side. Two examples leaned on contested or two-party framing (fixed).
- **Calibration.** 0 to 30 are fine-grained and each a real step (choice, opportunity cost, money and prices, production and specialization, markets and trade, incentives and banks, supply and demand plus macro measures). 50 ends Explore; 60 to 80 Commit (intermediate theory, thesis, analyst work); 90 and 100 Master. 100 is a true master's-level economist. Automation check sound (70, 90).

## Findings, ranked
1. **Rung 50 example misdescribed the High School Fed Challenge (fixed).** It is a written paper with no judges' questioning; the example now has the team write the paper and the teacher question the learner. The crosswalk note now describes the program as its page does.
2. **Neutrality of examples (fixed).** Rung 60's regression of unemployment on the minimum wage reported a result on a live policy dispute; replaced with house prices and distance from a city centre. Rung 100's "legislators of both parties" assumed a two-party system; now "from different parties".
3. **Open Library link titles overstated (fixed).** The economics subject page shows adult titles, not picture books; rungs 0 and 5 now say a parent or librarian picks first readers that fit.
4. **Minor wording (fixed).** Rung 0 heart can-do "without a tantrum" reworded to a calm, observable form; rung 40 "back to the 1970s" made undated; College Fed Challenge and CBE notes made exact.

## Fixes made
- `ladders/economics/rungs/000.md`, `005.md`: Open Library titles; 0-heart-1 wording.
- `ladders/economics/rungs/040.md`, `050.md`, `060.md`, `100.md`: examples as above.
- `ladders/economics/ladder.yaml`: Fed Challenge and College Fed Challenge notes, Beyond 100 CBE note and its source line, merit badge source line.
- `ladders/economics/CHANGELOG.md`, `docs/dossiers/economics.md`: the above, and links checked at review.

## Ready to merge
Yes, as a Draft. No Safety Gate is needed: real money stays out through the existing Finance and Investing 20 and 40 rules, and human-subjects studies at 90 and 100 go through ethics review. Nothing held for Jordan; the side file's Follow-ups (ICON-MAP row, optional feeds back-links, institutions rows) are correct.
