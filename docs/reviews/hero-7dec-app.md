# Review: brand/hero-7dec-app (PR #895)

Independent review, 7 Dec 2026. Scope: Jordan's hero ruling (7 Dec, 12:27 PM) asked to "address the conflicting framing on the mobile app point"; his 6 Dec ruling makes First Rungs' own app a web reference app only, with no app-store builds, not yet published (/apps/ lists it as "Coming soon").

## Checks
- **No First Rungs mobile-app claim left.** Built the site (`node site/build.mjs`, 628 ladders) and grepped `site/dist`: zero "mobile app". The remaining "app store" hits are ladder content (app-making, web-development can-dos and their Safety Gate notes), not claims about First Rungs. Adopters on /apps/ are unaffected.
- **Nothing implies the web app is available today.** Every mention adds "(coming soon)" from site/app.json (`publish: false`): hero lede (1), Mentor Checks step "The parent asks" (3 pages), Portable records on About and Mentor Checks (2), For parents (1), and the record hint on all 4,691 rung pages. The questionnaire hint hard-codes "(coming soon)" in client JS; app.json's note now says to drop it when the app is published. /apps/ still lists the app as "Coming soon · Web, works offline".
- **Hero stakes and descriptor unchanged from #894.** The diff touches only the lede's app link in the hero.
- **Accuracy.** "It lives on the family's own device" matches docs/FAMILY-APP.md (records in IndexedDB on the device; no First Rungs server).
- **Wording.** Reads naturally in each spot. The "parent asks" step keeps room for other listed apps ("or another app the family chooses from those listed"), which fits the open standard. The hero says "the free First Rungs web app (coming soon). Free to use." as the coordinator specified; the double "free" is slightly repetitive but deliberate (the second covers First Rungs as a whole), so it is left as is. No Patrol Family wording added (its existing adopter listing is unchanged). No "kid"/"kids".
- `npm run check` passes; `npm test` run under the heavy-command lock; CI `checks` green before landing.

Verdict: pass. Landed.
