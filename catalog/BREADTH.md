# Breadth: ordering field ladders within a category

Within each category on firstrungs.org, field ladders run from the most broadly applicable to the least. Leadership leads Leadership & service; Reading leads Language & communication; Mathematics leads Sciences & math. The scores live in `catalog/breadth.csv`, one row per catalogued field ladder, so a new ladder takes its place as soon as it goes live.

## The score

Each field gets two whole-number scores, and its **breadth** is their sum (0–100).

| Column | Range | Question |
|---|---|---|
| `life` | 0–50 | How many people use this capability in their own lives: at home, with family, in their community and as citizens, whatever their job? |
| `work` | 0–50 | How many people use this capability at work, across occupations? |

Anchors for both columns:

| Score | Meaning |
|---|---|
| 45–50 | Nearly everyone, nearly every week |
| 30–44 | Most people, regularly |
| 15–29 | A large minority, or a large group of occupations |
| 5–14 | A specialist group or a common pastime |
| 0–4 | A narrow specialty |

Ties break on `work`, then on the ladder name.

## Evidence used

- **Work reach** leans on O*NET (onetcenter.org). Fields that match O*NET's cross-occupation skills and work styles, such as Reading Comprehension, Writing, Speaking, Mathematics, Instructing, Coordination, Management of Personnel Resources and the Leadership work style, score high because O*NET rates them important in many occupations. Occupation-specific fields score by the size of the occupations in their catalog `onet_codes`, using U.S. Bureau of Labor Statistics employment figures as a guide. Both sources are U.S.-based, so work scores reflect the U.S. labor market.
- **Life reach** is a judgment of everyday use outside paid work: running a household, raising children, managing money, staying healthy, taking part in civic life, and common pastimes.
- A field ladder's breadth describes the field, not its top rungs. Leadership scores high because leading people applies to nearly every family, team and workplace, even though few people reach rung 100.

## Status and changes

The scores are Draft, like everything else in the standard. Anyone may propose a change by pull request with a short reason in the description. Keep `life` and `work` whole numbers from 0 to 50.

When a new field ladder enters `catalog/catalog.csv`, add its row to `catalog/breadth.csv` in the same change. A live field ladder without a row still builds: it sorts last in its category and the build prints a warning.
