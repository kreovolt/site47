/* Деловая Жизнь — интерактив главной.
   Входные анимации повторяют поведение Elementor: элемент проявляется
   один раз при появлении в вьюпорте, со ступенчатой задержкой. */

(() => {
  'use strict';

  /* Без JS содержимое должно быть видно, поэтому прятать элементы
     разрешаем только когда скрипт действительно выполнился. */
  document.documentElement.classList.add('js');

  /* --- дата в колонтитуле ---------------------------------------------- */
  /* Сайт статический: в разметке стоит день сборки, и без этого
     колонтитул показывал бы одну и ту же дату месяцами. Ставим
     сегодняшнюю — ту, что у читателя. */
  const MONTHS = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
                  'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];

  function setToday(el) {
    const d = new Date();
    const p = (n) => String(n).padStart(2, '0');
    el.textContent = `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
    // Собираем из локальных частей, а не через toISOString: тот переводит
    // в UTC, и вечером в Перми (UTC+5) машинная дата отстала бы на день
    // от написанной рядом словами.
    el.setAttribute('datetime', `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`);
  }

  const dates = document.querySelectorAll('[data-today]');
  dates.forEach(setToday);

  /* Страницу могут оставить открытой на ночь — в полночь перевернём сами. */
  if (dates.length) {
    const tick = () => {
      const n = new Date();
      const midnight = new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1);
      setTimeout(() => { dates.forEach(setToday); tick(); }, midnight - n + 1000);
    };
    tick();
  }

  /* --- входные анимации ------------------------------------------------ */
  const anims = document.querySelectorAll('[data-anim]');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const d = parseInt(e.target.dataset.delay || '0', 10);
        setTimeout(() => {
          e.target.classList.add('is-in');
          // слой композитора нужен только на время появления:
          // will-change навсегда держал бы память под 59 элементов
          setTimeout(() => { e.target.style.willChange = 'auto'; }, 1200);
        }, d);
        io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.05 });
    anims.forEach((el) => io.observe(el));
  } else {
    anims.forEach((el) => el.classList.add('is-in'));
  }

  /* --- цифры дня: прокрутка счётчика ------------------------------------ */
  /* Числа в блоке статистики набегают, как в механическом счётчике.
     Разделитель разрядов сохраняем неразрывным пробелом — иначе
     «14 000» на середине счёта переносится и дёргает раскладку. */
  const NBSP = ' ';

  function runCounter(el) {
    const raw = el.firstChild;                 // текстовый узел до <small>
    if (!raw || raw.nodeType !== 3) return;
    const target = parseInt(raw.textContent.replace(/\s/g, ''), 10);
    if (!Number.isFinite(target)) return;

    const dur = 1100;
    const t0 = performance.now();
    // ширину фиксируем заранее: набегающие цифры иначе дёргают строку
    el.style.minWidth = el.getBoundingClientRect().width + 'px';

    const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, NBSP);
    const step = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      // та же кривая, что у входных появлений
      const eased = 1 - Math.pow(1 - p, 3);
      raw.textContent = fmt(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(step);
      else raw.textContent = fmt(target);
    };
    raw.textContent = fmt(0);
    requestAnimationFrame(step);
  }

  const counters = document.querySelectorAll('.stat__n');
  const slowMotionOff = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (counters.length && !slowMotionOff && 'IntersectionObserver' in window) {
    const co = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        runCounter(e.target);
        co.unobserve(e.target);
      });
    }, { threshold: 0.6 });
    counters.forEach((c) => co.observe(c));
  }

  /* --- прорисовка редакторских пометок --------------------------------- */
  /* Обводки и подчёркивания рисуются штрихом, когда попадают в поле
     зрения — как будто их ведут ручкой. Инлайновый SVG нужен ради
     stroke-dashoffset: фоновой картинке такое не задать. */
  /* Овал строится ПОД РАЗМЕР конкретного слова, а не берётся готовым и
     натягивается на бокс. Готовый овал с фиксированным viewBox тянулся
     под широкое низкое слово и расплющивался — отсюда «растянутый»
     вид. Здесь viewBox равен фактическим пикселям, искажения нет.

     Росчерк идёт одним движением против часовой стрелки и уходит за
     точку старта, как ведут ручкой. */
  function ovalPath(w, h) {
    const cx = w / 2, cy = h / 2;
    const rx = Math.max(4, w / 2 - 2);
    const ry = Math.max(4, h / 2 - 2);
    const ox = rx * 0.552, oy = ry * 0.552;      // безье-приближение дуги
    const j = Math.min(rx, ry) * 0.06;           // лёгкая неровность руки
    const n = (v) => Math.round(v * 10) / 10;
    return [
      `M${n(cx + rx)} ${n(cy - j)}`,
      `C${n(cx + rx)} ${n(cy - oy - j)} ${n(cx + ox + j)} ${n(cy - ry)} ${n(cx - j)} ${n(cy - ry)}`,
      `C${n(cx - ox - j * 2)} ${n(cy - ry)} ${n(cx - rx)} ${n(cy - oy)} ${n(cx - rx)} ${n(cy + j)}`,
      `C${n(cx - rx)} ${n(cy + oy + j)} ${n(cx - ox)} ${n(cy + ry)} ${n(cx + j)} ${n(cy + ry)}`,
      `C${n(cx + ox + j)} ${n(cy + ry)} ${n(cx + rx - j)} ${n(cy + oy)} ${n(cx + rx - j)} ${n(cy - j * 2)}`,
      // перехлёст за начало росчерка
      `C${n(cx + rx - j * 2)} ${n(cy - oy - j)} ${n(cx + ox)} ${n(cy - ry + j)} ${n(cx - rx * 0.28)} ${n(cy - ry + j * 1.4)}`,
    ].join('');
  }

  const INK = {
    circled: { dur: 720, delay: 0, build: ovalPath },
    underlined: {
      dur: 460, delay: 120,
      build: (w, h) => `M2 ${(h / 2).toFixed(1)}C${(w * 0.22).toFixed(1)} ${(h * 0.2).toFixed(1)} ${(w * 0.62).toFixed(1)} ${(h * 0.18).toFixed(1)} ${(w - 2).toFixed(1)} ${(h * 0.42).toFixed(1)}`,
    },
  };

  const inkNodes = [];

  /** Перестраивает росчерк под текущий размер слоя. */
  function drawInk(svg, cfg) {
    const r = svg.getBoundingClientRect();
    const w = Math.max(8, Math.round(r.width));
    const h = Math.max(8, Math.round(r.height));
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    const p = svg.firstChild;
    p.setAttribute('d', cfg.build(w, h));
    const len = Math.ceil(p.getTotalLength());
    svg.style.setProperty('--len', len);
  }

  for (const [cls, cfg] of Object.entries(INK)) {
    document.querySelectorAll('.' + cls).forEach((host) => {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'ink');
      svg.setAttribute('preserveAspectRatio', 'none');
      svg.setAttribute('aria-hidden', 'true');

      const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      p.setAttribute('vector-effect', 'non-scaling-stroke');
      svg.appendChild(p);
      host.appendChild(svg);

      svg.style.setProperty('--dur', cfg.dur + 'ms');
      svg.style.setProperty('--delay', cfg.delay + 'ms');
      drawInk(svg, cfg);
      svg._cfg = cfg;
      inkNodes.push(svg);
    });
  }

  /* При смене ширины окна пропорции слова меняются — перестраиваем,
     иначе овал снова окажется растянутым. */
  let inkTimer;
  window.addEventListener('resize', () => {
    clearTimeout(inkTimer);
    inkTimer = setTimeout(() => {
      inkNodes.forEach((s) => {
        const drawn = s.classList.contains('is-drawn');
        drawInk(s, s._cfg);
        if (drawn) s.classList.add('is-drawn');
      });
    }, 180);
  });

  if (inkNodes.length) {
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add('is-drawn');
          io.unobserve(e.target);
        });
      }, { rootMargin: '0px 0px -15% 0px', threshold: 0.2 });
      inkNodes.forEach((s) => io.observe(s));
    } else {
      inkNodes.forEach((s) => s.classList.add('is-drawn'));
    }
  }

  /* --- липкая шапка ---------------------------------------------------- */
  const hdr = document.getElementById('hdr');
  const onScroll = () => hdr.classList.toggle('is-stuck', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* --- кнопка наверх ---------------------------------------------------- */
  const toTop = document.getElementById('totop');
  if (toTop) {
    const showAt = () => window.innerHeight;      // прокручено больше экрана
    const sync = () => {
      const need = window.scrollY > showAt();
      if (need && toTop.hidden) toTop.hidden = false;
      // класс ставим следующим кадром, иначе переход не проигрывается
      // с только что показанного элемента
      if (need) requestAnimationFrame(() => toTop.classList.add('is-on'));
      else toTop.classList.remove('is-on');
    };
    sync();
    window.addEventListener('scroll', sync, { passive: true });
    // после ухода прозрачности прячем совсем — чтобы не ловил фокус
    toTop.addEventListener('transitionend', (e) => {
      if (e.propertyName === 'opacity' && !toTop.classList.contains('is-on')) {
        toTop.hidden = true;
      }
    });
    toTop.addEventListener('click', () => {
      const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
    });
  }

  /* --- мобильное меню -------------------------------------------------- */
  const burger = document.getElementById('burger');
  const menu = document.getElementById('menu');

  const closeMenu = () => {
    hdr.classList.remove('is-open');
    burger.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    if (menu) menu.hidden = true;
  };

  burger.addEventListener('click', () => {
    const open = hdr.classList.toggle('is-open');
    burger.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    if (menu) menu.hidden = !open;
  });

  hdr.querySelectorAll('.nav a, .menu a').forEach((a) =>
    a.addEventListener('click', closeMenu)
  );
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });

  /* Автозакрытие меню — только на десктопе.
     На узком экране меню занимает почти весь вид, и закрытие по
     случайному касанию или по прокрутке списка ощущалось бы сбоем:
     там его сворачивает сам бургер. Порог тот же, что в стилях. */
  const menuAutoClose = window.matchMedia('(min-width: 1101px)');
  const isOpen = () => hdr.classList.contains('is-open');

  document.addEventListener('click', (e) => {
    if (!isOpen() || !menuAutoClose.matches) return;
    // клик по самому бургеру и внутри меню обрабатывается отдельно
    if (hdr.contains(e.target)) return;
    closeMenu();
  });

  window.addEventListener('scroll', () => {
    if (!isOpen() || !menuAutoClose.matches) return;
    closeMenu();
  }, { passive: true });

  /* --- резиденты: фильтр и показ порциями -------------------------------- */
  /* Все 111 карточек лежат в разметке — так работает и поиск, и страница
     без JS. Скрипт лишь сворачивает список до первой порции: разом это
     семьдесят метров прокрутки на телефоне. */
  const grid = document.getElementById('residents-grid');
  const filters = document.getElementById('filters');
  const more = document.getElementById('res-more');

  if (grid && more) {
    const ПОРЦИЯ = 24;
    let показано = ПОРЦИЯ;
    let фильтр = 'all';

    const подходят = () =>
      [...grid.querySelectorAll('.res')].filter((r) => фильтр === 'all' || r.dataset.cat === фильтр);

    const перерисовать = () => {
      const список = подходят();
      const набор = new Set(список.slice(0, показано));
      grid.querySelectorAll('.res').forEach((r) => { r.hidden = !набор.has(r); });
      const осталось = список.length - показано;
      more.hidden = осталось <= 0;
      if (осталось > 0) more.firstChild.textContent = `Показать ещё ${Math.min(осталось, ПОРЦИЯ)} `;
    };

    more.addEventListener('click', () => {
      показано += ПОРЦИЯ;
      перерисовать();
      // фокус на первую из новых карточек — иначе с клавиатуры
      // после нажатия непонятно, где ты оказался
      const новая = подходят()[показано - ПОРЦИЯ];
      if (новая) новая.setAttribute('tabindex', '-1'), новая.focus({ preventScroll: true });
    });

    if (filters) {
      filters.addEventListener('click', (e) => {
        const chip = e.target.closest('.chip');
        if (!chip) return;
        filters.querySelectorAll('.chip').forEach((c) => c.classList.remove('is-on'));
        chip.classList.add('is-on');
        фильтр = chip.dataset.f;
        показано = ПОРЦИЯ;   // новая отрасль — снова с начала
        перерисовать();
      });
    }

    перерисовать();
  } else if (filters) {
    // главная: карточек мало, порции не нужны
    filters.addEventListener('click', (e) => {
      const chip = e.target.closest('.chip');
      if (!chip) return;
      filters.querySelectorAll('.chip').forEach((c) => c.classList.remove('is-on'));
      chip.classList.add('is-on');
      const f = chip.dataset.f;
      document.querySelectorAll('#residents-grid .res').forEach((r) => {
        r.hidden = f !== 'all' && r.dataset.cat !== f;
      });
    });
  }

  /* --- FAQ-аккордеон --------------------------------------------------- */
  document.querySelectorAll('.faq__item').forEach((item) => {
    const q = item.querySelector('.faq__q');
    const a = item.querySelector('.faq__a');
    q.addEventListener('click', () => {
      const open = item.classList.contains('is-open');
      // закрываем остальные — как в аккордеоне elementor
      item.parentElement.querySelectorAll('.faq__item.is-open')
        .forEach((o) => {
          o.classList.remove('is-open');
          const b = o.querySelector('.faq__q');
          if (b) b.setAttribute('aria-expanded', 'false');
        });
      if (!open) item.classList.add('is-open');
      // состояние читается вслух: без этого скринридер не знает,
      // раскрыт ответ или нет — визуально это видно, на слух нет
      q.setAttribute('aria-expanded', String(!open));
    });
  });

  /* --- формы заявок на внутренних страницах ---------------------------- */
  document.querySelectorAll('form.js-lead').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const bad = [...form.querySelectorAll('[required]')].filter((i) => !i.value.trim());
      if (bad.length) {
        bad.forEach((i) => { i.style.borderColor = '#9c8773'; });
        bad[0].focus();
        return;
      }
      // ЗАГЛУШКА: здесь подключается реальная отправка (CRM / почта).
      console.log('Заявка:', Object.fromEntries(new FormData(form)));
      location.href = form.dataset.thanks || '/site47/thanks/';
    });
    form.addEventListener('input', (e) => { e.target.style.borderColor = ''; });
  });

  /* --- квиз ------------------------------------------------------------ */
  const quiz = document.querySelector('.quiz__box');
  if (quiz) {
    const steps = [...quiz.querySelectorAll('.quiz__step')];
    const bar = document.getElementById('quiz-bar');
    let cur = 0;

    const show = (i) => {
      steps[cur].classList.remove('is-on');
      cur = i;
      steps[cur].classList.add('is-on');
      bar.style.transform = `scaleX(${(cur + 1) / steps.length})`;
    };

    // выбор варианта
    quiz.addEventListener('click', (e) => {
      const opt = e.target.closest('.quiz__opt');
      if (opt) {
        opt.parentElement.querySelectorAll('.quiz__opt')
          .forEach((o) => o.classList.remove('is-on'));
        opt.classList.add('is-on');
        return;
      }
      if (e.target.closest('[data-next]')) {
        const step = steps[cur];
        if (!step.querySelector('.quiz__opt.is-on')) {
          step.querySelector('.quiz__opts').animate(
            [{ transform: 'translateX(0)' }, { transform: 'translateX(-6px)' },
             { transform: 'translateX(6px)' }, { transform: 'translateX(0)' }],
            { duration: 260 }
          );
          return;
        }
        show(cur + 1);
      }
    });

    // отправка контактов
    const form = document.getElementById('quiz-form');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const req = [...form.querySelectorAll('[required]')];
      const bad = req.filter((i) => !i.value.trim());
      if (bad.length) {
        bad.forEach((i) => { i.style.borderColor = '#c98b7a'; });
        bad[0].focus();
        return;
      }
      // ЗАГЛУШКА: сюда подключается реальная отправка заявки (CRM / почта).
      // Пока просто показываем финальный экран.
      console.log('Заявка:', Object.fromEntries(new FormData(form)));
      show(steps.length - 1);
    });
    form.addEventListener('input', (e) => { e.target.style.borderColor = ''; });
  }
})();
