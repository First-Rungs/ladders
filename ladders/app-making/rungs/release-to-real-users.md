---
ladder: app-making
slug: release-to-real-users
order: 4
title: Release to Real Users
can_dos:
- id: app-making-4-head-1
  facet: head
  text: Can explain how they split the app into modules or objects and what each part is responsible for.
  mentor_check: Ask them to walk through the parts of their app.
- id: app-making-4-hands-1
  facet: hands
  text: Can take an app from idea to a release other people use, with an interface and stored data.
  mentor_check: Ask to see the released app and who uses it.
- id: app-making-4-hands-2
  facet: hands
  text: Can write automated tests for their own functions and run them before every change.
  mentor_check: Ask them to run their tests and then make a small change.
- id: app-making-4-hands-3
  facet: hands
  text: Can find and fix an accessibility problem, such as low contrast or a control that needs a mouse or precise tap.
  mentor_check: Ask them to show an accessibility problem they fixed and how they found it.
- id: app-making-4-heart-1
  facet: heart
  text: Can collect only the data their app needs and tell users plainly what it keeps.
  mentor_check: Read the app's privacy note with them and check it matches what the app stores.
prerequisites:
- ladder: app-making
  rung: apps-for-someone
next: []
safety:
- can_do: app-making-4-hands-1
  why: App store developer accounts are held by adults (Apple asks that the account holder be a legal adult in their region), and releasing brings contact with members of the public; while a minor, release goes through a parent-managed account, the parent approves each release, its listing and any money settings, and reviews and messages from users are read with a parent.
  tier: note
- can_do: app-making-4-heart-1
  why: Collecting data from users, especially children, carries legal duties; the app does not knowingly collect personal information from children covered by children's privacy law (such as the U.S. COPPA rule) unless the adult responsible has made sure the law's parental-consent rules are met, and a parent reviews what any release collects.
  tier: note
credentials: []
ways_to_learn:
- kind: program
  title: Congressional App Challenge
  url: https://www.congressionalappchallenge.us/
  sponsor: false
- kind: website
  title: Apple Developer Program enrollment help
  url: https://developer.apple.com/support/enrollment/
  sponsor: false
- kind: website
  title: Children's privacy guidance (U.S. Federal Trade Commission)
  url: https://www.ftc.gov/business-guidance/privacy-security/childrens-privacy
  sponsor: false
- kind: course
  title: CS50x Introduction to Computer Science (Harvard)
  url: https://cs50.harvard.edu/x/
  sponsor: false
---

## Summary
The learner releases a finished, tested app that other people use. It is organized into clear parts, checked for accessibility and honest about the little data it keeps.

## What it looks like
The learner rebuilds their club's sign-up app in a text-based framework with separate parts for screens, storage and rules, writes tests for the rules, and releases it through a parent's developer account to the club's members with a one-paragraph privacy note.

## Evidence
The released app, its tests, an accessibility fix and its privacy note, with users confirming they use it (mentor-attested).

## Not yet
Releases without tests; collects emails or locations it does not need; leaves an app with no privacy note.

## How a mentor checks it
- `app-making-4-head-1`: Ask them to walk through the parts of their app.
- `app-making-4-hands-1`: Ask to see the released app and who uses it.
- `app-making-4-hands-2`: Ask them to run their tests and then make a small change.
- `app-making-4-hands-3`: Ask them to show an accessibility problem they fixed and how they found it.
- `app-making-4-heart-1`: Read the app's privacy note with them and check it matches what the app stores.

## Safety
While the learner is a minor, releases go through a developer account a parent or guardian owns and manages, and the parent approves each release, its store listing and any money settings. The app collects as little as possible: no personal information from children covered by children's privacy law (such as the U.S. COPPA rule) unless the adult responsible has made sure its parental-consent rules are met, and no location, contacts or photos unless the app truly needs them and a parent agrees. Reviews and messages from users are read with a parent; the learner shares no personal details with users.
