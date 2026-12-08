// Field of the week (docs/GROWTH.md): prints the pick for the coming week, or adds its row to catalog/field-of-week.csv.
//   node tools/field-of-week.mjs                      → the pick for the week starting on the next Sunday (or today, if Sunday)
//   node tools/field-of-week.mjs --week 2026-12-13    → the pick for that week
//   node tools/field-of-week.mjs --add --seek "licensed electricians, master electricians and electrical instructors" [--notes "…"]
// The pick (Jordan, 7 Dec 2026): community demand first, the "Ladders needing contributors" ranking second, so that
// interviews can be lined up in the fields people ask for. Fields only; anything featured in the last 8 weeks is skipped.
//   demand score = request-button presses in the last 8 weeks for the field ladder, its skill ladders and the careers
//                  whose main ladder it is (catalog/request-counts-8w.json, written by tools/request-counts.mjs)
//                + 3 × interview applications for the field (catalog/interview-counts.json; none until the interview
//                  sign-up exists: loadInterviewCounts is the hook)
//   order        = fields with at least DEMAND_MIN points, by score (ties by needs rank), then every other field by needs
//                  rank. While demand is low this is the needs ranking alone, as before.
// who_we_seek is written by the run that adds the row: the exact practitioners First Rungs is looking for in that field.
// The pick is locked once its week starts: the ranking is recomputed only when the next week's row is added, so a later
// ranking change takes effect the following week, unless the Coordinator switches the pick in the first days of a week
// (by editing the CSV row and saying why in notes; 7 Dec 2026, Public Speaking replaced Writing, moved to the next week).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import { parseCsv } from '../site/questionnaire.mjs';
import { ladderNeeds } from '../site/needs-contributors.mjs';
import { readFow, weekStartOn, recentlyFeatured, FOW_COLUMNS, DATE, fowPaused } from '../site/field-of-week.mjs';
import { careerProfiles } from '../site/careers.mjs';
import { loadRecentCounts, refreshRequestCounts } from './request-counts.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CSV = path.join(ROOT, 'catalog', 'field-of-week.csv');

export function loadLadders(root = ROOT) {
  const fam = Object.fromEntries(parseCsv(fs.readFileSync(path.join(root, 'catalog', 'catalog.csv'), 'utf8')).map((r) => [r.id, r.family]));
  const ladders = fs.readdirSync(path.join(root, 'ladders'))
    .filter((id) => fs.existsSync(path.join(root, 'ladders', id, 'ladder.yaml')))
    .map((id) => YAML.parse(fs.readFileSync(path.join(root, 'ladders', id, 'ladder.yaml'), 'utf8')));
  for (const l of ladders) l.family = l.family || fam[l.id] || 'More ladders';
  return { ladders, byId: Object.fromEntries(ladders.map((l) => [l.id, l])) };
}

export const DEMAND_MIN = 5;
export const INTERVIEW_WEIGHT = 3;

// Hook for the interview sign-up: catalog/interview-counts.json, { as_of, since, field: { <field ladder id>: n } },
// applications in the last 8 weeks. Until the sign-up exists the file is absent and every field has 0.
export function loadInterviewCounts(root = ROOT) {
  try { return JSON.parse(fs.readFileSync(path.join(root, 'catalog', 'interview-counts.json'), 'utf8')).field || {}; } catch { return {}; }
}

// Demand per field ladder. recent: { ladder: {id: n}, career: {onet_soc: n} }; careers: [{ onet_soc, primary }];
// interviews: { fieldId: n }. Skill ladders count toward every field they count toward.
export function demandScores({ fields, byId, careers = [], recent = {}, interviews = {} }) {
  const n = (v) => Math.max(0, Math.floor(Number(v) || 0));
  const out = {};
  for (const f of fields) {
    const skills = Object.values(byId).filter((x) => x.size === 'skill' && (x.counts_toward || []).some((t) => t.ladder === f.id));
    const requests = n(recent.ladder?.[f.id]) + skills.reduce((a, s) => a + n(recent.ladder?.[s.id]), 0)
      + careers.filter((c) => c.primary === f.id).reduce((a, c) => a + n(recent.career?.[c.onet_soc]), 0);
    const apps = n(interviews[f.id]);
    out[f.id] = { requests, interviews: apps, score: requests + INTERVIEW_WEIGHT * apps };
  }
  return out;
}

