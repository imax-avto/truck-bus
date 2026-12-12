(() => {
  'use strict';

  const escape = value => String(value).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[ch]);
  // A few source filenames contain literal "%20". Encode each path segment once.
  const photoURL = path => path.split('/').map(encodeURIComponent).join('/');
  const normalize = value => value.toLocaleLowerCase('uk').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const labels = {
    '/': 'Трак-Бас · російськомовна версія',
    '/ua/': 'Трак-Бас · українська версія',
    '/novosti': 'Огляд новин',
    '/contacts': 'Контакти',
    '/partneram': 'Співпраця з партнерами',
    '/fotogalereya': 'Фотогалерея',
    '/avtomobili/isuzu': 'Isuzu NMR85',
    '/avtomobili/isuzu-npr': 'Isuzu NPR',
    '/avtomobili/isuzu-nqr90': 'Isuzu NQR90',
    '/pereoborydovanie-avtobysov': 'Переобладнання автобусів',
    '/remont-avtobusov/kuzovnoj-remont': 'Кузовний ремонт автобусів',
    '/remont-avtobusov/avarijnyj-remont-avtobusov': 'Аварійний ремонт автобусів',
    '/remont-avtobusov/agregatnyj-remont': 'Агрегатний ремонт',
    '/remont-avtobusov/dop-oborudovanie-dlya-avtobusov': 'Додаткове обладнання для автобусів',
    '/kyzova-fyrgonu/kyzova-fyrgoni': 'Виробництво кузовів для вантажівок',
    '/kyzova-fyrgonu/bortovye-i-tentovanye-kuzova': 'Бортові й тентовані кузови',
    '/kyzova-fyrgonu/promtovarnye-furgony': 'Промтоварні фургони',
    '/kyzova-fyrgonu/izotermicheskie-refrizheratornye-furgony': 'Ізотермічні фургони та рефрижератори',
    '/kyzova-fyrgonu/spetsialnye-kuzova-furgony': 'Спеціальні фургони та мобільні майстерні',
    '/kyzova-fyrgonu/khlebnye-kuzova-furgony': 'Хлібні фургони',
    '/kyzova-fyrgonu/remont-kuzovov-furgonov': 'Ремонт кузовів і фургонів'
  };
  // Project names and publication dates from the original news index.
  const projects = {
    65: ['Рефрижератор Isuzu NQR90', '15.06.2020'],
    66: ['Пересувна аварійна майстерня', '13.04.2020'],
    62: ['Ізотермічний фургон Isuzu NMR', '07.03.2016'],
    61: ['Бортові платформи з тентом', '25.02.2016'],
    58: ['Фургон із сендвіч-панелей на шасі МАЗ', '04.01.2016'],
    57: ['Промтоварний фургон Isuzu NPR75', '30.11.2015'],
    56: ['Переобладнання автомобілів Great Wall', '05.11.2015'],
    54: ['Термічний фургон із сендвіч-панелей', '05.10.2015'],
    52: ['Відновлення міжміських автобусів Богдан та Еталон', '10.09.2015'],
    55: ['Бортова платформа Hyundai H100', '02.09.2015'],
    51: ['Відновлення автобусів I-VAN', '19.08.2015'],
    48: ['Борт-тент зі зсувним дахом', '05.05.2015'],
    47: ['Переобладнання автобуса', '02.03.2015'],
    46: ['Фургон із сендвіч-панелей на шасі TATA', '26.02.2015'],
    45: ['Фарбування автобусів', '28.01.2015'],
    44: ['Відновлення автобуса Еталон', '12.11.2014'],
    49: ['Відновлення автобуса ПАЗ', '08.06.2015'],
    50: ['Автобус Еталон', '03.07.2015'],
    26: ['Полегшений рефрижераторний фургон', '01.07.2014'],
    27: ['Капітальний ремонт семи автобусів Богдан', '01.07.2014']
  };
  const articles = (window.sourceArticles || []).map(item => {
    const id = item.path.match(/^\/novosti\/(\d+)-/)?.[1];
    const [name, date] = projects[id] || [labels[item.path] || item.title, ''];
    const images = [...item.images];
    if (id === '57') images.unshift('assets/images_30.11.2015_1.jpg');
    const search = normalize([name, date, item.title, ...item.text].join(' '));
    return { ...item, images, name, date, search, news: !!id };
  });

  const icon = path => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"
    aria-hidden="true"><path d="${path}"/></svg>`;
  const left = icon('M15 5 8 12l7 7');
  const right = icon('m9 5 7 7-7 7');
  const dialog = document.createElement('dialog');
  dialog.className = 'tb-archive';
  dialog.setAttribute('aria-labelledby', 'tb-archive-title');
  dialog.innerHTML = `
    <div class="tb-archive-tools">
      <button class="tb-archive-back" type="button" hidden>${left}До результатів</button>
      <span class="tb-archive-caption"></span>
      <button class="tb-archive-close" type="button" aria-label="Закрити вікно">${icon('M6 6l12 12M6 18 18 6')}</button>
    </div>
    <div class="tb-archive-content"></div>`;
  document.body.append(dialog);
  const find = selector => dialog.querySelector('.tb-archive-' + selector);
  const content = find('content');
  const back = find('back');
  let opener, results, changePhoto;

  function show(title, caption, body, canGoBack = false) {
    changePhoto = null;
    back.hidden = !canGoBack;
    find('caption').textContent = canGoBack ? '' : caption;
    content.innerHTML = `<h2 id="tb-archive-title" class="tb-archive-title" tabindex="-1">${escape(title)}</h2>${body}`;
    if (!dialog.open) {
      dialog.showModal();
      document.documentElement.classList.add('tb-archive-open');
    }
    content.scrollTop = 0;
    find('title').focus({ preventScroll: true });
  }

  function library(restore = false) {
    const list = articles.filter(item => !results.news || item.news);
    show(results.news ? 'Виконані роботи' : 'Усі матеріали', 'Архів Трак-Бас', `
      <label class="tb-archive-search">
        ${icon('M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0ZM15.2 15.2 21 21')}
        <input class="tb-archive-input" type="search" aria-label="Пошук в архіві"
          placeholder="Модель, тип кузова або послуга" autocomplete="off">
      </label>
      <p class="tb-archive-count" role="status"></p>
      <div class="tb-archive-list"></div>`);
    const input = find('input');
    input.value = results.query;
    function draw() {
      results.query = input.value;
      const words = normalize(input.value).split(' ');
      const matches = list.filter(item => words.every(word => item.search.includes(word)));
      find('count').textContent = `Знайдено матеріалів: ${matches.length} із ${list.length}`;
      find('list').innerHTML = matches.map(item => `
        <button class="tb-archive-row" type="button" data-article="${escape(item.path)}">
          ${item.images.length ? `<img class="tb-archive-cover" src="${photoURL(item.images[0])}" alt="" loading="lazy">`
            : `<span class="tb-archive-cover">${icon('M5 3h10l4 4v14H5zM9 11h6M9 15h6')}</span>`}
          <span>${escape(item.name)}${item.date ? `<small>${item.date}</small>` : ''}</span>${right}
        </button>`).join('') || `
        <p class="tb-archive-text">Збігів немає. Спробуйте іншу назву або номер моделі.</p>
        <button class="tb-archive-reset" type="button">Скинути пошук</button>`;
      const reset = find('reset');
      if (reset) reset.onclick = () => { input.value = ''; draw(); input.focus(); };
    }
    input.oninput = draw;
    draw();
    if (restore) {
      content.scrollTop = results.scroll;
      const previous = [...dialog.querySelectorAll('.tb-archive-row')].find(row => row.dataset.article === results.path);
      (previous || input).focus({ preventScroll: true });
    }
  }

  function gallery(item, initialPhoto) {
    const images = item.images;
    const multiple = images.length > 1;
    find('gallery').innerHTML = `
      <div class="tb-archive-stage">
        <img class="tb-archive-photo" draggable="false" alt="">
        ${multiple ? `
          <button type="button" class="tb-archive-prev" aria-label="Попереднє фото">${left}</button>
          <button type="button" class="tb-archive-next" aria-label="Наступне фото">${right}</button>
          <span class="tb-archive-position" aria-live="polite" aria-atomic="true"></span>` : ''}
      </div>
      ${multiple ? `<div class="tb-archive-thumbs">${images.map((image, i) => `
        <button type="button" class="tb-archive-thumb" aria-label="Переглянути фото ${i + 1}">
          <img src="${photoURL(image)}" loading="lazy" alt="">
        </button>`).join('')}</div>` : ''}`;
    const photo = find('photo');
    const strip = find('thumbs');
    const thumbs = [...dialog.querySelectorAll('.tb-archive-thumb')];
    let index = 0;
    function select(i) {
      index = (i + images.length) % images.length;
      photo.alt = `${item.name}, фото ${index + 1} з ${images.length}`;
      photo.src = photoURL(images[index]);
      if (!multiple) return;
      find('position').textContent = `${index + 1} / ${images.length}`;
      thumbs.forEach((thumb, n) => thumb.setAttribute('aria-current', String(n === index)));
      const current = thumbs[index];
      strip.scrollLeft = current.offsetLeft - (strip.clientWidth - current.offsetWidth) / 2;
    }
    select(Math.max(0, images.indexOf(initialPhoto)));
    if (!multiple) return;
    changePhoto = delta => select(index + delta);
    thumbs.forEach((thumb, n) => { thumb.onclick = () => select(n); });
    find('prev').onclick = () => changePhoto(-1);
    find('next').onclick = () => changePhoto(1);
    let start;
    const stage = find('stage');
    stage.ontouchstart = e => { start = e.touches.length === 1 ? e.touches[0] : null; };
    stage.ontouchend = e => {
      if (!start) return;
      const dx = e.changedTouches[0].clientX - start.clientX;
      const dy = e.changedTouches[0].clientY - start.clientY;
      start = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) changePhoto(dx < 0 ? 1 : -1);
    };
  }

  function article(path, initialPhoto) {
    const item = articles.find(record => record.path === path);
    if (!item) {
      show('Матеріал недоступний', 'Архів Трак-Бас', `
        <p class="tb-archive-text">Уточніть деталі у менеджера.</p>
        <a class="tb-archive-cta" href="contacts.html">Зв’язатися з нами</a>`, !!results);
      return;
    }
    const paragraphs = item.text.filter((line, index) => line && !(index === 0 && line === item.title)
      && !/^(Свяжитесь с нами|Тел:|Этот адрес электронной почты защищен)/i.test(line));
    const lang = path === '/ua/' ? 'uk' : 'ru';
    show(item.name, 'Архів Трак-Бас', `
      ${item.date ? `<p class="tb-archive-date">Опубліковано ${item.date}</p>` : ''}
      ${item.images.length ? '<div class="tb-archive-gallery" role="group" aria-label="Фотогалерея"></div>' : ''}
      ${paragraphs.length ? `
        <p class="tb-archive-meta">Мовою оригіналу</p>
        <div class="tb-archive-text" lang="${lang}">${paragraphs.map(line => `<p>${escape(line)}</p>`).join('')}</div>`
        : !item.images.length ? '<p class="tb-archive-text">У цьому матеріалі немає технічних характеристик. Комплектацію можна уточнити у менеджера.</p>' : ''}
      <p class="tb-archive-note">Архівний матеріал. Поточну наявність, комплектацію та вартість уточнюйте у менеджера.</p>
      <div class="tb-archive-actions">
        <a class="tb-archive-cta" href="contacts.html?subject=${encodeURIComponent(item.name)}">Обговорити з менеджером</a>
        <a class="tb-archive-link" href="https://truck-bus.com.ua${escape(item.path)}" target="_blank" rel="noopener">Першоджерело</a>
      </div>`, !!results);
    if (item.images.length) gallery(item, initialPhoto);
  }

  function sources() {
    show('Джерела та дані', 'Трак-Бас', `
      <div class="tb-archive-text">
        <p>Описи моделей, послуг та фотографії робіт зібрано на
          <a class="tb-archive-link" href="https://truck-bus.com.ua/" target="_blank" rel="noopener">сайті Трак-Бас</a>.
          Архівні матеріали зберегли мову оригіналу. Дати публікації не свідчать про поточну наявність техніки.</p>
        <p>Панорами та профілі Isuzu у вітрині й порівняння шасі з фургоном — ілюстрації, створені за допомогою ШІ. Фотографії виконаних робіт доступні в архіві.</p>
        <p>Адресу офісу й електронну пошту взято з
          <a class="tb-archive-link" href="https://bus-motor.com/dilerska-merezha/" target="_blank" rel="noopener">дилерської мережі Bus Motor</a>.</p>
        <p>Форма створює лист у вашій поштовій програмі. Сайт не зберігає контактних даних.
          Менеджер отримає ваш запит, коли ви надішлете лист.</p>
        <p>Новина про тентовані кузови від 19.12.2018 була недоступна під час перенесення.
          Опис бортових і тентованих кузовів є в архіві.</p>
      </div>
      <button class="tb-archive-cta" type="button" data-library>Відкрити архів</button>`);
  }

  document.addEventListener('click', event => {
    const trigger = event.target.closest('[data-article], [data-library], [data-sources]');
    if (!trigger || event.defaultPrevented) return;
    event.preventDefault();
    if (!dialog.open) {
      opener = trigger;
      results = null;
    }
    if (trigger.hasAttribute('data-library')) {
      results = { news: trigger.dataset.library === 'news', query: '' };
      library();
    } else if (trigger.hasAttribute('data-sources')) {
      sources();
    } else {
      if (results) {
        results.scroll = content.scrollTop;
        results.path = trigger.dataset.article;
      }
      article(trigger.dataset.article, trigger.querySelector('img')?.getAttribute('src'));
    }
  });
  back.onclick = () => library(true);
  find('close').onclick = () => dialog.close();
  dialog.addEventListener('keydown', event => {
    if (!changePhoto || event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      event.stopPropagation();
      changePhoto(event.key === 'ArrowRight' ? 1 : -1);
    }
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.documentElement.classList.remove('tb-archive-open');
    content.replaceChildren();
    changePhoto = results = null;
    opener?.focus({ preventScroll: true });
  });
})();
