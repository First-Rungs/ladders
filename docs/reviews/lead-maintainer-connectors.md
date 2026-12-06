# Review: Founder and Lead Maintainer, and Connectors (site)

Written by the Independent Review (did not write the change), on branch `site/lead-maintainer-connectors`. Built on the "Referred by" field (community/referred-by), already merged.

**Verdict: PASS WITH FIXES**

## Checks
1. **Build and tests.** `npm test` 295 pass, 0 fail (the full run, with memory freed; the author's run had been killed for lack of memory). `npm run check` passes. `node site/build.mjs` builds 555 ladders and 4415 rung pages.
2. **Title.** "Founder and Lead Maintainer" is used on /about (section, card and the founder's note signature), /governance (GOVERNANCE.md), /maintainers (the role at the top), docs/MAINTAINERS.md and every ladder page ("Lead Maintainer: Jordan Clive, who recruits this ladder's maintainers.", linking to /about/#lead-maintainer). The old title ("founder and Ladder Maintainer", "founding Ladder Maintainer", the "(Founder)" tag) appears nowhere in the built site or the source. The only "founding maintainer" mention left is the dated User Experience Design 1.0.0 changelog entry, which is history.
3. **No entity or presidency claimed.** "President" appears once, in GOVERNANCE.md: the role becomes President "when First Rungs has its own legal home". Nothing says an entity or a presidency exists now.
4. **User Experience Design.** `maintainers: []`, version 2.0.1, changelog entry added. /maintainers shows "None yet" for the ladder. His expert review credit (57 can-dos reviewed, issue 563) stays, and he now shows on the ladder page under Expert reviewers.
5. **Connector ranking.** `tools/connectors.mjs` counts a referral only when the reviewer's review is accepted (credited on a ladder with `can_dos_reviewed` > 0), counts each expert once per connector, lists only consented names, and sorts by count, then by name. Deterministic.
6. **Count against the repo data.** community/contributors.yaml: Jordan Clive (`referred_by: Jordan Clive`) and Samantha Clive (`referred_by: Jordan Clive`), both consented. Ladder credits: Jordan Clive on ux-design (57 can-dos reviewed), Samantha Clive on hiking (23). So Jordan Clive ranks first with 2, as the author reported. No counts are hard-coded; a test checks the live records.
7. **Samantha Clive.** Shown with name and role only ("Expert reviewer, Hiking"); no summary, link or photo.
8. **Calls to action.** The homepage "Become a connector for First Rungs" button goes to /contribute/connectors/#how, which exists. "See all connectors" and the /contribute line go to /contribute/connectors/.
9. **Layout.** The homepage section, /contribute/connectors/, /about, /maintainers and a ladder page have no horizontal scroll and no script errors at 375 and 1100 px.
10. **Patrol Family.** The change does not mention it. (The existing supporter and adopter credit on /about and the homepage is unchanged.)
11. **Scope.** The diff touches only the governance docs, contributors.yaml, the User Experience Design maintainer field and changelog, the site build, the connectors tool and its test, package.json (adds the test) and the log.

## Findings, ranked
1. **Connector row clipped at 375 px** (fixed). The connector line "2 experts referred whose reviews were accepted" kept the reviewer rows' no-wrap rule and was cut off at the edge on a phone. Connector rows now carry a `cn` class that lets their meta text wrap (site/build.mjs, site/styles.css). Checked again at 375 and 1100 px.
2. **Two Connector how-tos after merging main** (fixed in the merge). Main had gained a Connector how-to at /contribute/connect/ (Growth strategy and Field of the week), which told experts to write "Introduced by" in the review's Overall box, while this change's /contribute/connectors/ uses the review form's "Who referred you?" field from the "Referred by" change. Shipping both would give contradictory instructions. Resolved: /contribute/connectors/ is the one page (Jordan's ruled path); its "Ask well" guidance from the older page is kept there; /contribute/connect/ redirects to it (vercel.json); the Field of the week link, its test, the /contribute/ list (Connectors and YouTube items both kept) and docs/GROWTH.md now point to it and describe the "Who referred you?" field. Rebuilt and checked again at 375 and 1100 px; `npm run check` and the affected tests pass.
