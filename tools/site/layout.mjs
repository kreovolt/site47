/**
 * Общий каркас всех страниц «Деловой Жизни»:
 * <head>, шапка с навигацией, подвал. Один источник правды —
 * правка здесь меняет все страницы сразу.
 *
 * Оформление — новое: мягкие карточки, шапка со знаком по центру,
 * заставка при входе, тёмная тема.
 * Прежняя, газетная версия сохранена в git: ветка old-design и метка
 * v1-newspaper (подробности в README, раздел «Откат»).
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

/* Метка версии в адресе стилей и скрипта.
   Без неё браузер держит старый файл и правки «не применяются».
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

/* Полное меню — в шапке помещается только пять пунктов,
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
  ['Клуб', [['/about/', 'О клубе'], ['/eco/', 'Экосистема'], ['/team/', 'О команде'], ['/founder/', 'О создательнице'], ['/residents/', 'Резиденты']]],
  ['Участие', [['/join/', 'Гостевой визит'], ['/events/', 'Мероприятия'], ['/partnership/', 'Партнёрство'], ['/faq/', 'Вопросы']]],
  ['Ещё', [['/blog/', 'Блог'], ['/events/archive/', 'Архив событий'], ['/contacts/', 'Контакты'], ['/privacy/', 'Политика конфиденциальности']]],
];

const svg = (d, vb = '0 0 20 20', sw = 1.5, cls = '') =>
  `<svg${cls ? ` class="${cls}"` : ''} viewBox="${vb}" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;

function header(current, over) {
  const isCur = (u) => current && current.startsWith(u);
  const link = (n) => `<a href="${n.url}"${isCur(n.url) ? ' aria-current="page"' : ''}>${n.title}</a>`;
  // разделы расходятся от знака: три слева, два справа — справа ещё
  // кнопка темы и призыв, так стороны выходят равными по весу
  const left = NAV.slice(0, 3).map(link).join('\n        ');
  const right = NAV.slice(3).map(link).join('\n        ');
  const menu = MENU.map(([h, links]) => `
      <div class="menu__col">
        <p class="menu__h">${h}</p>
        ${links.map(([u, t]) => `<a href="${u}"${isCur(u) ? ' aria-current="page"' : ''}>${t}</a>`).join('\n        ')}
      </div>`).join('');

  // hdr--over — только на главной: шапка лежит в раме видео и, пока
  // страницу не сдвинули, светлая и прозрачная
  return `<header class="hdr${over ? ' hdr--over' : ''}" id="hdr">
  <div class="hdr__strip">
    <div class="hdr__strip-in">
      <span>Бизнес-клуб · Пермь, ул. 25 Октября, 4</span>
      <span class="hdr__strip-r"><a href="tel:+73422919593">+7 (342) 291-95-93</a><a href="mailto:club@delolife.club">club@delolife.club</a></span>
    </div>
  </div>
  <div class="hdr__bar">
    <div class="hdr__side">
      <button class="menu-btn" id="menu-btn" type="button" aria-label="Все разделы" aria-expanded="false" aria-controls="menu">
        <span class="menu-btn__ico" aria-hidden="true"><i></i><i></i></span><span class="menu-btn__t" aria-hidden="true">Меню</span>
      </button>
      <nav class="nav" aria-label="Разделы">
        ${left}
      </nav>
    </div>
    <a class="logo" href="/" aria-label="Бизнес-клуб «Деловая Жизнь», на главную"><span class="logo__mark" aria-hidden="true"></span></a>
    <div class="hdr__side hdr__side--end">
      <nav class="nav" aria-label="Разделы, продолжение">
        ${right}
      </nav>
      <button class="ico-btn" id="theme" type="button" aria-label="Сменить тему">
        ${svg('<path d="M16.5 12.2A7 7 0 0 1 7.8 3.5a7 7 0 1 0 8.7 8.7Z"/>', '0 0 20 20', 1.5, 'theme-ico--moon')}
        ${svg('<circle cx="10" cy="10" r="3.4"/><path d="M10 2v2M10 16v2M2 10h2M16 10h2M4.3 4.3l1.4 1.4M14.3 14.3l1.4 1.4M4.3 15.7l1.4-1.4M14.3 5.7l1.4-1.4"/>', '0 0 20 20', 1.5, 'theme-ico--sun')}
      </button>
      <a class="btn btn--primary btn--sm hdr__cta" href="/join/">Стать гостем</a>
    </div>
  </div>
  <nav class="menu" id="menu" aria-label="Все разделы">
    <div class="menu__in">
      <div class="menu__grid">${menu}
      </div>
      <div class="menu__foot">
        <div class="menu__contacts">
          <a href="tel:+73422919593">+7 (342) 291-95-93</a>
          <a href="mailto:club@delolife.club">club@delolife.club</a>
          <span>Пермь, ул. 25 Октября, 4</span>
        </div>
        <a class="btn btn--primary menu__cta" href="/join/">Стать гостем клуба</a>
      </div>
    </div>
  </nav>
</header>`;
}

/* Заставка при входе на сайт: знак клуба собирается по частям.
   Показывается раз за визит (sessionStorage) — решает строчка в <head>,
   до первой отрисовки, чтобы страница не мелькнула под ней. Без JS и
   при «меньше движения» в системе заставки нет. Части знака — одна и та
   же картинка-маска, обрезанная по своей области (замерено по пикселям
   logo.png): надпись сверху 0–10 %, рамка 14–86 %, «ЖИЗНЬ» 91–100 %,
   капсула буквы О — 45–55 % по ширине. Чистит и увеличивает знак
   tools/logo/clean-logo.mjs, пропорции у него прежние. */
