// A mentor's account (docs/PORTAL.md, "Accounts and receipts"): asked for once, when they are ready to sign, with their
// answers already saved on the phone. First Rungs then keeps a receipt for each check they sign. The rules are in
// receipts.js. On a preview the ledger is made up and stays in this browser. Live, api/portal.js keeps it in the private
// database (api/_accounts.js), which is switched off and not created yet. Apache-2.0.
import * as L from './receipts.js';
import { keyFor } from './check.js';
import { DEMO, PEOPLE, st, save, h, view, go, swap, flash, fail, plural, dayYear, api } from './core.js';

const ME = 'dana', today = () => new Date().toISOString().slice(0, 10);
export const ledger = () => (st.ledger ||= L.emptyLedger());
export const account = () => (DEMO ? st.ledger?.accounts[ME] || null : st.session ? st.profile : null);
const NOT_VETTED = 'An account shows that you control an email address. It does not mean that First Rungs has checked your skill or your background.';
const KEEPS = `<ul class="plain"><li><b>About you:</b> your name, your email, and the details you choose to add.</li><li><b>About a check you sign:</b> your account, the day, and a fingerprint. A fingerprint is a code made from the check. Nobody can turn it back into the check.</li><li><b>Never:</b> the learner's nickname, your answers, your notes, the ladder, or the family's app.</li></ul>`;

export function signInView(id) {
  if (account()) return swap(`#/check/${encodeURIComponent(id)}/review`);
  view(`<p class="eyebrow">Before you sign</p><h1>Sign in with your email</h1><p class="lede">Your answers are saved on this phone. Your account keeps your history as a mentor, even when you change phones.</p>
<form class="pform" data-form="sign-in" data-id="${h(id)}"><label for="ac-n">Your name</label><input id="ac-n" name="name" maxlength="60" required autocomplete="name" value="${h(DEMO ? PEOPLE.dana.name : st.check.name)}">
<label for="ac-e">Your email</label><p class="hint" id="ac-h">We send a code and a link. There is no password. Your email is never published or shown to a family.</p><input id="ac-e" name="email" type="email" maxlength="200" required autocomplete="email" aria-describedby="ac-h"${DEMO ? ' value="dana@example.org"' : ''}>
<p class="perr" id="err" role="alert"></p><p><button class="btn primary wide" type="submit">Email me a code</button></p></form>
<h2>What First Rungs keeps</h2>${KEEPS}<p class="hint">${NOT_VETTED}</p>`);
}
function sentView(id, who) {
  view(`<h1>Check your email</h1><p class="lede">Open the link in it on this phone. Your answers are waiting.</p><p class="pnote"><b>Preview.</b> No email was sent.</p>
<form class="pform" data-form="open-link" data-id="${h(id)}" data-name="${h(who.name)}" data-email="${h(who.email)}"><label class="tick"><input type="checkbox" name="adult" required><span>I asked for this link, and I am 18 or older.</span></label><p><button class="btn primary wide" type="submit">Act as if I opened the link</button></p></form>`);
}

// Live, after the email was sent: the code is typed here, where the answers are. The link in the email works too.
export function codeView(signin, back = '') {
  view(`<h1>Check your email</h1><p class="lede">Type the six-digit code we sent. It works for 15 minutes.</p>
<form class="pform" data-form="code" data-signin="${h(signin)}" data-back="${h(back)}"><label for="ac-c">Code</label><input id="ac-c" name="code" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9 ]{6,7}" maxlength="7" required>
<label class="tick"><input type="checkbox" name="adult" required><span>I asked for this code, and I am 18 or older.</span></label><p class="perr" id="err" role="alert"></p><p><button class="btn primary wide" type="submit">Sign in</button></p></form>
<p class="hint">No email? Look in your spam folder, or go back and check the address.</p>`);
}
// Signed in, by code or by link. Details typed on this phone before signing in are saved to the account only now, because
// a link or code that anyone could have asked for never rewrites an account by itself.
export async function signedIn(j) {
  const typed = st.profile; st.session = j.session; st.profile = { ...typed, ...j.profile };
  if (typed?.agree && typed.fields?.length && !j.profile.agree) { try { st.profile = { ...st.profile, ...(await api({ action: 'profile', profile: typed })).profile }; } catch { st.profile = { ...st.profile, ...typed }; } }
  save(); sendClaims();
}

