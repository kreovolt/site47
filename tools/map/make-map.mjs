/* Статичная карта для «Контактов» из тайлов OpenStreetMap.
   Запуск: node tools/map/make-map.mjs → delolife/assets/map.webp
   Тайлы качаются один раз (≈20 шт.), с паузой — по правилам
   tile.openstreetmap.org. Данные © участники OpenStreetMap (ODbL):
   подпись об этом стоит на самой карте на странице.
   Точка — дом 4 по ул. 25 Октября (Nominatim, way 70831020). */
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';

const LAT = 58.0180599, LON = 56.2460321, Z = 17;
const W = 1200, H = 720;              // размер картинки, пиксели тайлов 1:1
const OUT = new URL('../../delolife/assets/map.webp', import.meta.url);

const n = 2 ** Z;
const px = ((LON + 180) / 360) * n * 256;
const rad = (LAT * Math.PI) / 180;
const py = ((1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2) * n * 256;
const x0 = Math.round(px - W / 2), y0 = Math.round(py - H / 2);
const tx0 = Math.floor(x0 / 256), ty0 = Math.floor(y0 / 256);
const tx1 = Math.floor((x0 + W - 1) / 256), ty1 = Math.floor((y0 + H - 1) / 256);

const tiles = [];
for (let ty = ty0; ty <= ty1; ty++) for (let tx = tx0; tx <= tx1; tx++) {
  const r = await fetch(`https://tile.openstreetmap.org/${Z}/${tx}/${ty}.png`, { headers: { 'User-Agent': 'static-map-build/1.0' } });
  if (!r.ok) throw new Error(`тайл ${tx}/${ty}: ${r.status}`);
  tiles.push({ input: Buffer.from(await r.arrayBuffer()), left: (tx - tx0) * 256, top: (ty - ty0) * 256 });
  await new Promise((s) => setTimeout(s, 300));
}
const big = await sharp({ create: { width: (tx1 - tx0 + 1) * 256, height: (ty1 - ty0 + 1) * 256, channels: 3, background: '#f2efe9' } })
  .composite(tiles).png().toBuffer();
await sharp(big).extract({ left: x0 - tx0 * 256, top: y0 - ty0 * 256, width: W, height: H })
  .webp({ quality: 82 }).toFile(fileURLToPath(OUT));
console.log(`map.webp ${W}×${H}, тайлов ${tiles.length}`);
