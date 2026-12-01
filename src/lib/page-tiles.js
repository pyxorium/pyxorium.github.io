// The page's one tile loader, shared by every tile and video on a blog page (claude/renderer-host-module-plan.md,
// RH6): <WebTile> embeds (web-tile-mount.js) and <ClipsVideo> players (renderer-host's player). One loader per page,
// because each one listens to every message on the page.
//
// Two loaders on it, in this order (the loader tries them in turn):
//   1. Clips, only at the version renderer-host pins (CLIPS: its record's address and CID), every file checked against
//      its content address; any other address passes on to the next loader;
//   2. the site's own AT loader (at-tile-loader.js: did:web too, downloaded files kept), for every other tile.
// Also one account lookup and one kept-files store for the page's videos (renderer-host's resolver.js and files.js).
// Imports only what every tile page needs; the video player itself (with its S2PA check) comes with ClipsVideo.astro.
import { TileMothership, Tile } from '@dasl/tile-loader';
import { createPinnedLoader } from 'renderer-host/pinned.js';
import { CLIPS } from 'renderer-host/clips.js';
import { createResolver } from 'renderer-host/resolver.js';
import { createFileStore } from 'renderer-host/files.js';
import { ATTileLoaderWithDidWeb } from './at-tile-loader.js';
import { TILE_LOAD_DOMAIN } from './tile-load-domain.js';

/** The name the blog gives itself to Clips: "…checked by thunderbird.cafe as it arrives…" (RH14). */
export const SITE_HOST_NAME = 'thunderbird.cafe';

let page = null;
/** → { mothership, resolver, files }, made once per page. */
export function pageTiles() {
  if (!page) {
    const mothership = new TileMothership({ loadDomain: TILE_LOAD_DOMAIN });
    mothership.init();
    const resolver = createResolver();
    mothership.addLoader(createPinnedLoader({ Tile, pins: [CLIPS], resolver }));
    mothership.addLoader(new ATTileLoaderWithDidWeb());
    page = { mothership, resolver, files: createFileStore() };
  }
  return page;
}