function intro() {
  return `<div class="intro" id="intro" aria-hidden="true">
  <div class="intro__glow"></div>
  <div class="intro__stage">
    <div class="intro__logo">
      <i class="intro__p intro__p--band"></i>
      <i class="intro__p intro__p--cap"></i>
      <i class="intro__p intro__p--top"></i>
      <i class="intro__p intro__p--bot"></i>
      <i class="intro__p intro__sheen"></i>
    </div>
    <span class="intro__line"></span>
    <p class="intro__cap">Пермь · предпринимательская экосистема</p>
  </div>
  <span class="intro__skip">Нажмите, чтобы пропустить</span>
</div>`;
}


function footer() {
  const cols = FOOTER_COLS.map(([h, links]) => `
      <div>
        <h4>${h}</h4>
        <ul>${links.map(([u, t]) => `<li><a href="${u}">${t}</a></li>`).join('')}</ul>
      </div>`).join('');
  return `<footer class="ftr">
  <div class="ftr__frame">
    <div class="ftr__top">
      <div class="ftr__about">
        <span class="logo__mark" role="img" aria-label="Бизнес-клуб «Деловая Жизнь»"></span>
        <p>Предпринимательская экосистема, где сильное окружение становится конкурентным преимуществом вашего бизнеса.</p>
        <div class="ftr__contacts">
          <a href="tel:+73422919593">+7 (342) 291-95-93</a>
          <a href="mailto:club@delolife.club">club@delolife.club</a>
          <span>Пермь, ул. 25 Октября, 4</span>
        </div>
      </div>${cols}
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
 * @param {boolean} p.lightHeader — шапка поверх видео (только главная)
 */
export function page(p) {
  return `<!DOCTYPE html>
<html lang="ru" data-theme="light">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${p.title}</title>
<meta name="description" content="${p.desc || ''}">
<script>try{var t=localStorage.getItem('dj-theme');if(t)document.documentElement.dataset.theme=t}catch(e){}</script>
<script>try{if(!sessionStorage.getItem('dj-intro')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('intro-on');sessionStorage.setItem('dj-intro','1')}}catch(e){}</script>
<link rel="stylesheet" href="/assets/${v('site.css')}">
</head>
<body>

${intro()}

${header(p.url, p.lightHeader)}

<main id="main"${p.lightHeader ? '' : ' class="inner"'}>
${p.body}
</main>

${footer()}

<button class="totop" id="totop" type="button" aria-label="Наверх">${svg('<path d="M8 13V3M4 7l4-4 4 4"/>', '0 0 16 16', 1.6)}</button>

<script src="/assets/${v('site.js')}"></script>
</body>
</html>
`;
}

/** Шапка внутренней страницы: крошки, метка, заголовок, подводка. */
export function pageHead({ eyebrow, h1, lead, crumbs }) {
  const bc = crumbs
    ? `<nav class="crumbs" aria-label="Вы здесь">${crumbs
        .map((c) => (c[1] ? `<a href="${c[1]}">${c[0]}</a>` : `<span aria-current="page">${c[0]}</span>`))
        .join('<i aria-hidden="true">/</i>')}</nav>`
    : '';
  /* Заголовок с очень длинным словом («конфиденциальности») получает
     свою мерку кегля, чтобы ради него не мельчить остальные. */
  const длинное = h1.replace(/<[^>]+>/g, ' ').split(/\s+/).some((w) => w.length > 15);
  return `<section class="phead">
  <div class="wrap">
    <div class="phead__card">
      ${bc}
      ${eyebrow ? `<p class="tag" data-anim>${eyebrow}</p>` : ''}
      <h1 class="display${длинное ? ' h1--long' : ''}" data-anim data-delay="60">${h1}</h1>
      ${lead ? `<p class="lead" data-anim data-delay="120">${lead}</p>` : ''}
    </div>
  </div>
</section>`;
}

/** Нижний призыв — повторяется на большинстве страниц. */
export function cta(text = 'Возможно, ваше следующее партнёрство начинается именно здесь') {
  return `<section class="sec">
  <div class="wrap">
    <div class="final" data-anim>
      <img src="/assets/photo/img_5964.webp" alt="" loading="lazy">
      <p class="tag">Гостевой визит</p>
      <h2 class="display">${text}</h2>
      <p class="lead">Деловая Жизнь — это место, где предприниматели становятся сильнее благодаря окружению.</p>
      <div class="hero__cta"><a class="btn btn--light" href="/join/">Записаться на гостевой визит <span class="arr" aria-hidden="true"></span></a></div>
    </div>
  </div>
</section>`;
}
