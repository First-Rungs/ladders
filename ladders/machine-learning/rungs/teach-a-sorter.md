---
ladder: machine-learning
slug: teach-a-sorter
order: 1
title: Teach a Sorter
can_dos:
- id: machine-learning-1-head-1
  facet: head
  text: Can explain what a label and a class are, and how a sorter can learn the wrong clue from its examples, such as the background behind an object instead of the object itself.
  mentor_check: Ask what their sorter might really be looking at if every picture of one class was taken against the same wall.
- id: machine-learning-1-hands-1
  facet: hands
  text: Can train a picture, sound or pose sorter with three or more classes in a no-code tool, keep some examples back that it never trains on, and record which of those it gets right and wrong.
  mentor_check: Ask to see the held-back examples and the record of right and wrong answers, then test one more example together.
- id: machine-learning-1-hands-2
  facet: hands
  text: Can change one thing about the training examples, such as adding varied lighting, angles or backgrounds, retrain, and compare the new results with the old on the same held-back examples.
  mentor_check: Ask what they changed, and point to the before and after results on the same examples.
- id: machine-learning-1-heart-1
  facet: heart
  text: Can build a sorter from objects, sounds or their own movements, and keep other people's faces and voices out of it unless each adult asked has said yes.
  mentor_check: Ask what is in their training examples and whose permission each one needed.
prerequisites: []
next:
- ladder: machine-learning
  rung: first-model-in-code
safety:
- can_do: machine-learning-1-hands-1
  why: No-code tools use the webcam or microphone. A parent or caregiver agrees before the learner turns them on, and any project saved to an online account or shared by link is saved or shared with the parent's permission.
  tier: note
- can_do: machine-learning-1-heart-1
  why: Pictures and recordings of people are personal data. A sorter never holds pictures or recordings of other children, and an adult's face or voice is used only with that adult's clear permission. The learner's own face or voice is used only with a parent's or caregiver's permission and is deleted when the project ends.
  tier: note
credentials: []
ways_to_learn:
- kind: tool
  title: Teachable Machine (Google)
  url: https://teachablemachine.withgoogle.com/
  sponsor: false
- kind: tool
  title: Machine Learning for Kids (Dale Lane)
  url: https://machinelearningforkids.co.uk/
  sponsor: false
- kind: program
  title: Day of AI (MIT RAISE; free lessons)
  url: https://dayofai.org/
  sponsor: false
- kind: book
  title: You Look Like a Thing and I Love You (Janelle Shane)
  url: https://www.janelleshane.com/book-you-look-like-a-thing
  sponsor: false
---

## Summary
The learner teaches a computer to sort by giving it labelled examples, and tests it fairly on examples it never saw. They see for themself that a sorter learns whatever clue the examples hold, right or wrong, and they keep other people out of their training data unless those people agreed.

## What it looks like
The learner trains a sorter to tell apples, bananas and oranges apart from webcam pictures, holding back a few pictures of each. It calls every fruit on the blue plate a banana, because all the banana pictures were taken on that plate. They retake the banana pictures on several plates and on the table, retrain, and show that the held-back pictures now come out right more often.

## Evidence
A trained sorter, its held-back examples with a record of right and wrong answers before and after one change, and a list of what went into the training examples (parent-attested or mentor-attested).

## Not yet
Tests only on the pictures it trained on; thinks the sorter "understands" fruit; cannot say why it failed; uses a friend's or sibling's face without asking.

## How a mentor checks it
- `machine-learning-1-head-1`: Ask what their sorter might really be looking at if every picture of one class was taken against the same wall.
- `machine-learning-1-hands-1`: Ask to see the held-back examples and the record of right and wrong answers, then test one more example together.
- `machine-learning-1-hands-2`: Ask what they changed, and point to the before and after results on the same examples.
- `machine-learning-1-heart-1`: Ask what is in their training examples and whose permission each one needed.

## Safety
- `machine-learning-1-hands-1`: No-code tools use the webcam or microphone. A parent or caregiver agrees before the learner turns them on, and any project saved to an online account or shared by link is saved or shared with the parent's permission.
- `machine-learning-1-heart-1`: Pictures and recordings of people are personal data. A sorter never holds pictures or recordings of other children, and an adult's face or voice is used only with that adult's clear permission. The learner's own face or voice is used only with a parent's or caregiver's permission and is deleted when the project ends.

## Credentials
None mapped to this rung yet.
