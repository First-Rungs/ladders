// People credited by name for First Rungs. contributorNames (an internal name)
// lists every person credited by name on any ladder (ladder.yaml
// `contributors_and_reviewers` or `maintainers`), plus the founding maintainer.
// The organization's own "First Rungs" credit (work drafted with AI) is not a
// person and is not counted. Names are matched case-insensitively with spacing
// normalized, so one person credited on many ladders counts once.
// Computed at build time from the ladder files, so the stat rises as soon as a
// reviewer is credited on a ladder. Apache-2.0.

import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';

// The founding maintainer, credited in README.md and on /about.
export const FOUNDERS = ['Jordan Clive'];
// The Founder and Lead Maintainer (ruled by Jordan Clive, 6 Dec 2026): recruits each field's
// Ladder Maintainers and keeps each ladder in the hands of the field's most qualified people.
// The title becomes "President" once First Rungs has its own legal home (GOVERNANCE.md).
export const LEAD_MAINTAINER = { name: 'Jordan Clive', title: 'Founder and Lead Maintainer' };
// Credits that name the project or no one, not a person.
export const NOT_PEOPLE = ['first rungs', 'anonymous', 'unknown', ''];

const key = (name) => String(name ?? '').normalize('NFKC').replace(/\s+/g, ' ').trim().toLowerCase();

// ladders: parsed ladder.yaml objects. Returns the distinct names, in first-seen order.
export function contributorNames(ladders, { founders = FOUNDERS } = {}) {
  const seen = new Map();
  const add = (name) => {
    const k = key(name);
    if (NOT_PEOPLE.includes(k) || seen.has(k)) return;
    seen.set(k, String(name).replace(/\s+/g, ' ').trim());
  };
  founders.forEach(add);
  for (const l of ladders) {
    for (const c of l.contributors_and_reviewers || []) add(typeof c === 'string' ? c : c?.name);
    for (const m of l.maintainers || []) add(typeof m === 'string' ? m : m?.name);
  }
  return [...seen.values()];
}

// Maintainers and expert reviewers are shown apart. Maintainers: the founders and
// everyone in any ladder's `maintainers`. Expert reviewers: people credited in
// `contributors_and_reviewers` with a role that names expert review ("expert" or
// "review", not "maintain"). A maintainer or founder who sends a review counts as an
// expert reviewer too, but is shown once, in the maintainers row. The homepage
// counts expert reviewers, the people whose review backs the content.
export const REVIEW_ROLE = /expert|review/i;
export function maintainerNames(ladders, { founders = FOUNDERS } = {}) {
  return contributorNames(ladders.map((l) => ({ maintainers: l.maintainers || [] })), { founders });
}
export function expertReviewerNames(ladders) {
  const names = [];
  for (const l of ladders) {
    for (const c of l.contributors_and_reviewers || []) {
      if (!c || typeof c !== 'object' || !REVIEW_ROLE.test(String(c.role || '')) || /maintain/i.test(String(c.role || ''))) continue;
      names.push(c.name);
    }
  }
  return contributorNames([{ maintainers: names }], { founders: [] });
}

