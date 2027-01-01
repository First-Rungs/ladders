// Accepted changes → the pull request that carries them (docs/PORTAL.md section 8). Given one ladder and its accepted
// proposals, this works out the exact new text of each file, the version bump, the changelog entry and the pull request's
// title and description. It only reads and computes: it never writes a file and never calls GitHub. A person merges.
//
// Files are edited in place, so the difference is only the lines that change: everything else keeps its formatting.
// Files starting with "_" are not Vercel functions. Apache-2.0.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import { isKnownLadder } from './_guard.js';
import { credentialCards, holdsWays, isHazardous, movedHelps, newWay, nextId, openHelps, riskyWay, rungKey, rungNumber, rungProblems, setStep, wayId } from '../site/portal/rules.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const one = (s) => String(s ?? '').replace(/\s+/g, ' ').trim();
const scalar = (v) => YAML.stringify(typeof v === 'string' ? one(v) : v, { lineWidth: 0 }).trim();

// ---------- editing YAML in place ----------
// `src` is a YAML text. Each function returns the new text and touches only the lines it names.
function setScalar(src, keys, value) {
  const node = YAML.parseDocument(src).getIn(keys, true);
  if (!node?.range) throw new Error(`no ${keys.join('.')}`);
  return src.slice(0, node.range[0]) + scalar(value) + (/\n\s*$/.test(src.slice(node.range[0], node.range[1])) ? '\n' : '') + src.slice(node.range[1]);
}
const lineStart = (src, at) => src.lastIndexOf('\n', at - 1) + 1;
// The [from, to) of each item of a block list, in whole lines.
function itemLines(src, key) {
  const seq = YAML.parseDocument(src).get(key, true);
  const starts = (seq?.items || []).map((it) => lineStart(src, it.range[0]));
  if (!starts.length) return [];
  let end = seq.items.at(-1).range[1]; if (src[end - 1] !== '\n') { const n = src.indexOf('\n', end); end = n < 0 ? src.length : n + 1; }
  return starts.map((s, i) => [s, starts[i + 1] ?? end]);
}
function removeItem(src, key, i) {
  const items = itemLines(src, key), [a, b] = items[i];
  const out = src.slice(0, a) + src.slice(b);
  return items.length > 1 ? out : out.replace(new RegExp(`^${key}:[ \\t]*$`, 'm'), `${key}: []`);
}
// Adds an item after item `after`, or at the end.
function addItem(src, key, obj, after = Infinity) {
  const items = itemLines(src, key);
  const text = (pad) => Object.entries(obj).filter(([, v]) => v !== undefined && v !== '').map(([k, v], i) => `${pad}${i ? '  ' : '- '}${k}: ${scalar(v)}\n`).join('');
  if (!items.length) {
    if (new RegExp(`^${key}:.*$`, 'm').test(src)) return src.replace(new RegExp(`^${key}:.*$\\n?`, 'm'), () => `${key}:\n${text('')}`);
    return `${src.replace(/\n?$/, '\n')}${key}:\n${text('')}`;
  }
  const [a, b] = items[Math.min(after, items.length - 1)];
  return src.slice(0, b) + text(/^[ ]*/.exec(src.slice(a))[0]) + src.slice(b);
}

