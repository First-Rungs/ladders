---
# One file per named rung: rungs/<slug>.md. Copy this for second-rung.md and third-rung.md.
ladder: your-ladder-id
slug: first-rung
order: 1                       # position in ladder.yaml rungs, starting at 1
title: First Rung
# 3 to 6 can-dos. Head, hands and heart must each appear at least once.
# Each starts with "Can", uses a concrete verb, and is yes/no observable.
# No ages, points or percentages. Say "kids", never "children".
# ID = <ladder>-<rung slug>-<facet>-<n>. IDs are permanent: never reuse or rename one without a major version.
can_dos:
  - id: your-ladder-id-first-rung-head-1
    facet: head                # knows and understands
    text: Can explain ...
    mentor_check: Ask them to ...   # one line: how a mentor checks this can-do
  - id: your-ladder-id-first-rung-hands-1
    facet: hands               # does and makes
    text: Can build ...
    mentor_check: Watch them ...
  - id: your-ladder-id-first-rung-heart-1
    facet: heart               # character, care, judgment
    text: Can stay with ...
    mentor_check: Ask someone who has worked with them ...
prerequisites: []
next: [{ladder: your-ladder-id, rung: second-rung}]
safety: []
credentials: []
ways_to_learn:                 # 3+ different kinds: book, video, course, program, tool, website, article
  - kind: book
    title: Title
    url: https://example.org/replace-me
    sponsor: false             # true if a sponsor pays for or provides it; sponsors get credit, never control
  - kind: video
    title: Title
    url: https://example.org/replace-me
    sponsor: false
  - kind: program
    title: Title
    url: https://example.org/replace-me
    sponsor: false
---

<!-- Body: keep these four headings exactly. Plain words a beginner and a master can both read. -->

## Summary
Two or three sentences on what someone at this rung can do.

## What it looks like
A short picture of this rung in real life.

## Evidence
What a parent or mentor could see or keep to show the rung is reached.
Evidence levels: parent-attested, mentor-attested, credentialed.

## Not yet
Signs that someone is close but not there yet.
