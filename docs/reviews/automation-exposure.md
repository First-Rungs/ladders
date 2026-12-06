# Review: Automation exposure bands (Draft, method ae1)

Reviewed by the Independent Review (a separate agent that did not write the draft). Pull request #468, branch `research/automation-exposure`. Report only; nothing was changed on the branch except this file.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `node tools/automation-exposure.mjs --from /tmp/src --check` reports up to date. `node --test tests/automation-exposure.test.mjs`: 3 pass, 0 fail. Counts in ops/LOG.md (325 careers: 140 higher, 157 some, 27 lower, 1 unrated) match the file.
2. **Source copies.** `occ_level.csv` and `ai_applicability_scores.csv` are byte-identical to the current `main` files on GitHub. The robot file is 47,761 bytes; Hugging Face lists `robot_exposure_occupations.csv` at 47.8 kB, so the sizes agree only to the precision shown. The Hugging Face download timed out from here, so byte identity is unverified.
3. **Parsing.** Quoted titles with commas parse correctly (for example "Transportation, Storage, and Distribution Managers"). All three files: no duplicate codes, no empty or non-numeric scores, no badly formed codes.
4. **Percentiles.** The math is correct: ties count half, and the value is rounded before banding, so the published number always matches its band.
5. **Fallbacks.** The SOC-group average never fires in ae1. It would average sibling percentiles with equal weight, which is reasonable. For Microsoft it cannot fire at all, because every Microsoft key ends in `.00`, so the parent step always catches it first.
6. **Originality.** No source text is copied. The scale and measure descriptions are paraphrased, and career titles come from O*NET through `careers.csv`.
7. **Exposure versus job loss.** The "Exposure is not job loss" section is clear. The doc says only bands are for display, and the limits section is honest.
8. **Voice.** No "kids", no exclamation marks and no hype words. It meets VOICE.md.

## Facts verified
- **GPTs are GPTs: verified.** MIT License, Copyright (c) 2024 OpenAI (LICENSE file). `dv_` columns are the GPT-4 ratings (README).
- **Working with AI: verified.** CC BY 4.0, Bing Copilot data and 785 SOC codes (README).
- **Robot index: verified.** CC BY 4.0, authors Legate-Yang and Massenkoff, the E0 to E3 scale and time-share averaging (Hugging Face README). The article (anthropic.com/research/what-work-can-robots-do, 30 Sep 2026) adds "at least half of a task's examples, weighted by time" and that robots are cost-competitive for 0.3% of tasks.
- **Canaries in the Coal Mine: verified.** The paper says the effect runs mainly through reduced hiring of young workers (revised 12 Aug 2026).
- **Not checked: unverified.** Science 384 citation details, the Microsoft "2024 to 2025" data window, the Frey and Osborne, Felten, ILO, Webb, Autor and Dorn, and Brookings license claims, and Massenkoff and McCrory (2026).

## Face validity (12 careers)
- **Higher, AI:** Software Developers (91), Customer Service Representatives (93), Writers and Authors (99), Accountants (77) and Graphic Designers (75).
- **Some:** Registered Nurses (44), Elementary Teachers (55) and Lawyers (61).
- **Higher, robots:** Agricultural Equipment Operators (2.13).
- **Some, robots:** Plumbers (0.51) and Welders (0.96, just under the higher cut).
- **Lower:** Physician Assistants (32).

All are plausible. The odd ones are Legislators (higher, 70) and Drywall Installers (higher, robots, 1.08), and both follow from the sources.

## Fixes, ranked
1. **Microsoft codes that cover several occupations (code).** 6 of the 7 careers flagged `m:missing` are rated by Microsoft under a code that groups several occupations:
   - 13-1021 is under 13-1020.
   - 21-1014 is under 21-1018.
   - 25-9042 is under 25-9045.
   - 29-2011 is under 29-2010.
   - 39-7011 and 39-7012 are under 39-7010.

   Add a step that tries `XX-XXX0` and a small explicit map, and flag it `m:broad`. In the doc, change Microsoft's coding to "SOC 2018, 6-digit, with some grouped codes". Change "uses the same O*NET codes" to say that Microsoft uses SOC codes mapped by prefix.
2. **Robot index validation (doc).** The doc says the robot index was "checked against human ratings". This is unsupported: the article validates the index with a 50-year historical backtest. Reword the sentence or mark it unverified.
3. **β definition (doc).** β is E1 + 0.5·E2 (repository README). Say "tasks a language model alone could do at least twice as fast, plus half credit for tasks needing tools built on it".
4. **Licenses and credits (doc).** Write "CC BY 4.0" for the robot data in both the table and Credits. Name the robot authors and link the dataset. Cite Working with AI as NeurIPS 2026 (data v1.1), as its README asks.
5. **Fail loudly on bad input (code).** `Number('')` silently becomes 0, and a renamed column or a BOM gives NaN bands. Strip a leading BOM in `parseCsv`, and throw if any key or score is missing or not finite.
6. **Percentile wording (doc).** Change "the share of occupations scored lower" to "...scored lower, with ties counted half".
7. **"Changing fastest" (doc).** Exposure measures how much of the work AI and robots reach, not how fast it changes. Say "which careers current AI and robots reach most".
8. **"Identical in size" (doc).** Say the size matches the Hugging Face listing to the precision shown.
9. **Minor.**
   - Note that 25-9011.00 is absent from all three sources.
   - Cite the Canaries paper's August 2026 revision.
   - Add tests for quoted-field parsing and the `lookup` fallbacks.

Sources: [GPTs-are-GPTs](https://github.com/openai/GPTs-are-GPTs), [working-with-ai](https://github.com/microsoft/working-with-ai), [Hugging Face EconomicIndex](https://huggingface.co/datasets/Anthropic/EconomicIndex), [What work can robots do?](https://www.anthropic.com/research/what-work-can-robots-do), [Canaries in the Coal Mine?](https://digitaleconomy.stanford.edu/publications/canaries-in-the-coal-mine)

## Fixes applied (6 Dec 2026)

All fixes 1 to 9 applied: broad SOC fallback with `m:broad` flags (six careers now carry a Working with AI score), strict source parsing with byte-order-mark stripping, corrected β description, robot-index validation wording, CC BY 4.0 and full credits, tie wording, "reach most" wording, size-match wording, unrated career named, Canaries revision cited, parsing and fallback tests added. Counts now 141 higher, 156 some, 27 lower, 1 unrated.

## Review of PR 513 (6 Dec 2026)

PASS WITH FIXES. Listed careers unchanged except 25-9011.00 (blank to unrated); occupation list matches O*NET-SOC 2019 (1,016) and every source code; unrated count verified (49 All Other, 19 military, 25-9011.00). Fixes applied: unrated wording, retired-code wording, one-part-rated note (51-2099.00), "or is marked unrated". Follow-up: move 25-9011.00 to 25-4022.00 in catalog/careers.csv.
