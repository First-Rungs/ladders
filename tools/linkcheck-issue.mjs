#!/usr/bin/env node
// Files the nightly link check's results as one GitHub issue that is kept up to date, never a new one each night.
//
//   node tools/linkcheck-issue.mjs report.json             updates the issue (needs GITHUB_TOKEN, GITHUB_REPOSITORY)
//   node tools/linkcheck-issue.mjs report.json --dry-run   prints the issue text instead
//
// report.json comes from tools/linkcheck.mjs --report=. Only open issues that the workflow itself opened (its title,
// author github-actions[bot]) are touched: the newest is rewritten, older copies are closed, and when nothing is
// dead or insecure they are all closed. GitHub refuses a body over 65,536 characters, so the text is cut to fit and
// says how many links were left out. Apache-2.0.

import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

export const TITLE = 'Broken links found by the nightly link check';
export const MAX_BODY = 60000;
const BOT = 'github-actions[bot]';
const MAX_FILES = 50;

const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
// Links are shown as code, so GitHub neither opens nor cross-references them.
const line = (f) => {
  const files = f.where.slice(0, MAX_FILES).map((w) => `\`${w}\``).join(', ');
  const more = f.where.length > MAX_FILES ? ` and ${f.where.length - MAX_FILES} more` : '';
  return `- \`${f.url.replace(/`/g, '%60')}\` (${f.status}): ${files}${more}`;
};

export function issueBody({ checked, failures }, { date = new Date().toISOString().slice(0, 10), runUrl = '', max = MAX_BODY } = {}) {
  const of = (kind) => failures.filter((f) => f.kind === kind);
  const dead = of('dead');
  const secure = of('secure');
  const unsure = of('unsure');
  const intro = [
    `Last checked ${date}: ${plural(checked, 'link')}, ${dead.length} dead, ${secure.length} not secure, ${unsure.length} unsure. This issue is rewritten by every nightly run, so edits here do not last.`,
    '',
    'To fix one: find where the publisher moved the page, or choose another checked source, and change it in every file listed. Open the link in a browser first.',
  ].join('\n');
  const hosts = new Map();
  for (const f of unsure) { const h = new URL(f.url).host; hosts.set(h, (hosts.get(h) || 0) + 1); }
  const hostList = [...hosts].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1));
  const shown = hostList.slice(0, 40).map(([h, n]) => `${h} (${n})`).join(', ');
  const outro = [
    unsure.length ? `## Unsure\n\n${plural(unsure.length, 'link')} on ${plural(hostList.length, 'site')} refused the robot, timed out or were down. Most open fine in a browser. Sites with the most: ${shown}${hostList.length > 40 ? ' …' : ''}.` : '',
    `Full list: run \`npm run linkcheck\`${runUrl ? `, or see [this run](${runUrl})` : ''}.`,
  ].filter(Boolean).join('\n\n');

  let room = max - intro.length - outro.length - 400; // headings and the "left out" lines
  const section = (title, list) => {
    if (!list.length) return '';
    const lines = [];
    for (const f of list) {
      const l = line(f);
      if (l.length + 1 > room) break;
      room -= l.length + 1;
      lines.push(l);
    }
    const left = list.length - lines.length;
    if (left) lines.push(`- and ${left} more, left out to fit`);
    return `## ${title}\n\n${lines.join('\n')}`;
  };
  return [intro, section('Dead', dead), section('Not secure', secure), outro].filter(Boolean).join('\n\n');
}

export async function fileIssue(report, { repo, token, runUrl, date, fetch: f = fetch }) {
  // Nothing checked means the check broke, not that every link is fine: fail the run and leave the issue open.
  if (!report.checked) throw new Error('the report has no checked links');
  const api = async (method, p, body) => {
    const res = await f(`https://api.github.com/repos/${repo}${p}`, {
      method,
      headers: { authorization: `Bearer ${token}`, accept: 'application/vnd.github+json', 'user-agent': 'first-rungs-linkcheck', ...(body ? { 'content-type': 'application/json' } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (!res.ok) throw new Error(`${method} ${p}: GitHub answered ${res.status}`);
    return res.json();
  };
  const open = (await api('GET', `/issues?state=open&creator=${encodeURIComponent(BOT)}&per_page=100`))
    .filter((i) => !i.pull_request && i.user?.login === BOT && i.title === TITLE)
    .sort((a, b) => b.number - a.number);
  const close = (list, state_reason) => Promise.all(list.map((i) => api('PATCH', `/issues/${i.number}`, { state: 'closed', state_reason })));
  if (!report.failures.some((x) => x.kind !== 'unsure')) {
    await close(open, 'completed');
    return { action: 'none broken', closed: open.map((i) => i.number) };
  }
  const body = issueBody(report, { date, runUrl });
  const [current, ...older] = open;
  const saved = current ? await api('PATCH', `/issues/${current.number}`, { body }) : await api('POST', '/issues', { title: TITLE, body });
  await close(older, 'not_planned');
  return { action: current ? 'updated' : 'opened', number: saved.number, closed: older.map((i) => i.number) };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const file = process.argv.slice(2).find((a) => !a.startsWith('--'));
  const report = JSON.parse(fs.readFileSync(file, 'utf8'));
  const runUrl = process.env.GITHUB_RUN_ID ? `https://github.com/${process.env.GITHUB_REPOSITORY}/actions/runs/${process.env.GITHUB_RUN_ID}` : '';
  if (process.argv.includes('--dry-run')) console.log(issueBody(report, { runUrl }));
  else console.log(JSON.stringify(await fileIssue(report, { repo: process.env.GITHUB_REPOSITORY, token: process.env.GITHUB_TOKEN, runUrl })));
}
