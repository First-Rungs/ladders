---
ladder: machine-learning
slug: test-it-honestly
order: 3
title: Test It Honestly
can_dos:
- id: machine-learning-3-head-1
  facet: head
  text: Can explain overfitting by comparing a model's score on its training data with its score on validation data as the model is made more complex, and say why choices are made on validation data or by cross-validation so the test data is used once, at the end.
  mentor_check: Show them a table of training and validation scores for models of growing complexity and ask which one they would keep and why.
- id: machine-learning-3-head-2
  facet: head
  text: Can explain data leakage with two kinds of example, such as a column that gives the answer away and a cleaning step fitted on all the data before the split, and check their own notebook for both.
  mentor_check: Ask them to name the two kinds of leak and show where in their notebook each could have happened.
- id: machine-learning-3-head-3
  facet: head
  text: Can explain why plain accuracy misleads when one class is rare, read a confusion matrix, and say for a given problem which kind of mistake costs more and which measure follows from that.
  mentor_check: Give them a confusion matrix for a rare-case problem and ask what it shows that accuracy hides.
- id: machine-learning-3-hands-1
  facet: hands
  text: Can compare their model with a simple baseline, such as always guessing the most common class or the average value, on the same test data, and report both results side by side.
  mentor_check: Ask to see the baseline and the model reported together, and what the gap between them means.
- id: machine-learning-3-hands-2
  facet: hands
  text: Can check model code an AI assistant wrote by running it a step at a time and explaining each step, and find a leak or a wrong split before trusting its score.
  mentor_check: Hand them assistant-written code with one planted leak and watch how they check it.
- id: machine-learning-3-heart-1
  facet: heart
  text: Can report a model that does not beat its baseline, or that got worse after a change, as plainly as one that did better, without going back to tune on the test data.
  mentor_check: Ask for a result of theirs that disappointed them and how they reported it.
prerequisites:
- ladder: machine-learning
  rung: first-model-in-code
next:
- ladder: machine-learning
  rung: a-model-with-a-model-card
safety: []
credentials: []
ways_to_learn:
- kind: website
  title: Common pitfalls and recommended practices (scikit-learn user guide)
  url: https://scikit-learn.org/stable/common_pitfalls.html
  sponsor: false
- kind: course
  title: Machine Learning Crash Course, classification and generalization modules (Google)
  url: https://developers.google.com/machine-learning/crash-course
  sponsor: false
- kind: course
  title: Intermediate Machine Learning (Kaggle Learn)
  url: https://www.kaggle.com/learn/intermediate-machine-learning
  sponsor: false
- kind: book
  title: An Introduction to Statistical Learning (James, Witten, Hastie, Tibshirani, Taylor; free PDF)
  url: https://www.statlearning.com/
  sponsor: false
---

## Summary
The learner tests a model the way a careful reviewer would. They compare it with a baseline, choose a measure that fits the problem, catch overfitting and data leakage, check code an AI assistant wrote instead of trusting it, and report disappointing results as plainly as good ones.

## What it looks like
The learner's model flags which plant photos show a rare leaf disease and reports high accuracy. They notice that always answering "healthy" would score almost as well, read the confusion matrix, and see the model misses most sick leaves. An AI assistant's suggested fix fits a scaling step on all the data before the split; they fit it on the training data alone and apply it to the rest. They choose a measure that counts how many sick leaves are caught, check how many healthy leaves are wrongly flagged along the way, and report both beside the baseline: on accuracy the model is only narrowly ahead, and the baseline catches no sick leaves at all.

## Evidence
A notebook or short write-up with the baseline and the model side by side, a confusion matrix, the chosen measure and why, a check for both kinds of leak, and one result that did not go their way (mentor-attested).

## Not yet
Reports one accuracy number with no baseline; picks the model that scored best on the test data after many tries; accepts assistant-written code because it ran without errors; leaves out a result that went badly.

## How a mentor checks it
- `machine-learning-3-head-1`: Show them a table of training and validation scores for models of growing complexity and ask which one they would keep and why.
- `machine-learning-3-head-2`: Ask them to name the two kinds of leak and show where in their notebook each could have happened.
- `machine-learning-3-head-3`: Give them a confusion matrix for a rare-case problem and ask what it shows that accuracy hides.
- `machine-learning-3-hands-1`: Ask to see the baseline and the model reported together, and what the gap between them means.
- `machine-learning-3-hands-2`: Hand them assistant-written code with one planted leak and watch how they check it.
- `machine-learning-3-heart-1`: Ask for a result of theirs that disappointed them and how they reported it.

## Safety
None for this rung. Mistakes here cost time or trust rather than physical harm. Which AI assistant the learner uses, and its account and settings, stay the parent's or caregiver's choice, as on the AI Literacy ladder.

## Credentials
None mapped to this rung yet.
