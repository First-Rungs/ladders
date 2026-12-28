// The parent questionnaire (/questionnaire/), its method page (/questionnaire/method/) and the
// privacy notice (/privacy/). Questions and scoring live in site/public/js/questionnaire-core.js,
// shared with the browser, api/research.js and the tests; the page logic is
// site/public/js/questionnaire.js and the PDF reports site/public/js/report-pdf.js.
// Method and sources: docs/QUESTIONNAIRE.md. Apache-2.0.
import { words, RECEIPT } from './accounts.mjs';
import { KEEP_RECEIPTS } from './app/receipts.js';
import { privacyForms } from './credit.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import {
  VERSION, TYPES, AGE_BANDS, SCALE, TEEN_SCALE, TEEN_AGE_BANDS, INTEREST_ITEMS, STRENGTH_ITEMS, FAMILIES, relatedMap,
} from './public/js/questionnaire-core.js';

// RFC 4180-ish: quoted fields with doubled quotes, no newlines inside fields.
export const parseCsv = (text) => {
  const [head, ...rows] = String(text).trim().split('\n').map((line) => [...line.matchAll(/(?:^|,)(?:"((?:[^"]|"")*)"|([^,]*))/g)].map((m) => (m[1] !== undefined ? m[1].replace(/""/g, '"') : m[2])));
  return rows.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i] ?? ''])));
};

// Per-career facts for the field pages (catalog/career-data.csv, built by tools/career-data.mjs from
// BLS and O*NET files; every number carries its source and year). Empty until that file exists.
export function loadCareerData(root) {
  const f = path.join(root, 'catalog', 'career-data.csv');
  const t = path.join(root, 'catalog', 'career-traits.csv');
  // Work Styles per career (tools/who-masters.mjs, O*NET Work Styles, CC BY 4.0), most important first.
  const traits = fs.existsSync(t) ? Object.fromEntries(parseCsv(fs.readFileSync(t, 'utf8')).map((r) => [r.onet_soc, r.styles ? r.styles.split(';').map((x) => x.trim()).filter(Boolean) : []])) : {};
  const num = (v) => (v === '' || v === undefined ? null : Number(v));
  const data = !fs.existsSync(f) ? {} : Object.fromEntries(parseCsv(fs.readFileSync(f, 'utf8')).map((r) => [r.onet_soc, {
    zone: num(r.job_zone), zoneNote: r.zone_note, education: r.education, experience: r.experience, training: r.training,
    pay: r.wage_median ? { p10: num(r.wage_p10), median: num(r.wage_median), p90: num(r.wage_p90), year: r.wage_year, hourly: r.wage_hourly === 'y' } : null,
    outlook: r.outlook_pct !== '' && r.outlook_pct !== undefined ? { pct: num(r.outlook_pct), period: r.outlook_period, openings: num(r.openings) } : null,
    values: r.values ? r.values.split(';') : [],
  }]));
  for (const [code, styles] of Object.entries(traits)) data[code] = { ...(data[code] || {}), styles };
  // Automation exposure band per career (tools/automation-exposure.mjs; method in docs/AUTOMATION-EXPOSURE.md).
  const a = path.join(root, 'catalog', 'automation-exposure.csv');
  if (fs.existsSync(a)) for (const r of parseCsv(fs.readFileSync(a, 'utf8'))) if (['higher', 'some', 'lower', 'unrated'].includes(r.overall_band)) data[r.onet_soc] = { ...(data[r.onet_soc] || {}), automation: r.overall_band };
  return data;
}

export function loadFieldInterests(root) {
  const careers = Object.fromEntries(parseCsv(fs.readFileSync(path.join(root, 'catalog', 'careers.csv'), 'utf8')).map((r) => [r.onet_soc, r.title]));
  // Six-score interest profile per field from O*NET (tools/field-riasec.mjs, catalog/field-riasec.csv).
  const riasec = Object.fromEntries(parseCsv(fs.readFileSync(path.join(root, 'catalog', 'field-riasec.csv'), 'utf8'))
    .map((r) => [r.id, Object.fromEntries(['R', 'I', 'A', 'S', 'E', 'C'].map((k) => [k, Number(r[k])]))]));
  const rows = parseCsv(fs.readFileSync(path.join(root, 'catalog', 'field-interests.csv'), 'utf8'))
    .map((r) => ({ ...r, riasec: riasec[r.id] || null }));
  return { careers, rows };
}

