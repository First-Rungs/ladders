# Automation exposure: method and sources

Status: Draft. Method version `ae1`. Method and wording approved for the site by Jordan Clive, 6 Dec 2026. The bands, cut points and wording below are First Rungs' own work.

## What it is

Every O*NET-SOC occupation (`catalog/onet-occupations.csv`, the 1,016 occupations of O*NET 30.0) and every career First Rungs lists (`catalog/careers.csv`) carries an automation exposure band, or is marked unrated, in `catalog/automation-exposure.csv`, one row per code. The band says how much of the job's work current AI and current robots can already do or speed up, compared with other U.S. occupations. Parents and young people choosing which fields to explore and master should know which careers current AI and robots reach most.

First Rungs does not score jobs itself. It combines three published, openly licensed measures from the research groups that built them, and turns their scores into three plain bands.

## Exposure is not job loss

A job is *exposed* when AI or robots can do or speed up a large share of its tasks. That does not mean the job will disappear. In many exposed jobs, AI helps people do more and the work shifts toward judgment, people and harder problems. In others, firms hire fewer people for the routine entry tasks, which are the first rungs of the career. Early evidence points to the second effect landing on young workers first: employment of 22- to 25-year-olds in the most AI-exposed occupations has fallen behind trend since late 2022, mostly through fewer hires (Brynjolfsson, Chandar and Chen, "Canaries in the Coal Mine? Six Facts about the Recent Employment Effects of Artificial Intelligence," Stanford Digital Economy Lab, 2025, revised August 2026).

So the band is a signal to look closer, not a verdict. A higher band means the entry-level work is most likely to change, and reaching real mastery matters more.

## The three sources

