// Vercel serverless function: stores one anonymous parent-questionnaire response for research,
// sent only when the parent ticked "Share these answers" on /questionnaire/.
// The record holds the questionnaire version, an age band, one number per question and the
// categories ticked, and nothing else: api checks it against validResearchRecord() and refuses
// any other key or value. Stored as one JSON file in a private repository, under the month it
// arrived (no day, no time, no IP address). Privacy notice: /privacy/#questionnaire.
// Env: GITHUB_TOKEN (contents: write on RESEARCH_REPO), RESEARCH_REPO (default First-Rungs/intake),
// RESEARCH_PATH (default research/questionnaire). Apache-2.0.
import { randomBytes } from 'node:crypto';
import { validResearchRecord } from '../site/public/js/questionnaire-core.js';
import { visitorWait, tooMany, waitText } from './_guard.js';

const REPO = () => process.env.RESEARCH_REPO || 'First-Rungs/intake';
const BASE = () => (process.env.RESEARCH_PATH || 'research/questionnaire').replace(/^\/+|\/+$/g, '');

export const month = (now = new Date()) => `${now.getUTCFullYear()}-${String(now.getUTCMonth() + 1).padStart(2, '0')}`;

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Use POST.' });
  if (!process.env.GITHUB_TOKEN) return res.status(503).json({ ok: false, error: 'Research storage is not switched on yet.' });
  let d = req.body;
  try { if (typeof d === 'string') d = JSON.parse(d); } catch { return res.status(400).json({ ok: false, error: 'Bad request.' }); }
  if (JSON.stringify(d ?? '').length > 4000) return res.status(413).json({ ok: false, error: 'Too long.' });
  if (!validResearchRecord(d)) return res.status(400).json({ ok: false, error: 'Bad request.' });

  const wait = visitorWait(req);
  if (wait) return tooMany(res, wait, `Too many responses from here. Please try again in ${waitText(wait)}.`);

  const m = month();
  const record = { v: d.v, month: m, age: d.age, answers: d.answers, families: d.families };
  const file = `${BASE()}/${d.v}/${m}/${randomBytes(9).toString('base64url')}.json`;
  try {
    const r = await fetch(`https://api.github.com/repos/${REPO()}/contents/${file}`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${process.env.GITHUB_TOKEN}`, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', 'Content-Type': 'application/json', 'User-Agent': 'firstrungs.org' },
      body: JSON.stringify({ message: `Research response (${d.v}, ${m})`, content: Buffer.from(`${JSON.stringify(record)}\n`).toString('base64') }),
    });
    if (!r.ok) throw new Error(`GitHub ${r.status}`);
  } catch (e) {
    console.error('research save failed', e.message);
    return res.status(502).json({ ok: false, error: 'Not saved just now.' });
  }
  return res.status(200).json({ ok: true });
}
