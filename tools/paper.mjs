/**
 * Бумажная фактура: выбор исходника и подготовка бесшовной плитки.
 *
 *   node tools/paper.mjs sheet        — контактный лист всех текстур
 *   node tools/paper.mjs make <N>     — сделать плитку из Paper-N
 *
 * Что делаем с исходником:
 *   1. режем до плитки 512×512 (исходники 4–9 МБ, для фона это перебор);
 *   2. обесцвечиваем — цвет бумаги задаётся палитрой в CSS, а не картинкой;
 *   3. сжимаем контраст: нужна фактура, а не рисунок — иначе текст ляжет
 *      на пятна и потеряет читаемость;
 *   4. сохраняем в webp, он для шума в разы легче png.
 */

import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const SRC = 'C:\\Users\\Максим\\Pictures\\DesignPhoto\\seamless-paper-texture-2025-08-21-00-55-27-utc\\Seamless-Paper';
const OUT = path.join(ROOT, 'delolife', 'assets', 'paper');

const mode = process.argv[2] || 'sheet';

const files = fs.readdirSync(SRC)
  .filter((f) => /^Paper-\d+\.png$/i.test(f))
  .sort((a, b) => parseInt(a.match(/\d+/)) - parseInt(b.match(/\d+/)));

async function sheet() {
  const CELL = 260, COLS = 4, PAD = 8, LABEL = 18;
  const rows = Math.ceil(files.length / COLS);
  const comp = [];
  for (let i = 0; i < files.length; i++) {
    const x = PAD + (i % COLS) * (CELL + PAD);
    const y = PAD + Math.floor(i / COLS) * (CELL + PAD + LABEL);
    const buf = await sharp(path.join(SRC, files[i]))
      .resize(CELL, CELL, { fit: 'cover' }).jpeg({ quality: 85 }).toBuffer();
    comp.push({ input: buf, top: y, left: x });
    comp.push({
      input: Buffer.from(`<svg width="${CELL}" height="${LABEL}"><rect width="${CELL}" height="${LABEL}" fill="#1c1b19"/><text x="4" y="13" font-family="monospace" font-size="12" fill="#fff">${files[i]}</text></svg>`),
      top: y + CELL, left: x,
    });
  }
  const out = path.join(ROOT, '.mirror', 'paper-sheet.jpg');
  await sharp({
    create: { width: COLS * (CELL + PAD) + PAD, height: rows * (CELL + PAD + LABEL) + PAD, channels: 3, background: '#8a8580' },
  }).composite(comp).jpeg({ quality: 88 }).toFile(out);

  const m = await sharp(path.join(SRC, files[0])).metadata();
  console.log(`Исходник: ${m.width}×${m.height}`);
  console.log(`Лист: ${out}`);
}

async function make() {
  const n = process.argv[3];
  if (!n) { console.log('укажите номер: node tools/paper.mjs make 7'); return; }
  const src = path.join(SRC, `Paper-${n}.png`);
  if (!fs.existsSync(src)) { console.log(`нет ${src}`); return; }
  await fsp.mkdir(OUT, { recursive: true });

  const TILE = 512;

  // Два прохода намеренно: sharp применяет операции в своём внутреннем
  // порядке, а не в порядке вызова, и normalise отрабатывал ПОСЛЕ linear,
  // возвращая контраст обратно. Через промежуточный буфер порядок жёсткий.
  const norm = await sharp(src)
    .resize(TILE, TILE, { fit: 'cover' })
    .greyscale()
    .normalise()
    .png()
    .toBuffer();

  // Плитка под режим multiply, а не overlay.
  //
  // Overlay на светлой основе математически сжимает фактуру: при фоне 240
  // весь диапазон плитки укладывается в 233–246 — 13 уровней из 255,
  // текстуры фактически не видно.
  //
  // Multiply сохраняет размах, но затемняет. Поэтому плитку держим в
  // светлом диапазоне 198–255: тёмные волокна видны, а средняя близка
  // к белому, и общий сдвиг тона мал. Остаток компенсируем цветом фона.
  // Кривая с наклоном >1: светлая часть уходит в чистый белый, тёмные
  // волокна сохраняются. Средняя близка к 255 — значит multiply почти
  // не сдвинет тон, а редкие тёмные точки будут отчётливо видны.
  const buf = await sharp(norm)
    .linear(1.9, 108)
    .webp({ quality: 86, effort: 6 })
    .toBuffer();

  const out = path.join(OUT, 'paper-tile.webp');
  await fsp.writeFile(out, buf);

  const st = await sharp(buf).stats();
  const ch = st.channels[0];
  console.log(`paper-tile.webp  ${TILE}×${TILE}  ${(buf.length / 1024).toFixed(0)} КБ`);
  console.log(`яркость: min ${ch.min}, max ${ch.max}, средняя ${Math.round(ch.mean)}`);
  console.log(`разброс: ${ch.max - ch.min} (чем меньше, тем безопаснее для текста)`);

  // предпросмотр: плитка 2×2, чтобы увидеть стыки
  await sharp({ create: { width: TILE * 2, height: TILE * 2, channels: 3, background: '#ffffff' } })
    .composite([
      { input: buf, top: 0, left: 0 }, { input: buf, top: 0, left: TILE },
      { input: buf, top: TILE, left: 0 }, { input: buf, top: TILE, left: TILE },
    ])
    .jpeg({ quality: 90 })
    .toFile(path.join(ROOT, '.mirror', 'paper-preview.jpg'));
  console.log('Стыковка 2×2: .mirror/paper-preview.jpg');
}

/**
 * Плитка для боковых полей: цвет сохраняем — там и живёт характер
 * газетной бумаги с проступающим набором. Слегка высветляем и
 * приглушаем насыщенность, чтобы поля не спорили с полосой.
 *   node tools/paper.mjs side 12
 */
async function side() {
  const n = process.argv[3] || '12';
  const src = path.join(SRC, `Paper-${n}.png`);
  if (!fs.existsSync(src)) { console.log(`нет ${src}`); return; }
  await fsp.mkdir(OUT, { recursive: true });

  const TILE = 460;
  const buf = await sharp(src)
    .resize(TILE, TILE, { fit: 'cover' })
    .modulate({ brightness: 1.06, saturation: 0.72 })
    .webp({ quality: 82, effort: 6 })
    .toBuffer();

  const out = path.join(OUT, 'paper-side.webp');
  await fsp.writeFile(out, buf);

  const st = await sharp(buf).stats();
  const [r, g, b] = st.channels.map((c) => Math.round(c.mean));
  console.log(`paper-side.webp  ${TILE}×${TILE}  ${(buf.length / 1024).toFixed(0)} КБ`);
  console.log(`средний тон: rgb(${r}, ${g}, ${b})`);

  await sharp({ create: { width: TILE * 2, height: TILE * 2, channels: 3, background: '#fff' } })
    .composite([
      { input: buf, top: 0, left: 0 }, { input: buf, top: 0, left: TILE },
      { input: buf, top: TILE, left: 0 }, { input: buf, top: TILE, left: TILE },
    ])
    .jpeg({ quality: 90 })
    .toFile(path.join(ROOT, '.mirror', 'paper-side-preview.jpg'));
  console.log('Стыковка 2×2: .mirror/paper-side-preview.jpg');
}

if (mode === 'sheet') await sheet();
else if (mode === 'make') await make();
else if (mode === 'side') await side();
else console.log('режимы: sheet | make <N> | side <N>');
