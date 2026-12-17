/**
 * Чистый знак клуба: tools/logo/src/logo-original.png → delolife/assets/logo.png
 *
 * Зачем. Исходник (520×456, снят с delolife.club) грязный: вдоль каждого
 * контура в 2–3 px лежит бледный «двойник» (альфа 1–5), а под «ЖИЗНЬ» —
 * полупрозрачные пятна, следы вырезания фона. На светлом их не видно,
 * а на тёмной заставке светлый знак со свечением показывал их кривыми
 * линиями по бортам. И 520 px мало для телефонов с плотным экраном:
 * знак растягивался и мылился.
 *
 * Как.
 * 1. Берём только альфу (знак везде идёт маской, цвет задаёт CSS).
 * 2. Связные области: оставляем только те, где есть «тело» знака
 *    (альфа > 200), — отдельные пятна уходят целиком.
 * 3. В оставшихся гасим всё, что дальше 1 px от тела: сглаживание края
 *    остаётся, двойники контура — нет.
 * 4. Увеличиваем ×2 (1040×912) бикубикой и делаем край круче — переход
 *    ~1,5 px вместо размытых 3–4: на любом экране край чёткий, а форма
 *    букв не меняется (это не перерисовка и не обводка).
 * Пропорции прежние — области частей знака в заставке (проценты в
 * site.css) остаются верны.
 *
 * Запуск: node tools/logo/clean-logo.mjs
 */
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.resolve(fileURLToPath(new URL('../..', import.meta.url)));
const SRC = path.join(ROOT, 'tools/logo/src/logo-original.png');
const OUT = path.join(ROOT, 'delolife/assets/logo.png');
const SCALE = 2;        // 1040 px: заставка на телефоне с плотным экраном — до ~700 px
const BODY = 200;          // альфа «тела» знака
const RAMP = [60, 195];    // край после увеличения: ниже — 0, выше — 255

const { data, info } = await sharp(SRC).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H, channels: C } = info;
const a = new Uint8Array(W * H);
for (let i = 0; i < W * H; i++) a[i] = data[i * C + 3];

// 2. связные области (8 соседей) без тела — прочь
const comp = new Int32Array(W * H).fill(-1);
const keep = [];
for (let s = 0; s < W * H; s++) {
  if (!a[s] || comp[s] !== -1) continue;
  const id = keep.length; let body = false; const stack = [s]; comp[s] = id;
  while (stack.length) {
    const p = stack.pop(); if (a[p] > BODY) body = true;
    const x = p % W, y = (p / W) | 0;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue;
      const q = yy * W + xx; if (a[q] && comp[q] === -1) { comp[q] = id; stack.push(q); }
    }
  }
  keep.push(body);
}
// 3. только тело и его край в 1 px
const out = new Uint8Array(W * H);
let dropped = 0;
for (let p = 0; p < W * H; p++) {
  if (!a[p]) continue;
  if (!keep[comp[p]]) { dropped++; continue; }
  if (a[p] > BODY) { out[p] = a[p]; continue; }
  const x = p % W, y = (p / W) | 0; let near = false;
  for (let dy = -1; dy <= 1 && !near; dy++) for (let dx = -1; dx <= 1; dx++) {
    const xx = x + dx, yy = y + dy;
    if (xx >= 0 && yy >= 0 && xx < W && yy < H && a[yy * W + xx] > BODY) { near = true; break; }
  }
  if (near) out[p] = a[p]; else dropped++;
}

// 4. ×2 и крутой край
// крутизну края — вручную: .linear() у sharp отдаёт float, и сырой буфер ломается
const big = await sharp(Buffer.from(out), { raw: { width: W, height: H, channels: 1 } })
  .resize(W * SCALE, H * SCALE, { kernel: 'cubic' }).extractChannel(0).raw().toBuffer(); // иначе sharp вернёт 3 канала
const alpha = Buffer.alloc(big.length);
for (let i = 0; i < big.length; i++) {
  alpha[i] = Math.max(0, Math.min(255, Math.round((big[i] - RAMP[0]) * 255 / (RAMP[1] - RAMP[0]))));
}
if (alpha.length !== W * SCALE * H * SCALE) throw new Error('неожиданный размер буфера ' + alpha.length);
await sharp({ create: { width: W * SCALE, height: H * SCALE, channels: 3, background: '#000' } })
  .joinChannel(alpha, { raw: { width: W * SCALE, height: H * SCALE, channels: 1 } })
  .png({ compressionLevel: 9, palette: false }).toFile(OUT);
console.log(`logo.png: ${W * SCALE}×${H * SCALE}, убрано пикселей мусора: ${dropped}`);
