# Launch copy

Copy for the Site & Repo thread to place on the homepage, /about, /how-it-works and /contribute. Written by the Brand thread, 5 Dec 2026, to `brand/VOICE.md`. Status: draft, for use; wording can change by pull request. Nothing here is sent in anyone's name.

The four pages already carry their main copy in `site/build.mjs`. This file supplies what they lack: page descriptions for search and link previews (all four currently fall back to the descriptor), a launch notice, a short "what First Rungs is not" block, and a first-time reviewer intro. Placeholders in braces (`{ladders}`, `{can_dos}`) are the live counts the build already computes; never hard-code a number.

## Fixed lines (from VOICE.md, word for word)

- Lockup: first rungs · Automation is taking out the first career rungs. · Explore fields with your child and be their first career mentor before finding the right expert to assist them toward mastery.
- Purpose line: AI and robotics are taking over the entry-level work that used to be the first rungs of a career. First Rungs helps young people climb past those rungs in the field they choose, so they start work already past entry level.
- Homepage H1 and lede (ruled 7 Dec 2026, 5:26 PM): Get past the first rungs before the first job. Many entry-level jobs will be automated before your child grows up. Be their first career mentor: explore fields together, then find the expert who takes them to mastery.
- Headline question (visitor video only since 7 Dec 2026, 5:26 PM): What was your child born to do?
- Rallying line (About page only): Find what you were born to do.

## Page descriptions

For `<meta name="description">` and `og:description` (`desc` in `page()`). Each is under 155 characters.

| Page | Description |
|---|---|
| Home | Many of today's entry-level jobs are being automated. Open capability ladders from 0 to 100 help parents and expert mentors get young people past the first rungs of the field they choose. (7 Dec 2026, drawn from the 12:27 PM stakes paragraph, which has since left the hero; kept by the 5:26 PM ruling; also the default share description. Over 155 characters so share previews carry the whole line.) |
| /how-it-works | How First Rungs works: field ladders from 0 to 100, short skill ladders, can-dos a mentor can check, and records the family keeps. |
| /about | First Rungs is an open standard of capability ladders for young people, so they start work past the first rungs of their field. Why it exists and who runs it. |
| /contribute | Review a ladder, suggest a change, nominate an expert or map a credential. No account needed, and every reviewer is credited by name. |

## Homepage

**Launch notice** (one line above the hero while the site is new; remove after the first expert-reviewed ladder):

> First Rungs opened in December 2026. Every ladder is a Draft until named experts in its field review it. [What Draft means](/how-it-works/#status)

**Short summary** (for the footer or a link preview where the descriptor is too short):

> First Rungs describes what mastery takes in every field, rung by rung, from 0 to 100. A parent picks a ladder, a mentor they trust checks each step, and the family keeps the record. The aim is for young people to start work already past the first rungs of the field they chose.

## /how-it-works

**Three-line summary** (a box above the first heading, for readers who will not scroll):

> 1. Pick a ladder that fits what your child already loves, and find the rung they are on.
> 2. Aim at the next rung. Each can-do says what to practise and how a mentor checks it.
> 3. Ask a mentor you trust to confirm it. The signed record goes home to the family.

## /about

**What First Rungs is not** (after the pillars paragraph, before the founder's note):

> First Rungs is a standard, not a program. It does not award badges, points or streaks. It does not rank young people, label them gifted or behind, or say what anyone should become. It does not match mentors with children or carry messages between them. It holds nothing that identifies a child. It does not certify anyone: credentials come from the institutions that issue them, and First Rungs points to those institutions without claiming their endorsement.

## /contribute

**First-time reviewer intro** (under the lede):

> You do not need to know the whole field. If you can say "this can-do is right", "this one is missing" or "this link is broken", that is a useful contribution. Experts who review a ladder rung by rung help most: their reviews are how a ladder leaves Draft.

**Note under every form** (adults only, nothing that identifies a child):

> Please write as an adult. Do not include a child's name, age, school or photo.

## Share lines

For the repository description, link previews and anyone sharing the site. Plain, no hashtags, no exclamation marks.

- First Rungs: open capability ladders so young people start work already past the first rungs of their chosen field. Free to use, cite and build on. firstrungs.org
- What does mastery take in the thing your child loves? First Rungs writes it down, rung by rung. firstrungs.org
- For schools and programs: one open standard for ladders and Mentor Checks. Ladders are CC BY 4.0, and can-do IDs do not change within a major version. firstrungs.org/how-it-works/#programs

## Checks on this copy

- Names people as VOICE.md rules: "your child", "young people", "children" (ruled 4 Dec 2026).
- No founding supporter or other project is named here. Supporters are credited only on /about (Origins, Supporters) and in the README credit line.
- No hype words, no exclamation marks, no claim of endorsement or certification.
- Every statement matches the site as of 5 Dec 2026: Draft labels, nothing that identifies a child, CC BY 4.0, parent-chosen mentors.
