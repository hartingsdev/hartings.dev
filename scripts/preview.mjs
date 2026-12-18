// Builds the site for a preview address: node scripts/preview.mjs https://<name>.<account>.workers.dev
// Every absolute link to the live site is rewritten, so "Ask AI", link previews and llms.txt
// refer to the preview and not to the version that is currently online.
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LIVE = 'https://hartings.dev';
const target = (process.argv[2] ?? '').replace(/\/$/, '');
if (!/^https?:\/\/(localhost(:\d+)?|[a-z0-9-]+\.[a-z0-9-]+\.workers\.dev)$/.test(target)) {
  console.error('Usage: node scripts/preview.mjs https://<name>.<account>.workers.dev');
  process.exit(1);
}

execFileSync('npx', ['astro', 'build'], { stdio: 'inherit' });

let count = 0;
for (const file of readdirSync('dist', { recursive: true })) {
  if (!/\.(html|xml|txt)$/.test(file)) continue;
  const path = join('dist', file);
  const before = readFileSync(path, 'utf8');
  const after = before
    .replaceAll(new RegExp(`${LIVE}(?![\\w.-])`, 'g'), target)
    .replaceAll(new RegExp(`${encodeURIComponent(LIVE)}(?![\\w.-])`, 'g'), encodeURIComponent(target));
  if (after !== before) { writeFileSync(path, after); count++; }
}
console.log(`Preview for ${target}: rewrote ${count} files`);
