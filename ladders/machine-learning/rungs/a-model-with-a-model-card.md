---
ladder: machine-learning
slug: a-model-with-a-model-card
order: 4
title: A Model with a Model Card
can_dos:
- id: machine-learning-4-head-1
  facet: head
  text: Can explain, with an example from their own project, why a model that predicts well has not shown that one thing causes another.
  mentor_check: Pick a strong predictor in their model and ask whether changing it in the real world would change the outcome, and how they would find out.
- id: machine-learning-4-hands-1
  facet: hands
  text: Can carry a small project from a question to a tested model, using a documented public dataset or data they collected with permission, fixing problems in the data and keeping a log of every change.
  mentor_check: Ask them to walk from the question to the final test result, and read their log of data changes.
- id: machine-learning-4-hands-2
  facet: hands
  text: Can go through the examples their model gets wrong on validation data, group those mistakes by what they share, make one change aimed at the largest group, show its effect on the same validation data, and only then run the final test once.
  mentor_check: Ask them to show the validation mistakes grouped by what they share, what their change did to them, and when they first looked at the test data.
- id: machine-learning-4-heart-1
  facet: heart
  text: Can check before training who or what is missing, scarce or unfairly labelled in their data, and after training whether results differ between groups, and say what that means for who should use the model.
  mentor_check: Ask who or what their data leaves out, whether any labels could be unfair to a group, and how the model's results differ between groups.
- id: machine-learning-4-heart-2
  facet: heart
  text: Can write a model card for their project that states its intended use, its data and source, its test results beside the baseline and for each group it checked, its limits and who should not rely on it.
  mentor_check: Read the model card and ask who could be misled or hurt if they ignored its limits section.
prerequisites:
- ladder: machine-learning
  rung: test-it-honestly
next:
- ladder: artificial-intelligence
  rung: 50
- ladder: data-science
  rung: 40
safety:
- can_do: machine-learning-4-hands-1
  why: Collecting data can touch other people's privacy and other owners' rights. The learner collects no personal data about other people and never any data about other children; a survey or measurement of adults runs under a responsible adult's approval with each person's consent and stays anonymous. Data taken from websites follows each site's terms and the data's licence, and a parent or mentor agrees to any automated collection before it runs. Paid compute, paid plans and API keys need a parent's agreement while the learner is a minor.
  tier: note
- can_do: machine-learning-4-heart-2
  why: "Publishing the model card, the model or an app built on it puts the learner's work in public. While the learner is a minor, it follows the Web Development ladder's publishing rules (rungs 20 and 40): a parent or guardian and a mentor approve it before it goes public, a parent sets up any hosting account within the service's own rules, no full names, school, home location or photos of faces appear, and the parent agrees before the app accepts any input from strangers."
  tier: note
credentials: []
ways_to_learn:
- kind: website
  title: Model cards (Hugging Face Hub documentation)
  url: https://huggingface.co/docs/hub/model-cards
  sponsor: false
- kind: article
  title: Model Cards for Model Reporting (Mitchell and others, 2019)
  url: https://arxiv.org/abs/1810.03993
  sponsor: false
- kind: course
  title: Machine Learning Crash Course, fairness module (Google)
  url: https://developers.google.com/machine-learning/crash-course
  sponsor: false
- kind: course
  title: Elements of AI (University of Helsinki and MinnaLearn)
  url: https://www.elementsofai.com/
  sponsor: false
- kind: course
  title: Practical Deep Learning for Coders (fast.ai; free, the next step after this rung)
  url: https://course.fast.ai/
  sponsor: false
- kind: website
  title: AI4K12 Five Big Ideas grade band progression charts
  url: https://ai4k12.org/gradeband-progression-charts/
  sponsor: false
---

## Summary
The learner finishes a small machine learning project of their own and documents it honestly. They work from a question to a tested model on data they have the right to use, study where the model goes wrong and for whom, and write a model card that tells a reader what the model is for, how it was tested and where it should not be trusted.

## What it looks like
The learner uses a city's open dataset of street trees to predict which trees will need pruning. They fix misspelled species names and log each change, and find on validation data that the model does worst in one district with few records. They add more of that district's records to the training data, see a small gain on the same validation data, then run the test once and report it beside the "most common answer" baseline. They note that trees near recent work orders are flagged more often because that is where crews already look, not because being near a work order makes a tree need pruning, and write a model card saying the model is for planning crew routes, not for deciding any single tree's care.

## Evidence
The project notebook, the data change log, the grouped mistakes with one fix, and a finished model card, explained to a mentor (mentor-attested).

## Not yet
Reports a good score and stops; tries fixes against the test data until the score looks good; never looks at which groups the model fails; writes a model card that lists only strengths; uses data scraped against a site's terms or containing other people's personal details.

## How a mentor checks it
- `machine-learning-4-head-1`: Pick a strong predictor in their model and ask whether changing it in the real world would change the outcome, and how they would find out.
- `machine-learning-4-hands-1`: Ask them to walk from the question to the final test result, and read their log of data changes.
- `machine-learning-4-hands-2`: Ask them to show the validation mistakes grouped by what they share, what their change did to them, and when they first looked at the test data.
- `machine-learning-4-heart-1`: Ask who or what their data leaves out, whether any labels could be unfair to a group, and how the model's results differ between groups.
- `machine-learning-4-heart-2`: Read the model card and ask who could be misled or hurt if they ignored its limits section.

## Safety
- `machine-learning-4-hands-1`: Collecting data can touch other people's privacy and other owners' rights. The learner collects no personal data about other people and never any data about other children; a survey or measurement of adults runs under a responsible adult's approval with each person's consent and stays anonymous. Data taken from websites follows each site's terms and the data's licence, and a parent or mentor agrees to any automated collection before it runs. Paid compute, paid plans and API keys need a parent's agreement while the learner is a minor.
- `machine-learning-4-heart-2`: Publishing the model card, the model or an app built on it puts the learner's work in public. While the learner is a minor, it follows the Web Development ladder's publishing rules (rungs 20 and 40): a parent or guardian and a mentor approve it before it goes public, a parent sets up any hosting account within the service's own rules, no full names, school, home location or photos of faces appear, and the parent agrees before the app accepts any input from strangers.

## Credentials
None mapped to this rung yet. Finishing this rung counts toward Artificial Intelligence rung 40 and Data Science and Analytics rung 30.
