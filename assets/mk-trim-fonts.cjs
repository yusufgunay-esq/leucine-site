/* Drops the two font weights nothing on the page uses (Newsreader 600, Plus Jakarta Sans 700):
   four fewer requests and ~60 KB on the throttled phone pass. Re-run after any type change. */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const CSS = path.join(ROOT, 'assets/css/site.css');
const DROP = [
  ['Newsreader', '600'],
  ['Plus Jakarta Sans', '700']
];

let css = fs.readFileSync(CSS, 'utf8');
const before = css;
for (const [family, weight] of DROP) {
  const re = new RegExp("@font-face \\{ font-family: '" + family + "';[^}]*font-weight: " + weight + ";[^}]*\\}\\n", 'g');
  css = css.replace(re, '');
}
fs.writeFileSync(CSS, css);

let removed = 0;
for (const [family, weight] of DROP) {
  const slug = family === 'Newsreader' ? 'newsreader' : 'plus-jakarta-sans-latin';
  for (const suffix of ['', '-ext']) {
    const file = path.join(ROOT, 'assets/fonts', slug + '-' + weight + '-normal' + suffix + '.woff2');
    if (fs.existsSync(file)) { fs.unlinkSync(file); removed += 1; }
  }
}
const leftover = DROP.filter(([f, w]) => css.includes("'" + f + "'") && new RegExp("font-family: '" + f + "';[^}]*font-weight: " + w).test(css));
console.log('css lines removed:', (before.match(/@font-face/g) || []).length - (css.match(/@font-face/g) || []).length,
  '| files deleted:', removed, '| still declared:', leftover.map((x) => x.join(' ')).join(',') || 'none');
