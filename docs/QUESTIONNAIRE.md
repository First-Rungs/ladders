# Parent questionnaire: method and sources

Status: Draft. Questionnaire version `q1`. The questions, weights and field profiles below are First Rungs' own work and have not yet been reviewed by named experts in vocational psychology.

## What it is

A parent or caregiver answers 24 short questions about one child, plus which areas the child already returns to on their own. The page suggests ten field ladders that fit, to help the family choose the one the child will climb, and gives a free one-page report. It is a starting point for choosing a field, not a test, a diagnosis or a career prediction.

## How it works

- **Six interest types.** The questions follow John Holland's six interest types, known as RIASEC: Realistic, Investigative, Artistic, Social, Enterprising and Conventional (Holland, *Making Vocational Choices*, 3rd ed., 1997). The U.S. Department of Labor's [O*NET](https://www.onetcenter.org/) describes every occupation with the same six types, which is what lets a child's answers be compared with a field's careers. The page uses plain names for parents: building and doing, figuring things out, creating, helping and teaching, leading and persuading, organizing.
- **What the child chooses to do (18 questions).** Three observable behaviors for each type. Children's interests can be measured with activity questions on the six types, but the six-type structure holds less well for younger children and grows clearer with age, through the middle-school years (Tracey and Ward, "The structure of children's interests and competence perceptions," *Journal of Counseling Psychology*, 1998). For the youngest age bands the profile is a rough guide. The wording is First Rungs' own. It does not reuse items from the O*NET Interest Profiler or any published inventory.
- **What the child picks up quickly (6 questions).** One question per type on how readily the child learns it. Research measures interest and competence apart because they are related but different (Tracey and Ward, 1998). Interest counts for three quarters of each type's score and quickness for one quarter.
- **Areas the child already returns to.** Ticking one of the site's seventeen categories adds a small amount to every field in it.
- **Matching.** Each field ladder carries a three-letter interest code (`catalog/field-interests.csv`). A field's score adds the child's above-average or below-average strength in each of its three letters, weighted 3, 2 and 1 so the first letter counts most, a position weighting in the spirit of Iachan's congruence index for three-letter codes (Iachan, "A measure of agreement for use with the Holland classification system," *Journal of Vocational Behavior*, 1984). The top ten keep at most three fields from one category, so the list spans fields to compare.
- **Answers of "Not sure"** are left out. A type with no answers counts as average. The child's strongest interests are the types above the child's own average, at most three; when every type is level, the page names none and says the answers show no clear leaning yet.

## Field profiles and careers

`catalog/field-interests.csv` gives each field ladder a three-letter interest code and six careers, each an O*NET-SOC occupation listed in `catalog/careers.csv`. The codes were assigned by reading the interest profiles of the occupations each field leads to (`basis: linked-occupations`, where `catalog/catalog.csv` lists O*NET codes for the field) or, for fields with no single occupation such as languages, chess and sports, by judgment from the careers listed (`basis: authored`). They are Draft and should be checked against the O*NET database's interest scores before the questionnaire leaves Draft. Every new field ladder adds a row.

Careers come from [O*NET OnLine](https://www.onetonline.org/) by the U.S. Department of Labor, Employment and Training Administration (USDOL/ETA), used under the [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) license. O*NET® is a trademark of USDOL/ETA. First Rungs has modified the information by choosing which occupations to show for each field, by picking the two highest Work Values for each career (ties go to the value that is lower on average across occupations) and rewording them, and by writing its own one-line note for each Job Zone. O*NET 31.0 merged Job Zones 1 and 2; the report shows that zone as "1 to 2 of 5". USDOL/ETA has not approved, endorsed or tested these modifications.

## Limits, said plainly

- **Interests change.** They become steadily more stable from early adolescence, the youngest age studied, into adulthood ([Low, Yoon, Roberts and Rounds, *Psychological Bulletin*, 2005](https://pubmed.ncbi.nlm.nih.gov/16187855/)). For young children especially, the list is a set of fields to compare, not a forecast.
- **A parent sees part of the picture.** Parents and children often rate a child's interests differently. Teens can answer alongside their parent.
- **Interest matters, and so does the child's own drive.** Interest fit predicts later performance and persistence at work and in study ([Nye, Su, Rounds and Drasgow, *Perspectives on Psychological Science*, 2012](https://doi.org/10.1177/1745691612449021)), but nothing replaces reading a field's higher rungs with a child and seeing which one they want to climb on their own.
- **The field profiles are Draft.** See above.

## Privacy

No names. The page asks for an age band, never a birth date. A parent may number children (Child 1, Child 2) to keep track; the numbers and answers stay in the browser on that device. Unless the parent unticks the research box (it starts ticked, ruled by Jordan 6 Dec 2026), the answers are sent without the child's number, with the age band and the month, and stored for research on how children's interests relate to fields. Full notice: [firstrungs.org/privacy](/privacy/).

## Reports

- **One-page report (free).** The child's six interest strengths and the ten fields, each with one line on why it is on the list and its link.
- **Eleven-page report.** The one-page report plus one page per field: what the field is and why it is on the list; its first rungs (number and title only, rungs 0 to 30); the easiest credentials to aim for (up to three, at rung 50 or below, from the ladder's rung credentials and credential crosswalk); where to meet people in the field (up to four programs from the ladder's ways to learn); and six careers it leads to. When `catalog/career-data.csv` is present, each career shows how hard it is to get into (O*NET Job Zone, with a note on why), pay (BLS OEWS: lowest tenth, median, highest tenth), outlook (BLS Employment Projections), the traits of people who do well in it (O*NET Work Styles, the two most important, from catalog/career-traits.csv) and what the work rewards (O*NET Work Values), with the sources printed on the page. Without that file the careers are listed by title with a pointer to O*NET OnLine. O*NET-SOC codes are not printed.
- **Career facts.** `catalog/career-data.csv` is built by `tools/career-data.mjs` from the unchanged public files on the `data/career-sources` branch, fetched by `.github/workflows/career-sources.yml`: O*NET 31.0 Job Zones (how hard to get in, with First Rungs' own one-line note per zone) and O*NET 30.2 Work Values (the two highest, in plain words; O*NET dropped Work Values after 30.2). BLS pay (OEWS) and outlook (Employment Projections) are added when those files are on the branch; bls.gov refuses downloads from GitHub Actions, so they are downloaded by hand. Each career's automation exposure band (higher, some or lower, or "not rated" when no source rates it, never a guessed band; ruled by Jordan 6 Dec 2026) comes from `catalog/automation-exposure.csv`, method in docs/AUTOMATION-EXPOSURE.md, and is printed as "AI and robots: … exposure" with the approved explanation in the source line. The report prints the sources for only the facts it shows.
- **Unlocking it: a verified public post.** Ruled by Jordan, Dec 2026: no payment, no copy-link option. The parent shares firstrungs.org on Bluesky, X, Facebook or Threads and pastes the link to the post. `api/share-check.js` looks the post up once through the platform's own public, keyless service (Bluesky public AppView; X oEmbed, following t.co links one hop; Meta oEmbed for Facebook and Threads, public posts only) and unlocks the report only if the post links to firstrungs.org. Nothing is stored or logged. Limits: it cannot prove the post is the parent's own, or that it stays up; LinkedIn and Instagram offer no such lookup and are not offered. The shared link is the home page, so the preview card always shows the home page's title and image.
- Reports are made in the browser. Nothing is uploaded to make them.

## Changing the method

A change to the questions, weights or matching is a new questionnaire version (`q2`), so research records stay comparable within a version. Record the change in this file.
