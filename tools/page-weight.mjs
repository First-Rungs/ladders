// Fast on a cheap phone (docs/SITE-PLAN.md). Reads every built page in site/dist and fails if:
// - a page does not link the shared stylesheet, /css/site.css?v=<its content hash>, exactly once, and no other
//   (/app/ is the exception: it works offline, so it carries its own CSS);
// - a page carries more than MAX_INLINE_KB of its own CSS, as when the shared CSS is pasted back into pages;
// - a page's HTML is over its size limit, gzipped. LIMITS lists the few long index pages that may be larger;
// - the shared stylesheet itself is over MAX_CSS_KB gzipped (every first visit downloads it before anything is painted).
// Raise a limit only on purpose, in the pull request that needs it.
// Offline. Usage: node site/build.mjs && node tools/page-weight.mjs. Apache-2.0.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

export const DEFAULT_KB = 40;
export const MAX_INLINE_KB = 8;
// The mentor app is a whole app in one page, with its own screens; no other page uses these rules (docs/PORTAL.md).
export const INLINE_KB = { 'portal/index.html': 11 };
// The shared stylesheet, gzipped: 18.3 KB on 31 Dec 2026.
export const MAX_CSS_KB = 25;
// Gzipped KB by page. These list every ladder or career, so they grow with the standard.
export const LIMITS = {
  'index.html': 40, // was 140 before the home search rows moved to /search/ladders.json (site/ladder-search.mjs)
  'ladders/index.html': 100, // was 230 before its rows' search words moved to /search/ladders.json (SEARCH_JS in site/build.mjs)
  'careers/index.html': 110,
  'safety/index.html': 110,
  'contribute/ladders-needing-contributors/index.html': 65,
  'institutions/index.html': 60,
};
const OWN_CSS = new Set(['app/index.html']);
// Unlisted reference page that draws every component: no size or inline CSS limit.
const UNLIMITED = new Set(['design-system/index.html']);
const kb = (n) => n / 1024;

// Problems with one page: rel is its path in site/dist, version the stylesheet's content hash.
export function pageProblems(rel, html, version) {
  const out = [];
  if (!OWN_CSS.has(rel)) {
    // Every stylesheet link counts, so a second stylesheet fails too; one inside an HTML comment does not load.
    const links = [...html.replace(/<!--[\s\S]*?-->/g, '').matchAll(/<link\b[^>]*>/gi)].map((m) => m[0])
      .filter((t) => /\srel\s*=\s*["']?[^"'>]*\bstylesheet\b/i.test(t)).map((t) => t.match(/\shref\s*=\s*["']?([^"'\s>]+)/i)?.[1] || 'a stylesheet with no href');
    const want = `/css/site.css?v=${version}`;
    if (links.length !== 1 || links[0] !== want) out.push(`links ${links.length ? links.join(', ') : 'no shared stylesheet'}; expected ${want} once`);
    const inline = kb([...html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)].reduce((n, m) => n + Buffer.byteLength(m[1]), 0));
    const most = INLINE_KB[rel] ?? MAX_INLINE_KB;
    if (inline > most && !UNLIMITED.has(rel)) out.push(`${inline.toFixed(1)} KB of CSS inside the page (limit ${most} KB): put shared rules in site/styles.css`);
  }
  const size = kb(zlib.gzipSync(html).length);
  const limit = LIMITS[rel] ?? DEFAULT_KB;
  if (size > limit && !UNLIMITED.has(rel)) out.push(`${size.toFixed(1)} KB gzipped (limit ${limit} KB)`);
  return { size, problems: out };
}

export function checkWeight(dist) {
  const cssFile = path.join(dist, 'css', 'site.css');
  if (!fs.existsSync(cssFile)) return { pages: 0, problems: [['css/site.css', 'not built']], median: 0, css: 0 };
  const css = fs.readFileSync(cssFile);
  const version = crypto.createHash('sha256').update(css).digest('hex').slice(0, 10);
  const problems = [];
  const sizes = [];
  const walk = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const f = path.join(dir, e.name);
      if (e.isDirectory()) { walk(f); continue; }
      if (!e.name.endsWith('.html')) continue;
      const rel = path.relative(dist, f).split(path.sep).join('/');
      const r = pageProblems(rel, fs.readFileSync(f, 'utf8'), version);
      sizes.push(r.size);
      for (const p of r.problems) problems.push([rel, p]);
    }
  };
  walk(dist);
  if (!sizes.length) problems.push(['site/dist', 'no pages found']);
  sizes.sort((a, b) => a - b);
  const cssKb = kb(zlib.gzipSync(css).length);
  if (cssKb > MAX_CSS_KB) problems.push(['css/site.css', `${cssKb.toFixed(1)} KB gzipped (limit ${MAX_CSS_KB} KB): trim site/styles.css, or move rules only one page uses into that page`]);
  return { pages: sizes.length, problems, median: sizes[sizes.length >> 1] || 0, css: cssKb };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const dist = process.env.FR_SITE_OUT ? path.resolve(process.env.FR_SITE_OUT) : path.join(root, 'site', 'dist');
  const { pages, problems, median, css } = checkWeight(dist);
  for (const [rel, p] of problems.slice(0, 50)) console.error(`${rel}: ${p}`);
  if (problems.length > 50) console.error(`… and ${problems.length - 50} more`);
  if (problems.length) { console.error(`\nPage weight: ${problems.length} problem(s) on ${pages} pages.`); process.exit(1); }
  console.log(`Page weight: ${pages} pages within their limits. Median page ${median.toFixed(1)} KB gzipped; shared stylesheet ${css.toFixed(1)} KB, downloaded once.`);
}
