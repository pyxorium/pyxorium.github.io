// The security policy for a blog post that plays a video (<ClipsVideo>; claude/renderer-host-module-plan.md, RH10), as a
// <meta> on the built page only (GitHub Pages can't send headers; Astro's dev server adds inline scripts of its own).
// The way pages' and the Station's policy (src/way/page-csp.js) plus the blog's fonts:
//   connections over https: plc.directory and each account's own server (the video's record and pieces, the signer's
//     history); what the player fetches is limited by renderer-host itself (only files the record lists, each checked);
//   frames: only the tile loading server (each tile on its own random name under it), as Raku's own policy, which held
//     in the Nov 23 containment test;
//   Google Fonts (BaseHead.astro) and the site's own.
// Posts without a video keep no policy, as before. Checked after a build: node scripts/check_post_policy.mjs.
import { pageCsp } from '../way/page-csp.js';

export function postCsp(loadDomain) {
  return pageCsp(loadDomain)
    .replace("style-src 'self' 'unsafe-inline'", "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com")
    .replace("img-src 'self' https: data:", "img-src 'self' https: data:; font-src 'self' https://fonts.gstatic.com");
}

// Does the post play a video? <ClipsVideo …> in its own text, code (fenced blocks and inline code) skipped.
export function playsVideo(body = '') {
  const text = String(body)
    .replace(/^(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\1[ \t]*$/gm, '')
    .replace(/`[^`\n]*`/g, '');
  return /<ClipsVideo\b/.test(text);
}
