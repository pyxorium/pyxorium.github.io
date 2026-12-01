// The video posts' page policy (src/lib/post-csp.js; claude/renderer-host-module-plan.md, RH10), and the cleaner's line
// for a video (scripts/clean_mdx_for_atproto.mjs). Run from C:\thunderbird-cafe\pyxorium.github.io: node --test test/
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { postCsp, playsVideo } from '../src/lib/post-csp.js';
import { TILE_LOAD_DOMAIN } from '../src/lib/tile-load-domain.js';

test('a post plays a video when its own text has <ClipsVideo>, not an example in code', () => {
	assert.equal(playsVideo('<ClipsVideo uri="at://did:plc:x/cafe.thunderbird.video.track/k" alt="a" />'), true);
	assert.equal(playsVideo('Use `<ClipsVideo uri="…" />` in a post.'), false);
	assert.equal(playsVideo('```mdx\n<ClipsVideo uri="at://x" />\n```'), false);
	assert.equal(playsVideo('<WebTile uri="at://x" />'), false);
});

test('the policy: connections over https, frames only from the tile loading server, the blog\'s fonts, no outside scripts', () => {
	const csp = postCsp(TILE_LOAD_DOMAIN);
	const d = Object.fromEntries(csp.split(';').map((x) => x.trim().split(/\s+/)).map(([k, ...v]) => [k, v]));
	assert.deepEqual(d['connect-src'], ["'self'", 'https:']);
	assert.deepEqual(d['frame-src'], ['https://load.tiles.lexicographer.space', 'https://*.tiles.lexicographer.space']);
	assert.deepEqual(d['script-src'], ["'self'"]);
	assert.ok(d['style-src'].includes('https://fonts.googleapis.com'));
	assert.deepEqual(d['font-src'], ["'self'", 'https://fonts.gstatic.com']);
	assert.deepEqual(d['object-src'], ["'none'"]);
	assert.equal(d['default-src'][0], "'self'");
});

test('the cleaner writes a video as "Video: <alt>" in the post\'s atproto record', () => {
	const dir = mkdtempSync(join(tmpdir(), 'clean-'));
	const f = join(dir, 'p.mdx');
	writeFileSync(f, "---\ntitle: 'T'\n---\nimport ClipsVideo from '../../components/ClipsVideo.astro';\n\nBefore.\n\n<ClipsVideo uri=\"at://did:plc:rqbqpaaluty5v47jwciowpik/cafe.thunderbird.video.track/3n3l4rodhakw5\" alt=\"Doodle-Oop, the NOLA Central All-Stars at Central Jazz 2018\" />\n\nAfter.\n");
	const out = execFileSync(process.execPath, [fileURLToPath(new URL('../scripts/clean_mdx_for_atproto.mjs', import.meta.url)), f], { encoding: 'utf8' });
	assert.match(out, /Video: Doodle-Oop, the NOLA Central All-Stars at Central Jazz 2018/);
	assert.doesNotMatch(out, /ClipsVideo|at:\/\//);
});
