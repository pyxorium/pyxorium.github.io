// The Bat page: the lines it shows, and nothing more, but for the disc (which says how tall a tile may be).
import { tallest } from './disc.js?v=cbc65885';
import { bat } from './bat.js?v=cbc65885';
const $ = (id) => document.getElementById(id);
const b = bat({ tile: 'at://did:plc:fu65uxhacwbm75zdaop467wu/ing.dasl.masl/3n54oxerjqc7m', spot: $('tile'), save: $('save'), say: $('words'), maxHeight: tallest });
addEventListener('dragover', (ev) => { ev.preventDefault(); $('tile').inert = true; });
addEventListener('dragleave', (ev) => { if (!ev.relatedTarget) $('tile').inert = false; });
addEventListener('drop', (ev) => { ev.preventDefault(); $('tile').inert = false; if (ev.dataTransfer.files[0]) b.open(ev.dataTransfer.files[0]); });
