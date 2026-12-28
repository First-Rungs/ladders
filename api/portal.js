// Vercel function behind the review portal (docs/PORTAL.md). POST JSON { action, ... }:
//   answers  { answers: [...], elapsedSeconds, session | demo }  → checks each answer and keeps or files it
//   suggest  { kind, ladder, id, note, session | demo }          → a sentence as a proposed edit, before → after
//   missing  { ladder, add, note, session | demo }                → checks a suggestion for something not on the ladder yet
//   prepare  { ladder, proposals }  (demo only)                   → the pull request the accepted changes would make; opens nothing
//   people, verify                  (live, Lead Maintainer only)  → who is waiting to be verified, and marking one person verified in one field
//   join     { email, profile, signing }           (live only) → emails a sign-in link and a code
//   open     { token | signin + code, adult }      (live only) → a session
//   profile  { profile, session }                  (live only) → saves a person's own details
//   account  { session }                           (live only) → the account and its receipts
//   receipt  { claim, session }                    (live only) → keeps a receipt for a signed check
//   withdraw { fingerprint, session }              (live only) → marks a check as withdrawn
//   close    { session }                           (live only) → closes the account
// On anything but production this is a demo: nothing is emailed and nothing reaches GitHub. In production it
// answers only when it is switched on (portalMode in api/_portal.js). Apache-2.0.
import { portalMode, findCard, checkAnswer, checkMissing, levelFor, suggestEdit, demoStore, fileLive } from './_portal.js';
import { prepareChange } from './_portal-change.js';
import { checkProfile, startSignIn, finishSignIn, personOf, saveProfile, isLead, waitingToVerify, setVerified, addReceipt, accountOf, withdraw, closeAccount } from './_accounts.js';
import { defaultDb } from './_accounts-db.js';
import { sendPortalLink } from './_thanks.js';
import { visitorWait, tooMany, waitText } from './_guard.js';
import { LEVELS, MAX_NOTE } from '../site/portal/rules.js';

const MAX_BYTES = 60000;
const MAX_ANSWERS = 40;
const MIN10 = 10 * 60 * 1000, DAY = 24 * 60 * 60 * 1000;
// Per visitor (api/_guard.js). A demo answer is sent card by card and goes nowhere; live sending is limited again by the review form's own guard.
const LIMITS = {
  answers: [{ windowMs: MIN10, max: 300 }, { windowMs: DAY, max: 2000 }],
  suggest: [{ windowMs: MIN10, max: 20 }, { windowMs: DAY, max: 100 }],
  missing: [{ windowMs: MIN10, max: 60 }, { windowMs: DAY, max: 300 }],
  prepare: [{ windowMs: MIN10, max: 120 }, { windowMs: DAY, max: 1000 }],
  people: [{ windowMs: MIN10, max: 60 }, { windowMs: DAY, max: 500 }],
  verify: [{ windowMs: MIN10, max: 60 }, { windowMs: DAY, max: 500 }],
  join: [{ windowMs: MIN10, max: 5 }, { windowMs: DAY, max: 10 }],
  open: [{ windowMs: MIN10, max: 10 }, { windowMs: DAY, max: 50 }],
  profile: [{ windowMs: MIN10, max: 20 }, { windowMs: DAY, max: 100 }],
  account: [{ windowMs: MIN10, max: 60 }, { windowMs: DAY, max: 500 }],
  receipt: [{ windowMs: MIN10, max: 60 }, { windowMs: DAY, max: 300 }],
  withdraw: [{ windowMs: MIN10, max: 60 }, { windowMs: DAY, max: 300 }],
  close: [{ windowMs: MIN10, max: 5 }, { windowMs: DAY, max: 10 }],
};
const ANSWER_MS = 1500; // "check your email" takes the same time whether or not a link was sent

