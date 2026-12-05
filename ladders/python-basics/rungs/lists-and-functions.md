---
ladder: python-basics
slug: lists-and-functions
order: 3
title: Lists and Functions
can_dos:
- id: python-basics-3-head-1
  facet: head
  text: Can explain when to use a list and when to use a dictionary, with an example from their own program.
  mentor_check: Ask them to point to a list and a dictionary and say why each fits.
- id: python-basics-3-hands-1
  facet: hands
  text: Can write functions that take inputs and return a result, and call them from more than one place.
  mentor_check: Ask them to show one function used twice with different inputs.
- id: python-basics-3-hands-2
  facet: hands
  text: Can say what a NameError, a TypeError and a KeyError mean and find the line each one points to.
  mentor_check: Cause one of these errors in their code and ask what it means and which line it names.
- id: python-basics-3-heart-1
  facet: heart
  text: Can ask a friend or mentor to read their code and act on a suggestion.
  mentor_check: Ask what the reader suggested and what they changed.
prerequisites:
- ladder: python-basics
  rung: decisions-and-loops
next:
- ladder: python-basics
  rung: small-real-programs
safety: []
credentials: []
ways_to_learn:
- kind: website
  title: The Python Tutorial, data structures (Python Software Foundation)
  url: https://docs.python.org/3/tutorial/datastructures.html
  sponsor: false
- kind: book
  title: Automate the Boring Stuff with Python (free online edition)
  url: https://automatetheboringstuff.com/
  sponsor: false
- kind: course
  title: CS50's Introduction to Programming with Python (Harvard)
  url: https://cs50.harvard.edu/python/
  sponsor: false
- kind: website
  title: Exercism Python track (free practice with mentors)
  url: https://exercism.org/tracks/python
  sponsor: false
---

## Summary
The learner organizes programs with lists, dictionaries and functions. They read error messages to find the cause and let others read and improve their code.

## What it looks like
The learner writes a program that keeps a dictionary of words and their meanings, with functions to add a word and to quiz the user. A KeyError points them to a word typed with a capital letter, and they fix the lookup.

## Evidence
A program with a list or dictionary and at least two functions, and a change made after someone read the code (mentor-attested).

## Not yet
Copies the same lines several times instead of writing a function; uses many separate variables instead of a list; reads only the last line of an error.

## How a mentor checks it
- `python-basics-3-head-1`: Ask them to point to a list and a dictionary and say why each fits.
- `python-basics-3-hands-1`: Ask them to show one function used twice with different inputs.
- `python-basics-3-hands-2`: Cause one of these errors in their code and ask what it means and which line it names.
- `python-basics-3-heart-1`: Ask what the reader suggested and what they changed.

## Safety
None beyond everyday online safety. Any code-sharing or mentor site is the parent's or caregiver's choice; nothing private goes into shared code.
