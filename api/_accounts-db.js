// The private database for accounts and receipts (db/accounts.sql, db/accounts-functions.sql; docs/PEOPLE.md, "Where the
// data lives"). Every request is one named function in the database, called through Supabase's data API with the server's
// secret key. Nothing has been created yet: without both settings, databaseReady() is false and the mentor app stays off.
// Errors never carry what was sent: no address, name or fingerprint reaches a log.
//
// Env: SUPABASE_URL, SUPABASE_SECRET_KEY. Files starting with "_" are not Vercel functions. Apache-2.0.
export const databaseReady = (env = process.env) => /^https:\/\/[a-z0-9]+\.supabase\.co$/.test(env.SUPABASE_URL || '') && /^sb_secret_/.test(env.SUPABASE_SECRET_KEY || '');

const FUNCTIONS = new Set(['signin_start', 'signin_finish', 'person_get', 'profile_save', 'account_close', 'receipt_add', 'receipts_of', 'receipt_withdraw', 'receipt_look', 'people_waiting', 'person_verify']);

export const supabaseDb = (env = process.env) => ({
  async call(name, args = {}) {
    if (!FUNCTIONS.has(name)) throw new Error('database: no such function');
    if (!databaseReady(env)) throw new Error('database: not set up');
    const r = await fetch(`${env.SUPABASE_URL}/rest/v1/rpc/${name}`, {
      method: 'POST', headers: { apikey: env.SUPABASE_SECRET_KEY, 'Content-Type': 'application/json', 'User-Agent': 'firstrungs.org' },
      body: JSON.stringify(args), signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) throw new Error(`database: ${name} answered ${r.status}`);
    return r.json();
  },
});

let db = null;
export const defaultDb = () => (db ||= supabaseDb());
export const _setDb = (x) => { db = x; }; // tests only
