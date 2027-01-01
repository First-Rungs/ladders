# The First Rungs app: for parents and mentors (Draft v0.1)

**Status: Draft v0.1.** Product spec for First Rungs' free reference app, decided in outline by the maintainer on 5 Dec 2026 and recorded as a **minimal reference app** on 6 Dec 2026 (section 1). It replaces the "reference mentor app" planned in [MENTOR-CHECKS.md section 14](MENTOR-CHECKS.md#14-what-first-rungs-will-ship-later) with one app that has two sides. The data it keeps and the way other apps use it are specified in [LEARNER-RECORD.md](LEARNER-RECORD.md) and [MENTOR-CHECKS.md](MENTOR-CHECKS.md). Items marked **(to rule)** wait on the maintainer and are listed in `ops/FOR-JORDAN.md`.

> **Superseded in part, 28 Dec 2026.** The maintainer ruled that families use an app that has built in First Rungs, and that First Rungs has no parent account or parent role. The parent side below is no longer planned as a First Rungs product, and the mentor side is replaced by the mentor app ([PORTAL.md](PORTAL.md)). This page and the code in `site/app/` stay for now, switched off. What becomes of them is **(to rule)**.

## 1. What it is

One free app with two sides:

- **Parent side.** A parent or caregiver adds each child under a nickname, explores ladders with them, and checks off can-dos they see their child do, in any field, up to rung 30. Above rung 30, they ask a mentor.
- **Mentor side.** A mentor chooses one or two fields in which they have earned mastery, and checks off the can-dos a family asks them to check, in those fields only.

A parent can turn on the mentor side for themselves in the same app and switch between the two. The child is the centre of everything the parent side holds: each child is one learner record (LEARNER-RECORD.md section 6).

The app is free: no price, no in-app purchases, no ads, no subscriptions.

**A minimal reference app (ruled by the maintainer, 6 Dec 2026).** The app exists to show the open protocols working end to end: the feed, parent checks, Mentor Checks, the learner record and the Climb Card. It has both sides because a Mentor Check needs both. Features beyond the protocols (such as planning, reminders, cloud sync or anything social) are left to apps built on First Rungs.

## 2. Principles

1. **First Rungs never holds children's data.** Everything the app knows about a child stays on the family's device. There is no First Rungs account server, sync service or relay.
2. **The parent is in charge.** Only the parent side can add a child, ask for a check, accept a mentor's record, make a Climb Card or delete anything.
3. **No mentor matching, no messaging.** The app never finds, lists or ranks mentors, and never lets a mentor and a child contact each other. Parents and caregivers choose who mentors their child.
4. **Minimal data.** A nickname for each child. No name, age, birthdate, photo, school or location, anywhere.
5. **Open.** Built on the open protocols, open source (Apache 2.0), and every family's data can be exported in the open format and taken to any other app.
6. **The First Rungs look and voice.** It is built from the firstrungs.org design system and adds what it needs back to it (section 9).

## 3. One app, one device, two sides

"Account" here means the app on the parent's device, not a login. There is nothing to sign up for.

- **First run.** The app asks who is using it: "I'm a parent or caregiver" or "I'm a mentor". Either can add the other side later in Settings.
- **Parent side** holds the learner records, the family app key (signs requests, parent checks and cards), and the mentors the family trusts.
- **Mentor side** holds the mentor's display name, their one or two fields, and their own mentor key. It holds no learner records and keeps nothing after a hand-off (MENTOR-CHECKS.md section 4).
- **Switching.** A switch at the top of every screen shows which side is open ("Parent" or "Mentor") and changes it in one tap. The two sides never share data: the mentor side cannot see the family's children, and the parent side cannot see other families' requests.
- **A parent as mentor for their own child (ruled by the maintainer, 6 Dec 2026: no).** The app refuses to answer, on its own mentor side, a request issued by its own parent side, so checks above rung 30 always come from another adult.
- **More than one caregiver.** Each caregiver can run the app on their own device. A parent shares a child by exporting the learner record and the other caregiver imports it; later exports merge (LEARNER-RECORD.md section 6). Live sync between caregivers is not in v0.1.
- **Lock (optional).** The parent side can be locked with the device's own screen lock (passkey or biometric prompt where the platform offers one), so a child using the device cannot change checks.

## 4. Parent side

### Screens

