# Growth strategy: experts, field by field

How First Rungs finds the practitioners who review and maintain its ladders. Status: approved by Jordan Clive, Founder and Lead Maintainer, 6 Dec 2026. The strategy changes by a new ruling; the procedures below can change by pull request.

## The idea

Every ladder starts as a Draft written from public sources. It becomes trustworthy when people who practice the field at a high level read it rung by rung and correct it. First Rungs grows by asking those people directly, one field at a time, in the places where they already gather, and by crediting them in public for the work.

Each element below is marked **Built** or **To build**, as of 6 Dec 2026.

The unit of growth is the field, not the audience. A week in which one licensed electrician reviews the Electrical ladder is a better week than one with a thousand new visitors and no reviews.

## Order of growth: warm first (Jordan Clive, 7 Dec 2026)

Growth runs in three stages, in this order. A stage starts only when the one before it is done.

1. **Expert reviews from people Jordan knows personally.** A dozen or more reviews, from experts Jordan knows, on any ladders where they are genuine experts in the field. Who is asked stays with Jordan and out of this repository (see "Public repository" below).
2. **Then share First Rungs publicly** on Facebook, LinkedIn, X and other networks, from First Rungs' own accounts or from Jordan's own accounts when he chooses to post.
3. **Only after the site shows traction, approach experts Jordan does not know well.** This includes the weekly "Is this right?" ask in the field's own places (element 1), which waits for this stage.

## The YouTube channel (Jordan Clive, 7 Dec 2026)

The First Rungs YouTube channel starts with episode 1, which features the Ladder Maintainer of one field. This replaces the earlier recommendation to wait until the YouTube interest form (/contribute/youtube/) has five offers.

- **Waits on Jordan:** creating the channel under First Rungs' own email (not Patrol Family's), alongside the First Rungs Kit newsletter account (ops/FOR-JORDAN.md, Money and accounts).
- **Episode 1 needs one confirmed Ladder Maintainer first**, through the maintainer path (docs/MAINTAINERS.md). Nothing is recorded or published without that person's agreement.
- What the channel later adds to ladder and career pages, and the interview sign-up for children and teens, is planned in docs/VIDEOS.md.

## The elements

### 1. A weekly "Is this right?" ask, in the field's own places

**To build** (drafts go to Jordan; outreach is paused until he resumes it).

Once a week, First Rungs asks the practitioners of one field a single question: is this ladder right? The ask goes where that field's practitioners already gather: its professional societies and their member forums, its LinkedIn groups, and the public forums and communities practitioners use. It links straight to the ladder's review form.

- One field per ask, named in the first line, with the exact people sought ("licensed electricians, master electricians and electrical instructors").
- The ask is short, plain and specific: one ladder, one link, about how long a review takes, and what changes when they answer.
- Each community's own rules come first. Where a group does not allow such posts, First Rungs does not post there, or asks its moderators first.
- Posts go out only from First Rungs' own accounts, or from Jordan's own accounts when he chooses to post them. Nothing is posted in his name without his approval.

### 2. Credit an expert can share

**To build** (the badge image and its share link).

Reviewers are credited by name on the ladder and in the site's reviewer listings (docs/PEOPLE.md). First Rungs adds credit made to be shared: a reviewer badge (an image naming the ladder, the reviewer and the date) and the reviewer's own page, which an expert can post on LinkedIn or link from a professional profile.

The badge credits an adult's professional work on an open standard. It is not something First Rungs awards to learners: the ladders themselves give no badges, points or rewards (brand/VOICE.md).

### 3. Connectors

**Built**: the how-to and the Connectors list (/contribute/connectors/, featured on the home page).

Many experts will hear about First Rungs from someone they know. A Connector is a person who introduces practitioners to a ladder in their field.

- The how-to is at /contribute/connectors/ (/contribute/connect/ redirects there). The Connector sends the ladder's link with a note in their own words, and the expert gives the Connector's name in the review form's optional "Who referred you?" field. Connectors may also nominate experts, with their agreement, through /contribute/nominate/.
- When a review a Connector brought in is accepted, the Connector is credited by name alongside the reviewer.
- The Connectors list: every consenting Connector with at least one accepted review, ranked by the number of distinct experts referred whose reviews were accepted (tools/connectors.mjs), featured on the home page. Only names are shown, never contact details.

