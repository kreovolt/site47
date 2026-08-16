/**
 * Полное зеркало clubfirst.ru (WordPress + Elementor).
 *
 * Принцип: сохраняем ТОЧНУЮ структуру путей сайта, поэтому все
 * корне-относительные ссылки (/wp-content/...) работают как есть.
 * Единственная правка — абсолютные ссылки https://clubfirst.ru/... → /...
 * (включая JSON-экранированный вид https:\/\/clubfirst.ru\/...).
 * HTML больше ничем не трогается: разметка, инлайн-стили, data-атрибуты
 * Elementor (анимации, motion effects), srcset — всё сохраняется байт-в-байт.
 */

import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const OUT = path.join(ROOT, 'clubfirst');
const STATE_DIR = path.join(ROOT, '.mirror');
const HOST = 'clubfirst.ru';
const ORIGIN = `https://${HOST}`;

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const HEADERS = {
  'User-Agent': UA,
  Cookie: 'beget=begetok',
  Accept: '*/*',
  'Accept-Language': 'ru-RU,ru;q=0.9,en;q=0.8',
};

const CONCURRENCY = 6;
const RETRIES = 3;

const ASSET_EXT = new Set(
  ('css js mjs map png jpg jpeg gif webp avif svg ico bmp tiff ' +
    'mp4 webm ogv mov m4v mp3 wav m4a ogg ' +
    'woff woff2 ttf eot otf ' +
    'pdf json xml txt zip rar doc docx xls xlsx ppt pptx csv').split(' ')
);

// Пути, которые не качаем вовсе
const SKIP_RE =
  /^\/(wp-admin|wp-login\.php|wp-cron\.php|xmlrpc\.php|wp-json|feed|comments\/feed|\?)/i;

/* ------------------------------------------------------------------ */
/* состояние                                                           */
/* ------------------------------------------------------------------ */

const queue = [];            // { url, type: 'page' | 'asset' }
const seen = new Set();      // нормализованные URL, уже поставленные в очередь
const done = new Map();      // url -> { file, size, status }
const failed = new Map();    // url -> причина
const externals = new Set(); // сторонние хосты (не качаем, оставляем как есть)

let started = 0;
let finished = 0;
let bytes = 0;

/* ------------------------------------------------------------------ */
/* утилиты                                                             */
/* ------------------------------------------------------------------ */

const log = (msg) => {
  const line = `[${new Date().toISOString().slice(11, 19)}] ${msg}`;
  console.log(line);
  fs.appendFileSync(path.join(STATE_DIR, 'mirror.log'), line + '\n');
};

/** Убираем query/hash, приводим к абсолютному виду. */
function normalize(raw, base = ORIGIN) {
  let u;
  try {
    u = new URL(raw, base);
  } catch {
    return null;
  }
  if (u.protocol !== 'http:' && u.protocol !== 'https:') return null;
  u.hash = '';
  u.protocol = 'https:';
  return u;
}

function isSameOrigin(u) {
  return u.hostname === HOST || u.hostname === `www.${HOST}`;
}

function extOf(pathname) {
  const last = pathname.split('/').pop() || '';
  const i = last.lastIndexOf('.');
  if (i <= 0) return '';
  return last.slice(i + 1).toLowerCase();
}

function classify(u) {
  const ext = extOf(u.pathname);
  if (!ext) return 'page';
  if (ASSET_EXT.has(ext)) return 'asset';
  if (ext === 'php' || ext === 'html' || ext === 'htm') return 'page';
  return 'asset';
}

