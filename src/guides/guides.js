// The guides on thunderbird.cafe (/guides/): quick-start sheets, one page each, with a one-page US letter PDF of the
// page beside it (claude/guides-notes.md, QS1 to QS13). One entry per guide, newest last; the index lists them in this
// order. Read by the pages (src/pages/guides/) and by the PDF script (scripts/print-guides.mjs), so plain data only.
//
//   slug        the page's address, /guides/<slug>/, and its PDF, /guides/<slug>.pdf (public/guides/)
//   title       the page's title, under the small QUICK START label
//   titleLines  the title as the page breaks it (the header's chip sits beside it), or null for one line
//   line        one line for the index card and the page's description
//   game        the game (or app) the guide is for
//   picture     the index card's picture, a file in public/guides/ (null: a grey stand-in)
//   pictureAlt  its alt text, starting "Screenshot of" for a screenshot
//   chip        what to look for first, beside the title: { src, alt, caption } (src in public/guides/), or null
//   checkedWith the versions the guide was last checked with, shown on the card and at the foot of the page
//   why         the post that explains why it works this way: { title, href } (or null)

export const GUIDES = [
	{
		slug: 'build-with-a-partner',
		title: 'Build with a partner in Thunderbird Blocks',
		titleLines: ['Build with a partner', 'in Thunderbird Blocks'],
		line: 'Start a Raku room, open the game for both of you and build in one world, each saving to your own account.',
		game: 'Thunderbird Blocks',
		picture: '/guides/build-with-a-partner/card.png',
		pictureAlt: 'Screenshot of Thunderbird Blocks in a Raku room: colorado\'s Builder, named over its head, seen by a partner who has just joined.',
		chip: {
			src: '/guides/build-with-a-partner/rooms-chip.png',
			alt: 'Screenshot of the Rooms card\'s picture on Raku\'s first screen: "Rooms lab, house: the rules for a room".',
			caption: 'Rooms, on Raku\'s first screen',
		},
		checkedWith: 'Thunderbird Blocks version 8 and Raku, December 2026',
		why: { title: 'Building together in a web tile', href: '/blog/blocks-together/' },
	},
];

/** The guide with this slug (the pages look themselves up by their own address). */
export function guide(slug) {
	const g = GUIDES.find((x) => x.slug === slug);
	if (!g) throw new Error(`No guide named ${slug} in src/guides/guides.js`);
	return g;
}

/** Where a guide's page and PDF live on the site. */
export const pageHref = (g) => `/guides/${g.slug}/`;
export const pdfHref = (g) => `/guides/${g.slug}.pdf`;
