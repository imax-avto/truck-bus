// Static pages. All links stay relative so the showroom can live at /truck-bus/.
const fs = require('node:fs');
const dir = fs.existsSync('dist/content.js') ? 'dist' : '.';
const root = 'https://imax-avto.github.io/truck-bus/';
const phone = '<a class="phone" href="tel:+380638363863">+38 (063) 836 38 63</a>';
const email = '<a href="mailto:truck1bus@ukr.net">truck1bus@ukr.net</a>';
const icons = {
  phone:'<path d="M8 3H5.5A2.5 2.5 0 0 0 3 5.7 17.1 17.1 0 0 0 18.3 21a2.5 2.5 0 0 0 2.7-2.5V16l-5.3-2.3-1.7 2a12.8 12.8 0 0 1-5.7-5.6L10.4 8Z"/>',
  next:'<path d="m9 5 7 7-7 7"/>',prev:'<path d="m15 5-7 7 7 7"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.8"/><path d="m16 16 5 5"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.2"/><rect x="14" y="3" width="7" height="7" rx="1.2"/><rect x="14" y="14" width="7" height="7" rx="1.2"/><rect x="3" y="14" width="7" height="7" rx="1.2"/>',
  compare:'<path d="M12 3v18M7 8l-4 4 4 4m10-8 4 4-4 4"/>',
  menu:'<path d="M3 7h18M3 16h18"/>',close:'<path d="m5 5 14 14M5 19 19 5"/>',
  place:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  mail:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>'
};
const icon = name => `<svg class="ico i-${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
const vehicles = [
  {id:'nqr',model:'Isuzu NQR90',body:'Рефрижератор',caption:'Для охолоджених і заморожених продуктів',desc:'Холодильна установка підтримує температуру в дорозі. Вантажопідйомність шасі дає змогу встановити ізотермічний кузов і підібрати обладнання під ваш маршрут.',facts:[['до 6 т','Вантажність шасі'],['190 к. с.','Потужність'],['Євро 5','Екостандарт']],details:[['Повна маса','9 т'],['Двигун','4HK1'],['Коробка передач','6-ступенева'],['Кабіна','3 місця']],article:'/novosti/65-isuzu-nqr90-refrizherator',key:'рефрижератор ізотермічний холод заморожені продукти 6т NQR 90',variant:'cold'},
  {id:'nmr',model:'Isuzu NMR85',body:'Бортова платформа з тентом',short:'Борт-тент',caption:'Для міської та приміської доставки',desc:'Компактна вантажівка для маршрутів із частими зупинками. Відкидні борти дають доступ до вантажу збоку, а тент захищає його від опадів.',facts:[['3 т','Вантажність шасі'],['Бічне','Завантаження'],['Тент','Покриття']],details:[['Маршрути','Місто й передмістя'],['Інші кузови','Фургон, відкрита платформа']],article:'/avtomobili/isuzu',key:'бортовий тентована платформа тент 3т NMR 85 місто палети',variant:'tent'},
  {id:'npr',model:'Isuzu NPR75',body:'Промтоварний фургон',caption:'Для доставки товарів у закритому кузові',desc:'Закритий фургон захищає товар від негоди. В архівному проєкті для цього шасі використали алюмінієві композитні панелі, вологостійку підлогу та стрічку для фіксації вантажу.',facts:[['Композит','Панелі кузова'],['LED','Освітлення'],['Стрічка','Кріплення']],details:[['Обрамлення','Алюмінієвий кутник'],['Двері','З фіксаторами']],article:'/novosti/57-novyj-promtovarnyj-furgon',key:'промтоварний фургон NPR 75 доставка сухий вантаж меблі товари',variant:'dry'}
];
const bodies = [
  ['cold','Ізотермічні фургони','Для охолоджених і заморожених продуктів','Теплоізоляція сповільнює нагрівання вантажу. Для тривалих рейсів і замороженої продукції передбачаємо кріплення під холодильну установку.','Ізоляція під температурний режим|Задні або додаткові бічні двері|Внутрішня ширина під європалети','kurcha_isuzu_nqr_ref_1','izotermicheskie-refrizheratornye-furgony','рефрижератор холодильник морозиво холод температура'],
  ['tent','Бортові й тентовані кузови','Для палет і габаритних вантажів','Підбираємо висоту й кількість секцій бортів, покриття підлоги та конструкцію тенту. Зсувний дах дає змогу завантажувати машину краном.','Відкидні борти|Розбірний або стаціонарний каркас|Бічне й верхнє завантаження','borttentnew_bort_tent_7','bortovye-i-tentovanye-kuzova','платформа борт тент палети'],
  ['dry','Промтоварні фургони','Для сухих товарів, меблів і техніки','Закритий кузов відокремлює товар від вулиці. Кріплення всередині підбираємо так, щоб пакунки й великі предмети не рухалися під час перевезення.','Композитні панелі|Внутрішнє освітлення|Фіксатори дверей','30.11.2015_2','promtovarnye-furgony','посилки коробки меблі'],
  ['bread','Хлібні фургони','Для хліба й кондитерських виробів','Усередині встановлюємо стійки з напрямними. Кількість лотків і розташування бічних дверей підбираємо під обсяг та порядок розвантаження.','Напрямні під лотки|Підлога з вологостійкої фанери|Утеплення за запитом','promka_hlebnie_4','khlebnye-kuzova-furgony','випічка хліб пекарня'],
  ['special','Спеціальні фургони','Для майстерень і виїзних бригад','Узгоджуємо планування робочого місця та відсіків для інструментів. Обладнання кріпимо з урахуванням доступу до нього під час виїзних робіт.','Один або два відсіки|Шафи та верстак|Місце під генератор','specfurgon_20200310_134100','spetsialnye-kuzova-furgony','аварійна майстерня спецфургон']
];
const services = [
  ['Кузовний ремонт автобусів','Відновлення каркаса, зовнішніх панелей, підлоги, сидінь і поручнів. Працюємо з автобусами Богдан, Еталон, ПАЗ та I-VAN.','/remont-avtobusov/kuzovnoj-remont'],
  ['Переобладнання транспорту','Облаштування низького входу, додаткових дверей і підйомника для пасажирів, які користуються кріслами колісними.','/pereoborydovanie-avtobysov'],
  ['Ремонт кузовів і фургонів','Відновлення підрамників, бортів, воріт, підлоги й тентових конструкцій після пошкоджень.','/kyzova-fyrgonu/remont-kuzovov-furgonov'],
  ['Агрегатний ремонт','Ремонт двигуна, коробки передач, ходової частини, кермового управління та гальмівної системи.','/remont-avtobusov/agregatnyj-remont'],
  ['Додаткове обладнання','Опалення й кондиціонування, освітлення та оснащення пасажирського салону.','/remont-avtobusov/dop-oborudovanie-dlya-avtobusov']
];
const logo = '<a class="brand" href="./" aria-label="Трак-Бас — головна"><img src="media/truck-bus.png" width="165" height="80" alt="Truck Bus"></a>';
const routes = [['catalog','Каталог техніки'],['bodies','Кузови'],['service','Сервіс'],['about','Про нас'],['contacts','Контакти']];
const links = page => routes.map(([id,title])=>`<a href="${id}.html"${id===page?' aria-current="page"':''}>${title}</a>`).join('');
const inquire = (topic, text='Уточнити вартість', style='btn') => `<a class="${style}" href="contacts.html?subject=${encodeURIComponent(topic)}#request">${text}</a>`;
const header = page => `<a class="skip" href="#main">До змісту</a>
<header><div class="wrap bar">${logo}<nav id="nav" aria-label="Головне меню">${links(page)}<a class="btn mobile-only" href="contacts.html#request">Залишити запит</a></nav>
<div class="call"><a class="phone" href="tel:+380638363863" aria-label="Зателефонувати +38 (063) 836 38 63">${icon('phone')}<span>+38 (063) 836 38 63</span></a><a class="btn head-cta" href="contacts.html#request">Залишити запит</a><button id="menu" aria-label="Відкрити меню" aria-controls="nav" aria-expanded="false">${icon('menu')}${icon('close')}</button></div></div></header>`;
const footer = `<footer><div class="wrap foot"><div>${logo}<p>Комерційні автомобілі<br>Черкаси, Україна</p></div><nav aria-label="Розділи">${links('')}</nav><div class="foot-contacts">${phone}${email}<a href="contacts.html">бульв. Шевченка, 242/1, офіс 704 Б</a></div></div>
<div class="wrap legal"><span>© ${new Date().getFullYear()} Трак-Бас</span><button data-library>Усі матеріали сайту</button><button data-sources>Джерела та дані</button></div></footer>
<script src="app.js" defer></script><script src="content.js" defer></script><script src="archive.js" defer></script>`;
const lead = (title,copy) => `<div class="wrap intro"><h1>${title}</h1><p>${copy}</p></div>`;
const facts = v => `<dl class="facts">${v.facts.map(([val,key])=>`<div><dt>${key}</dt><dd>${val}</dd></div>`).join('')}</dl>`;
const element = (title,copy,href,button) => `<section class="wrap contact-band"><div><h2>${title}</h2><p>${copy}</p></div>${inquire(href,button)}</section>`;
function page(id,title,description,html,active=id,img='nqr'){
  const base = id==='404' ? '<base href="/truck-bus/">' : '';
  fs.writeFileSync(dir+'/'+id+'.html',`<!DOCTYPE html>
