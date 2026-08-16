/**
 * Контактный лист всех фото заказчика — одна картинка со всеми кадрами
 * и подписями-индексами, чтобы быстро выбрать пригодные.
 *
 *   node tools/contact-sheet.mjs
 */
import fsp from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const SRC = path.join(ROOT, 'delolife', 'assets', 'photo');
const OUT = path.join(ROOT, '.mirror', 'contact-sheet.jpg');
const INDEX = path.join(ROOT, '.mirror', 'contact-sheet.txt');

const CELL = 200;
const COLS = 12;
const PAD = 4;
const LABEL = 16;

const files = (await fsp.readdir(SRC)).filter((f) => f.endsWith('.webp')).sort();
const rows = Math.ceil(files.length / COLS);
const W = COLS * (CELL + PAD) + PAD;
const H = rows * (CELL + PAD + LABEL) + PAD;

console.log(`${files.length} фото → сетка ${COLS}×${rows}, холст ${W}×${H}`);

const composites = [];
const legend = [];

for (let i = 0; i < files.length; i++) {
  const col = i % COLS;
  const row = Math.floor(i / COLS);
  const x = PAD + col * (CELL + PAD);
  const y = PAD + row * (CELL + PAD + LABEL);

  try {
    const buf = await sharp(path.join(SRC, files[i]))
      .resize(CELL, CELL, { fit: 'cover' })
      .jpeg({ quality: 78 })
      .toBuffer();
    composites.push({ input: buf, top: y, left: x });
  } catch (e) {
    console.log(`  пропуск ${files[i]}: ${e.message}`);
    continue;
  }

  const label = String(i + 1).padStart(3, '0');
  const svg = Buffer.from(
    `<svg width="${CELL}" height="${LABEL}"><rect width="${CELL}" height="${LABEL}" fill="#111"/>` +
      `<text x="3" y="12" font-family="monospace" font-size="11" fill="#fff">${label} ${files[i].replace('.webp', '').slice(0, 24)}</text></svg>`
  );
  composites.push({ input: svg, top: y + CELL, left: x });
  legend.push(`${label}  ${files[i]}`);
}

await sharp({
  create: { width: W, height: H, channels: 3, background: '#1c1b19' },
})
  .composite(composites)
  .jpeg({ quality: 82 })
  .toFile(OUT);

await fsp.writeFile(INDEX, legend.join('\n'), 'utf8');

const st = await fsp.stat(OUT);
console.log(`Готово: ${OUT} (${(st.size / 1048576).toFixed(1)} МБ)`);
console.log(`Список: ${INDEX}`);
