/* Rewrites the gallery <img> tags with correct relative src + srcset pairs.
   Kept as a script because a hand edit across 12 tags is where the typos live. */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const files = [['index.html', ''], ['tr/index.html', '../']];
const SIZES = '(max-width: 640px) 74vw, (max-width: 1180px) 24vw, 260px';

for (const [rel, pre] of files) {
  const file = path.join(ROOT, rel);
  let s = fs.readFileSync(file, 'utf8');
  let n = 0;
  s = s.replace(/<img src="[^"]*?(shot(?:-tr)?-\d)[^"]*" srcset="[^"]*" sizes="[^"]*" width="720" height="1280"/g, function (m, name) {
    n += 1;
    return '<img src="' + pre + 'assets/img/' + name + '.webp" srcset="' + pre + 'assets/img/' + name +
      '-sm.webp 360w, ' + pre + 'assets/img/' + name + '.webp 720w" sizes="' + SIZES +
      '" width="720" height="1280"';
  });
  s = s.replace(/undefined/g, '');
  fs.writeFileSync(file, s);
  const bad = (s.match(/undefined/g) || []).length;
  const ok = (s.match(new RegExp('src="' + pre.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + 'assets/img/shot', 'g')) || []).length;
  console.log(rel, '| rewritten', n, '| undefined left', bad, '| correct shot srcs', ok);
}