// The candidates for weekStart, best first: field ladders in the needs ranking, not featured in the 8 weeks before.
// Each: { ladder, needsRank, careers, demand: {requests, interviews, score}, demandRank }.
export function rankCandidates({ needs, rows, weekStart, demand, min = DEMAND_MIN }) {
  const skip = recentlyFeatured(rows, weekStart);
  const d = (id) => demand[id] || { requests: 0, interviews: 0, score: 0 };
  const fields = needs.filter((r) => r.ladder.size === 'field').map((r) => ({ ladder: r.ladder, needsRank: r.rank, careers: r.careers, need: r, demand: d(r.ladder.id) }));
  const byDemand = [...fields].sort((a, b) => b.demand.score - a.demand.score || a.needsRank - b.needsRank);
  byDemand.forEach((c, i) => { c.demandRank = i + 1; });
  const high = fields.filter((c) => c.demand.score >= min).sort((a, b) => b.demand.score - a.demand.score || a.needsRank - b.needsRank);
  const low = fields.filter((c) => c.demand.score < min).sort((a, b) => a.needsRank - b.needsRank);
  return [...high, ...low].filter((c) => !skip.has(c.ladder.id));
}

const cell = (v) => (/[",\n]/.test(v) ? `"${String(v).replace(/"/g, '""')}"` : String(v));

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const opt = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : undefined; };
  const week = opt('--week') || weekStartOn(new Date().toISOString().slice(0, 10));
  if (!DATE.test(week)) { console.error('--week must be YYYY-MM-DD'); process.exit(1); }
  const rows = readFow(fs.readFileSync(CSV, 'utf8'));
  const { ladders, byId } = loadLadders();
  const needs = ladderNeeds({ root: ROOT, ladders, byId });
  await refreshRequestCounts({ root: ROOT, log: () => {} }); // needs GITHUB_TOKEN; otherwise the committed counts are used
  const recent = loadRecentCounts(ROOT);
  const careers = (careerProfiles({ root: ROOT, byId }) || {}).careers || [];
  const demand = demandScores({ fields: ladders.filter((l) => l.size === 'field'), byId, careers, recent, interviews: loadInterviewCounts(ROOT) });
  const list = rankCandidates({ needs, rows, weekStart: week, demand });
  if (!list.length) { console.error('No field ladder needs contributors outside the last 8 weeks.'); process.exit(1); }
  console.log(`Candidates for the week of ${week} (demand: request presses since ${recent.since || 'n/a'} + ${INTERVIEW_WEIGHT} × interview applications; at least ${DEMAND_MIN} to lead):`);
  list.slice(0, 5).forEach((c, i) => console.log(`  ${i + 1}. ${c.ladder.name} (${c.ladder.id}): demand ${c.demand.score} (requests ${c.demand.requests}, interviews ${c.demand.interviews}), demand rank ${c.demandRank}; needs rank ${c.needsRank}, on ${c.careers} career pages`));
  const pick = list[0].ladder;
  const rank = list[0].need;
  console.log(`Pick: ${pick.name} (${pick.id}).`);
  if (args.includes('--add') && fowPaused(ROOT)) {
    // Paused (site/field-of-week.json, Jordan 7 Dec 2026): add no rows, so the 8-week skip rule is not spent on hidden weeks.
    console.log('Field of the week is paused (site/field-of-week.json); no row added.');
    process.exit(0);
  }
  if (args.includes('--add')) {
    const seek = (opt('--seek') || '').trim();
    if (!seek) { console.error('--add needs --seek "<who First Rungs is looking for in this field>"'); process.exit(1); }
    if (rows.some((r) => r.week_start === week)) { console.error(`catalog/field-of-week.csv already has a row for ${week}.`); process.exit(1); }
    const notes = opt('--notes') || `Demand ${list[0].demand.score}; needs rank ${rank.rank} on ${rank.careers} career pages; ${[rank.review ? 'Draft' : '', rank.maintainer ? 'no Ladder Maintainer' : ''].filter(Boolean).join(', ')}.`;
    const all = [...rows, { week_start: week, ladder_id: pick.id, who_we_seek: seek, notes }].sort((a, b) => a.week_start.localeCompare(b.week_start));
    fs.writeFileSync(CSV, `${FOW_COLUMNS.join(',')}\n${all.map((r) => FOW_COLUMNS.map((c) => cell(r[c] || '')).join(',')).join('\n')}\n`);
    console.log('Added to catalog/field-of-week.csv.');
  }
}
