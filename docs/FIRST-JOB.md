# First job: where entry-level work starts on a field ladder

A field ladder may mark the rung where a typical entry-level hire in the field stands. It answers a parent's question beside "what does mastery take?": "how far up is a first job?" First Rungs' aim is for young people to be past that rung in their chosen field by the time they enter the workforce, because AI and robots increasingly do the entry-level work through which people used to learn a trade or profession.

## Where it lives

`workforce_entry` in ladder.yaml (field ladders only, optional; `schema/ladder.schema.json`):

```yaml
workforce_entry:
  rung: 50
  roles: [prep cook]
  basis:
    method: rung-text
    note: Rung 50 is the set of foundations a professional kitchen expects of a new cook, so a typical first kitchen job, prepping under a cook or chef, starts here. Holding a station through service as a line cook is rung 60.
    sources: []
```

- **rung**: one of the ladder's rungs (check 11 fails otherwise).
- **roles**: one to four entry-level job titles in plain words, lower case except proper names, singular ("apprentice electrician", not "Apprentice Electricians"). The site writes them as "as a prep cook or a line cook"; each role must read correctly after "a" or "an".
- **basis.method**:
  - `rung-text`: the rung's own summary, can-dos, evidence or credentials already name the entry role or apprenticeship, or describe the work of that role as a new hire.
  - `credential`: the license, certificate or apprenticeship admission that opens entry-level work sits at this rung.
  - `job-data`: entry requirements published by a leading institution or labor-market source, such as O*NET job zones and the U.S. Bureau of Labor Statistics Occupational Outlook Handbook ("how to become one").
- **basis.note**: one or two sentences, in First Rungs' own words, on why the first job sits here. Never copy a source's text.
- **basis.sources**: required for `credential` and `job-data`. Title, publisher and an https link, for pages actually opened.

## How to place it

1. Read the field's rungs from 40 to 80. The entry rung is the lowest rung at which an employer would pay the learner to do the field's core work under supervision. It is not a summer job outside the field and not a volunteer role. When one rung says the learner is ready to be hired (ready for a first job, ready to apply for an apprenticeship, has the foundations an employer expects of a new hire) and the next says they work in the role, choose the "ready" rung.
2. In trades, it is usually apprenticeship admission or first-year apprentice work. In licensed professions, it is the first paid role open before the license (for example a nursing assistant or a paralegal) unless the field has no paid pre-license role, in which case it is the base license. In knowledge fields, it is the entry role a bachelor's degree or a portfolio opens (a junior developer, an assistant editor). Where a field has no paid entry role of its own (many sports, languages, instruments and hobby arts), leave it unset; do not borrow a coaching, teaching or interpreting role or another ladder's career (ruled by Jordan, 6 Dec 2026).
3. Prefer the rung's own text. When the rungs do not name a role, check a leading source, cite it, and write the note in our own words.
4. A separate reviewer checks each placement against the rung text and the sources before merge, like any ladder change. It changes no can-dos or rungs, so adding it leaves the version unchanged, as with `who_masters`.

## On the site

- The 0 to 100 track on the ladder page and on every rung page shows a tick labelled "First job" at that rung.
- The rung list on the ladder page runs from the top rung down and marks that rung "First job". A dashed marker under it reads "Job ready from about rung <N> up", and a jump link above the list goes to it.
- That rung's page says "First job. A typical entry-level hire in <field> starts at about this rung, as a <role> or <role>." with a link to /glossary/#first-job.
- The ladder's share image shows a "First job" tick on its 0 to 100 bar.
- The adopter feed carries the block as written in ladder.yaml.

## Limits

The marker is a guide, not a hiring rule. Employers set their own requirements, entry points differ between regions and employers, and any minimum age set by law or an employer always applies, whatever rung the learner has reached (see /glossary/#rungs-not-ages). Site copy says that most field ladders show where a first job starts, never all of them.

## Status

Draft. Added 6 Dec 2026 (ruling 5 of the site messaging plan). Field ladders are filled first where the rung text already names an entry role, then in researched batches, each with a separate reviewer. `npm run check` prints how many field ladders do not carry it yet.
