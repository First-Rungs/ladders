# Unpaid and volunteer callings

`unpaid-callings.csv` lists 50 unpaid callings and volunteer roles that could become First Rungs ladders: parenting, caregiving, homemaking, home education, faith leadership, mentoring, coaching, civic service, emergency response and stewardship. It is a proposal list. No ladder in it is drafted, and the Ladder Factory queues rows only after they are picked.

## Columns

- `rank`: overall order, weighing how many people do the work, how much it matters to families, how early young people can start, and how solid the outside anchors are.
- `status`: `new` (not in `catalog.csv`), `existing` (already a catalog id; no new ladder needed) or `broaden` (an existing catalog ladder should widen to cover the calling).
- `catalog_match`: related catalog ids. `pending:` marks ids proposed in `new-ladders.csv` but not yet in the catalog.
- `proposed_parents`: for skill ladders, the fields their top rung counts toward.
- `leading_institutions`: who to point to. Ladders cite them and never copy their text.
- `anchors`: credentials, levels or milestones that could anchor upper rungs.
- `scale`: one figure showing how many people do the work, with its source and year.
- `youth_entry`, `gate`: how young people start, and any Safety Gate or youth-protection need.

## How it was built

The areas were checked against how official surveys sort unpaid work, so the list does not miss large forms of service:

- AmeriCorps and Census, Civic Engagement and Volunteering Supplement (2023 headline report; activity types from the 2017 wave; organization types from 2015).
- BLS American Time Use Survey lexicon (household activities, caring for household and nonhousehold members, religious activities, volunteer activities).
- ILO forms-of-work resolution (2013), UN ICATUS 2016 and the ICNPO nonprofit classification.
- Points of Light Civic Circle; Idealist (which absorbed VolunteerMatch in 2025); NCVO Time Well Spent.

Every scale figure comes from a page that was opened; the doc linked from the pull request lists the URLs.

## Rulings this list raises

1. Where 100 sits for callings climbed mostly as adults (parenting, foster care, court advocacy). Recommendation: keep the scale; rungs 0 to 50 cover what a young person can do now, and upper rungs are climbed as an adult.
2. Whether Family & home becomes a thirteenth category for parenting, caregiving, home education, family life, babysitting and childcare.

## Neutrality

Faith rows describe how to lead, teach and care for people in any tradition, never doctrine. Family rows are written for every family form. Civic rows teach methods, never positions.
