/**
 * Общий каркас всех страниц «Деловой Жизни»:
 * <head>, шапка с навигацией, подвал. Один источник правды —
 * правка здесь меняет все страницы сразу.
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

/* Метка версии в адресе стилей и скрипта.
   Без неё браузер держит старый файл и правки «не применяются»:
   так после переноса бургера вправо и на телефоне, и в превью
   осталась прежняя шапка — на сервере лежал новый файл, а браузер
   рисовал по своему, из кеша.
   Метка — короткий хеш содержимого, а не время сборки: пока файл
   не менялся, адрес прежний и кеш продолжает работать. */
const ASSETS = path.resolve(fileURLToPath(new URL('../../delolife/assets', import.meta.url)));
const stamps = new Map();
function v(file) {
  if (!stamps.has(file)) {
    const buf = fs.readFileSync(path.join(ASSETS, file));
    stamps.set(file, crypto.createHash('sha1').update(buf).digest('hex').slice(0, 8));
  }
  return `${file}?v=${stamps.get(file)}`;
}

export const NAV = [
  { url: '/about/', title: 'О клубе' },
  { url: '/residents/', title: 'Резиденты' },
  { url: '/eco/', title: 'Экосистема' },
  { url: '/events/', title: 'События' },
  { url: '/contacts/', title: 'Контакты' },
];

/* Полное меню под бургером — в шапке помещается только пять пунктов,
   а типов страниц девятнадцать. */
const MENU = [
  ['Клуб', [
    ['/about/', 'О клубе'],
    ['/eco/', 'Экосистема'],
    ['/team/', 'Команда'],
    ['/founder/', 'О создательнице'],
    ['/residents/', 'Резиденты'],
  ]],
  ['Участие', [
    ['/join/', 'Гостевой визит'],
    ['/events/', 'Мероприятия'],
    ['/events/archive/', 'Архив событий'],
    ['/partnership/', 'Партнёрство'],
  ]],
  ['Ещё', [
    ['/blog/', 'Блог'],
    ['/faq/', 'Вопросы'],
    ['/contacts/', 'Контакты'],
    ['/privacy/', 'Политика конфиденциальности'],
  ]],
];

const FOOTER_COLS = [
  {
    h: 'Клуб',
    links: [
      ['/about/', 'О клубе'],
      ['/eco/', 'Экосистема'],
      ['/team/', 'О команде'],
      ['/founder/', 'О создательнице'],
      ['/residents/', 'Резиденты'],
    ],
  },
  {
    h: 'Участие',
    links: [
      ['/join/', 'Гостевой визит'],
      ['/events/', 'Мероприятия'],
      ['/partnership/', 'Партнёрство'],
      ['/faq/', 'Вопросы'],
    ],
  },
  {
    h: 'Ещё',
    links: [
      ['/blog/', 'Блог'],
      ['/events/archive/', 'Архив событий'],
      ['/contacts/', 'Контакты'],
      ['/privacy/', 'Политика конфиденциальности'],
    ],
  },
];

function nav(current) {
  return NAV.map(
    (n) =>
      `<a href="${n.url}"${current && current.startsWith(n.url) ? ' class="is-current"' : ''}>${n.title}</a>`
  ).join('\n        ');
}

function header(current, light) {
  // hdr--over — шапка лежит поверх тёмного медиа (только главная),
  // hdr--solid — обычная светлая шапка внутренних страниц
  const menu = MENU.map(
    ([h, links]) => `      <div class="menu__col">
        <h4>${h}</h4>
        <ul>
${links.map(([u, t]) => `          <li><a href="${u}">${t}</a></li>`).join('\n')}
        </ul>
      </div>`
  ).join('\n');

  return `<header class="hdr ${light ? 'hdr--over' : 'hdr--solid'}" id="hdr">
  <div class="wrap hdr__in">
    <a class="logo" href="/" aria-label="Бизнес-клуб «Деловая Жизнь», на главную">
      <span class="logo__mark" role="img" aria-hidden="true"></span>
    </a>
    <nav class="nav">
        ${nav(current)}
    </nav>
    <div class="hdr__cta">
      <a class="btn btn--solid" href="/join/">Стать гостем клуба</a>
      <a class="btn" href="/join/">Гостевой визит</a>
    </div>
    <button class="burger" id="burger" aria-label="Открыть меню" aria-expanded="false">
      <span></span><span></span><span></span>
    </button>
  </div>
  <div class="menu" id="menu" hidden>
    <div class="wrap menu__in">
${menu}
    </div>
  </div>
</header>`;
}

/* Выходные данные — узкая линейка под шапкой, как в газете.
   На главной не ставим: там шапка лежит поверх видео.

   Дата здесь — день сборки. Она видна без JS и не даёт колонтитулу
   мигать при загрузке, но на статическом сайте застывает. Настоящую
   сегодняшнюю подставляет dj.js по метке data-today: у газеты дата
   обязана быть свежей, иначе это подшивка. */
