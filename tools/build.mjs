/**
 * Сборка сайта «Деловая Жизнь».
 *   node tools/build.mjs                          — в delolife/, с корня
 *   node tools/build.mjs --base=/site47 --out=_site
 *
 * Главная собирается модулем tools/site/home.mjs — только содержимое,
 * без шапки и подвала: их подставляет общий каркас из layout.mjs.
 *
 * --base нужен для GitHub Pages: проектный сайт отдаётся не с корня
 * домена, а с /имя-репозитория/. Вся вёрстка стоит на абсолютных путях,
 * поэтому без префикса там не нашлось бы ни стилей, ни страниц. Сборка
 * с префиксом идёт в отдельный каталог и копирует туда же ассеты —
 * delolife/ остаётся версией для боевого домена, где префикс не нужен.
 *
 * В отдельный каталог кладутся и остальные части выкладки:
 *   /v1/        — тот же сайт в коричневых цветах (tools/site/v1.css);
 *   /maket/     — макет приложения «Мой клуб», /v1/maket/ — он же в v1.
 * Снимки, видео и скрипты у обоих вариантов общие, из /assets/.
 */

import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { page } from './site/layout.mjs';
import { buildPages } from './site/pages.mjs';
import { home } from './site/home.mjs';
import { typo } from './site/typo.mjs';

const ROOT = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const arg = (n) => (process.argv.find((a) => a.startsWith(`--${n}=`)) || '').split('=')[1] || '';

// префикс нормализуем: ведущий слэш есть, хвостового нет
const BASE = arg('base').replace(/\/+$/, '').replace(/^(?!\/)/, (s) => (s ? '/' : ''));
// Сайт живёт в собственном корне: страницы — /, /about/, /residents/,
// файлы — /assets/. Зеркало clubfirst лежит рядом и ничем не связано.
const SRC = path.join(ROOT, 'delolife');
const OUT = arg('out') ? path.resolve(ROOT, arg('out')) : SRC;

/** Дописать префикс всем абсолютным путям. */
function rebase(text, kind) {
  if (!BASE) return text;
  if (kind === 'html') {
    // Полный список атрибутов с адресами, а не только href и src:
    // poster у видео и data-thanks у формы — тоже пути, и без префикса
    // они уходят в корень домена мимо сайта. Список сверен со сборкой:
    // других атрибутов с абсолютным путём в ней нет.
    return text.replace(/(href|src|poster|data-thanks)="\/(?!\/)/g, `$1="${BASE}/`);
  }
  if (kind === 'css') return text.replace(/url\((['"]?)\/(?!\/)/g, `url($1${BASE}/`);
  // в js один адрес — запасной путь страницы «спасибо»
  return text.replace(/(['"])\/(?!\/)([\w./-]*)\1/g, `$1${BASE}/$2$1`);
}

const pages = [
  {
    url: '/',
    title: 'Бизнес-клуб «Деловая Жизнь» — предпринимательская экосистема',
    desc: '140 предпринимателей Пермского края, которые помогают друг другу находить клиентов, партнёров, принимать сильные решения и масштабировать бизнес.',
    body: home(),
    lightHeader: true,
  },
  ...buildPages(),
];

/* Ассеты в сборке для Pages — с версией в имени файла: site.<хеш>.css.
   Pages разрешает браузеру держать страницу 10 минут. С адресом вида
   site.css?v=хеш закешированная старая страница получала бы уже новый
   site.css — старая разметка с новыми стилями выглядит сломанной. С
   версией в имени старая страница берёт свой старый файл; прежние версии
   при выкладке остаются в ветке gh-pages (см. README, «Публикация»). */
const STAMPED = /\/assets\/(site|glass)\.(css|js)\?v=([0-9a-f]{8})/g;

/** Второй вариант оформления: те же страницы, другой файл стилей. */
async function buildV1(assets) {
  const css = await fsp.readFile(path.join(assets, 'site.css'), 'utf8') + await fsp.readFile(path.join(ROOT, 'tools/site/v1.css'), 'utf8');
  const name = `site-v1.${crypto.createHash('md5').update(css).digest('hex').slice(0, 8)}.css`;
  await fsp.writeFile(path.join(assets, name), css, 'utf8');
  for (const p of pages) {
    const file = path.join(OUT, 'v1', ...p.url.split('/').filter(Boolean), 'index.html');
    await fsp.mkdir(path.dirname(file), { recursive: true });
    const html = typo(page(p))
      .replace(/(href|src|poster|data-thanks)="\/(?!\/)(assets\/)?/g, (_, a, as) => `${a}="${BASE}/${as || 'v1/'}`)
      .replace(STAMPED, (_, n, ext, hash) => `/assets/${n === 'site' && ext === 'css' ? name : `${n}.${hash}.${ext}`}`)
      .replace('</title>', '</title>\n<meta name="robots" content="noindex">');
    await fsp.writeFile(file, html, 'utf8');
  }
  console.log(`\nВариант ${BASE}/v1/: страниц ${pages.length}, стили ${name}`);
}

const stampedRefs = new Map();
let written = 0;
for (const p of pages) {
  const file = path.join(OUT, ...p.url.split('/').filter(Boolean), 'index.html');
  await fsp.mkdir(path.dirname(file), { recursive: true });
  // русская типографика применяется к готовой странице: правит только
  // текст между тегами, разметку и атрибуты не трогает
  let html = rebase(typo(page(p)), 'html');
  if (OUT !== SRC) {
    for (const m of html.matchAll(STAMPED)) stampedRefs.set(m[0], [m[0], m[1], m[2], m[3]]);
    html = html.replace(STAMPED, '/assets/$1.$3.$2');
  }
  await fsp.writeFile(file, html, 'utf8');
  written++;
  console.log(`  ${(BASE + p.url).padEnd(34)} ${p.title.slice(0, 46)}`);
}

/* Сборка в чужой каталог тянет за собой ассеты: на выходе должен быть
   целиком работающий сайт, а не одни страницы. */
if (OUT !== SRC) {
  const from = path.join(SRC, 'assets');
  const to = path.join(OUT, 'assets');
  await fsp.cp(from, to, { recursive: true });
  for (const f of await fsp.readdir(to)) {
    if (!/\.(css|js)$/.test(f)) continue;
    // в готовой сборке стекла адресов сайта нет, а строки '/' в коде есть
    if (f.startsWith('glass.')) continue;
    const p = path.join(to, f);
    const t = await fsp.readFile(p, 'utf8');
    await fsp.writeFile(p, rebase(t, f.endsWith('.css') ? 'css' : 'js'), 'utf8');
  }
  // копии с версией в имени — на них ссылаются страницы сборки
  for (const [, name, ext, hash] of stampedRefs.values()) {
    await fsp.copyFile(path.join(to, `${name}.${ext}`), path.join(to, `${name}.${hash}.${ext}`));
  }
  await buildV1(to);
  for (const [file, dir] of [['index.html', 'maket'], ['v1.html', 'v1/maket']]) {
    await fsp.mkdir(path.join(OUT, dir), { recursive: true });
    await fsp.copyFile(path.join(ROOT, 'maket', file), path.join(OUT, dir, 'index.html'));
  }
  // Pages без этого файла прогонит вывод через Jekyll
  await fsp.writeFile(path.join(OUT, '.nojekyll'), '', 'utf8');
  console.log(`\nАссеты и .nojekyll скопированы в ${path.relative(ROOT, OUT)}/`);
}

console.log(`\nСобрано страниц: ${written}${BASE ? `, префикс ${BASE}` : ''}`);