// community/contributors.yaml: people who agreed to be shown on the site.
// Only entries with `consent: true` are returned. Anything else stays off the site.
export const PHOTO = /^[a-z0-9]+(-[a-z0-9]+)*\.webp$/;
export const LINKEDIN = /^https:\/\/(www\.)?linkedin\.com\/in\/[A-Za-z0-9_-]+\/?$/;
export function loadPeople(root) {
  const f = path.join(root, 'community', 'contributors.yaml');
  if (!fs.existsSync(f)) return [];
  const list = (YAML.parse(fs.readFileSync(f, 'utf8')) || {}).contributors || [];
  const shown = list.filter((p) => p && p.consent === true && typeof p.name === 'string' && p.name.trim());
  // "Referred by" shows only where both people consented to be named: the referrer
  // must be another (or the same) consented entry in this file.
  const consented = new Map(shown.map((p) => [key(p.name), String(p.name).replace(/\s+/g, ' ').trim()]));
  // A link that is not a LinkedIn profile URL is dropped, never rendered.
  return shown
    .map((p) => {
      const { linkedin, photo, referred_by: referredBy, ...rest } = p;
      const out = { ...rest };
      if (typeof referredBy === 'string' && consented.has(key(referredBy))) out.referred_by = consented.get(key(referredBy));
      if (LINKEDIN.test(String(linkedin ?? ''))) out.linkedin = linkedin;
      // A photo shows only if its name is safe and the file is in site/public/people/.
      if (PHOTO.test(String(photo ?? '')) && fs.existsSync(path.join(root, 'site', 'public', 'people', photo))) out.photo = photo;
      return out;
    });
}
// Problems with the file, for tests and checks: missing fields, lengths, link format.
export function peopleProblems(root) {
  const f = path.join(root, 'community', 'contributors.yaml');
  if (!fs.existsSync(f)) return [];
  const out = [];
  const seen = new Set();
  const all = (YAML.parse(fs.readFileSync(f, 'utf8')) || {}).contributors || [];
  const consented = new Set(all.filter((p) => p && p.consent === true && typeof p.name === 'string').map((p) => key(p.name)));
  for (const [i, p] of all.entries()) {
    const at = `contributors[${i}]${p?.name ? ` (${p.name})` : ''}`;
    if (!p || typeof p.name !== 'string' || !p.name.trim()) { out.push(`${at}: name is required`); continue; }
    const k = key(p.name);
    if (seen.has(k)) out.push(`${at}: listed twice`);
    seen.add(k);
    if (typeof p.headline !== 'string' || !p.headline.trim()) out.push(`${at}: headline is required`);
    else if (p.headline.length > 80) out.push(`${at}: headline is over 80 characters`);
    if (p.summary !== undefined && (typeof p.summary !== 'string' || !p.summary.trim())) out.push(`${at}: summary, when given, must be text`);
    else if (p.summary && p.summary.length > 200) out.push(`${at}: summary is over 200 characters`);
    if (p.linkedin !== undefined && !LINKEDIN.test(String(p.linkedin))) out.push(`${at}: linkedin must be https://www.linkedin.com/in/<id>/`);
    if (typeof p.consent !== 'boolean') out.push(`${at}: consent must be true or false`);
    if (p.github !== undefined && !/^[A-Za-z0-9](?:[A-Za-z0-9-]{0,38})$/.test(String(p.github))) out.push(`${at}: github must be a GitHub login`);
    if (p.photo !== undefined) {
      if (!PHOTO.test(String(p.photo))) out.push(`${at}: photo must be a file name like jane-doe.webp`);
      else if (!fs.existsSync(path.join(root, 'site', 'public', 'people', p.photo))) out.push(`${at}: photo site/public/people/${p.photo} is missing`);
    }
    // referred_by: optional display name of the person who referred them. This file is
    // public, so the referrer must also be listed here with consent: true.
    if (p.referred_by !== undefined) {
      if (typeof p.referred_by !== 'string' || !p.referred_by.trim()) out.push(`${at}: referred_by, when given, must be a name`);
      else if (p.referred_by.length > 120) out.push(`${at}: referred_by is over 120 characters`);
      else if (!consented.has(key(p.referred_by))) out.push(`${at}: referred_by must name a person listed here with consent: true`);
    }
    const extra = Object.keys(p).filter((x) => !['name', 'headline', 'summary', 'linkedin', 'photo', 'github', 'referred_by', 'consent'].includes(x));
    if (extra.length) out.push(`${at}: unknown field(s) ${extra.join(', ')}`);
  }
  return out;
}

// Domain maintainers: everyone in any ladder's `maintainers`, with the ladders they maintain.
export function domainMaintainers(ladders) {
  const byKey = new Map();
  for (const l of ladders) {
    for (const m of l.maintainers || []) {
      const name = typeof m === 'string' ? m : m?.name;
      const k = key(name);
      if (NOT_PEOPLE.includes(k)) continue;
      if (!byKey.has(k)) byKey.set(k, { name: String(name).replace(/\s+/g, ' ').trim(), ladders: [] });
      byKey.get(k).ladders.push(l);
    }
  }
  return [...byKey.values()];
}
export const nameKey = key;

// Reviews credited on ladders: can_dos_reviewed on a person's contributors_and_reviewers entry.
export function reviewsFor(person, ladders) {
  const k = key(person.name); const byLadder = {}; let total = 0;
  for (const l of ladders) {
    for (const c of l.contributors_and_reviewers || []) {
      if (c && typeof c === 'object' && key(c.name) === k && Number.isInteger(c.can_dos_reviewed) && c.can_dos_reviewed > 0) {
        byLadder[l.id] = (byLadder[l.id] || 0) + c.can_dos_reviewed; total += c.can_dos_reviewed;
      }
    }
  }
  return { reviewed: total, reviewedOn: byLadder };
}
