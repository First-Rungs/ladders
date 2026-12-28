// A mentor's account (docs/PORTAL.md, "Accounts and receipts"): asked for once, when they are ready to sign, with their
// answers already saved on the phone. First Rungs then keeps a receipt for each check they sign. The rules are in
// receipts.js. On a preview the ledger is made up and stays in this browser; no server keeps one yet. Apache-2.0.
import * as L from './receipts.js';
import { keyFor } from './check.js';
import { DEMO, PEOPLE, st, save, h, view, go, swap, flash, fail, plural, dayYear } from './core.js';

const ME = 'dana', today = () => new Date().toISOString().slice(0, 10);
export const ledger = () => (st.ledger ||= L.emptyLedger());
export const account = () => (DEMO ? st.ledger?.accounts[ME] || null : st.session ? st.profile : null);
const NOT_VETTED = 'An account shows that you control an email address. It does not mean that First Rungs has checked your skill or your background.';
const KEEPS = `<ul class="plain"><li><b>About you:</b> your name, your email, and the details you choose to add.</li><li><b>About a check you sign:</b> your account, the day, and a fingerprint. A fingerprint is a code made from the check. Nobody can turn it back into the check.</li><li><b>Never:</b> the learner's nickname, your answers, your notes, the ladder, or the family's app.</li></ul>`;

export function signInView(id) {
  if (account()) return swap(`#/check/${encodeURIComponent(id)}/review`);
  view(`<p class="eyebrow">Before you sign</p><h1>Sign in with your email</h1><p class="lede">Your answers are saved on this phone. Your account keeps your history as a mentor, even when you change phones.</p>
<form class="pform" data-form="sign-in" data-id="${h(id)}"><label for="ac-n">Your name</label><input id="ac-n" name="name" maxlength="60" required autocomplete="name" value="${h(DEMO ? PEOPLE.dana.name : st.check.name)}">
<label for="ac-e">Your email</label><p class="hint" id="ac-h">We send one sign-in link. There is no password. Your email is never published or shown to a family.</p><input id="ac-e" name="email" type="email" maxlength="200" required autocomplete="email" aria-describedby="ac-h"${DEMO ? ' value="dana@example.org"' : ''}>
<p class="perr" id="err" role="alert"></p><p><button class="btn primary wide" type="submit">Email me a link</button></p></form>
<h2>What First Rungs keeps</h2>${KEEPS}<p class="hint">${NOT_VETTED}</p>`);
}
function sentView(id, who) {
  view(`<h1>Check your email</h1><p class="lede">Open the link in it on this phone. Your answers are waiting.</p><p class="pnote"><b>Preview.</b> No email was sent.</p>
<form class="pform" data-form="open-link" data-id="${h(id)}" data-name="${h(who.name)}" data-email="${h(who.email)}"><label class="tick"><input type="checkbox" name="adult" required><span>I asked for this link, and I am 18 or older.</span></label><p><button class="btn primary wide" type="submit">Act as if I opened the link</button></p></form>`);
}

// Called straight after signing. The check is signed whether or not this works, so a mentor without a signal can still finish.
export async function keepReceipt(w) {
  if (!DEMO) return; // no server keeps a ledger yet (docs/PORTAL-GAPS.md)
  const mine = await keyFor('portal-mentor'); L.addKey(ledger(), ME, mine.jwk);
  const out = await L.addReceipt(ledger(), ME, await L.makeClaim(w.record, mine), today());
  if (out.ok) w.receipt = await L.fingerprintOf(w.record);
  save();
}
export const receiptNote = (w) => {
  const r = w.receipt && ledger().receipts[w.receipt]; if (!r) return '';
  return `<details class="own"><summary>First Rungs kept a receipt</summary><p>It holds your account, the day (${h(dayYear(r.on))}) and the code <b>${h(L.shortCode(w.receipt))}</b>. It holds nothing about the learner. The family's app can use it to confirm that you signed this check.</p><p><a href="#/account">My account</a></p></details>`;
};

export function accountView() {
  const a = account(); if (!DEMO || !a) return view(`<h1>My account</h1><p class="lede">${a ? 'You are signed in.' : 'You do not have an account yet. You make one the first time you sign a check.'}</p><p><a class="btn primary" href="#/check">Go to Check</a></p>`);
  const rs = L.receiptsOf(ledger(), ME);
  view(`<h1>My account</h1><p class="lede">${h(a.name)}<br><span class="hint">${h(a.email)} · since ${h(dayYear(a.since))}</span></p><p class="hint">${NOT_VETTED}</p>
<h2>Checks I signed: ${rs.length}</h2><p class="hint">Only you see this list. The checks themselves are in each family's app.</p>
${rs.length ? `<ul class="plist">${rs.map((r) => `<li class="revcard"><p><b>${h(dayYear(r.on))}</b><br><span class="hint">Code ${h(L.shortCode(r.fingerprint))}</span></p>${r.withdrawn_on ? `<p>You withdrew this check on ${h(dayYear(r.withdrawn_on))}.</p>` : `<p><button class="btn secondary sm" type="button" data-act="withdraw-receipt" data-f="${h(r.fingerprint)}">Withdraw this check<span class="vh">: ${h(L.shortCode(r.fingerprint))}</span></button></p>`}</li>`).join('')}</ul><p class="hint">Withdraw a check if you signed it by mistake. The receipt stays, marked as withdrawn, and the family's app can see that.</p>` : '<p>None yet.</p>'}
<h2>What First Rungs keeps</h2>${KEEPS}
<details class="own"><summary>Close my account</summary><p>Your name, email and details are deleted. ${rs.length ? `The ${plural(rs.length, 'receipt')} you have stay without your name, so that families can still confirm that a mentor signed.` : ''}</p><p><button class="btn secondary" type="button" data-act="close-account">Close my account</button></p></details>`);
}

// ---------- the family's side: what an app hears when it asks First Rungs about a check it holds ----------
export const ask = async (record) => L.lookUp(ledger(), await L.fingerprintOf(record));

export const forms = {
  'sign-in'(f, v) {
    if (DEMO) return sentView(f.dataset.id, { name: v('name'), email: v('email') });
    st.profile = { ...st.profile, name: v('name'), email: v('email') }; save(); return go('#/about');
  },
  async 'open-link'(f, v, d) {
    const out = L.openAccount(ledger(), { id: ME, name: f.dataset.name, email: f.dataset.email, adult: d.has('adult') }, today()); if (!out.ok) return fail('An account is for adults, 18 or older.');
    L.addKey(ledger(), ME, (await keyFor('portal-mentor')).jwk); save(); flash('You are signed in.'); return go(`#/check/${encodeURIComponent(f.dataset.id)}/review`);
  },
};
export const clicks = {
  'withdraw-receipt'(t) { L.withdraw(ledger(), ME, t.dataset.f, today()); save(); flash('Withdrawn. The family\'s app can see that.'); return accountView(); },
  'close-account'() { L.closeAccount(ledger(), ME); for (const w of st.check.work) delete w.receipt; save(); flash('Your account is closed.'); return go('#/'); },
};
