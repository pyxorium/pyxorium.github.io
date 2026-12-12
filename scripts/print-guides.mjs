// Prints every guide in src/guides/guides.js to its one-page US letter PDF, public/guides/<slug>.pdf, by printing the
// page itself (claude/guides-notes.md, QS4: one source, never drifting). Stops with an error if a guide runs past one
// page, and leaves that guide's old PDF alone.
//
// Run from C:\thunderbird-cafe\pyxorium.github.io, with `npm run dev` running in another window:
//   npm run guides:pdf
// It uses your installed Microsoft Edge through playwright-core (no browser download). Options:
//   --base http://127.0.0.1:4321   where the site is running (the default)
//   --browser msedge               msedge (the default), chrome, or a path to a Chromium-family browser
//   --only build-with-a-partner    one guide only
import { chromium } from 'playwright-core';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { GUIDES } from '../src/guides/guides.js';

const args = process.argv.slice(2);
const opt = (name, fallback) => {
	const i = args.indexOf(`--${name}`);
	return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};
const base = opt('base', 'http://127.0.0.1:4321').replace(/\/$/, '');
const browserOpt = opt('browser', 'msedge');
const only = opt('only', null);
const outDir = fileURLToPath(new URL('../public/guides/', import.meta.url));

/** The number of pages in a PDF Chromium printed (its page objects say /Type /Page; the tree says /Pages). */
export function pdfPageCount(bytes) {
	const text = Buffer.from(bytes).toString('latin1');
	return (text.match(/\/Type\s*\/Page(?![a-zA-Z])/g) || []).length;
}

async function main() {
	const guides = only ? GUIDES.filter((g) => g.slug === only) : GUIDES;
	if (!guides.length) throw new Error(`No guide named ${only} in src/guides/guides.js`);
	const launch = /[\\/]/.test(browserOpt) ? { executablePath: browserOpt } : { channel: browserOpt };
	let browser;
	try {
		browser = await chromium.launch(launch);
	} catch (e) {
		throw new Error(`Couldn't start the browser (${browserOpt}). Try --browser chrome.\n${e.message}`);
	}
	mkdirSync(outDir, { recursive: true });
	let failed = 0;
	try {
		const page = await browser.newPage();
		for (const g of guides) {
			const url = `${base}/guides/${g.slug}/`;
			let res;
			try {
				res = await page.goto(url, { waitUntil: 'networkidle' });
			} catch (e) {
				throw new Error(`Couldn't open ${url}. Is \`npm run dev\` running?\n${e.message}`);
			}
			if (!res || !res.ok()) throw new Error(`${url} answered ${res ? res.status() : 'nothing'}`);
			await page.evaluate(() => document.fonts.ready);
			await page.emulateMedia({ media: 'print' });
			const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true });
			await page.emulateMedia({ media: 'screen' });
			const pages = pdfPageCount(pdf);
			if (pages !== 1) {
				console.error(`✗ ${g.slug}: ${pages} pages; it must fit one letter page. The old PDF is left as it was.`);
				failed++;
				continue;
			}
			const file = `${outDir}${g.slug}.pdf`;
			writeFileSync(file, pdf);
			console.log(`✓ ${g.slug}: one page, public/guides/${g.slug}.pdf (${Math.round(readFileSync(file).length / 1024)} KB)`);
		}
	} finally {
		await browser.close();
	}
	if (failed) process.exit(1);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
	main().catch((e) => {
		console.error(e.message);
		process.exit(1);
	});
}
