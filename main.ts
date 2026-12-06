import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  '2027 is the year Bitcoin gets boring at $250,000: gold keeps the jewelry, AI keeps the headlines, and BTC quietly becomes the adult in the portfolio.';

const outDir = process.env.OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line, 'utf8');
console.log(line.length);
