// Vercel serverless function: the $1 payment that unlocks the eleven-page questionnaire report.
// GET              → { enabled }: whether payment is switched on (STRIPE_SECRET_KEY is set).
// POST             → { url }: a new Stripe Checkout Session for $1; the browser goes there.
// GET ?session_id= → { paid }: whether that Checkout Session was paid, checked with Stripe.
// Nothing about the child or the questionnaire is sent to Stripe or stored here. Stripe collects
// the payer's email and card on its own page. Env: STRIPE_SECRET_KEY, SITE_URL (default
// https://firstrungs.org). Apache-2.0.
import { visitorWait, tooMany, waitText } from './_guard.js';

const SITE = () => (process.env.SITE_URL || 'https://firstrungs.org').replace(/\/+$/, '');
export const SESSION_ID = /^cs_(test|live)_[A-Za-z0-9]{10,200}$/;

async function stripe(method, path, form) {
  const r = await fetch(`https://api.stripe.com/v1/${path}`, {
    method,
    headers: { Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`, 'Content-Type': 'application/x-www-form-urlencoded' },
    body: form ? new URLSearchParams(form).toString() : undefined,
  });
  if (!r.ok) throw new Error(`Stripe ${r.status}`);
  return r.json();
}

export default async function handler(req, res) {
  const enabled = Boolean(process.env.STRIPE_SECRET_KEY);
  const q = req.query || {};
  if (req.method === 'GET' && !q.session_id) return res.status(200).json({ enabled });
  if (!enabled) return res.status(503).json({ ok: false, error: 'Payment is not switched on yet.' });

  if (req.method === 'GET') {
    const id = String(q.session_id);
    if (!SESSION_ID.test(id)) return res.status(400).json({ ok: false, error: 'Bad request.' });
    try {
      const s = await stripe('GET', `checkout/sessions/${id}`);
      return res.status(200).json({ ok: true, paid: s.payment_status === 'paid' });
    } catch (e) {
      console.error(e.message);
      return res.status(502).json({ ok: false, error: 'Could not check the payment just now.' });
    }
  }
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Use GET or POST.' });
  const wait = visitorWait(req);
  if (wait) return tooMany(res, wait, `Please try again in ${waitText(wait)}.`);
  try {
    const s = await stripe('POST', 'checkout/sessions', {
      mode: 'payment',
      'line_items[0][quantity]': '1',
      'line_items[0][price_data][currency]': 'usd',
      'line_items[0][price_data][unit_amount]': '100',
      'line_items[0][price_data][product_data][name]': 'First Rungs eleven-page field report',
      'line_items[0][price_data][product_data][description]': 'Ten fields to explore, with the first rungs and careers for each.',
      success_url: `${SITE()}/questionnaire/?paid={CHECKOUT_SESSION_ID}`,
      cancel_url: `${SITE()}/questionnaire/?cancelled=1`,
      submit_type: 'pay',
    });
    return res.status(200).json({ ok: true, url: s.url });
  } catch (e) {
    console.error(e.message);
    return res.status(502).json({ ok: false, error: 'Payment could not start just now.' });
  }
}
