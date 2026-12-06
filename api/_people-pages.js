// Small plain pages for the confirm and manage links (api/confirm.js,
// api/manage.js). They are answers to a link in an email, not site pages: never
// indexed, never framed, no analytics, no third-party scripts, no referrer.
// Files starting with "_" are not Vercel functions. Apache-2.0.
export const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const KIND_WORDS = {
  review: 'Review',
  change: 'Suggested change',
  nominate: 'Nomination',
  'new-ladder': 'New ladder proposal',
  credential: 'Credential mapping',
};

export function sendPage(res, status, title, body) {
  if (typeof res.setHeader === 'function') {
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Referrer-Policy', 'no-referrer');
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Content-Security-Policy', "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'");
  }
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><meta name="color-scheme" content="light dark"><title>${esc(title)} · First Rungs</title>
<style>body{font-family:'Atkinson Hyperlegible Next','Atkinson Hyperlegible',system-ui,sans-serif;max-width:36rem;margin:3rem auto;padding:0 1rem;line-height:1.5}label{display:block;margin:1rem 0 .25rem}input[type=text],input[type=email]{width:100%;padding:.5rem;font:inherit}button{font:inherit;padding:.5rem 1rem;margin-top:1rem}.hint{font-size:.9em;opacity:.8}table{border-collapse:collapse;width:100%}td,th{text-align:left;padding:.25rem .5rem .25rem 0;vertical-align:top}</style></head>
<body><p><a href="https://firstrungs.org/"><b>first rungs</b></a></p><h1>${esc(title)}</h1>${body}
<p class="hint"><a href="https://firstrungs.org/contribute/#credit">How credit works</a> · <a href="https://firstrungs.org/privacy/#forms">Privacy</a></p></body></html>`;
  return res.status(status).send(html);
}

// Vercel parses JSON and form bodies into an object; tests may pass a string.
export function bodyOf(req) {
  let d = req.body;
  if (typeof d === 'string') {
    try { d = JSON.parse(d); } catch { d = Object.fromEntries(new URLSearchParams(d)); }
  }
  return d && typeof d === 'object' && !Array.isArray(d) ? d : {};
}
export const queryOf = (req) => {
  if (req.query && typeof req.query === 'object') return req.query;
  try { return Object.fromEntries(new URL(req.url, 'https://firstrungs.org').searchParams); } catch { return {}; }
};
export const str = (v) => (typeof v === 'string' ? v : '');