1. **Home.** An "Invite a mentor" card opens a screen listing each child's fields with the next rung a mentor checks, and "Make the link" for each (the Mentor Check request, screen 4); the Mentors screen has the same button. Then what needs the parent: checks from mentors to review, and each open mentor request with its link to send again. Then each child, with every field they explore: the highest rung, a progress bar, and the next step (the next can-do to check, or the rung a mentor checks next). "Add a child" asks only for a nickname, with a reminder to leave out real names. Each child gets a random `learner_id`.
2. **Child.** The open mentor requests for this child, each with its link, then the fields this child is exploring, each with progress and the next step. "Explore a field" opens the catalog, in the site's twelve categories.
3. **Ladder for a child.** The rungs of one ladder, from the public feed. For each can-do: its text, its facet (Head, Hands, Heart), and how it is checked:
   - **Within the parent ceiling** (rung 30; LEARNER-RECORD.md section 3): a check button, "Yes, I've seen this" or "Not yet". A gated can-do shows its Safety Gate inline, and its button reads "Yes, I saw it done safely": one tap records the check and affirms the gate (LEARNER-RECORD.md section 3). The first gated check on a ladder asks once, inline, what that tap means; later gated checks on that ladder take one tap. A high-risk gate (`tier: gate`, or a `why` that opens "Safety Gate.") asks for confirmation on every check, in a dialog. A safety entry with `tier: note` is a note for parents, shown inline, and is not a gate.
   - **Above it:** a note, "A mentor checks this rung", and a button "Ask a mentor".
4. **Ask a mentor.** The parent picks can-dos on one ladder (above or below 30), and the app makes a Mentor Check request (MENTOR-CHECKS.md section 4) and shows it as a link and a QR code to share with an adult they already know, through any channel they already use. It explains what makes a good mentor for that field: someone who has mastered it, such as a teacher, coach or professional the family knows, and points to the ladder's credentials and to the institutions listed on its ladder page. It never suggests a person.
5. **Inbox.** Records that came back, waiting for the parent to confirm (MENTOR-CHECKS.md section 4, step 6). Each shows the mentor's display name, a key-change warning when it applies, every result and note, and "Accept" or "Reject". Records come in by scanning the mentor's QR code, opening a file, or pasting a link.
6. **Mentors.** The mentors this family has used, by display name and key fingerprint, each with "Revoke".
7. **Climb Card.** Make a card from accepted mentor records for one child (MENTOR-CHECKS.md section 12), choose what goes on it, and share the link. A list of cards made, with their expiry.
8. **Settings.** Export a child (a `.firstrungs.json` file), import a child, delete a child, delete everything, turn on the mentor side, lock, about and privacy.

### Rules

- Checks at or below rung 30 are labelled "Checked by you". Mentor checks are labelled `Mentor-checked by <name>`. The two never look the same (LEARNER-RECORD.md section 5).
- A rung above 30 is reached only with mentor checks.
- Reference ladders have no can-dos. The app shows the external standards they map and links to the ladder page.
- Requests offer three ways back: a QR code when the mentor is in the room, a link the mentor sends back through the same channel (`link`, MENTOR-CHECKS.md section 4), or a file. The app offers no `https` return, because First Rungs runs no server to receive one.
- The parent side reads only the public feed from the network.

## 5. Mentor side

### Screens

1. **My fields.** Set up once: a display name ("how families will see you", such as "Coach Dana") and one or two field ladders in which the mentor has earned mastery. The app asks the mentor to affirm: "I have mastered this field and can judge each can-do on its ladder." The mentor can change fields later; never more than two at a time.
2. **Open a request.** Scan a parent's QR code or open their link. The app verifies the request (MENTOR-CHECKS.md section 4) and refuses it, with a plain reason, when its ladder is not one of the mentor's fields or a skill ladder that counts toward one.
3. **Check.** The can-dos in the request, each with its mentor-check line and any Safety Gate. One tick at the top affirms the standard gates on the page; each high-risk gate has its own tick. A gated can-do cannot be marked yes until its gate is affirmed. "Yes" or "Not yet", and an optional short note, with the reminder to leave out the child's name, school and any place.
4. **Hand back.** The signed record as a QR code for a parent in the room, or as a link to send back the way the request came, or a file. Once the parent has it, or the request expires, the app deletes it.
5. **Home.** "Share with a family" sends the app's address with a line naming the mentor's fields, so a family knows to ask them; it carries no data. Then the mentor's display name and fields, records waiting to be sent back (each with its link), requests opened but not yet checked, and how a family asks. A request and its record stay on this screen only until the mentor marks it handed back or it expires.

