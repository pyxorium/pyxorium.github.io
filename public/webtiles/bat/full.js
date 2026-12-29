// The fuller Bat page: an address box that reads links too, a button for files, and dropping.
import { tallest } from './disc.js?v=29959360';
import { bat } from './bat.js?v=29959360';
import { readPasted } from './address.js?v=29959360';

const $ = (id) => document.getElementById(id);
const say = (words) => { $('words').textContent = words; };
const host = bat({ spot: $('tile'), save: $('save'), say: $('words'), maxHeight: tallest });

let opens = 0;
async function open(what) {
  const mine = ++opens;
  document.body.classList.add('opening');
  await host.open(what);
  if (mine === opens) document.body.classList.remove('opening');
}

$('open').addEventListener('submit', (ev) => {
  ev.preventDefault();
  const read = readPasted($('address').value);
  if (read.ok) open(read.uri); else say(read.reason);
});

const openFile = (file) => { $('address').value = ''; open(file); };
$('choose').addEventListener('click', () => $('file').click());
$('file').addEventListener('change', () => {
  const [file] = $('file').files;
  $('file').value = '';                       // so the same file can be picked again
  if (file) openFile(file);
});
$('sample').addEventListener('click', async () => {
  try {
    const r = await fetch('./state-counter-42.tile');
    if (!r.ok) throw new Error();
    openFile(await r.blob());
  } catch { say("The sample couldn't be fetched just now. Try again in a moment."); }
});

// Dropping a file anywhere. While one is held over the page the tile lets it through: its frame would swallow the drop.
const hasFile = (ev) => ev.dataTransfer?.types.includes('Files');      // (text can still be dropped in the address box)
addEventListener('dragover', (ev) => { if (hasFile(ev)) { ev.preventDefault(); $('tile').inert = true; } });
addEventListener('dragleave', (ev) => { if (!ev.relatedTarget) $('tile').inert = false; });
addEventListener('drop', (ev) => {
  $('tile').inert = false;
  if (!hasFile(ev)) return;
  ev.preventDefault();
  if (ev.dataTransfer.files[0]) openFile(ev.dataTransfer.files[0]);
});
