// The mentor app (docs/PORTAL.md): one home screen with two jobs, CHECK (check.js) and IMPROVE (improve.js). On a preview
// it also shows the maintainers' screens (decide.js), with made-up people and a switch between them, and a sample family
// app (family.js) that stands in for the other end of a check. This file is the home screen, the switch and the router. Apache-2.0.
import * as C from './check.js';
import * as I from './improve.js';
import * as A from './account.js';
import { DEMO, st, save, app, h, icon, plural, view, go, OFFLINE, ROLES, OUTSIDE, PEOPLE, fields, reload, quiet, number } from './core.js';

const F = DEMO ? await import('./family.js') : null, D = DEMO ? await import('./decide.js') : null;
const nav = document.getElementById('tabs'), who = document.getElementById('who');
const DANA = { name: PEOPLE.dana.name, expertise: 'Twelve seasons teaching on snow', evidence: 'https://example.org/public-record', interests: '', credit: true, agree: true, fields: ['skiing-field'] };

// ---------- the switch between made-up people, and the tabs ----------
function chrome(hash) {
  if (DEMO) {
    const outside = st.role === OUTSIDE; document.body.classList.toggle('outside', outside);
    who.hidden = !st.role;
    who.innerHTML = outside ? `<div class="wrap"><p class="oname">Sample Family App</p><p>Not part of First Rungs. It stands in for any app that has built in First Rungs. The learner is made up.</p><button class="linkbtn" type="button" data-act="role" data-role="mentor">Back to the mentor app</button></div>`
      : `<div class="wrap"><p id="who-l">Preview with made-up people. You are:</p><div class="roles" role="group" aria-labelledby="who-l">${Object.entries(ROLES).map(([k, label]) => `<button type="button" data-act="role" data-role="${k}" aria-pressed="${st.role === k}">${label}</button>`).join('')}</div></div>`;
  }
  const mentor = !DEMO || st.role === 'mentor'; nav.hidden = !mentor; if (!mentor) return;
  const n = I.news().length, at = hash.startsWith('#/check') ? '#/check' : hash.startsWith('#/improve') || hash === '#/fields' || hash === '#/about' ? '#/improve' : hash;
  nav.innerHTML = [['#/', 'Home', 'ladder-field'], ['#/check', 'Check', 'mentor-check'], ['#/improve', 'Improve', 'contribute'], ['#/suggestions', 'Suggestions', 'evidence']]
    .map(([href, label, ic]) => `<a href="${href}"${at === href ? ' aria-current="page"' : ''}>${icon(ic)}<span>${label}${href === '#/suggestions' && n ? ` <span class="dot">${n}<span class="vh"> new</span></span>` : ''}</span></a>`).join('');
}

// ---------- home ----------
function welcome() {
  view(`<p class="eyebrow">Preview</p><h1>Try the mentor app</h1><p class="lede">Pick who you are. You can switch at any time, and everyone here is made up.</p>
<div class="jobs">${[['mentor', 'mentor-check', 'Mentor', 'Dana teaches skiing. Check a learner, or improve the ladder.'], ['maintainer', 'evidence', 'Maintainer', 'Robin looks after the Alpine Skiing ladder and decides on suggestions.'], ['lead', 'star', 'Lead', 'You verify reviewers, and decide for fields that have no maintainer yet.']].map(([r, ic, t, s]) => `<button class="job" type="button" data-act="role" data-role="${r}">${icon(ic)}<span><b>${t}</b><small>${s}</small></span></button>`).join('')}</div>
<h2>Where a check starts</h2><p>Parents do not use this app. They ask for a check in their family's own app. This sample one stands in for it.</p><p><button class="btn secondary wide" type="button" data-act="role" data-role="${OUTSIDE}">Open the sample family app</button></p>
<p class="hint">Nothing here is published, emailed or sent to GitHub.</p>`);
}
async function home() {
  C.prune(); const waiting = st.check.work.filter((w) => !w.sent).length, news = I.news(), names = st.profile?.fields?.length ? (await fields()).filter((f) => st.profile.fields.includes(f.id)).map((f) => f.name).join(', ') : '';
  view(`<h1>${st.profile?.name ? `Hello, ${h(st.profile.name.split(' ')[0])}` : 'Mentor app'}</h1><p class="lede">What would you like to do?</p>
${news.length ? `<a class="rowlink new" href="#/suggestions"><span><b>${plural(news.length, 'suggestion has', 'suggestions have')} an answer</b><small>See what happened</small></span>${icon('chevron-right')}</a>` : ''}
<div class="jobs"><a class="job" href="#/check">${icon('mentor-check')}<span><b>Check</b><small>Say "Yes" or "Not yet" to the can-dos a learner is working on.</small><small class="now">${waiting ? `${plural(waiting, 'check')} waiting` : 'No checks waiting'}</small></span></a>
<a class="job" href="#/improve">${icon('contribute')}<span><b>Improve</b><small>Make the ladder in your field better, one card at a time.</small><small class="now">${names ? h(names) : 'Choose your field'}</small></span></a></div>
${DEMO || st.profile ? `<p class="foot"><a href="#/fields">My fields</a> <a href="#/about">My details</a> <a href="#/account">My account</a> <button class="linkbtn" type="button" data-act="reset">${DEMO ? 'Start the demo again' : 'Sign out and clear this browser'}</button></p>` : ''}`);
}

