/**
 * Локальный сервер.
 *   node tools/serve.mjs            — «Деловая Жизнь» на 8080
 *   node tools/serve.mjs ref        — зеркало clubfirst на 8081
 *   node tools/serve.mjs dj 3000    — свой порт
 *
 * Два сайта — два корня и два порта, а не один корень с префиксом.
 * Оба свёрстаны на абсолютных путях (/assets/…, /wp-content/…), и под
 * префиксом любой из них потерял бы стили: браузер искал бы их от корня.
 *
 * Поддерживает Range-запросы (нужны для перемотки видео) и отдаёт
 * /путь/ как /путь/index.html — точно как боевой сайт.
 */

import http from 'node:http';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const BASE = path.resolve(fileURLToPath(new URL('..', import.meta.url)));

const SITES = {
  dj:  { dir: 'delolife',  port: 8080, name: 'Деловая Жизнь' },
  ref: { dir: 'clubfirst', port: 8081, name: 'зеркало clubfirst.ru' },
};

const args = process.argv.slice(2);
const key = SITES[args[0]] ? args.shift() : 'dj';
const site = SITES[key];
const ROOT = path.join(BASE, site.dir);
const PORT = Number(args[0] || site.port);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.htm': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.bmp': 'image/bmp',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.ogv': 'video/ogg',
  '.mov': 'video/quicktime',
  '.m4v': 'video/x-m4v',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.m4a': 'audio/mp4',
  '.ogg': 'audio/ogg',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.eot': 'application/vnd.ms-fontobject',
  '.pdf': 'application/pdf',
  '.map': 'application/json',
};

async function resolveFile(urlPath) {
  let p = decodeURIComponent(urlPath.split('?')[0].split('#')[0]);
  const parts = p.split('/').map((s) => s.replace(/[<>:"|?*]/g, '_'));
  let file = path.join(ROOT, ...parts);

  // защита от выхода за пределы каталога
  if (!file.startsWith(ROOT)) return null;

  try {
    const st = await fsp.stat(file);
    if (st.isDirectory()) {
      const idx = path.join(file, 'index.html');
      if (fs.existsSync(idx)) return idx;
      return null;
    }
    return file;
  } catch {
    // /путь без слэша -> /путь/index.html
    const idx = path.join(file, 'index.html');
    if (fs.existsSync(idx)) return idx;
    if (fs.existsSync(file + '.html')) return file + '.html';
    return null;
  }
}

const server = http.createServer(async (req, res) => {
  const file = await resolveFile(req.url);

  if (!file) {
    // у сайта клуба страница 404 своя, у зеркала — унаследованная от WP
    const notFound = path.join(ROOT, key === 'dj' ? '404' : 'error-404', 'index.html');
    if (fs.existsSync(notFound)) {
      const body = await fsp.readFile(notFound);
      res.writeHead(404, { 'Content-Type': MIME['.html'] });
      return res.end(body);
    }
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end(`404 — нет в каталоге «${site.name}»: ${req.url}`);
  }

  const st = await fsp.stat(file);
  const type = MIME[path.extname(file).toLowerCase()] || 'application/octet-stream';
  const range = req.headers.range;

  if (range) {
    const m = /bytes=(\d*)-(\d*)/.exec(range);
    let start = m[1] ? parseInt(m[1], 10) : 0;
    let end = m[2] ? parseInt(m[2], 10) : st.size - 1;
    if (start >= st.size) {
      res.writeHead(416, { 'Content-Range': `bytes */${st.size}` });
      return res.end();
    }
    res.writeHead(206, {
      'Content-Type': type,
      'Content-Range': `bytes ${start}-${end}/${st.size}`,
      'Accept-Ranges': 'bytes',
      'Content-Length': end - start + 1,
      // no-store, а не no-cache: no-cache разрешает браузеру показать
    // старую страницу при переходах назад/вперёд, из-за чего правки
    // выглядят «не применившимися»
    'Cache-Control': 'no-store, no-cache, must-revalidate',
    });
    return fs.createReadStream(file, { start, end }).pipe(res);
  }

  res.writeHead(200, {
    'Content-Type': type,
    'Content-Length': st.size,
    'Accept-Ranges': 'bytes',
    // no-store, а не no-cache: no-cache разрешает браузеру показать
    // старую страницу при переходах назад/вперёд, из-за чего правки
    // выглядят «не применившимися»
    'Cache-Control': 'no-store, no-cache, must-revalidate',
  });
  fs.createReadStream(file).pipe(res);
});

server.listen(PORT, () => {
  console.log(`${site.name} → http://localhost:${PORT}`);
  console.log(`Каталог: ${ROOT}`);
});
