# Review: Family Caregiving 1.0.0 (field ladder, new draft, unpaid callings U2)

Reviewed 6 Dec 2026 by an Independent Review run (did not write the draft). PR #767, branch `ladder/family-caregiving`. Precedent: Parenting (docs/reviews/parenting.md).

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm run check` ("All checks passed"), `node site/build.mjs` (551 ladders; `/ladders/family-caregiving/` with all eleven rung pages). The drafter could not build the site; it builds here.
2. **Format.** Rungs 0 to 100 by tens, 4 to 5 can-dos per rung with head, hands and heart on each, IDs `family-caregiving-<rung>-<facet>-<n>`, every can-do starts with "Can", no ages, percentages or points, a mentor check for each can-do. Ways to learn: 3+ kinds on every rung.
3. **Calibration (adult callings, ruling 8b).** 100 is a master trainer of an evidence-based caregiver program who designs and evaluates community caregiver support, with master's depth in gerontology or social work: a master practitioner who trains others, at any age. The scope note says so and ties no rung to an age. 0 to 30 are open to a young person (noticing needs, household help, companionship, first aid, short shifts); 40 to 60 can be met in the learner's own family; 70 to 100 are the calling's support and training work. Neighbours line up with Parenting (class leader at 80, trainer at 100) and Nursing (clinical work stays there).
4. **First job marker.** Rung 50, personal care aide and companion caregiver, basis `rung-text`. This is the calling's own paid work (the same care, paid, for another family), so it is set per the rule. Non-blocking: a paid aide works for clients, which this ladder gates at 70 for volunteers; the employer's training and supervision cover that, and the note says so.
5. **Can-do quality.** Observable and yes/no; heart can-dos are real (dignity and choice at 20 and 40, honest report-back at 30, own stress and respite at 50, the person's own voice at 60, non-judgmental listening at 70). No clinical procedure is taught: moving, medicines and advanced-illness care are always "as the nurse, therapist, prescriber or pharmacist directs". Elder abuse reporting points to Adult Protective Services and state law. 100-head-2 is a sound automation can-do.
6. **Voice.** No "kid"/"kids", no borrowed idiom, no hype. "Every family form and every culture of care" in scope; "relative or close friend" throughout. `Powerful Tools for Caregivers` added to VOICE_ALLOW is correct (a program's proper name).
7. **Originality.** Six-word overlap against the Powerful Tools class leader page, Family Caregiver Alliance resources, APA young caregivers and Best Practice Caregiving: only the program's proper name and "class leader training".
8. **Links.** All URLs return 200 to curl except four NIA pages (405 to the proxy) and savvycaregiver.com (403); NIA medicines and Savvy Caregiver confirmed through the web reader. The Powerful Tools class leader page was read: leader training, a sponsoring organization and co-leader, then two series within 15 months.
9. **Icon.** Valid house style (viewBox 48, ink stroke 2.25, one green idea, secondary figure at .55, title). As drafted it was nearly identical to the Mentoring icon in PR #768 (adult left, faded person right, green arc); redrawn with a cane on the person cared for.
10. **Catalog.** Rows in catalog.csv (Family & home, priority 1), breadth.csv (45, 22), field-interests.csv (SCI, six careers, all in careers.csv after this PR adds Personal Care Aides and Home Health Aides), field-riasec.csv and field-traits.csv rows on the six listed careers, career-interests and career-traits rows for the two new careers, `api/_ladders.js`, ICON-MAP.
11. **Safety tiers and gate count.** Drafted: eight new gates, two notes. Nursing carries 11 gates and Parenting 6, so a patient-care ladder with 7 to 8 is in range. Under the three-tier rule, 40-hands-2 (keep the medicine list and chart, give reminders, never decide a dose) has no hands-on danger: it is record-keeping plus a medical caution, which the rule makes a parent note. Downgraded to `tier: note`; handling medicines during main care is now written into the rung 50 and 60 gates. The other seven stay gates: alone with a person who needs care (30), lifting and transfers (40), weeks of main care (50), advanced-illness care (60), care for another family's relative (70), meeting caregiver groups in person (70, 80).

## Fixes made (separate commit)
- 40-hands-2: gate to parent note (frontmatter and Safety section); rung 50 and 60 gates now state the medicine rule directly.
- Powerful Tools class leader timing: "within a year" to "within 15 months of training" (ladder.yaml, dossier), per the issuer's page.
- Icon redrawn with a cane so it is not confused with Mentoring.
- ops/FOR-JORDAN.md entry: seven gates, renumbered, option (b) now "restore the rung 40 gate". Dossier, QUEUE and LOG updated.

## Held for Jordan
Seven new Safety Gates: 30-hands-2, 40-hands-1, 50-hands-1, 60-hands-2, 70-hands-1, 70-hands-2, 80-hands-1 (ops/FOR-JORDAN.md). Per ops/parallel-200 practice a pending gate does not block merging a Draft.

## Web use
3 web-reader fetches (NIA medicines, Savvy Caregiver, Powerful Tools class leaders); about 60 curl link checks.
