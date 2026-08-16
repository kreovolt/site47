/**
 * Сравнение кандидатов на боковую фактуру — одна картинка рядом.
 *   node tools/paper-pick.mjs 12 6 16 9
 */
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const SRC = 'C:\\Users\\Максим\\Pictures\\DesignPhoto\\seamless-paper-texture-2025-08-21-00-55-27-utc\\Seamless-Paper';

const nums = process.argv.slice(2).length ? process.argv.slice(2) : ['12', '6', '16', '9'];
const CELL = 280, PAD = 8, LABEL = 20;

const comp = [];
for (let i = 0; i < nums.length; i++) {
  const x = PAD + i * (CELL + PAD);
  const buf = await sharp(path.join(SRC, `Paper-${nums[i]}.png`))
    .resize(CELL, CELL, { fit: 'cover' })
    .jpeg({ quality: 88 })
    .toBuffer();
  comp.push({ input: buf, top: PAD, left: x });
  comp.push({
    input: Buffer.from(
      `<svg width="${CELL}" height="${LABEL}"><rect width="${CELL}" height="${LABEL}" fill="#111"/>` +
      `<text x="5" y="14" font-family="monospace" font-size="13" fill="#fff">Paper-${nums[i]}</text></svg>`
    ),
    top: PAD + CELL, left: x,
  });
}

const out = path.join(ROOT, '.mirror', 'paper-candidates.jpg');
await sharp({
  create: { width: nums.length * (CELL + PAD) + PAD, height: CELL + LABEL + PAD * 2, channels: 3, background: '#8a8580' },
})
  .composite(comp)
  .jpeg({ quality: 92 })
  .toFile(out);

console.log('Кандидаты: ' + out);
