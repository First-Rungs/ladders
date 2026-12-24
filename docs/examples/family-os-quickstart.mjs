// Family app quickstart: build First Rungs into your own family app ("family operating system").
// Syncs two ladders, starts a learner record, adds a parent check, prints progress and writes the record file.
// Uses only clients/js/first-rungs.mjs. Shown on https://firstrungs.org/developers/ and run by
// tests/first-rungs-client.test.mjs against local fixtures.
//
//   node docs/examples/family-os-quickstart.mjs [out-file]      (Node 18 or newer; reads the live feed)
//   deno run --allow-net --allow-write docs/examples/family-os-quickstart.mjs
//
// It never calls countMeIn; being counted is a choice a person makes. Apache-2.0.
import {
  syncLadders, memoryStore, storedLadder, canDos, newAppKeys, newLearnerRecord, addParentCheck,
  progress, exportRecord, validate, recordFileName, STATUS_LABEL, CREDIT,
} from '../../clients/js/first-rungs.mjs';

/** @param {{ fetch?: typeof fetch, base?: string, log?: (s: string) => void, write?: (name: string, text: string) => Promise<void>|void, outFile?: string }} [opts] */
export async function main({ fetch: f, base, log = console.log, write, outFile } = {}) {
  const feed = { ...(f ? { fetch: f } : {}), ...(base ? { base } : {}) };
  // #region quickstart
  // Your app's identity and signing keys (keep the private key on the device).
  const app = { id: 'org.example.family-app', name: 'Example Family App', keys: await newAppKeys() };

  // 1. Sync the feed by content_hash. Use any key-value store; this one lives in memory.
  const store = memoryStore();
  const sync = await syncLadders(store, { ids: ['public-speaking', 'chess'], ...feed });
  log(`Synced: ${sync.added.length} added, ${sync.changed.length} changed, ${sync.withdrawn.length} withdrawn`);

  // 2. Show the ladder with its status, or link to its page.
  const ladder = await storedLadder(store, 'public-speaking');
  log(`${ladder.ladder.name} (${STATUS_LABEL[ladder.ladder.status]}, v${ladder.ladder.version}). ${CREDIT}`);

  // 3. One learner record per child, on the family's device. A nickname only.
  let record = newLearnerRecord({ nickname: 'Wren' });
  const first = canDos(ladder).find((c) => c.parent_may_check && !c.gated);
  record = await addParentCheck(record, ladder, first.id, { app });

  // 4. Above rung 30, a Mentor Check is needed: see /developers/mentor-checks/.
  const needsMentor = canDos(ladder).filter((c) => !c.parent_may_check).length;

  const p = progress(record, ladder);
  log(`Checked by you: ${first.id} (${first.text})`);
  log(`Progress: ${p.can_dos_checked} of ${p.can_dos_total} can-dos; rung reached: ${p.rung_reached ?? 'none yet'}; ${needsMentor} can-dos need a Mentor Check`);

  // Export: signed by your app, saved as <name>.firstrungs.json.
  const file = await exportRecord(record, app);
  const check = validate(file);
  if (!check.ok) throw new Error(check.errors.join('\n'));
  // #endregion quickstart
  const name = outFile || recordFileName(file);
  const text = `${JSON.stringify(file, null, 2)}\n`;
  if (write) await write(name, text);
  else if (globalThis.Deno) await globalThis.Deno.writeTextFile(name, text);
  else (await import('node:fs')).writeFileSync(name, text);
  log(`Wrote ${name}`);
  return { file, progress: p, sync };
}

const isMain = globalThis.Deno ? import.meta.main
  : typeof process !== 'undefined' && process.argv[1] && import.meta.url === (await import('node:url')).pathToFileURL(process.argv[1]).href;
if (isMain) await main({ outFile: (globalThis.Deno ? globalThis.Deno.args : process.argv.slice(2))[0] });