export default async function handler(req, res) {
  const mode = portalMode();
  const no = (code, error) => res.status(code).json({ ok: false, error });
  if (typeof res.setHeader === 'function') res.setHeader('Cache-Control', 'no-store');
  if (mode === 'off') return no(404, 'The review portal is not open.');
  if (req.method !== 'POST') return no(405, 'Use POST.');
  let d = req.body;
  try { if (typeof d === 'string') d = JSON.parse(d); } catch { return no(400, 'Bad request.'); }
  if (!d || typeof d !== 'object' || !Object.hasOwn(LIMITS, String(d.action))) return no(400, 'Bad request.');
  if (Buffer.byteLength(JSON.stringify(d)) > MAX_BYTES) return no(413, 'That is too much to send in one go.');
  const wait = visitorWait(req, Date.now(), `portal-${d.action}:`, LIMITS[d.action]);
  if (wait) return tooMany(res, wait, `Your answers are saved in this browser. Please try again in ${waitText(wait)}.`);

  try {
    if (d.action === 'join' || d.action === 'open') {
      if (mode !== 'live') return no(400, 'This preview uses the demo sign-in.');
      if (d.action === 'open') { const r = await finishSignIn(defaultDb(), { token: d.token, signin: d.signin, code: d.code }, { adult: d.adult === true }); return r.session ? res.status(200).json({ ok: true, session: r.session, profile: r.profile }) : no(400, r.error); }
      const { profile, error } = checkProfile(d.profile, { signing: d.signing === true });
      if (error) return no(400, error);
      const started = Date.now();
      const { id, mail } = await startSignIn(defaultDb(), String(d.email || '').slice(0, 200), profile);
      if (mail) await sendPortalLink(mail);
      await new Promise((ok) => setTimeout(ok, Math.max(0, ANSWER_MS - (Date.now() - started))));
      return res.status(200).json({ ok: true, signin: id });
    }

    // Who is asking. The demo takes the level from the page because nothing it does counts; live takes it only from the record.
    let person = null, levelOf;
    if (mode === 'live') {
      person = await personOf(defaultDb(), d.session);
      if (!person) return no(401, 'Please sign in again.');
      levelOf = (ladder) => levelFor(person, ladder);
    } else levelOf = () => (LEVELS.includes(d.demo?.level) ? d.demo.level : 'contributor');

    // A person's own account and receipts. The preview keeps its made-up ones in the browser.
    if (['profile', 'account', 'receipt', 'withdraw', 'close'].includes(d.action)) {
      if (mode !== 'live') return no(400, 'This preview keeps its made-up account in the browser.');
      const db = defaultDb();
      if (d.action === 'account') return res.status(200).json({ ok: true, ...(await accountOf(db, person)) });
      if (d.action === 'withdraw') return (await withdraw(db, person, d.fingerprint)) ? res.status(200).json({ ok: true }) : no(400, 'That check is not in your account.');
      if (d.action === 'close') return (await closeAccount(db, person)) ? res.status(200).json({ ok: true }) : no(400, 'That account is already closed.');
      if (d.action === 'receipt') { const r = await addReceipt(db, person, d.claim); return r.error ? res.status(400).json({ ok: false, why: r.error, error: 'No receipt was kept for this check.' }) : res.status(200).json({ ok: true, on: r.on }); }
      const { profile, error } = checkProfile(d.profile); if (error) return no(400, error);
      return res.status(200).json({ ok: true, profile: await saveProfile(db, person, profile) });
    }

    // Marking a person as verified: the Lead Maintainer only, in live mode only. The demo keeps its made-up people on the page.
    if (d.action === 'people' || d.action === 'verify') {
      if (mode !== 'live') return no(400, 'This preview uses made-up people.');
      if (!isLead(person)) return no(403, 'Only the Lead Maintainer can do this.');
      if (d.action === 'people') return res.status(200).json({ ok: true, people: await waitingToVerify(defaultDb()) });
      const { error } = await setVerified(defaultDb(), { id: String(d.id), field: String(d.field), verified: d.verified === true, looked: d.looked === true, by: person.id });
      return error ? no(400, error) : res.status(200).json({ ok: true });
    }
    if (d.action === 'prepare') {
      if (mode !== 'demo') return no(404, 'Preparing a change is not open yet.');
      const some = (x) => (Array.isArray(x) ? x.slice(0, MAX_ANSWERS).filter((p) => p && typeof p === 'object') : []);
      const out = prepareChange(String(d.ladder), some(d.proposals), { base: some(d.base) });
      return out.error ? no(400, out.error) : res.status(200).json({ ok: true, ...out, files: out.files.map(({ before, after, ...f }) => ({ ...f, lines: f.lines.slice(0, 60), more: Math.max(0, f.lines.length - 60) })) });
    }
    if (d.action === 'missing') {
      const r = checkMissing(d, { levelOf });
      if (!r.ok) return no(400, r.error || 'Bad request.');
      if (mode !== 'demo') return no(404, 'Suggesting a missing item is not open yet.');
      demoStore.add(r.record);
      return res.status(200).json({ ok: true, record: r.record });
    }
    if (d.action === 'suggest') {
      const card = findCard({ kind: d.kind, ladder: String(d.ladder), id: String(d.id) }, mode);
      const note = typeof d.note === 'string' ? d.note.trim().slice(0, MAX_NOTE) : '';
      if (!card || !note) return no(400, 'Bad request.');
      return res.status(200).json({ ok: true, ...(await suggestEdit(card, note)) });
    }

    const raw = Array.isArray(d.answers) ? d.answers.slice(0, MAX_ANSWERS) : [];
    if (!raw.length || new Set(raw.map((a) => a?.ladder)).size !== 1) return no(400, 'Send one to forty answers about one ladder.');
    const checked = await Promise.all(raw.map((a) => checkAnswer(a, { mode, levelOf })));
    const good = checked.filter((x) => x.ok);
    let filed = good, error = '';
    if (mode === 'demo') for (const x of good) demoStore.add(x.record);
    else ({ filed, error = '' } = await fileLive(good, person, { req, elapsedSeconds: Number(d.elapsedSeconds) || 0, mode }));
    return res.status(200).json({
      ok: !error, mode, ...(error ? { error } : {}),
      results: checked.map((x) => (x.ok ? { ok: filed.includes(x), outcome: x.record.outcome, why: x.record.reason || null, version: x.record.version } : { ok: false, reason: x.reason, error: x.error || null })),
    });
  } catch (e) {
    console.error('portal failed', e.message);
    return no(503, 'This could not be done just now. Your answers are saved in this browser.');
  }
}
