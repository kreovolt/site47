/**
 * Страницы сайта «Деловая Жизнь» по файлу структурасайтадж.txt.
 * Тексты — из ТЗ заказчика; там, где данных нет, стоят пометки ЗАГЛУШКА.
 */

import { pageHead, cta } from './layout.mjs';
import { kidsPage } from './kids.mjs';
import { menPage } from './men.mjs';
import { housePage } from './house.mjs';
import { grPage } from './gr.mjs';
import { RESIDENTS, INDUSTRIES } from './industries.mjs';
import { icon } from './icons.mjs';

export { RESIDENTS };

const P = '/assets/photo/';

/* Президиум — президент и вип-резиденты. Их показываем на главной
   и только им заводим отдельные страницы: на остальных 98 человек
   с сайта клуба есть лишь имя, должность и фото, и страница из трёх
   строк была бы пустышкой. */
const PRESIDIUM = RESIDENTS.filter((r) => r.tier !== 'res');

/* --- вспомогательные кусочки ------------------------------------------ */

const section = (inner, cls = '') => `<section${cls ? ` class="${cls}"` : ''}>
  <div class="wrap">
${inner}
  </div>
</section>`;

const head = (h2, eyebrow, lead) => `    <div class="section-head" data-anim>
      ${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ''}
      <h2>${h2}</h2>
      ${lead ? `<p class="lead">${lead}</p>` : ''}
    </div>`;

/* Восемь опор клуба: текст заказчика, 28.12.2026, слова не менять */
const PROS = [
  ['gov', 'Сильный президент и мощная GR-повестка', 'Президент клуба — действующий промышленник с 20-летним предпринимательским опытом, общественный лидер регионального и федерального уровня. Прямой диалог с органами власти, представителями контрольно-надзорных ведомств и руководителями крупнейших предприятий.'],
  ['house', 'Собственная премиальная инфраструктура', '145 миллионов рублей инвестиций в создание клубной инфраструктуры. Собственный Бизнес-дом площадью 500 м² в центре Перми с современным техническим оснащением, дизайнерскими интерьерами и пространствами для бизнеса и отдыха.'],
  ['growth', 'Собственная внутренняя экономика', 'Более 2,1 миллиарда рублей внутреннего товарооборота за первые пять лет проекта «Покупаю у своих». Реальные контракты, партнёрства и возможности для роста бизнеса.'],
  ['forum', 'Сильное предпринимательское окружение', 'Собственники действующих предприятий из различных отраслей экономики. Концентрация предпринимательского опыта, компетенций, ресурсов и деловых связей.'],
  ['mic', 'Собственные медиаресурсы', 'Авторский телепроект, подкасты, бизнес-форум, предпринимательская премия и дополнительные возможности для развития личного бренда резидентов. Собственное мобильное приложение клуба. Свой бизнес-журнал.'],
  ['heart', 'Социальный капитал для всей семьи', 'Развитие семейного предпринимательства, формирование окружения для супругов и детей, преемственность поколений и создание предпринимательских династий.'],
  ['trophy', 'Собственная спортивная и культурная жизнь', 'Хоккейная команда, киноклуб, путешествия, спортивные соревнования и клубные традиции.'],
  ['map', 'Возможность влиять на развитие региона', 'Объединение ресурсов предпринимателей для реализации значимых экономических, социальных и общественных инициатив.'],
];

/* --- демо-данные (заменить реальными) --------------------------------- */

export const EVENTS = [
  { slug: 'forum-gruppa',   d: '12 сентября', t: 'Форум-группа',                    x: 'Закрытый разбор задач резидентов в малой группе.', photo: 'img_5525' },
  { slug: 'gostevoj-vizit', d: '19 сентября', t: 'Гостевой визит на производство',  x: 'Экскурсия на предприятие резидента с разбором процессов.', photo: 'img_2646' },
  { slug: 'biznes-zavtrak', d: '26 сентября', t: 'Бизнес-завтрак',                  x: 'Неформальное знакомство с резидентами клуба.', photo: 'img_0997' },
];

export const PAST_EVENTS = [
  { d: 'Июль 2026',  t: 'Летний выезд клуба',            x: 'Двухдневная программа за городом.', photo: 'img_1003' },
  { d: 'Июнь 2026',  t: 'Отраслевой нетворкинг',         x: 'Встреча по отраслям с разбором запросов.', photo: 'img_6003' },
  { d: 'Май 2026',   t: 'Бизнес-миссия в регион',        x: 'Визит на четыре предприятия партнёров.', photo: 'img_7367' },
  { d: 'Апрель 2026',t: 'Годовое собрание резидентов',   x: 'Итоги года и планы сообщества.', photo: 'img_5953' },
];

export const POSTS = [
  { slug: 'kak-rabotaet-forum-gruppa', cat: 'Форум-группы', t: 'Как устроена форум-группа и почему она работает',
    x: 'Разбираем формат, который резиденты называют самым сильным инструментом клуба.', photo: 'img_3118' },
  { slug: 'networking-bez-vizitok',    cat: 'Нетворкинг',   t: 'Нетворкинг без обмена визитками',
    x: 'Почему полезные связи возникают не на конференциях, а в закрытых сообществах.', photo: 'img_6075' },
  { slug: 'gostevoj-vizit-iznutri',    cat: 'Кейсы',        t: 'Гостевой визит изнутри: что видит предприниматель',
    x: 'Как экскурсия на чужое производство меняет взгляд на собственные процессы.', photo: 'img_2938' },
];

