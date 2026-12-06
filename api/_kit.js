// NEWSLETTER HOOK (Draft, not wired). The First Rungs newsletter will run on a separate First Rungs Kit
// account that does not exist yet (Jordan, 6 Dec 2026). Until both KIT_API_KEY and KIT_FORM_ID are set in
// Vercel, this does nothing and returns { skipped: true }. It is called only when a parent ticks the
// newsletter box on a per-page interview video sign-up (api/_forms.js, "video-page").
// When the account exists: check these two calls against Kit's current v4 API reference before turning it
// on (unverified as of 6 Dec 2026), and never point it at any other project's Kit account. Apache-2.0.
const KIT_API = 'https://api.kit.com/v4';

export async function subscribeNewsletter(email, { fetchImpl = globalThis.fetch } = {}) {
  const key = process.env.KIT_API_KEY, form = process.env.KIT_FORM_ID;
  if (!key || !form) return { skipped: true };
  const headers = { 'X-Kit-Api-Key': key, 'Content-Type': 'application/json', Accept: 'application/json' };
  const post = async (path, body) => {
    const r = await fetchImpl(`${KIT_API}${path}`, { method: 'POST', headers, body: JSON.stringify(body) });
    if (!r.ok) throw new Error(`Kit ${r.status}`);
    return r.json();
  };
  await post('/subscribers', { email_address: email });
  await post(`/forms/${encodeURIComponent(form)}/subscribers`, { email_address: email });
  return { ok: true };
}
