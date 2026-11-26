// Render src/page.html to entry.png with the headless Chromium shell.
// Usage: node src/render.mjs [out.png] [height]
// Defaults: entry.png at 1024x1024. A taller height renders the full page
// for measuring content overflow (the page is fixed at 1024x1024).
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const out = process.argv[2] || path.join(dir, '..', 'entry.png');
const height = process.argv[3] || '1024';
const shell = path.join(
  process.env.HOME,
  '.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell'
);
const page = path.join(dir, 'page.html');
const r = spawnSync(
  shell,
  [
    '--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage',
    '--headless', `--screenshot=${out}`, '--window-size=1024,' + height,
    '--hide-scrollbars', '--force-device-scale-factor=1',
    'file://' + page,
  ],
  { encoding: 'utf8', timeout: 120000 }
);
if (r.status !== 0) {
  console.error(r.stderr || r.stdout);
  process.exit(r.status || 1);
}
const bytes = fs.statSync(out).size;
console.log('wrote ' + out + ' (' + bytes + ' bytes)');
