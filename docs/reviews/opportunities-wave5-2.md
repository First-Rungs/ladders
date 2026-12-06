# Review: opportunities articles, wave5-2 (8 field ladders, draft)

Reviewed 6 Dec 2026 by an Independent Review run (did not draft the batch). Pull request #758, branch `opportunities/wave5-2`. Files: `articles/<id>.md` and `articles/data/<id>/*` for chiropractic-and-osteopathy, complementary-and-integrative-health, creative-arts-therapy, gerontology, midwifery, optometry-and-vision-care, prosthetics-and-orthotics and criminal-justice-and-corrections, plus one line in `ops/LOG.md`.

**Verdict: PASS WITH FIXES** (all eight articles)

| Article | Verdict |
|---|---|
| Chiropractic and Osteopathy | PASS |
| Complementary and Integrative Health | PASS WITH FIXES |
| Creative Arts Therapy | PASS WITH FIXES |
| Gerontology | PASS WITH FIXES (link only) |
| Midwifery | PASS |
| Optometry and Vision Care | PASS WITH FIXES (link only) |
| Prosthetics and Orthotics | PASS WITH FIXES |
| Criminal Justice and Corrections | PASS WITH FIXES |

## Checks

1. **Structure.** Each article follows `ops/opportunities-backfill/BRIEF.md`: front matter, Draft line with data years, rung 100 paragraph, big picture, jobs table with the all-jobs row ($50,980; +3.5%), growth, how people get there, degrees and credentials ending with the ladder crosswalk, the AI section with the BLS exposure categories bullet, the `<!-- automation-exposure -->` marker, the closing no-advice sentence and Sources with the accessed date. `pay.csv` carries `soc`.
2. **Charts.** `node tools/article-charts.mjs` redraws all sixteen committed SVGs byte for byte. Chart values match the CSVs and the tables.
3. **New BLS figures.** Read on each Handbook page with the web fetch tool on 6 Dec 2026 (May 2025 wages, 2025–35 projections): chiropractors; massage therapists; recreational therapists; healthcare social workers (pay range and 69,100 openings only for all social workers, footnoted); optometrists; opticians; ophthalmic laboratory and medical appliance technicians (pay range $35,230 to $74,440 and 7,100 openings only for the whole group, footnoted); orthotists and prosthetists; police and detectives (group); college criminal justice and law enforcement teachers (subject figures: $76,590, 15,700, +2%, +200; range and 103,300 openings for all postsecondary teachers, footnoted); probation officers and correctional treatment specialists; correctional officers and jailers and bailiffs (each with its own percentiles; 30,000 openings only together). Median pay, percentiles, jobs, percent change, numeric change and openings all match. Growth comparisons ("more than four times", "about three times", "much faster") match BLS's own wording or the figures.
4. **Reused figures.** Physicians and surgeons, medical and health services managers, social and community service managers, health education specialists, registered nurses and nurse midwives (8,200; +11%; 900; $134,040; group range $102,190 to $224,490; 32,200 group openings) match main exactly (`articles/data/nursing/`, health-administration and other merged articles) and the Handbook pages.
5. **Where BLS has no data.** The articles say so plainly and borrow nothing: acupuncturists and naturopathic doctors (no Handbook page), art, music, dance/movement and drama therapists (recreational therapists shown as the one counted job, with an explicit line that its figures are not stretched to cover them), Certified Midwives and Certified Professional Midwives (no separate figures), and osteopathic physicians (counted only within all physicians and surgeons, with the UK osteopathy distinction stated).
6. **Health care and licensing.** No article claims any treatment works; the Complementary and Integrative Health article speaks only of jobs, training, licensing and judging evidence. Licensing lines keep BLS's hedges: "all states" only where BLS says it (chiropractors, optometrists, clinical social workers); "most states" for massage regulation and APRN national certification; "some states" for opticians, orthotists and prosthetists, and correctional officer certification; "a small number of states" for recreational therapists. Acupuncture and naturopathic licensing are described as varying by state, and "Not every state licenses" naturopathic doctors. The NCCAOM's renaming to NCBAHM was confirmed (nccaom.org now redirects to ncbahm.org).
7. **AI text.** Every "does not name AI" line was confirmed on its page. Quoted or paraphrased lines match: lens-manufacturing automation limiting opportunities; design software and automated machinery for medical appliance technicians; electronic monitoring and restricted-database searches; the AI fact sheet's four concentrated groups (27 Aug 2026).
8. **Crosswalks.** Every rung named in the crosswalk bullets matches `credential_crosswalk` in each `ladder.yaml`.
9. **Voice and advice.** Formal and plain; "young people", never "kid" or "kids"; no hype, exclamation marks or Patrol Family words. No career advice. "What they do" cells are short paraphrases; no sentence is copied from a source.
10. **Links.** Non-BLS links opened with curl. Fixed below: the ABO-NCLE certification page (404), the AMTA requirements page (404 without its trailing slash), `www.nctrc.org` (times out; `nctrc.org` answers), and the NAB HSE FAQ (redirect loop). The American Heart Association and NOVA answer 403 to scripts; the pages exist.
11. **Checks.** `npm test`, `npm run check` and `node site/build.mjs` pass.

## Fixes made (separate commit)

- **Complementary and Integrative Health.** "Other common requirements include" hardened BLS's "may include"; now "other requirements may include".
- **Creative Arts Therapy.** Two AI bullets had run together on one line; split. Links labelled "Art Therapy Credentials Board", "Certification Board for Music Therapists" and "Dance/Movement Therapy Certification Board" went to the American Art Therapy, Music Therapy and Dance Therapy Associations' pages; the boards are still named, and the links now carry the associations' names. AMTA and NCTRC links repaired.
- **Prosthetics and Orthotics.** "Grow a little more slowly than all jobs" for medical appliance technicians: BLS gives +3% but +400 on 11,300 jobs, about 3.5%; now "grow 3%, close to the rate for all jobs".
- **Criminal Justice and Corrections.** "Some federal agencies, including the Federal Bureau of Prisons" went beyond the page, which names only the Bureau; now states the Bureau's requirement. The community-corrections line keeps BLS's "in certain situations".
- **Gerontology; Optometry and Vision Care.** NAB HSE link now `nabweb.org/seeking-licensure/hse`; ABO-NCLE link now the ABO-NCLE home page.

## Left for later

- The coordinator's band step (`onet_soc` column and the "AI and robots, job by job" bullet from `catalog/automation-exposure.csv`) has not been run on these eight articles; it needs its own check when added.
- The same dead links (ABO-NCLE basic certification, NAB `hse-faq`, AMTA requirements without the trailing slash, `www.nctrc.org`) appear in the dental-and-optical-technology, gerontology and creative-arts-therapy ladder files, outside this batch.
- `node tools/article-charts.mjs` redraws `articles/data/writing/pay.svg` and `growth.svg` differently from main; not part of this batch, left untouched.

No rulings for Jordan.
