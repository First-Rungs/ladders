---
ladder: cryptography-and-codes
slug: breaking-and-defending
order: 4
title: Breaking and Defending
can_dos:
- id: cryptography-and-codes-4-head-1
  facet: head
  text: Can explain how a simple cipher hides a message and why modern encryption is far harder to break.
  mentor_check: Ask them to compare breaking a substitution cipher with breaking modern encryption.
- id: cryptography-and-codes-4-head-2
  facet: head
  text: Can explain confidentiality, integrity and availability with an example of each from home or school.
  mentor_check: Ask for one example of each.
- id: cryptography-and-codes-4-hands-1
  facet: hands
  text: Can break a substitution cipher by hand using letter frequencies and common short words.
  mentor_check: Give them a substitution-ciphered paragraph and watch their method.
- id: cryptography-and-codes-4-hands-2
  facet: hands
  text: Can solve beginner security puzzles, such as decoding a message or finding hidden information in a file, on a practice range built for learners.
  mentor_check: Ask them to show a solved beginner cryptography challenge and how they solved it.
- id: cryptography-and-codes-4-heart-1
  facet: heart
  text: Can refuse to get into someone else's account or device without permission, even as a joke or with a known password, because it is wrong and against the law.
  mentor_check: Ask what they would do if they learned a friend's password.
prerequisites:
- ladder: cryptography-and-codes
  rung: bits-and-packets
next: []
safety:
- can_do: cryptography-and-codes-4-hands-2
  why: Trying security skills on a system without permission can break the law, such as the US Computer Fraud and Abuse Act or the UK Computer Misuse Act, even when nothing is damaged. The learner practises only on a practice range or competition built for learners, or on a device they own, never on a real website or on a school, work or friend's account, device or network. A parent or caregiver approves the range account within its own sign-up rules and knows which platforms the learner uses.
- can_do: cryptography-and-codes-4-heart-1
  why: Getting into an account or device without the owner's permission is against the law, even with a known password; the learner practises only on practice ranges built for learners.
credentials: []
ways_to_learn:
- kind: website
  title: picoCTF (Carnegie Mellon University)
  url: https://picoctf.org/
  sponsor: false
- kind: tool
  title: CyberChef (GCHQ, a free data and cipher tool)
  url: https://gchq.github.io/CyberChef/
  sponsor: false
- kind: course
  title: CS50's Introduction to Cybersecurity (Harvard)
  url: https://cs50.harvard.edu/cybersecurity/
  sponsor: false
- kind: book
  title: The Code Book (Simon Singh; also published in a version for young people)
  url: https://simonsingh.net/books/the-code-book/
  sponsor: false
---

## Summary
The learner breaks substitution ciphers with frequency analysis and solves beginner cryptography puzzles on a practice range. They understand why modern encryption is far stronger and never use what they know on someone else's account.

## What it looks like
The learner counts letters in a ciphered paragraph, guesses that the most common one is E, finds THE and AND, and cracks it. Later they solve a beginner decoding challenge on a learner range and explain why the same trick fails against the encryption in a messaging app.

## Evidence
A broken substitution cipher with frequency counts, a solved beginner challenge with a short write-up and the learner's explanation of modern encryption (mentor-attested).

## Not yet
Guesses letters with no method; thinks any code can be broken with enough effort in the same way; would try a friend's password to prove a point.

## How a mentor checks it
- `cryptography-and-codes-4-head-1`: Ask them to compare breaking a substitution cipher with breaking modern encryption.
- `cryptography-and-codes-4-head-2`: Ask for one example of each.
- `cryptography-and-codes-4-hands-1`: Give them a substitution-ciphered paragraph and watch their method.
- `cryptography-and-codes-4-hands-2`: Ask them to show a solved beginner cryptography challenge and how they solved it.
- `cryptography-and-codes-4-heart-1`: Ask what they would do if they learned a friend's password.

## Safety
- `cryptography-and-codes-4-hands-2`: Trying security skills on a system without permission can break the law, such as the US Computer Fraud and Abuse Act or the UK Computer Misuse Act, even when nothing is damaged. The learner practises only on a practice range or competition built for learners, or on a device they own, never on a real website or on a school, work or friend's account, device or network. A parent or caregiver approves the range account within its own sign-up rules and knows which platforms the learner uses. This follows the Cybersecurity testing rule.
- `cryptography-and-codes-4-heart-1`: Getting into an account or device without the owner's permission is against the law, even with a known password; the learner practises only on practice ranges built for learners.
