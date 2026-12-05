# Machine Learning: source dossier (1.0.0 draft)

**Kind and size.** An authored skill ladder with four named rungs, family Technology. It is the machine learning strand of the Artificial Intelligence field ladder (rungs 10 to 40, with a first look at 50) pulled out as a short, hands-on climb a club, class or family can work through with free tools. The catalog names Artificial Intelligence and Data Science and Analytics as parents and Scouting America's Artificial Intelligence merit badge as the youth source.

**Scope.** Learning from labelled examples with a no-code tool; a first classifier and a first fitted line in a Python notebook; features, labels, training, validation and test data; reading a dataset's documentation; baselines, overfitting, data leakage, confusion matrices and measures that fit the costs of mistakes; checking model code an AI assistant wrote; prediction versus cause; error analysis by group; a small end-to-end project with a data change log and a model card. Out of scope, and left to the field ladders: neural network training, messy large-scale data and feature engineering in depth, learning curves as a diagnostic tool, deployment, monitoring and drift (Artificial Intelligence 50 to 80); statistical inference and experiments (Data Science 40). Using AI tools with judgment is AI Literacy, the natural ladder before this one.

**What finishing means (top rung, A Model with a Model Card).** A learner who takes a small question to a tested model on data they have the right to use, logs every change to the data, beats or honestly fails to beat a baseline, sorts the model's mistakes by kind and by group and tries one fix, says why a strong predictor is not a cause, and writes a model card stating intended use, data and source, results beside the baseline, fairness checks, limits and who should not rely on it.

**The bottom (Teach a Sorter).** AI4K12's learning big idea and Google's Teachable Machine (image, sound and pose projects with no code) set the start: labels, held-back examples, and seeing a sorter learn the wrong clue. This sits inside Artificial Intelligence rung 10 and AI Literacy's Teach by Example with new can-dos: it adds a written record of right and wrong answers on held-back examples and a before-and-after comparison on the same examples, which make the evaluation habit start on day one.

**Counts toward: Artificial Intelligence rung 40 ("Builds a first model in code"), checked can-do by can-do.**
- `artificial-intelligence-40-head-1` (training data, test data, accuracy, testing on unseen data): met by `machine-learning-2-head-1`, which adds keeping the test data out of every choice and what accuracy does not tell.
- `artificial-intelligence-40-hands-1` (load a small dataset in Python, train a classifier with a standard library, report on held-out data): met by `machine-learning-2-hands-1`, which adds a rerunnable notebook, missing values and grouped graphs; the top rung's project repeats it on a new dataset.
- `artificial-intelligence-40-hands-2` (find a pattern in mistakes, try one fix): met by `machine-learning-4-hands-2`, which works on validation mistakes, groups them, measures one change on the same validation data and keeps the test for one final run (review fix: the draft had the learner fix against test mistakes, which rung 3 forbids).
- `artificial-intelligence-40-heart-1` (who might be left out or treated unfairly by a dataset before training): met by `machine-learning-4-heart-1`, which covers missing, scarce and unfairly labelled data before training and adds checking results by group after training.
Two of the four sit on the top rung and two on rung 2; the rungs are climbed in order, as on Strength Training. Rung 30 ("Uses AI tools with judgment") is not the target: its can-dos are about chatbots, prompting and privacy settings, which AI Literacy covers and this ladder does not.

**Why not Artificial Intelligence rung 50.** The ladder reaches into rung 50 on purpose: overfitting from training against validation scores (`machine-learning-3-head-1`), a measure that fits the costs (`-3-head-3`), a baseline (`-3-hands-1`), checking assistant-written code for a leak (`-3-hands-2`), and a limits section (`-4-heart-2`). It does not fully meet 50: rung 50 asks the learner to clean a messy real dataset and build useful features, and to read underfitting as well as overfitting from training and validation results; this taster uses small, documented datasets with light cleaning and no feature building. A learner who finishes it is ready to start rung 50, and the top rung's `next` points there.

**Counts toward: Data Science and Analytics rung 30 ("Codes a reproducible analysis"), checked can-do by can-do.**
- `data-science-30-head-1` (correlation is not causation, with an example): met by `machine-learning-4-head-1`, with an example from the learner's own model.
- `data-science-30-hands-1` (a notebook that loads, cleans, summarizes and graphs data and reruns to the same results): met by `machine-learning-2-hands-1`.
- `data-science-30-hands-2` (fit a line to two variables, describe the relationship, judge whether a line suits): met by `machine-learning-2-hands-2`.
- `data-science-30-heart-1` (check every step an AI tool helped write and explain it): met by `machine-learning-3-hands-2`, sharpened to finding a leak or wrong split in model code.
Data Science rung 25 is met too: dataset documentation (`-2-head-2`), fixing a public dataset with a change log (`-4-hands-1`), grouping and summarizing (`-2-hands-1`), crediting sources and following terms (`-2-heart-1`). Rung 20 is not fully met (planning a sample, sampling variation, surveying people), so 30 is a claim about that rung's can-dos and not about everything below it. Rung 40 (inference and experiments) is not met.