/** URL -> путь на диске. Структура сайта сохраняется 1:1. */
function localPath(u, type) {
  let p = decodeURIComponent(u.pathname);
  if (type === 'page') {
    if (p.endsWith('/')) p += 'index.html';
    else if (!/\.(html?|php)$/i.test(p)) p += '/index.html';
    else p = p.replace(/\.php$/i, '.html');
  }
  // запрещённые в Windows символы
  const parts = p.split('/').map((s) => s.replace(/[<>:"|?*]/g, '_'));
  return path.join(OUT, ...parts);
}

function enqueue(u, type) {
  const key = u.origin + u.pathname;
  if (seen.has(key)) return;
  seen.add(key);
  queue.push({ url: u, type });
}

/** Добавляет найденный URL в очередь (или в список внешних). */
function consider(raw, base) {
  const u = normalize(raw, base);
  if (!u) return;
  if (!isSameOrigin(u)) {
    externals.add(u.hostname);
    return;
  }
  u.hostname = HOST;
  if (SKIP_RE.test(u.pathname)) return;
  if (u.search) {
    // динамика (?s=, ?p=, ?add-to-cart=) — не страница-файл
    const ext = extOf(u.pathname);
    if (!ext || !ASSET_EXT.has(ext)) return;
  }
  enqueue(u, classify(u));
}

/* ------------------------------------------------------------------ */
/* переписывание ссылок                                                */
/* ------------------------------------------------------------------ */

function rewrite(text) {
  return (
    text
      // JSON-экранированный вид: https:\/\/clubfirst.ru\/x  ->  \/x
      .replace(/https?:\\\/\\\/(www\.)?clubfirst\.ru/g, '')
      // обычный абсолютный
      .replace(/https?:\/\/(www\.)?clubfirst\.ru/g, '')
      // протокол-относительный //clubfirst.ru (но не network.clubfirst.ru)
      .replace(/(^|[^\w.\-\\])\/\/(www\.)?clubfirst\.ru/g, '$1')
      .replace(/([^\w.\-])\\\/\\\/(www\.)?clubfirst\.ru/g, '$1')
  );
}

/* ------------------------------------------------------------------ */
/* извлечение ссылок                                                   */
/* ------------------------------------------------------------------ */

/** Нормализуем JSON-экранирование и HTML-энтити для поиска URL. */
function scanText(text, baseUrl) {
  const flat = text.replace(/\\\//g, '/').replace(/&#0?38;|&amp;/g, '&');

  // 1. абсолютные и протокол-относительные ссылки на наш хост
  for (const m of flat.matchAll(
    /(?:https?:)?\/\/(?:www\.)?clubfirst\.ru\/[^\s"'`<>()\[\]{},\\]*/g
  )) {
    consider(m[0].startsWith('//') ? 'https:' + m[0] : m[0], baseUrl);
  }

  // 2. корне-относительные в атрибутах и css url()
  for (const m of flat.matchAll(
    /(?:href|src|data-src|data-lazy-src|content|poster|action|data-bg|data-background)\s*=\s*["'](\/[^"']*)["']/gi
  )) {
    consider(m[1], baseUrl);
  }
  for (const m of flat.matchAll(/url\(\s*["']?(\/[^"')]+)["']?\s*\)/gi)) {
    consider(m[1], baseUrl);
  }

  // 3. srcset — список "url 320w, url 640w"
  for (const m of flat.matchAll(/srcset\s*=\s*["']([^"']+)["']/gi)) {
    for (const part of m[1].split(',')) {
      const cand = part.trim().split(/\s+/)[0];
      if (cand) consider(cand, baseUrl);
    }
  }

  // 4. внешние хосты — только учёт
  for (const m of flat.matchAll(/https?:\/\/([a-z0-9.\-]+)/gi)) {
    if (!m[1].endsWith(HOST)) externals.add(m[1]);
  }
}

/** Ссылки внутри CSS: url(...) и @import, относительные к самому файлу. */
function scanCss(text, cssUrl) {
  for (const m of text.matchAll(/url\(\s*(['"]?)([^'")]+)\1\s*\)/gi)) {
    const raw = m[2].trim();
    if (!raw || raw.startsWith('data:') || raw.startsWith('#')) continue;
    consider(raw, cssUrl);
  }
  for (const m of text.matchAll(/@import\s+(?:url\()?\s*['"]([^'"]+)['"]/gi)) {
    consider(m[1], cssUrl);
  }
}

/* ------------------------------------------------------------------ */
/* загрузка                                                            */
/* ------------------------------------------------------------------ */

async function fetchWithRetry(url) {
  let lastErr;
  for (let i = 0; i < RETRIES; i++) {
    try {
      const res = await fetch(url, {
        headers: HEADERS,
        redirect: 'follow',
        signal: AbortSignal.timeout(120000),
      });
      if (res.status === 429 || res.status >= 500) {
        lastErr = new Error(`HTTP ${res.status}`);
        await new Promise((r) => setTimeout(r, 1500 * (i + 1)));
        continue;
      }
      return res;
    } catch (e) {
      lastErr = e;
      await new Promise((r) => setTimeout(r, 800 * (i + 1)));
    }
  }
  throw lastErr;
}

async function handle(job) {
  const { url, type } = job;
  const href = url.origin + url.pathname + url.search;
  const file = localPath(url, type);

  // резюмируемость: уже скачано — только достаём ссылки из HTML/CSS
  let cached = null;
  if (fs.existsSync(file) && fs.statSync(file).size > 0) {
    const ext = extOf(url.pathname);
    if (type === 'page' || ext === 'css') {
      cached = await fsp.readFile(file, 'utf8');
    } else {
      done.set(href, { file, size: fs.statSync(file).size, status: 'cached' });
      return;
    }
  }

  let body, contentType;
  if (cached !== null) {
    body = cached;
    contentType = type === 'page' ? 'text/html' : 'text/css';
  } else {
    const res = await fetchWithRetry(href);
    if (!res.ok) {
      failed.set(href, `HTTP ${res.status}`);
      return;
    }
    contentType = (res.headers.get('content-type') || '').toLowerCase();
    const buf = Buffer.from(await res.arrayBuffer());
    bytes += buf.length;

    const isText =
      contentType.includes('text/') ||
      contentType.includes('javascript') ||
      contentType.includes('json') ||
      contentType.includes('xml') ||
      contentType.includes('svg');

    await fsp.mkdir(path.dirname(file), { recursive: true });

    if (isText) {
      body = buf.toString('utf8');
      await fsp.writeFile(file, rewrite(body), 'utf8');
    } else {
      await fsp.writeFile(file, buf);
    }
    done.set(href, { file, size: buf.length, status: res.status });
  }

  // разбор содержимого на новые ссылки
  if (typeof body === 'string') {
    if (contentType.includes('html') || type === 'page') {
      scanText(body, href);
    } else if (contentType.includes('css') || extOf(url.pathname) === 'css') {
      scanCss(body, href);
      scanText(body, href);
    } else if (
      contentType.includes('javascript') ||
      extOf(url.pathname) === 'js'
    ) {
      scanText(body, href);
    }
  }
}

/* ------------------------------------------------------------------ */
/* оркестрация                                                         */
/* ------------------------------------------------------------------ */

async function loadSitemaps() {
  const index = 'https://clubfirst.ru/sitemap_index.xml';
  const res = await fetchWithRetry(index);
  const xml = await res.text();
  const maps = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const urls = [];
  for (const m of maps) {
    const r = await fetchWithRetry(m);
    const t = await r.text();
    for (const mm of t.matchAll(/<loc>([^<]+)<\/loc>/g)) urls.push(mm[1]);
  }
  return urls;
}

async function run() {
  await fsp.mkdir(STATE_DIR, { recursive: true });
  await fsp.mkdir(OUT, { recursive: true });

  log('Читаю карту сайта…');
  const pages = await loadSitemaps();
  log(`Страниц в sitemap: ${pages.length}`);
  for (const p of pages) consider(p, ORIGIN);
  consider(ORIGIN + '/', ORIGIN);

  const workers = Array.from({ length: CONCURRENCY }, async () => {
    for (;;) {
      const job = queue.shift();
      if (!job) {
        // ждём, вдруг другие воркеры добавят задач
        if (started === finished) return;
        await new Promise((r) => setTimeout(r, 200));
        continue;
      }
      started++;
      try {
        await handle(job);
      } catch (e) {
        failed.set(job.url.href, String(e && e.message ? e.message : e));
      }
      finished++;
      if (finished % 25 === 0) {
        log(
          `готово ${finished} / в очереди ${queue.length} / ` +
            `${(bytes / 1048576).toFixed(1)} МБ / ошибок ${failed.size}`
        );
      }
    }
  });

  await Promise.all(workers);

  const manifest = {
    generated: new Date().toISOString(),
    origin: ORIGIN,
    files: done.size,
    bytes,
    failed: Object.fromEntries(failed),
    externalHosts: [...externals].sort(),
  };
  await fsp.writeFile(
    path.join(STATE_DIR, 'manifest.json'),
    JSON.stringify(manifest, null, 2),
    'utf8'
  );
  await fsp.writeFile(
    path.join(STATE_DIR, 'files.txt'),
    [...done.keys()].sort().join('\n'),
    'utf8'
  );

  log('─'.repeat(60));
  log(`ГОТОВО. Файлов: ${done.size}, объём: ${(bytes / 1048576).toFixed(1)} МБ`);
  log(`Ошибок: ${failed.size}`);
  if (failed.size) for (const [u, r] of failed) log(`  ✗ ${u} — ${r}`);
}

run().catch((e) => {
  log('ФАТАЛЬНО: ' + e.stack);
  process.exit(1);
});
