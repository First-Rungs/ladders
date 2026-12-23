// No tracking, no third-party requests. Reads every built page, script, stylesheet and manifest in site/dist
// and lists anything that would make a visitor's browser load from, or send to, another site: scripts,
// stylesheets, fonts, images, media, frames, preloads and preconnects, CSS url() and @import, form actions,
// and fetch / import / sendBeacon / Worker / WebSocket calls with a fixed outside address in scripts.
// Plain links (<a href>) are navigations the visitor chooses, so they are not counted.
// The one allowed outside load is the cookieless Plausible script (site/analytics.json), exactly
// https://plausible.io/js/pa-<id>.js in a <script src>, and never on the private pages: the Climb Card (/card/),
// the web app (/app/), the review portal (/portal/), the design system and the video sign-up page.
// Offline and quick: no browser, no network. A CI step after the site build.
// Usage: node site/build.mjs && node tools/outbound.mjs [--max=<n> findings to list]
// FR_SITE_OUT=<dir> checks another build folder. Apache-2.0.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export const SITE_HOSTS = new Set(['firstrungs.org', 'www.firstrungs.org']);
// Pages that never load anything from another site, analytics included.
export const PRIVATE_PREFIXES = ['/card/', '/app/', '/portal/', '/design-system/', '/videos/join/'];
export const PLAUSIBLE_SCRIPT = /^https:\/\/plausible\.io\/js\/pa-[A-Za-z0-9_-]+\.js$/;

