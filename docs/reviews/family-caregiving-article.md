# Review: What reaching Family Caregiving 100 opens up (article, draft)

Reviewed 22 Dec 2026 by the Independent Review thread (did not write the article). Pull request #1018, branch `articles/family-caregiving`. Files: `articles/family-caregiving.md`, `articles/data/family-caregiving/*` (`eldercare.csv`, `pay.csv`, `growth.csv`, `charts.json`, `eldercare.svg`, `pay.svg`, `growth.svg`).

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and checks.** `node tools/check.mjs` reports "All checks passed" before and after the fixes (one standing notice about field ladders without `workforce_entry`, unrelated). `npm test` was not run, as instructed; the fixes touch only article text.
2. **Charts against data.** `node tools/article-charts.mjs` reproduced all three committed SVGs byte for byte (`git status` clean afterwards). Every bar label matches its CSV row, and every CSV value matches the article text and table.
3. **Format.** Follows `articles/parenting.md` section by section: draft banner, rung 100 summary, nearest job groups, big picture, unpaid work, jobs table with footnote, growth, how people get there, credentials, AI and robots (with the `<!-- automation-exposure -->` marker on its own line), closing line, dated sources.
4. **Ladder.** Rung 100 summary matches `rungs/100.md`. `workforce_entry` is rung 50 with personal care aide and companion caregiver, as the article says. Rung 60 (care as the hospice or home health nurse directs), rung 80 (needs assessment and support plan with the program's tool) and rung 100 (rules for AI tools and apps) match the can-do text. The crosswalk bullet matches `credential_crosswalk` in `ladder.yaml` (Red Cross 30; PTC participant 50; home health aide training 60; PTC class leader 80; PTC master trainer and master's degree 100).
5. **Exposure bands.** `catalog/automation-exposure.csv`: 21-1093 higher (AI); 21-1022 and 21-1094 some (AI); 31-1121, 31-1122 and 31-1131 lower. Matches the bullet.
6. **Wording.** Formal and plain. "Kid" and "kids" do not appear; the article says "young person". No hype, no career advice (said at the top and the end). Every number is cited.
7. **Originality.** No sentence is copied from a source. Two close paraphrases were reworded (AARP training sentence; see fixes). The BLS exposure bullet and the First Rungs bands bullet are shared house text, as in other articles.

## Numbers checked

| Item | Article / CSV | Source | Result |
|---|---|---|---|
| Eldercare providers, 15+ | 38.2 million, 14% | BLS elcare release, 25 Sep 2025 | OK |
| Cared for a parent; hours on days of care | 47%; 3.9 hours | same | OK |
| Women; daily care | 55%; one in four | same | OK |
| By age (thousands, %) | 2,433 (5.6), 3,376 (7.6), 4,982 (11.4), 7,508 (18.8), 9,974 (24.1), 9,919 (16.8) | BLS elcare Table 1 | OK |
| AARP/NAC: caregivers, sample, growth | 63 million, nearly 1 in 4; 6,858; +20 million since 2015 | AARP release, 24 Jul 2025 | OK; scope fixed (see fixes) |
| AARP: 40+ hours; formal training | nearly 1 in 4; just over 20% | same | OK |
| Table 1.2: HHPCA | 4,677,100; +847,300; +18.1%; 760,500; $35,800; HS diploma, short-term OJT | BLS EP Table 1.2 | OK |
| Table 1.2: nursing assistants | 1,505,900; +39,000; +2.6%; 196,200; $42,260 | same | OK |
| Table 1.2: healthcare social workers | 194,800; +16,500; +8.5%; 16,900; $67,880; master's, internship | same | OK |
| Table 1.2: social and human service assistants | 463,400; +34,200; +7.4%; 48,900; $45,930; HS, short-term OJT | same | OK |
| Table 1.2: community health workers | 64,700; +8,200; +12.7%; 7,000; $51,850; HS, short-term OJT | same | OK |
| Table 1.2: all jobs | 170,280,800; +3.5%; $50,980 | same | OK |
| OOH HHPCA: 10th/90th; industry medians | $27,040 / $45,040; $34,900 to $37,340 | OOH, modified 27 Aug 2026 | OK |
| OOH HHPCA: growth reasons, replacement openings, no diploma for some, state licensing; no mention of AI or robots | as stated | same | OK |
| OOH nursing assistants: 10th/90th; programs; exam and registry | $33,940 / $51,980; as stated | OOH | OK |
| OOH social workers: range for all; aging populations; clinical licensing | $42,790 / $100,090; as stated | OOH | OK |
| OOH CHW; SHSA: 10th/90th | $38,810 / $77,180; $34,200 / $63,290 | OOH | OK |
| 42 CFR 484.80 (2020) | 75 hours; 16 supervised practical; competency evaluation; 12 hours in-service per 12 months | govinfo PDF | OK |
| Powerful Tools for Caregivers | 6 weeks, 8–15, two leaders; 2 days or 15 hours online; two series within a year; master trainer four series, class leader training within six months; ~4,500 leaders since 1998; 70,000+ caregivers; ITCA AAA Region 8, 24 Sep 2025 | CMS-hosted PDF | OK |
| Robots in Japanese nursing homes | ~860 homes; 2017 data; subsidy variation; fewer retention problems; +28% care workers, +39% nurses, ~26% total, all non-regular | Stanford FSI, 17 Aug 2026 | OK; robot types fixed |
| Health Affairs Review citation | authors, 1(1) 1–27, 6 Aug 2026, doi | aimspress page | OK (page gives no figures; article correctly says figures as reported by FSI) |
| NBER w33116 | robots take a growing share of tasks; effort moves to "human touch" tasks; Labour Economics | NBER page | OK |
| JMIR Aging ChatGPT study | ChatGPT-3.5; 60 questions; 3 clinicians; 26/21/13; none lower; comprehensiveness 38/60; one platform (Reddit); raters not blinded; 6 May 2024; authors | JMIR Aging PDF | OK |

## Fixes made
1. **Count of job groups.** The article said "six" nearest job groups (intro, pay bullet, two chart alt texts), but the table and charts have five (home health and personal care aides are one BLS group, 31-1120). Changed to "five".
2. **AARP scope.** "gave ongoing care to a relative or friend in 2025" did not match the release, which counts care in the past year to an adult or child with a complex medical condition or disability. Reworded to match.
3. **AARP training sentence** was close to the release's wording; reworded.
4. **Robot types.** "lifting and transfer aids" is not in the cited FSI item (it says transfer aids); the paper page gives no robot list. Changed to "transfer aids".
5. **"Aide and assistant jobs start with short training"** covered community health workers too; heading changed to "Several of these jobs start with short training."

## Not verified
- BLS Super Intelligence exposure categories page (shared house text, reviewed in earlier articles; not refetched).
- Ladder-side note for the record, not in the article: the rung 80 crosswalk note in `ladder.yaml` says two series "within 15 months of training" (from the issuer's site), while the CMS-hosted PDF says within one year. The article follows the PDF and cites it. A maintainer may want to reconcile the ladder note.
- Three direct fetches of BLS OOH pages were refused (no search provenance); each was then verified through a search-returned URL.

Searches: 6. Fetches: 21 (3 refused, 18 answered).
