# Review: home hero, 7 Dec ruling (brand/hero-7dec, PR #894)

Independent review, 7 Dec 2026. Jordan ruled on this himself (7 Dec, 12:27 PM), so it is not held for him.

## Checked against the ruling
- **Order:** H1 "Get past the first rungs before the first job", then the stakes paragraph directly under it, then the role question "What was your child born to do?", then the descriptor. Pass.
- **Stakes text:** word for word as ruled. Pass.
- **Descriptor:** unchanged, word for word. Pass.
- **"Children need more assistance on an earlier timeline to experiment with fields and then commit to the right one.":** unchanged. Pass.
- **"AI and robotics are taking over entry-level work.":** gone from the built site and every current copy. The ruled Purpose line is a different sentence and stays. Pass.
- **Titles:** `<title>`, og:title and twitter:title read "First Rungs · Get past the first rungs before the first job" in the build. No site-visible "Explore fields extra young" remains. Pass after one fix (see below).
- **App line:** no longer claims a mobile app; names no third-party app. Fixed so it matches /apps/ (see below).
- **Share image:** not regenerated; og/default.png carries the tagline, descriptor and site line, not the old title. Pass.
- **Layout:** no sideways overflow at 375 or 1100 px (scrollWidth equals viewport); hero reads cleanly at both. Pass.
- **No Patrol Family wording** in the change. Pass.

## Fixed on the branch
1. **App line accuracy.** The PR said "the free First Rungs web app. Free to use." /apps/ lists that app as "Coming soon" (site/app.json `publish: false`), and "free" appeared twice. Now: "your family keeps the record in the First Rungs web app (coming soon). Free to use." The "(coming soon)" drops automatically when app.json is published. `APP_LIVE` moved above the home page so the hero can read it.
2. **Share description label.** brand/VOICE.md and brand/launch-copy.md called the new default og:description "ruled 7 Dec, 12:27 PM"; the ruling covered the H1, stakes, order and titles. Relabelled as drawn from the ruled stakes paragraph, so Jordan can revise it freely.
3. **ops/PACKET.md** still quoted the old homepage title in the mastery-framing rule; updated to the new ruled title.

## Follow-up (not in this PR)
Five other pages still say "a mobile app" (how-it-works steps, rung pages' record hint, About "Portable records" and "For parents", Mentor Checks). They conflict with the 6 Dec web-only ruling and need their own wording pass.

## Checks
`npm run check` passes; `node site/build.mjs` builds; `npm test` 347/347.

Verdict: pass with the fixes above. Landed.

## Follow-up: brand/hero-7dec-app
Per Jordan's instruction to address the mobile-app framing everywhere, a follow-up PR replaced every remaining "a mobile app" claim with the First Rungs web app, marked "(coming soon)" while site/app.json keeps it unpublished: How it works (the "parent asks" step, Portable records, For parents), the record hint on rung pages, the About page and the Mentor Checks page (they share those sections), and the questionnaire results hint (hard-coded in site/public/js/questionnaire.js; app.json's note says to drop it when the app is published). The hero line now reads "the free First Rungs web app (coming soon). Free to use." as the coordinator specified. The built site has no "mobile app" left.
