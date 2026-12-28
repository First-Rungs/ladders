// A throwaway Postgres with db/accounts.sql and db/accounts-functions.sql in it, for tests/accounts.test.mjs. Returns null
// where Postgres is not installed. Calls run as the server's own role, named as Supabase names it.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile, execFileSync } from 'node:child_process';
import { promisify } from 'node:util';

const run = promisify(execFile), sqlFile = (f) => fs.readFileSync(new URL(`../db/${f}`, import.meta.url), 'utf8');
export function postgresDb() {
  const root = process.getuid?.() === 0, bins = '/usr/lib/postgresql', v = fs.existsSync(bins) ? fs.readdirSync(bins).sort((a, b) => b - a)[0] : null; if (!v) return null;
  const bin = (x) => path.join(bins, v, 'bin', x); if (!fs.existsSync(bin('initdb')) || !fs.existsSync(bin('psql'))) return null;
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'fr-pg-')); if (root) execFileSync('chown', ['postgres', dir]);
  const as = (cmd, args) => (root ? ['runuser', ['-u', 'postgres', '--', cmd, ...args]] : [cmd, args]), opt = { cwd: dir, stdio: 'pipe' };
  execFileSync(...as(bin('initdb'), ['-D', `${dir}/d`, '-A', 'trust', '-U', 'postgres', '-N']), opt);
  execFileSync(...as(bin('pg_ctl'), ['-D', `${dir}/d`, '-o', `-k ${dir} -c listen_addresses= -c fsync=off`, '-l', `${dir}/log`, '-w', 'start']), { cwd: dir, stdio: 'ignore' });
  const psql = async (sql) => (await run(bin('psql'), ['-h', dir, '-U', 'postgres', '-qAt', '-v', 'ON_ERROR_STOP=1', '-c', sql], { cwd: dir })).stdout.trim();
  const q = (x) => (x === null || x === undefined ? 'null' : typeof x === 'number' || typeof x === 'boolean' ? String(x) : `'${(typeof x === 'object' ? JSON.stringify(x) : x).replace(/'/g, "''")}'`);
  return {
    ready: (async () => { await psql('create role anon; create role authenticated; create role service_role bypassrls; alter default privileges in schema public grant all on tables to anon, authenticated, service_role; alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;'); await psql(sqlFile('accounts.sql')); await psql(sqlFile('accounts-functions.sql')); })(),
    async call(name, args = {}, role = 'service_role') { const out = await psql(`set role ${role}; select to_json(${name}(${Object.entries(args).map(([k, x]) => `${k} => ${q(x)}`).join(', ')}))`); return out ? JSON.parse(out) : null; },
    set: (id, o) => psql(`update people set ${Object.entries(o).map(([k, x]) => `${k === 'lead' ? 'is_lead' : k} = ${q(x)}`).join(', ')} where id = ${q(id)}`),
    maintain: (person, ladder) => psql(`insert into maintainers values (${q(ladder)}, ${q(person)})`),
    age: (sql) => psql(sql),
    dump: () => psql("select json_build_array((select json_agg(p) from people p), (select json_agg(k) from mentor_keys k), (select json_agg(r) from receipts r), (select json_agg(s) from signins s))"),
    psql,
    stop() { try { execFileSync(...as(bin('pg_ctl'), ['-D', `${dir}/d`, '-m', 'immediate', 'stop']), opt); } finally { fs.rmSync(dir, { recursive: true, force: true }); } },
  };
}
