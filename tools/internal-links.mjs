// No broken internal links. Reads every built page in site/dist and checks that each link, image, script
// and stylesheet pointing at firstrungs.org resolves: to a built file, a built page (Vercel cleanUrls and
// trailingSlash, as in vercel.json), a redirect in vercel.json whose destination resolves, or a Vercel function
// in api/. Every internal redirect or rewrite destination in vercel.json must resolve too. Links to a
// #fragment on a built page, or in a built SVG such as /icons/sprite.svg, must name an id (or name)
// there. Outside sites are left to tools/linkcheck.mjs, which runs nightly. Offline and quick: no browser, no network.
// Usage: node site/build.mjs && node tools/internal-links.mjs [--max=<n> broken links to list]
// FR_SITE_OUT=<dir> checks another build folder. Apache-2.0.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// Vercel redirect and rewrite sources ("/a", "/a/:path*", "/a/(.*)") as regular expressions. Each carries the
// redirect's destination and its parameter names, so destinationOf() can say where a link really lands.
export function redirectMatchers(vercel) {
  return [...(vercel.redirects || []), ...(vercel.rewrites || [])].map((r) => {
    const src = r.source.replace(/\/$/, '');
    const names = [];
    const re = src
      .split(/(\/:[a-zA-Z]+\*|\(\.\*\))/)
      .map((part, i) => {
        if (i % 2) { names.push(part === '(.*)' ? String(names.length + 1) : part.slice(2, -1)); return part === '(.*)' ? '(.*)' : '(?:/(.*))?'; }
        return part.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/:([a-zA-Z]+)/g, (_, n) => { names.push(n); return '([^/]+)'; });
      })
      .join('');
    return Object.assign(new RegExp(`^${re}/?$`), { destination: r.destination, names });
  });
}

// The path a redirect sends `p` to (":name*", ":name" and "$n" filled in), or null when it leaves the site.
export function destinationOf(matcher, p) {
  const m = matcher.exec(p);
  if (!m || typeof matcher.destination !== 'string' || !matcher.destination.startsWith('/')) return null;
  const val = {};
  matcher.names.forEach((n, i) => { val[n] = m[i + 1] ?? ''; });
  return matcher.destination
    .replace(/\/:([a-zA-Z]+)\*/g, (_, n) => (val[n] ? `/${val[n]}` : ''))
    .replace(/:([a-zA-Z]+)|\$(\d+)/g, (_, n, d) => val[n ?? d] ?? '');
}

