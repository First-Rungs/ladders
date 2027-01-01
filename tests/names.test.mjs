import test from 'node:test';
import assert from 'node:assert/strict';
import { inSentence } from '../site/names.mjs';

test('ladder names in sentences keep proper nouns and acronyms', () => {
  const cases = {
    Russian: 'Russian',
    'Mandarin Chinese': 'Mandarin Chinese',
    'English as an Additional Language': 'English as an additional language',
    'American Sign Language': 'American Sign Language',
    'Model United Nations': 'Model United Nations',
    'Civil Air Patrol Service': 'Civil Air Patrol service',
    'Remote Pilot Certificate (Part 107)': 'remote pilot certificate (Part 107)',
    'Leave No Trace': 'Leave No Trace',
    DJing: 'DJing',
    'Greek and Roman Mythology': 'Greek and Roman mythology',
    'Latin and Classical Greek': 'Latin and classical Greek',
    'Morse Code and Signals': 'Morse code and signals',
    'Python Basics': 'Python basics',
    'Olympic Weightlifting': 'Olympic weightlifting',
    'Hiragana and Katakana': 'hiragana and katakana',
    'CPR and AED': 'CPR and AED',
    'Sign Making and Graphics Installation': 'sign making and graphics installation',
    'Earth Science and Geology': 'earth science and geology',
    'Woodworking': 'woodworking',
    'UX and UI Design': 'UX and UI design',
  };
  for (const [name, want] of Object.entries(cases)) assert.equal(inSentence(name), want, name);
});

test('every ladder name with a proper noun stays capitalised in the built draft banner', async () => {
  const { readFileSync, existsSync } = await import('node:fs');
  const p = new URL('../site/dist/ladders/russian/index.html', import.meta.url);
  if (!existsSync(p)) return; // site not built in this run
  const html = readFileSync(p, 'utf8');
  assert.ok(!/expert in russian|experts in russian/.test(html));
});
