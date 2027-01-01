// at-tags: the records a blog post shows beyond its tile embeds, by the post's slug (its file name in
// src/content/blog/). A record goes here if the post shows it (a demo runs it, or a screenshot is about it) or
// invites you to open it; not lexicon schemas, code examples or every supporting link. DID-form AT URIs only: a
// wrong address stops the build (src/lib/at-tags.js). Tile embeds (<WebTile>, <CosmicJunkyardDemo>) and the
// wishes posts' bobAtUri/aliceAtUri are read from the posts themselves.
//
// Kept here, not in the posts' front matter, because Sequoia compares each post's whole file: any edit there shows
// the post as "content changed" in its dry run. Changing this file never touches a post.

const T = 'did:plc:6vxjigxrqizmbo56gojxico3'; // thunderbird.cafe
const P = 'did:plc:rqbqpaaluty5v47jwciowpik'; // pyxorium.com
const W = 'did:plc:joer5rzmwgec3dkr4srfmq45'; // thunderbirdwine.bsky.social
const GOOSE = 'did:plc:hsqwcidfez66lwm3gxhfv5in'; // goose.art

const tile = (did, rkey) => `at://${did}/ing.dasl.masl/${rkey}`;
const MAZE_PLACE = `at://${P}/cafe.thunderbird.way.place/maze`;
const FOREST_PLACE = `at://${T}/cafe.thunderbird.way.place/winter-forest`;
const OBELISK = `at://${P}/cafe.thunderbird.way.signpost/maze.obelisk`;
const SLIDE = `at://${T}/cafe.thunderbird.way.signpost/winter-forest.slide`;
const SEVENUP = [tile(T, '3my27cwible2m'), tile(T, '3my27d43kry2d')]; // house, player
const DAISY = [tile(T, '3n5a5kjlttr2a'), tile(T, '3myfnywxt6v2r')]; // house, player

