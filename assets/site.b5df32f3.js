/* «Деловая Жизнь» — скрипт всего сайта */
(() => {
  'use strict';
  const root = document.documentElement;
  root.classList.add('js');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --- тема ---------------------------------------------------------------
     Светлая по умолчанию — палитра клуба светлая. Выбор помним, но
     хранилища может не быть (приватное окно) — тогда без памяти. */
  const KEY = 'dj-theme';
  document.getElementById('theme').addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(KEY, next); } catch (_) {}
    // цвета меняются разом, без своих переходов: иначе стекло шапки уже
    // тёмное, а слова на нём ещё тёмные и на миг пропадают. Плавность
    // даёт сам браузер, переводя один готовый кадр в другой
    const swap = () => {
      root.classList.add('theme-swap');
      root.dataset.theme = next;
      return new Promise((r) => {
        const done = () => { root.classList.remove('theme-swap'); r(); };
        const t = setTimeout(done, 160);
        requestAnimationFrame(() => requestAnimationFrame(() => { clearTimeout(t); done(); }));
      });
    };
    if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const vt = document.startViewTransition(swap);
      [vt.ready, vt.finished, vt.updateCallbackDone].forEach((p) => p.catch(() => {}));
    } else swap();
  });

  /* --- заставка при входе -------------------------------------------------
     Показывать ли, решила строчка в <head> (класс html.intro-on). Здесь —
     пропуск и уборка. Пропускается любым действием: клик, клавиша,
     колесо, касание — заставка не должна держать того, кто торопится. */
  const intro = document.getElementById('intro');
  let introDone;
  const whenIntroGone = new Promise((r) => { introDone = r; });
  if (intro && root.classList.contains('intro-on')) {
    const skip = () => {
      if (!root.classList.contains('intro-on') || root.classList.contains('intro-skip')) return;
      root.classList.add('intro-skip');
      introDone();
    };
    ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach((t) => addEventListener(t, skip, { once: true, passive: true }));
    // шторка пошла вверх — пора проявлять первый экран
    intro.addEventListener('animationstart', (e) => { if (e.target === intro) introDone(); });
    intro.addEventListener('animationend', (e) => {
      if (e.target !== intro) return;
      intro.remove();
      // классы снимаем, когда доиграет и «приближение» страницы
      setTimeout(() => root.classList.remove('intro-on', 'intro-skip'), 1300);
    });
  } else {
    intro?.remove();
    introDone();
  }

  /* --- шапка, меню, наверх ------------------------------------------------ */
  const hdr = document.getElementById('hdr');
  const totop = document.getElementById('totop');
  // у самого низа кнопка «наверх» прячется: там подпись студии в подвале
  let atFoot = false;
  const onScroll = () => {
    // капсула собирается, как только начали листать
    hdr.classList.toggle('is-stuck', scrollY > 8);
    totop.classList.toggle('is-on', scrollY > innerHeight * 1.4 && !atFoot);
  };
  const footBottom = document.querySelector('.ftr__bottom');
  if (footBottom && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => { atFoot = e.isIntersecting; onScroll(); }).observe(footBottom);
  }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  totop.addEventListener('click', () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));

  const menuBtn = document.getElementById('menu-btn');
  const closeMenu = () => { hdr.classList.remove('is-open'); menuBtn.setAttribute('aria-expanded', 'false'); };
  menuBtn.addEventListener('click', () => {
    const open = hdr.classList.toggle('is-open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  hdr.querySelectorAll('.menu a').forEach((a) => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });
  // клик по затемнению под меню закрывает его. Затемнение — ::after
  // самой шапки, поэтому цель клика — сама шапка, а не что-то внутри
  hdr.addEventListener('click', (e) => { if (e.target === hdr) closeMenu(); });

  // подложка под разделами: едет за курсором, в покое стоит под текущим
  // разделом, а если текущего в капсуле нет — прячется
  const nav = hdr.querySelector('.nav');
  if (nav) {
    const links = [...nav.querySelectorAll('a')];
    const cur = nav.querySelector('a[aria-current]');
    const put = (a) => {
      links.forEach((l) => l.classList.toggle('is-hot', l === a));
      if (!a) { nav.classList.remove('has-pill'); return; }
      nav.style.setProperty('--px', a.offsetLeft + 'px');
      nav.style.setProperty('--pw', a.offsetWidth + 'px');
      nav.classList.add('has-pill');
    };
    // первая расстановка — без анимации, иначе подложка выезжает из угла;
    // после шрифтов ширины слов меняются — ставим ещё раз
    put(cur);
    document.fonts?.ready.then(() => put(cur));
    requestAnimationFrame(() => requestAnimationFrame(() => nav.classList.add('is-ready')));
    links.forEach((a) => {
      a.addEventListener('pointerenter', () => put(a));
      a.addEventListener('focus', () => put(a));
    });
    nav.addEventListener('pointerleave', () => put(cur));
    nav.addEventListener('focusout', (e) => { if (!nav.contains(e.relatedTarget)) put(cur); });
    addEventListener('resize', () => put(cur), { passive: true });
  }

  /* --- видео на главной ---------------------------------------------------
     Кнопку паузы убрали по просьбе заказчика (17.12.2026). При «меньше
     движения» в системе видео стоит на первом кадре. */
  const video = document.getElementById('hero-video');
  if (video && reduce) video.pause();

  /* --- счётчики ---------------------------------------------------------- */
  const fmt = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const count = (el) => {
    const to = Number(el.dataset.count);
    const num = el.firstChild;   // текстовый узел с числом; «млн ₽» и «+» — отдельно
    if (reduce || !to) { num.textContent = fmt(to); return; }
    // ширину держим заранее: иначе блок прыгает, пока цифр становится больше
    el.style.minWidth = `${el.getBoundingClientRect().width}px`;
    const t0 = performance.now(), dur = 1400;
    const step = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      num.textContent = fmt(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    num.textContent = '0';
    requestAnimationFrame(step);
  };

  /* --- появление ------------------------------------------------------------
     .rv — разметка главной, [data-anim] — внутренних страниц; задержку
     вторые задают атрибутом data-delay. */
  document.querySelectorAll('[data-anim]').forEach((el) => {
    el.classList.add('rv');
    if (el.dataset.delay) el.style.transitionDelay = `${el.dataset.delay}ms`;
  });
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('is-in');
    e.target.querySelectorAll('[data-count]').forEach(count);
    io.unobserve(e.target);
  }), { rootMargin: '0px 0px -8% 0px' });
  // под заставкой появление не запускаем: оно отыграло бы невидимым
  whenIntroGone.then(() => document.querySelectorAll('.rv').forEach((el) => io.observe(el)));

  /* --- ровные карточки ------------------------------------------------------
     В одном ряду заголовок одной карточки бывает в строку, соседней — в две,
     и описания под ними начинаются вразнобой. Заголовкам ряда ставим высоту
     самого высокого. Сколько строк займёт заголовок, зависит от ширины,
     поэтому считаем при каждом изменении размера окна. */
  const СЕТКИ = '.grid-3, .grid-4, .cards, .posts, .steps, .residents, .team, .tiers';
  const ЗАГОЛОВОК = 'h3, .res__name, .team__n';
  const ровнять = () => document.querySelectorAll(СЕТКИ).forEach((сетка) => {
    const ряды = new Map();
    [...сетка.children].forEach((карточка) => {
      const з = карточка.querySelector(ЗАГОЛОВОК);
      if (!з) return;
      з.style.minHeight = '';
      if (карточка.hidden || !карточка.offsetParent) return;
      // offsetTop, а не getBoundingClientRect: на него не влияет сдвиг
      // анимации появления, у карточек ряда он разный
      const верх = карточка.offsetTop;
      if (!ряды.has(верх)) ряды.set(верх, []);
      ряды.get(верх).push(з);
    });
    ряды.forEach((ряд) => {
      if (ряд.length < 2) return;
      const max = Math.max(...ряд.map((з) => з.offsetHeight));
      ряд.forEach((з) => { if (з.offsetHeight < max) з.style.minHeight = `${max}px`; });
    });
  });
  let кадр = 0;
  const ровнятьПотом = () => { cancelAnimationFrame(кадр); кадр = requestAnimationFrame(ровнять); };
  ровнять();
  addEventListener('resize', ровнятьПотом);
  if (document.fonts) document.fonts.ready.then(ровнятьПотом);

  /* --- вопросы ------------------------------------------------------------- */
  document.querySelectorAll('.faq__item').forEach((item) => {
    const q = item.querySelector('.faq__q');
    q.addEventListener('click', () => {
      const open = !item.classList.contains('is-open');
      item.parentElement.querySelectorAll('.faq__item.is-open').forEach((o) => {
        o.classList.remove('is-open');
        o.querySelector('.faq__q').setAttribute('aria-expanded', 'false');
      });
      item.classList.toggle('is-open', open);
      q.setAttribute('aria-expanded', String(open));
    });
  });

  /* --- резиденты: фильтр по отрасли и показ порциями ---------------------
     Все карточки лежат в разметке — так работает и поиск по странице, и
     страница без JS. Скрипт только сворачивает список до первой порции:
     целиком это семьдесят метров прокрутки на телефоне. */
  const grid = document.getElementById('residents-grid');
  const filters = document.getElementById('filters');
  const more = document.getElementById('res-more');
  if (grid && more) {
    const ПОРЦИЯ = 24;
    let показано = ПОРЦИЯ, фильтр = 'all';
    const подходят = () => [...grid.querySelectorAll('.res')].filter((r) => фильтр === 'all' || r.dataset.cat === фильтр);
    const перерисовать = () => {
      const список = подходят();
      const набор = new Set(список.slice(0, показано));
      grid.querySelectorAll('.res').forEach((r) => {
        r.hidden = !набор.has(r);
        // карточки, которые появились после «показать ещё» или фильтра,
        // наблюдатель появления уже не увидит — показываем сразу
        if (!r.hidden) r.classList.add('is-in');
      });
      const осталось = список.length - показано;
      more.hidden = осталось <= 0;
      if (осталось > 0) more.firstChild.textContent = `Показать ещё ${Math.min(осталось, ПОРЦИЯ)} `;
      ровнятьПотом();
    };
    more.addEventListener('click', () => {
      показано += ПОРЦИЯ;
      перерисовать();
      // фокус на первую из новых карточек — иначе с клавиатуры непонятно,
      // где оказался после нажатия
      const новая = подходят()[показано - ПОРЦИЯ];
      if (новая) { новая.setAttribute('tabindex', '-1'); новая.focus({ preventScroll: true }); }
    });
    if (filters) {
      // на телефоне кнопки — лента с прокруткой: выбранную держим на виду
      const наВиду = (chip, плавно) => {
        const сдвиг = chip.getBoundingClientRect().left - filters.getBoundingClientRect().left;
        filters.scrollTo({ left: filters.scrollLeft + сдвиг - (filters.clientWidth - chip.offsetWidth) / 2, behavior: плавно ? 'smooth' : 'instant' });
      };
      const включить = (chip, плавно = true) => {
        filters.querySelectorAll('.chip').forEach((c) => {
          c.classList.toggle('is-on', c === chip);
          c.setAttribute('aria-pressed', String(c === chip));
        });
        наВиду(chip, плавно);
        фильтр = chip.dataset.f;
        показано = ПОРЦИЯ;   // новая отрасль — снова с начала
        перерисовать();
      };
      filters.addEventListener('click', (e) => {
        const chip = e.target.closest('.chip');
        if (!chip) return;
        включить(chip);
        // адрес запоминает отрасль: ссылкой можно поделиться, «назад» вернёт сюда
        const адрес = new URL(location.href);
        if (chip.dataset.f === 'all') адрес.searchParams.delete('f'); else адрес.searchParams.set('f', chip.dataset.f);
        history.replaceState(null, '', адрес);
      });
      // пришли с главной по кнопке отрасли: /residents/?f=med#filters
      const изАдреса = new URLSearchParams(location.search).get('f');
      const chip = изАдреса && filters.querySelector(`.chip[data-f="${CSS.escape(изАдреса)}"]`);
      // плавную прокрутку ленты перебил бы переход страницы к #filters
      // и переход к якорю после загрузки сбрасывает ленту в начало — повторяем
      if (chip) {
        включить(chip, false);
        chip.focus({ preventScroll: true });
        addEventListener('load', () => requestAnimationFrame(() => наВиду(chip, false)), { once: true });
      }
    }
    перерисовать();
  }

  /* --- формы заявок ---------------------------------------------------------
     Пустые обязательные поля подсвечиваем и пишем, что не так, — одного
     цвета мало. Отправки пока нет: заявка уходит в консоль и ведёт на
     страницу «спасибо». ЗАГЛУШКА: нужен адрес CRM или почты клуба. */
  document.querySelectorAll('form.js-lead').forEach((form) => {
    // своя проверка вместо всплывашки браузера: та на каждом устройстве
    // выглядит по-своему и не говорит, какие поля пустые
    form.noValidate = true;
    const err = document.createElement('p');
    err.className = 'form-err';
    err.setAttribute('role', 'alert');
    form.insertBefore(err, form.querySelector('button[type="submit"]'));
    form.addEventListener('input', (e) => e.target.closest('.field')?.classList.remove('is-bad'));
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const need = [...form.querySelectorAll('[required]')].filter((el) => !el.value.trim());
      need.forEach((el) => el.closest('.field')?.classList.add('is-bad'));
      if (need.length) {
        const названия = need.map((el) => form.querySelector(`label[for="${el.id}"]`)?.textContent.trim()).filter(Boolean)
          // «Почта» → «почта», но «ФИО» остаётся «ФИО»
          .map((t) => (t === t.toUpperCase() ? t : t[0].toLowerCase() + t.slice(1)));
        err.textContent = `Заполните: ${названия.join(', ')}.`;
        need[0].focus();
        return;
      }
      const почта = form.querySelector('input[type="email"]');
      if (почта && !почта.checkValidity()) {
        почта.closest('.field')?.classList.add('is-bad');
        err.textContent = 'Почта указана с ошибкой — проверьте адрес.';
        почта.focus();
        return;
      }
      err.textContent = '';
      console.log('Заявка:', Object.fromEntries(new FormData(form)));
      location.href = form.dataset.thanks || '/site47/thanks/';
    });
  });

  /* --- квиз на главной ----------------------------------------------------
     Три вопроса с одним ответом, потом контакты, потом итог. «Далее»
     активна только после выбора — чтобы не проскакивать вопросы. */
  const quiz = document.getElementById('quiz-box');
  if (quiz) {
    const steps = [...quiz.querySelectorAll('.qstep')];
    const bar = quiz.querySelector('.qbar i');
    const label = quiz.querySelector('.qbox__step');
    const back = quiz.querySelector('.qback');
    const next = quiz.querySelector('.qnext');
    const nav = quiz.querySelector('.qnav');
    const answers = {};
    let i = 0;
    const render = () => {
      steps.forEach((s, k) => s.classList.toggle('is-on', k === i));
      const s = steps[i];
      const total = steps.length - 1;       // последний шаг — итог, его не считаем
      bar.style.width = `${Math.min(100, ((i + 1) / total) * 100)}%`;
      label.textContent = i < total ? `Шаг ${i + 1} из ${total}` : 'Готово';
      back.classList.toggle('is-hidden', i === 0 || s.dataset.kind === 'done');
      nav.hidden = s.dataset.kind === 'done';
      if (s.dataset.kind === 'q') { next.textContent = 'Далее'; next.disabled = !answers[i]; }
      else if (s.dataset.kind === 'form') { next.textContent = 'Узнать результат'; next.disabled = false; }
    };
    quiz.addEventListener('click', (e) => {
      const opt = e.target.closest('.qopt');
      if (!opt) return;
      opt.parentElement.querySelectorAll('.qopt').forEach((o) => o.setAttribute('aria-pressed', String(o === opt)));
      answers[i] = opt.textContent.trim();
      next.disabled = false;
    });
    back.addEventListener('click', () => { if (i > 0) { i -= 1; render(); } });
    next.addEventListener('click', () => {
      const s = steps[i];
      if (s.dataset.kind === 'form') {
        const err = quiz.querySelector('.qerr');
        const need = [...s.querySelectorAll('input[required]')].filter((el) => !el.value.trim());
        s.querySelectorAll('.qfield').forEach((f) => f.classList.remove('is-bad'));
        need.forEach((el) => el.closest('.qfield').classList.add('is-bad'));
        if (need.length) { err.textContent = 'Заполните имя и телефон — по ним менеджер свяжется с вами.'; need[0].focus(); return; }
        err.textContent = '';
        // ЗАГЛУШКА: отправка в CRM или на почту клуба
        console.log('Квиз:', { ...Object.fromEntries(new FormData(s.querySelector('form'))), ответы: Object.values(answers) });
      }
      i = Math.min(steps.length - 1, i + 1);
      render();
    });
    quiz.querySelector('form').addEventListener('submit', (e) => { e.preventDefault(); next.click(); });
    render();
  }
})();
