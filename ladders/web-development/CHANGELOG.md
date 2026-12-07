# Changelog — Web Development

## 1.1.1 — 7 Dec 2026

Patch: the `feeds` link now uses the UX and UI Design ladder's id (`ux-design`; the old `user-experience-design` id did not exist). No change to any rung or can-do.

## 1.1.0 — 5 Dec 2026

Minor version: wording changes and new can-dos only; no can-do ID changed or was removed. From Independent Review follow-ups 1, 2, 3 and 5 (docs/reviews/web-development.md).

- **Senior can-dos rewritten around web-specific work**, so none repeats Software Development's matching can-do:
  - `web-development-60-hands-1`: a full-stack app with a server, database and API → launching a client's data-holding web app on the client's own domain over HTTPS, with shareable addresses and pages search engines can read, and publishing fixes while it is in use. Its Safety Gate entry is unchanged and still applies.
  - `web-development-70-hands-1`: shipping through review, tests and a pipeline with rollback → releasing a front-end change without breaking visitors' cached copies, checking speed and errors in real browsers, and rolling back if either got worse.
  - `web-development-70-heart-1`: review that is specific, kind and about the work → reviewing by trying changes with a keyboard, a screen reader and a second browser, and linking each problem to the WCAG criterion or browser-security rule so the author learns it.
  - `web-development-90-hands-1`: migrating a large site without breaking links, search or accessibility → moving a front end section by section with a redirect for every changed address and accessibility and Core Web Vitals results shown to hold for each section.
  - `web-development-90-heart-1`: mentoring until a developer ships alone → coaching a developer in accessibility and performance practice until they find and fix such problems without help.
  - `web-development-100-head-1`: a design for a web platform used by several teams → a shared front-end foundation (rendering, design system, routing, supported browsers) that keeps every team's pages accessible, fast and secure by default.
  - `web-development-100-head-2`: judging whether a change is correct, accessible, secure and fast → judging a large change by predicting its effect on Core Web Vitals, WCAG conformance, supported browsers and the content security policy, and naming the users each flaw would hurt.
  - `web-development-100-hands-1`: owning a high-traffic product end to end → running a site's accessibility and performance work over a long stretch with published targets, tracked from audits and real visits.
  - `web-development-100-hands-2`: leading developers and designers to ship a product → leading a public-site redesign tested before launch with real users, including disabled users, and shown to serve them better.
  - `web-development-100-heart-1`: growing developers until mentees lead and review → spreading accessibility and performance know-how across teams until people they trained catch these problems in others' changes.
  - `web-development-100-heart-2`: holding the line for users under pressure → winning leaders' agreement to a launch rule against keyboard and screen-reader blockers and unconsented tracking, and keeping it under deadline pressure.
- **`web-development-40-heart-1` is now a true Heart can-do:** asking a screen-reader or keyboard-only user to try the app, listening without defending the design, and changing the app because of it. The building and screen-reader testing it used to hold moved to a new Hands can-do, **`web-development-40-hands-4`** (new ID).
- **`web-development-90-hands-2` split in two:** it now holds only the performance and accessibility budgets the pipeline enforces; the rules for AI-generated interface code are a new can-do, **`web-development-90-hands-3`** (new ID).
- **Rung 50 retitled** from "Builds front ends like a junior developer" to "Builds front ends with a framework", and its summary no longer says "junior developer", so readiness for a first job sits only at rung 60.
- **New prerequisite:** rung 70 now also requires Software Development rung 60. General shipping practice belongs to Software Development (tests at its rung 40, code review at 50, building and running a service with a database at 60, a deployment pipeline with rollback at 70), so rung 70 here can stay about web-specific release and review work. The scope in ladder.yaml says so.
- Mentor checks, summaries, "What it looks like", "Evidence" and "Not yet" on rungs 40, 50, 60, 70, 90 and 100 updated to match. Can-dos now 57 (4/5/5/5/6/5/5/5/5/6/6). Sources unchanged; the Web Vitals and WCAG 2.2 entries list the rungs that now use them. Status stays draft.

## 1.0.0 — 5 Dec 2026

- First draft of the Web Development field ladder, rungs 0 to 100 in steps of 10, 55 can-dos. 100 is a highly capable senior web engineer at the start of a career, with master's-degree depth, who designs, ships and owns web products and leads others. Status draft until an experienced web engineer, an accessibility specialist and a K-12 computer science teacher review it.
- Builds on Software Development (its rung 30 is a prerequisite for rung 40 here, its rung 40 for rung 60) and does not repeat its general programming, open source or operations can-dos.
- Strands: HTML, CSS and JavaScript on the web platform; accessibility (WCAG) from alt text at 10 to whole-site conformance evaluation at 80; performance from 60; browser and web application security from 50; privacy and consent from 60; directing and judging AI-generated web work from 30 (honesty about tool output) through 40, 50, 70, 90 and 100.
- Safety entries: publishing a page while a minor (20), a public hosting account (40), real clients' data, logins and payments (60).
