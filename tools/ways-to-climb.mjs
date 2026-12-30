// Checks ways-to-climb/*.json against the ladders (docs/WAYS-TO-CLIMB.md). Called by tools/check.mjs.
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const TIMES = new Set(['a weekend', 'a week or two', 'a few weeks', 'a season', 'ongoing']);
const KEYS = new Set(['id', 'name', 'summary', 'time', 'steps', 'helps']);

// voice: the voice check for one piece of text. A quoted word counts, because every line here is First Rungs' own copy.
export function checkWays(root, voice) {
  const dir = path.join(root, 'ways-to-climb');
  if (!fs.existsSync(dir)) return [];
  const errs = [], seen = new Set(), rungs = new Map();
  const rungsOf = (ladder) => {
    if (!rungs.has(ladder)) {
      const d = path.join(root, 'ladders', ladder, 'rungs');
      const all = fs.existsSync(d) ? fs.readdirSync(d).filter((f) => f.endsWith('.md')).map((f) => matter(fs.readFileSync(path.join(d, f), 'utf8')).data) : [];
      rungs.set(ladder, new Map(all.map((r) => [String(r.slug ?? r.rung), r])));
    }
    return rungs.get(ladder);
  };
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort()) {
    const { ladder, status, ways } = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));
    if (`${ladder}.json` !== file) errs.push(`ways-to-climb/${file}: names ladder "${ladder}"`);
    if (status !== 'draft') errs.push(`ways-to-climb/${file}: status must be draft until the page can show a review`);
    for (const w of ways) {
      const bad = (why) => errs.push(`ways-to-climb/${file}: ${w.id}: ${why}`);
      if (seen.has(w.id)) bad('this ID is used twice');
      seen.add(w.id);
      for (const k of Object.keys(w)) if (!KEYS.has(k)) bad(`unknown field "${k}"`);
      if (!TIMES.has(w.time)) bad(`unknown time "${w.time}"`);
      if (!w.name || !w.summary || !w.steps?.length || w.steps.some((s) => !s.name || !s.do?.length)) bad('needs a name, a summary and steps with tasks');
      if (!w.helps?.length || w.helps[0].ladder !== ladder) bad('its first rung must be on this ladder');
      for (const h of w.helps || []) {
        const r = rungsOf(h.ladder).get(String(h.rung));
        if (!r) { bad(`no rung ${h.ladder} ${h.rung}`); continue; }
        if ((r.safety || []).length) bad(`${h.ladder} ${h.rung} has a Safety Gate or a parent note, so nothing is listed there before a review`);
        for (const c of h.can_dos) if (!(r.can_dos || []).some((x) => x.id === c)) bad(`${c} is not on ${h.ladder} ${h.rung}`);
      }
      const text = [w.name, w.summary, ...(w.steps || []).flatMap((s) => [s.name, ...(s.do || [])])].join('\n');
      for (const why of new Set(voice(text))) bad(why);
      if (/https?:|www\.|\$\d/i.test(text)) bad('no links or prices');
    }
  }
  return errs;
}
