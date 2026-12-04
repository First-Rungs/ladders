#!/usr/bin/env node
// First Rungs check 6 (network part): every link in ladders resolves.
// Runs nightly and on demand (see .github/workflows/linkcheck.yml), not on every PR,
// because outside sites go down for reasons a contributor cannot fix.
//
//   npm run linkcheck                    checks ./ladders
//   node tools/linkcheck.mjs some/folder checks another folder
//
// Each URL: HEAD first; if HEAD fails or is refused (405/403/etc.), GET.
// A link passes on any 2xx or 3xx final status.

import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';
import matter from 'gray-matter';

const TIMEOUT_MS = 15000;
const CONCURRENCY = 6;
const UA = 'FirstRungsLinkCheck/1.0 (+https://firstrungs.org)';

function collect(root) {
  const found = new Map(); // url -> [where]
  const note = (url, where) => {
    if (typeof url !== 'string') return;
    if (!found.has(url)) found.set(url, []);
    found.get(url).push(where);
  };
  const walk = (obj, where) => {
    if (Array.isArray(obj)) obj.forEach((x) => walk(x, where));
    else if (obj && typeof obj === 'object') for (const [k, v] of Object.entries(obj)) k === 'url' ? note(v, where) : walk(v, where);
  };
  if (!fs.existsSync(root)) return found;
  for (const d of fs.readdirSync(root, { withFileTypes: true })) {
    if (!d.isDirectory() || d.name.startsWith('.') || d.name.startsWith('_')) continue;
    const dir = path.join(root, d.name);
    const hp = path.join(dir, 'ladder.yaml');
    if (fs.existsSync(hp)) { try { walk(YAML.parse(fs.readFileSync(hp, 'utf8')), hp); } catch { /* check.mjs reports */ } }
    const rd = path.join(dir, 'rungs');
    if (!fs.existsSync(rd)) continue;
    for (const f of fs.readdirSync(rd).filter((f) => f.endsWith('.md'))) {
      const fp = path.join(rd, f);
      try {
        const { data, content } = matter(fs.readFileSync(fp, 'utf8'));
        walk(data, fp);
        for (const m of content.matchAll(/\]\((https?:\/\/[^)\s]+)\)/g)) note(m[1], fp);
      } catch { /* check.mjs reports */ }
    }
  }
  return found;
}

async function tryFetch(url, method) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, { method, redirect: 'follow', signal: ctrl.signal, headers: { 'user-agent': UA } });
    if (method === 'GET') res.body?.cancel?.();
    return { ok: res.status < 400, status: res.status };
  } catch (e) {
    return { ok: false, status: e.name === 'AbortError' ? 'timeout' : e.cause?.code || e.message };
  } finally {
    clearTimeout(t);
  }
}

async function checkUrl(url) {
  if (!url.startsWith('https://')) return { ok: false, status: 'not https' };
  const head = await tryFetch(url, 'HEAD');
  if (head.ok) return head;
  const get = await tryFetch(url, 'GET');
  return get.ok ? get : { ok: false, status: `HEAD ${head.status}, GET ${get.status}` };
}

const root = process.argv[2] || 'ladders';
const links = collect(root);
const urls = [...links.keys()];
console.log(`First Rungs link check: ${urls.length} unique link(s) in ${root}`);
const failures = [];
let i = 0;
await Promise.all(Array.from({ length: CONCURRENCY }, async () => {
  while (i < urls.length) {
    const url = urls[i++];
    const r = await checkUrl(url);
    if (!r.ok) failures.push({ url, status: r.status, where: links.get(url) });
  }
}));
for (const f of failures) {
  console.log(`  x ${f.url} (${f.status})`);
  for (const w of [...new Set(f.where)]) console.log(`      used in ${w}`);
}
if (failures.length) { console.log(`\n${failures.length} broken link(s).`); process.exit(1); }
console.log('All links resolve.');
