import { mkdirSync, writeFileSync } from 'node:fs';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(
  `${out}/entry.txt`,
  'Windows Start kept "Calculator" highlighted until the millisecond my finger committed to Enter, then opened Edge to Bing "calcu."'
);
