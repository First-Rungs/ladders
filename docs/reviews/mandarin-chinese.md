# Review: Mandarin Chinese 0.1.0 (first reference ladder)

Reviewed 4 Dec 2026 by the Independent Review thread (did not write the draft). Pull request #24, branch `ladder/mandarin-chinese`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm ci`, `npm test` (33 pass, 0 fail, including the 4 new check-8/check-7 tests), `node tools/check.mjs` (all pass, 6 ladders) and `node site/build.mjs` (6 ladders, 57 rung pages) pass before and after the fixes.
2. **Field and skill ladders not broken.** Built `origin/main` and this branch side by side: every page of Leadership, Reading, Family History, Skiing and Snowboarding differs only by blank lines. Their feed files are byte-identical before and after the fixes. Schema: `external_standard` accepts null, one object (old form) or a non-empty list; the reference `if/then` now requires it non-null; check 8 still rejects `external_standard` on authored ladders.
3. **Format.** No can-dos on any rung (check 8). Every rung page has a Summary and Evidence. No ages, percentages, points or "children" in rung text; "kids" used. No borrowed brand words. No kid data. No physical risk, so no safety section is needed. Semver 0.1.0 is right for a first draft.
4. **Nothing copied.** Only level names and links appear. The rung summaries are short and in our own words; none reproduces HSK, CEFR or ACTFL descriptor text.
5. **Feed.** `feed/v1/ladders/mandarin-chinese.json` builds; `index.json` shows `can_do_count: 0`. Rungs had no `can_dos` key at all, which would break an adopter that reads `rung.can_dos` (fixed, below).

## The questions the Coordinator asked
1. **Rung 100 = ACTFL Distinguished anchored to Middlebury: defensible, now labelled as our judgment.** The Middlebury Institute's Chinese Translation and Interpretation program exists (MA in Translation and Interpretation, Translation, and Conference Interpretation, Chinese–English), and its how-to-apply page does require "native or near-native" ability in each working language, shown on its Language and Skills Test. Graduates working into and out of Chinese at that level sit at about ILR 4, which is where ACTFL Distinguished sits, so Distinguished = 100 fits the "top master's graduate" bar. But no one has officially linked the degree to an ACTFL level, and the dossier stated it as fact; it now says it is First Rungs' placement. **One real error:** the ladder said the ACTFL OPI "rates speaking anywhere from rung 10 to 100" and listed the OPI as a rung-100 credential. Language Testing International's OPI page says an ACTFL OPI rates "from Novice to Superior". Distinguished is only awarded on ACTFL's reading and listening tests (it appears only in the receptive column of the crosswalk). Fixed.
2. **CEFR via ACTFL's crosswalk: exists and is represented correctly.** *Assigning CEFR Ratings to ACTFL Assessments* (ACTFL PDF, opened) calls these "official correspondences" and "one-directional". Productive column (OPI, OPIc, WPT): Novice Low/Mid = 0, Novice High = A1, Intermediate Low = A2, Intermediate Mid = B1.1, Intermediate High = B1.2, Advanced Low = B2.1, Advanced Mid = B2.2, Advanced High = C1, Superior = C2, no Distinguished row. The ladder matches this exactly. The listening/reading offset note is right too: receptive Superior = C1.2, Distinguished = C2. The PDF also says no outside test has been linked to the ACTFL framework, which supports the HSK caveat. Small addition: the linking studies were run against the 2012 Guidelines and the ladder names the 2024 edition; the dossier now says so.
3. **HSK placement: clearly labelled as our judgment on the ladder page and in the dossier, not claimed as official.** The HSK note in `ladder.yaml` (shown on the ladder page) and the dossier both say so, and the table says "the placements are First Rungs' own". The rung pages did not; each now carries the same one-line note under "Standards at this rung". Verified: chinesetest.cn says HSK 3.0 tests five skills incl. translation at advanced levels and HSK 7–9 is one exam rated into Below 7 / 7 / 8 / 9 under GF0025-2021; the Shanghai Education Commission page backs the 7–9 anchors (postgraduate users, preliminary specialist translating at 7); the GDUT notice backs GF0025-2021 and the five skills. I could not read the Beijing government page (it loads by script), so "HSK 4 is a common entry bar for study in China" is unverified here; it is widely true and low-stakes, but a maintainer should confirm it. The one-level-per-rung spread is generous at the top (some teachers put HSK 6 near B1–B2), which the dossier already flags for expert review.
4. **No descriptor text copied: confirmed** (check 4).
5. **Code sound: yes**, with one gap: rung-page credentials were never rendered on the site (authored ladders put them in the body; reference rung pages keep them only in front matter). Fixed for reference ladders only, so authored pages are untouched.

## Ruling in ops/FOR-JORDAN.md (what a reference rung page holds)
**My recommendation: B**, as the draft proposes. A (table only) loses the page per rung that kids and mentors aim at and that the feed and review form key on. C (the full page minus can-dos) pushes authors into paraphrasing ACTFL/CEFR descriptors under "What it looks like" and "Not yet", which the guardrails forbid. B, as built now, holds: our own short summary, the standards' levels at that rung (built from `ladder.yaml`, so the mapping lives in one place), a note that placements are ours, evidence, credentials and ways to learn.

## Findings, ranked
1. **OPI cannot rate Distinguished (fixed).** Crosswalk note corrected to rungs 10–90; OPI removed from rung 100 credentials; rung 100 evidence says which ACTFL tests can rate Distinguished; its OPI "website" way to learn replaced with the ILR scale page.
2. **Distinguished = 100 stated as fact (fixed).** Dossier now labels it as our placement.
3. **Feed rungs lacked `can_dos` (fixed).** Reference rungs now emit `can_dos: []`; `docs/FEED.md` documents reference ladders and the list form of `external_standard`. Only the Mandarin feed file changes.
4. **Rung pages hid credentials and the "our judgment" caveat (fixed)** in `site/build.mjs`, reference ladders only.
5. **`ops/PACKET.md` still showed `external_standard` as one object (fixed).**
6. **Not fixed, minor:** `feeds: [reading, writing]` names a writing ladder that does not exist yet (check allows it); the draft banner lowercases ladder names ("experts in mandarin chinese"), an existing site behaviour; coe.int returns 403 to link checkers (known, opens in a browser); the Beijing HSK 4 claim is unverified.

## Fixes made
- `ladders/mandarin-chinese/ladder.yaml`, `ladders/mandarin-chinese/rungs/100.md`, `docs/dossiers/mandarin-chinese.md`: findings 1–2.
- `site/build.mjs`, `docs/FEED.md`: findings 3–4.
- `ops/PACKET.md`: finding 5. `ops/LOG.md`, `ops/QUEUE.md`, `ops/FOR-JORDAN.md`: review verdict and recommendation recorded.

## Ready to merge
Yes, as a Draft. The reference-rung-page ruling need not hold up the merge: what is built is option B, and A or C would be a later change.
