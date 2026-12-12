(() => {
  'use strict';
  const one = (s, root = document) => root.querySelector(s);
  const all = (s, root = document) => Array.from(root.querySelectorAll(s));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const page = document.body.dataset.page;
  const menu = one('#menu'), nav = one('#nav');
  function toggleMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Закрити меню' : 'Відкрити меню');
    nav.classList.toggle('open', open);
  }
  menu.onclick = () => toggleMenu(!nav.classList.contains('open'));
  document.addEventListener('click', e => { if (!menu.contains(e.target)) toggleMenu(false) });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {toggleMenu(false); menu.focus()}
  });
  document.addEventListener('focusin', e => { if (!e.target.closest('header')) toggleMenu(false) });
  function gesture(el, callback) {
    let start;
    el.addEventListener('touchstart', e => { start = e.touches.length === 1 ? e.touches[0] : null },{passive:true});
    el.addEventListener('touchend', e => {
      if (!start) return;
      const dx=e.changedTouches[0].clientX-start.clientX, dy=e.changedTouches[0].clientY-start.clientY;
      start=null;
      if(Math.abs(dx)>44 && Math.abs(dx)>1.6*Math.abs(dy)) callback(dx<0 ? 1 : -1);
    },{passive:true});
  }
  function select(tabs,panels,i) {
    tabs.forEach((tab,n)=>tab.setAttribute('aria-pressed',String(i===n)));
    panels.forEach((panel,n)=>panel.hidden=n!==i);
  }
  function setupTabs(tab,panel,root=document) {
    const tabs=all(tab,root), panels=all(panel,root);
    tabs.forEach((item,i)=>item.addEventListener('click',()=>select(tabs,panels,i)));
  }
  if(page==='index'){
    const anchors={'#contacts':'contacts.html','#about':'about.html','#projects':'about.html#projects','#inquiry':'contacts.html#request'};
    if(anchors[location.hash])location.replace(anchors[location.hash]);
    const slides=all('.slide'), buttons=all('.choice'), panels=all('.slide-data');
    let current=0, next=0, sequence=0;
    async function show(n) {
      next=(n+slides.length)%slides.length;
      const i=next, id=++sequence;
      if (i===current) return;
      try { await slides[i].decode() } catch { if (!slides[i].naturalWidth) return }
      if (id!==sequence) return;
      current=i;
      select(buttons,panels,i);
      slides.forEach((slide,j)=>{
        slide.classList.toggle('active',i===j);
        slide.setAttribute('aria-hidden',String(i!==j));
      });
      one('#position').textContent=String(i+1).padStart(2,'0');
      one('.track i').style.transform='translateX('+100*i+'%)';
    }
    buttons.forEach((b,i)=>b.onclick=()=>show(i));
    all('[data-shift]').forEach(b=>b.onclick=()=>show(next+Number(b.dataset.shift)));
    one('.showroom').addEventListener('keydown',e=>{
      if (!['ArrowRight','ArrowLeft'].includes(e.key)) return;
      e.preventDefault();
      const i=(next+(e.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length;
      show(i);
      if(e.target.closest('.choice'))buttons[i].focus({preventScroll:true});
    });
    gesture(one('.scene'),delta=>show(next+delta));
    setupTabs('[data-load]','.suggestion');
  }
  for (const el of all('[data-compare]')) {
    const range = one('input',el);
    let played=false, frame;
    function draw(value) {
      range.value = Math.round(value);
      el.style.setProperty('--part',value+'%');
      range.setAttribute('aria-valuetext',Math.round(value)+'% шасі, '+Math.round(100-value)+'% з кузовом');
    }
    function stop(){ played=true; cancelAnimationFrame(frame) }
    function move(to,duration,done){
      const from=Number(range.value);
      if(reduced.matches){draw(to);return}
      let start;
      const step = now => {
        start??=now;
        const t=Math.min((now-start)/duration,1);
        draw(from+(to-from)*(1-Math.cos(t*Math.PI))/2);
        if(t<1)frame=requestAnimationFrame(step); else if(done)done();
      };
      frame=requestAnimationFrame(step);
    }
    range.oninput=()=>{stop();draw(+range.value)};
    range.addEventListener('pointerdown',stop);
    range.addEventListener('focus',stop);
    all('[data-part]',el).forEach(b=>b.onclick=()=>{stop();move(+b.dataset.part,620)});
    draw(44);
    if ('IntersectionObserver' in window && !reduced.matches) {
      const observer=new IntersectionObserver(async entries=>{
        if(!entries[0].isIntersecting||played) return;
        observer.disconnect();
        try {await Promise.all(all('img',el).map(img=>img.decode()))} catch {return}
        if(played||reduced.matches)return;
        played=true;
        move(76,1700,()=>move(44,1850));
      },{threshold:.6});
      observer.observe(el);
    }
  }
  if(page==='bodies'){
    const tabs=all('[data-body]'), panels=all('.body-panel');
    const sync=()=>select(tabs,panels,Math.max(0,tabs.findIndex(t=>'#'+t.dataset.body===location.hash)));
    tabs.forEach(t=>t.onclick=()=>{history.replaceState(null,'','#'+t.dataset.body);sync()});
    window.addEventListener('hashchange',sync);
    sync();
  }
  all('.steps').forEach(section=>{
    const tabs=all('.step',section), pics=all('.step-photo img',section);
    const choose = i => {
      select(tabs,pics,i);
      tabs.forEach((t,n)=>one('span',t).hidden=n!==i);
    };
    tabs.forEach((b,i)=>b.onclick=()=>choose(i));
    gesture(one('.step-photo',section),delta=>choose((pics.findIndex(img=>!img.hidden)+delta+pics.length)%pics.length));
  });
  setupTabs('[data-view]','.case-photos img');
  if(page==='catalog'){
    const cards=all('.product'), tabs=all('[data-filter]'), search=one('#search');
    const simplify = value => value.toLocaleLowerCase('uk').replace(/[^\p{L}\p{N}]/gu,'');
    const params=new URLSearchParams(location.search);
    let filter = tabs.some(t=>t.dataset.filter===params.get('type'))?params.get('type'):'all';
    search.value=params.get('q')||'';
    function draw(){
      let count=0;
      const q=simplify(search.value);
      for(const tab of tabs)tab.setAttribute('aria-pressed',String(tab.dataset.filter===filter));
      cards.forEach(card=>{
        const ok=(filter==='all'||filter===card.dataset.type)&&simplify(card.dataset.search).includes(q);
        card.hidden=!ok;
        if(ok)count++;
      });
      one('.empty').hidden=count>0;
      one('#result-count').textContent='Знайдено: '+count;
      const p=new URLSearchParams();
      if(filter!=='all')p.set('type',filter);
      if(q)p.set('q',search.value);
      history.replaceState(null,'',location.pathname+(p.size?'?'+p:''));
    }
    tabs.forEach(tab=>tab.onclick=()=>{ filter=tab.dataset.filter;draw() });
    search.oninput=draw;
    one('#reset-search').onclick=()=>{filter='all';search.value='';draw();search.focus()};
    draw();
  }
  if(page==='contacts'){
    const form=one('#request'), field=form.elements, status=one('#form-status');
    const subject=new URLSearchParams(location.search).get('subject');
    if(subject?.trim())field.subject.value=subject.trim().slice(0,200);
    function validate(){
      const number=field.phone.value;
      field.phone.setCustomValidity(/^\+?[\d ()-]+$/.test(number)&&/^\d{9,15}$/.test(number.replace(/\D/g,''))?'':'Вкажіть телефон з кодом міста або оператора (9–15 цифр).');
      for(const el of [field.name,field.subject])el.setCustomValidity(el.value.trim()?'':'Заповніть поле.');
    }
    form.addEventListener('input',validate);
    const message=()=>['Ім’я: '+field.name.value.trim(),'Телефон: '+field.phone.value.trim(),'Тема: '+field.subject.value.trim(),'',field.message.value.trim()].join('\n');
    form.onsubmit=e=>{
      e.preventDefault();validate();if(!form.reportValidity())return;
      status.textContent='Надішліть лист у вашій пошті. Якщо вона не відкрилася, скопіюйте запит і надішліть його на truck1bus@ukr.net.';
      location.href='mailto:truck1bus@ukr.net?subject='+encodeURIComponent('Трак-Бас · '+field.subject.value.trim())+'&body='+encodeURIComponent(message());
    };
    one('#copy').onclick=async()=>{
      validate(); if(!form.reportValidity())return;
      try{await navigator.clipboard.writeText(message());status.textContent='Запит скопійовано. Надішліть його на truck1bus@ukr.net.'}
      catch{
        const text=document.createElement('textarea');text.value=message();text.readOnly=true;text.rows=5;
        status.replaceChildren('Скопіюйте текст і надішліть його на truck1bus@ukr.net.',text);text.select();
      }
    };
  }
})();