export function dateline() {
  const d = new Date();
  const months = ['января','февраля','марта','апреля','мая','июня',
                  'июля','августа','сентября','октября','ноября','декабря'];
  const p = (n) => String(n).padStart(2, '0');
  const iso = `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
  return `<div class="dateline">
  <div class="wrap">
    <span>Пермь</span>
    <span>Деловая Жизнь · бизнес-клуб</span>
    <time datetime="${iso}" data-today>${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}</time>
  </div>
</div>`;
}

function footer() {
  const cols = FOOTER_COLS.map(
    (c) => `      <div>
        <h4>${c.h}</h4>
        <ul>
${c.links.map(([u, t]) => `          <li><a href="${u}">${t}</a></li>`).join('\n')}
        </ul>
      </div>`
  ).join('\n');

  return `<div class="folio">
  <div class="wrap">
    <span>Бизнес-клуб «Деловая Жизнь»</span>
    <span>Пермь · 2026</span>
  </div>
</div>
<footer class="ftr">
  <div class="wrap">
    <div class="ftr__top">
      <div>
        <span class="logo__mark logo__mark--ftr" role="img" aria-label="Бизнес-клуб «Деловая Жизнь»"></span>
        <p style="margin-top:14px;max-width:32ch;font-size:15px">
          Предпринимательская экосистема, где сильное окружение становится
          конкурентным преимуществом вашего бизнеса.
        </p>
        <p style="margin-top:18px;font-size:15px">
          <a href="tel:+73422919593">+7 (342) 291-95-93</a><br>
          <a href="mailto:club@delolife.club">club@delolife.club</a><br>
          Пермь, ул. 25 Октября, 4
        </p>
      </div>
${cols}
    </div>
    <div class="ftr__bottom">
      <span>© 2026 Бизнес-клуб «Деловая Жизнь»</span>
      <a href="/privacy/">Политика конфиденциальности</a>
    </div>
  </div>
</footer>`;
}

/**
 * @param {object} p
 * @param {string} p.url      — адрес страницы (для подсветки меню)
 * @param {string} p.title
 * @param {string} p.desc
 * @param {string} p.body     — разметка страницы
 * @param {boolean} p.lightHeader — шапка поверх тёмного медиа (только главная)
 */
export function page(p) {
  return `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${p.title}</title>
<meta name="description" content="${p.desc || ''}">
<link rel="stylesheet" href="/assets/${v('dj.css')}">
<link rel="stylesheet" href="/assets/${v('dj-paper.css')}">
</head>
<body>

${header(p.url, p.lightHeader)}
${p.lightHeader ? '' : dateline()}

${p.body}

${footer()}

<button class="totop" id="totop" type="button" hidden aria-label="Наверх">
  <span class="totop__ico" aria-hidden="true"></span>
</button>

<script src="/assets/${v('dj.js')}"></script>
</body>
</html>
`;
}

/** Компактная шапка внутренней страницы. */
export function pageHead({ eyebrow, h1, lead, crumbs }) {
  const bc = crumbs
    ? `<nav class="crumbs" data-anim>${crumbs
        .map((c) => (c[1] ? `<a href="${c[1]}">${c[0]}</a>` : `<span>${c[0]}</span>`))
        .join('<i>/</i>')}</nav>`
    : '';
  /* Заголовок с очень длинным словом («конфиденциальности») получает
     свою мерку кегля: иначе ради него пришлось бы мельчить заголовки
     всех страниц, как было до этого. Порог — 15 знаков в слове. */
  const длинное = h1.replace(/<[^>]+>/g, ' ').split(/\s+/).some((w) => w.length > 15);
  return `<section class="phead">
  <div class="wrap">
    ${bc}
    ${eyebrow ? `<p class="eyebrow" data-anim>${eyebrow}</p>` : ''}
    <h1${длинное ? ' class="h1--long"' : ''} data-anim data-delay="60">${h1}</h1>
    ${lead ? `<p class="lead" data-anim data-delay="120">${lead}</p>` : ''}
  </div>
</section>`;
}

/** Нижний призыв — повторяется на большинстве страниц. */
export function cta(text = 'Возможно, ваше следующее партнёрство начинается именно здесь') {
  return `<section class="final">
  <div class="wrap">
    <h2 data-anim>${text}</h2>
    <p class="lead" data-anim data-delay="70">
      Деловая Жизнь — это место, где предприниматели становятся сильнее благодаря окружению.
    </p>
    <div data-anim data-delay="140">
      <span class="hand-arrow" aria-hidden="true"></span>
      <a class="btn btn--light" href="/join/">Записаться на гостевой визит <span class="arr" aria-hidden="true"></span></a>
    </div>
  </div>
</section>`;
}
