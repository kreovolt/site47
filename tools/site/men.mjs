/* Раздел «Мужской круг»: страница /men/ и блок на главной.
   Тексты — от заказчика (декабрь 2026). */

const P = '/assets/photo/';
const LEAD = 'Закрытые встречи предпринимателей, производственные стажировки, инвестиционные проекты, спорт, деловые экспедиции и обмен опытом управления компаниями.';
const CTA = 'Посетить встречу собственников';

const WHAT = [
  ['img_1144', 'Закрытые встречи предпринимателей', '50% 62%'],
  ['img_2795', 'Производственные стажировки'],
  ['img_5525', 'Инвестиционные проекты'],
  ['img_5974', 'Спорт'],
  ['fullsizerender', 'Деловые экспедиции'],
  ['img_5363', 'Обмен опытом управления компаниями'],
];

/** Блок на главной. */
export const menBlock = (arrow) => `
  <section class="sec" id="men">
    <div class="wrap">
      <div class="split duo rv">
        <div class="split__img duo__img">
          <img src="${P}img_1007.webp" alt="Резиденты клуба готовят квадроцикл к заезду" loading="lazy">
          <p class="plate">Здесь знакомятся будущие партнёры</p>
        </div>
        <div>
          <p class="tag">Мужской круг</p>
          <h2 class="display">Окружение собственников, с&nbsp;которыми есть что обсудить</h2>
          <p class="lead">${LEAD}</p>
          <div class="duo__act"><a class="btn btn--primary" href="/join/">${CTA} ${arrow}</a><a class="btn btn--ghost" href="/men/">Подробнее</a></div>
        </div>
      </div>
    </div>
  </section>`;

/** Страница /men/. Обёртки страниц приходят из pages.mjs. */
export const menPage = ({ pageHead, section, head, cta }) => ({
  url: '/men/',
  title: 'Мужской круг: встречи собственников бизнеса',
  desc: 'Мужской круг бизнес-клуба «Деловая Жизнь»: закрытые встречи предпринимателей, производственные стажировки, инвестиционные проекты, спорт и деловые экспедиции.',
  body:
    pageHead({
      eyebrow: 'Мужской круг',
      h1: 'Окружение собственников, с&nbsp;которыми есть что обсудить',
      lead: LEAD,
      crumbs: [['Главная', '/'], ['Мужской круг']],
    }) +
    section(`    <div class="split duo" data-anim>
      <div class="split__img duo__img"><img src="${P}img_6069.webp" alt="Резиденты за столом на встрече клуба" loading="lazy"></div>
      <div>
        <h2>Здесь знакомятся будущие партнёры</h2>
        <p class="lead">Обсуждаются стратегические решения и формируются долгосрочные деловые связи.</p>
        <a class="btn btn--solid" href="/join/">${CTA} <span class="arr" aria-hidden="true"></span></a>
      </div>
    </div>`) +
    section(head('Чем живёт мужской круг', 'Форматы') + `    <ul class="shots">${WHAT.map(([img, t, pos], n) => `
      <li data-anim data-delay="${(n % 3) * 70}"><img src="${P}${img}.webp" alt="" loading="lazy"${pos ? ` style="object-position:${pos}"` : ''}><p class="plate">${t}</p></li>`).join('')}
    </ul>`) +
    cta('Приходите на встречу собственников', { tag: 'Мужской круг', btn: CTA }),
});
