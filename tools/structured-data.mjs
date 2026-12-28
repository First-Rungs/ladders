// Structured data check (Site & Repo, 23 Dec 2026). Reads every built page in site/dist and fails when a
// JSON-LD block does not parse, when a firstrungs.org address in it (url, item, @id, contentUrl) points at a page
// or file the build did not write, when a ladder or rung page lacks its LearningResource and breadcrumb trail,
// when the home page lacks its WebSite, or when a ladder's status in its data says more than its ladder.yaml
// (Draft must stay Draft; every status in the data, on every page of the ladder, is read), or when an address uses
// a firstrungs.org host other than SITE_URL (http://, www.). Offline, no browser. A CI step after the site build.
// Usage: node site/build.mjs && node tools/structured-data.mjs   FR_SITE_OUT=<dir> checks another build. Apache-2.0.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import { ldBlocks, SITE_URL, STATUS } from '../site/structured-data.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// Every string value under a key that names an address.
export function addresses(obj, out = []) {
  if (Array.isArray(obj)) { for (const x of obj) addresses(x, out); return out; }
  if (obj && typeof obj === 'object') {
    for (const [k, v] of Object.entries(obj)) {
      if (typeof v === 'string' && ['url', 'item', '@id', 'contentUrl'].includes(k)) out.push(v);
      else addresses(v, out);
    }
  }
  return out;
}

// Every creativeWorkStatus anywhere in the data (top level, @graph, hasPart, isPartOf …).
export function statuses(obj, out = []) {
  if (Array.isArray(obj)) { for (const x of obj) statuses(x, out); return out; }
  if (obj && typeof obj === 'object') {
    for (const [k, v] of Object.entries(obj)) {
      if (k === 'creativeWorkStatus') out.push(v);
      else statuses(v, out);
    }
  }
  return out;
}

// An address on a firstrungs.org host that is not exactly SITE_URL (http://, www., a port): a slip the
// built-file check would otherwise skip (structured-data review, follow-up 2).
export function offSiteSlip(addr) {
  let u;
  try { u = new URL(addr, SITE_URL); } catch { return false; }
  const site = new URL(SITE_URL);
  if (!/(^|\.)firstrungs\.org$/i.test(u.hostname)) return false;
  return u.origin !== site.origin;
}

// A firstrungs.org address → the built file that serves it, or null when it is not on the site.
export function fileFor(dist, addr) {
  if (!addr.startsWith(`${SITE_URL}/`)) return null;
  const p = decodeURIComponent(addr.slice(SITE_URL.length).replace(/[#?].*$/, ''));
  return p.endsWith('/') ? path.join(dist, p, 'index.html') : path.join(dist, p);
}

export function pageProblems(rel, html, { dist, status } = {}) {
  const p = [];
  let blocks;
  try { blocks = ldBlocks(html); } catch (e) { return [`JSON-LD does not parse: ${e.message}`]; }
  const types = blocks.flatMap((b) => (b['@graph'] || [b]).map((x) => x['@type']));
  for (const b of blocks) if (b['@context'] !== 'https://schema.org') p.push('JSON-LD without @context https://schema.org');
  for (const a of addresses(blocks)) if (offSiteSlip(a)) p.push(`address is not on ${SITE_URL}: ${a}`);
  if (dist) {
    for (const a of addresses(blocks)) {
      const f = fileFor(dist, a);
      if (f && !fs.existsSync(f)) p.push(`points at a page that was not built: ${a}`);
    }
  }
  const m = rel.match(/^ladders\/([^/]+)(?:\/([^/]+))?$/);
  if (rel === '') {
    if (!types.includes('WebSite')) p.push('home page without WebSite');
  } else if (m && !['review', 'mentor-guide', 'opportunities'].includes(m[2] || '')) {
    if (!types.includes('LearningResource')) p.push('ladder or rung page without LearningResource');
    if (!types.includes('BreadcrumbList')) p.push('ladder or rung page without BreadcrumbList');
  } else if (m && !types.includes('BreadcrumbList')) {
    p.push('ladder sub-page without BreadcrumbList');
  }
  // Any status anywhere on any page of a ladder (sub-pages and hasPart included) must match ladder.yaml
  // (structured-data review, follow-up 1). Draft stays Draft.
  if (m && status) {
    const want = STATUS[status] || 'Draft';
    for (const st of new Set(statuses(blocks))) if (st !== want) p.push(`status "${st}" but ladder.yaml says ${status}`);
  }
  return p;
}

function* pages(dir, base = '') {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = base ? `${base}/${e.name}` : e.name;
    if (e.isDirectory()) yield* pages(path.join(dir, e.name), rel);
    else if (e.name === 'index.html') yield base;
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const dist = path.resolve(process.env.FR_SITE_OUT || path.join(root, 'site', 'dist'));
  if (!fs.existsSync(path.join(dist, 'index.html'))) { console.error(`structured-data: no built site in ${dist}; run node site/build.mjs first`); process.exit(2); }
  const statusOf = new Map();
  for (const id of fs.readdirSync(path.join(root, 'ladders'))) {
    const y = path.join(root, 'ladders', id, 'ladder.yaml');
    if (fs.existsSync(y)) statusOf.set(id, YAML.parse(fs.readFileSync(y, 'utf8')).status);
  }
  let n = 0, withLd = 0;
  const bad = [];
  for (const rel of pages(dist)) {
    const html = fs.readFileSync(path.join(dist, rel, 'index.html'), 'utf8');
    n++;
    if (html.includes('application/ld+json')) withLd++;
    const id = (rel.match(/^ladders\/([^/]+)/) || [])[1];
    // Only real ladder folders: /ladders/ also holds pages that are not ladders.
    if (rel.startsWith('ladders/') && !statusOf.has(id)) continue;
    for (const pr of pageProblems(rel, html, { dist, status: statusOf.get(id) })) bad.push(`/${rel ? `${rel}/` : ''}: ${pr}`);
  }
  if (bad.length) {
    console.error(`structured-data: ${bad.length} problem(s)\n${bad.slice(0, 40).join('\n')}`);
    process.exit(1);
  }
  console.log(`structured-data: ${n} pages read, ${withLd} carry JSON-LD, all parse and point at built pages`);
}
