// After `npm run build`: checks the built pages that carry the video page policy (posts with <ClipsVideo>, and the
// hidden video lab; claude/renderer-host-module-plan.md, RH10). Run from C:\thunderbird-cafe\pyxorium.github.io:
//   node scripts/check_post_policy.mjs
// For each such page: the policy comes first in the head (before any script or stylesheet); no inline script (the
// policy allows only the site's own script files); every script file is the site's own; every stylesheet is the
// site's own or Google Fonts. Also lists the blog posts with the policy, so a post doesn't get it (or lose it) by
// surprise. Exits 1 on a problem.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIST = fileURLToPath(new URL('../dist/', import.meta.url));
if (!existsSync(DIST)) { console.error('No dist folder: run npm run build first.'); process.exit(1); }

function pages(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...pages(p));
    else if (name === 'index.html') out.push(p);
  }
  return out;
}

let problems = 0;
const withPolicy = [];
for (const file of pages(DIST)) {
  const html = readFileSync(file, 'utf8');
  const at = html.search(/<meta http-equiv="Content-Security-Policy"/i);
  if (at < 0) continue;
  const rel = file.slice(DIST.length).replace(/\\/g, '/').replace(/index\.html$/, '');
  const isVideoPage = rel.startsWith('blog/') || rel === 'webtiles/video-lab/';
  if (!isVideoPage) continue;   // the Station, the way pages and the rooms lab have their own policies
  withPolicy.push(rel);
  const say = (msg) => { problems += 1; console.log(`  PROBLEM /${rel}: ${msg}`); };
  const head = html.slice(0, html.search(/<\/head>/i));
  const firstLoad = head.search(/<script\b|<link\b[^>]*rel="?stylesheet/i);
  if (firstLoad >= 0 && firstLoad < at) say('a script or stylesheet comes before the policy in the head');
  for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    const attrs = m[1];
    if (/type="?application\/(ld\+)?json/i.test(attrs)) continue;
    const src = /\bsrc="([^"]+)"/i.exec(attrs);
    if (!src) say(`an inline script (${m[2].trim().slice(0, 60)}…): the policy only allows the site's own script files`);
    else if (/^(https?:)?\/\//i.test(src[1])) say(`a script from elsewhere: ${src[1]}`);
  }
  for (const m of html.matchAll(/<link\b[^>]*rel="?stylesheet"?[^>]*>/gi)) {
    const href = /\bhref="([^"]+)"/i.exec(m[0]);
    if (href && /^(https?:)?\/\//i.test(href[1]) && !href[1].startsWith('https://fonts.googleapis.com/')) say(`a stylesheet from elsewhere: ${href[1]}`);
  }
}
console.log(`Pages with the video policy: ${withPolicy.length ? withPolicy.map((p) => `/${p}`).join(', ') : 'none'}`);
console.log(problems ? `${problems} problem(s).` : 'No problems.');
process.exit(problems ? 1 : 0);
