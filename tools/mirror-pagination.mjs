/**
 * Страницы пагинации архивов (/portfolio/page/2/ и т.д.).
 *
 * Тема листает архивы через AJAX «Загрузить еще», поэтому ссылок на
 * страницы глубже второй в HTML нет — статический краулер их не видит,
 * хотя WordPress отдаёт их по прямому URL.
 *
 * ВАЖНО: WordPress отвечает 200 на /любая-страница/page/N/ для любого N,
 * возвращая ту же самую страницу. Поэтому одного кода 200 мало —
 * сравниваем содержимое:
 *   • page/2 совпадает с базовой страницей  → это не архив, пропускаем;
 *   • page/N совпадает с page/N-1           → пагинация кончилась, стоп.
 * Сравниваем по хешу тела <body> без <head>, где меняются canonical и og:url.
 *
 *   node tools/mirror-pagination.mjs
 */

import crypto from 'node:crypto';
import fsp from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const OUT = path.join(ROOT, 'clubfirst');

const HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  Cookie: 'beget=begetok',
};

const MAX_PAGE = 200; // предохранитель

function rewrite(t) {
  return t
    .replace(/https?:\\\/\\\/(www\.)?clubfirst\.ru/g, '')
    .replace(/https?:\/\/(www\.)?clubfirst\.ru/g, '')
    .replace(/(^|[^\w.\-\\])\/\/(www\.)?clubfirst\.ru/g, '$1');
}

/** Отпечаток содержимого: только <body>, без head с canonical/og:url. */
function fingerprint(html) {
  const m = /<body[^>]*>([\s\S]*)<\/body>/i.exec(html);
  const body = m ? m[1] : html;
  return crypto.createHash('sha1').update(body).digest('hex');
}

async function walk(dir, out = []) {
  for (const e of await fsp.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) await walk(p, out);
    else out.push(p);
  }
  return out;
}

async function get(urlPath) {
  try {
    const res = await fetch('https://clubfirst.ru' + urlPath, {
      headers: HEADERS,
      redirect: 'manual',
      signal: AbortSignal.timeout(60000),
    });
    if (res.status !== 200) return null;
    return await res.text();
  } catch {
    return null;
  }
}

async function save(urlPath, html) {
  const file = path.join(OUT, ...urlPath.split('/').filter(Boolean), 'index.html');
  await fsp.mkdir(path.dirname(file), { recursive: true });
  await fsp.writeFile(file, rewrite(html), 'utf8');
}

// 1. кандидаты = все сохранённые страницы
const files = await walk(OUT);
const bases = files
  .filter((f) => f.endsWith('index.html'))
  .map((f) => {
    const rel = path.relative(OUT, path.dirname(f)).split(path.sep).join('/');
    return rel ? `/${rel}/` : '/';
  })
  .filter((p) => !p.includes('/page/'));

console.log(`Проверяю ${bases.length} страниц на реальную пагинацию…`);

// 2. настоящий архив = page/2 отличается от базовой страницы
const archives = [];
let idx = 0;
let checked = 0;

await Promise.all(
  Array.from({ length: 10 }, async () => {
    while (idx < bases.length) {
      const base = bases[idx++];
      const page2 = await get(`${base}page/2/`);
      checked++;
      if (checked % 100 === 0) console.log(`  …проверено ${checked}`);
      if (!page2) continue;

      const localBase = await fsp
        .readFile(path.join(OUT, ...base.split('/').filter(Boolean), 'index.html'), 'utf8')
        .catch(() => '');
      // локальная копия уже переписана, поэтому сравниваем переписанную версию
      if (localBase && fingerprint(rewrite(page2)) === fingerprint(localBase)) continue;

      archives.push([base, page2]);
    }
  })
);

console.log(`\nНастоящих архивов с пагинацией: ${archives.length}`);
for (const [b] of archives) console.log('  ' + b);

// 3. вглубь, пока содержимое меняется
let saved = 0;
for (const [base, page2] of archives) {
  await save(`${base}page/2/`, page2);
  saved++;
  let prev = fingerprint(page2);
  let n = 3;
  for (; n <= MAX_PAGE; n++) {
    const html = await get(`${base}page/${n}/`);
    if (!html) break;
    const fp = fingerprint(html);
    if (fp === prev) break; // страница повторилась — конец пагинации
    await save(`${base}page/${n}/`, html);
    prev = fp;
    saved++;
  }
  console.log(`  ${base} → страниц 2..${n - 1}`);
}

console.log(`\nСохранено страниц пагинации: ${saved}`);