### Rules

- No list of families or children, no history of who was checked, no profile, no directory, no messaging, no account (MENTOR-CHECKS.md section 10).
- The mentor's private key never leaves the device.

## 6. Data and privacy

- **On the device only.** Learner records, keys and settings are stored on the device (IndexedDB in the web app). Uninstalling the app or clearing the site's data deletes them; the app says so, and offers an export first.
- **No tracking.** No analytics, no third-party scripts, no cookies, no fonts or images from other origins. The app pages are `noindex` and send `Referrer-Policy: no-referrer`, as the Climb Card pages do.
- **The network.** The only requests are GETs to the public ladder feed (cached for offline use), and to the app's own files.
- **Children's privacy law.** The app is built so First Rungs collects no personal information from or about children: it runs no server that receives any. The parent is the user; children do not sign in. Whether that holds under COPPA and similar laws in each country, and what the app's privacy notice must say, goes to **legal review** before the app is published (section 11), together with the host's request logs (the IP addresses of devices that load the app and the feed) and how long they are kept. Plain-language privacy notice text is drafted with the app.

## 7. How other apps use the protocol and the data

- **Ladders:** the public feed ([FEED.md](FEED.md)).
- **Checks:** Mentor Checks ([MENTOR-CHECKS.md](MENTOR-CHECKS.md)) and parent checks ([LEARNER-RECORD.md](LEARNER-RECORD.md)), with JSON Schemas in `schema/`.
- **The child's whole record:** the learner record file. Any app can import it, verify everything in it, merge it and export it again. The First Rungs app imports and exports it, so a family can move to any conforming app and back.
- **Showing progress:** the Climb Card and its widget.
- **Code:** the app's protocol code is a small, dependency-free JavaScript module (`site/app/protocol.js`) that other apps can read or copy under Apache 2.0.

## 8. How it is built

- **A progressive web app first**, at `firstrungs.org/app/`. It reuses the site's tokens, fonts, icons and styles directly, works offline after the first visit (a service worker caches the app and the ladders the family opens), and can be added to the home screen on phones and tablets. The protocol code is shared with the Climb Card viewer.
- **No build tools beyond the site's own.** `site/build.mjs` copies the app, fills in the tokens and icons, and writes the service worker's file list.
- **App stores later.** The same app can be wrapped for the major app stores. That needs developer accounts in First Rungs' name, store listings and privacy labels, and goes to the maintainer (section 11).
- **Accessibility.** WCAG 2.2 AA, as the site: large tap targets, full keyboard use, screen-reader labels on every check button, light and dark themes.

## 9. Design system

The app uses the site's tokens (`brand/tokens.json`), type, icons and components, and adds these to the design system page:

- **Side switch** (Parent / Mentor).
- **Check row:** a can-do with its facet, its check button and its state (not checked, not yet, checked by you, mentor-checked).
- **Bottom tab bar** for small screens.
- **Child card** with its rung track.
- **Hand-off panel:** the QR code, link and file buttons.

## 10. Order of work

Priorities, in order. Each step is held to the minimal scope in section 1.

1. This spec, LEARNER-RECORD.md, the schemas and signed examples, with tests.
2. The parent side: children, ladders from the feed, parent checks up to rung 30, export and import.
3. The mentor side: fields, open a request, check, hand back by QR code and file.
4. Ask a mentor, inbox, mentors and revocation on the parent side.
5. Climb Cards from the app.
6. Offline (service worker) and install to home screen.
7. Design system additions, accessibility review, privacy notice draft.
8. Publish at firstrungs.org/app/, after the maintainer's go-ahead and legal review.
9. App store builds, after the maintainer sets up the accounts.

Until step 8, the app is built only into preview deployments, never the live site.

## 11. For the maintainer

- **To rule:** the app's name (recommended: "First Rungs", the app at firstrungs.org/app/).
- **Go-ahead to publish** the web app on firstrungs.org.
- **Legal review** before publishing: COPPA and similar laws, the privacy notice, the host's request logs and their retention, app store privacy labels.
- **Accounts, when wanted:** developer accounts with the app stores, in First Rungs' name.

---
This spec: Apache 2.0. Comments and changes welcome by pull request.
