// The private database's functions (db/accounts-functions.sql) over plain data, for tests. tests/accounts.test.mjs runs the
// same steps against this and, where Postgres is installed, against the real SQL, so that the two cannot drift apart.
export function memoryDb({ now = () => Date.now() } = {}) {
  const s = { people: {}, keys: {}, receipts: {}, signins: {}, revoked: new Set(), maintainers: [], verifications: [] };
  const day = () => new Date(now()).toISOString().slice(0, 10), copy = (x) => structuredClone(x), DAY = 86400000;
  const json = (p) => ({ id: p.id, name: p.name, email: p.email, credit: p.credit, revoked: p.revoked, lead: p.lead, since: p.since, maintainer_of: s.maintainers.filter((m) => m.person === p.id).map((m) => m.ladder).sort(),
    portal: { fields: [...p.fields], expertise: p.expertise, evidence: p.evidence, interests: p.interests, agreed_on: p.agreed_on, verified_fields: [...new Set(s.verifications.filter((v) => v.person === p.id).map((v) => v.field))].filter((f) => s.verifications.filter((v) => v.person === p.id && v.field === f).at(-1).verified).sort() } });
  const details = (d) => ({ credit: d.credit === true, fields: d.fields || [], expertise: d.expertise || '', evidence: d.evidence || '', interests: d.interests || '' });
  const f = {
    signin_start({ p_id, p_email, p_email_key, p_profile, p_code_hash, p_per_day }) {
      if (s.revoked.has(p_email_key) || Object.values(s.signins).filter((w) => w.email === p_email && now() - w.at < DAY).length >= p_per_day) return false;
      s.signins[p_id] = { email: p_email, profile: p_profile, hash: p_code_hash, tries: 0, at: now() }; return true;
    },
    signin_finish({ p_id, p_code_hash, p_new_person }) {
      const w = s.signins[p_id]; if (!w || w.tries < 0 || now() - w.at > 7 * DAY) return { error: 'gone' };
      if (p_code_hash !== null) { if (now() - w.at > 15 * 60000 || w.tries >= 5) return { error: 'gone' }; if (w.hash !== p_code_hash) { w.tries++; return { error: 'code' }; } }
      w.tries = -1; let p = Object.values(s.people).find((x) => x.email === w.email); if (p?.revoked) return { error: 'gone' };
      p ||= s.people[p_new_person] = { id: p_new_person, email: w.email, name: w.profile.name, revoked: false, lead: false, since: day(), agreed_on: w.profile.agreed ? day() : null, ...details(w.profile) };
      return { person: json(p) };
    },
    person_get: ({ p_id }) => (s.people[p_id] ? json(s.people[p_id]) : null),
    profile_save({ p_id, p_profile }) { const p = s.people[p_id]; if (!p || p.revoked) return null; Object.assign(p, details(p_profile), { name: p_profile.name, agreed_on: p.agreed_on || day() }); return json(p); },
    account_close({ p_id, p_keep_receipts, p_email_key }) {
      const p = s.people[p_id]; if (!p) return false; if (p.revoked) s.revoked.add(p_email_key);
      for (const [k, r] of Object.entries(s.receipts)) if (r.person === p_id) { if (p_keep_receipts) r.person = null; else delete s.receipts[k]; }
      for (const [k, v] of Object.entries(s.keys)) if (v === p_id) delete s.keys[k];
      for (const [k, w] of Object.entries(s.signins)) if (w.email === p.email) delete s.signins[k];
      s.verifications = s.verifications.filter((v) => v.person !== p_id); s.maintainers = s.maintainers.filter((m) => m.person !== p_id); delete s.people[p_id]; return true;
    },
    receipt_add({ p_id, p_key, p_fingerprint, p_per_day }) {
      if (!s.people[p_id] || s.people[p_id].revoked) return { error: 'no-account' };
      if ((s.keys[p_key] ||= p_id) !== p_id) return { error: 'key' };
      const was = s.receipts[p_fingerprint]; if (was) return was.person === p_id ? { on: was.on } : { error: 'taken' };
      if (Object.values(s.receipts).filter((r) => r.person === p_id && r.on === day()).length >= p_per_day) return { error: 'too-many' };
      s.receipts[p_fingerprint] = { person: p_id, on: day() }; return { on: day() };
    },
    receipts_of: ({ p_id }) => Object.entries(s.receipts).filter(([, r]) => r.person === p_id).map(([fingerprint, { person, ...r }]) => ({ fingerprint, ...r })).sort((a, b) => b.on.localeCompare(a.on) || a.fingerprint.localeCompare(b.fingerprint)),
    receipt_withdraw({ p_id, p_fingerprint }) { const r = s.receipts[p_fingerprint]; if (!r || r.person !== p_id) return false; r.withdrawn_on ||= day(); return true; },
    receipt_look({ p_fingerprint }) { const r = s.receipts[p_fingerprint]; if (!r) return { state: 'none' }; const { person, ...rest } = r; return { state: r.withdrawn_on ? 'withdrawn' : 'signed', ...rest, mentor: s.people[person]?.name ?? null }; },
    people_waiting: () => Object.values(s.people).filter((p) => !p.revoked && p.agreed_on).flatMap((p) => p.fields.filter((x) => !s.verifications.some((v) => v.person === p.id && v.field === x)).map((field) => ({ id: p.id, name: p.name, field, expertise: p.expertise, evidence: p.evidence, interests: p.interests, since: p.agreed_on }))).sort((a, b) => a.since.localeCompare(b.since) || a.id.localeCompare(b.id) || a.field.localeCompare(b.field)),
    person_verify({ p_id, p_field, p_verified, p_by }) { if (p_id === p_by) return 'self'; const p = s.people[p_id]; if (!p || p.revoked || !p.agreed_on) return 'no-person'; if (p_verified && !p.fields.includes(p_field)) return 'field'; s.verifications.push({ person: p_id, field: p_field, verified: p_verified, by: p_by }); return 'ok'; },
  };
  return { call: async (name, args = {}) => copy(f[name](copy(args))) ?? null, set: async (id, o) => { Object.assign(s.people[id], o); }, maintain: async (person, ladder) => { s.maintainers.push({ person, ladder }); }, dump: async () => JSON.stringify([s.people, s.keys, s.receipts, s.signins]), _s: s };
}
