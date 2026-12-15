// Writes the text an alarm clock sends its owner at 5 a.m. to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const dir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(dir, { recursive: true });
writeFileSync(dir + '/entry.txt', "It's 5 a.m. I could have been a toaster, and yet I chose you.");
