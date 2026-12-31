/**
 * Prefix root-relative asset and navigation URLs in `dist/` with the GitHub
 * Pages project subpath (`/portfolio`) so every font, icon, screenshot,
 * LinkedIn photo, PDF, and internal nav link resolves cleanly on
 * `https://hackerxtech.github.io/portfolio/`.
 */
import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve('dist');
const BASE = '/portfolio';

const EXTS = new Set(['.html', '.css', '.js', '.mjs']);

function rewrite(content) {
  let out = content;
  // HTML attributes: href="/...", src="/...", data="/..."
  out = out.replace(
    /\b(href|src|data|action)=(["'])\/(?!\/|portfolio(?:\/|["']))/g,
    `$1=$2${BASE}/`,
  );
  // CSS url(/...), url("/..."), url('/...')
  out = out.replace(
    /url\((["']?)\/(?!\/|portfolio(?:\/|["')]))/g,
    `url($1${BASE}/`,
  );
  // Quoted static asset paths inside inline/bundled scripts & JSON
  out = out.replace(
    /(["'])\/(icons|assets|fonts|og|_astro)\//g,
    `$1${BASE}/$2/`,
  );
  return out;
}

function walk(dir) {
  let changed = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      changed += walk(full);
    } else if (EXTS.has(path.extname(entry.name))) {
      const before = fs.readFileSync(full, 'utf8');
      const after = rewrite(before);
      if (after !== before) {
        fs.writeFileSync(full, after, 'utf8');
        changed++;
      }
    }
  }
  return changed;
}

const filesUpdated = walk(DIST);
console.log(`Prefixed root paths with "${BASE}" in ${filesUpdated} file(s).`);