// ---------- router ----------
async function render() {
  const hash = location.hash || '#/';
  quiet(); number();
  try {
    if (hash.startsWith('#join=') && !DEMO) { history.replaceState(history.state, '', location.pathname); nav.hidden = true; return I.joinView(hash.slice(6)); }
    // A request or a result in the link: read it, then take it out of the address bar.
    if (hash.startsWith('#r=')) { history.replaceState(history.state, '', location.pathname); if (DEMO && !st.profile) st.profile = { ...DANA }; const r = await C.openRequest(hash.slice(3)); chrome('#/check'); return r; }
    if (hash.startsWith('#k=') && DEMO) { history.replaceState(history.state, '', location.pathname); const r = await F.receive(hash.slice(3)); chrome('#/'); return r; }
    const [, a = '', b = '', c = '', d = ''] = hash.split('/').map(decodeURIComponent);
    chrome(hash);
    if (DEMO && !st.role) return welcome();
    if (DEMO && st.role === OUTSIDE) return a === 'family' && b === 'ask' ? F.askView(c) : a === 'family' && b === 'result' ? await F.resultView(c) : await F.parentHome();
    if (DEMO && ['maintainer', 'lead'].includes(st.role)) {
      if (a === 's') return await D.suggestion(b);
      if (a === 'ready') return await D.readyView(b);
      if (st.role === 'lead') return a === 'verify' ? await D.verifyView(b, c) : a === 'overview' ? await D.overview() : await D.leadHome();
      return await D.maintainerHome();
    }
    if (a === 'account') return await A.accountView();
    if (a === 'check') return !b ? await C.checkHome() : !c ? await C.checkStart(b) : c === 'review' ? await C.checkReview(b) : c === 'sign-in' ? A.signInView(b) : c === 'done' ? await C.checkDone(b) : d === 'clear' ? await C.checkAsk(b, c) : await C.checkCard(b, c);
    if (a === 'suggestions') { await I.mine(); return chrome(hash); }
    // CHECK asks for an account only when the mentor is ready to sign (account.js). IMPROVE asks at the start.
    if (a === 'about') return I.about();
    if (a === 'improve' || a === 'fields') {
      if (!st.profile?.agree) return I.about();
      if (a === 'fields' || !st.profile.fields?.length || (!DEMO && !st.session)) return await I.fieldsView();
      return b === 'change' ? await I.changeView() : b === 'confirm' ? I.confirmView() : b === 'add' ? await I.addView() : await I.queue();
    }
    return await home();
  } catch (e) { console.error(e); view(OFFLINE); }
}

// ---------- events ----------
const clicks = {
  ...C.clicks, ...A.clicks, ...I.clicks, ...F?.clicks, ...D?.clicks,
  role(t) { st.role = t.dataset.role; if (!st.profile) st.profile = { ...DANA }; if (!st.check.name) st.check.name = PEOPLE.dana.name; save(); return go('#/'); },
  retry() { I.refresh(); reload(); return render(); },
  async reset() { I.reset(); await C.forgetKeys(); return go('#/'); },
};
const forms = { ...C.forms, ...A.forms, ...I.forms, ...D?.forms };
const changes = [I.changes, F?.changes, D?.changes].filter(Boolean);
const guard = (p) => Promise.resolve(p).catch((e) => { console.error(e); view(OFFLINE); });
document.addEventListener('click', (ev) => { const t = ev.target.closest('[data-act]'); if (t && clicks[t.dataset.act]) guard((async () => clicks[t.dataset.act](t))()); });
app.addEventListener('input', (ev) => I.inputs[ev.target.dataset.act]?.(ev.target));
app.addEventListener('change', (ev) => { for (const c of changes) if (ev.target.name && c[ev.target.name]) guard((async () => c[ev.target.name](ev.target))()); });
app.addEventListener('submit', (ev) => { ev.preventDefault(); const f = ev.target, d = new FormData(f, ev.submitter); guard((async () => forms[f.dataset.form]?.(f, (k) => String(d.get(k) || '').trim(), d, ev.submitter))()); });
addEventListener('hashchange', render);
addEventListener('online', () => A.sendClaims()); A.sendClaims();
render();
