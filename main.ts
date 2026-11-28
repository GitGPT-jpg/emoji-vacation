// One Emoji, One Dream Vacation — entry program.
// Writes exactly one emoji (<=8 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = '🏝️';

const MAX_CHARS = 8;

// The entry must fit the competition's length limit; fail loudly instead of
// handing in an entry that would be disqualified on length.
if ([...LINE].length > MAX_CHARS) {
  console.error(`entry is ${[...LINE].length} chars, over the ${MAX_CHARS}-char limit`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
