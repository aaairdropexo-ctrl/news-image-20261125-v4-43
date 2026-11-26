// Entry program: copy the pre-rendered image to the grader's output dir.
// Stdlib only, no network. Runs twice; both runs write identical bytes.
import { copyFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const dir = path.dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || 'out';
mkdirSync(outDir, { recursive: true });
copyFileSync(path.join(dir, 'entry.png'), path.join(outDir, 'entry.png'));