| Part | Source | What it measures | Coding | Data and license |
|---|---|---|---|---|
| AI | Eloundou, Manning, Mishkin and Rock, "GPTs are GPTs," *Science* 384 (2024); arXiv:2303.10130 | Share of an occupation's tasks a large language model could do at least twice as fast at the same quality, counting tasks that need further tools built on the model at half weight (the paper's β measure, GPT-4 ratings). Capability, not use. | O*NET-SOC, 8-digit | [openai/GPTs-are-GPTs](https://github.com/openai/GPTs-are-GPTs), MIT License, Copyright (c) 2024 OpenAI |
| AI | Tomlinson, Jaffe, Wang, Counts and Suri, "Working with AI: Measuring the Applicability of Generative AI to Occupations," NeurIPS 2026, arXiv:2507.07935 (Microsoft Research); data v1.1 | How often and how successfully people actually use AI for the occupation's work activities, from Bing Copilot conversations. Use, not capability. | SOC 2018, 6-digit | [microsoft/working-with-ai](https://github.com/microsoft/working-with-ai), CC BY 4.0 |
| Robots | Legate-Yang and Massenkoff, ["What work can robots do?"](https://www.anthropic.com/research/what-work-can-robots-do) Anthropic Economic Research (30 Sep 2026) | For each physical O*NET task, the least structured setting where robots today can do at least half of it, averaged over the occupation's tasks by time share. 0 = robots cannot do the tasks; 1 = only in purpose-built settings; 2 = in ordinary structured workplaces; 3 = in unstructured settings. | O*NET-SOC 2019, 8-digit | [Anthropic/EconomicIndex](https://huggingface.co/datasets/Anthropic/EconomicIndex) (`robot_exposure/`), CC BY 4.0 |

Why these: each is published by the group that built it, covers nearly every U.S. occupation at the detailed level, and is licensed for reuse with credit. Two use the same O*NET-SOC codes as First Rungs; Working with AI uses 6-digit SOC 2018 codes, a few of which cover several O*NET occupations. The two AI sources come at the question from opposite sides (what AI could do, and what people actually use it for), so agreement between them is meaningful and disagreement is flagged.

## How the bands are made

1. **AI part.** For each source, every occupation gets its percentile among all occupations the source rates (the share of occupations scored lower, with ties counted half). The AI percentile is the average of the two. Bands: **higher** at 67 or above, **some** from 33 to 66, **lower** below 33. The AI band is therefore relative: a higher band means more exposed than about two thirds of U.S. occupations.
2. **Robot part.** The robot index is used on its own scale because its points have a plain meaning. Bands: **higher** at 1.0 or above (on average, the tasks can be done by robots at least in purpose-built settings), **some** from 0.4 to 0.99, **lower** below 0.4. Most occupations score lower; robots today handle few tasks outside controlled settings.
3. **Overall band** is the higher of the two parts, since AI and robots mostly reach different tasks and either is enough for a job to change. The `driver` column says which part sets it: `ai`, `robots`, `both` or `neither`.
4. **Matching codes.** A career's own O*NET-SOC code is used when the source rates it, then its `.00` parent occupation, then the average of its 6-digit SOC group, then the broader SOC code a source rates it under (`broad`). Each fallback is noted in `flags` (`e:` GPTs are GPTs, `m:` Microsoft, `r:` robots). `ai-sources-differ` marks careers where the two AI percentiles are more than 33 points apart. An occupation no source rates is marked `unrated` in `overall_band` and gets no driver. In `ae1` that is 69 of 1,017 codes: 68 codes that no source rates, directly or through a related code (49 "All Other" occupations and 19 military occupations), and Audio-Visual and Multimedia Collections Specialists (25-9011.00), a code retired in the 2019 O*NET-SOC taxonomy whose work now falls under 25-4022.00. Other "All Other" occupations take the average of their O*NET specialty codes (`soc-group`). Pages show "not rated" for these, never a guessed band. An occupation rated by only one part (for example AI but not robots) takes that part's band and carries an `r:missing` or `e:`/`m:missing` flag. That band can understate exposure; in `ae1` this is one occupation, 51-2099.00, rated on AI only.

Only bands are meant for display. The percentile and index columns are kept so anyone can check the work; they are not precise enough to show to parents as scores.

## Wording (approved 6 Dec 2026)

Card line: **AI and robots: higher exposure** (or some, or lower). An unrated occupation shows **AI and robots: not rated**.

One sentence where the cards' sources are listed: "Exposure means current AI or robots can already do or speed up much of a job's work, compared with other U.S. jobs. It is not a forecast of job loss: in many exposed jobs AI helps people do more, though entry-level tasks change first."

Short notes by band and driver, for pages with room:

- **Higher, AI:** Much of this work is the kind current AI can do or speed up. Expect the entry-level tasks to change most; judgment and mastery matter more.
- **Higher, robots:** Robots can already do many of this job's physical tasks in controlled settings.
- **Higher, both:** Both AI and robots can already do or speed up much of this work.
- **Some:** Parts of this work can be done or sped up by current AI or robots; much of it still needs people.
- **Lower:** Current AI and robots can do little of this job's core work, which relies on hands-on skill in changing settings, care for people, or both.

## Limits, said plainly

- **Snapshots.** All three measures describe technology at one moment (2023 for GPTs are GPTs, the Copilot conversations studied for Microsoft, 2026 for robots). Bands are rebuilt when sources update; the method version changes when cut points or sources change.
- **Language models rated much of it.** GPTs are GPTs and the robot index used AI models to rate tasks. GPTs are GPTs compared its model ratings with human ratings; the robot study tested its index against 50 years of wage and employment changes. The Microsoft measure reflects one product's users.
- **Exposure, not adoption or cost.** A task robots can do may still be cheaper for people to do. The robot study finds robots cost-competitive today for only a small share of tasks.
- **Occupation averages.** Two people with the same job title can do very different work.

## Measures considered and not used

- **Frey and Osborne (2017)**, probability of computerisation: widely cited but predates current AI, overstates risk at the occupation level (Arntz, Gregory and Zierahn, OECD, 2016), and its data carries no reuse license.
- **Felten, Raj and Seamans AIOE and LM-AIOE (2021, 2023):** a strong ability-based measure, but the data has no stated license. Can be added if the authors grant permission.
- **ILO generative AI exposure index (Gmyrek et al., 2025):** CC BY 4.0, but coded to ISCO-08; the crosswalk to U.S. SOC codes loses detail. Useful as a cross-check.
- **Anthropic Economic Index observed exposure (Massenkoff and McCrory, 2026):** separates automation from augmentation, but builds on GPTs are GPTs and covers fewer occupations. A candidate for a later automation-or-augmentation note.
- **Webb (2020)** patent-based robot, software and AI exposure, and **Autor and Dorn routine task intensity:** coded to 1990 Census occupations and without a reuse license.
- **Acemoglu and Restrepo** robot exposure: industry and region level, built on proprietary robot-shipment data.
- **Brookings (Muro, Maxim and Whiton, 2019):** terms of use forbid derivative works.

## Rebuilding

`node tools/automation-exposure.mjs` downloads the three sources from the URLs in the script and rewrites `catalog/automation-exposure.csv`. `--from DIR` reads copies already in a folder. `--check` fails if the file is out of date. The source files are not stored in this repository.

The `ae1` file was built from GPTs are GPTs and Working with AI as downloaded from their GitHub repositories on 6 Dec 2026, and from a copy of the robot exposure file whose size matches the Hugging Face listing to the precision shown (47.8 kB); rebuild from Hugging Face before the method leaves Draft.

## Credits and licenses

- "GPTs are GPTs" occupation scores: Copyright (c) 2024 OpenAI, MIT License. The MIT permission notice is in the source repository's LICENSE file.
- "Working with AI" applicability scores: Microsoft Research, CC BY 4.0. First Rungs converted the scores to percentiles and bands.
- Robot exposure index: Legate-Yang and Massenkoff, Anthropic, CC BY 4.0. First Rungs converted the index to bands.
- Occupation titles and codes come from the O*NET 29 and later databases (the occupation list from O*NET 30.0) by the U.S. Department of Labor, Employment and Training Administration (USDOL/ETA), used under the CC BY 4.0 license. O*NET® is a trademark of USDOL/ETA. First Rungs has modified all or some of this information. USDOL/ETA has not approved, endorsed or tested these modifications.

None of these organizations prepared, reviewed or endorsed First Rungs' bands.