export const BLOG_CATS = [
  { slug: 'forum-gruppy', t: 'Форум-группы' },
  { slug: 'networking',   t: 'Нетворкинг' },
  { slug: 'keysy',        t: 'Кейсы' },
];

/* Страница «Команда» показывает президиум — президента и вип-резидентов.
   Это те, кого клуб называет своим лицом; отдельного списка сотрудников
   дирекции на сайте клуба нет. */
const TEAM = PRESIDIUM.map((r) => ({
  n: r.name,
  r: r.tier === 'head' ? 'Президент клуба' : r.role,
  photo: r.photo,
  slug: r.slug,
}));

/** Карточка резидента. Одна на главную и на раздел — состав не разойдётся. */
function resCard(r, i = 0) {
  const тело = `          <div class="res__img"><img src="${P}${r.photo}" alt="${r.name}" loading="lazy" width="640" height="854"></div>
          <div class="res__name">${r.name}</div>
          <div class="res__co">${r.catShort}</div>
          <p class="res__use">${r.role}</p>`;
  // Ссылка только у президиума: у остальных отдельной страницы нет,
  // и карточка не должна обещать переход в никуда.
  const внутри = r.tier === 'res'
    ? тело
    : `<a href="/residents/${r.slug}/">\n${тело}\n          <span class="res__more">Подробнее <span class="arr" aria-hidden="true"></span></span>\n        </a>`;
  return `      <article class="res" data-cat="${r.cat}" data-anim${i % 4 ? ` data-delay="${(i % 4) * 60}"` : ''}>
        ${внутри}
      </article>`;
}


/* --- страницы ---------------------------------------------------------- */

