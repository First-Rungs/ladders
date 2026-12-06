# Review: opportunities articles, wave5-1 (8 field ladders, draft)

Reviewed 6 Dec 2026 by an Independent Review run (did not draft the batch). Pull request #745, branch `opportunities/wave5-1`. Files: `articles/<id>.md` and `articles/data/<id>/*` for health-administration, allied-health-technology, management, marketing, tourism-recreation-and-sport-management, apiculture, fermentation-and-brewing and fisheries-and-aquaculture, plus one line in `ops/LOG.md`.

**Verdict: PASS WITH FIXES** (all eight articles)

| Article | Verdict |
|---|---|
| Health Administration | PASS WITH FIXES |
| Allied Health Technology | PASS WITH FIXES |
| Management | PASS |
| Marketing | PASS |
| Tourism, Recreation and Sport Management | PASS WITH FIXES (data file only) |
| Beekeeping and Apiculture | PASS WITH FIXES |
| Fermentation and Brewing | PASS WITH FIXES (data file only) |
| Fisheries and Aquaculture | PASS WITH FIXES (data file only) |

## Checks

1. **Structure.** Each article follows `ops/opportunities-backfill/BRIEF.md`: front matter, Draft line with data years, rung 100 paragraph, big picture, jobs table with the all-jobs row ($50,980; +3.5%), growth, how people get there, degrees and credentials ending with the ladder crosswalk, the AI section with the BLS exposure categories bullet, the `<!-- automation-exposure -->` marker, the closing sentence and Sources with the accessed date. `pay.csv` carries `soc` and `onet_soc`.
2. **Charts.** `node tools/article-charts.mjs` redraws every committed SVG byte for byte, before and after the fixes. Chart values match the CSVs and the tables.
3. **New BLS figures.** Every new figure was read on its Handbook page with the web fetch tool on 6 Dec 2026 (May 2025 wages, 2025–35 projections): medical and health services managers; health information technologists and medical registrars; medical records specialists; medical secretaries (with the 314,400 group openings); respiratory therapists; cardiovascular technologists and technicians; surgical assistants and surgical technologists (8,600 openings given only together); human resources managers; administrative services managers (36,100 openings with facilities managers); marketing managers and advertising and promotions managers (36,300 together); public relations managers (9,800 with fundraising managers); meeting, convention and event planners; travel agents; farmers, ranchers and other agricultural managers; animal farmworkers (111,500 for all agricultural workers); food science technicians (7% in beverage and tobacco manufacturing, $63,270 there); agricultural technicians; food scientists and animal scientists (2,700 openings for the group). Pay, percentiles, jobs, percent change, numeric change and openings all match. Entry education, experience, licensing and certification wording match, and BLS hedges are kept as hedges.
4. **AI text.** The quoted or paraphrased AI lines match their pages: medical coding "may affect the demand"; secretaries and AI tools; ad blockers "may further soften demand" and AI in advertising; AI and social media for public relations specialists (page modified 30 Nov 2026); travel agents (online tools including AI "may limit demand", and AI may make administrative and marketing tasks more efficient); robotic surgical equipment for surgical technologists. Pages said not to name AI do not name it.
5. **USDA *Honey* (13 Mar 2026).** Read directly: 27,000 apiary workers in 2025 (paid and unpaid), 2.41 million honey-producing colonies (down 7%), 116 million pounds, pollination income $225 million. All match.
6. **Reused figures.** Every row listed as reused (top executives, management analysts, market research analysts, public relations specialists, recreation workers, coaches and scouts, tour and travel guides, farmers, animal farmworkers, animal scientists, agricultural and food science technicians, food scientists, zoologists and wildlife biologists, biological technicians, microbiologists, conservation scientists, fishing and hunting workers) matches main exactly in pay, percentiles, jobs, percent change and openings. Seven growth rows had left the numeric-change column blank; it is now filled with main's values (see fixes).
7. **Bands.** The "AI and robots, job by job" bullets match `catalog/automation-exposure.csv` for every O*NET code, including the split for tour guides and escorts (some) and travel guides (higher), and fishing and hunting workers (some).
8. **Crosswalks.** Every rung named in the crosswalk bullets matches `credential_crosswalk` in each `ladder.yaml` (for example RHIA at 70 on Health Administration and at 90 on Allied Health Technology; CPRE and the Certified Fisheries Professional beyond 100).
9. **Voice and advice.** Formal and plain; "young people", never "kid" or "kids"; no hype, exclamation marks or Patrol Family words. No career advice; each article ends with the no-advice sentence. No sentence is copied from a source; short attributed quotes only. Some sentences repeat First Rungs' own wording from reviewed articles on main (for example the commercial fishing license line from Fishing and Angling), which is fine.
10. **Links.** Non-BLS links were opened with curl. All resolve except the NBRC exams page (404), fixed below. CAHME, AFS, AMA and PMI answer 403 to scripts; the same links are already on main.
11. **Bookkeeping.** The PR does not touch `ops/opportunities-backfill/claims.csv`, which has no status column; nothing in it marks any ladder done. The first eight claimed ladders still without an article (earth-science-and-geology, conducting, fashion-design, sculpture, stunt-and-circus-performance, wind-and-brass, basketball, arts-and-entertainment-management) remain unclaimed by any open PR or branch and are free for a later wave.

## Fixes made (separate commit)

- **Health Administration.** The growth paragraph said BLS points only to technology for manager growth. The page leads with an aging population and adds technology, changing rules and new care models; the sentence now says so.
- **Allied Health Technology.** `https://www.nbrc.org/examinations/` returns 404; replaced with the NBRC home page. The same dead link appears seven times in the Allied Health Technology ladder files (not touched here; outside a reviewer's files for this batch).
- **Beekeeping and Apiculture.** "Most farmers learn by working" hardened BLS's "typical"; now "Farm managers often learn by working." The USDA apiary worker count now says it covers operations with at least five colonies, as the report's method states.
- **Growth CSVs.** Filled the blank numeric change for coaches and scouts (18,100), tour and travel guides (3,900), food scientists and technologists (900), microbiologists (1,300), biological technicians (5,500), conservation scientists (1,500) and fishing and hunting workers (−1,200), to match main. Charts are unchanged.

## Left for later

- The NBRC exams link in the Allied Health Technology ladder files (404) needs a patch in the ladder itself.

No rulings for Jordan.