<html lang="uk">
<head><meta charset="utf-8">${base}<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${description}"><meta name="robots" content="noindex,follow"><meta name="theme-color" content="#ffffff">
<meta property="og:type" content="website"><meta property="og:title" content="${title}"><meta property="og:description" content="${description}"><meta property="og:image" content="${root}media/${img}.webp"><meta property="og:url" content="${root}${id==='index'?'':id+'.html'}">
<link rel="icon" type="image/svg+xml" href="favicon.svg"><link rel="stylesheet" href="style.css"><link rel="stylesheet" href="archive.css"></head>
<body data-page="${id}">${header(active)}<main id="main">${html}</main>${footer}</body></html>\n`);
}

function compare(){
  return `<div class="compare" data-compare>
    <img loading="lazy" src="media/nqr.webp" alt="Готовий рефрижератор Isuzu NQR90">
    <img loading="lazy" class="base-truck" src="media/chassis.webp" alt="Шасі Isuzu NQR90 без кузова">
    <span class="grip"><i>${icon('compare')}</i></span>
    <input type="range" value="44" min="0" max="100" aria-label="Порівняйте шасі та готовий рефрижератор">
    <div class="compare-keys"><button data-part="100">Шасі</button><button data-part="0">З кузовом</button></div>
  </div>`;
}
function showcase(){
 return `<section class="work"><div class="wrap split">
 <div class="work-copy"><p class="kicker">Виробництво кузовів</p><h2>Від шасі до <em>готового фургона</em></h2><p>Порівняйте шасі Isuzu NQR90 з готовим рефрижератором. Для вашого автомобіля підберемо розміри кузова, теплоізоляцію й тип дверей.</p><a class="btn outline" href="bodies.html">Усі типи кузовів</a></div>
 ${compare()}</div></section>`;
}
const hero = `<section class="showroom" aria-label="Вітрина автомобілів" aria-roledescription="карусель">
<div class="scene">
<div class="panorama">${vehicles.map((v,i)=>`<img src="media/${v.id}.webp" alt="${v.model} — ${v.body}" class="slide${i===0?' active':''}" aria-hidden="${i!==0}" ${i===0?'fetchpriority="high"':'fetchpriority="low"'}>`).join('')}</div>
<div class="wrap inner"><div class="show-text">
<div class="kicker">Комерційні автомобілі</div>
<div aria-live="polite" aria-atomic="true">${vehicles.map((v,i)=>`<div class="slide-data" ${i?'hidden':''}><h1>${v.model}</h1><p class="variant">${v.short||v.body}</p>
${facts(v)}
<div class="actions"><a href="${v.id}.html" class="btn">Про модель</a>${inquire(v.model+' · '+v.body,'Дізнатися ціну','btn outline')}</div></div>`).join('')}</div>
</div>
<div class="controller"><button data-shift="-1" aria-label="Попередня модель">${icon('prev')}</button><button data-shift="1" aria-label="Наступна модель">${icon('next')}</button><span id="position">01</span><span class="track"><i></i></span><span>03</span></div></div></div>
<div class="picker"><div class="wrap choices" role="group" aria-label="Виберіть модель">
${vehicles.map((v,i)=>`<button class="choice" data-model="${i}" aria-pressed="${i===0}"><img src="media/${v.id}-side.webp" alt=""><span><strong>${v.model}</strong><small>${v.short||v.body}</small></span></button>`).join('')}
<a class="all-models" href="catalog.html">${icon('grid')} Весь каталог</a>
</div></div></section>`;
const steps=(images,title)=>`<div class="steps" aria-label="${title}"><div class="step-photo">${images.map(([file,label],i)=>`<img alt="${label}" loading="lazy" src="assets/images_${file}.jpg" ${i?'hidden':''}>`).join('')}</div><div class="step-content"><h2>${title}</h2>${images.map(([file,label,copy],i)=>`<button class="step" aria-pressed="${!i}" data-step="${i}"><strong>${label}</strong><span ${i?'hidden':''}>${copy}</span></button>`).join('')}</div></div>`;
const selection=`<section class="wrap section pick-section" id="catalog">
<div class="heading"><h2>Знайдіть свій <em>наступний автомобіль.</em></h2><a class="btn outline" href="catalog.html">${icon('grid')} Каталог техніки</a></div>
<div class="finder"><div class="finder-text"><h3>Що ви перевозите?</h3><div class="tags" role="group" aria-label="Вид вантажу">${['Продукти','Палети','Меблі та техніку','Випічку','Обладнання бригади'].map((t,i)=>`<button data-load="${i}" aria-pressed="${i===0}">${t}</button>`).join('')}</div></div>
<div aria-live="polite">${bodies.map(([id,name,sub,desc],i)=>{
const v=vehicles[i];return `<div class="suggestion" ${i?'hidden':''}><div><p class="mini">${v?'Варіант виконання':'Кузов на замовлення'}</p><h3>${v?v.model:name}</h3><p>${v?v.body:sub}</p><a class="link" href="${v?v.id+'.html':'bodies.html#'+id}">${v?'Переглянути модель':'Переглянути кузов'}</a></div><img loading="lazy" alt="${name}" src="${v?'media/'+v.id+'-side.webp':'assets/images_'+bodies[i][5]+'.jpg'}"></div>`}).join('')}</div></div></section>`;
const workshop = `<section class="wrap section split workshop" id="services"><div class="work-copy"><p class="kicker">Сервіс</p><h2>Ремонт і <em>переобладнання</em></h2><p>Відновлюємо кузови та салони автобусів, ремонтуємо фургони. У цьому проєкті облаштували низький вхід і додаткові пневматичні двері.</p><a class="link" href="service.html">Послуги майстерні</a></div>
<div class="bus-pair">${[['200','До ремонту'],['203','Після ремонту']].map(([file,caption])=>`<figure><img loading="lazy" alt="Автобус. ${caption}" src="assets/images_${file}.jpg"><figcaption>${caption}</figcaption></figure>`).join('')}</div></section>`;
page('index','Трак-Бас — комерційні автомобілі Isuzu у Черкасах','Оберіть вантажівку Isuzu, порівняйте варіанти кузовів та дізнайтеся про ремонт і переобладнання автобусів.',hero+selection+showcase()+workshop+element('Потрібна порада?','Розкажіть, що й куди перевозите. Допоможемо підібрати шасі та кузов.','Підбір автомобіля','Підібрати автомобіль'));
function card(title,sub,url,img,kind,keywords,cta){
 return `<a class="product" data-type="${kind}" data-search="${title} ${sub} ${keywords}" href="${url}"><div class="product-pic"><img loading="lazy" src="${img}" alt="${title}"></div><div class="product-info"><h2>${title}</h2><p>${sub}</p><span class="link">${cta}</span></div></a>`
}
page('catalog','Каталог техніки та кузовів | Трак-Бас','Моделі Isuzu NQR90, NMR85, NPR75. Підбір кузова під вантаж, ремонт і переобладнання.',lead('Каталог техніки','Оберіть автомобіль, кузов або послугу. Вартість і наявність уточнимо для вашої комплектації.')+`
<section class="wrap catalog"><div class="filters"><div class="tags" role="group" aria-label="Категорії">${[['all','Усі'],['truck','Вантажівки'],['body','Кузови'],['bus','Сервіс']].map(([key,label],i)=>`<button data-filter="${key}" aria-pressed="${!i}">${label}</button>`).join('')}</div><label class="search">${icon('search')}<input id="search" type="search" aria-label="Пошук у каталозі" placeholder="Модель або тип кузова"></label></div>
<p role="status" id="result-count"></p><div class="products">
${vehicles.map(v=>card(v.model,v.body,v.id+'.html','media/'+v.id+'-side.webp','truck',v.key+' '+v.caption,'Про модель')).join('')}
${bodies.map(([id,name,sub,,,pic,,keywords])=>card(name,sub,'bodies.html#'+id,'assets/images_'+pic+'.jpg','body',keywords,'Про кузов')).join('')}
${card('Ремонт і переобладнання','Автобуси, фургони та бортові платформи','service.html','assets/images_slider_1.jpg','bus','Богдан Еталон ПАЗ I-VAN кузовний ремонт автобуси сервіс','Перелік послуг')}</div>
<div class="empty" hidden><h2>Нічого не знайдено</h2><p>Змініть категорію або спробуйте пошук за назвою моделі.</p><button class="btn outline" id="reset-search">Скинути пошук</button></div></section>`+element('Допомога з вибором','Підкажемо, яке шасі підійде для вашого вантажу.','Підбір техніки','Залишити запит'));


for(const v of vehicles){
 const examples={'nqr':['kurcha_isuzu_nqr_ref_1','kurcha_isuzu_nqr_ref_2','kurcha_isuzu_nqr_ref_4'],'nmr':['nmr_mmr_bort_tent_1','nmr_mmr_bort_tent_2','nmr_mmr_bort_tent_9'],'npr':['30.11.2015_2','30.11.2015_3','30.11.2015_4']}[v.id];
 page(v.id,v.model+' — '+v.body+' | Трак-Бас',v.caption+'. '+v.desc,`
 <section class="wrap model"><a href="catalog.html" class="link">${icon('grid')} Каталог техніки</a><div class="split">
 <div><div class="kicker">${v.body}</div><h1>${v.model}</h1><h2>${v.caption}</h2><p>${v.desc}</p>
 <div class="actions">${inquire(v.model+' · '+v.body)}<a class="btn outline" href="bodies.html#${v.variant}">Про кузов</a></div></div>
 <div class="model-photo"><img src="media/${v.id}.webp" fetchpriority="high" alt="${v.model}, ${v.body}"></div></div></section>
 <section class="tray"><div class="wrap specsheet"><div><h2>Характеристики</h2><p>${v.id==='npr'?'Оснащення промтоварного фургона з архіву робіт.':'Корисне навантаження готового автомобіля залежить від маси кузова й обладнання.'}</p></div>
 <dl>${[...v.facts.map(([val,k])=>[k,val]),...v.details].map(([k,val])=>`<div><dt>${k}</dt><dd>${val}</dd></div>`).join('')}</dl></div></section>
 <section class="wrap section"><div class="heading"><h2>Фото з архіву</h2><button data-article="${v.article}" class="link">Відкрити галерею</button></div><div class="gallery">${examples.map((pic,i)=>`<button data-article="${v.article}" aria-label="Галерея ${v.model}, фото ${i+1}"><img loading="lazy" src="assets/images_${pic}.jpg" alt="${v.body} на шасі ${v.model}"></button>`).join('')}</div></section>
 ` + element('Цікавить '+v.model+'?','Уточніть комплектацію, ціну й наявність у менеджера.',v.model+' · '+v.body,'Запитати про модель'),'catalog',v.id);
}
const bodyChooser = `<div class="wrap bodies"><div class="tags body-types" role="group" aria-label="Види кузовів">${bodies.map(([id],i)=>`<button data-body="${id}" aria-pressed="${i===0}">${['Ізотермічні','Бортові й тенти','Промтоварні','Хлібні','Спеціальні'][i]}</button>`).join('')}</div>
${bodies.map(([id,title,sub,desc,options,pic,slug],i)=>`<div class="body-panel split" id="${id}" ${i?'hidden':''}>
<div class="body-photo"><img src="assets/images_${pic}.jpg" alt="${title}"><button data-article="/kyzova-fyrgonu/${slug}" class="btn pale">${icon('grid')} Усі фото</button></div>
<div><h2>${title}</h2><p>${desc}</p><ul>${options.split('|').map(s=>`<li>${s}</li>`).join('')}</ul>${inquire(title,'Обговорити кузов')}</div>
</div>`).join('')}</div>`;
page('bodies','Виготовлення кузовів | Трак-Бас','Фургони та бортові платформи для різних вантажів. Приклади оснащення та виготовлення кузовів у Черкасах.',lead('Кузови під ваш вантаж','Оберіть тип кузова, щоб переглянути варіанти оснащення й фотографії виконаних робіт.')+bodyChooser+
`<div class="work"><div class="wrap split"><div class="work-copy"><p class="kicker">Isuzu NQR90</p><h2>Від шасі до <em>рефрижератора</em></h2><p>Потягніть роздільник, щоб побачити, як ізотермічний кузов і холодильна установка розміщуються на шасі.</p><a class="link" href="nqr.html">Про Isuzu NQR90</a></div>${compare()}</div></div>
<section class="wrap section">${steps([['5','Бічне завантаження','Відсуньте тент і відкрийте борти, щоб завантажувати палети збоку.'],['4','Верхнє завантаження','Зсувна покрівля звільняє простір для подачі вантажу згори.'],['2','Напрямна даху','Каркас даху рухається вздовж напрямної до передньої стінки.'],['1','Закритий кузов','У транспортному положенні тент закриває кузов згори та з боків.']].map(([num,...rest])=>['borttentnew_bort_tent_'+num,...rest]),'Тент зі зсувним дахом')}</section>`);
const repairs=[['_svarka1','Відновлення каркаса','Після демонтажу обшивки оглядаємо каркас і замінюємо пошкоджені ділянки.'],['_svarka2','Монтаж панелей','На відновлений каркас встановлюємо зовнішні панелі кузова.'],['4','Фарбування','Готуємо поверхню, ґрунтуємо та фарбуємо кузов.'],['_salon25','Оздоблення салону','Монтуємо підлогу, обшивку, поручні та сидіння.']].map(([end,...rest])=>['remont_kuzova_new_remont_kuzova_avtobusa'+end,...rest]);
page('service','Ремонт та переобладнання автобусів | Трак-Бас','Ремонт кузовів автобусів, агрегатів, фургонів та переобладнання пасажирського транспорту в Черкасах.',lead('Сервіс і переобладнання','Відновлюємо автобуси та вантажні кузови. Оберіть вид робіт, щоб дізнатися, що входить у ремонт.')+
`<section class="wrap repairs">${services.map(([name,desc,path],i)=>`<details ${i===0?'open':''}><summary>${name}</summary><div><p>${desc}</p><div class="actions"><button class="link" data-article="${path}">Докладніше</button>${inquire(name,'Обговорити роботи','link')}</div></div></details>`).join('')}</section>
<section class="tray"><div class="wrap">${steps(repairs,'Етапи кузовного ремонту')}</div></section>
<section class="wrap section split case"><div><p class="kicker">Виконані роботи</p><h2>Низький вхід до автобуса</h2><p>Під час відновлення автобуса встановили додаткові пневматичні двері й облаштували низьку підлогу для зручнішої посадки.</p><div class="tags"><button data-view="0" aria-pressed="true">До ремонту</button><button data-view="1" aria-pressed="false">Після ремонту</button></div><button class="link" data-article="/novosti/47-pereoborudovannyj-avtobus">Усі фото проєкту</button></div>
<div class="case-photos"><img loading="lazy" alt="До ремонту" src="assets/images_200.jpg"><img loading="lazy" alt="Після переобладнання" src="assets/images_203.jpg" hidden></div></section>`+
element('Обговоріть ремонт','Вкажіть модель транспорту та опишіть пошкодження.','Ремонт транспорту','Залишити запит'));


const projects=[
  ['Фургон для виїзної майстерні','specfurgon_20200310_134100','66-izgotovlenie-spetsialnykh-furgonov'],
  ['Рефрижератор Isuzu NQR90','kurcha_isuzu_nqr_ref_1','65-isuzu-nqr90-refrizherator'],
  ['Ізотермічний кузов Isuzu NMR','nmr_isuzu_nmr_6','62-izotermicheskij-furgon-na-avtomobil-isuzu-nmr']
];
page('about','Про компанію Трак-Бас | Черкаси','Автомобілі, виробництво кузовів та ремонт комерційного транспорту в Черкасах. Архів робіт Трак-Бас.',
`<section class="wrap section split about"><div><p class="kicker">Трак-Бас · Черкаси</p><h1>Транспорт — ваша справа. <em>Його надійність — наша.</em></h1></div><div><p>Підбираємо комерційні автомобілі Isuzu для міських і міжміських перевезень. Вибір починаємо з вантажу, маршруту й способу завантаження.</p><p>У Черкасах виготовляємо фургони та бортові платформи, відновлюємо кузови й салони автобусів. Працюємо з технікою Isuzu, Hyundai, Iveco, Mercedes-Benz, MAN і Volvo.</p><button class="link" data-article="/partneram">Співпраця з партнерами</button></div></section>
<section class="tray" id="projects"><div class="wrap"><div class="heading"><h2>Наші роботи</h2><button class="btn outline" data-library="news">Весь архів робіт</button></div><div class="gallery">${projects.map(([name,pic,article])=>`<button data-article="/novosti/${article}"><img loading="lazy" src="assets/images_${pic}.jpg" alt="${name}"><strong>${name}</strong></button>`).join('')}</div></div></section>`+element('Поговорімо про ваш автомобіль','Зв’яжіться з менеджером, щоб узгодити комплектацію чи ремонт.','Консультація','Залишити запит'));
page('contacts','Контакти Трак-Бас | Черкаси','Телефон, електронна пошта й адреса офісу Трак-Бас. Звернення щодо вартості та комплектації автомобіля.',
`<section class="wrap section contact-layout"><div class="contact-copy"><p class="kicker">Трак-Бас · Черкаси</p><h1>Контакти</h1><p>Зателефонуйте або підготуйте лист, щоб уточнити комплектацію, наявність і вартість.</p><div class="coordinates"><div>${icon('phone')}${phone}</div><div>${icon('mail')}${email}</div><div>${icon('place')}<div>м. Черкаси, бульв. Шевченка, 242/1<br>офіс 704 Б<br><a class="link" href="https://www.google.com/maps/search/?api=1&amp;query=Черкаси+бульвар+Шевченка+242%2F1" target="_blank" rel="noopener">Показати на карті</a></div></div></div><p class="note">Перед поїздкою до офісу узгодьте час зустрічі телефоном.</p></div>
<form id="request"><h2>Ваш запит</h2><div class="fields"><label>Ім’я<input name="name" autocomplete="name" required maxlength="90" placeholder="Ваше ім’я"></label><label>Телефон<input name="phone" type="tel" autocomplete="tel" required maxlength="24" placeholder="+380"></label></div>
<label>Тема<input name="subject" required maxlength="200" value="Підбір автомобіля" list="topics"></label>
<datalist id="topics"><option>Підбір автомобіля</option><option>Виготовлення кузова</option><option>Ремонт автобуса</option><option>Переобладнання</option><option>Співпраця</option></datalist>
<label>Подробиці<textarea name="message" rows="3" maxlength="900" placeholder="Що плануєте перевозити або які роботи потрібні?"></textarea></label>
<div class="actions"><button class="btn" type="submit">Підготувати лист</button><button class="link" id="copy" type="button">Скопіювати запит</button></div><p class="note" role="status" id="form-status">Лист відкриється у вашій пошті. Надішліть його, щоб менеджер отримав запит.</p></form></section>`);
page('404','Сторінку не знайдено | Трак-Бас','Повернутися до каталогу автомобілів.',`<div class="wrap section empty"><p class="kicker">404</p><h1>Сторінку не знайдено</h1><a class="btn" href="catalog.html">Відкрити каталог</a></div>`);
fs.writeFileSync(dir+'/.nojekyll','');
fs.writeFileSync(dir+'/robots.txt','User-agent: *\nDisallow:\n');
fs.writeFileSync(dir+'/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['',...routes.map(([id])=>id+'.html'),...vehicles.map(v=>v.id+'.html')].map(file=>'<url><loc>'+root+file+'</loc></url>').join('\n')+'</urlset>\n');

