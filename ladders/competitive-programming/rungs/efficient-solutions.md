---
ladder: competitive-programming
slug: efficient-solutions
order: 3
title: Efficient Solutions
can_dos:
- id: competitive-programming-3-head-1
  facet: head
  text: Can estimate whether an idea will run in time by working out its growth with big-O and the input limits.
  mentor_check: Give a problem with limits and ask whether a nested loop would pass and why.
- id: competitive-programming-3-hands-1
  facet: hands
  text: Can replace a try-everything solution with a faster one using sorting, prefix sums, binary search or a set or dictionary.
  mentor_check: Ask them to show a slow and a fast solution to the same problem and time both.
- id: competitive-programming-3-hands-2
  facet: hands
  text: Can find why a solution fails a hidden test by writing a brute-force checker and comparing answers on random inputs.
  mentor_check: Ask them to show their checker and the input that caught a bug.
- id: competitive-programming-3-heart-1
  facet: heart
  text: Can keep a log of problems they could not solve and come back to them later.
  mentor_check: Ask to see the log and a problem they later solved.
prerequisites:
- ladder: competitive-programming
  rung: first-contest-problems
next:
- ladder: competitive-programming
  rung: algorithms-and-proofs
safety:
- can_do: competitive-programming-3-hands-1
  why: Contest and practice sites need accounts and have forums where strangers post. A parent or caregiver approves each site within its own sign-up rules, the profile carries no personal details, and contact with strangers stays on the site's public forums, with no private messages or off-site chats.
  tier: note
credentials: []
ways_to_learn:
- kind: website
  title: USACO Guide, Silver section (community study guide)
  url: https://usaco.guide/
  sponsor: false
- kind: program
  title: USA Computing Olympiad (Silver division)
  url: https://usaco.org/
  sponsor: false
- kind: course
  title: Algorithms (Khan Academy)
  url: https://www.khanacademy.org/computing/computer-science/algorithms
  sponsor: false
- kind: book
  title: Competitive Programmer's Handbook (Antti Laaksonen, free PDF)
  url: https://cses.fi/book/book.pdf
  sponsor: false
---

## Summary
The learner turns slow solutions into fast ones by reasoning about running time and choosing the right technique. They test against a brute-force checker and return to problems they could not solve.

## What it looks like
The learner's first solution times out on large inputs, so they work out it is quadratic, sort the data and use binary search instead. A random test against their slow version finds one more bug.

## Evidence
Accepted solutions that need an efficient idea, a brute-force checker and a log of unsolved problems revisited (mentor-attested).

## Not yet
Codes the first idea without checking the limits; cannot explain why their solution timed out; gives up on a hard problem for good.

## How a mentor checks it
- `competitive-programming-3-head-1`: Give a problem with limits and ask whether a nested loop would pass and why.
- `competitive-programming-3-hands-1`: Ask them to show a slow and a fast solution to the same problem and time both.
- `competitive-programming-3-hands-2`: Ask them to show their checker and the input that caught a bug.
- `competitive-programming-3-heart-1`: Ask to see the log and a problem they later solved.

## Safety
- `competitive-programming-3-hands-1`: contest and practice sites need accounts and have forums where strangers post. A parent or caregiver approves each site within its own sign-up rules, the profile carries no personal details, and contact with strangers stays on the site's public forums, with no private messages or off-site chats.