### 4. A visible person

**To build.**

People answer people. Every ladder page is to name Jordan Clive, Founder and Lead Maintainer, as the person responsible for First Rungs until the field has its own Ladder Maintainers, with a link to his public profile. Field by field, the named person becomes that field's Ladder Maintainers.

### 5. The newsletter is the hub

**To build** (Jordan is setting up its account; it has sent nothing yet).

One newsletter carries the weekly rhythm: new ladders, ladders newly Expert reviewed (with their reviewers and Connectors named), and the fields that need experts now, starting with the Field of the week. Every ask, badge and Connector credit links back to it, so a person who arrives once can follow along.

### 6. Field of the week (home page)

**Built.**

The home page features one field each week, from `catalog/field-of-week.csv`. The section states exactly who First Rungs is looking for in that field, then lists the contributions wanted, each as one clear action:

1. **Review the ladder**, and its skill ladders: links to each review form.
2. **Become a Ladder Maintainer**: links to the maintainer path (/contribute/maintain/).
3. **Offer to appear on the First Rungs YouTube channel**: a short interest form (/contribute/youtube/), a contribution form of the "YouTube feature" type. The channel is not set up yet; the form gathers offers, nothing is recorded or published without the person's agreement, and no date is promised.
4. **Ask others in the field to review**: the Connector how-to (/contribute/connectors/).
5. **Weigh in on the field's career pages**: links to the career pages whose main ladder it is, and the Suggest a change form, set to that ladder with "Career page" in the Rung box.

The weekly ask (element 1) and the newsletter (element 5) point to the same field and the same section.

## How the Field of the week is chosen

The field is the top of the "Ladders needing contributors" ranking (/contribute/ladders-needing-contributors/): ladders that are not yet Expert reviewed, have no named Ladder Maintainer, or both, ranked by how many career pages list them. A field reaches more young people's futures the more careers depend on it, so its review matters most.

- Only field ladders are featured. A skill ladder is reviewed with its field.
- A field featured in the 8 weeks before is skipped, and the next field in the ranking is taken.
- `node tools/field-of-week.mjs` prints the pick for the coming week. `node tools/field-of-week.mjs --add --seek "<who First Rungs is looking for>"` adds the row.
- The run that adds the row writes `who_we_seek` by hand: the exact practitioners, by their field's own titles and credentials, plural, without names. `notes` records the rank and what the ladder needs.
- `catalog/field-of-week.csv` columns: `week_start` (a Sunday, YYYY-MM-DD), `ladder_id`, `who_we_seek`, `notes`. The site shows the row whose week has started most recently. `npm test` checks every row and the rendered section.

## The weekly cadence

Weeks start on Sunday.

| When | What | Who |
|---|---|---|
| Sunday, Catalog & Taxonomy run | Add next week's row to `catalog/field-of-week.csv` from the ranking; the site shows it once its week starts | Catalog & Taxonomy |
| Monday | Draft the week's "Is this right?" ask, and the list of places to post it, for Jordan | Experts & Community (paused until Jordan resumes outreach) |
| During the week | Triage reviews, YouTube interest and career-page fixes from the website forms; credit reviewers and Connectors | Site & Repo, Coordinator |
| Friday | Newsletter draft: new ladders, newly reviewed ladders, next week's field | Brand, for Jordan to send |

Nothing is posted, sent or signed up for without Jordan (ops/THREADS.md). The YouTube channel and the newsletter are not live yet; until they are, the YouTube form is an interest list and the newsletter has no issues.

## What success looks like

Count only what makes the ladders better.

- **Accepted reviews**: expert reviews worked into a ladder, per week and per featured field.
- **New Ladder Maintainers**: fields that gain their first named Ladder Maintainer, and ladders that reach Expert reviewed.
- **Connectors**: people with at least one accepted review they brought in.

Not counted as success: page views, followers, likes, impressions, newsletter sign-ups on their own, or form submissions that do not lead to an accepted contribution. A field of the week succeeds when its ladder has at least one accepted expert review within four weeks. A field that gets none is noted in the Field of the week's `notes` and becomes eligible again after 8 weeks.

## Public repository

This file is public. It holds strategy only: no private names, contact details, lists of people to approach, or drafts of messages to individuals. Those stay out of this repository.
