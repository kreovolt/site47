/**
 * Подготовка медиа заказчика для сайта «Деловая Жизнь».
 *
 *   node tools/prepare-media.mjs [video|photos|all]
 *
 * Видео: HEVC 2160x3840 60fps 269 МБ → web-mp4 H.264 + постер.
 *        Вертикальное, поэтому делаем два варианта:
 *          dj-hero-vertical.mp4  — исходные пропорции 9:16 (мобильный герой,
 *                                  вставка «в телефоне» на десктопе)
 *          dj-hero-wide.mp4      — кроп по центру в 16:9 (фон первого экрана)
 * Фото: HEIC/JPG/PNG → webp, длинная сторона ≤ 2000, качество 82.
 */

import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ffmpegPkg from '@ffmpeg-installer/ffmpeg';
import sharp from 'sharp';
import heicConvert from 'heic-convert';

const run = promisify(execFile);
const FFMPEG = ffmpegPkg.path;

const ROOT = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const SRC = 'C:\\Users\\Максим\\Documents\\delovayadocs\\фотодж';
const OUT_VIDEO = path.join(ROOT, 'delolife', 'assets', 'video');
const OUT_PHOTO = path.join(ROOT, 'delolife', 'assets', 'photo');

const HERO_SRC = path.join(SRC, 'copy_73A1C2C5-F7CE-45F3-903F-80330A20AE01.mov');

const mode = process.argv[2] || 'all';

async function ffmpeg(args) {
  try {
    await run(FFMPEG, args, { maxBuffer: 1024 * 1024 * 64 });
  } catch (e) {
    // ffmpeg пишет прогресс в stderr и возвращает 0 — реальную ошибку ловим по коду
    if (e.code !== 0 && e.code !== undefined) throw e;
  }
}

async function doVideo() {
  await fsp.mkdir(OUT_VIDEO, { recursive: true });
  const t0 = Date.now();

  // 1. вертикальный вариант 1080x1920, без звука, 30 fps
  console.log('→ вертикальный 1080x1920…');
  await ffmpeg([
    '-y', '-i', HERO_SRC,
    '-an',
    '-vf', 'scale=1080:1920:flags=lanczos,fps=30',
    '-c:v', 'libx264', '-profile:v', 'high', '-preset', 'slow', '-crf', '26',
    '-pix_fmt', 'yuv420p', '-movflags', '+faststart',
    path.join(OUT_VIDEO, 'dj-hero-vertical.mp4'),
  ]);

  // 2. широкий вариант: центральный кроп 9:16 → 16:9, 1920x1080
  console.log('→ широкий 1920x1080 (центральный кроп)…');
  await ffmpeg([
    '-y', '-i', HERO_SRC,
    '-an',
    '-vf', 'crop=2160:1215:0:1312,scale=1920:1080:flags=lanczos,fps=30',
    '-c:v', 'libx264', '-profile:v', 'high', '-preset', 'slow', '-crf', '26',
    '-pix_fmt', 'yuv420p', '-movflags', '+faststart',
    path.join(OUT_VIDEO, 'dj-hero-wide.mp4'),
  ]);

  // 3. постеры
  console.log('→ постеры…');
  await ffmpeg([
    '-y', '-ss', '2', '-i', HERO_SRC, '-frames:v', '1',
    '-vf', 'scale=1080:1920:flags=lanczos',
    path.join(OUT_VIDEO, 'dj-hero-vertical-poster.jpg'),
  ]);
  await ffmpeg([
    '-y', '-ss', '2', '-i', HERO_SRC, '-frames:v', '1',
    '-vf', 'crop=2160:1215:0:1312,scale=1920:1080:flags=lanczos',
    path.join(OUT_VIDEO, 'dj-hero-wide-poster.jpg'),
  ]);

  for (const f of await fsp.readdir(OUT_VIDEO)) {
    const s = await fsp.stat(path.join(OUT_VIDEO, f));
    console.log(`   ${f} — ${(s.size / 1048576).toFixed(1)} МБ`);
  }
  console.log(`видео готово за ${Math.round((Date.now() - t0) / 1000)} с`);
}

async function doPhotos() {
  await fsp.mkdir(OUT_PHOTO, { recursive: true });
  const files = (await fsp.readdir(SRC)).filter((f) =>
    /\.(heic|jpe?g|png|webp)$/i.test(f)
  );
  console.log(`Фото на входе: ${files.length}`);

  let ok = 0;
  const failed = [];
  const pool = 4;
  let idx = 0;

  await Promise.all(
    Array.from({ length: pool }, async () => {
      while (idx < files.length) {
        const f = files[idx++];
        const base = f
          .replace(/\.[^.]+$/, '')
          .replace(/[^\w\-]+/g, '-')
          .replace(/-+/g, '-')
          .toLowerCase();
        const dst = path.join(OUT_PHOTO, base + '.webp');
        if (fs.existsSync(dst)) { ok++; continue; }

        try {
          let buf = await fsp.readFile(path.join(SRC, f));
          if (/\.heic$/i.test(f)) {
            buf = Buffer.from(
              await heicConvert({ buffer: buf, format: 'JPEG', quality: 0.92 })
            );
          }
          await sharp(buf)
            .rotate()
            .resize({ width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true })
            .webp({ quality: 82 })
            .toFile(dst);
          ok++;
          if (ok % 25 === 0) console.log(`   …готово ${ok}/${files.length}`);
        } catch (e) {
          failed.push(`${f} — ${e.message}`);
        }
      }
    })
  );

  const out = await fsp.readdir(OUT_PHOTO);
  let total = 0;
  for (const f of out) total += (await fsp.stat(path.join(OUT_PHOTO, f))).size;
  console.log(`\nФото готово: ${ok}, файлов ${out.length}, ${(total / 1048576).toFixed(1)} МБ`);
  if (failed.length) {
    console.log(`Не сконвертировалось: ${failed.length}`);
    for (const x of failed.slice(0, 20)) console.log('  ✗ ' + x);
  }
}

if (mode === 'video' || mode === 'all') await doVideo();
if (mode === 'photos' || mode === 'all') await doPhotos();
