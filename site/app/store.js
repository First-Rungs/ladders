// On-device storage for the First Rungs app: one IndexedDB database, one key-value store.
// Nothing here ever leaves the device except as a file or link the parent or mentor chooses to send
// (docs/FAMILY-APP.md section 6). Private keys are stored as non-extractable CryptoKeys. Apache-2.0.
const DB = 'first-rungs-app', STORE = 'kv';
let dbp;
function db() {
  if (!dbp) dbp = new Promise((res, rej) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(STORE);
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
  return dbp;
}
async function tx(mode, fn) {
  const d = await db();
  return new Promise((res, rej) => {
    const t = d.transaction(STORE, mode), s = t.objectStore(STORE);
    const out = fn(s);
    t.oncomplete = () => res(out && 'result' in out ? out.result : undefined);
    t.onerror = () => rej(t.error);
  });
}
export const get = (k) => tx('readonly', (s) => s.get(k));
export const set = (k, v) => tx('readwrite', (s) => { s.put(v, k); });
export const del = (k) => tx('readwrite', (s) => { s.delete(k); });
export async function wipe() {
  const d = await db(); d.close(); dbp = null;
  await new Promise((res) => { const r = indexedDB.deleteDatabase(DB); r.onsuccess = r.onerror = r.onblocked = () => res(); });
}
