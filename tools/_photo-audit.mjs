/**
 * Разбор кадрирования портретов: что было в исходнике и что вышло.
 * Временный, удалить после разбора.
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve('.');
const DIR = path.join(ROOT, 'delolife', 'assets', 'photo', 'residents');
const { RESIDENTS } = await import('./site/residents-data.mjs');

const html = await (await fetch('https://delolife.club')).text();
const карта = new Map();
const re = /data-original="(https:\/\/static\.tildacdn\.com\/[^"]+)"[\s\S]{0,900}?js-product-name"[^>]*>\s*([^<]+?)\s*<\/div>/g;
let m;
while ((m = re.exec(html))) карта.set(m[2].replace(/\s+/g, ' ').trim(), m[1]);

const строки = [];
let проверено = 0;
for (const r of RESIDENTS.slice(0, 30)) {
  const url = карта.get(r.name);
  if (!url) continue;
  const buf = Buffer.from(await (await fetch(url)).arrayBuffer());
  const и = await sharp(buf).metadata();
  const н = await sharp(path.join(DIR, path.basename(r.photo))).metadata();
  const исхОтн = и.width / и.height;
  const нашеОтн = н.width / н.height;
  // сколько процентов исходника выброшено при обрезке до 3:4
  const срезано = исхОтн > нашеОтн
    ? Math.round((1 - нашеОтн / исхОтн) * 100)   // резали по бокам
    : Math.round((1 - исхОтн / нашеОтн) * 100);  // резали сверху/снизу
  строки.push({
    кто: r.name,
    исходник: `${и.width}×${и.height}`,
    отношение: исхОтн.toFixed(2),
    где: исхОтн > nашеОтнБезопасно(нашеОтн) ? 'по бокам' : 'сверху и снизу',
    срезано: срезано + '%',
  });
  проверено++;
}
function nашеОтнБезопасно(x) { return x; }

console.log(`Проверено: ${проверено} из ${RESIDENTS.length}\n`);
console.log('кто'.padEnd(24), 'исходник'.padEnd(12), 'отн.'.padEnd(6), 'резали'.padEnd(16), 'срезано');
for (const s of строки) {
  console.log(s.кто.padEnd(24), s.исходник.padEnd(12), s.отношение.padEnd(6), s.где.padEnd(16), s.срезано);
}
const сильно = строки.filter((s) => parseInt(s.срезано) >= 25);
console.log(`\nСрезано четверть и больше: ${сильно.length} из ${строки.length}`);
const отношения = строки.map((s) => parseFloat(s.отношение));
console.log(`Отношение сторон исходников: от ${Math.min(...отношения).toFixed(2)} до ${Math.max(...отношения).toFixed(2)}`);
console.log(`Наш формат: ${(640 / 854).toFixed(2)} (3:4)`);
