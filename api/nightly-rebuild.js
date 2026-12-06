// Vercel Cron (vercel.json "crons", daily) calls this to rebuild the site, so the request counts on ladder
// and career pages refresh each night. It calls the Vercel Deploy Hook in DEPLOY_HOOK_URL; without it, it
// does nothing. Anyone can reach this URL, so it rebuilds at most once in 20 hours: the time of the last
// rebuild is kept in rebuild/last.json in the private intake repo. If CRON_SECRET is set, Vercel sends it and
// any other caller is refused. Env: DEPLOY_HOOK_URL, GITHUB_TOKEN, INTAKE_REPO, CRON_SECRET (optional). Apache-2.0.
export const MIN_GAP_MS = 20 * 60 * 60 * 1000;
const PATH = 'rebuild/last.json';

const ghHeaders = () => ({
  Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
  Accept: 'application/vnd.github+json',
  'X-GitHub-Api-Version': '2022-11-28',
  'Content-Type': 'application/json',
  'User-Agent': 'firstrungs.org',
});

export default async function handler(req, res, { fetchFn = (...a) => fetch(...a), now = Date.now() } = {}) {
  const hook = String(process.env.DEPLOY_HOOK_URL || '').trim();
  if (!hook) return res.status(200).json({ ok: true, skipped: 'DEPLOY_HOOK_URL is not set' });
  if (!/^https:\/\/api\.vercel\.com\//.test(hook)) return res.status(500).json({ ok: false, error: 'DEPLOY_HOOK_URL is not a Vercel deploy hook' });
  const h = req.headers || {};
  const auth = typeof h.get === 'function' ? h.get('authorization') : h.authorization;
  if (process.env.CRON_SECRET && auth !== `Bearer ${process.env.CRON_SECRET}`) return res.status(401).json({ ok: false, error: 'Not allowed.' });
  if (!process.env.GITHUB_TOKEN) return res.status(503).json({ ok: false, error: 'GITHUB_TOKEN is not set' });

  const url = `https://api.github.com/repos/${process.env.INTAKE_REPO || 'First-Rungs/intake'}/contents/${PATH}`;
  try {
    const r = await fetchFn(url, { method: 'GET', headers: ghHeaders(), signal: AbortSignal.timeout(5000) });
    if (!r.ok && r.status !== 404) throw new Error(`read ${r.status}`);
    const j = r.status === 404 ? null : await r.json();
    const last = j ? Date.parse(JSON.parse(Buffer.from(j.content || '', 'base64').toString('utf8') || '{}').at) : NaN;
    if (now - last < MIN_GAP_MS) return res.status(200).json({ ok: true, skipped: 'rebuilt recently' });
    // Claim this rebuild first; a second caller at the same moment gets a conflict and stops.
    const body = { message: 'Nightly rebuild', content: Buffer.from(`${JSON.stringify({ at: new Date(now).toISOString() })}\n`).toString('base64'), ...(j ? { sha: j.sha } : {}) };
    const w = await fetchFn(url, { method: 'PUT', headers: ghHeaders(), body: JSON.stringify(body), signal: AbortSignal.timeout(8000) });
    if (w.status === 409 || w.status === 422) return res.status(200).json({ ok: true, skipped: 'rebuilt recently' });
    if (!w.ok) throw new Error(`write ${w.status}`);
    const d = await fetchFn(hook, { method: 'POST', signal: AbortSignal.timeout(8000) });
    if (!d.ok) throw new Error(`deploy hook ${d.status}`);
    return res.status(200).json({ ok: true, rebuilt: true });
  } catch (e) {
    console.error('nightly rebuild failed', e.message);
    return res.status(502).json({ ok: false, error: 'Rebuild failed.' });
  }
}