export const AT_ALTERNATES = {
	// The demo runs the house and player tiles.
	'seven-up': SEVENUP,
	// Its screenshots are of a match at the Daisy table.
	daisy: DAISY,
	// The places and signposts the post shows (the maze tile comes from its embed).
	'ways-portal-loop': [MAZE_PLACE, FOREST_PLACE, OBELISK, SLIDE],
	// The maze's place and the slide's signpost in its screenshots; the Places and Signposts renderer tiles.
	'renderer-tiles': [MAZE_PLACE, SLIDE, tile(T, '3mzp2cmnlwa26'), tile(T, '3mzoty54cln2u')],
	// The crystal tile, the post's example.
	'tile-posts': [tile(W, '3n22c4q7vxsrg')],
	// The Live Pong tile it invites you to open.
	'live-pong': [tile(T, '3mzl5yvfay72f')],
	// The live poll tile.
	rooms: [tile(T, '3myn75d2d222d')],
	// goose.art's zine "chipmunks of maple pass" open in a tab, and a Daisy match in Raku.
	raku: [tile(GOOSE, '3mxgglpomrm2d'), ...DAISY],
	// The run the post shows (its JSON, the PDSls screenshot and the replay).
	'cosmic-junkyard-record': [`at://${T}/cafe.thunderbird.cosmicjunkyard.run/3n2ozrhmttkwk`],
	// The C120 tape and the No Expectations song post it invites you to open, and that post's song.
	'mixtape-burndown': [tile(P, '3n2jjchile422'), `at://${P}/cafe.thunderbird.tile.post/3n2smqmn5fko5`, `at://${P}/cafe.thunderbird.audio.track/3n2cz64eheg2v`],
	// The saved daily game in its PDSls screenshot (the tile comes from its embed).
	'prism-wasm-web-tile': [`at://${T}/cafe.thunderbird.prism.game/3n2x6qcq6jkxq`],
	// The saved daily game in its save-prompt and PDSls screenshots (the tile comes from its embed).
	'contagion-web-tile-promises': [`at://${T}/cafe.thunderbird.contagion.game/3n35fdoxrgcj2`],
	// The two videos and their tile posts it invites you to open (the squirrel and Clips come from their embeds).
	'muxl-two-ways': [
		`at://${P}/cafe.thunderbird.video.track/3n3dr2mezr2oa`,
		`at://${P}/cafe.thunderbird.tile.post/3n3fotmii2cxe`,
		`at://${P}/cafe.thunderbird.video.track/3n3falxkk4kp4`,
		`at://${P}/cafe.thunderbird.tile.post/3n3fmhptokc2y`,
	],
	// Doodle-Oop's tile post it invites you to open (the three videos come from their <ClipsVideo> players).
	's2pa-signed-video': [`at://${P}/cafe.thunderbird.tile.post/3n3l5fd7d4csk`],
	// Doodle-Oop's tile post it invites you to open (the video comes from its <ClipsVideo> player).
	'muxl-mixed-sources': [`at://${P}/cafe.thunderbird.tile.post/3n3l5fd7d4csk`],
	// The showcase world and its world post, both in the post's screenshots and links (the game comes from its embed).
	'thunderbird-blocks': [`at://${P}/cafe.thunderbird.blocks.world/3n43qygdbls6i`, `at://${P}/cafe.thunderbird.tile.post/3n43rh4gghckl`],
	// The game (no embed here), the two linked worlds, their gateways' signposts and the maze tile gate-2 leads to,
	// all in the post's pictures, recording, diagram and links.
	'blocks-gateways': [
		tile(T, '3n3zem5m6qktq'),
		`at://${P}/cafe.thunderbird.blocks.world/3n43qygdbls6i`,
		`at://${P}/cafe.thunderbird.blocks.world/3n464nzmav2nh`,
		`at://${P}/cafe.thunderbird.way.signpost/3n43qygdbls6i.gate-1`,
		`at://${P}/cafe.thunderbird.way.signpost/3n464nzmav2nh.gate-1`,
		`at://${P}/cafe.thunderbird.way.signpost/3n464nzmav2nh.gate-2`,
		tile(P, '3myyjuyr2ja2s'),
	],
	// The tile, colorado's Grass (the base world) and pyxorium's credited copy, both linked in the post.
	'blocks-together': [
		tile(T, '3n3zem5m6qktq'),
		'at://did:plc:ro563p5faldqu44apudq44k4/cafe.thunderbird.blocks.world/3n4bzovj742q6',
		`at://${P}/cafe.thunderbird.blocks.world/3n4c7catrd2jx`,
	],
	// State Counter (the version the post's file steps use), the Dec 18 tile post it invites you to open for rung 1,
	// and the Dec 18 counter that post plays (in the new-tab screenshot). All in pyxarium.com.
	'tile-saved-state': [
		'at://did:plc:fu65uxhacwbm75zdaop467wu/ing.dasl.masl/3n54oxerjqc7m',
		'at://did:plc:fu65uxhacwbm75zdaop467wu/cafe.thunderbird.tile.post/3n4xotjv4o2ya',
		'at://did:plc:fu65uxhacwbm75zdaop467wu/ing.dasl.masl/3n4xmhhqp2cnx',
	],
	// Daisy's house and player tiles, the finished match and its checkpoint (the PDSls screenshot), both linked in the
	// post, and The Poll Ladder tile it invites you to open (in pyxarium.com).
	'daisy-saved-match': [
		...DAISY,
		`at://${T}/cafe.thunderbird.daisy.match/3n5bd6lmczoiz`,
		`at://${T}/cafe.thunderbird.daisy.checkpoint/3n5bd6lmczoiz`,
		'at://did:plc:fu65uxhacwbm75zdaop467wu/ing.dasl.masl/3n4umwrkojsu4',
	],
	// The saved game and Raku's approval record, in its PDSls screenshots and links (the tile comes from its embed).
	'ship-captain-crew': [
		`at://${T}/cafe.thunderbird.shipcaptaincrew.game/3n5dnrfm462hh`,
		`at://${T}/cafe.thunderbird.game.approval/shipcaptaincrew`,
	],
	// State Counter, running in the post (Bat's own loader, so it isn't read from an embed) and in its pictures.
	bat: [tile('did:plc:fu65uxhacwbm75zdaop467wu', '3n54oxerjqc7m')],
	// The game (linked, not embedded) and Raku's approval record, which now lists the In port promise.
	'in-port': [
		tile(T, '3n5c6eujlsc5y'),
		`at://${T}/cafe.thunderbird.game.approval/shipcaptaincrew`,
	],
	// The at-proto Colorado cube, whose address the post gives readers to paste, and which its pictures show.
	'bat-to-go': [tile('did:plc:ro563p5faldqu44apudq44k4', '3mw7br7577s2n')],
};
