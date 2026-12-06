# Review: Check 4 accepts a renamed ladder (tools/check.mjs)

Reviewed by the Independent Review (did not write the change). Pull request #619, branch `tools/check-renamed-ladders`.

**Verdict: PASS WITH FIXES**

## Checks
1. **Tests.** `node --test tests/check.test.mjs` 32 pass, 0 fail. `npm test` 0 failures. `npm run check` all checks passed (466 ladders).
2. **Real case, PR 610 (`parallel-07/chain-reaction-machines`).** Merged origin/main locally, copied in this check.mjs, ran `BASE_REF=origin/main node tools/check.mjs`: all checks passed (rube-goldberg-machines renamed). With the chain-reaction redirect removed from vercel.json it fails: "ladder renamed to chain-reaction-machines: vercel.json needs a permanent redirect ...". Worktree removed.
3. **CSV parse.** Six existing rescale-map.csv files have headers `old_id,new_id,wording`. Three have quoted wording with commas. The naive `split(',')` is safe only because old_id and new_id come before wording. A map with a different column order would misread. Acceptable; note it.
4. **Redirect.** Reads the repo-top vercel.json, requires `permanent: true` and source and destination prefixes. Correct.

## Findings
1. **Prefix match is loose (fix).** `k.startsWith(`${oldId}-`)` matches `welding-basics-00-head-1` when `welding` is deleted (confirmed). The loop returns on the first ladder with such a key, so a legitimate rename can be misreported as "does not map ..." (false failure). It cannot hide a deletion alone, because every base ID must be mapped and the major bump and redirect are still required.
   Fix: replace the test with
   `const own = new RegExp(`^${oldId.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}-\\d+-(head|hands|heart)-\\d+$`);`
   `... ![...map.keys()].some((k) => own.test(k))`
   Better still, do not return early: skip a candidate whose map does not cover every base ID and keep looking, reporting problems only if none qualifies.
2. **Test to add:** a deleted `welding` beside a surviving `welding-basics` with its own rescale-map.

## Fix applied

- Candidates are now ladders whose rescale map contains at least one of the old ladder's exact can-do IDs (no prefix match), preferring the one that maps the most; the CSV is read quote-aware. New test: a rescale map in another ladder does not turn a deletion into a rename.
