/**
 * Сборка сайта «Деловая Жизнь».
 *   node tools/build.mjs                          — в delolife/, с корня
 *   node tools/build.mjs --base=/site47 --out=_site
 *
 * Главная хранится отдельно (tools/site/home.html) — только тело страницы,
 * без шапки и подвала: их подставляет общий каркас из layout.mjs.
 *
 * --base нужен для GitHub Pages: проектный сайт отдаётся не с корня
 * домена, а с /имя-репозитория/. Вся вёрстка стоит на абсолютных путях,
 * поэтому без префикса там не нашлось бы ни стилей, ни страниц. Сборка
 * с префиксом идёт в отдельный каталог и копирует туда же ассеты —
 * delolife/ остаётся версией для боевого домена, где префикс не нужен.
 */

import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { page, dateline } from './site/layout.mjs';
import { buildPages, presidiumCards } from './site/pages.mjs';
import { typo } from './site/typo.mjs';

const ROOT = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const arg = (n) => (process.argv.find((a) => a.startsWith(`--${n}=`)) || '').split('=')[1] || '';

// префикс нормализуем: ведущий слэш есть, хвостового нет
const BASE = arg('base').replace(/\/+$/, '').replace(/^(?!\/)/, (s) => (s ? '/' : ''));
// Сайт живёт в собственном корне: страницы — /, /about/, /residents/,
// файлы — /assets/. Зеркало clubfirst лежит рядом и ничем не связано.
const SRC = path.join(ROOT, 'delolife');
const OUT = arg('out') ? path.resolve(ROOT, arg('out')) : SRC;
const HOME_SRC = path.join(ROOT, 'tools', 'site', 'home.html');
const INDEX = path.join(SRC, 'index.html');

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

/* при первом запуске вынимаем тело главной из уже собранного index.html */
if (!fs.existsSync(HOME_SRC)) {
  const cur = await fsp.readFile(INDEX, 'utf8');
  const a = cur.indexOf('</header>');
  const b = cur.indexOf('<footer');
  if (a === -1 || b === -1) {
    console.error('Не нашёл границы тела в delolife/index.html — прерываю,\n' +
                  'чтобы не затереть главную.');
    process.exit(1);
  }
  await fsp.writeFile(HOME_SRC, cur.slice(a + 9, b).trim(), 'utf8');
  console.log('Тело главной сохранено в tools/site/home.html');
}

// колонтитул главной подставляем тем же генератором, что и на остальных
// страницах, — дата всегда текущая и формат не расходится
const homeBody = (await fsp.readFile(HOME_SRC, 'utf8'))
  .replace('<!--DATELINE-->', dateline())
  // карточки резидентов на главной берём из тех же данных, что и раздел
  // /residents/ — иначе состав на двух страницах разойдётся
  .replace('<!--PRESIDIUM-->', presidiumCards());

const pages = [
  {
    url: '/',
    title: 'Бизнес-клуб «Деловая Жизнь» — предпринимательская экосистема',
    desc: '140 предпринимателей Пермского края, которые помогают друг другу находить клиентов, партнёров, принимать сильные решения и масштабировать бизнес.',
    body: homeBody,
    lightHeader: true,
  },
  ...buildPages(),
];

let written = 0;
for (const p of pages) {
  const file = path.join(OUT, ...p.url.split('/').filter(Boolean), 'index.html');
  await fsp.mkdir(path.dirname(file), { recursive: true });
  // русская типографика применяется к готовой странице: правит только
  // текст между тегами, разметку и атрибуты не трогает
  await fsp.writeFile(file, rebase(typo(page(p)), 'html'), 'utf8');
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
    const p = path.join(to, f);
    const t = await fsp.readFile(p, 'utf8');
    await fsp.writeFile(p, rebase(t, f.endsWith('.css') ? 'css' : 'js'), 'utf8');
  }
  // Pages без этого файла прогонит вывод через Jekyll
  await fsp.writeFile(path.join(OUT, '.nojekyll'), '', 'utf8');
  console.log(`\nАссеты и .nojekyll скопированы в ${path.relative(ROOT, OUT)}/`);
}

console.log(`\nСобрано страниц: ${written}${BASE ? `, префикс ${BASE}` : ''}`);