export function buildPages() {
  const pages = [];

  /* ---------------------------------------------------- 2. О клубе ---- */
  pages.push({
    url: '/about/',
    title: 'О клубе — Деловая Жизнь',
    desc: 'Миссия, история и формат участия в бизнес-клубе «Деловая Жизнь».',
    body:
      pageHead({
        eyebrow: 'О клубе',
        h1: 'Мы продаём не мероприятия, а <span class="circled">окружение</span>',
        lead: '«Деловая жизнь» — клуб предпринимателей Перми. Здесь собственники находят партнёров, разбирают задачи своих компаний, обсуждают вопросы бизнеса с представителями власти и знакомят семьи.',
        crumbs: [['Главная', '/'], ['О клубе']],
      }) +
      section(head('Почему «Деловая&nbsp;жизнь»', 'Преимущества клуба') + `    <div class="pros">${PROS.map(([ic, h, p], i) => `
      <article class="pro" data-anim${i % 4 ? ` data-delay="${(i % 4) * 70}"` : ''}>
        <span class="ico">${icon(ic)}</span>
        <h3>${h}</h3>
        <p>${p}</p>
      </article>`).join('')}
    </div>
    <!-- финальная фраза заказчика; тире после названия заменено второй строкой -->
    <p class="motto display" data-anim>«Деловая&nbsp;жизнь» <span>это экосистема возможностей для предпринимателя, его бизнеса, семьи и будущих поколений</span></p>`) +
      section(`    <div class="split split--wide" data-anim>
      <div class="split__img"><img src="${P}img_7946.webp" alt="Резиденты клуба" loading="lazy"></div>
      <div>
        <h2 style="margin-bottom:22px">Зачем клуб существует</h2>
        <p class="lead">Предприниматель почти всегда принимает ключевые решения в одиночку.
        Клуб убирает эту изоляцию: рядом появляются люди, которые уже проходили ваш путь
        и готовы делиться опытом и ресурсами.</p>
      </div>
    </div>`) +
      section(head('Кому подходит клуб', 'Для кого') + `    <div class="cards">
      <article class="card" data-anim><div class="card__body">
        <h3>Собственникам</h3><p>Тем, кто отвечает за стратегию и ищет среду для сильных решений.</p></div></article>
      <article class="card" data-anim data-delay="70"><div class="card__body">
        <h3>Первым лицам</h3><p>Генеральным директорам и совладельцам растущих компаний.</p></div></article>
      <article class="card" data-anim data-delay="140"><div class="card__body">
        <h3>Тем, кто готов отдавать</h3><p>Клуб работает на взаимности: сначала помогаешь — потом получаешь.</p></div></article>
    </div>`, 'stats') +
      section(head('Формат участия', 'Как всё устроено') + `    <ul class="incl" data-anim>
      <li>Минимум 5 форматов развития ежемесячно</li>
      <li>Закрытые форум-группы</li>
      <li>Гостевые визиты на предприятия</li>
      <li>Собственный бизнес-дом</li>
      <li>Внутренние рекомендации</li>
      <li>Специальные условия партнёров</li>
    </ul>`) +
      cta(),
  });

  /* -------------------------------------------------- 2а. Экосистема --- */
  pages.push(menPage({ pageHead, section, head, cta }));
  pages.push(kidsPage({ pageHead, section, head, cta }));
  pages.push(housePage({ pageHead, section, head, cta }));
  pages.push(grPage({ pageHead, section, cta }));

  pages.push({
    url: '/eco/',
    title: 'Экосистема клуба — Деловая Жизнь',
    desc: 'Форум-группы, бизнес-дом, нетворкинг, гостевые визиты, «Покупай у своих» и статус резидента.',
    body:
      pageHead({
        eyebrow: 'Что получает резидент',
        h1: '<span class="circled">Экосистема</span> клуба',
        lead: 'Не список мероприятий, а среда, в которой бизнес растёт быстрее. Шесть инструментов, которые работают вместе.',
        crumbs: [['Главная', '/'], ['Экосистема']],
      }) +
      section(`    <div class="split split--wide" data-anim>
      <div class="split__img"><img src="${P}img_3117.webp" alt="Форум-группа клуба" loading="lazy"></div>
      <div>
        <h2 style="margin-bottom:20px">Форум-группы</h2>
        <p class="lead">Самый сильный инструмент клуба. Закрытая группа предпринимателей,
        которая раз в месяц разбирает реальные задачи участников — без советов
        «со стороны», только опыт тех, кто проходил то же самое.</p>
        <p style="margin-top:18px">Правила простые: конфиденциальность, честность
        и никакой продажи друг другу. Именно поэтому там говорят о том,
        о чём не говорят на конференциях.</p>
      </div>
    </div>`) +
      section(`    <div class="split split--wide" data-anim>
      <div>
        <h2 style="margin-bottom:20px">Бизнес-дом</h2>
        <p class="lead">Своя территория клуба: площадка для встреч, переговоров
        и мероприятий, куда можно приехать и работать.</p>
        <p style="margin-top:18px">Здесь проходят форум-группы, бизнес-завтраки
        и закрытые встречи резидентов. Переговорные доступны участникам —
        это рабочий инструмент, а не представительский офис.</p>
        <a class="btn btn--solid" href="/biznes-dom/" style="align-self:flex-start;margin-top:22px">О Бизнес-доме <span class="arr" aria-hidden="true"></span></a>
      </div>
      <div class="split__img"><img src="${P}img_8372.webp" alt="Бизнес-дом клуба" loading="lazy"></div>
    </div>`, 'stats') +
      section(head('Остальные четыре инструмента', 'Как это работает') + `    <div class="cards">
      <article class="card" data-anim>
        <div class="card__img"><img src="${P}img_6075.webp" alt="Нетворкинг" loading="lazy"></div>
        <div class="card__body">
          <span class="ico ico--net card__ico" aria-hidden="true"></span>
          <h3>Нетворкинг</h3>
          <p>Знакомства, которые перерастают в партнёрства, а не в обмен визитками.
          Система бадди и представлений: новичка вводят в сообщество, а не бросают
          в зал с бейджем.</p>
        </div>
      </article>
      <article class="card" data-anim data-delay="70">
        <div class="card__img"><img src="${P}img_2935.webp" alt="Гостевой визит на производство" loading="lazy"></div>
        <div class="card__body">
          <span class="ico ico--visit card__ico" aria-hidden="true"></span>
          <h3>Гостевые визиты</h3>
          <p>Лучшие предприятия региона изнутри: как устроено производство,
          логистика и управление у тех, кто уже вырос. С разбором процессов,
          а не экскурсией для галочки.</p>
        </div>
      </article>
      <article class="card" data-anim data-delay="140">
        <div class="card__img"><img src="${P}img_0902.webp" alt="Покупай у своих" loading="lazy"></div>
        <div class="card__body">
          <span class="ico ico--trade card__ico" aria-hidden="true"></span>
          <h3>Покупай у своих</h3>
          <p>Развитие бизнеса внутри сообщества: клиенты и подрядчики, которым
          уже доверяют. 500 млн ₽ сделок заключено между резидентами.</p>
        </div>
      </article>
      <article class="card" data-anim data-delay="210">
        <div class="card__img"><img src="${P}img_7946.webp" alt="Резиденты клуба" loading="lazy"></div>
        <div class="card__body">
          <span class="ico ico--badge card__ico" aria-hidden="true"></span>
          <h3>Статус резидента</h3>
          <p>Принадлежность к сильному предпринимательскому окружению —
          и внутренние рекомендации, которые из неё следуют.</p>
        </div>
      </article>
    </div>`) +
      section(head('Что входит в резидентство', 'Каждый месяц') + `    <ul class="incl" data-anim>
      <li>Минимум 5 форматов развития ежемесячно</li>
      <li>Закрытые форум-группы</li>
      <li>Статус резидента</li>
      <li>Продвижение вашего бизнеса</li>
      <li>Внутренние рекомендации</li>
      <li>Доступ к предпринимателям разных отраслей</li>
      <li>Участие в жизни клуба</li>
      <li>Специальные условия партнёров</li>
      <li>Собственный бизнес-дом</li>
    </ul>`, 'stats') +
      cta(),
  });

  /* --------------------------------------------------- 3. О команде ---- */
  pages.push({
    url: '/team/',
    title: 'Команда клуба — Деловая Жизнь',
    desc: 'Кто ведёт бизнес-клуб «Деловая Жизнь»: организаторы и президиум.',
    body:
      pageHead({
        eyebrow: 'Клуб в лицах',
        h1: 'Кто стоит <span class="underlined">за клубом</span>',
        lead: 'Президент и президиум — резиденты, которые задают тон сообществу.',
        crumbs: [['Главная', '/'], ['Команда']],
      }) +
      section(`    <div class="team">
${TEAM.map(
  (t, i) => `      <a class="team__i" href="/residents/${t.slug}/" data-anim${i % 4 ? ` data-delay="${(i % 4) * 60}"` : ''}>
        <img src="${P}${t.photo}" alt="${t.n}" loading="lazy" width="640" height="854">
        <div class="team__n">${t.n}</div>
        <div class="team__r">${t.r}</div>
      </a>`
).join('\n')}
    </div>`) +
      cta(),
  });

  /* --------------------------------------------- 4. О создательнице ---- */
  pages.push({
    url: '/founder/',
    title: 'О создательнице — Ирина Южанинова | Деловая Жизнь',
    desc: 'История основательницы бизнес-клуба «Деловая Жизнь» Ирины Южаниновой.',
    body:
      pageHead({
        eyebrow: 'О создательнице',
        h1: 'Ирина Южанинова',
        lead: 'История клуба началась с простого наблюдения: предпринимателю не хватает не знаний, а окружения.',
        crumbs: [['Главная', '/'], ['О создательнице']],
      }) +
      section(`    <div class="split split--narrow" data-anim>
      <div class="split__img"><img src="${P}residents/irina-yuzhaninova.webp" alt="Ирина Южанинова" loading="lazy" width="640" height="854"></div>
      <div class="prose">
        <!-- ЗАГЛУШКА: нужен реальный текст истории основательницы -->
        <h2 style="margin-top:0">Идея</h2>
        <p>Клуб вырос из круга предпринимателей, которые собирались, чтобы разобрать
        задачи друг друга. Оказалось, что честный разговор с равными экономит годы.</p>
        <h2>Путь</h2>
        <p>За несколько лет неформальные встречи превратились в сообщество со своей
        структурой: форум-группы, гостевые визиты, бизнес-дом, система знакомства.</p>
        <h2>Миссия</h2>
        <p>Сделать так, чтобы ни один предприниматель не принимал важные решения в одиночку.</p>
      </div>
    </div>`) +
      cta(),
  });

  /* --------------------------------- 5. Гостевой визит / Вступить ------ */
  pages.push({
    url: '/join/',
    title: 'Гостевой визит — Деловая Жизнь',
    desc: 'Как попасть в бизнес-клуб «Деловая Жизнь»: условия, путь и форма заявки.',
    body:
      pageHead({
        eyebrow: 'Гостевой визит',
        h1: 'Станьте <span class="circled">гостем клуба</span>',
        lead: 'Посмотрите клуб изнутри, познакомьтесь с резидентами и решите сами.',
        crumbs: [['Главная', '/'], ['Гостевой визит']],
      }) +
      section(head('Простой путь к сильному окружению', 'Как стать резидентом') + `    <div class="steps">
      <div class="step" data-anim><span class="step__n">1</span>
        <h3>Оставьте заявку</h3><p>Короткая форма займёт 2 минуты.</p></div>
      <div class="step" data-anim data-delay="70"><span class="step__n">2</span>
        <h3>Посетите гостевой визит</h3><p>Познакомьтесь с клубом изнутри.</p></div>
      <div class="step" data-anim data-delay="140"><span class="step__n">3</span>
        <h3>Познакомьтесь с резидентами</h3><p>Поймите, ваши ли это люди.</p></div>
      <div class="step" data-anim data-delay="210"><span class="step__n">4</span>
        <h3>Пройдите интервью</h3><p>Убедимся во взаимной пользе.</p></div>
      <div class="step" data-anim data-delay="280"><span class="step__n">5</span>
        <h3>Станьте частью сообщества</h3><p>Полный доступ ко всем возможностям.</p></div>
    </div>`) +
      section(head('Заявка на гостевой визит', 'Форма') + `    <div class="form-card" data-anim>
      <form class="js-lead" data-thanks="/thanks/">
        <div class="field"><label for="f-name">ФИО</label>
          <input id="f-name" name="name" autocomplete="name" placeholder="Иван Иванов" required></div>
        <div class="field"><label for="f-org">Организация</label>
          <input id="f-org" name="org" autocomplete="organization" placeholder="ООО «Компания»" required></div>
        <div class="field"><label for="f-rev">Годовой оборот</label>
          <input id="f-rev" name="revenue" inputmode="numeric" placeholder="Например, 50 млн ₽"></div>
        <div class="field"><label for="f-mail">Почта</label>
          <input id="f-mail" name="email" type="email" autocomplete="email" placeholder="mail@company.ru" required></div>
        <div class="field"><label for="f-tel">Телефон</label>
          <input id="f-tel" name="phone" type="tel" autocomplete="tel" placeholder="+7 900 000-00-00" required></div>
        <button class="btn btn--solid" type="submit" style="margin-top:12px">
          Отправить заявку <span class="arr" aria-hidden="true"></span></button>
        <p class="form-note">Нажимая кнопку, вы соглашаетесь с
          <a href="/privacy/" style="text-decoration:underline">политикой конфиденциальности</a>.</p>
      </form>
    </div>`, 'stats'),
  });

  /* ------------------------------------------------------- 6. FAQ ------ */
  /* Ответы взяты с сайта клуба delolife.club — это его формулировки,
     а не придуманные. Требования и состав абонемента менять только
     вместе с клубом. */
  const faqItems = [
    ['Какие требования к резиденту клуба?',
     'Мы приглашаем собственников бизнеса (ИП, ООО) или топ-менеджеров крупных компаний. ' +
     'Личный доход резидента должен составлять не менее 300 000 рублей в месяц, ' +
     'в штате компании — не менее 10 человек. Дирекция клуба оставляет за собой право ' +
     'отказать во вступлении без объяснения причин.'],
    ['Что входит в абонемент?',
     '<ul>' +
     '<li>Минимум 5 мероприятий в месяц различного формата: от умного контента до вечеринок</li>' +
     '<li>Право публично использовать статус резидента клуба «Деловая жизнь»</li>' +
     '<li>Участие в мероприятиях клуба как участник и как партнёр на специальных условиях</li>' +
     '<li>Доступ к закрытому телеграм-каналу клуба</li>' +
     '<li>Возможность предоставлять свои товары и услуги резидентам на специальных условиях</li>' +
     '<li>Участие в образовательных программах и проектах клуба</li>' +
     '<li>Гостевая презентация для резидентов клуба — один раз в год</li>' +
     '</ul>'],
    ['Как происходит знакомство с резидентами?',
     'Каждый месяц клуб проводит гостевые встречи: президент клуба и действующие резиденты ' +
     'рассказывают о своём опыте и о том, что даёт резидентство. Узнать дату и место ' +
     'ближайшей встречи можно у менеджера клуба.'],
    ['Сколько сейчас резидентов?',
     `В клубе ${RESIDENTS.length > 100 ? '140' : RESIDENTS.length} резидентов — собственники и первые лица компаний Пермского края. ` +
     'В их компаниях работает более 14 000 сотрудников.'],
    ['Что такое «Покупай у своих»?',
     'Программа, по которой резиденты в первую очередь ищут товары и услуги внутри клуба: ' +
     'сырьё и продукцию для бизнеса, консалтинг, бухгалтерию и юристов, образование для себя ' +
     'и детей, туристические продукты. Так финансовые потоки остаются внутри сообщества.'],
    ['Какие форматы проводит клуб?',
     'Стажировки и экскурсии в компании, мастер-классы экспертов, совместные поездки по России ' +
     'и за рубеж, вечеринки, спортивные направления и форум-группы — главный инструмент ' +
     'взаимной поддержки.'],
  ];
  pages.push({
    url: '/faq/',
    title: 'Частые вопросы — Деловая Жизнь',
    desc: 'Ответы на частые вопросы о вступлении, абонементе и требованиях клуба.',
    body:
      pageHead({
        eyebrow: 'Частые вопросы',
        h1: 'Что обычно спрашивают',
        lead: 'Если ответа нет — напишите нам, разберёмся без звонка.',
        crumbs: [['Главная', '/'], ['Вопросы']],
      }) +
      section(`    <div class="faq" data-anim>
${faqItems.map(([q, a], i) => `      <div class="faq__item">
        <button class="faq__q" type="button" aria-expanded="false" aria-controls="faq-a-${i + 1}">${q}<span class="faq__plus" aria-hidden="true"></span></button>
        <div class="faq__a" id="faq-a-${i + 1}"><div>${a}</div></div>
      </div>`).join('\n')}
    </div>`) +
      cta(),
  });

  /* -------------------------------------------------- 7. Контакты ------ */
  pages.push({
    url: '/contacts/',
    title: 'Контакты — Деловая Жизнь',
    desc: 'Телефон, почта, адрес бизнес-дома и Telegram бизнес-клуба «Деловая Жизнь».',
    body:
      pageHead({
        eyebrow: 'Контакты',
        h1: 'Связаться с клубом',
        crumbs: [['Главная', '/'], ['Контакты']],
      }) +
      section(`    <div class="split split--wide" data-anim>
      <div>
        <dl class="res-meta" style="margin-top:0">
          <div><dt><span class="ico ico--phone" aria-hidden="true"></span>Телефон</dt><dd><a href="tel:+73422919593">+7 (342) 291-95-93</a></dd></div>
          <div><dt><span class="ico ico--phone" aria-hidden="true"></span>Мобильный</dt><dd><a href="tel:+79630170017">+7 (963) 017-00-17</a></dd></div>
          <div><dt><span class="ico ico--mail" aria-hidden="true"></span>Почта</dt><dd><a href="mailto:club@delolife.club">club@delolife.club</a></dd></div>
          <div><dt><span class="ico ico--pin" aria-hidden="true"></span>Бизнес-дом</dt><dd>Пермь, ул. 25 Октября, 4<br>Бизнес-дом «Деловая Жизнь»</dd></div>
          <div><dt><span class="ico ico--tg" aria-hidden="true"></span>Telegram</dt><dd><a href="https://t.me/delolife_club_perm" rel="noopener">@delolife_club_perm</a></dd></div>
        </dl>
        <a class="btn btn--solid" href="/join/">Записаться на гостевой визит <span class="arr" aria-hidden="true"></span></a>
        <!-- карта: картинка из тайлов OpenStreetMap (tools/map/make-map.mjs), клик — Яндекс Карты -->
        <a class="geo" href="https://yandex.ru/maps/?ll=56.246032%2C58.018060&amp;z=17&amp;pt=56.246032%2C58.018060%2Cpm2rdm" target="_blank" rel="noopener" aria-label="Бизнес-дом на карте: Пермь, ул. 25 Октября, 4 — открыть в Яндекс Картах">
          <img src="/assets/map.webp" alt="" width="1200" height="720" loading="lazy">
          <span class="geo__pin" aria-hidden="true"></span>
          <span class="geo__label" aria-hidden="true">Деловая Жизнь</span>
          <span class="geo__go">Открыть в Яндекс Картах <span class="arr" aria-hidden="true"></span></span>
          <small class="geo__osm">© участники OpenStreetMap</small>
        </a>
      </div>
      <div class="split__img"><img src="${P}img_8372.webp" alt="Бизнес-дом клуба" loading="lazy"></div>
    </div>`) +
      section(head('Написать нам', 'Форма') + `    <div class="form-card" data-anim>
      <form class="js-lead" data-thanks="/thanks/">
        <div class="field"><label for="c-name">Имя</label>
          <input id="c-name" name="name" autocomplete="name" placeholder="Иван Иванов" required></div>
        <div class="field"><label for="c-mail">Почта</label>
          <input id="c-mail" name="email" type="email" autocomplete="email" placeholder="mail@company.ru" required></div>
        <div class="field"><label for="c-msg">Сообщение</label>
          <textarea id="c-msg" name="message" placeholder="Ваш вопрос" required></textarea></div>
        <button class="btn btn--solid" type="submit" style="margin-top:12px">
          Отправить <span class="arr" aria-hidden="true"></span></button>
      </form>
    </div>`, 'stats'),
  });

  /* --------------------------------------------- 8. Все резиденты ------ */
  pages.push({
    url: '/residents/',
    title: 'Резиденты клуба — Деловая Жизнь',
    desc: `${RESIDENTS.length} предпринимателей клуба: отрасли, компании и чем они могут быть полезны.`,
    body:
      pageHead({
        eyebrow: 'Кто уже развивает бизнес вместе с нами',
        h1: '<span class="underlined">Резиденты</span> клуба',
        lead: 'Найдите нужную отрасль — и человека, который в ней разбирается.',
        crumbs: [['Главная', '/'], ['Резиденты']],
      }) +
      section(`    <div class="filters" data-anim id="filters">
      <button class="chip is-on" data-f="all" type="button">Все отрасли</button>
${INDUSTRIES.filter((x) => RESIDENTS.some((r) => r.cat === x.id)).map((x) => `      <button class="chip" data-f="${x.id}" type="button">${x.name}</button>`).join('\n')}
    </div>
    <div class="residents" id="residents-grid">
${RESIDENTS.map(resCard).join('\n')}
    </div>
    <div class="more-wrap" data-anim>
      <button class="btn more" id="res-more" type="button" hidden>
        Показать ещё <span class="arr" aria-hidden="true"></span>
      </button>
    </div>`) +
      cta(),
  });

  /* ------------------------------------- 9. Страница резидента --------- */
  /* Только президиум: на остальных с сайта клуба есть имя, должность и
     фото — из этого страница не складывается. Появятся биографии —
     сюда же добавится и остальной состав. */
  for (const r of PRESIDIUM) {
    const роль = r.tier === 'head' ? 'Президент клуба' : 'Вип-резидент клуба';
    pages.push({
      url: `/residents/${r.slug}/`,
      title: `${r.name} — ${роль.toLowerCase()} «Деловая Жизнь»`,
      desc: `${r.name}: ${r.role}`,
      body:
        pageHead({
          eyebrow: роль,
          h1: r.name,
          crumbs: [['Главная', '/'], ['Резиденты', '/residents/'], [r.name]],
        }) +
        section(`    <div class="res-hero" data-anim>
      <img src="${P}${r.photo}" alt="${r.name}" loading="lazy" width="640" height="854">
      <div class="prose" style="max-width:none">
        <dl class="res-meta" style="margin-top:0">
          <div><dt>В клубе</dt><dd>${роль}</dd></div>
          <div><dt>Отрасль</dt><dd>${r.catName}</dd></div>
        </dl>
        <h2 style="margin-top:0">Дело</h2>
        <p>${r.role}</p>
        <!-- ЗАГЛУШКА: биография и ссылка на компанию — на сайте клуба
             есть только должность -->
      </div>
    </div>
    <div style="margin-top:52px" data-anim>
      <a class="btn" href="/residents/">Все резиденты <span class="arr" aria-hidden="true"></span></a>
    </div>`),
    });
  }

  /* ------------------------------------- 10. Все мероприятия ----------- */
  pages.push({
    url: '/events/',
    title: 'Мероприятия клуба — Деловая Жизнь',
    desc: 'Афиша ближайших мероприятий бизнес-клуба «Деловая Жизнь».',
    body:
      pageHead({
        eyebrow: 'Афиша',
        h1: 'Мероприятия клуба',
        lead: 'Минимум пять форматов развития каждый месяц.',
        crumbs: [['Главная', '/'], ['События']],
      }) +
      section(`    <!-- ЗАГЛУШКА: подставить реальную афишу -->
    <div class="ev-list" data-anim>
${EVENTS.map(
  (e, i) => `      <a class="ev-row" href="/events/${e.slug}/">
        <div class="ev-row__img"><img src="${P}${e.photo}.webp" alt="" loading="lazy"></div>
        <div class="ev-row__d">${e.d}${i ? '' : '<small>Ближайшее</small>'}</div>
        <div><h3>${e.t}</h3><p>${e.x}</p></div>
        <span class="btn btn--ghost">Записаться <span class="arr" aria-hidden="true"></span></span>
      </a>`
).join('\n')}
    </div>
    <div style="margin-top:44px" data-anim>
      <a class="btn" href="/events/archive/">Архив мероприятий <span class="arr" aria-hidden="true"></span></a>
    </div>`) +
      cta(),
  });

  /* ------------------------------------ 11. Страница мероприятия ------- */
  for (const e of EVENTS) {
    pages.push({
      url: `/events/${e.slug}/`,
      title: `${e.t} — Деловая Жизнь`,
      desc: e.x,
      body:
        pageHead({
          eyebrow: e.d,
          h1: e.t,
          lead: e.x,
          crumbs: [['Главная', '/'], ['События', '/events/'], [e.t]],
        }) +
        section(`    <div class="split split--wide" data-anim>
      <div class="split__img"><img src="${P}${e.photo}.webp" alt="${e.t}" loading="lazy"></div>
      <div class="prose">
        <!-- ЗАГЛУШКА: программа, спикеры, место и время -->
        <h2 style="margin-top:0">Программа</h2>
        <ul>
          <li>Сбор гостей и знакомство</li>
          <li>Основная часть формата</li>
          <li>Разбор запросов участников</li>
          <li>Свободное общение</li>
        </ul>
        <dl class="res-meta">
          <div><dt>Дата</dt><dd>${e.d}</dd></div>
          <div><dt>Место</dt><dd>Бизнес-дом клуба</dd></div>
          <div><dt>Участие</dt><dd>Резиденты и приглашённые гости</dd></div>
        </dl>
        <a class="btn btn--solid" href="/join/">Записаться гостем <span class="arr" aria-hidden="true"></span></a>
      </div>
    </div>`),
    });
  }

  /* --------------------------------------- 12. Архив мероприятий ------- */
  pages.push({
    url: '/events/archive/',
    title: 'Архив мероприятий — Деловая Жизнь',
    desc: 'Прошедшие мероприятия клуба: форматы, фотографии и итоги.',
    body:
      pageHead({
        eyebrow: 'Архив',
        h1: 'Что уже прошло',
        lead: 'История и масштаб клуба — 165+ мероприятий.',
        crumbs: [['Главная', '/'], ['События', '/events/'], ['Архив']],
      }) +
      section(`    <div class="ev-list" data-anim>
${PAST_EVENTS.map(
  (e) => `      <div class="ev-row ev-row--past">
        <div class="ev-row__img"><img src="${P}${e.photo}.webp" alt="" loading="lazy"></div>
        <div class="ev-row__d">${e.d}<small>Прошло</small></div>
        <div><h3>${e.t}</h3><p>${e.x}</p></div>
        <span></span>
      </div>`
).join('\n')}
    </div>`) +
      cta(),
  });

  /* ------------------------------------------------------ 13. Блог ----- */
  const postCards = POSTS.map(
    (p, i) => `      <article class="post" data-anim${i ? ` data-delay="${i * 70}"` : ''}>
        <a href="/blog/${p.slug}/">
          <div class="post__img"><img src="${P}${p.photo}.webp" alt="" loading="lazy"></div>
          <div class="post__meta">${p.cat}</div>
          <h3>${p.t}</h3>
          <p>${p.x}</p>
        </a>
      </article>`
  ).join('\n');

  pages.push({
    url: '/blog/',
    title: 'Блог — Деловая Жизнь',
    desc: 'Статьи, кейсы и разборы бизнес-клуба «Деловая Жизнь».',
    body:
      pageHead({
        eyebrow: 'Блог',
        h1: 'Статьи и кейсы',
        lead: 'Как устроено сообщество и что оно даёт бизнесу.',
        crumbs: [['Главная', '/'], ['Блог']],
      }) +
      section(`    <div class="filters" data-anim>
      <a class="chip is-on" href="/blog/">Все</a>
${BLOG_CATS.map((c) => `      <a class="chip" href="/blog/category/${c.slug}/">${c.t}</a>`).join('\n')}
    </div>
    <div class="posts">
${postCards}
    </div>`) +
      cta(),
  });

  /* --------------------------------------------------- 14. Статья ------ */
  for (const p of POSTS) {
    pages.push({
      url: `/blog/${p.slug}/`,
      title: `${p.t} — Деловая Жизнь`,
      desc: p.x,
      body:
        pageHead({
          eyebrow: p.cat,
          h1: p.t,
          crumbs: [['Главная', '/'], ['Блог', '/blog/'], [p.t]],
        }) +
        section(`    <article class="prose" data-anim>
      <!-- ЗАГЛУШКА: текст статьи -->
      <p class="lead">${p.x}</p>
      <img src="${P}${p.photo}.webp" alt="" loading="lazy">
      <h2>Как это работает</h2>
      <p>Здесь будет основной текст статьи. Формат материалов клуба — короткие
      разборы с конкретными примерами резидентов и практическими выводами.</p>
      <blockquote><p>Пришёл за окружением. Нашёл партнёра. Открыли новое направление бизнеса.</p></blockquote>
      <h2>Что с этим делать</h2>
      <p>В конце каждой статьи — приглашение на гостевой визит, чтобы читатель
      мог перейти от чтения к участию.</p>
      <hr>
      <a class="btn btn--solid" href="/join/">Записаться на гостевой визит <span class="arr" aria-hidden="true"></span></a>
    </article>`),
    });
  }

  /* ------------------------------------------- 15. Рубрика блога ------- */
  for (const c of BLOG_CATS) {
    const inCat = POSTS.filter((p) => p.cat === c.t);
    pages.push({
      url: `/blog/category/${c.slug}/`,
      title: `${c.t} — блог клуба «Деловая Жизнь»`,
      desc: `Статьи по теме «${c.t}».`,
      body:
        pageHead({
          eyebrow: 'Рубрика',
          h1: c.t,
          crumbs: [['Главная', '/'], ['Блог', '/blog/'], [c.t]],
        }) +
        section(`    <div class="posts">
${(inCat.length ? inCat : POSTS).map(
  (p, i) => `      <article class="post" data-anim${i ? ` data-delay="${i * 70}"` : ''}>
        <a href="/blog/${p.slug}/">
          <div class="post__img"><img src="${P}${p.photo}.webp" alt="" loading="lazy"></div>
          <div class="post__meta">${p.cat}</div>
          <h3>${p.t}</h3>
          <p>${p.x}</p>
        </a>
      </article>`
).join('\n')}
    </div>`) +
        cta(),
    });
  }

  /* ---------------------------------------------- 16. Партнёрство ------ */
  pages.push({
    url: '/partnership/',
    title: 'Партнёрство — Деловая Жизнь',
    desc: 'Как стать партнёром, спонсором, спикером или площадкой бизнес-клуба.',
    body:
      pageHead({
        eyebrow: 'Партнёрство',
        h1: 'Работать вместе с клубом',
        lead: 'Не список логотипов, а совместные проекты с сообществом из 140 компаний Пермского края.',
        crumbs: [['Главная', '/'], ['Партнёрство']],
      }) +
      section(`    <div class="tiers">
      <div class="tier" data-anim>
        <h3>Спонсорство</h3>
        <p>Присутствие бренда в форматах клуба и прямой доступ к аудитории собственников.</p>
        <ul><li>Интеграция в мероприятия</li><li>Совместные материалы</li><li>Доступ к резидентам</li></ul>
      </div>
      <div class="tier" data-anim data-delay="70">
        <h3>Спикерство</h3>
        <p>Выступление на закрытых форматах для предпринимателей вашего профиля.</p>
        <ul><li>Форум-группы</li><li>Бизнес-завтраки</li><li>Отраслевые встречи</li></ul>
      </div>
      <div class="tier" data-anim data-delay="140">
        <h3>Площадки</h3>
        <p>Приём мероприятий клуба на вашей территории — с гостевым визитом внутрь.</p>
        <ul><li>Гостевые визиты</li><li>Выездные форматы</li><li>Совместные события</li></ul>
      </div>
    </div>` ) +
      section(head('Заявка на партнёрство', 'Форма') + `    <div class="form-card" data-anim>
      <form class="js-lead" data-thanks="/thanks/">
        <div class="field"><label for="p-name">Имя</label>
          <input id="p-name" name="name" autocomplete="name" placeholder="Иван Иванов" required></div>
        <div class="field"><label for="p-org">Компания</label>
          <input id="p-org" name="org" autocomplete="organization" placeholder="ООО «Компания»" required></div>
        <div class="field"><label for="p-mail">Почта</label>
          <input id="p-mail" name="email" type="email" autocomplete="email" placeholder="mail@company.ru" required></div>
        <div class="field"><label for="p-msg">Что предлагаете</label>
          <textarea id="p-msg" name="message" placeholder="Коротко о предложении" required></textarea></div>
        <button class="btn btn--solid" type="submit" style="margin-top:12px">
          Отправить <span class="arr" aria-hidden="true"></span></button>
      </form>
    </div>`, 'stats'),
  });

  /* ------------------------------ 17. Политика конфиденциальности ------ */
  pages.push({
    url: '/privacy/',
    title: 'Политика конфиденциальности — Деловая Жизнь',
    desc: 'Как бизнес-клуб «Деловая Жизнь» обрабатывает персональные данные.',
    body:
      pageHead({
        h1: 'Политика конфиденциальности',
        crumbs: [['Главная', '/'], ['Политика конфиденциальности']],
      }) +
      section(`    <div class="prose prose--cols" data-anim>
      <!-- ЗАГЛУШКА: юридический текст должен подготовить юрист заказчика -->
      <p><strong>Внимание:</strong> ниже рыба. Перед публикацией текст должен
      подготовить или проверить юрист.</p>
      <h2>1. Общие положения</h2>
      <p>Политика описывает порядок обработки персональных данных, которые
      пользователь передаёт через формы на сайте.</p>
      <h2>2. Какие данные собираются</h2>
      <p>Имя, название организации, адрес электронной почты, номер телефона —
      всё, что пользователь указывает добровольно.</p>
      <h2>3. Цели обработки</h2>
      <p>Связь с пользователем по заявке, приглашение на мероприятия клуба.</p>
      <h2>4. Передача третьим лицам</h2>
      <p>Данные не передаются третьим лицам, кроме случаев, предусмотренных законом.</p>
      <h2>5. Контакты</h2>
      <p>По вопросам обработки данных: <a href="mailto:club@delolife.club">club@delolife.club</a></p>
    </div>`),
  });

  /* ----------------------------------------------------- 18. Спасибо -- */
  pages.push({
    url: '/thanks/',
    title: 'Заявка отправлена — Деловая Жизнь',
    desc: 'Заявка принята, мы свяжемся с вами.',
    body: `<section class="center-page">
  <div class="wrap">
    <p class="eyebrow" data-anim>Заявка отправлена</p>
    <h1 data-anim data-delay="60">Спасибо, мы получили вашу заявку</h1>
    <p class="lead" data-anim data-delay="120">
      Свяжемся с вами в ближайшее время и пригласим на гостевой визит.
    </p>
    <div data-anim data-delay="180">
      <a class="btn" href="/">На главную <span class="arr" aria-hidden="true"></span></a>
    </div>
  </div>
</section>`,
  });

  /* --------------------------------------------------------- 19. 404 -- */
  pages.push({
    url: '/404/',
    title: 'Страница не найдена — Деловая Жизнь',
    desc: 'Такой страницы нет.',
    body: `<section class="center-page">
  <div class="wrap">
    <div class="center-page__n" data-anim>404</div>
    <h1 data-anim data-delay="60">Такой страницы нет</h1>
    <p class="lead" data-anim data-delay="120">
      Возможно, ссылка устарела. Начните с главной или посмотрите резидентов клуба.
    </p>
    <div data-anim data-delay="180" style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
      <a class="btn btn--solid" href="/">На главную <span class="arr" aria-hidden="true"></span></a>
      <a class="btn" href="/residents/">Резиденты</a>
    </div>
  </div>
</section>`,
  });

  return pages;
}