// Called straight after signing. The check is signed whether or not this works, so a mentor without a signal can still finish.
export async function keepReceipt(w) {
  const mine = await keyFor('portal-mentor'), claim = await L.makeClaim(w.record, mine);
  if (DEMO) { L.addKey(ledger(), ME, mine.jwk); const out = await L.addReceipt(ledger(), ME, claim, today()); if (out.ok) w.receipt = { f: claim.fingerprint, on: out.receipt.on }; return save(); }
  w.receipt = { f: claim.fingerprint }; st.claims.push(claim); save(); sendClaims();
}
// Live: claims wait on the phone until First Rungs has answered for them. A claim says nothing about the learner.
let sending = null;
export function sendClaims() {
  if (DEMO || !st.session || !st.claims.length) return null;
  return (sending ||= (async () => {
    for (const claim of [...st.claims]) {
      let on = null;
      try { on = (await api({ action: 'receipt', claim })).on; } catch (e) { if (!e.why || e.why === 'too-many') break; } // no signal, signed out or over the day's limit: keep it for later
      st.claims = st.claims.filter((c) => c !== claim);
      const w = st.check.work.find((x) => x.receipt?.f === claim.fingerprint); if (w) { if (on) w.receipt.on = on; else delete w.receipt; }
      save();
    }
  })().finally(() => { sending = null; }));
}
export const receiptNote = (w) => {
  if (!w.receipt?.f) return '';
  return `<details class="own"><summary>First Rungs ${w.receipt.on ? 'kept' : 'keeps'} a receipt</summary><p>It holds your account, the day${w.receipt.on ? ` (${h(dayYear(w.receipt.on))})` : ''} and the code <b>${h(L.shortCode(w.receipt.f))}</b>. It holds nothing about the learner.${w.receipt.on ? '' : ' It is sent when your phone is online.'} The family's app can use it to confirm that you signed this check.</p><p><a href="#/account">My account</a></p></details>`;
};

export async function accountView() {
  if (!account()) return view(`<h1>My account</h1><p class="lede">${DEMO ? 'You do not have an account yet. You make one' : 'You are not signed in. You sign in'} the first time you sign a check.</p><p><a class="btn primary" href="#/check">Go to Check</a></p>`);
  await sendClaims();
  const { account: a, receipts: rs } = DEMO ? { account: account(), receipts: L.receiptsOf(ledger(), ME) } : await api({ action: 'account' });
  view(`<h1>My account</h1><p class="lede">${h(a.name)}<br><span class="hint">${h(a.email)} · since ${h(dayYear(a.since))}</span></p><p class="hint">${NOT_VETTED}</p>
<h2>Checks I signed: ${rs.length}</h2><p class="hint">Only you see this list. The checks themselves are in each family's app.</p>
${rs.length ? `<ul class="plist">${rs.map((r) => `<li class="revcard"><p><b>${h(dayYear(r.on))}</b><br><span class="hint">Code ${h(L.shortCode(r.fingerprint))}</span></p>${r.withdrawn_on ? `<p>You withdrew this check on ${h(dayYear(r.withdrawn_on))}.</p>` : `<p><button class="btn secondary sm" type="button" data-act="withdraw-receipt" data-f="${h(r.fingerprint)}">Withdraw this check<span class="vh">: ${h(L.shortCode(r.fingerprint))}</span></button></p>`}</li>`).join('')}</ul><p class="hint">Withdraw a check if you signed it by mistake. The receipt stays, marked as withdrawn, and the family's app can see that.</p>` : '<p>None yet.</p>'}
<h2>What First Rungs keeps</h2>${KEEPS}
<details class="own"><summary>Close my account</summary><p>Your name, email and details are deleted. ${!rs.length ? '' : L.KEEP_RECEIPTS ? `Your receipts stay without your name, so that families can still confirm that a mentor signed.` : 'Your receipts are deleted too, so families can no longer confirm your checks with First Rungs.'}</p><p><button class="btn secondary" type="button" data-act="close-account">Close my account</button></p></details>`);
}

// ---------- the family's side: what an app hears when it asks First Rungs about a check it holds ----------
export const ask = async (record) => L.lookUp(ledger(), await L.fingerprintOf(record));

export const forms = {
  async 'sign-in'(f, v, d, button) {
    if (DEMO) return sentView(f.dataset.id, { name: v('name'), email: v('email') });
    if (button) button.disabled = true;
    try { const j = await api({ action: 'join', email: v('email'), signing: true, profile: { name: v('name') } }); return codeView(j.signin, `#/check/${encodeURIComponent(f.dataset.id)}/review`); } catch (e) { if (button) button.disabled = false; return fail(e.message); }
  },
  async code(f, v, d) {
    try { await signedIn(await api({ action: 'open', signin: f.dataset.signin, code: v('code'), adult: d.has('adult') })); } catch (e) { return fail(e.message); }
    flash('You are signed in.'); return go(f.dataset.back || '#/improve');
  },
  async 'open-link'(f, v, d) {
    const out = L.openAccount(ledger(), { id: ME, name: f.dataset.name, email: f.dataset.email, adult: d.has('adult') }, today()); if (!out.ok) return fail('An account is for adults, 18 or older.');
    L.addKey(ledger(), ME, (await keyFor('portal-mentor')).jwk); save(); flash('You are signed in.'); return go(`#/check/${encodeURIComponent(f.dataset.id)}/review`);
  },
};
export const clicks = {
  async 'withdraw-receipt'(t) { if (DEMO) L.withdraw(ledger(), ME, t.dataset.f, today()); else await api({ action: 'withdraw', fingerprint: t.dataset.f }); save(); flash('Withdrawn. The family\'s app can see that.'); return accountView(); },
  async 'close-account'() { if (DEMO) L.closeAccount(ledger(), ME); else { await api({ action: 'close' }); st.session = null; st.profile = null; st.claims = []; } for (const w of st.check.work) delete w.receipt; save(); flash('Your account is closed.'); return go('#/'); },
};
