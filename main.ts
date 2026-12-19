import { mkdirSync, writeFileSync } from 'fs';
// Revised: the cat has taken the corner office, the warm laptop, and final approval:
const parts = [
  'Out of office: my human is on vacation, so I have promoted ',
  'myself to management; all urgent matters will be reviewed ',
  'after my nap, from the warm laptop.',
];
const line = parts.join('');
mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line);
