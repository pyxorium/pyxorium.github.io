// What both Bat pages share besides Bat: the clay disc, and the Copy button.
const $ = (id) => document.getElementById(id);

// The disc fits the window, and a tile fits the disc, corners and all.
const disc = Math.round(Math.min(Math.max(590, innerHeight * 0.68), 760));
export const tallest = Math.round(disc * 0.72);
document.documentElement.style.setProperty('--disc', `${disc}px`);

let turned = 0;
new MutationObserver(() => {
  const height = parseFloat($('tile').firstElementChild?.style.height);      // what the tile asked for, up to `tallest`
  if (!height) return;
  $('tile').style.setProperty('--tile', `${Math.round(Math.sqrt((disc * 0.95) ** 2 - height ** 2))}px`);
  $('rings').style.transform = `rotate(${turned += 50}deg)`;                  // the wheel turns as a tile is set down
}).observe($('tile'), { childList: true });

// The throwing rings: a slightly unsteady spiral, drawn once dark and once light.
[...$('rings').children].forEach((path, i) => {
  const points = [];
  for (let a = 0; a < Math.PI * 34; a += 0.12) {
    const r = 8 + i * 2 + a * 2.52 + Math.sin(a * 0.37) * 1.6;
    points.push(`${(295 + r * Math.cos(a)).toFixed(1)} ${(293 + r * Math.sin(a)).toFixed(1)}`);
  }
  path.setAttribute('d', `M${points.join('L')}`);
});

$('copy').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText($('code').textContent); $('copy').textContent = 'Copied'; }
  catch { getSelection().selectAllChildren($('code')); $('copy').textContent = 'Selected: press Ctrl+C'; }
  setTimeout(() => { $('copy').textContent = 'Copy'; }, 2500);
});