// The outside host a URL would load from, or null when it stays on First Rungs (relative, same site, data:, blob:).
export function outsideHost(raw) {
  let s = String(raw).replace(/&amp;/g, '&').trim();
  // Template text, filled in at run time: unknown when the host itself is templated, but a fixed host
  // followed by a templated path (`https://api.example.org/${id}`) still loads from that host.
  const t = Math.min(...['${', '{{'].map((k) => s.indexOf(k)).filter((i) => i >= 0));
  if (Number.isFinite(t)) {
    const fixed = s.slice(0, t).match(/^([a-z][a-z0-9+.-]*:)?\/\/[^/?#]+[/?#]/i);
    if (!fixed) return null;
    s = fixed[0];
  }
  if (!s) return null;
  if (/^(data:|blob:|about:|mailto:|tel:|sms:|javascript:|#)/i.test(s)) return null;
  if (!/^([a-z][a-z0-9+.-]*:)?\/\//i.test(s)) return null; // relative path
  let u;
  try { u = new URL(s, 'https://firstrungs.org/'); } catch { return null; }
  return SITE_HOSTS.has(u.hostname) ? null : u.hostname || s;
}

const LOADING_RELS = /\b(stylesheet|preload|modulepreload|prefetch|prerender|preconnect|dns-prefetch|icon|apple-touch-icon|mask-icon|manifest)\b/i;
const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));
  return m ? (m[1] ?? m[2] ?? m[3]) : null;
};
const srcsetUrls = (v) => (v ? v.split(',').map((p) => p.trim().split(/\s+/)[0]).filter(Boolean) : []);

// Every URL a piece of HTML asks the browser to load or send to: [{ kind, url }]. Inline scripts and styles
// are read with jsLoads() and cssLoads().
export function htmlLoads(html) {
  const out = [];
  const push = (kind, url) => { if (url) out.push({ kind, url }); };
  const body = html.replace(/<!--[\s\S]*?-->/g, '');
  for (const m of body.matchAll(/<(script|link|img|source|video|audio|track|iframe|frame|embed|object|input|button|form|image|use)\b[^>]*>/gi)) {
    const tag = m[0];
    const name = m[1].toLowerCase();
    if (name === 'script') push('script', attr(tag, 'src'));
    else if (name === 'link') { const rel = attr(tag, 'rel') || ''; if (LOADING_RELS.test(rel)) push(`link rel=${rel}`, attr(tag, 'href')); }
    else if (name === 'img' || name === 'source') { push(name, attr(tag, 'src')); for (const u of srcsetUrls(attr(tag, 'srcset'))) push(`${name} srcset`, u); }
    else if (name === 'video' || name === 'audio') { push(name, attr(tag, 'src')); push(`${name} poster`, attr(tag, 'poster')); }
    else if (name === 'object') push('object', attr(tag, 'data'));
    else if (name === 'form') push('form action', attr(tag, 'action'));
    else if (name === 'input' || name === 'button') {
      if (name === 'input' && /^image$/i.test(attr(tag, 'type') || '')) push('input image', attr(tag, 'src'));
      push(`${name} formaction`, attr(tag, 'formaction'));
    }
    else if (name === 'image' || name === 'use') push(`svg ${name}`, attr(tag, 'href') || attr(tag, 'xlink:href'));
    else push(name, attr(tag, 'src'));
  }
  for (const m of body.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (/\bsrc\s*=/.test(m[1]) || /type\s*=\s*["']?application\/(ld\+)?json/i.test(m[1])) continue;
    out.push(...jsLoads(m[2]));
  }
  for (const m of body.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) out.push(...cssLoads(m[1]));
  const unquote = (v) => v.replace(/&quot;|&#0*34;|&#x0*22;/gi, '"').replace(/&#0*39;|&#x0*27;|&apos;/gi, "'");
  for (const m of body.matchAll(/\sstyle\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)) out.push(...cssLoads(unquote(m[1] ?? m[2])));
  return out;
}

// url(...) and @import in CSS.
export function cssLoads(css) {
  const out = [];
  for (const m of css.matchAll(/url\(\s*(?:"([^"]*)"|'([^']*)'|([^)\s]*))\s*\)/gi)) out.push({ kind: 'css url()', url: m[1] ?? m[2] ?? m[3] });
  for (const m of css.matchAll(/@import\s+(?:"([^"]*)"|'([^']*)')/gi)) out.push({ kind: 'css @import', url: m[1] ?? m[2] });
  return out;
}

// Requests a script makes to a fixed address. Heuristic: a call or assignment whose first argument is a
// string literal holding a full URL. Addresses built at run time are not seen; links the visitor follows
// (location.href, window.open, share intents) are not requests and are left alone.
export function jsLoads(code) {
  const out = [];
  // A quoted full URL; `n` is the number of its quote group, for the closing back-reference.
  const lit = (n) => String.raw`(["'\x60])((?:https?:|wss?:)?\/\/[^"'\x60\s]+)` + '\\' + n;
  const calls = new RegExp(String.raw`\b(fetch|import|importScripts|sendBeacon|EventSource|WebSocket|Worker|SharedWorker)\s*\(\s*` + lit(2), 'g');
  for (const m of code.matchAll(calls)) out.push({ kind: `js ${m[1]}()`, url: m[3] });
  for (const m of code.matchAll(new RegExp(String.raw`\.open\(\s*["'][A-Za-z]+["']\s*,\s*` + lit(1), 'g'))) out.push({ kind: 'js XMLHttpRequest', url: m[2] });
  for (const m of code.matchAll(new RegExp(String.raw`\bimport\s+(?:[\w*{}\s,]+\s+from\s+)?` + lit(1), 'g'))) out.push({ kind: 'js import', url: m[2] });
  for (const m of code.matchAll(new RegExp(String.raw`\.src\s*=\s*` + lit(1), 'g'))) out.push({ kind: 'js .src =', url: m[2] });
  for (const m of code.matchAll(new RegExp(String.raw`\.setAttribute\(\s*["'](?:src|data|poster|srcset)["']\s*,\s*` + lit(1), 'g'))) out.push({ kind: 'js setAttribute', url: m[2] });
  // HTML written by scripts (templates in app.js and the like).
  out.push(...htmlLoads(code).filter((l) => !l.kind.startsWith('js ')));
  return out;
}

export const isPrivate = (pagePath) => PRIVATE_PREFIXES.some((p) => pagePath === p.slice(0, -1) || pagePath.startsWith(p));

// Whether one outside load is allowed on a page: only the Plausible script tag, and only on public pages.
export function allowed({ kind, url }, pagePath, isPage) {
  return isPage && kind === 'script' && PLAUSIBLE_SCRIPT.test(url) && !isPrivate(pagePath);
}

export function checkOutbound(dist) {
  const files = [];
  (function walk(dir) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, e.name);
      if (e.isDirectory()) walk(full);
      else if (/\.(html|css|js|mjs|webmanifest|svg)$/.test(e.name)) files.push(full);
    }
  })(dist);
  const groups = new Map();
  let scanned = 0;
  let analyticsPages = 0;
  for (const file of files) {
    const rel = '/' + path.relative(dist, file).split(path.sep).join('/');
    const text = fs.readFileSync(file, 'utf8');
    const ext = path.extname(file);
    const isPage = ext === '.html';
    const pagePath = isPage ? (rel.endsWith('/index.html') ? rel.slice(0, -'index.html'.length) : rel.replace(/\.html$/, '')) : rel;
    let loads;
    if (isPage || ext === '.svg') loads = htmlLoads(text);
    else if (ext === '.css') loads = cssLoads(text);
    else if (ext === '.webmanifest') loads = [...text.matchAll(/"src"\s*:\s*"([^"]*)"/g)].map((m) => ({ kind: 'manifest icon', url: m[1] }));
    else loads = jsLoads(text);
    scanned++;
    let sawAnalytics = false;
    for (const l of loads) {
      const host = outsideHost(l.url);
      if (!host) continue;
      if (allowed(l, pagePath, isPage)) { sawAnalytics = true; continue; }
      const why = PLAUSIBLE_SCRIPT.test(l.url) && isPrivate(pagePath) ? 'analytics on a private page' : `${l.kind} from ${host}`;
      const k = `${l.url}\u0000${why}`;
      const g = groups.get(k);
      if (g) g.count++; else groups.set(k, { url: l.url, why, from: pagePath, count: 1 });
    }
    if (sawAnalytics) analyticsPages++;
  }
  return { scanned, analyticsPages, findings: [...groups.values()].sort((a, b) => b.count - a.count || a.url.localeCompare(b.url)) };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const dist = process.env.FR_SITE_OUT ? path.resolve(process.env.FR_SITE_OUT) : path.join(root, 'site', 'dist');
  if (!fs.existsSync(path.join(dist, 'index.html'))) {
    console.error(`outbound: no built site at ${path.relative(root, dist) || dist}; run node site/build.mjs first`);
    process.exit(1);
  }
  const max = Number((process.argv.find((a) => a.startsWith('--max=')) || '--max=50').slice(6)) || 50;
  const { scanned, analyticsPages, findings } = checkOutbound(dist);
  if (!findings.length) {
    console.log(`outbound: ${scanned} files, no third-party requests (Plausible script on ${analyticsPages} public pages, none on ${PRIVATE_PREFIXES.join(' ')})`);
    process.exit(0);
  }
  console.error(`outbound: ${findings.length} third-party request${findings.length === 1 ? '' : 's'} on the built site (no tracking, no third-party requests; self-host it or drop it):`);
  for (const f of findings.slice(0, max)) console.error(`  ${f.why}: ${f.url}  (${f.count} file${f.count === 1 ? '' : 's'}, first ${f.from})`);
  if (findings.length > max) console.error(`  … and ${findings.length - max} more (--max=${findings.length} lists all)`);
  process.exit(1);
}
