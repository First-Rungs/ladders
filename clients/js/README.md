# First Rungs JavaScript client

One file, `first-rungs.mjs`, for building First Rungs into your own app: a family dashboard, a school or program tool, or a public app. Plain ES modules with JSDoc types and no dependencies. It runs in current browsers, Node 18 or newer and Deno. Signing uses Ed25519 in Web Crypto, which current browsers, Deno and Node 18.4 or newer provide.

There is no package to install and no account to make. Use it in one of these ways:

- **Copy the file** into your project. This always works, including in Node, and pins the version you tested.
- **Import it from the site:** `import * as fr from 'https://firstrungs.org/clients/first-rungs.mjs';` works in browsers and Deno. The file is served with cross-origin access allowed.
- **Import it from GitHub:** Deno can import `https://raw.githubusercontent.com/First-Rungs/ladders/main/clients/js/first-rungs.mjs`. Browsers refuse it, because GitHub serves raw files as plain text; use the site URL instead.

It follows these specs exactly. Where it and a spec differ, the spec is right; please open an issue.

- [The ladder feed](../../docs/FEED.md): endpoints, syncing and the version contract.
- [Learner records and parent checks](../../docs/LEARNER-RECORD.md) (Draft v0.1).
- [Mentor Checks](../../docs/MENTOR-CHECKS.md) (Draft v0.1). For requesting and verifying Mentor Checks, use the [Mentor Checks guide](https://firstrungs.org/developers/mentor-checks/) and its tested code.

Code: Apache 2.0. The ladders it reads: CC BY 4.0. Wherever your app shows ladders, show the credit line, which the library exports as `CREDIT`:

```
Ladders from First Rungs, firstrungs.org, CC BY 4.0
```

## Quick start

A runnable version is [docs/examples/family-os-quickstart.mjs](../../docs/examples/family-os-quickstart.mjs): `node docs/examples/family-os-quickstart.mjs`.

```js
import * as fr from './first-rungs.mjs';

const app = { id: 'org.example.family-app', name: 'Example Family App', keys: await fr.newAppKeys() };

// 1. Sync the feed by content_hash (daily). Any key-value store works.
const store = fr.memoryStore();
const { added, changed, withdrawn } = await fr.syncLadders(store, { ids: ['public-speaking'] });

// 2. Show the ladder with its status. Draft must be shown.
const ladder = await fr.storedLadder(store, 'public-speaking');
console.log(ladder.ladder.name, fr.STATUS_LABEL[ladder.ladder.status], fr.CREDIT);

// 3. One learner record per child, kept on the family's device.
let record = fr.newLearnerRecord({ nickname: 'Wren' });
record = await fr.addParentCheck(record, ladder, 'public-speaking-10-hands-1', { app });
console.log(fr.progress(record, ladder));

// Export: a signed file the family can move to another app.
const file = await fr.exportRecord(record, app);
console.log(fr.validate(file)); // { ok: true, errors: [] }
```

## Functions

### The feed

| Function | What it does |
|---|---|
| `fetchIndex(opts?)` | Fetches `/feed/v1/index.json`: every published ladder with `version`, `status` and `content_hash`. |
| `getLadder(id, opts?)` | Fetches `/feed/v1/ladders/<id>.json` and adds `content_hash`, the sha256 of the bytes served. It equals the index's. |
| `syncLadders(store, opts?)` | Compares each ladder's `content_hash` with the stored one and fetches only new or changed ladders. Returns `{ added, changed, withdrawn, unchanged, errors, index }`. Each `changed` entry says whether the change is `patch`, `minor`, `major` or `content`. A ladder gone from the index is reported as withdrawn once; its stored copy is kept, so earned credit stays on record. `opts.ids` limits the sync to some ladders. |
| `storedLadder(store, id)` | Reads a ladder that `syncLadders` stored. |
| `canDos(ladder)` | Every can-do in climbing order, flat: `{ id, rung, rung_title, facet, text, mentor_check, gated, gate_why, note, parent_may_check }`. |
| `ladderRef(ladder)` | The `{ id, version, content_hash }` that checks and requests pin. |

Every feed function takes `{ base, fetch }`: `base` is the site to read (default `https://firstrungs.org`), and `fetch` lets you pass your own, for caching or tests.

A store is any object with `get(key)` and `set(key, value)`; either may return a promise. `memoryStore()` keeps everything in memory. Two others:

```js
// Browser: localStorage
const store = { get: (k) => JSON.parse(localStorage.getItem(k) || 'null') ?? undefined, set: (k, v) => localStorage.setItem(k, JSON.stringify(v)) };

// Node: one JSON file per key
import fs from 'node:fs';
const file = (k) => `./first-rungs-cache/${encodeURIComponent(k)}.json`;
fs.mkdirSync('./first-rungs-cache', { recursive: true });
const store = { get: (k) => fs.existsSync(file(k)) ? JSON.parse(fs.readFileSync(file(k), 'utf8')) : undefined, set: (k, v) => fs.writeFileSync(file(k), JSON.stringify(v)) };
```

The feed is cached for up to five minutes, so for a short time after a release the index and a ladder file can disagree. `syncLadders` then reports the ladder in `errors` and stores nothing for it; the next sync picks it up.

### Learner records

| Function | What it does |
|---|---|
| `newAppKeys({ extractable? })` | Makes your app's Ed25519 key pair. Keep the private key on the device; in a browser, store the `CryptoKey` in IndexedDB. |
| `newLearnerRecord({ nickname })` | Starts a learner record: a random `learner_id` and a nickname of 1 to 24 characters. Nothing else about the child goes in it. |
| `addParentCheck(record, ladder, canDoId, { app, result?, safetyGate? })` | Adds a signed parent check and returns a new record. Refuses a can-do above the parent ceiling (error code `ABOVE_CEILING`) and a gated can-do without an affirmed Safety Gate (`SAFETY_GATE`). |
| `verifyParentCheck(check, record, current, pinned?)` | Returns the problems with a parent check: signature, learner, ceiling and Safety Gates, in the current ladder and in the version it names when you pass it. Empty means it verifies. |
| `migrateRecord(record, ladder, { maps? })` | Works out what the record's checks credit on the current ladder. Same major version: IDs carry over. A later major version: credit moves through `rescale_map`, and the ceiling is applied again. Signed checks are never edited; store the result alongside the record. |
| `progress(record, ladder)` | Rungs checked and the rung reached. A rung a parent may check is reached when every can-do on it is checked by a parent or a mentor; other rungs need Mentor Checks. |
| `exportRecord(record, app)` | Sets `holder` and `exported_at` and signs the whole file. |
| `recordFileName(record)` | A file name ending in `.firstrungs.json`, made from part of the random ID, never the nickname. |
| `verifyExport(record)` | Checks an exported file's own signature. Verify each check inside it as well. |
| `validate(record, { draft? })` | Checks a record against `schema/learner-record.schema.json` with a small built-in checker. `draft: true` accepts a record not yet exported. |

The parent ceiling is rung 30. On a field ladder, a parent may check can-dos on rungs 30 and below. On a skill ladder, a parent may check every can-do when all the field rungs it counts toward are 30 or below, or when it counts toward none. Above that, only a Mentor Check counts.

A Safety Gate needs the parent's affirmation before a gated can-do is checked. Show the gate's `why` (`canDos()` gives it as `gate_why`), and once the parent affirms it, pass the statement they saw:

```js
const c = fr.canDos(ladder).find((x) => x.id === canDoId);
record = await fr.addParentCheck(record, ladder, canDoId, { app, safetyGate: c.gated ? { affirmed: true, statement: fr.gateStatement(c.gate_why) } : undefined });
```

`validate` covers the learner record and the parent checks inside it in full. It checks requests and Mentor Check records inside only for their `protocol` and `type`. For a complete check, use any JSON Schema 2020-12 validator with the files in [schema/](../../schema/); load the four schemas a learner record refers to:

```js
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
const ajv = addFormats(new Ajv2020({ strict: false }));
for (const s of ['mentor-check-request', 'mentor-check-record', 'parent-check', 'learner-record']) ajv.addSchema(schemas[s], `${s}.schema.json`);
const ok = ajv.getSchema('learner-record.schema.json')(record);
```

### Count me in (opt-in)

`countMeIn({ type, name?, url? })` adds your system to the public count on firstrungs.org ("Used by N families, schools and apps"). `type` is `family-system`, `program`, `public-app` or `other`. A public app may add a name and URL to be considered for [Apps](https://firstrungs.org/apps/); First Rungs leadership reviews it first, and nothing is listed automatically.

It is opt-in. Call it only when a person chooses to be counted. The library never calls it, and neither does the example. It sends only the type (and a public app's name and URL), no email and nothing about any child. The same form is on [firstrungs.org/developers/](https://firstrungs.org/developers/#count-me-in).

## Privacy

First Rungs holds nothing that identifies a child. Apart from `countMeIn`, this library only reads the public feed. Learner records stay in your app, on the family's device, and move only as files the parent chooses to send. Never send one to First Rungs. An app that holds learner records follows the [holder rules](../../docs/LEARNER-RECORD.md#rules-for-apps-that-hold-learner-records), including the children's privacy laws that apply to it.

## Feed format changes

Changes to the feed's format are announced at least 30 days before they reach the live feed, as public issues whose titles start "Feed format:". Read the fields you need and ignore the rest.

## Tests

`node --test tests/first-rungs-client.test.mjs` runs the library and the example against a local feed built from the ladder files, with no network.