**Automation check.** AI assistants now write the code for a scikit-learn model in seconds, and AutoML tools pick models. The ladder never asks for code as such: rung 2 asks the learner to explain each step and rerun the notebook, rung 3 asks them to check assistant-written code for a leak or a wrong split before trusting its score, and rung 4 asks for the judgments no tool makes for them: whose data is missing, what the mistakes mean, what the model must not be used for.

**Calibration.** Against Artificial Intelligence 10 to 50, Data Science 20 to 40 and AI Literacy (wording kept distinct; no can-do copied). The top rung's project is deliberately smaller than the rung 50 bike-share example and larger than the rung 40 plant-photo example. Like AI Literacy and Strength Training, the bottom rung is concrete and welcoming because most learners will climb only that one.

**Safety (no new Safety Gate proposed; existing patterns reused).**
- Rung 1: webcam and microphone used with a parent's or caregiver's permission; projects saved online or shared by link with that permission; no pictures or recordings of other children ever; an adult's face or voice only with that adult's clear permission; the learner's own face or voice only with a parent's permission, deleted when the project ends (AI Literacy Teach by Example pattern, made stricter).
- Rung 2: a parent sets up any notebook account within the service's own rules; no paid compute, paid plan or API key without a parent's agreement while a minor (fast.ai's course page, for example, offers a free tier and a sign-up credit; the learner stays on free options unless a parent agrees).
- Rung 3: none; assistant choice stays the parent's, as on AI Literacy.
- Rung 4: no personal data about other people and none about other children; surveys of adults only under a responsible adult's approval with consent, anonymous (Data Science 20 and 40 pattern); site terms and data licences followed, and a parent or mentor agrees before any automated collection; publishing the model card, model or an app follows the Web Development rung 20 and 40 publishing rules.

**Sources and what each was used for (opened this run unless marked).**
- Google, Teachable Machine (opened): image, sound and pose projects, no coding required; rung 1.
- Google, Machine Learning Crash Course (opened): modules on linear and logistic regression, classification, datasets, generalization and overfitting, and ML fairness; rungs 2 to 4, cited by topic.
- scikit-learn, Common pitfalls and recommended practices (opened): split before any preprocessing, never fit on test data, leakage during preprocessing, controlling randomness for reproducible results; rungs 2 and 3, cited by topic, no example reused.
- scikit-learn, Getting started (opened): fitting and predicting, a train and test split, model evaluation by cross-validation; rung 2.
- Kaggle Learn, Intro to Machine Learning and Intermediate Machine Learning (opened; the second names missing values and data leakage).
- Hugging Face Hub, Model cards (opened): a model card describes the model, intended uses and limits including bias and ethics, training data and evaluation results; rung 4.
- Mitchell and others, Model Cards for Model Reporting (already cited on Artificial Intelligence 70): results reported for different groups.
- palmerpenguins (opened): three species, body mass and flipper length among the columns, missing values present, CC0; the rung 2 example.
- fast.ai, Practical Deep Learning for Coders (opened): free, assumes about a year of coding, recommends free notebook services and mentions a sign-up credit; the next step and the paid-compute note.
- MIT RAISE (opened) and Day of AI (opened): free AI literacy lessons powered by MIT RAISE; rungs 1 and 4.
- An Introduction to Statistical Learning (opened; PDFs offered for each edition, R and Python).
- Already cited and checked on live ladders and reused here (not reopened): AI4K12 progression charts, Scouting America Artificial Intelligence merit badge, Elements of AI, Google Colab, Machine Learning for Kids, You Look Like a Thing and I Love You.

**Credentials.** None mapped. The Artificial Intelligence merit badge sits at field rung 30 on the live ladder and is mostly about AI use, ethics and prompting; this ladder overlaps only its "how AI learns" and small-project parts, so it is cited as a youth source and not crosswalked.

**Icon.** Own icon, `icons/machine-learning.svg`: three circles and three crosses split by a green curved boundary, the picture of a classifier learning to separate two classes. Artificial Intelligence's chip-with-spark does not show learning from examples, and AI Literacy already shares it; Data Science draws axes with a trend line and Statistics a bell curve, so the boundary without axes stays distinct at 24 px (contact sheet checked).

**Open questions for an expert reviewer.**
- Whether Data Science rung 30 is a fair claim for a machine learning taster, or whether the ladder should count toward Artificial Intelligence only.
- Whether rung 3 asks too much for a taster (six can-dos), or whether leakage and confusion matrices belong only on the field ladder.
- Whether the learner's own face or voice in a no-code sorter should be allowed at all, or the bottom rung kept to objects and sounds.
