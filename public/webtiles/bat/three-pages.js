// The three example pages (marge.html, plus-panic.html, morning-tally.html) all run this: the lines on Bat's own page,
// and a button for opening a file, because nobody can drop a file on a phone. Everything else on them is ordinary HTML.
import { bat } from './bat.js?v=29959360';
const $ = (id) => document.getElementById(id);
const b = bat({ tile: 'at://did:plc:fu65uxhacwbm75zdaop467wu/ing.dasl.masl/3n54oxerjqc7m', spot: $('tile'), save: $('save'), say: $('words'), maxHeight: innerWidth < 600 ? 400 : 500 });
addEventListener('dragover', (ev) => { ev.preventDefault(); $('tile').inert = true; });
addEventListener('dragleave', (ev) => { if (!ev.relatedTarget) $('tile').inert = false; });
addEventListener('drop', (ev) => { ev.preventDefault(); $('tile').inert = false; if (ev.dataTransfer.files[0]) b.open(ev.dataTransfer.files[0]); });

$('choose').addEventListener('click', () => $('file').click());
$('file').addEventListener('change', () => {
  const [file] = $('file').files;
  $('file').value = '';                       // so the same file can be picked again
  if (file) b.open(file);
});
