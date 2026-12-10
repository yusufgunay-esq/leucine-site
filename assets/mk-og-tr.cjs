const fs = require('fs');
const path = require('path');
const dir = __dirname;
let s = fs.readFileSync(path.join(dir, 'og.html'), 'utf8');
const reps = [
  ['<html lang="en">', '<html lang="tr">'],
  ['Leucine OG card', 'Leucine OG kartı'],
  ['<h1>Protein,<br>precisely.</h1>', '<h1>Protein,<br>hassasiyetle.</h1>'],
  ['Say what you ate. Leucine splits the plate and shows the protein and the leucine threshold of every meal, in grams. Your log stays on your phone.',
   'Ne yediğini anlat. Leucine tabağı parçalarına ayırır, her öğünün proteinini ve lösin eşiğini gösterir. Kaydın telefonunda kalır.'],
  ['<b>Android 8.0+</b> · English and Turkish · Local first<br>No analytics SDK, no ad pixel, no data broker.',
   '<b>Android 8.0+</b> · Türkçe ve İngilizce · Yerel öncelikli<br>Analitik SDK yok, reklam pikseli yok, simsar yok.'],
  ['Leucine in one meal', 'Tek öğünde lösin'],
  ['<span>Breakfast</span><b>1.8 g</b>', '<span>Kahvaltı</span><b>1,8 g</b>'],
  ['<span>Yogurt and oats</span><b>2.7 g</b>', '<span>Yoğurt ve yulaf</span><b>2,7 g</b>'],
  ['<span>Chicken, rice, broccoli</span><b>3.9 g</b>', '<span>Tavuk, pilav, brokoli</span><b>3,9 g</b>'],
  ['One scale, 0 to 5 g. The band is the 2.5 to 3 g range.', 'Aynı ölçek, 0 ile 5 g. Bant 2,5 ile 3 g.']
];
for (const [a, b] of reps) {
  if (!s.includes(a)) console.log('MISS:', a.slice(0, 48));
  s = s.split(a).join(b);
}
fs.writeFileSync(path.join(dir, 'og-tr.html'), s);
console.log('og-tr.html written');
