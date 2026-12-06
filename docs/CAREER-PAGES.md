# Career pages: how far to climb which ladders, and how to get there before the first job

Status: Draft, for Jordan's review. Five hand-written pilot pages plus one generated page for every other O*NET career that a live field ladder prepares for. Public since 6 Dec 2026 (Jordan): indexed, listed in /sitemap.xml, and linked as "Careers" in the main navigation.

## What a career page answers

1. **Which field ladder this career climbs**, where its first job sits on it (`workforce_entry`, docs/FIRST-JOB.md), and the rung at which a person is **definitely job ready** (`job_ready` in pilot.json: a rung and a basis). The first job is where a typical hire starts; definitely job ready is where a person has already done the job's core work, or holds the license the job requires, so an employer would hire them without doubt. It is the first-job rung when that rung already describes doing the work (Accountants, Graphic Designers), the next rung when the first job is a "ready to start" rung (Electricians, Software Developers), and the license rung when a license is required to do the work at all (Registered Nurses).
2. **How far up the other ladders** a person entering the career typically needs to be: the Foundations and Life Skills ladders it needs at rung 30 or above, and up to six supporting field ladders. Each target is a decisive 10-rung band, such as 40–50.
3. **How to build that experience before anyone hires the learner**: projects, portfolios, volunteering, competitions, youth certifications, pre-apprenticeships, shadowing, a micro-business and youth organizations, each tied to the rungs it shows and linked to the institution that runs it.
4. The career's existing facts: O*NET job zone, automation exposure band (docs/AUTOMATION-EXPOSURE.md), the work habits and values O*NET rates highest, and who masters the main field.

## Files

| File | What it holds |
|---|---|
| `catalog/career-profiles/onet-importance.csv` | `onet_soc,domain,element,importance`: O*NET 31.0 importance (0–100, as O*NET OnLine shows it) for skills and knowledge areas, built by `tools/career-data.mjs` from the O*NET 31.0 Database files (Skills, Knowledge, scale IM, converted to 0–100 as O*NET OnLine does). |
| `catalog/career-profiles/element-map.csv` | `domain,element,ladder,foundation`: which First Rungs ladder builds each O*NET element. One element may feed more than one ladder. The `foundation` column is a note only; `catalog/foundations.csv` decides which ladders are Foundations and Life Skills. |
| `catalog/career-profiles/pilot.json` | Per career: O*NET-SOC code, slug, title, role, primary ladder, optional `entry` (`rung`, `roles`) when the career starts above the field's first job (Registered Nurses: rung 70, above the CNA first job at 50), per-career mapping overrides (`"domain|element": "<ladder>"`, or `""` when the main ladder already covers it), and the experience items. |
| `catalog/coverage/soc-coverage.csv` | Every O*NET career and the live ladders that prepare for it. A career gets a generated page when one of them is a field ladder (the first listed is its main ladder). |
| `catalog/career-data.csv` | Job zone, pay (BLS OEWS) and outlook (BLS Employment Projections). Pay is the median only until the OEWS workbook adds the lowest and highest tenths. Where BLS publishes the outlook only for an aggregate (21-1018 covers 21-1011 and 21-1014), `EP_AGGREGATE` in `site/careers.mjs` joins it and the page names the BLS group. Where BLS projects nothing for the career (legislators; military occupations, 55-), the tile says BLS does not publish a job outlook for it. Where the figure exists upstream but is not yet joined, the tile says "Coming", as do pay tiles still waiting for the OEWS data. |
| `site/careers.mjs` | Computes the bands at build time and writes `/careers/` and `/careers/<slug>/`. |

## How a band is set

For each ladder, take the highest importance among the elements mapped to it for that career, then:

| O*NET importance | Target band |
|---|---|
| 70 or more | 50–60 (ceiling) |
| 60–69 | 40–50 |
| 50–59 | 30–40 |
| 40–49 | 20–30 |
| below 40, or not rated | 10–20 |

- Every band is 10 rungs wide, so the target is decisive.
- No target goes above 50–60, the commit line. Higher rungs on another field's ladder describe university study or professional work in that field, which a career does not ask of a newcomer.
- The scale is anchored so that an element O*NET rates "very important" (70 or more) puts the learner at the field's commit line (rung 50–60), the level the ladders treat as ready for entry-level work in a field.
- Supporting ladders appear only when an element is rated 50 or more; at most six, highest first.
- Foundations and Life Skills ladders appear only when the career needs them at rung 30 or above (the band starts at 30 or higher), so pages do not repeat the same ladders without reason (ruled by Jordan, 6 Dec 2026). The set is `catalog/foundations.csv` (id, group foundation|life-skill, reason), the same list the homepage and Ladders page show; career pages read it, and a ladder in it is labelled Foundations or Life skills. A listed ladder with no mapped O*NET element rated for the career is not shown.
- Elements rated 60 or more with no ladder yet are listed on the page as gaps, up to six, highest first, with a count of the rest. They are candidates for the catalog queue.

## Limits

- Importance measures how much an element matters to the work, not how much of it a new hire already has. O*NET's level ratings could refine the bands in the full pass.
- The mapping from O*NET elements to ladders is First Rungs' judgment. Some ladders are broader than the element (for example, the Reading ladder is built around literature, while Reading Comprehension covers work documents too).
- Targets are a guide, not a hiring rule. Employers set their own requirements, and age rules set by law or an employer always apply.

## Experience items

Written in First Rungs' own words. Each names the institution that runs the program and links to its home page, never copying its text. Each item lists the ladder rungs it shows. Visits and shadowing show exposure to the work and claim no rung. Items that involve hazards (mains electricity, clinical work) say what the learner must not do or defer to the institution's own age and safety rules.

## Generated pages

Every career in `catalog/coverage/soc-coverage.csv` whose live ladders include a field ladder gets a page, built by the same template and method as the pilot. A generated page differs from a pilot page in four ways:

- Its title is the O*NET title made singular where that is mechanical ("Electrical Engineers" becomes "Electrical Engineer", "Accountants and Auditors" becomes "Accountant or Auditor"). Titles that are lists or catch-alls ("Claims Adjusters, Examiners, and Investigators", "Engineers, All Other") keep O*NET's wording. It names no single role.
- It has no "definitely job ready" rung and no separate entry rung; those are set by hand per career in pilot.json.
- It has no experience section until experience items are written: a public page shows no empty section (Coordinator, 6 Dec 2026), and the lede mentions experience only when the section is there. Write them per field rather than per career where careers share a field.
- Careers O*NET has not rated for skills and knowledge say so, and set no targets.

To give a career hand-written content, add it to pilot.json; that entry replaces its generated page. Careers with no field ladder yet keep linking to O*NET OnLine from /careers/.