const PER_STEP = 6;
const steps = () => {
  const s = [];
  for (let i = 0; i < INTEREST_ITEMS.length; i += PER_STEP) s.push({ kind: 'interest', items: INTEREST_ITEMS.slice(i, i + PER_STEP) });
  s.push({ kind: 'strength', items: STRENGTH_ITEMS });
  return s;
};
export const STEP_COUNT = 2 + steps().length; // child, item steps, last step

export function buildQuestionnaire(ctx) {
  const { page, write, esc, md, ladders, plainLine, summaryOf, root, out, semantic, ui } = ctx;
  const { careers, rows } = loadFieldInterests(root);
  const careerData = loadCareerData(root);
  const byId = Object.fromEntries(ladders.map((l) => [l.id, l]));
  const missing = ladders.filter((l) => l.size === 'field' && !rows.some((r) => r.id === l.id && r.riasec)).map((l) => l.id);
  if (missing.length) console.warn(`questionnaire: no interest profile in catalog/field-interests.csv and catalog/field-riasec.csv for ${missing.join(', ')} (left out of the matches)`);

  // ---------- /questionnaire/fields.json: what the page and the reports need, per live field ladder ----------
  const fields = rows.filter((r) => byId[r.id] && byId[r.id].size === 'field' && r.riasec).map((r) => {
    const l = byId[r.id];
    const rungs = (l.rungsData.length ? l.rungsData.map((x) => x.rung) : (l.rungs || [])).filter((n) => typeof n === 'number');
    // First rungs: number and title only (Jordan, 6 Dec 2026).
    const first = l.rungsData.filter((x) => typeof x.rung === 'number' && x.rung <= 30).slice(0, 6)
      .map((x) => ({ rung: x.rung, title: String(x.title || '') }));
    // The easiest credentials worth going for: from the lowest rungs up, at most three, never above rung 50.
    const credentials = []; const seenCred = new Set();
    const credRows = [
      ...l.rungsData.filter((x) => typeof x.rung === 'number' && x.rung <= 50).flatMap((x) => (x.credentials || []).map((cr) => ({ ...cr, rung: x.rung }))),
      ...(l.credential_crosswalk || []).filter((cr) => typeof cr.rung === 'number' && cr.rung <= 50),
    ].sort((a, b) => a.rung - b.rung);
    for (const cr of credRows) {
      const name = String(cr.credential || '').trim(); const key = name.toLowerCase();
      if (!name || seenCred.has(key) || credentials.length >= 3) continue;
      seenCred.add(key); credentials.push({ name, issuer: String(cr.issuer || ''), rung: cr.rung });
    }
    // Where to meet people in the field: programs, clubs and competitions the ladder already points to.
    const meet = []; const seenMeet = new Set();
    for (const x of l.rungsData.filter((y) => typeof y.rung === 'number' && y.rung <= 60)) {
      for (const w of x.ways_to_learn || []) {
        const t = String(w.title || '').trim(); const k = t.toLowerCase();
        if (w.kind !== 'program' || !t || seenMeet.has(k) || meet.length >= 4) continue;
        seenMeet.add(k); meet.push({ title: t, rung: x.rung });
      }
    }
    return {
      id: l.id, name: l.name, family: l.family, status: l.status, kind: l.kind, riasec: r.riasec, careerCodes: r.careers.split(';').filter(Boolean),
      line: plainLine(l), summary: String(l.summary || '').trim().replace(/\s+/g, ' '),
      rungs, first, credentials, meet, article: Boolean(l.article),
      careers: r.careers.split(';').filter(Boolean).map((code) => ({ title: careers[code] || code, ...(careerData[code] || {}) })),
    };
  }).sort((a, b) => a.name.localeCompare(b.name));
  // Closely related fields, worked out once here so the page does not have to (questionnaire-core.js).
  const related = relatedMap(fields);
  for (const f of fields) { f.related = related[f.id]; delete f.careerCodes; }
  const c = (name) => semantic(name, 'light');
  const meta = {
    version: VERSION,
    colors: { text: c('text'), muted: c('text-muted'), accent: c('accent'), border: c('border'), sunken: c('surface-sunken'), explore: c('zone-explore'), commit: c('zone-commit'), master: c('zone-master'), draftBg: c('draft-bg'), draftText: c('draft-text') },
  };
  fs.mkdirSync(path.join(out, 'questionnaire'), { recursive: true });
  fs.writeFileSync(path.join(out, 'questionnaire', 'fields.json'), JSON.stringify({ meta, fields }));

  // ---------- PDF libraries (MIT) and TrueType fonts for the reports, all self-hosted ----------
  const require = createRequire(import.meta.url);
  const vendor = path.join(out, 'js', 'vendor');
  fs.mkdirSync(vendor, { recursive: true });
  const pdfLibDir = path.dirname(require.resolve('pdf-lib/package.json'));
  const fontkitDir = path.dirname(require.resolve('@pdf-lib/fontkit/package.json'));
  fs.copyFileSync(path.join(pdfLibDir, 'dist', 'pdf-lib.min.js'), path.join(vendor, 'pdf-lib.min.js'));
  fs.copyFileSync(path.join(fontkitDir, 'dist', 'fontkit.umd.min.js'), path.join(vendor, 'fontkit.umd.min.js'));
  fs.copyFileSync(path.join(pdfLibDir, 'LICENSE.md'), path.join(vendor, 'pdf-lib-LICENSE.md'));
  // @pdf-lib/fontkit ships no license file; it is MIT (package.json), as is the fontkit it forks.
  fs.writeFileSync(path.join(vendor, 'fontkit-LICENSE.txt'), `@pdf-lib/fontkit ${JSON.parse(fs.readFileSync(path.join(fontkitDir, 'package.json'), 'utf8')).license} license. See https://github.com/Hopding/fontkit\n`);

  // ---------- /questionnaire/ ----------
  // Parent and teen wording sit side by side; the form's "teen" class shows one (questionnaire.js).
  const two = (parent, teen) => (parent === teen ? esc(parent) : `<span class="qp">${esc(parent)}</span><span class="qt">${esc(teen)}</span>`);
  const scale = (id) => `<div class="qscale">${SCALE.map((s, i) => `<label><input type="radio" name="${id}" value="${s.value}"><span>${two(s.label, TEEN_SCALE[i].label)}</span></label>`).join('')}<label class="notsure"><input type="radio" name="${id}" value="0"><span>Not sure</span></label></div>`;
  const item = (it) => `<fieldset class="qi"><legend>${two(it.text, it.teen || it.text)}</legend>${scale(it.id)}</fieldset>`;
  const itemSteps = steps();
  const total = 2 + itemSteps.length;
  const stepHead = (n, title, sub) => `<p class="qstep">Step ${n} of ${total}</p><h2>${title}</h2>${sub ? `<p class="hint">${sub}</p>` : ''}`;
  const childOpts = Array.from({ length: 9 }, (_, i) => `<option value="${i + 1}">Child ${i + 1}</option>`).join('');
  const body = `
<h1>Find the field that fits your child</h1>
<p class="lede">Answer 24 short questions about what your child chooses to do. You get ten fields that fit, to choose the one your child will climb, and a free one-page report. About five minutes. No names. Teens of 13 and older can answer a teen version themselves.</p>
<noscript><div class="banner"><p>The questionnaire runs in your browser and needs JavaScript. You can still <a href="/ladders/">browse every ladder</a>.</p></div></noscript>
<form class="qz" id="qz" novalidate hidden>
<section class="qpane" data-step="0">${stepHead(1, 'Which child is this for?', 'Use a number, not a name. The number is only for you and stays on this device, so you can come back to each child\'s list.')}
<p><label class="f" for="q-child">Child</label><span class="select-box"><select class="f" id="q-child" name="child">${childOpts}</select></span></p>
<fieldset class="qi"><legend>Who is answering?</legend><div class="qscale"><label><input type="radio" name="form" value="parent" checked><span>A parent or caregiver</span></label><label><input type="radio" name="form" value="teen"><span>The teen, aged 13 to 18</span></label></div></fieldset>
<p class="hint qp">A teen of 13 or older can answer the teen version: the same questions in their own words, scored the same way. Stay nearby. Answers from the teen version stay on this device.</p>
<fieldset class="qi"><legend>${two('How old is your child?', 'How old are you?')}</legend><div class="qscale ages">${AGE_BANDS.map((a) => `<label${TEEN_AGE_BANDS.includes(a.key) ? '' : ' class="qp"'}><input type="radio" name="age" value="${a.key}"><span>${esc(a.label)}</span></label>`).join('')}</div></fieldset>
<p class="hint">${two('Answer for what your child chooses to do when no one asks, not what you hope they will do.', 'Answer for what you choose to do when no one asks, not what you think you should do.')}</p>
</section>
${itemSteps.map((s, i) => `<section class="qpane" data-step="${i + 1}" hidden>${s.kind === 'interest' ? stepHead(i + 2, two('What does your child choose to do?', 'What do you choose to do?'), two('How much is each one like your child? Choose "Not sure" when you don\'t know.', 'How much is each one like you? Choose "Not sure" when you don\'t know.')) : stepHead(i + 2, two('What does your child pick up quickly?', 'What do you pick up quickly?'), two('Compared with other children their age, how quickly do they learn each of these?', 'Compared with others your age, how quickly do you learn each of these?'))}
${s.items.map(item).join('\n')}</section>`).join('\n')}
<section class="qpane" data-step="${total - 1}" hidden>${stepHead(total, two('Which areas does your child already return to?', 'Which areas do you already return to?'), 'Choose any. Leave them all blank if nothing stands out yet.')}
<div class="qfam">${FAMILIES.map((f) => `<label class="check"><input type="checkbox" name="family" value="${esc(f)}"> ${esc(f)}</label>`).join('')}</div>
<div class="qp"><h3>Help research on children's interests (optional)</h3>
<label class="check"><input type="checkbox" name="research" id="q-research" checked> Share these answers, without the child's number, for research on how children's interests relate to fields. This box starts ticked; untick it to keep the answers on this device. <a href="/privacy/#questionnaire">What is kept</a></label></div>
<p class="hint qt">These answers stay on this device. The teen version sends nothing for research.</p>
</section>
<p class="qnav"><button type="button" class="btn secondary" data-back hidden>Back</button><button type="button" class="btn primary" data-next>Next</button><button type="submit" class="btn primary" data-finish hidden>See the ten fields</button></p>
<p class="qerr" role="alert" aria-live="assertive"></p>
</form>
<section class="qresults" id="qresults" hidden aria-live="polite"></section>
<div class="qsaved" id="qsaved" hidden></div>
<p class="hint mt-l">A starting point for choosing a field, not a test. <a href="/questionnaire/method/">How the matching works and its sources</a> · <a href="/privacy/#questionnaire">Privacy</a></p>
<script type="module" src="/js/questionnaire.js"></script>`;
  write('questionnaire', page({ title: 'Find the field that fits your child', desc: 'Answer 24 short questions about what your child chooses to do and get ten fields that fit, to choose the one your child will climb past entry level. Free one-page report. No names.', crumbs: '<a href="/">Home</a>', body }));

  // ---------- /questionnaire/method/ ----------
  const doc = fs.readFileSync(path.join(root, 'docs', 'QUESTIONNAIRE.md'), 'utf8').replace(/^# .*\n/, '')
    .replace(/`catalog\/([a-z-]+\.csv)`/g, (m, f) => `[catalog/${f}](https://github.com/First-Rungs/ladders/blob/main/catalog/${f})`)
    .replace(/\[firstrungs\.org\/privacy\]\(\/privacy\/\)/, '[the privacy notice](/privacy/#questionnaire)');
  write('questionnaire/method', page({ title: 'Questionnaire: method and sources', desc: 'How the First Rungs parent questionnaire matches a child\'s interests to fields, its sources and its limits.', crumbs: '<a href="/">Home</a> / <a href="/questionnaire/">Questionnaire</a>', body: `<div class="banner">${ui('status-draft', 20)}<p><strong>Draft.</strong> The questions, weights and field profiles are First Rungs' own and have not yet been reviewed by named experts in vocational psychology.</p></div>
<h1>How the questionnaire works</h1>${md(doc, 0)}
<h2>The six interest types</h2><ul>${TYPES.map((t) => `<li><b>${esc(t.name)}</b> (${esc(t.holland)})</li>`).join('')}</ul>` }));

  // ---------- /privacy/ ----------
  write('privacy', page({ title: 'Privacy', desc: words('What First Rungs keeps about the adults who help, and what it never keeps: anything that identifies a child.', 'What First Rungs keeps and what it never keeps: no names, no accounts, no data that identifies a child.'), crumbs: '<a href="/">Home</a>', body: `<div class="banner">${ui('status-draft', 20)}<p><strong>Draft, pending legal review.</strong> This notice is written in plain words and has not yet been reviewed by a lawyer. It may change.</p></div>
<h1>Privacy</h1><p class="lede">${words(`First Rungs holds nothing that identifies a child. It keeps accounts only for the adults who help: mentors, contributors and maintainers.`, `First Rungs holds no names, no accounts and nothing that identifies a child.`)}</p>
<h2>Visits</h2><p>We count visits with cookieless <a href="https://plausible.io/data-policy">Plausible Analytics</a>, which collects no personal data. Climb Card pages are never counted. More in the <a href="/terms/#privacy">terms of use</a>.</p>
${words(`<h2 id="accounts">Accounts for mentors, contributors and maintainers</h2>
<ul><li><strong>Who has one.</strong> Adults, 18 or older, who sign checks, review ladders or look after them. Parents and children never have an account with First Rungs.</li>
<li><strong>What it holds.</strong> Your name and email, and what you choose to add: your fields, your experience, a public link that shows your work, interests to declare, and whether to credit you by name. It also holds the public keys your phones sign with, your suggestions and decisions, and the fields a person has verified you in.</li>
<li><strong>Receipts.</strong> When you sign a check, First Rungs keeps ${RECEIPT}. It never receives the learner's nickname, your answers, your notes, the ladder or the name of the family's app.</li>
<li><strong>Who sees it.</strong> Your email and your list of receipts are never published. A family's app that holds a check can ask whether it is genuine. It hears the day and the name on your account.</li>
<li><strong>If you leave.</strong> You can close your account at any time. Your name, email, keys and details are deleted. ${KEEP_RECEIPTS ? 'Receipts keep the day and the fingerprint without your name, so that a family can still confirm a check.' : 'Your receipts are deleted too.'} Suggestions already published on GitHub stay there.</li></ul>
`, '')}<h2 id="questionnaire">The parent questionnaire</h2>
<ul><li><strong>No names, no birth dates.</strong> The questionnaire asks for an age band and answers about what a child chooses to do. It never asks for a name, school, place or anything else that identifies a child, and has no box to type one.</li>
<li><strong>Your child numbers stay on your device.</strong> "Child 1" and "Child 2" and their answers are saved in your browser's storage so you can come back. They are never sent to First Rungs. "Forget this child" on the questionnaire page removes them.</li>
<li><strong>Reports are made on your device.</strong> The one-page and eleven-page reports are made in your browser. Nothing is uploaded to make them.</li>
<li><strong>Research is your choice.</strong> The "Share these answers" box starts ticked; untick it and nothing is sent. When it is ticked, your browser sends the answers to First Rungs: the questionnaire version, the age band, each answer and the areas you ticked. The record holds no child number, no free text and no device or browser details. It is stored with the month it arrived, not the day or time, and without your IP address. The private repository that holds it keeps its own history of when each file was added, which only Ladder Maintainers can see. Once sent, a response cannot be withdrawn, because nothing in it links it to you. With the box unticked, your answers never leave your device.</li>
<li><strong>What research is for.</strong> To learn how children's interests relate to fields, and to improve the questions and the matching. We publish only totals and patterns, never single responses.</li>
<li><strong>Where it is kept.</strong> In a private repository that only Ladder Maintainers can open. We keep research responses for as long as they are useful for this research and delete them when they are not.</li></ul>
<h2 id="sharing">Sharing First Rungs for the eleven-page report</h2><p>The share buttons open each site's own share page with a link to firstrungs.org. To unlock the eleven-page report you paste the link to your public post. First Rungs' server looks that post up once through the site's own public service (Bluesky's public API, X's embed service, or Meta's embed service for Facebook and Threads) and checks that it links to firstrungs.org. For X, it also follows each shortened t.co link in the post one step to see where it points. The site sees a request from First Rungs' server about that post, not your device. First Rungs does not store or log the link, your account name or the post, and the check is never linked to your questionnaire answers. To limit how often one visitor can ask, the server keeps a salted hash of your network address in memory for up to a day; it is never written down. Only the fact that the report is unlocked is kept, in your browser on that device.</p>
${privacyForms()}
<h2>Questions</h2><p>Open an issue on <a href="https://github.com/First-Rungs/ladders/issues">GitHub</a> or use the <a href="/contribute/">contribution forms</a>.</p>` }));

  return { fields: fields.length, missing };
}

