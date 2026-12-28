// The Bat page: an address box, a place to drop a file, and a tile on a clay disc. Bat itself does the rest.
import { bat } from './bat.js';
import { readPasted } from './address.js';

const $ = (id) => document.getElementById(id);
const say = (words) => { $('words').textContent = words; };

// The disc fits the window, and a tile fits the disc, corners and all.
const disc = Math.round(Math.min(Math.max(590, innerHeight * 0.68), 760));
const tallest = Math.round(disc * 0.72);
document.documentElement.style.setProperty('--disc', `${disc}px`);
new MutationObserver(() => {
  const height = parseFloat($('tile').firstElementChild?.style.height);      // what the tile asked for, up to `tallest`
  if (height) $('tile').style.setProperty('--tile', `${Math.round(Math.sqrt((disc * 0.95) ** 2 - height ** 2))}px`);
}).observe($('tile'), { childList: true });

const host = bat({ spot: $('tile'), save: $('save'), say: $('words'), maxHeight: tallest });

// ---- opening ----

let turned = 0, opens = 0;
async function open(what) {
  const mine = ++opens;
  document.body.classList.add('opening');
  $('rings').style.transform = `rotate(${turned += 50}deg)`;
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

// ---- dropping a file anywhere on the page ----

const dragging = (on) => document.body.classList.toggle('dragging', on);
const hasFile = (ev) => ev.dataTransfer?.types.includes('Files');
for (const type of ['dragenter', 'dragover']) addEventListener(type, (ev) => { if (hasFile(ev)) { ev.preventDefault(); dragging(true); } });
addEventListener('dragleave', (ev) => { if (!ev.relatedTarget) dragging(false); });
addEventListener('drop', (ev) => {
  dragging(false);
  if (!hasFile(ev)) return;
  ev.preventDefault();
  const [file] = ev.dataTransfer.files;
  if (file) openFile(file);
});

// ---- the rest ----

$('copy').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText($('code').textContent); $('copy').textContent = 'Copied'; }
  catch { getSelection().selectAllChildren($('code')); $('copy').textContent = 'Selected: press Ctrl+C'; }
  setTimeout(() => { $('copy').textContent = 'Copy'; }, 2500);
});

// The throwing rings: a slightly unsteady spiral, drawn once dark and once light.
[...$('rings').children].forEach((path, i) => {
  const points = [];
  for (let a = 0; a < Math.PI * 34; a += 0.12) {
    const r = 8 + i * 2 + a * 2.52 + Math.sin(a * 0.37) * 1.6;
    points.push(`${(295 + r * Math.cos(a)).toFixed(1)} ${(293 + r * Math.sin(a)).toFixed(1)}`);
  }
  path.setAttribute('d', `M${points.join('L')}`);
});
