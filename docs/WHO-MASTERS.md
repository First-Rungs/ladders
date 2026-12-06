# Who masters this field

Every field ladder describes the habits that people who master the field tend to share. It answers a parent's question beside "what does mastery take?": "what are the people who get there like?" The answer is written as habits a learner grows on the rungs, never as gifts a child has or lacks.

## Where it lives

- **`who_masters` in ladder.yaml** (field ladders only; `schema/ladder.schema.json`): a summary of two or three sentences, three to five habits (strongest first), each with one sentence on how the learner grows it on this ladder, and a `basis` that says where it came from.
- **`catalog/field-traits.csv`**: for each field, the careers it leads to with their O*NET Work Styles, Interests and Work Values averaged. Writers start here.
- **`catalog/career-traits.csv`**: the same per career. The fields-to-explore report reads its `styles` column for each listed career.
- **`catalog/work-styles.csv`**: First Rungs' plain name for each O*NET work style and a short phrase on how it is practised. Our words, not O*NET's definitions.
- **`tools/who-masters.mjs`** rebuilds both CSV files from the O*NET database text release saved unchanged under `data/onet/<release>/`, committed to the repository with a README giving the release and download date (a data-only workflow fetches it; nothing in it is published on the site). It needs `Occupation Data.txt`, `Work Styles.txt` and the interests file (`Career Interest Types.txt` from release 30.3, `Interests.txt` before it). O*NET stopped publishing Work Values with 30.3 and says to keep using the 30.2 file, so save the 30.2 release beside the newer one (`data/onet/30.2/Work Values.txt`); the script reads it from there and names that release in the `values_release` column.

## Method

1. **Careers.** A field's careers are the six in `catalog/field-interests.csv` plus any O*NET-SOC codes in `catalog/catalog.csv`. Codes with no Work Styles data in the release are left out and counted in the `note` column.
2. **Work styles.** O*NET rates 21 work styles for each occupation on Work Style Impact (from very detrimental to very beneficial) and ranks up to ten that set the occupation apart (Distinctiveness Rank). The script averages impact over the field's careers. The `styles` column lists the strongest first (ties go to the style more careers rank as distinctive). Because a few styles, such as Dependability and Attention to Detail, rate high in almost every occupation, the `distinctive` column lists the styles where the field rates furthest above the average of all O*NET occupations. For each style, the script takes the mean impact over every occupation in the release with Work Styles data, each occupation counted once, and subtracts it from the field's mean. It lists up to five styles with a lift of at least 0.01, largest first, written as `+lift`. The column is blank when no style rates above that average, as in some trade fields. Writers draw on both: what the field needs most, and what sets it apart.
3. **Interests and work values.** The six interest scores (Realistic to Conventional) and the six work values (Achievement, Independence, Recognition, Relationships, Support, Working Conditions) are averaged the same way. They add colour to the summary: what the work rewards and what kind of activity fills the day.
4. **Writing.** A person, or a drafting thread with independent review, reads the field's row and writes `who_masters` in First Rungs' voice. Lead with one or two habits from `distinctive` (when it is blank, start from `styles`), then add from `styles` what the field cannot do without, up to five in all, choosing those that fit the field as the ladder describes it. Name each habit plainly (`catalog/work-styles.csv`), then say where on this ladder it is practised, naming rungs.
5. **Authored basis.** A field with no honest O*NET match (languages, chess, many sports and crafts) is written from the field's own sources and the habits its rungs already ask for, with `basis: {method: authored}`.

## Habits that grow, not gifts

The standard measures readiness, not ages or gifts. These descriptions follow the same rule.

- Describe tendencies ("tend to", "usually"), never requirements. A child who does not show a habit yet is not ruled out.
- Each habit says how it grows on the rungs. The ladder is where it is practised.
- No fixed-gift words: "gifted", "innate", "natural talent", "a natural", "born leader", "born to", "a gift for", "prodigy", "talent" (check 10 in `tools/check.mjs`). The brand line "Find what you were born to do" is about finding a field, not about fixed traits, and stays out of these blocks.
- Research supports the framing: personality traits keep changing through adolescence and adulthood (Roberts, Walton and Viechtbauer, "Patterns of mean-level change in personality traits across the life course," *Psychological Bulletin*, 2006), and they can change through deliberate intervention (Roberts and others, "A systematic review of personality trait change through intervention," *Psychological Bulletin*, 2017).

## Credit

This uses information from the [O*NET 31.0 Database](https://www.onetcenter.org/database.html) (Work Values from the O*NET 30.2 Database) by the U.S. Department of Labor, Employment and Training Administration (USDOL/ETA), used under the [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) license. O*NET® is a trademark of USDOL/ETA. First Rungs has modified the information by averaging occupations into fields and describing the results in its own words. USDOL/ETA has not approved, endorsed, or tested these modifications. When the data is rebuilt from a newer release, change the release numbers here to match the `onet_release` and `values_release` columns.

Point to O*NET OnLine for any career's full profile; never copy O*NET's element definitions into ladders.

## On the site

Field ladder pages show the block as "Who masters this field" after the 0 to 100 track and the "What mastery looks like" block, with the O*NET credit (or, for an authored block, a note that it is written from the ladder's own rungs) and a link to this page. The adopter feed carries the block with the rest of ladder.yaml. The fields-to-explore report prints the top two work styles for each listed career from `catalog/career-traits.csv`.

## Status

Draft. Added 6 Dec 2026. Every field ladder carries the block; `WHO_MASTERS_REQUIRED` in `tools/check.mjs` makes a field ladder without it fail check 10.
