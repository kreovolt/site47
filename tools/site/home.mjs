/**
 * Главная «Деловой Жизни».
 * Блоки и тексты — прежней главной; подача — новая: мягкие карточки,
 * видео клуба в скруглённой раме, тёмная тема. Шапку и подвал ставит
 * общий каркас из layout.mjs, здесь — только содержимое.
 */
import { RESIDENTS } from './residents-data.mjs';

const P = '/assets/photo/';

// В атрибутах кавычки экранируем, в тексте — нет: типограф должен увидеть
// прямую кавычку, чтобы сделать из неё «ёлочку», а &quot; он не узнаёт.
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const txt = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const svg = (d, vb = '0 0 24 24', sw = 1.5) =>
  `<svg viewBox="${vb}" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ARR = svg('<path d="M3 8h10M9 4l4 4-4 4"/>', '0 0 16 16', 1.6);
const CHECK = svg('<path d="m3 8.5 3.2 3.2L13 5"/>', '0 0 16 16', 2);

/* тонкие значки экосистемы — в одну толщину линии */
const ICONS = {
  forum: svg('<circle cx="12" cy="12" r="3.5"/><circle cx="12" cy="4" r="1.6"/><circle cx="12" cy="20" r="1.6"/><circle cx="4" cy="12" r="1.6"/><circle cx="20" cy="12" r="1.6"/>'),
  house: svg('<path d="M3.5 10.5 12 4l8.5 6.5"/><path d="M5.5 9v10.5h13V9"/><path d="M10 19.5v-5h4v5"/>'),
  net: svg('<circle cx="6" cy="7" r="2.2"/><circle cx="18" cy="7" r="2.2"/><circle cx="12" cy="18" r="2.2"/><path d="M8 8.2 10.6 16M16 8.2 13.4 16M8.2 7h7.6"/>'),
  visit: svg('<path d="M3 20V10l5 3V10l5 3V6h3v14"/><path d="M19 20V4h-1"/><path d="M2 20h20"/>'),
  trade: svg('<path d="M5 8h14l-1.2 11.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8L5 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>'),
  badge: svg('<circle cx="12" cy="9" r="5.5"/><path d="m9 13.8-1.5 6.7L12 18l4.5 2.5-1.5-6.7"/>'),
};

/* --- данные ------------------------------------------------------------- */
const presidium = RESIDENTS.filter((r) => r.tier !== 'res');

const ECO = [
  { ico: 'forum', img: 'img_3117', t: 'Форум-группы', d: 'Самый сильный инструмент клуба. Место, где предприниматели находят решения самых сложных вопросов.' },
  { ico: 'house', img: 'img_8372', t: 'Бизнес-дом', d: 'Закрытая площадка для встреч, переговоров и мероприятий — своя территория клуба.' },
  { ico: 'net', img: 'img_6075', t: 'Нетворкинг', d: 'Знакомства, которые перерастают в партнёрства, а не в обмен визитками.' },
  { ico: 'visit', img: 'img_2935', t: 'Гостевые визиты', d: 'Лучшие предприятия региона изнутри — как всё устроено у тех, кто уже вырос.' },
  { ico: 'trade', img: 'img_7373', t: 'Покупай у своих', d: 'Развитие бизнеса внутри сообщества: клиенты и подрядчики, которым уже доверяют.' },
  { ico: 'badge', img: 'img_7946', t: 'Статус резидента', d: 'Принадлежность к сильному предпринимательскому окружению — и всё, что она открывает.' },
];

/* Отрасли — без чисел. На прошлой главной у каждой стояло количество
   резидентов, но настоящей разбивки клуб не давал: числа были примером. */
const INDUSTRIES = ['Производство', 'Строительство и девелопмент', 'Торговля и дистрибуция', 'IT и digital',
  'Профессиональные услуги', 'Медицина и здоровье', 'Логистика и транспорт', 'HoReCa', 'Образование',
  'Финансы и право', 'Недвижимость', 'Реклама и медиа'];

const QUOTES = [
  { t: 'Пришёл за окружением. Нашёл партнёра. Открыли новое направление бизнеса.', a: 'Резидент клуба · производство' },
  { t: 'Один разбор в форум-группе сэкономил мне год и несколько миллионов на ошибке.', a: 'Резидент клуба · строительство' },
  { t: 'Здесь не продают друг другу. Здесь сначала помогают — а сделки приходят следом.', a: 'Резидент клуба · услуги' },
];

const INCL = ['Минимум 5 форматов развития ежемесячно', 'Закрытые форум-группы', 'Статус резидента',
  'Продвижение вашего бизнеса', 'Внутренние рекомендации', 'Доступ к предпринимателям разных отраслей',
  'Участие в жизни клуба', 'Специальные условия партнёров', 'Собственный бизнес-дом'];

const STEPS = [
  ['Оставьте заявку', 'Короткая форма на сайте — 2 минуты.'],
  ['Посетите гостевой визит', 'Познакомьтесь с клубом изнутри.'],
  ['Познакомьтесь с резидентами', 'Поймите, ваши ли это люди.'],
  ['Пройдите интервью', 'Убедимся во взаимной пользе.'],
  ['Станьте частью сообщества', 'Полный доступ ко всем возможностям.'],
];

const QUIZ = [
  ['Какой у вас годовой оборот?', ['До 20 млн ₽', '20–50 млн ₽', '50–150 млн ₽', 'Более 150 млн ₽']],
  ['Ваша роль в компании?', ['Собственник', 'Совладелец', 'Генеральный директор', 'Топ-менеджер']],
  ['Что для вас важнее всего сейчас?', ['Новые клиенты и партнёры', 'Решения по сложным вопросам', 'Окружение и обмен опытом', 'Масштабирование бизнеса']],
];

/* Ответы — формулировки клуба с delolife.club, как на странице «Вопросы». */
const FAQ = [
  ['Какие требования к резиденту клуба?',
    'Мы приглашаем собственников бизнеса (ИП, ООО) или топ-менеджеров крупных компаний. Личный доход резидента должен составлять не менее 300 000 рублей в месяц, в штате компании — не менее 10 человек. Дирекция клуба оставляет за собой право отказать во вступлении без объяснения причин.'],
  ['Что входит в абонемент?',
    '<ul><li>Минимум 5 мероприятий в месяц различного формата: от умного контента до вечеринок</li><li>Право публично использовать статус резидента клуба «Деловая жизнь»</li><li>Участие в мероприятиях клуба как участник и как партнёр на специальных условиях</li><li>Доступ к закрытому телеграм-каналу клуба</li><li>Возможность предоставлять свои товары и услуги резидентам на специальных условиях</li><li>Участие в образовательных программах и проектах клуба</li><li>Гостевая презентация для резидентов клуба — один раз в год</li></ul>'],
  ['Как происходит знакомство с резидентами?',
    'Каждый месяц клуб проводит гостевые встречи: президент клуба и действующие резиденты рассказывают о своём опыте и о том, что даёт резидентство. Узнать дату и место ближайшей встречи можно у менеджера клуба.'],
  ['Сколько сейчас резидентов?',
    'В клубе 140 резидентов — собственники и первые лица компаний Пермского края. В их компаниях работает более 14 000 сотрудников.'],
  ['Что такое «Покупай у своих»?',
    'Программа, по которой резиденты в первую очередь ищут товары и услуги внутри клуба: сырьё и продукцию для бизнеса, консалтинг, бухгалтерию и юристов, образование для себя и детей, туристические продукты. Так финансовые потоки остаются внутри сообщества.'],
  ['Какие форматы проводит клуб?',
    'Стажировки и экскурсии в компании, мастер-классы экспертов, совместные поездки по России и за рубеж, вечеринки, спортивные направления и форум-группы — главный инструмент взаимной поддержки.'],
];

const EVENTS = [
  ['Ближайшее', 'Форум-группа', 'Закрытый разбор задач резидентов в малой группе.'],
  ['Ежемесячно', 'Гостевой визит на производство', 'Экскурсия на предприятие резидента с разбором процессов.'],
  ['Ежемесячно', 'Бизнес-завтрак', 'Неформальное знакомство с резидентами клуба.'],
];

/* шапка раздела: метка, заголовок, подводка и действие справа */
const head = ({ tag, h2, lead, act }) => `
      <div class="head rv">
        <p class="tag">${tag}</p>
        <h2 class="display">${h2}</h2>
        ${lead ? `<p class="lead">${lead}</p>` : ''}
        ${act ? `<div class="head__act">${act}</div>` : ''}
      </div>`;
const d = (i, step = 70) => (i ? ` style="transition-delay:${i * step}ms"` : '');

export function home() {
  return `  <!-- 1. Герой: видео клуба -->
  <section class="hero">
    <div class="hero__frame">
      <video id="hero-video" src="/assets/video/dj-hero-wide.mp4" poster="/assets/video/dj-hero-wide-poster.jpg" autoplay loop muted playsinline></video>
      <div class="hero__scrim"></div>
      <button class="vid-btn" id="vid-btn" type="button" aria-label="Остановить видео">
        ${svg('<path d="M4 2v8M8 2v8"/>', '0 0 12 12', 1.8).replace('<svg ', '<svg class="i-pause" ')}
        ${svg('<path d="M3 1.5v9l7.5-4.5z" fill="currentColor"/>', '0 0 12 12', 0).replace('<svg ', '<svg class="i-play" ')}
      </button>
      <div class="hero__in">
        <div>
          <p class="tag rv">Бизнес-клуб · предпринимательская экосистема</p>
          <h1 class="display rv"${d(1, 80)}>Сильное окружение — ваше конкурентное преимущество</h1>
          <p class="lead rv"${d(2, 80)}>140 предпринимателей Пермского края, которые помогают друг другу находить клиентов, партнёров, принимать сильные решения и масштабировать бизнес.</p>
          <div class="hero__cta rv"${d(3, 80)}>
            <a class="btn btn--light" href="#quiz">Стать гостем клуба ${ARR}</a>
            <a class="btn btn--glass" href="#stories">${svg('<path d="M4 2.5v11l9-5.5z" fill="currentColor"/>', '0 0 16 16', 0)}Истории резидентов</a>
          </div>
        </div>
        <a class="proof rv" href="/residents/"${d(4, 80)}>
          <span class="avatars">${presidium.slice(0, 5).map((r) => `<img src="${P}${r.photo}" alt="" width="42" height="42">`).join('')}</span>
          <span class="proof__txt"><b>140</b><small>резидентов клуба</small></span>
        </a>
      </div>
    </div>
  </section>

  <!-- 2. Цифры -->
  <section class="sec" id="about">
    <div class="wrap">${head({ tag: 'Деловая Жизнь в цифрах', h2: 'Масштаб, который работает на вас' })}
      <div class="bento">
        <div class="cell cell--big rv">
          <img src="${P}img_5970.webp" alt="" loading="lazy">
          <span class="chip-dark">Средний возраст резидента — 38 лет</span>
          <div>
            <div class="cell__n" data-count="140">140</div>
            <p class="cell__c">резидентов — собственники и первые лица компаний Пермского края</p>
          </div>
        </div>
        <div class="cell rv"${d(1)}><div class="cell__n" data-count="500">500<small>млн ₽</small></div><p class="cell__c">сделок прошло между бизнесами резидентов за 2026 год</p></div>
        <div class="cell rv"${d(2)}><div class="cell__n" data-count="165">165<small>+</small></div><p class="cell__c">мероприятий для резидентов</p></div>
        <div class="cell rv"${d(3)}><div class="cell__n" data-count="14000">14 000<small>+</small></div><p class="cell__c">сотрудников работают в компаниях резидентов</p></div>
        <div class="cell rv"${d(4)}><div class="cell__n" data-count="50">50<small>млн ₽</small></div><p class="cell__c">средний годовой доход резидента клуба</p></div>
      </div>
    </div>
  </section>

  <!-- 3. Что получает резидент -->
  <section class="sec" id="eco">
    <div class="wrap">${head({
      tag: 'Что получает резидент', h2: 'Не список мероприятий, а результаты',
      lead: 'Мы продаём не встречи. Мы продаём среду, в которой бизнес растёт быстрее.',
      act: `<a class="btn btn--ghost" href="/eco/">Подробнее об экосистеме ${ARR}</a>`,
    })}
      <div class="grid-3">${ECO.map((x, i) => `
        <article class="card rv"${d(i % 3)}>
          <div class="card__img"><img src="${P}${x.img}.webp" alt="" loading="lazy"></div>
          <div class="card__body">
            <div class="card__top"><span class="ico">${ICONS[x.ico]}</span><h3>${x.t}</h3></div>
            <p>${x.d}</p>
          </div>
        </article>`).join('')}
      </div>
    </div>
  </section>

  <!-- 4. Резиденты -->
  <section class="sec" id="residents">
    <div class="wrap">${head({
      tag: 'Кто уже развивает бизнес вместе с нами', h2: 'Резиденты клуба',
      act: `<a class="btn btn--ghost" href="/residents/">Все резиденты ${ARR}</a>`,
    })}
      <div class="grid-4">${presidium.slice(0, 8).map((r, i) => `
        <a class="res rv" href="/residents/${r.slug}/"${d(i % 4)}>
          <div class="res__img"><img src="${P}${r.photo}" alt="${esc(r.name)}" width="640" height="854" loading="lazy"></div>
          <div class="res__body">
            <span class="res__cat">${r.tier === 'head' ? 'Президент клуба' : txt(r.catName)}</span>
            <h3>${txt(r.name)}</h3>
            <p>${txt(r.role)}</p>
            <span class="res__more">Подробнее ${ARR}</span>
          </div>
        </a>`).join('')}
      </div>
    </div>
  </section>

  <!-- 5. Карта компетенций -->
  <section class="sec">
    <div class="wrap">
      <div class="map rv">${head({
        tag: 'Карта компетенций', h2: 'Какие отрасли представлены в клубе',
        lead: 'Внутри сообщества почти всегда есть тот, кто уже решал вашу задачу.',
      })}
        <div class="pills">${INDUSTRIES.map((x, i) => `<span class="pill${i < 4 ? ' pill--lg' : ''}">${x}</span>`).join('')}</div>
      </div>
    </div>
  </section>

  <!-- 6. Истории -->
  <section class="sec" id="stories">
    <div class="wrap">${head({ tag: 'Почему предприниматели остаются годами', h2: 'Истории, которые продают лучше рекламы' })}
      <!-- ЗАГЛУШКИ: заменить на реальные цитаты и видео-отзывы резидентов -->
      <div class="quotes">${QUOTES.map((q, i) => `
        <figure class="quote${i ? '' : ' quote--deep'} rv"${d(i)}>
          ${svg('<path d="M10 8C6 9 4 12 4 16v6h8v-8H8c0-2 1-4 3-4.5M24 8c-4 1-6 4-6 8v6h8v-8h-4c0-2 1-4 3-4.5" stroke-width="1.6"/>', '0 0 30 30').replace('<svg ', '<svg class="quote__mark" ')}
          <blockquote>${q.t}</blockquote>
          <figcaption>${q.a}</figcaption>
        </figure>`).join('')}
      </div>
    </div>
  </section>

  <!-- 7. Что входит -->
  <section class="sec">
    <div class="wrap">
      <div class="incl rv">${head({ tag: 'Что входит в резидентство', h2: 'Что вы получаете каждый месяц' })}
        <ul>${INCL.map((x) => `<li><span class="check">${CHECK}</span>${x}</li>`).join('')}</ul>
      </div>
    </div>
  </section>

  <!-- 8. Как стать резидентом -->
  <section class="sec">
    <div class="wrap">${head({ tag: 'Как стать резидентом', h2: 'Простой путь к сильному окружению' })}
      <div class="steps">${STEPS.map(([t, p], i) => `
        <div class="step${i === STEPS.length - 1 ? ' step--last' : ''} rv"${d(i, 90)}>
          <span class="step__n">${String(i + 1).padStart(2, '0')}</span>
          <div class="step__bar"><i style="transition-delay:${300 + i * 160}ms"></i></div>
          <h3>${t}</h3><p>${p}</p>
        </div>`).join('')}
      </div>
    </div>
  </section>

  <!-- 9. Квиз -->
  <section class="sec" id="quiz">
    <div class="wrap">
      <div class="quiz rv">
        <div>
          <p class="tag">Интерактив</p>
          <h2 class="display">Подходит ли вам Деловая Жизнь?</h2>
          <p class="lead">2–3 минуты — и мы поймём, будет ли клуб полезен именно вашему бизнесу.</p>
        </div>
        <div class="qbox" id="quiz-box">
          <div class="qbox__top"><span class="qbox__step">Шаг 1 из 4</span><span>Гостевой визит</span></div>
          <div class="qbar"><i></i></div>${QUIZ.map(([q, opts]) => `
          <div class="qstep" data-kind="q">
            <p class="qq">${q}</p>
            <div class="qopts" role="group" aria-label="${esc(q)}">${opts.map((o) => `<button class="qopt" type="button" aria-pressed="false">${o}</button>`).join('')}</div>
          </div>`).join('')}
          <div class="qstep" data-kind="form">
            <p class="qq">Куда прислать результат?</p>
            <form novalidate>
              <div class="qfields">
                <div class="qfield"><label for="q-name">Имя</label><input id="q-name" name="name" autocomplete="name" placeholder="Как к вам обращаться" required></div>
                <div class="qfield"><label for="q-tel">Телефон</label><input id="q-tel" name="phone" type="tel" autocomplete="tel" placeholder="+7 900 000-00-00" required></div>
                <div class="qfield"><label for="q-org">Компания</label><input id="q-org" name="org" autocomplete="organization" placeholder="ООО «Компания»"></div>
                <div class="qfield"><label for="q-mail">Почта</label><input id="q-mail" name="email" type="email" autocomplete="email" placeholder="mail@company.ru"></div>
              </div>
              <p class="qerr" role="alert"></p>
            </form>
          </div>
          <div class="qstep" data-kind="done">
            <div class="qdone">
              <span class="check">${CHECK}</span>
              <p class="qq">Вы нам подходите</p>
              <p>Мы свяжемся с вами в ближайшее время и пригласим на гостевой визит.</p>
            </div>
          </div>
          <div class="qnav">
            <button class="qback" type="button">← Назад</button>
            <button class="btn btn--light btn--sm qnext" type="button" disabled>Далее</button>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 10. Вопросы -->
  <section class="sec" id="faq">
    <div class="wrap faq-wrap">${head({
      tag: 'Частые вопросы', h2: 'Что обычно спрашивают',
      lead: 'Если ответа нет — напишите нам, разберёмся без звонка.',
      act: `<a class="btn btn--ghost" href="/faq/">Все вопросы ${ARR}</a>`,
    })}
      <div class="faq rv">${FAQ.map(([q, a], i) => `
        <div class="faq__item">
          <button class="faq__q" type="button" aria-expanded="false" aria-controls="faq-${i}">${q}<span class="faq__plus">${svg('<path d="M8 3v10M3 8h10"/>', '0 0 16 16', 1.6)}</span></button>
          <div class="faq__a" id="faq-${i}"><div>${a}</div></div>
        </div>`).join('')}
      </div>
    </div>
  </section>

  <!-- 11. Истории успеха -->
  <section class="sec">
    <div class="wrap">${head({
      tag: 'Истории успеха', h2: 'До клуба — что произошло — после',
      lead: 'Здесь будут появляться реальные кейсы резидентов.',
      act: `<a class="btn btn--ghost" href="/blog/">Все истории ${ARR}</a>`,
    })}
      <div class="story">
        <div class="story__col rv"><span class="story__lbl">До клуба</span><p>Компания росла, но собственник принимал ключевые решения в одиночку и упирался в потолок оборота.</p></div>
        <span class="story__arr rv">${ARR}</span>
        <div class="story__col rv"${d(1)}><span class="story__lbl">Что произошло</span><p>Разбор в форум-группе, два знакомства внутри клуба, совместный проект с резидентом из смежной отрасли.</p></div>
        <span class="story__arr rv"${d(1)}>${ARR}</span>
        <div class="story__col story__col--after rv"${d(2)}><span class="story__lbl">После клуба</span><p>Новое направление бизнеса, рост оборота и команда, которая справляется без ручного управления.</p></div>
      </div>
    </div>
  </section>

  <!-- 12. События -->
  <section class="sec" id="events">
    <div class="wrap">${head({
      tag: 'Дайджест мероприятий', h2: 'Ближайшие события клуба',
      act: `<a class="btn btn--ghost" href="/events/">Вся афиша ${ARR}</a>`,
    })}
      <!-- ЗАГЛУШКИ: подставить реальную афишу -->
      <div class="grid-3">${EVENTS.map(([when, t, p], i) => `
        <article class="ev rv"${d(i)}>
          <span class="ev__date">${when}</span>
          <h3>${t}</h3><p>${p}</p>
          <a class="btn btn--ghost btn--sm" href="#quiz">Записаться гостем ${ARR}</a>
        </article>`).join('')}
      </div>
    </div>
  </section>

  <!-- 13. Финал -->
  <section class="sec">
    <div class="wrap">
      <div class="final rv">
        <img src="${P}img_5964.webp" alt="" loading="lazy">
        <p class="tag">Гостевой визит</p>
        <h2 class="display">Возможно, ваше следующее партнёрство начинается именно здесь</h2>
        <p class="lead">Деловая Жизнь — это место, где предприниматели становятся сильнее благодаря окружению.</p>
        <div class="hero__cta"><a class="btn btn--light" href="#quiz">Записаться на гостевой визит ${ARR}</a></div>
      </div>
    </div>
  </section>`;
}
