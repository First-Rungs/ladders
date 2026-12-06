---
ladder: machine-learning
slug: first-model-in-code
order: 2
title: First Model in Code
can_dos:
- id: machine-learning-2-head-1
  facet: head
  text: Can explain features, labels, training data and test data, why the test data is set aside before training and kept out of every choice, and what accuracy on that test data does and does not tell.
  mentor_check: Ask what their test accuracy would mean if a few test rows had also been in the training data.
- id: machine-learning-2-head-2
  facet: head
  text: Can read a dataset's documentation and explain what each column records, its units, and how and by whom the data was collected.
  mentor_check: Point to two columns and ask what each records, in what units, and how it was measured.
- id: machine-learning-2-hands-1
  facet: hands
  text: Can write a Python notebook that loads a small public dataset, handles its missing values, summarizes and graphs it by group, splits it, trains a classifier with a standard library such as scikit-learn, and reports accuracy on the held-out test data, with the random seeds fixed so that a second run from the top gives the same split and the same numbers.
  mentor_check: Restart the notebook, run it from the top together, compare the results with theirs, and ask them to explain each step.
- id: machine-learning-2-hands-2
  facet: hands
  text: Can fit a straight line in code that predicts one number from another, plot it over the data, describe the relationship in words and judge from the plot whether a straight line suits the data.
  mentor_check: Ask them to show the plot and say where the line fits well and where it does not.
- id: machine-learning-2-heart-1
  facet: heart
  text: Can credit the source of every dataset they use, check its licence or terms before using it, and choose data that holds no personal details about people.
  mentor_check: Ask where their dataset came from, what its licence allows, and how they know it holds no personal details.
prerequisites:
- ladder: machine-learning
  rung: teach-a-sorter
- ladder: coding-basics
  rung: first-text-program
next:
- ladder: machine-learning
  rung: test-it-honestly
safety:
- can_do: machine-learning-2-hands-1
  why: Free browser notebook services need an account, and many limit who may hold one in their terms. While the learner is a minor, a parent or caregiver sets up any account within the service's own rules, and the learner adds no paid compute, paid plan or API key without the parent's agreement.
  tier: note
credentials: []
ways_to_learn:
- kind: course
  title: Intro to Machine Learning (Kaggle Learn)
  url: https://www.kaggle.com/learn/intro-to-machine-learning
  sponsor: false
- kind: website
  title: Getting started with scikit-learn
  url: https://scikit-learn.org/stable/getting_started.html
  sponsor: false
- kind: course
  title: Machine Learning Crash Course, linear regression and classification modules (Google)
  url: https://developers.google.com/machine-learning/crash-course
  sponsor: false
- kind: tool
  title: Google Colab (notebooks in the browser)
  url: https://colab.research.google.com/
  sponsor: false
- kind: website
  title: palmerpenguins (a small, openly licensed dataset with documentation)
  url: https://allisonhorst.github.io/palmerpenguins/
  sponsor: false
---

## Summary
The learner trains a first model in code and tests it on data it never saw. They read what the data means before they use it, keep the test data apart, fit and judge a straight line as well as a classifier, and write a notebook another person can rerun.

## What it looks like
The learner reads the documentation for a public penguin dataset, drops the rows with missing measurements, and graphs bill length by species. Then they split the data with a fixed seed and set the test penguins aside before any choice about the model. A decision tree from scikit-learn, trained on the other penguins, sorts the test penguins by species, and the learner reports its accuracy on those penguins alone. If they had filled the gaps with an average instead of dropping rows, they would take that average from the training penguins only, a point the next rung makes a habit. Then they fit a line predicting body mass from flipper length, plot it, and mark where the points sit far from the line.

## Evidence
A notebook that reruns from the start to the same results, with the dataset's source and licence named at the top and a short written explanation of each step (mentor-attested).

## Not yet
Reports accuracy on the training data; copies a tutorial notebook without changing the dataset or explaining the steps; cannot say what a column measures; uses a dataset without checking where it came from.

## How a mentor checks it
- `machine-learning-2-head-1`: Ask what their test accuracy would mean if a few test rows had also been in the training data.
- `machine-learning-2-head-2`: Point to two columns and ask what each records, in what units, and how it was measured.
- `machine-learning-2-hands-1`: Restart the notebook, run it from the top together, compare the results with theirs, and ask them to explain each step.
- `machine-learning-2-hands-2`: Ask them to show the plot and say where the line fits well and where it does not.
- `machine-learning-2-heart-1`: Ask where their dataset came from, what its licence allows, and how they know it holds no personal details.

## Safety
- `machine-learning-2-hands-1`: Free browser notebook services need an account, and many limit who may hold one in their terms. While the learner is a minor, a parent or caregiver sets up any account within the service's own rules, and the learner adds no paid compute, paid plan or API key without the parent's agreement.

## Credentials
None mapped to this rung yet.