// ---------- one rung file: YAML front matter and prose ----------
function split(text) { const m = /^---\n([\s\S]*?\n)---\n?([\s\S]*)$/.exec(text); if (!m) throw new Error('no front matter'); return { fm: m[1], body: m[2] }; }
const join = ({ fm, body }) => `---\n${fm}---\n${body}`;
// A page names a can-do as "- `id`: text", or with a label: "- `id` (Safety Gate): text".
const mention = (id) => new RegExp(`^- \`${id}\`(?: \\([^)\\n]*\\))?:.*\\n?`, 'gm');
const labelOf = (tier) => (tier === 'note' ? ' (Parent note)' : ' (Safety Gate)');
// Rewrites the line of one can-do in one section and keeps its label. With several lines for it, the one that holds `was`.
function reword(body, heading, id, was, text) {
  const m = new RegExp(`^## ${heading}\\n`, 'm').exec(body); if (!m) return body;
  const from = m.index + m[0].length, next = body.slice(from).search(/^## /m), end = next < 0 ? body.length : from + next;
  const lines = [...body.slice(from, end).matchAll(mention(id))], hit = lines.length === 1 ? lines[0] : lines.find((l) => l[0].includes(one(was)));
  if (!hit) return body;
  const at = from + hit.index, head = /^- `[^`]+`(?: \([^)\n]*\))?:/.exec(hit[0])[0];
  return `${body.slice(0, at)}${head} ${one(text)}${hit[0].endsWith('\n') ? '\n' : ''}${body.slice(at + hit[0].length)}`;
}
// Adds "- `id`: text" as the last such line of a section, when the page has that section.
function addMention(body, heading, id, text, label = '') {
  const m = new RegExp(`^## ${heading}\\n`, 'm').exec(body); if (!m) return body;
  const from = m.index + m[0].length, next = body.slice(from).search(/^## /m), end = next < 0 ? body.length : from + next;
  const section = body.slice(from, end), lines = [...section.matchAll(/^- `[^`]+`(?: \([^)\n]*\))?:.*\n?/gm)], last = lines.at(-1);
  const at = last ? last.index + last[0].length : section.replace(/\s+$/, '').length;
  const before = section.slice(0, at), line = `- \`${id}\`${label}: ${one(text)}\n`;
  return body.slice(0, from) + before + (last ? (before.endsWith('\n') ? '' : '\n') : before ? '\n\n' : '\n') + line + section.slice(at).replace(last ? /^$/ : /^\n?/, '') + body.slice(end);
}

// ---------- the ways to climb (docs/WAYS-TO-CLIMB.md) ----------
const wayFile = (id) => `ways-to-climb/${id}.json`;
const asJson = (x) => `${JSON.stringify(x, null, 1)}\n`;
const waysIn = (text) => JSON.parse(text).ways;
// Every file with an activity that helps with a rung of this ladder. One activity may help with several ladders.
const helpers = new Map(); // root → ladder → [path, text]
function waysNaming(id, root) {
  if (!helpers.has(root)) {
    const by = new Map(), dir = path.join(root, 'ways-to-climb');
    for (const f of fs.existsSync(dir) ? fs.readdirSync(dir).filter((x) => x.endsWith('.json')).sort() : []) {
      const text = fs.readFileSync(path.join(dir, f), 'utf8');
      for (const l of new Set(waysIn(text).flatMap((w) => w.helps.map((h) => h.ladder)))) by.set(l, [...(by.get(l) || []), [`ways-to-climb/${f}`, text]]);
    }
    helpers.set(root, by);
  }
  return helpers.get(root).get(id) || [];
}
// A can-do that moved or was retired is no longer on the rung an activity helps with, so the activity stops naming it.
// Returns how many activities changed.
function dropGoneCanDos(id, files, rungs, ladder) {
  let n = 0;
  for (const [file, text] of [...files].filter(([f]) => f.startsWith('ways-to-climb/'))) {
    const data = JSON.parse(text); let hit = false;
    for (const w of data.ways) {
      let gone = false;
      for (const h of w.helps.filter((x) => x.ladder === id)) {
        const r = rungs.find((x) => rungKey(ladder, x) === String(h.rung)), keep = h.can_dos.filter((c) => (r?.can_dos || []).some((x) => x.id === c));
        if (keep.length < h.can_dos.length) { h.can_dos = keep; gone = true; }
      }
      if (gone) { n += 1; hit = true; }
    }
    if (hit) files.set(file, asJson(data));
  }
  return n;
}
// Nothing is listed on a rung with a safety line before a review, so a rung that gains one loses its activities
// (docs/WAYS-TO-CLIMB.md). One that also helps with another rung stays there, in the file of its first rung.
// Returns the names of those that changed.
function clearGatedRungs(files, root, { ladder, rungs }) {
  const names = [], homeless = [];
  for (const [file, text] of [...files].filter(([f]) => f.startsWith('ways-to-climb/'))) {
    const data = JSON.parse(text), had = names.length;
    data.ways = data.ways.filter((w) => {
      const helps = openHelps(w.helps, ladder, rungs); if (helps.length === w.helps.length) return true;
      names.push(w.name); if (!helps.length) return false;
      w.helps = helps.sort((x, y) => (y.ladder === data.ladder) - (x.ladder === data.ladder));
      if (helps[0].ladder === data.ladder) return true;
      homeless.push(w); return false;
    });
    if (names.length > had) files.set(file, asJson(data));
  }
  for (const w of homeless) {
    const id = w.helps[0].ladder, file = wayFile(id), disk = path.join(root, file);
    const data = files.has(file) ? JSON.parse(files.get(file)) : fs.existsSync(disk) ? JSON.parse(fs.readFileSync(disk, 'utf8')) : { ladder: id, status: 'draft', ways: [] };
    data.ways.push(w); files.set(file, asJson(data));
  }
  return names;
}

// ---------- a ladder's files ----------
export function readFiles(id, root = ROOT) {
  if (!isKnownLadder(id)) return null;
  const dir = path.join(root, 'ladders', id), files = new Map();
  const add = (rel) => { const f = path.join(dir, rel); if (fs.existsSync(f)) files.set(`ladders/${id}/${rel}`, fs.readFileSync(f, 'utf8')); };
  ['ladder.yaml', 'CHANGELOG.md', 'rescale-map.csv'].forEach(add);
  if (!files.size) return null;
  if (fs.existsSync(path.join(dir, 'rungs'))) for (const f of fs.readdirSync(path.join(dir, 'rungs')).sort()) if (f.endsWith('.md')) add(`rungs/${f}`);
  for (const [f, text] of waysNaming(id, root)) files.set(f, text);
  return files;
}
const docOf = (id, files) => ({
  ladder: YAML.parse(files.get(`ladders/${id}/ladder.yaml`)),
  rungs: [...files].filter(([f]) => f.includes('/rungs/')).map(([file, t]) => ({ file, ...YAML.parse(split(t).fm) })),
});

const BUMP = { change: 0, add: 1, remove: 2, move: 2 };
const bumped = (v, level) => { const [a, b, c] = v.split('.').map(Number); return level === 2 ? `${a + 1}.0.0` : level === 1 ? `${a}.${b + 1}.0` : `${a}.${b}.${c + 1}`; };
const csv = (s) => (/[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s);
const day = (now) => new Date(now).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).replace('Sept', 'Sep');
// Text from the app ends up in a public pull request: it cannot call a person, open a tag or close an issue.
const PRIVATE_ID = /\bfr-[a-z0-9-]+-\d+\b/gi;
const scrub = (s, published) => one(s).replace(PRIVATE_ID, (id) => (published.has(id) ? id : '(a private draft)')).replace(/@/g, '@\u200b').replace(/</g, '&lt;').replace(/#(?=\d)/g, '#\u200b');
const LEVEL = { contributor: 'a Contributor', reviewer: 'a verified Reviewer', maintainer: 'a Ladder Maintainer' };

// Applies one proposal to `files`. Returns { line } for the changelog, or throws with a reason a person can read.
// `ctx` remembers what earlier changes in the same pull request did: { renamed, reworded, creds }.
function applyOne(id, files, given, ctx) {
  const { renamed } = ctx, first = given.id, p = renamed.has(first) && renamed.get(first) !== 'retired' ? { ...given, id: renamed.get(first) } : given;
  const stale = (was) => { if (p.edit.before !== undefined && one(p.edit.before) !== one(was)) throw new Error('Another change has reworded this part since. Decide it again.'); };
  const d = docOf(id, files), { ladder, rungs } = d, head = `ladders/${id}/ladder.yaml`;
  const kind = p.verdict === 'add' ? p.add?.kind : p.kind;
  const at = (k) => { const r = rungs.find((x) => rungKey(ladder, x) === String(k)); if (!r) throw new Error('That rung is not on this ladder.'); return r; };
  const name = (r) => `rung ${ladder.size === 'skill' ? r.order : r.rung}`;
  const edit = (file, fn) => { const x = split(files.get(file)); fn(x); files.set(file, join(x)); };
  if (kind === 'can-do') {
    const taken = new Set([...rungs.flatMap((r) => (r.can_dos || []).map((c) => c.id)), ...(files.get(`ladders/${id}/rescale-map.csv`) || '').split(/[\n,]/), ...renamed.keys(), ...renamed.values()]);
    const insert = (r, c, safety = []) => edit(r.file, (x) => {
      const last = (r.can_dos || []).map((o) => o.facet).lastIndexOf(c.facet);
      x.fm = addItem(x.fm, 'can_dos', { id: c.id, facet: c.facet, text: c.text, mentor_check: c.mentor_check }, last < 0 ? Infinity : last);
      x.body = addMention(x.body, 'How a mentor checks it', c.id, c.mentor_check);
      for (const s of safety) { x.fm = addItem(x.fm, 'safety', { can_do: c.id, why: s.why, tier: s.tier }); x.body = addMention(x.body, 'Safety', c.id, s.why, /^- `[^`]+` \(/m.test(x.body) || !/^- `[^`]+`:/m.test(x.body.split(/^## Safety\n/m)[1] || '') ? labelOf(s.tier) : ''); }
    });
    if (p.verdict === 'add') { const r = at(p.add.rung), c = { ...p.add, id: nextId(ladder, r, p.add.facet, taken) }; insert(r, c, p.add.gate ? [{ why: one(p.add.gate), tier: 'gate' }] : []); return { line: `Added \`${c.id}\` at ${name(r)}${p.add.gate ? ', with a Safety Gate' : ''}.` }; }
    const r = rungs.find((x) => (x.can_dos || []).some((c) => c.id === p.id)); if (!r) throw new Error('That can-do is no longer on this ladder.');
    const i = r.can_dos.findIndex((c) => c.id === p.id), c = r.can_dos[i], own = (r.safety || []).map((s, n) => ({ ...s, n })).filter((s) => s.can_do === p.id);
    if (p.verdict === 'change') {
      if (!p.edit) throw new Error('This suggestion has no new wording yet. Write it first.');
      const m = /^safety\.(\d+)$/.exec(p.edit.part), was = m ? own[m[1]]?.why : c[p.edit.part];
      if (was === undefined || !['text', 'mentor_check'].includes(p.edit.part) && !m) throw new Error('That part of the can-do does not exist.');
      stale(was);
      edit(r.file, (x) => {
        x.fm = setScalar(x.fm, m ? ['safety', own[m[1]].n, 'why'] : ['can_dos', i, p.edit.part], p.edit.after);
        if (p.edit.part !== 'text') x.body = reword(x.body, m ? 'Safety' : 'How a mentor checks it', p.id, was, p.edit.after);
      });
      ctx.reworded.add(first);
      return { line: `Reworded ${m ? 'a safety line on ' : p.edit.part === 'mentor_check' ? 'how a mentor checks ' : ''}\`${p.id}\` (${name(r)}).` };
    }
    const to = p.verdict === 'move' ? at(p.to_rung) : null;
    if (to === r) throw new Error('It is already on that rung.');
    edit(r.file, (x) => { x.fm = removeItem(x.fm, 'can_dos', i); for (const s of [...own].reverse()) x.fm = removeItem(x.fm, 'safety', s.n); x.body = x.body.replace(mention(p.id), ''); });
    if (!to) { renamed.set(first, 'retired'); return { line: `Retired \`${p.id}\` (${name(r)}).` }; }
    const fresh = nextId(ladder, to, c.facet, taken);
    insert(to, { ...c, id: fresh }, own); renamed.set(first, fresh);
    return { line: `Moved \`${p.id}\` from ${name(r)} to ${name(to)}, where it is \`${fresh}\`${own.length ? ', with its safety lines' : ''}.` };
  }
  if (kind === 'way') {
    const file = wayFile(id), data = files.has(file) ? JSON.parse(files.get(file)) : { ladder: id, status: 'draft', ways: [] }, put = (line) => { files.set(file, asJson(data)); return { line }; };
    const open = (r) => { if (!holdsWays(r)) throw new Error('That rung has a safety line, so no way to climb is listed there before a review.'); return r; };
    if (p.verdict === 'add') {
      const r = open(at(p.add.rung));
      if (riskyWay(p)) throw new Error('A way to climb that may carry a real risk needs a review first.');
      if (!p.add.time || !p.add.steps?.length) throw new Error('It needs its steps and how long it takes.');
      const fresh = wayId(id, p.add.name);
      if (data.ways.some((w) => w.id === fresh)) throw new Error('This ladder already has a way to climb with that name.');
      data.ways.push(newWay(fresh, ladder, p.add)); return put(`Added the way to climb "${one(p.add.name)}" at ${name(r)}.`);
    }
    const i = data.ways.findIndex((w) => w.id === p.id), w = data.ways[i]; if (!w) throw new Error('That way to climb is no longer on this ladder.');
    if (p.verdict === 'remove') { data.ways.splice(i, 1); return put(`Removed the way to climb "${w.name}".`); }
    if (p.verdict === 'move') { const to = open(at(p.to_rung)), from = at(w.helps[0].rung); if (to === from) throw new Error('It is already on that rung.'); w.helps = movedHelps(w.helps, ladder.size === 'skill' ? to.slug : to.rung); return put(`Moved the way to climb "${w.name}" from ${name(from)} to ${name(to)}.`); }
    if (!p.edit) throw new Error('This suggestion has no new wording yet. Write it first.');
    const { part } = p.edit, m = /^steps\.(\d+)\.(?:name|do\.(\d+))$/.exec(part), key = { name: 'name', what: 'summary', time: 'time' }[part], step = m && w.steps[m[1]], old = w.name;
    const was = m ? (m[2] === undefined ? step?.name : step?.do[m[2]]) : key && w[key]; if (was === undefined || was === null) throw new Error('That part of the way to climb does not exist.');
    stale(was);
    if (m) setStep(w.steps, part, one(p.edit.after)); else w[key] = one(p.edit.after);
    return put(`Reworded ${m ? `step ${Number(m[1]) + 1}` : { name: 'the name', what: 'the summary', time: 'the time' }[part]} of the way to climb "${old}".`);
  }
  if (kind !== 'credential') throw new Error('First Rungs has no file for routines yet. A person makes this change by hand.');
  let src = files.get(head);
  if (p.verdict === 'add') {
    const r = at(p.add.rung);
    src = addItem(src, 'credential_crosswalk', { credential: p.add.name, issuer: p.add.issuer, rung: rungNumber(ladder, r), url: p.add.url, note: 'Proposal until the issuer or a maintainer confirms. Readiness, not requirement.' });
    ctx.creds.push(null);
    files.set(head, src); return { line: `Mapped ${p.add.name} (${p.add.issuer}) at ${name(r)}.` };
  }
  const i = ctx.creds.indexOf(p.id); if (i < 0) throw new Error('That credential is no longer on this ladder.');
  const c = ladder.credential_crosswalk[i], home = rungs.find((r) => rungNumber(ladder, r) === Number(c.rung));
  // The rung page lists its credentials too: keep the two in step.
  const n = (home?.credentials || []).findIndex((x) => x.credential === c.credential);
  if (p.verdict === 'remove') { ctx.creds.splice(i, 1); files.set(head, removeItem(src, 'credential_crosswalk', i)); if (n >= 0) edit(home.file, (x) => { x.fm = removeItem(x.fm, 'credentials', n); }); return { line: `Removed the mapping of ${c.credential} (${c.issuer}) from rung ${c.rung}.` }; }
  if (p.verdict === 'move') {
    const to = at(p.to_rung); files.set(head, setScalar(src, ['credential_crosswalk', i, 'rung'], rungNumber(ladder, to)));
    if (n >= 0) { const x = home.credentials[n]; edit(home.file, (y) => { y.fm = removeItem(y.fm, 'credentials', n); }); edit(to.file, (y) => { y.fm = addItem(y.fm, 'credentials', { credential: x.credential, issuer: x.issuer, url: x.url }); }); }
    return { line: `Moved the mapping of ${c.credential} (${c.issuer}) from rung ${c.rung} to ${name(to)}.` };
  }
  if (!p.edit) throw new Error('This suggestion has no new wording yet. Write it first.');
  const key = p.edit.part === 'name' ? 'credential' : p.edit.part;
  if (!['credential', 'issuer', 'url', 'note'].includes(key)) throw new Error('That part of the credential does not exist.');
  stale(c[key] ?? '');
  files.set(head, key in c ? setScalar(src, ['credential_crosswalk', i, key], p.edit.after) : withKey(src, i, key, p.edit.after));
  if (n >= 0 && key !== 'note' && key in home.credentials[n]) edit(home.file, (x) => { x.fm = setScalar(x.fm, ['credentials', n, key], p.edit.after); });
  return { line: `Corrected the ${{ credential: 'name', issuer: 'issuer', url: 'link', note: 'note' }[key]} of ${key === 'credential' ? p.edit.after : c.credential} (rung ${c.rung}).` };
}
// Adds a key to one crosswalk item that does not have it yet.
function withKey(src, i, key, value) { const [a, b] = itemLines(src, 'credential_crosswalk')[i], pad = /^[ ]*/.exec(src.slice(a))[0]; return `${src.slice(0, b)}${pad}  ${key}: ${scalar(value)}\n${src.slice(b)}`; }

// The changed lines of one file, for a person to read: [{ was, now }] around what differs.
export function linesChanged(before, after) {
  const a = before.split('\n'), b = after.split('\n'), out = [], left = new Map();
  for (const l of b) left.set(l, (left.get(l) || 0) + 1);
  for (const l of a) { if (left.get(l)) left.set(l, left.get(l) - 1); else if (l.trim()) out.push({ was: l }); }
  const had = new Map(); for (const l of a) had.set(l, (had.get(l) || 0) + 1);
  for (const l of b) { if (had.get(l)) had.set(l, had.get(l) - 1); else if (l.trim()) out.push({ now: l }); }
  return out;
}

// Prepares the pull request for one ladder. `proposals` are the accepted ones, in the order they were accepted.
// `base` holds changes that are in the ladder already though not in the files: the preview's own pretend merges.
// Returns { branch, title, body, files: [{ path, before, after, lines }], version, problems, left_out, done } or { error, left_out }.
export function prepareChange(ladderId, proposals, { now = Date.now(), root = ROOT, base = [] } = {}) {
  const original = readFiles(ladderId, root); if (!original) return { error: 'No such ladder.' };
  if (base.length) for (const f of prepareChange(ladderId, base, { now, root }).files || []) original.set(f.path, f.after);
  const start = docOf(ladderId, original);
  let files = new Map(original), ctx = { renamed: new Map(), reworded: new Set(), creds: credentialCards(start.ladder, start.rungs).map((c) => c.id) };
  const kindOf = (p) => (p.verdict === 'add' ? p.add?.kind : p.kind);
  const lines = [], done = [], left_out = []; let level = -1; // stays -1 when only ways to climb change: they are not part of the standard
  for (const p of proposals) {
    const attempt = new Map(files), next = { renamed: new Map(ctx.renamed), reworded: new Set(ctx.reworded), creds: [...ctx.creds] };
    try {
      const { line } = applyOne(ladderId, attempt, p, next);
      files = attempt; ctx = next; lines.push(line); done.push(p);
      if (kindOf(p) !== 'way') level = Math.max(level, kindOf(p) === 'can-do' ? BUMP[p.verdict] : 0);
    } catch (e) { left_out.push({ pid: p.pid, why: e.message }); }
  }
  const { renamed, reworded } = ctx;
  if (!done.length) return { error: left_out[0]?.why || 'There is nothing to prepare.', left_out };
  const head = `ladders/${ladderId}/ladder.yaml`, log = `ladders/${ladderId}/CHANGELOG.md`, map = `ladders/${ladderId}/rescale-map.csv`;
  const old = YAML.parse(original.get(head)), version = level < 0 ? old.version : bumped(old.version, level);
  if (level >= 0) files.set(head, setScalar(files.get(head), ['version'], version));
  // A new major version says where every earlier can-do went, so that nobody's record is lost (docs/FEED.md).
  if (level === 2) {
    const ids = docOf(ladderId, original).rungs.flatMap((r) => (r.can_dos || []).map((c) => c.id));
    files.set(map, `old_id,new_id,wording\n${ids.map((x) => [x, renamed.get(x) || x, renamed.get(x) === 'retired' ? 'retired' : `${reworded.has(x) ? 'reworded' : 'unchanged'}${renamed.has(x) ? ' (moved to another rung)' : ''}`].map(csv).join(',')).join('\n')}\n`);
  }
  const inLadder = lines.filter((l, i) => kindOf(done[i]) !== 'way');
  const entry = `## ${version} (${day(now)})\n${inLadder.map((l) => `- ${l}`).join('\n')}\n- Suggested in the review portal and accepted by a person.\n\n`;
  const was = files.get(log) || '# Changelog\n\n';
  if (level >= 0) files.set(log, /^## /m.test(was) ? was.replace(/^## /m, () => `${entry}## `) : `${was.trimEnd()}\n\n${entry}`);
  const bump = ['Patch: wording and notes only. If the meaning changes, say so here before merging.', 'Minor: a new can-do.', 'Major: a can-do ID is retired or moved. `rescale-map.csv` says where each one went.'][level] || '';
  const after = docOf(ladderId, files), dropped = dropGoneCanDos(ladderId, files, after.rungs, after.ladder), cleared = clearGatedRungs(files, root, after), ownIds = new Set([original, files].flatMap((m) => [...m]).filter(([f]) => f.startsWith('ways-to-climb/')).flatMap(([, t]) => waysIn(t).map((w) => w.id)));
  const safe = (s) => scrub(s, ownIds);
  const reason = (p) => (p.note ? ` Reason: ${safe(p.note)}` : '');
  const who = (p) => `Suggested by ${p.credit && p.by ? `${safe(p.by)}, ` : ''}${LEVEL[p.level] || LEVEL.contributor}.`;
  const doc = after, wasDoc = new Set(rungProblems(start)), prose = [...files].filter(([f]) => f.includes('/rungs/')).map(([, t]) => split(t).body).join('\n');
  const safeLines = lines.map(safe), risky = done.filter((p) => p.verdict === 'add' && p.add.kind === 'can-do' && isHazardous(p) && !p.add.gate);
  const problems = [...rungProblems(doc).filter((x) => !wasDoc.has(x)), ...risky.map((p) => `"${one(p.add.text)}" may carry a real risk and has no Safety Gate.`),
    ...[...renamed.keys()].filter((x) => prose.includes(`\`${x}\``)).map((x) => `A rung page still names ${x}, which has moved or been retired.`)];
  // A gate's old words left on a page would contradict the new ones.
  for (const p of done) if (p.edit?.before && /^safety\./.test(p.edit.part) && prose.includes(one(p.edit.before))) problems.push(`A rung page still holds the old wording of a safety line on ${p.id}.`);
  return {
    branch: level < 0 ? `portal/${ladderId}-ways-to-climb` : `portal/${ladderId}-${version}`, title: `${old.name}${level < 0 ? '' : ` ${version}`}: ${done.length === 1 ? safeLines[0].replace(/\.$/, '') : `${done.length} changes from its reviewers`}`,
    body: [`## Which ladder and rungs\n${old.name} (\`${ladderId}\`). Status stays ${String(old.status).replace(/^./, (c) => c.toUpperCase())}.`, `## What changed\n${[...safeLines, ...(dropped ? [`${dropped === 1 ? 'One way to climb no longer names' : `${dropped} ways to climb no longer name`} a can-do that left its rung.`] : []), ...(cleared.length ? [`Taken off a rung that now has a safety line, until a qualified person has reviewed ${cleared.length === 1 ? 'it' : 'them'}: ${cleared.map((x) => `"${safe(x)}"`).join(', ')}.`] : [])].map((l) => `- ${l}`).join('\n')}`,
      `## Why\n${done.map((p, i) => `- ${safeLines[i]}${reason(p)} ${who(p)}`).join('\n')}`, `## Version bump\n${level < 0 ? 'None. Ways to climb are guidance beside the standard, and stay drafts.' : `${old.version} to ${version}. ${bump}`}`,
      `## Checklist\n- [ ] \`npm run check\` passes${done.some((p) => (p.add?.kind || p.kind) === 'credential') ? '\n- [ ] The Credentials paragraph on the rung page still reads right' : ''}${done.some((p) => isHazardous(p) && kindOf(p) !== 'way') ? '\n- [ ] A person has read every safety line that changed' : ''}${done.some((p) => kindOf(p) === 'way') ? '\n- [ ] A person has read every way to climb that changed for anything that could hurt a learner' : ''}\n- [ ] A person has read every line and merges this`].join('\n\n'),
    version, left_out, problems, done: done.map((p) => p.pid),
    files: [...files].filter(([f, t]) => original.get(f) !== t).map(([f, t]) => { const was = original.get(f) ?? (f.startsWith('ways-to-climb/') && fs.existsSync(path.join(root, f)) ? fs.readFileSync(path.join(root, f), 'utf8') : ''); return { path: f, isNew: !was, before: was, after: t, lines: linesChanged(was, t) }; }),
  };
}
