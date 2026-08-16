/**
 * Добор ассетов, которые не видно статическим разбором HTML:
 * webpack-чанки Elementor (имена собираются в рантайме) и файлы
 * из assets/lib, подключаемые по условию.
 *
 * Ищем в уже скачанных .js строковые литералы вида
 *   "video.78c625e89ab767d621c5.bundle.min.js"
 * и резолвим их относительно каталога самого .js (webpack publicPath).
 *
 *   node tools/mirror-chunks.mjs
 */

import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const OUT = path.join(ROOT, 'clubfirst');
const HOST = 'clubfirst.ru';

const HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  Cookie: 'beget=begetok',
};

function rewrite(t) {
  return t
    .replace(/https?:\\\/\\\/(www\.)?clubfirst\.ru/g, '')
    .replace(/https?:\/\/(www\.)?clubfirst\.ru/g, '')
    .replace(/(^|[^\w.\-\\])\/\/(www\.)?clubfirst\.ru/g, '$1');
}

async function walk(dir, out = []) {
  for (const e of await fsp.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) await walk(p, out);
    else out.push(p);
  }
  return out;
}

const wanted = new Set();

function addUrl(u) {
  if (!u.startsWith('/')) return;
  wanted.add(u.split('?')[0]);
}

async function discover() {
  const files = (await walk(OUT)).filter((f) => /\.(js|css|html)$/i.test(f));

  for (const file of files) {
    const text = await fsp.readFile(file, 'utf8').catch(() => '');
    if (!text) continue;

    // каталог этого файла в терминах URL сайта
    const urlDir =
      '/' +
      path
        .relative(OUT, path.dirname(file))
        .split(path.sep)
        .join('/');

    // 1. webpack-чанки: <имя>.<hash20>.bundle.min.js
    for (const m of text.matchAll(
      /["']([\w.\-]+\.[a-f0-9]{16,32}\.bundle(?:\.min)?\.js)["']/g
    )) {
      addUrl(`${urlDir}/${m[1]}`.replace(/\/+/g, '/'));
    }

    // 2. чанки без хеша, но с явным .bundle.min.js
    for (const m of text.matchAll(/["']([\w.\-]+\.bundle\.min\.js)["']/g)) {
      addUrl(`${urlDir}/${m[1]}`.replace(/\/+/g, '/'));
    }

    // 3. ссылки на assets/lib/... и подобные внутри JS
    for (const m of text.matchAll(
      /["'](\/wp-(?:content|includes)\/[\w.\-\/]+\.(?:js|css|woff2?|ttf|svg|png|gif|json))(?:\?[^"']*)?["']/g
    )) {
      addUrl(m[1]);
    }
  }
}

async function download() {
  const missing = [...wanted].filter((u) => {
    const f = path.join(OUT, ...decodeURIComponent(u).split('/'));
    return !fs.existsSync(f) || fs.statSync(f).size === 0;
  });

  console.log(`Кандидатов: ${wanted.size}, отсутствует: ${missing.length}`);

  let ok = 0;
  const gone = [];
  const pool = 8;
  let idx = 0;

  await Promise.all(
    Array.from({ length: pool }, async () => {
      while (idx < missing.length) {
        const u = missing[idx++];
        const href = `https://${HOST}${u}`;
        try {
          const res = await fetch(href, {
            headers: HEADERS,
            signal: AbortSignal.timeout(60000),
          });
          if (!res.ok) {
            gone.push(`${res.status} ${u}`);
            continue;
          }
          const buf = Buffer.from(await res.arrayBuffer());
          const file = path.join(OUT, ...decodeURIComponent(u).split('/'));
          await fsp.mkdir(path.dirname(file), { recursive: true });
          if (/\.(js|css|json|svg)$/i.test(u)) {
            await fsp.writeFile(file, rewrite(buf.toString('utf8')), 'utf8');
          } else {
            await fsp.writeFile(file, buf);
          }
          ok++;
          console.log(`  + ${u} (${buf.length} b)`);
        } catch (e) {
          gone.push(`ERR ${u} — ${e.message}`);
        }
      }
    })
  );

  console.log(`\nСкачано: ${ok}`);
  if (gone.length) {
    console.log(`Недоступно на сервере: ${gone.length}`);
    for (const g of gone) console.log('  ✗ ' + g);
  }
}

await discover();
await download();
