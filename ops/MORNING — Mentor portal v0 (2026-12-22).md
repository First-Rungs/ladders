# Morning note: mentor portal v0 (22 Dec 2026)

A first version of the review portal works in demo mode on a preview. Nothing is merged, published, emailed or switched on.

## 1. Try it on a phone

**Preview: https://ladders-git-portal-v0-jordan-clives-projects.vercel.app/portal/**

If Vercel asks you to sign in, use your own Vercel account.

1. Open the link and tap **Demo sign-in**.
2. Leave the made-up details as they are, tick **I agree to all three**, then tap **Continue**.
3. Choose **Alpine Skiing** and tap **Start reviewing**. The high-hazard samples come first.
4. Tap **Looks right** on one card. On the next, tap **Needs a change** and say one sentence with the microphone on your keyboard.
5. Open **My reviews**, then **Lead**. To see the safety rule work, open **Sign out and clear this browser** at the foot of My reviews, sign in again as **Contributor**, and tap **Looks right** on a high-hazard card: it is kept as advice, not a sign-off.

To keep it on your home screen, use the browser's **Add to Home Screen**.

## 2. What is real and what is a stand-in

| Part | State |
|---|---|
| Can-do cards | Real: every published can-do in the fields you choose, from the public feed |
| Ways to climb | **20 samples, each marked "Sample, not real"**: five each for Alpine Skiing, Baking and Pastry, Cycling, and Welding. The private drafts are not shown, because I could not confirm that the preview needs a sign-in |
| Queue, safety rule, version hash, progress | Real, and tested |
| AI before and after | Built and tested with a stand-in. No real AI call has been made. Without an AI key on the preview, your sentence is filed as you wrote it, the card says so, and you can write the new wording yourself |
| Where answers go | A demo store in the preview's memory, which empties when it restarts. Your phone keeps its own copy |
| Sign-in by email | Built, switched off, never sent. The preview uses the demo sign-in |
| Filing to GitHub | Built, switched off, never run for real |
| Lead list | Read-only, with three made-up people. Its counts come from your own answers |

**Not checked:** this session could not reach the preview's address, so the deployed page has not been opened. The same build was walked through in a phone-size browser on the build machine, and Vercel reports that the deployment succeeded. The original strategy note on the expert review app was also out of reach; this was built from the brief and the summary of that note.

## 3. The gap table in short

Full table: [docs/PORTAL-GAPS.md](https://github.com/First-Rungs/ladders/blob/portal/v0/docs/PORTAL-GAPS.md). Full scope: [docs/PORTAL.md](https://github.com/First-Rungs/ladders/blob/portal/v0/docs/PORTAL.md).

- **Closed:** the queue, the mobile page, can-do cards.
- **Partly closed:** levels and the safety rule, email sign-in, AI edits, sign-off records, routing, credit, privacy.
- **Preview only:** the Lead Maintainer's view.
- **Not started:** the Ladder Maintainer's view, invitations.

What is left, in build order:

1. A way to mark a person as verified, then approve and decline.
2. Reading the private drafts after sign-in.
3. One private records file for sign-offs.
4. The Ladder Maintainer's view, with a pull request that people merge.
5. Invitations.
6. The reviewer badge.

## 4. Decisions for Jordan

1. **The name.**
   - (a) **Review portal**, the working title. **Recommended:** it says what people do there.
   - (b) Mentor portal. In First Rungs a mentor is the adult who checks a learner's can-dos, so this could mislead.
   - (c) Ladder Review.
2. **Who verifies reviewers at first.**
   - (a) **You**, until a field has its own Ladder Maintainers. **Recommended:** the numbers will be small.
   - (b) The steering group.
   - (c) Field maintainers only, which leaves most fields with nobody who can verify.
3. **Switching on `PEOPLE_ENABLED`.**
   - (a) **After steps 1 to 3 above.** **Recommended:** it needs email sending set up, a secret, and wider write access to the private repository.
   - (b) Now, for credit on the existing forms only.
4. **AI on reviewers' words.**
   - (a) **On, with a line on the form saying so.** **Recommended.** Only the card and the sentence are sent, never the name or email, and the reviewer confirms every edit. The model used, Claude Opus 5.6, requires Anthropic to keep requests for 30 days.
   - (b) Off: sentences are filed as written.
5. **First fields to ask.**
   - (a) **Those with the most high-hazard draft ways to climb.** **Recommended,** as your brief asks. Those counts are private, so they are in our thread, not here.
   - (b) Those with the most published Safety Gates: Paddlesports 32, Collision Repair 30, Fermentation and Brewing 28, Small Engine Repair 28, Automotive Technology 27, Climbing 26.
6. **What a Contributor's "Looks right" counts for.**
   - (a) **Advice only, on every card.** **Recommended, and built this way.** It is stricter than the brief, which asked for this only on moderate and high hazards.
   - (b) A sign-off on cards with no hazard or a low one.
7. **"Kids".** The brief says "kids, never children"; `brand/VOICE.md` says never "kid" or "kids".
   - (a) **Keep VOICE.md.** **Recommended.** The portal mostly says "the learner".
   - (b) Change VOICE.md, for the whole site.

## 5. Checks

| Check | Result |
|---|---|
| `npm test` | 441 of 441 pass, 31 of them new. In the last full run one test failed because the machine ran out of memory; it passed when run again alone |
| `npm run check` | Passes |
| Accessibility (WCAG 2.2 AA) | Passes on all 10 portal screens on a phone, a computer and in dark mode, and on the site's sample pages |
| Page weight, page width, internal links, outbound links, design tokens | Pass |
| Independent review | Pass with fixes: seven findings, all fixed, with tests for the ones in the code's rules. The fixes were not reviewed a second time |
| Real phone, real email, real AI call, real GitHub filing | Not done |
