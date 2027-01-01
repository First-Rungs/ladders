// A ladder name inside a sentence ("Are you an expert in ...?", "named experts in ...").
// Words are lowercased, except acronyms (CPR, AED, CAD), proper nouns (languages, peoples, scripts, names)
// and proper phrases such as "American Sign Language", which English always capitalises.
// Found 1 Jan 2027: "Are you an expert in russian?" on the Russian ladder.
export const PROPER_WORDS = new Set([
  'American', 'Arabic', 'Chinese', 'English', 'French', 'German', 'Greek', 'Hangul', 'Hiragana', 'Italian',
  'Japanese', 'Katakana', 'Korean', 'Latin', 'Mandarin', 'Morse', 'Olympic', 'Portuguese', 'Python', 'Roman',
  'Russian', 'Spanish',
]);
export const PROPER_PHRASES = ['American Sign Language', 'United Nations'];

export function inSentence(name) {
  let s = String(name);
  const keep = [];
  PROPER_PHRASES.forEach((p, i) => { if (s.includes(p)) { keep.push(p); s = s.split(p).join(`\u0000${i}\u0000`); } });
  s = s.split(' ').map((w) => {
    if (w.includes('\u0000')) return w;
    const core = w.replace(/[^A-Za-z0-9&-]/g, '');
    if (/^[A-Z0-9&]{2,}$/.test(core) || PROPER_WORDS.has(core)) return w;
    return w.toLowerCase();
  }).join(' ');
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => PROPER_PHRASES[Number(i)]);
}
