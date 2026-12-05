# Review: Machine Learning 1.0.0 (skill ladder)

Reviewed by the Independent Review (did not write the draft). Pull request #305, branch `expert-ladders/machine-learning`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` (117 pass, 0 fail), `BASE_REF=origin/main npm run check` (228 ladders, all pass), `node site/build.mjs` (228 ladders, 1827 rung pages) and `node tools/calibration.mjs` (no drift involving this ladder; it maps no credential) pass before and after the fixes.
2. **Format.** Four named rungs, 20 can-dos (4, 5, 6 and 5). Head, hands and heart on every rung. IDs use the rung order (`machine-learning-3-head-2`). Every can-do starts with "Can" and has a Mentor Check; front matter and the "How a mentor checks it" and "Safety" sections agree after the fixes. No ages, percentages, points, dates, "kid(s)", Patrol Family words or hype in rung text. Ways to learn: 4 to 6 per rung in 3 or more kinds, all `sponsor: false`. "Machine Learning for Kids" is a product name and passes the voice check.
3. **Sources opened (fetch tool; curl is blocked by the proxy).** scikit-learn, Common pitfalls (split before any preprocessing; never call `fit` on test data; a normalization's mean comes from the training subset; `random_state` for reproducible runs): confirmed, and it backs rungs 2 and 3. Hugging Face Hub, Model cards (the model, intended uses and limitations including bias and ethics, training data, evaluation results, citing Mitchell): confirmed. Mitchell and others, Model Cards for Model Reporting (arXiv 2018, published at FAT* 2019; results broken out by group, intended use stated): confirmed; "2019" is the publication year and stands. palmerpenguins (CC0 under the Palmer Station LTER data policy; three species; bill, flipper and body mass columns with units; missing values present): confirmed. Google Machine Learning Crash Course (linear and logistic regression, classification, datasets, generalization and overfitting, ML fairness): confirmed. Kaggle Intermediate Machine Learning (missing values, data leakage): confirmed. Teachable Machine (images, sounds and poses, no coding): confirmed. Machine Learning for Kids (Dale Lane; text, pictures, numbers and sounds, then Scratch): confirmed. Janelle Shane's book page: confirmed. An Introduction to Statistical Learning (free PDFs of the R and Python editions; Taylor joins for Python): confirmed. Day of AI (free lessons, powered by MIT RAISE): confirmed. fast.ai (free; assumes about a year of coding; Kaggle and Paperspace with free options and a sign-up credit): confirmed, so the paid-compute note is well founded.
4. **Originality.** Can-dos and bodies are First Rungs' own wording; no scikit-learn, Google or Kaggle text or example is reused (the scikit-learn page uses feature selection; the ladder uses a scaling step and a leaky column). Two can-dos sat too close to sibling ladders and were reworded (Findings 2 and 4). The merit badge is cited, not crosswalked, and no badge title is used as a rung name.

## Points checked hardest

### counts_toward Artificial Intelligence 40: now fully met, can-do by can-do
| AI 40 can-do | Met by | Verdict |
|---|---|---|
| `-40-head-1` training data, test data, accuracy, testing on unseen data | `machine-learning-2-head-1` | Met, and goes further (test data kept out of every choice; what accuracy does not tell). |
| `-40-hands-1` load a small dataset in Python, train a classifier with a standard library, report on held-out data | `machine-learning-2-hands-1`, repeated in `-4-hands-1` | Met. |
| `-40-hands-2` find a pattern in a model's mistakes and try one fix | `machine-learning-4-hands-2` | Met. The draft's wording was a close rewording of the AI can-do and had the learner fix against test mistakes; rewritten (Finding 1). |
| `-40-heart-1` who might be left out **or treated unfairly** by a dataset before training | `machine-learning-4-heart-1` | Was thin: the draft covered who is missing or scarce, not data that treats a group unfairly (for example biased labels). Now "missing, scarce or unfairly labelled", with the Mentor Check asking about labels. Met. |

AI rung 30 (chatbots, prompting, privacy settings) is rightly not claimed; AI Literacy covers it. AI 50 is rightly not claimed: the ladder meets 50's overfitting, measure, baseline, code-review and limits ideas, but not its messy real dataset, feature building or underfitting. The top rung's `next` points to AI 50. Two of the four AI 40 can-dos are met on rung 2, not the top rung; that is acceptable because rungs are climbed in order and the top rung's project repeats the rung 2 skill.

### counts_toward Data Science and Analytics 30: fully met
`-30-head-1` correlation is not causation, with an example: `machine-learning-4-head-1` (own project). `-30-hands-1` rerunnable notebook that loads, cleans, summarizes and graphs: `-2-hands-1`. `-30-hands-2` fit and judge a line: `-2-hands-2`. `-30-heart-1` check every step an AI tool helped write: `-3-hands-2`. The dossier's further claim that DS 25 is met is also correct (documentation `-2-head-2`; fixing a public dataset with a log `-4-hands-1`; grouping `-2-hands-1`; credit and terms `-2-heart-1`). DS 20 (sampling and surveying) is not met and is not claimed.

### Not a copy of the AI ladder
Every can-do was compared with AI 10 to 50, AI Literacy (all four rungs), Data Science 20 to 30, Coding Basics and Statistics Basics. Only two were close: `-4-hands-2` echoed AI 40 hands-2 ("find a pattern ... such as which kinds of examples it gets wrong, and try one fix") and `-2-hands-1` repeated Data Science 30 hands-1's "so that someone else can rerun it and get the same results". Both reworded with added substance. `-1-hands-1` overlaps AI Literacy's Teach by Example sorter can-do in topic but adds three classes, a written record and a before-and-after comparison; it is distinct. `-2-hands-2` is a fuller version of DS 30 hands-2; acceptable.

### ML technical correctness
- **Leakage.** Rung 3 names both main kinds (a column that gives the answer away; a cleaning step fitted on all the data) and has the learner check their own notebook: correct and in line with scikit-learn. The rung 3 example said the fix was to "move the scaling after the split"; the precise fix is to fit the scaling on training data only and apply it to the rest. Reworded. The rung 2 example said the learner "splits the data before doing anything else" after describing dropping rows and graphing; contradictory. Rewritten: dropping rows with missing values is a row-by-row step that learns nothing from the data, so it may come first; the split comes before any model choice; and any filled-in average would come from the training penguins only.
- **Overfitting and the test set.** Rung 3 head-1 (training against validation scores as complexity grows; choices made on validation or cross-validation; the test used once at the end) and heart-1 (no tuning on test data) are correct. The draft's top rung then broke this rule: `-4-hands-2` had the learner sort *test* mistakes, try a fix and show before-and-after, which is tuning on the test set. Fixed to validation data, with one final test run, and the street-trees example rewritten to match (Finding 1).
- **Baselines.** "Always the most common class or the average value" on the same test data is the standard dummy baseline: correct. The rung 3 example claimed that, on a measure counting missed sick leaves, the model beat the always-"healthy" baseline only narrowly; that baseline catches no sick leaves, so it scores nothing on that measure. Rewritten: narrowly ahead on accuracy, and the baseline catches none of the sick leaves; the learner also looks at healthy leaves wrongly flagged, so the measure is not chosen in a vacuum.
- **Metrics.** Rung 3 head-3 (accuracy misleads with a rare class; confusion matrix; cost of each kind of mistake picks the measure) is correct and properly worded without jargon.
- **Model cards.** Rung 4 heart-2 lists intended use, data and source, results beside the baseline, fairness checks, limits and who should not rely on it: consistent with Hugging Face and Mitchell. Mitchell's central idea is results reported for each group; the can-do now says "test results beside the baseline and for each group it checked".
- **Prediction versus cause.** Rung 4 head-1 and the work-orders example (a feature that tracks where crews already look) are correct and a good illustration of a feedback loop. One ambiguous pronoun fixed.
- **Reproducibility.** Rung 2 hands-1 now names fixing the random seeds, which is what makes a split and a tree rerun to the same numbers.

### Calibration
- **Bottom.** Rung 1 is concrete and welcoming: three fruits, a no-code tool, a few held-back pictures, one change. It sits inside AI 10 and AI Literacy's Teach by Example and adds the evaluation habit. Good for young learners.
- **Steps.** Rung 1 to 2 is the biggest step (no code to a Python notebook), cushioned by the Coding Basics First Text Program prerequisite. Rungs 2 to 3 and 3 to 4 are even. Rung 3, with six can-dos, is the heaviest; it is coherent (it is the ladder's core idea) and the dossier already asks experts about it.
- **Top.** A small end-to-end project with a model card at AI 40 and DS 30, short of AI 50's messy data and features. Credible against the AI ladder's rung 40 plant-photo and rung 50 bike-share examples. Against 100 (a highly capable 24-year-old with master's depth), the top of this taster is about 40: right for a skill ladder.

### Safety
- No physical risk and no Safety Gate needed; none missed. The risks are privacy, accounts, money and publishing, and each is handled by an approved pattern:
  - Rung 1: webcam and microphone with a parent's agreement; no pictures or recordings of other children; adults only with their permission; the learner's own face or voice only with a parent's permission and deleted after. Follows AI Literacy Teach by Example, made stricter.
  - Rung 2: a parent sets up any notebook account within the service's rules; no paid compute, plan or API key without the parent. fast.ai's page confirms that paid credit is on offer, so the note is apt.
  - Rung 4: no personal data about other people and none about children; adult surveys anonymous, with consent and an adult's approval (Data Science 20 and Statistics Basics pattern); site terms and licences followed and automated collection approved; publishing follows the Web Development rung 20 and 40 rules already in ops/FOR-JORDAN.md.
- No data about children is asked for or held. No product is endorsed; Google, Kaggle and Hugging Face tools are listed as ways to learn, not sponsors.

### Icon
`icons/machine-learning.svg` rendered beside Artificial Intelligence, Data Science, Statistics and Software Development (`/tmp/machine-learning-review.png`). Three circles and six crosses split by a green curved boundary: one green idea, ink line, distinct from the chip, the axes-and-trend line, the bell curve and the code brackets. At 24 px the marks are small but the green boundary splitting two groups still reads. Kept.

## Findings, ranked
1. **Top rung tuned on the test set (fixed).** `-4-hands-2` and the rung 4 example had the learner fix the model against test mistakes and re-measure on the test data, which rung 3 teaches never to do. Now validation data, then one final test.
2. **`-4-hands-2` reworded AI 40 hands-2 closely (fixed, with Finding 1).**
3. **AI 40 heart-1 only partly met (fixed).** `-4-heart-1` now covers unfairly labelled data.
4. **`-2-hands-1` repeated Data Science 30 wording (fixed).** Now names fixed random seeds.
5. **Rung 3 example: baseline claim wrong on the chosen measure, scaling fix imprecise (fixed).**
6. **Rung 2 example: "splits before anything else" contradicted itself (fixed).**
7. **Model card did not ask for results by group (fixed).**

## Fixes made
- `ladders/machine-learning/rungs/first-model-in-code.md`: `-2-hands-1` text (random seeds); What it looks like (order of steps; training-only averages).
- `ladders/machine-learning/rungs/test-it-honestly.md`: What it looks like (scaling fitted on training data; both measures beside the baseline; wrongly flagged healthy leaves).
- `ladders/machine-learning/rungs/a-model-with-a-model-card.md`: `-4-hands-2` text and Mentor Check (validation mistakes, one final test); `-4-heart-1` text and Mentor Check (unfairly labelled data); `-4-heart-2` text (results for each group); What it looks like (validation, then one test); Not yet (fixes tried against the test data).
- `docs/dossiers/machine-learning.md`: AI 40 hands-2 and heart-1 coverage lines updated.
- IDs unchanged (none are on main yet).

## Open items for Jordan
None. No new Safety Gate or ruling. The ladder reuses the AI Literacy (webcam and faces), Data Science 20 (surveys of people) and Web Development 20 and 40 (publishing while a minor) patterns; the Web Development gate is still pending in ops/FOR-JORDAN.md, and a pending gate does not block merging a Draft.

## Questions for expert reviewers
1. Is error analysis on validation data, then one final test, the right habit to teach at this level, or should a taster allow a simple train and test split only and leave validation to rung 3's explanation? (Rung 1 compares before and after on the same held-back pictures; acceptable at a no-code taster, but say if it should be framed differently.)
2. Is Data Science rung 30 a fair claim for a machine learning taster, or should it count toward Artificial Intelligence only?
3. Does rung 3 ask too much (six can-dos: overfitting, leakage, confusion matrices, baselines, checking assistant code, honest reporting)?
4. Is a decision tree on palmerpenguins too easy to show anything about evaluation (it scores very high), and would a harder small dataset teach more at rung 2?
5. Should the learner's own face or voice be allowed at rung 1 at all, or the bottom rung kept to objects, sounds and poses?
6. Is the top rung's model card list complete for a learner's project, or should it also ask for the measure chosen and why?

## Unverified
Not opened in this review: AI4K12 progression charts, Scouting America Artificial Intelligence merit badge page, Elements of AI, Google Colab, Kaggle Intro to Machine Learning, scikit-learn Getting started. All but the last two are already cited and checked on live ladders; the drafting run reports opening the Kaggle and scikit-learn pages.

## Ready to merge
Yes, as a Draft, once `checks` passes. Nothing held for Jordan.
