import { mkdirSync, writeFileSync } from 'node:fs';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
const line =
  'iOS kept my screen awake all night on its own "Update Failed" popup, then shamed me Sunday morning: "Screen Time up 64%."';
writeFileSync(`${out}/entry.txt`, line);
