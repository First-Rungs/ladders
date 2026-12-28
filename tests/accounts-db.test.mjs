// npm test: the drafted database (db/accounts.sql) keeps to what First Rungs may hold (docs/MENTOR-CHECKS.md section 19).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const sql = ['accounts.sql', 'accounts-functions.sql'].map((f) => fs.readFileSync(new URL(`../db/${f}`, import.meta.url), 'utf8')).join('\n').replace(/--.*$/gm, '');
const tables = Object.fromEntries([...sql.matchAll(/create table (\w+) \(([\s\S]*?)\n\);/g)].map(([, name, body]) => [name, [...body.matchAll(/^ {2}(\w+) /gm)].map((m) => m[1]).filter((c) => !['check', 'primary'].includes(c))]));

test('a receipt has four columns and no others', () => assert.deepEqual(tables.receipts, ['fingerprint', 'person', 'signed_on', 'withdrawn_on']));
test('no table has a column about a learner or a check', () => {
  for (const [t, columns] of Object.entries(tables)) for (const c of columns) assert.doesNotMatch(c, /nick|learner|child|kid|parent|request_|record_|result|note|issuer|app$/, `${t}.${c}`);
});
test('a public key opens no table', () => { for (const t of Object.keys(tables)) assert.match(sql, new RegExp(`alter table ${t} enable row level security`)); assert.doesNotMatch(sql, /create policy/); });