// Every href, src and og/twitter image URL on a page, with the attribute's raw value.
export function linksIn(html) {
  const out = [];
  const body = html.replace(/<!--[\s\S]*?-->/g, '').replace(/<script\b(?![^>]*\bsrc=)[^>]*>[\s\S]*?<\/script>/gi, '');
  for (const m of body.matchAll(/\s(href|src|action|poster)\s*=\s*("([^"]*)"|'([^']*)')/gi)) out.push(m[3] ?? m[4]);
  for (const m of body.matchAll(/<meta\b[^>]*\bcontent\s*=\s*"(https:\/\/firstrungs\.org\/[^"]*)"/gi)) out.push(m[1]);
  return out.map((s) => s.replace(/&amp;/g, '&').trim()).filter(Boolean);
}

// The ids and names a page offers as #fragment targets.
export function anchorsIn(html) {
  const ids = new Set();
  // Copy each id out of the page: a regex match is a slice that keeps the whole page's text alive, and the
  // checker caches these sets for thousands of pages (an earlier version needed over 512 MB of heap).
  for (const m of html.matchAll(/\s(?:id|name)\s*=\s*("([^"]*)"|'([^']*)')/gi)) ids.add(Buffer.from(m[2] ?? m[3]).toString());
  return ids;
}

// Fragments that carry app state (the web app's "#/route", the Climb Card's "#c=…"), not an element id.
export const isState = (hash) => hash.startsWith('/') || hash.includes('=');

// Turns a link on a page into a site path and fragment, or null when it is not internal.
export function internalTarget(raw, pagePath) {
  if (/^(mailto:|tel:|javascript:|data:|blob:|sms:)/i.test(raw)) return null;
  if (raw.includes('${') || raw.includes('{{')) return null; // template text inside inline data
  let u;
  try { u = new URL(raw, `https://firstrungs.org${pagePath}`); } catch { return { bad: true }; }
  if (u.hostname !== 'firstrungs.org' && u.hostname !== 'www.firstrungs.org') return null;
  let p;
  try { p = decodeURIComponent(u.pathname); } catch { p = u.pathname; }
  return { path: p, hash: u.hash ? decodeURIComponent(u.hash.slice(1)) : '' };
}

export function checkSite(dist, { vercel = {}, apiDir = null } = {}) {
  const redirects = redirectMatchers(vercel);
  const apis = new Set(apiDir && fs.existsSync(apiDir) ? fs.readdirSync(apiDir).filter((f) => /^[^_].*\.js$/.test(f)).map((f) => f.replace(/\.js$/, '')) : []);
  const pages = [];
  (function walk(dir) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, e.name);
      if (e.isDirectory()) walk(full);
      else if (e.name.endsWith('.html')) pages.push(full);
    }
  })(dist);
  const pagePathOf = (file) => {
    const rel = '/' + path.relative(dist, file).split(path.sep).join('/');
    return rel.endsWith('/index.html') ? rel.slice(0, -'index.html'.length) : rel.replace(/\.html$/, '');
  };
  const isFile = (p) => { try { return fs.statSync(p).isFile(); } catch { return false; } };
  const resolveCache = new Map();
  // The built file a site path serves, or 'redirect' / 'api', or null.
  const resolve = (p, hops = 0) => {
    if (resolveCache.has(p)) return resolveCache.get(p);
    let hit = null;
    const rel = p.replace(/^\/+/, '');
    const fsPath = path.join(dist, rel);
    const inside = path.relative(path.resolve(dist), path.resolve(fsPath));
    if (inside.startsWith('..') || path.isAbsolute(inside)) hit = null;
    else if (p.startsWith('/api/')) hit = apis.has(p.slice(5).replace(/\/$/, '')) ? 'api' : null;
    else if (p.endsWith('/') && isFile(path.join(fsPath, 'index.html'))) hit = path.join(fsPath, 'index.html');
    else if (!p.endsWith('/') && isFile(fsPath)) hit = fsPath;
    else if (!p.endsWith('/') && isFile(path.join(fsPath, 'index.html'))) hit = path.join(fsPath, 'index.html'); // trailingSlash adds the slash
    else if (isFile(fsPath.replace(/\/$/, '') + '.html')) hit = fsPath.replace(/\/$/, '') + '.html'; // cleanUrls
    // A redirect counts only when where it lands resolves too (outside destinations are left to linkcheck).
    const q = p.replace(/\/$/, '') || '/';
    const r = hit ? null : redirects.find((re) => re.test(q));
    if (r) {
      const dest = destinationOf(r, q);
      hit = dest === null ? 'redirect' : hops < 5 ? resolve(dest.split(/[?#]/)[0], hops + 1) : null;
    }
    resolveCache.set(p, hit);
    return hit;
  };
  const anchorCache = new Map();
  const anchorsOf = (file) => {
    if (!anchorCache.has(file)) anchorCache.set(file, anchorsIn(fs.readFileSync(file, 'utf8')));
    return anchorCache.get(file);
  };
  // Broken links grouped by link and reason: { link, why, count, from (first page) }.
  const groups = new Map();
  const broken = { push: (b) => { const k = `${b.link}\u0000${b.why}`; const g = groups.get(k); if (g) g.count++; else groups.set(k, { ...b, count: 1 }); } };
  let checked = 0;
  for (const file of pages) {
    const html = fs.readFileSync(file, 'utf8');
    const from = pagePathOf(file);
    let own = null;
    for (const raw of new Set(linksIn(html))) {
      if (raw.startsWith('#')) {
        if (raw === '#' || raw === '#top' || isState(raw.slice(1))) continue;
        checked++;
        let id = raw.slice(1);
        try { id = decodeURIComponent(id); } catch { /* keep raw */ }
        own ??= anchorsIn(html);
        if (!own.has(id)) broken.push({ from, link: raw, why: 'no such id on this page' });
        continue;
      }
      const t = internalTarget(raw, from);
      if (!t) continue;
      checked++;
      if (t.bad) { broken.push({ from, link: raw, why: 'not a valid URL' }); continue; }
      const hit = resolve(t.path);
      if (!hit) { broken.push({ from, link: raw, why: 'no such page or file' }); continue; }
      if (t.hash && t.hash !== 'top' && !isState(t.hash) && /\.(html|svg)$/.test(hit) && !anchorsOf(hit).has(t.hash)) broken.push({ from, link: raw, why: 'no such id on that page' });
    }
  }
  // Every redirect and rewrite in vercel.json lands on something that exists (and its #fragment on an id there), even
  // when no built page links to it yet: /sponsors and /ladders.json are typed, not clicked.
  for (const [r, verb] of [...(vercel.redirects || []).map((x) => [x, 'redirects']), ...(vercel.rewrites || []).map((x) => [x, 'rewrites'])]) {
    if (typeof r.destination !== 'string' || !r.destination.startsWith('/')) continue;
    const dest = r.destination.replace(/\/:[a-zA-Z]+\*/g, '');
    if (/[:$]/.test(dest)) continue; // a parameter in the middle of the path: checked when a page links to it
    checked++;
    const [dpq, dh = ''] = dest.split('#');
    const dp = dpq.split('?')[0]; // a ?query does not change which file is served
    const hit = resolve(dp);
    if (!hit) broken.push({ from: 'vercel.json', link: r.source, why: `${verb} to ${r.destination}, no such page or file` });
    else if (dh && hit.endsWith('.html') && !anchorsOf(hit).has(dh)) broken.push({ from: 'vercel.json', link: r.source, why: `${verb} to ${r.destination}, no such id on that page` });
  }
  const list = [...groups.values()].sort((a, b) => b.count - a.count);
  return { pages: pages.length, checked, broken: list, brokenCount: list.reduce((n, g) => n + g.count, 0) };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const dist = process.env.FR_SITE_OUT ? path.resolve(process.env.FR_SITE_OUT) : path.join(root, 'site', 'dist');
  if (!fs.existsSync(dist)) { console.error(`No build at ${dist}. Run node site/build.mjs first.`); process.exit(2); }
  const vercel = JSON.parse(fs.readFileSync(path.join(root, 'vercel.json'), 'utf8'));
  const maxArg = process.argv.find((a) => a.startsWith('--max='));
  const max = maxArg ? Number(maxArg.slice(6)) : 50;
  const { pages, checked, broken, brokenCount } = checkSite(dist, { vercel, apiDir: path.join(root, 'api') });
  if (!broken.length) { console.log(`Internal links: ${checked} links on ${pages} pages, none broken.`); process.exit(0); }
  console.error(`Internal links: ${brokenCount} broken (${broken.length} distinct) among ${checked} links on ${pages} pages:`);
  for (const b of broken.slice(0, max)) console.error(`  ${b.link}  (${b.why}) on ${b.count} page${b.count === 1 ? '' : 's'}, e.g. ${b.from}`);
  if (broken.length > max) console.error(`  … and ${broken.length - max} more`);
  process.exit(1);
}
