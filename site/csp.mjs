// Content Security Policy for every built page (Site & Repo, 22 Dec 2026).
// The browser itself then refuses any script, style sheet, font, image, frame or request that the page did not
// ship from firstrungs.org, apart from the cookieless Plausible script on public pages. tools/outbound.mjs
// checks the same rule on the built files; this makes it hold in the visitor's browser too.
// Each page lists only the inline scripts it carries, by SHA-256 hash, so a script injected into the page in the
// browser does not run. The hashes are taken from the built page, so they vouch for whatever the build wrote:
// ladder text stays safe because md() and esc() escape it, not because of this policy.
// Sent as <meta http-equiv>, so the hashes are always those of the page just built. The parts a <meta> cannot
// carry (frame-ancestors) are a header in vercel.json. Apache-2.0.
import crypto from 'node:crypto';

export const PLAUSIBLE_ORIGIN = 'https://plausible.io';
// Attribute names are matched from a space, so data-type= or data-src= is not mistaken for type= or src=.
const NON_EXEC = /(?:^|\s)type\s*=\s*["']?(application\/(ld\+)?json|text\/template|text\/plain)/i;

// Every inline script that would run: its text, exactly as the browser hashes it.
export function inlineScripts(html) {
  const out = [];
  for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)) {
    if (/(?:^|\s)src\s*=/i.test(m[1]) || NON_EXEC.test(m[1])) continue;
    out.push(m[2]);
  }
  return out;
}
export const hashOf = (src) => `'sha256-${crypto.createHash('sha256').update(src, 'utf8').digest('base64')}'`;
export const loadsPlausible = (html) => /<script\b[^>]*\bsrc="https:\/\/plausible\.io\/js\/pa-[A-Za-z0-9_-]+\.js"/.test(html);

export function cspFor(html) {
  const hashes = [...new Set(inlineScripts(html).map(hashOf))];
  const pl = loadsPlausible(html) ? ` ${PLAUSIBLE_ORIGIN}` : '';
  return [
    "default-src 'self'",
    `script-src 'self'${pl}${hashes.length ? ` ${hashes.join(' ')}` : ''}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self'",
    `connect-src 'self'${pl}`,
    "media-src 'self'",
    "worker-src 'self'",
    "manifest-src 'self'",
    "frame-src 'none'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join('; ');
}

// Adds the policy as the first thing after <meta charset>, before any script. A page that already
// carries its own policy (the web app at /app/) keeps it.
export function addCsp(html) {
  if (/<meta\s+http-equiv="Content-Security-Policy"/i.test(html)) return html;
  const tag = `<meta http-equiv="Content-Security-Policy" content="${cspFor(html)}">`;
  const at = html.search(/<meta charset="utf-8">/i);
  if (at < 0) throw new Error('csp: page has no <meta charset="utf-8">');
  const end = at + '<meta charset="utf-8">'.length;
  return html.slice(0, end) + tag + html.slice(end);
}

// What a built page would fail on: no policy, a policy after a script, an inline script the policy does not
// allow, inline event handlers or javascript: URLs (no hash can allow those).
export function cspProblems(html) {
  const p = [];
  const m = html.match(/<meta\s+http-equiv="Content-Security-Policy"\s+content="([^"]*)"/i);
  if (!m) return ['no Content-Security-Policy'];
  const first = html.search(/<script\b/i);
  if (first >= 0 && first < m.index) p.push('a script comes before the policy');
  const allowed = new Set((m[1].match(/script-src ([^;]*)/) || ['', ''])[1].split(/\s+/));
  const bad = inlineScripts(html).filter((s) => !allowed.has(hashOf(s)));
  if (bad.length) p.push(`${bad.length} inline script(s) not allowed: ${JSON.stringify(bad[0].slice(0, 60))}`);
  const tags = html.replace(/<script\b[\s\S]*?<\/script\s*>/gi, '').replace(/<!--[\s\S]*?-->/g, '');
  const on = tags.match(/<[a-z][^>]*\son[a-z]+\s*=\s*["']?[^"'>\s]/i);
  if (on) p.push(`inline event handler: ${on[0].slice(0, 80)}`);
  if (/\b(href|src|action|formaction)\s*=\s*["']?\s*javascript:/i.test(tags)) p.push('javascript: URL');
  if (loadsPlausible(html) && !m[1].includes(PLAUSIBLE_ORIGIN)) p.push('Plausible script without its origin in the policy');
  return p;
}
