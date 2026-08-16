/**
 * Проверка целостности зеркала.
 * Для каждой сохранённой страницы и каждого CSS проверяем, что все
 * ссылки на ассеты и внутренние страницы существуют на диске.
 *
 *   node tools/verify.mjs
 */

import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const OUT = path.join(ROOT, 'clubfirst');

const ASSET_RE =
  /\.(css|js|mjs|png|jpe?g|gif|webp|avif|svg|ico|bmp|mp4|webm|ogv|mov|m4v|mp3|wav|m4a|ogg|woff2?|ttf|eot|otf|pdf)$/i;

async function walk(dir, out = []) {
  for (const e of await fsp.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) await walk(p, out);
    else out.push(p);
  }
  return out;
}

function toDisk(urlPath) {
  const clean = decodeURIComponent(urlPath.split('?')[0].split('#')[0]);
  const parts = clean.split('/').map((s) => s.replace(/[<>:"|?*]/g, '_'));
  return path.join(OUT, ...parts);
}

function exists(urlPath) {
  const f = toDisk(urlPath);
  if (fs.existsSync(f) && fs.statSync(f).isFile()) return true;
  // страница -> каталог/index.html
  return fs.existsSync(path.join(f, 'index.html'));
}

const missingAssets = new Map(); // url -> сколько страниц ссылается
const missingPages = new Map();
const leakedAbsolute = new Map(); // страницы, где остались https://clubfirst.ru

function collect(map, key, page) {
  if (!map.has(key)) map.set(key, new Set());
  map.get(key).add(page);
}

const files = await walk(OUT);
const htmlFiles = files.filter((f) => f.endsWith('.html'));
const cssFiles = files.filter((f) => f.endsWith('.css'));

for (const file of [...htmlFiles, ...cssFiles]) {
  const rel = '/' + path.relative(OUT, file).split(path.sep).join('/');
  const text = await fsp.readFile(file, 'utf8').catch(() => '');
  if (!text) continue;

  if (/https?:\/\/(www\.)?clubfirst\.ru/.test(text)) {
    collect(leakedAbsolute, rel, rel);
  }

  const flat = text.replace(/\\\//g, '/').replace(/&#0?38;|&amp;/g, '&');
  const urls = new Set();

  for (const m of flat.matchAll(
    /(?:href|src|data-src|data-lazy-src|poster|data-bg|data-background)\s*=\s*["'](\/[^"'#][^"']*)["']/gi
  ))
    urls.add(m[1]);

  for (const m of flat.matchAll(/url\(\s*["']?(\/[^"')]+)["']?\s*\)/gi))
    urls.add(m[1]);

  for (const m of flat.matchAll(/srcset\s*=\s*["']([^"']+)["']/gi))
    for (const part of m[1].split(','))
      if (part.trim()) urls.add(part.trim().split(/\s+/)[0]);

  for (const u of urls) {
    if (!u.startsWith('/')) continue;
    // динамика WordPress — в статике её нет по определению
    if (/^\/(wp-admin|wp-json|wp-login|feed|xmlrpc)/i.test(u)) continue;
    if (u.includes('/feed/')) continue;
    if (exists(u)) continue;
    if (ASSET_RE.test(u.split('?')[0])) collect(missingAssets, u, rel);
    else collect(missingPages, u, rel);
  }
}

const fmt = (map, title, limit = 40) => {
  console.log(`\n${title}: ${map.size}`);
  const sorted = [...map.entries()].sort((a, b) => b[1].size - a[1].size);
  for (const [u, pages] of sorted.slice(0, limit)) {
    console.log(`  ${u}  (ссылок со страниц: ${pages.size})`);
  }
  if (sorted.length > limit) console.log(`  … и ещё ${sorted.length - limit}`);
};

console.log(`Страниц: ${htmlFiles.length}, CSS: ${cssFiles.length}`);
console.log(`Всего файлов в зеркале: ${files.length}`);
fmt(missingAssets, 'ОТСУТСТВУЮЩИЕ АССЕТЫ');
fmt(missingPages, 'ОТСУТСТВУЮЩИЕ ВНУТРЕННИЕ СТРАНИЦЫ');
console.log(
  `\nФайлов с недопереписанными абсолютными ссылками: ${leakedAbsolute.size}`
);
for (const k of [...leakedAbsolute.keys()].slice(0, 20)) console.log('  ' + k);
