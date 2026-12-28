// Turns what people paste into the one form Bat takes, at://<account>/ing.dasl.masl/<key>. The forms are those Raku's
// address box reads (pyxorium/raku, src/address.js). Plain string work: no network, no page.
//
//   at://<did or handle>/ing.dasl.masl/<key>               @<did or handle>/<key>
//   https://pdsls.dev/at://…   https://pds.ls/at://…       https://atproto.at/uri/at://…            (PDSls, Taproot)
//   https://lexicographer.space/@<account>/<key>           https://appmosphe.re/@<account>/<key>
//   https://raku.lexicographer.space/#t=<address>          https://webtil.es/browser/#url=<address>  (old links)
//   tile://<key>.<did>/

export const PASTE_WORDS = Object.freeze({
  empty: "Paste a tile's address first.",
  unknown: "That isn't a tile's address. Paste one that starts with at://, or a link to the tile from Raku, appmosphe.re, PDSls or Taproot.",
  account: "That's an account, not a tile. Paste the address of one of its tiles.",
  other: "That's a different kind of record, not a tile.",
  isPrivate: 'That tile is in a private space. Only public tiles open here.',
});

const ACCOUNT = /^(did:(plc|web):[\w.:%-]+|[a-z0-9-]+(\.[a-z0-9-]+)+)$/;
const fail = (reason) => ({ ok: false, reason });
const decoded = (s) => { try { return decodeURIComponent(s); } catch { return s; } };
const inHash = (url, name) => new URLSearchParams(url.hash.slice(1)).get(name) ?? '';

/** The address inside a link from an app that shows tiles or records, or ''. */
function inLink(url) {
  const path = decoded(url.pathname);
  switch (url.hostname.replace(/^www\./, '')) {
    case 'pdsls.dev': case 'pds.ls': return path.slice(1);
    case 'atproto.at': return path.startsWith('/uri/') ? path.slice(5) : '';
    case 'lexicographer.space': case 'appmosphe.re': return path.startsWith('/@') ? path.slice(1) : '';
    case 'webtil.es': return inHash(url, 'url');
    case 'raku.lexicographer.space': {                   // every open tab, and which one is in front
      const tabs = inHash(url, 't').split(',');
      return decoded(tabs[Math.min(Math.max(0, Number(inHash(url, 'a')) || 0), tabs.length - 1)]);
    }
    default: return '';
  }
}

/** What someone pasted → { ok: true, uri } or { ok: false, reason }. */
export function readPasted(given) {
  let s = String(given ?? '').trim();
  if (!s) return fail(PASTE_WORDS.empty);
  if (/^https?:/i.test(s)) {
    try { s = inLink(new URL(s)); } catch { s = ''; }
  }
  s = s.replace(/\/$/, '');
  if (/^at:space\//i.test(s)) return fail(PASTE_WORDS.isPrivate);

  let account, collection = 'ing.dasl.masl', key;
  const tile = s.match(/^tile:\/\/([^/?#]+?)\.(did(?::|%3a)[^/?#]+)$/i);
  if (tile) [, key, account] = tile;
  else if (/^at:\/\//i.test(s)) [account, collection, key] = s.slice(5).split(/[?#]/)[0].split('/');
  else if (/^@?[^/\s:]+\.[^/\s]+(\/[^/\s]+)?$|^@?did:[^/\s]+(\/[^/\s]+)?$/.test(s)) [account, key] = s.split('/');
  else return fail(PASTE_WORDS.unknown);

  account = decoded(account).replace(/^@/, '');
  account = account.toLowerCase();
  if (!account) return fail(PASTE_WORDS.unknown);
  if (!key && (collection ?? 'ing.dasl.masl') === 'ing.dasl.masl') return fail(PASTE_WORDS.account);
  if (collection !== 'ing.dasl.masl') return fail(PASTE_WORDS.other);
  key = decoded(key);
  if (!ACCOUNT.test(account) || !/^[\w.~:-]+$/.test(key)) return fail(PASTE_WORDS.unknown);
  return { ok: true, uri: `at://${account}/${collection}/${key}` };
}
