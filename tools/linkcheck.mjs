#!/usr/bin/env node
// First Rungs check 6 (network part): every link in ladders resolves.
// Runs nightly and on demand (see .github/workflows/linkcheck.yml), not on every PR,
// because outside sites go down for reasons a contributor cannot fix.
//
//   npm run linkcheck                           checks ./ladders
//   node tools/linkcheck.mjs some/folder        checks another folder
//   node tools/linkcheck.mjs --report=out.json  also writes the results for tools/linkcheck-issue.mjs
//
// Each URL: HEAD first; if HEAD fails or is refused (405/403/etc.), GET. Any 2xx or 3xx final status passes.
// A link that fails is sorted by what a reader would meet:
//   dead    the page is gone: 404, 410, no such host or a malformed address, twice, on a site whose home page still answers
//   secure  the site answers with a bad certificate, so a browser shows a warning; or the link is not https
//   unsure  the site refused the robot (403, 429 …), timed out, was down, or left out its intermediate certificate
//           (browsers often fetch it themselves). Many such pages open fine in a browser.
// Exit code 1 only when a link is dead or not secure.

import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import YAML from 'yaml';
import matter from 'gray-matter';

const TIMEOUT_MS = 15000;
const CONCURRENCY = 6;
const UA = 'FirstRungsLinkCheck/1.0 (+https://firstrungs.org)';

export function collect(root) {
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

const GONE = new Set([404, 410, 'ENOTFOUND', 'ERR_INVALID_URL']);
const NOT_SECURE = /^(ERR_TLS_CERT_ALTNAME_INVALID|CERT_HAS_EXPIRED|DEPTH_ZERO_SELF_SIGNED_CERT|SELF_SIGNED_CERT_IN_CHAIN)$/;

export function classify(status) {
  if (GONE.has(status)) return 'dead';
  if (status === 'not https' || NOT_SECURE.test(String(status))) return 'secure';
  return 'unsure';
}

export async function checkUrl(url, get = tryFetch) {
  if (!url.startsWith('https://')) return { ok: false, status: 'not https', kind: 'secure' };
  const head = await get(url, 'HEAD');
  if (head.ok) return head;
  const r = await get(url, 'GET');
  return r.ok ? r : { ...r, kind: classify(r.status) };
}

async function pool(items, work) {
  let i = 0;
  await Promise.all(Array.from({ length: CONCURRENCY }, async () => { while (i < items.length) await work(items[i++]); }));
}

// links: Map of url -> [files]. Returns the failures, each { url, status, kind, where }.
export async function checkLinks(links, get = tryFetch) {
  const failures = [];
  await pool([...links.keys()], async (url) => {
    const r = await checkUrl(url, get);
    if (!r.ok) failures.push({ url, status: r.status, kind: r.kind, where: [...new Set(links.get(url))] });
  });
  // Second look at the dead ones. Some sites answer 404 to every robot, even for their own home page; there a 404
  // says nothing about the page, so the link is unsure, not dead.
  const homes = new Map();
  const homeGone = (url) => {
    const home = `${new URL(url).origin}/`;
    if (!homes.has(home)) homes.set(home, checkUrl(home, get).then((r) => !r.ok && [404, 410].includes(r.status)));
    return homes.get(home);
  };
  const passed = new Set();
  await pool(failures.filter((f) => f.kind === 'dead'), async (f) => {
    const r = await checkUrl(f.url, get);
    if (r.ok) { passed.add(f); return; }
    f.status = r.status;
    f.kind = r.kind;
    if ([404, 410].includes(f.status) && await homeGone(f.url)) {
      f.kind = 'unsure';
      f.status = `${r.status}, as does the home page`;
    }
  });
  return failures.filter((f) => !passed.has(f)).sort((a, b) => (a.url < b.url ? -1 : a.url > b.url ? 1 : 0));
}

async function main() {
  const args = process.argv.slice(2);
  const report = args.find((a) => a.startsWith('--report='))?.slice('--report='.length);
  const root = args.find((a) => !a.startsWith('--')) || 'ladders';
  const links = collect(root);
  console.log(`First Rungs link check: ${links.size} unique link(s) in ${root}`);
  const failures = await checkLinks(links);
  const of = (kind) => failures.filter((f) => f.kind === kind);
  for (const [kind, title] of [['dead', 'Dead'], ['secure', 'Not secure'], ['unsure', 'Unsure (open in a browser to tell)']]) {
    if (!of(kind).length) continue;
    console.log(`\n${title}: ${of(kind).length}`);
    for (const f of of(kind)) {
      console.log(`  x ${f.url} (${f.status})`);
      for (const w of f.where) console.log(`      used in ${w}`);
    }
  }
  if (report) fs.writeFileSync(report, JSON.stringify({ checked: links.size, failures }, null, 1));
  console.log(`\n${of('dead').length} dead, ${of('secure').length} not secure, ${of('unsure').length} unsure, ${links.size - failures.length} fine.`);
  if (of('dead').length + of('secure').length) process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
