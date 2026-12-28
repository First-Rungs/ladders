// Vercel function: is this check genuine? (docs/MENTOR-CHECKS.md section 19.5). A family's app that holds a signed check
// sends its fingerprint and nothing else, as POST JSON { fingerprint }. The answer is
//   { ok, state: 'signed', on, mentor }  ·  { ok, state: 'withdrawn', on, withdrawn_on, mentor }  ·  { ok, state: 'none' }
// `mentor` is the name on the account, or null once the mentor has closed it. The fingerprint travels in the body, never in
// the address, and neither it nor who asked is logged. Any app may ask, from a server or a browser, with no key.
// Off unless the mentor app is live (portalMode in api/_portal.js). Apache-2.0.
import { portalMode } from './_portal.js';
import { defaultDb } from './_accounts-db.js';
import { lookUp } from './_accounts.js';
import { visitorWait, tooMany, waitText } from './_guard.js';
import { isFingerprint } from '../site/app/receipts.js';

const LIMITS = [{ windowMs: 10 * 60 * 1000, max: 300 }, { windowMs: 24 * 60 * 60 * 1000, max: 5000 }];

export default async function handler(req, res) {
  const no = (code, error) => res.status(code).json({ ok: false, error });
  for (const [k, v] of [['Cache-Control', 'no-store'], ['Access-Control-Allow-Origin', '*'], ['Access-Control-Allow-Methods', 'POST'], ['Access-Control-Allow-Headers', 'Content-Type']]) res.setHeader?.(k, v);
  if (portalMode() !== 'live') return no(404, 'Receipts are not open yet.');
  if (req.method === 'OPTIONS') return res.status(200).json({ ok: true });
  if (req.method !== 'POST') return no(405, 'Use POST.');
  let d = req.body; try { if (typeof d === 'string') d = JSON.parse(d); } catch { d = null; }
  if (!d || typeof d !== 'object' || Object.keys(d).join() !== 'fingerprint' || !isFingerprint(d.fingerprint)) return no(400, 'Send the fingerprint of one check, and nothing else.');
  const wait = visitorWait(req, Date.now(), 'receipt:', LIMITS);
  if (wait) return tooMany(res, wait, `Please try again in ${waitText(wait)}.`);
  try { return res.status(200).json({ ok: true, ...(await lookUp(defaultDb(), d.fingerprint)) }); } catch (e) { console.error('receipt lookup failed', e.message); return no(503, 'This could not be checked just now. The check itself is still valid.'); }
}
