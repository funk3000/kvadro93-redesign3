(function(){
  var P='/kvadro93-redesign3';
  // телефон-пилюля в шапке
  var w=document.querySelector('.site-header__wrapper'), burger=document.querySelector('.site-header__burger');
  if(w && !document.querySelector('.rd-phone') && !document.querySelector('.site-header__contacts a')){
    var a=document.createElement('a'); a.className='rd-phone'; a.href='tel:+79892930093'; a.textContent='+7 989 293-00-93';
    if(burger) w.insertBefore(a,burger); else w.appendChild(a);
  }
  // нижнее меню (мобильная версия)
  // r44: единый набор двухцветных line-иконок (24×24, линия 1.7, акцент — вторым цветом)
  var I=window.RDI=(function(){
    var o='<svg viewBox="0 0 24 24" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="rdi">', c='</svg>';
    var maxOuter='M50.7571 0.261719C78.2929 0.261719 99.8857 22.5974 99.8857 50.1474C99.8857 77.6974 77.6071 99.4903 51.0214 99.4903C41.5857 99.4903 37.0143 98.1617 29.65 92.9474C29.1429 92.5903 28.45 92.6831 28.0214 93.1403C22.3571 99.1831 7.85 103.426 7.18571 95.176C7.18571 80.7903 0 71.4474 0 49.876C0 21.5546 23.2214 0.261719 50.7571 0.261719Z';
    var maxInner='M51.5286 24.8117C38.4643 24.126 28.2643 33.1974 26.0143 47.3831C24.15 59.1332 27.45 73.4546 30.2786 74.176C31.4786 74.4832 34.3571 72.276 36.4571 70.2974C36.85 69.926 37.45 69.8617 37.9071 70.1474C41.1786 72.1474 44.8786 73.6474 48.9571 73.8617C62.3714 74.5617 74.2571 64.0617 74.9643 50.6474C75.6643 37.2331 64.9429 25.5046 51.5286 24.8046Z';
    return {
      tours:o+'<path class="i1" d="M2.8 19.2 8.6 10l3.9 5.6 2.6-3.6 6.1 7.2z"/><circle class="i2" cx="16.6" cy="5.8" r="2.1"/>'+c,
      tg:'<svg viewBox="0 0 240 240" aria-hidden="true" class="rdi rdb"><circle class="rdb-tg" cx="120" cy="120" r="120"/><path class="rdb-w" d="M54.3 118.8c35-15.2 58.3-25.3 70-30.2 33.3-13.9 40.3-16.3 44.8-16.4 1 0 3.2.2 4.7 1.4 1.2 1 1.5 2.3 1.7 3.3s.4 3.1.2 4.7c-1.8 19-9.6 65.1-13.6 86.3-1.7 9-5 12-8.2 12.3-7 .6-12.3-4.6-19-9-10.6-6.9-16.5-11.2-26.8-18-11.9-7.8-4.2-12.1 2.6-19.1 1.8-1.8 32.5-29.8 33.1-32.3.1-.3.1-1.5-.6-2.1-.7-.6-1.7-.4-2.5-.2-1.1.2-17.9 11.4-50.6 33.5-4.8 3.3-9.1 4.9-13 4.8-4.3-.1-12.5-2.4-18.7-4.4-7.5-2.4-13.5-3.7-13-7.9.3-2.2 3.3-4.4 8.9-6.7z"/></svg>',
      max:'<svg viewBox="0 0 100 100" aria-hidden="true" class="rdi rdb"><path class="rdb-max" fill-rule="evenodd" d="'+maxOuter+maxInner+'"/></svg>',
      call:o+'<path class="i1" d="M20.5 16.6v2.6a1.8 1.8 0 0 1-2 1.8A17.6 17.6 0 0 1 3 5.5a1.8 1.8 0 0 1 1.8-2h2.6a1.8 1.8 0 0 1 1.8 1.5c.1.8.3 1.6.6 2.4a1.8 1.8 0 0 1-.4 1.9L8.3 10.4a14.4 14.4 0 0 0 5.3 5.3l1.1-1.1a1.8 1.8 0 0 1 1.9-.4c.8.3 1.6.5 2.4.6a1.8 1.8 0 0 1 1.5 1.8z"/><path class="i2" d="M14.6 3.2a6.8 6.8 0 0 1 6.2 6.2M14.4 6.6a3.4 3.4 0 0 1 3 3"/>'+c,
      vk:'<svg viewBox="0 0 240 240" aria-hidden="true" class="rdi rdb"><rect class="rdb-vk" width="240" height="240" rx="60"/><path class="rdb-w" d="M127.7 172.9c-54.7 0-85.9-37.5-87.2-99.9h27.4c.9 45.8 21.1 65.2 37.1 69.2V73h25.8v39.5c15.8-1.7 32.4-19.7 38-39.5h25.8c-4.3 24.4-22.3 42.4-35 49.8 12.8 6 33.4 21.7 41.2 50.1h-28.4c-6.1-19-21.3-33.7-41.6-35.7v35.7z"/></svg>',
      dzen:'<svg viewBox="0 0 240 240" aria-hidden="true" class="rdi rdb"><circle class="rdb-dz" cx="120" cy="120" r="120"/><path class="rdb-w" d="M120 36c2 45.6 38.4 82 84 84-45.6 2-82 38.4-84 84-2-45.6-38.4-82-84-84 45.6-2 82-38.4 84-84z"/></svg>',
      rutube:o+'<rect class="i1" x="3" y="3" width="18" height="18" rx="5.5"/><path class="i2" d="M9 16.5v-9h3.9a2.3 2.3 0 0 1 0 4.6H9M12.2 12.1l3 4.4"/>'+c,
      menu:o+'<path class="i1" d="M4 7h16M4 12h16"/><path class="i2" d="M4 17h9"/>'+c,
      mail:o+'<rect class="i1" x="3" y="5" width="18" height="14" rx="3"/><path class="i2" d="m4 7.5 8 5.5 8-5.5"/>'+c,
      pin:o+'<path class="i1" d="M12 21s-7-6.1-7-11.3A7 7 0 0 1 19 9.7C19 14.9 12 21 12 21z"/><circle class="i2" cx="12" cy="9.7" r="2.4"/>'+c
    };
  })();
  if(!document.getElementById('rd-maxg')){var g=document.createElementNS('http://www.w3.org/2000/svg','svg');g.setAttribute('width','0');g.setAttribute('height','0');g.setAttribute('aria-hidden','true');g.style.cssText='position:absolute;width:0;height:0;overflow:hidden';g.innerHTML='<defs><linearGradient id="rd-maxg" x1="0" y1="100" x2="100" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#00EAFF"/><stop offset=".35" stop-color="#1591FF"/><stop offset=".65" stop-color="#3C22FE"/><stop offset="1" stop-color="#8419FF"/></linearGradient></defs>';(document.body||document.documentElement).appendChild(g);}
  var ic={tours:I.tours,tg:I.tg,max:I.max,menu:I.menu,call2:I.call};
  var bar=document.createElement('nav'); bar.className='rd-tabbar';
  var path=location.pathname.replace(P,'')||'/';
  var items=[['tours',P+'/routes/','Экскурсии',path.indexOf('/routes')===0],['tg','https://t.me/kvadro93','Telegram',false],
    ['book','tel:+79892930093','Позвонить',false],['max','https://max.ru/u/f9LHodD0cOKVnJrbNaiBYKaSkGXD50Hrnkpy2an6lYyEIKZ19aJoTVMYNNI','MAX',false],['menu','#','Меню',false]];
  items.forEach(function(it){
    var a=document.createElement('a'); a.href=it[1];
    if(it[0]==='tg'||it[0]==='max'){a.target='_blank';a.rel='nofollow noopener';}
    if(it[0]==='book'){a.className='rd-tab--book'; a.innerHTML='<span class="rd-ic">'+ic.call2+'</span><b>'+it[2]+'</b>';}
    else {a.innerHTML=ic[it[0]]+'<span>'+it[2]+'</span>'; if(it[3]) a.className='is-active';}
    if(it[0]==='menu') a.addEventListener('click',function(e){e.preventDefault(); var as=document.getElementById('aside'); var open=as&&(as.classList.contains('site-aside--active')); var bb=open?document.getElementById('burger-close'):document.getElementById('burger'); if(bb) bb.click(); else if(as) as.classList.toggle('site-aside--active');});
    bar.appendChild(a);
  });
  document.body.appendChild(bar);
})();
// слайдер: пересчёт ширины после загрузки/ресайза, чтобы не застревал между слайдами
(function(){
  function fix(){var el=document.querySelector('.main-slider');var s=el&&el.swiper;if(s){s.update();s.slideToLoop(s.realIndex,0,false);}}
  window.addEventListener('load',function(){setTimeout(fix,300)});
  var t;window.addEventListener('resize',function(){clearTimeout(t);t=setTimeout(fix,200)});
  document.addEventListener('visibilitychange',function(){if(!document.hidden)fix()});
})();
// r8: шапка прозрачная на баннере, тёмно-зелёная после прокрутки
(function(){
  var b=document.body, h=document.querySelector('.site-header');
  var hero=document.querySelector('.main-slider, .splash');
  if(!h||!hero) return;
  var top=hero.getBoundingClientRect().top+window.scrollY;
  if(top>140) return; // баннер не в самом верху — оставляем сплошную шапку
  return; /* k3: шапка всегда сплошная, как в магазине */
  function upd(){ b.classList.toggle('rd-scrolled', window.scrollY>40); }
  upd(); window.addEventListener('scroll',upd,{passive:true});
  var bg=document.querySelector('#burger, .site-header__burger');
  if(bg) bg.addEventListener('click',function(){ setTimeout(function(){ b.classList.toggle('rd-menu-open', !!document.querySelector('.site-header--open, .menu--open, .site-header__menu--open, body.menu-open, html.menu-open')); },50); });
})();
// r10: подпись над баннером главной (как на видео)
(function(){
  var s=document.querySelector('.main-slider'), h=document.querySelector('.h1-nvisible');
  if(!s||!h||s.querySelector('.rd-caption')) return;
  var c=document.createElement('div'); c.className='rd-caption'; c.textContent=h.textContent.trim(); s.appendChild(c);
})();
// r11: мобильная шапка прячется при прокрутке вниз и появляется при прокрутке вверх
(function(){
  var last=window.scrollY, b=document.body;
  window.addEventListener('scroll',function(){
    var y=window.scrollY;
    if(window.innerWidth>900||document.querySelector('.site-aside.active,.site-aside.is-open')){last=y;return;}
    if(y>120&&y>last+6) b.classList.add('rd-hide-hdr'); else if(y<last-6||y<120) b.classList.remove('rd-hide-hdr');
    last=y;
  },{passive:true});
})();
// r15: на превью (github.io) капча Google не работает из-за домена ключа — скрываем, на kvadro93.ru она остаётся
if(/github\.io$/.test(location.hostname)){var st=document.createElement('style');st.textContent='.g-recaptcha{display:none!important}';document.head.appendChild(st);}
// r20: длинные тексты — панель «как на главной» (.zip-text) с «Читать далее... / Свернуть»
(function(){
var TXT=/^(H2|H3|H4|H5|P|UL|BLOCKQUOTE|TABLE)$/;
function isText(el){
  if(el.tagName==='OL') return !el.classList.contains('breadcrumb');
  if(!TXT.test(el.tagName)) return false;
  if(el.querySelector('img,iframe,form,video')) return false;
  return true;
}
function bind(z){
  var old=z.querySelector(':scope>.zip-text__more'); if(old) old.remove();
  if(z.scrollHeight<460){z.classList.remove('zip-text--closed');return;}
  z.classList.add('zip-text--closed');
  var b=document.createElement('button');b.type='button';b.className='zip-text__more';b.textContent='Читать далее...';
  z.appendChild(b);
  b.addEventListener('click',function(){
    var c=z.classList.toggle('zip-text--closed');
    b.textContent=c?'Читать далее...':'Свернуть';
    if(c){var y=z.getBoundingClientRect().top+window.scrollY-90; window.scrollTo({top:y,behavior:'smooth'});}
  });
}
function run(){
  if(/\/contacts\/?$/.test(location.pathname)) return; // r44: контакты не прячем под «Читать далее»
  document.querySelectorAll('.page.page--default').forEach(function(host){
    if(host.querySelector('.zip-text')) return;
    var runs=[],cur=[];
    [].slice.call(host.children).forEach(function(el){
      var empty=el.tagName==='P'&&!el.textContent.trim()&&!el.querySelector('*');
      if(empty){ if(cur.length) cur.push(el); return; }
      var promo=el.tagName==='H2'&&/лояльност/i.test(el.textContent);
      if(promo){ if(cur.length) runs.push(cur); cur=[]; host.dataset.rdPromo=1; return; }
      if(isText(el)&&!(cur.length===0&&el.previousElementSibling&&/лояльност/i.test((el.previousElementSibling.textContent||''))&&el.previousElementSibling.tagName==='H2')) cur.push(el); else { if(cur.length) runs.push(cur); cur=[]; }
    });
    if(cur.length) runs.push(cur);
    runs.forEach(function(r){
      while(r.length&&r[r.length-1].tagName==='P'&&!r[r.length-1].textContent.trim()) r.pop();
      if(r.length<3) return;
      var z=document.createElement('div'); z.className='wp-block-kvadro93-zip-text zip-text rd-zt';
      r[0].parentNode.insertBefore(z,r[0]);
      r.forEach(function(el){z.appendChild(el)});
      var hs=z.querySelectorAll(':scope>h2');
      if(r[0].tagName!=='H2') z.classList.add('rd-zt--noh');
      for(var i=(r[0].tagName==='H2'?1:0);i<hs.length;i++) hs[i].classList.add('rd-sub');
    });
  });
  document.querySelectorAll('.zip-text').forEach(bind);
}
if(document.readyState==='complete') run(); else window.addEventListener('load',run);
})();
// r19: рубрики — карточки мозаикой как на главной (кроме ленты новостей/блога)
(function(){
  if(/\/(news|blog)\//.test(location.pathname)) return;
  if(document.querySelector('.pages-slider__grid')) return; // главная: список услуг остаётся компактным, как на видео
  document.querySelectorAll('.page__grid.grid').forEach(function(g){
    var n=g.querySelectorAll(':scope>.card--news').length;
    if(n<2||n>16) return;
    return; /* k3: мозаика отключена — сетка по 4 из k3.css */
    if(n>5){var rem=(n-5)%4; if(rem){var cs=g.querySelectorAll(':scope>.card--news'); cs[cs.length-1].classList.add('rd-last-'+(5-rem));}}
  });
})();

// r20: без WhatsApp — в меню вместо него MAX
(function(){
  document.querySelectorAll('.site-aside__whatsapp').forEach(function(d){
    d.className='site-aside__max';
    d.innerHTML='<a href="https://max.ru/u/f9LHodD0cOKVnJrbNaiBYKaSkGXD50Hrnkpy2an6lYyEIKZ19aJoTVMYNNI" target="_blank" rel="nofollow"><span>MAX</span></a>';
  });
  document.querySelectorAll('.site-aside__telegram a').forEach(function(a){a.href='https://t.me/kvadro93';a.querySelector('span')&&(a.querySelector('span').textContent='Написать в Telegram');});
  document.querySelectorAll('a[href*="wa.me"],a[href*="whatsapp"]').forEach(function(a){
    if(a.closest('.zip-text,p,li')) {a.href='https://t.me/kvadro93';a.textContent='Telegram';}
    else a.style.display='none';
  });
})();

// r23: уточнение в скобках в названии карточки — с новой строки ("Маршрут 1" / "(40-60 минут)")
(function(){
  document.querySelectorAll('.card__title span, .card__title, .pages-slider__grid a span, .card [class*="title"]').forEach(function(el){
    if(el.children.length) return;
    var m=el.textContent.match(/^\s*([^()]*\S)\s+(\([^()]+\))\s*$/);
    if(!m) return;
    el.textContent=m[1];
    var s=document.createElement('span');s.className='rd-paren';s.textContent=m[2];
    el.appendChild(document.createElement('br'));el.appendChild(s);
  });
})();

/* ===== r24 ===== */
(function(){
  var BASE='/kvadro93-redesign3/';
  function ready(f){document.readyState!=='loading'?f():document.addEventListener('DOMContentLoaded',f)}
  function src(img){return img.getAttribute('data-normal')||img.getAttribute('src')}
  ready(function(){
    var page=document.querySelector('.page.page--default')||document.querySelector('.page');
    /* битая картинка «Защитная экипировка» (на kvadro93.ru файл пустой) */
    document.querySelectorAll('img[data-normal*="6f4ca501a550869b"]').forEach(function(i){var u='https://kvadro93.ru/_arch/ecfa4767bb9d.jpg';i.setAttribute('data-normal',u);i.src=u});

    /* слайдеры -> мозаика; пустые слайдеры убираем */
    var shows=[].slice.call(document.querySelectorAll('.page .wp-block-kvadro93-slideshow'));
    var groups=[],cur=null,prev=null;
    shows.forEach(function(s){
      var imgs=[].slice.call(s.querySelectorAll('img'));
      if(!imgs.length){s.remove();return}
      var el=s.previousElementSibling;
      if(cur&&prev&&el===prev){cur.imgs=cur.imgs.concat(imgs);cur.nodes.push(s)}else{cur={imgs:imgs.slice(),nodes:[s]};groups.push(cur)}
      prev=s;
    });
    groups.forEach(function(g){
      var n=Math.min(g.imgs.length,9),gal=document.createElement('div');
      gal.className='rd-gal rd-gal--'+(n>4?'n':n);
      g.imgs.slice(0,n).forEach(function(i){var a=document.createElement('a');a.href=src(i);a.target='_blank';var im=document.createElement('img');im.loading='lazy';im.src=src(i);im.alt='';a.appendChild(im);gal.appendChild(a)});
      g.nodes[0].parentNode.insertBefore(gal,g.nodes[0]);g.nodes.forEach(function(x){x.remove()});
    });

    /* программа лояльности: QR справа */
    document.querySelectorAll('img[alt*="690c8eaa110ec"]').forEach(function(qr){
      var host=qr.parentElement; var start=qr;
      while(start.previousElementSibling){start=start.previousElementSibling;if(start.tagName==='H2'&&/лояльности/i.test(start.textContent))break}
      if(!(start.tagName==='H2'))return;
      var box=document.createElement('div');box.className='rd-loyal';
      start.parentNode.insertBefore(box,start);
      var n=start;while(n){var nx=n.nextElementSibling;box.appendChild(n);if(n===qr)break;n=nx}
      qr.classList.add('rd-qr');qr.src=(qr.alt&&qr.alt.indexOf('/storage/')===0)?'https://kvadro93.ru'+qr.alt:src(qr);qr.alt='QR-код программы лояльности';
      
      cap.style.gridRow='7';
    });

    /* Rutube-плейлисты карточками */
    var pls=[].slice.call(document.querySelectorAll('.rutube-playlist'));
    if(pls.length){
      fetch(BASE+'js/rutube.json?v=r24').then(function(r){return r.json()}).then(function(db){
        pls.forEach(function(p){
          var l=p.querySelector('.rutube-playlist__link'),v=l&&l.value,m=v&&v.match(/plst\/(\d+)/);
          var list=m&&db[m[1]];
          if(!list||!list.length){p.remove();return}
          var w=document.createElement('div');w.className='rd-rt';var g=document.createElement('div');g.className='rd-rt__grid';
          list.slice(0,8).forEach(function(x){
            var a=document.createElement('a');a.className='rd-rt__card';a.href='https://rutube.ru/video/'+x.id+'/';a.target='_blank';a.rel='noopener';
            var d=x.d?Math.floor(x.d/60)+':'+('0'+x.d%60).slice(-2):'';
            a.innerHTML='<div class="rd-rt__thumb"><img loading="lazy" src="'+x.img+'" alt="">'+(d?'<span class="rd-rt__dur">'+d+'</span>':'')+'</div><div class="rd-rt__t"></div>';
            a.querySelector('.rd-rt__t').textContent=x.t;g.appendChild(a);
          });
          w.appendChild(g);
          if(list.length>8){var mo=document.createElement('a');mo.className='rd-rt__more';mo.href=v;mo.target='_blank';mo.textContent='Все видео ('+list.length+') на Rutube →';w.appendChild(mo)}
          p.parentNode.replaceChild(w,p);
        });
      }).catch(function(){});
    }

    /* YouTube: превью вместо пустого места */
    document.querySelectorAll('.wp-block-embed-youtube').forEach(function(f){
      var t=f.textContent.trim(),m=t.match(/(?:v=|youtu\.be\/|embed\/)([\w-]{11})/);if(!m)return;
      var id=m[1],d=document.createElement('div');d.className='rd-yt';
      d.innerHTML='<img src="https://img.youtube.com/vi/'+id+'/hqdefault.jpg" alt="Видео">';
      d.addEventListener('click',function(){d.innerHTML='<iframe src="https://www.youtube.com/embed/'+id+'?autoplay=1" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>'});
      f.parentNode.replaceChild(d,f);
    });
  });
})();
;(function(){if(/\/service\//.test(location.pathname))document.documentElement.classList.add("rd-service");document.addEventListener("DOMContentLoaded",function(){if(/\/service\//.test(location.pathname))document.body.classList.add("rd-service")})})();
// варианты дизайна: ?theme=1|2|3 (запоминается). r44: шрифты свои (fonts/*.woff2), без сторис-полосок
(function(){
  var P='/kvadro93-redesign3';
  var m=location.search.match(/[?&]theme=([123])/), t='1'; /* k3: вариант 1 зафиксирован */
  try{localStorage.removeItem('rdTheme')}catch(e){}
  if(t==='1') document.documentElement.classList.add('rd-theme-1');
  if(t!=='1'){
    document.documentElement.classList.add('rd-theme-'+t);
    var c=document.createElement('link');c.rel='stylesheet';c.href=P+'/css/theme-v'+t+'.css?v=r45';document.head.appendChild(c);
  }
  // переключатель вариантов
  var sw=document.createElement('div');sw.className='rd-variant';
  sw.innerHTML='<span>Вариант</span>'+['1','2','3'].map(function(n){return '<a href="?theme='+n+'"'+(n===t?' class="on"':'')+'>'+n+'</a>'}).join('');
  function addSw(){ /* k3: переключатель вариантов убран */ }
  if(document.body) addSw(); else document.addEventListener('DOMContentLoaded',addSw);
  if(t==='1') return;
  // баннер 2/3: метка + заголовок в 2 строки + подстрока (текст на фото, как promam.store)
  var D={
    'Квадроциклы':['в горах Геленджика','Маршруты с инструктором по лесам, рекам и перевалам.'],
    'КвадроГИГАНТЫ':['по бездорожью','Катание на квадрогигантах и вездеходах — для всей компании.'],
    'Конные прогулки':['по лесу и горам','Неспешные маршруты верхом по окрестностям Геленджика.'],
    'Эндуро - научим любого за 1 час':['','Прокат мотоциклов эндуро и обучение с инструктором.'],
    'Новая локация':['драйв-парка','Новые маршруты и места для поездок КВАДРО93.'],
    'Кафе':['в драйв-парке','Отдых и еда после маршрута — прямо на месте.'],
    'Развлечения для детей':['','Детские маршруты и праздники в драйв-парке.'],
    'Подарочные сертификаты КВАДРО93':['','Подарите поездку на квадроцикле, эндуро или верхом.'],
    'Электробайки':['Surron','Тихие и мощные электробайки — прокат в Геленджике.'],
    'Блог о лучших местах и мероприятиях в Геленджике':['','Идеи, маршруты и события побережья.']
  };
  function hero(){
    document.querySelectorAll('.main-slider .main-slider__content').forEach(function(c){
      if(c.querySelector('.rd-kick')) return;
      var tl=c.querySelector('.main-slider__title'); if(!tl) return;
      var raw=tl.textContent.replace(/\s+/g,' ').trim(), d=D[raw]||['',''];
      if(raw==='Эндуро - научим любого за 1 час'){ tl.innerHTML='Эндуро <span class="rd-acc">научим любого за&nbsp;1&nbsp;час</span>'; }
      else if(d[0]){ tl.textContent=raw+' '; var s=document.createElement('span'); s.className='rd-acc'; s.textContent=d[0]; tl.appendChild(s); }
      var k=document.createElement('div'); k.className='rd-kick'; k.innerHTML='<i></i>КВАДРО93 · Геленджик';
      c.insertBefore(k,c.firstChild);
      if(d[1]){ var sub=document.createElement('p'); sub.className='rd-sub'; sub.textContent=d[1]; tl.parentNode.insertBefore(sub,tl.nextSibling); }
    });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',hero); else hero();
  window.addEventListener('load',hero);
})();
// r44: соцсети и телефон — единые двухцветные line-иконки во всех вариантах
(function(){
  var I=window.RDI; if(!I) return;
  var MAXU='https://max.ru/u/f9LHodD0cOKVnJrbNaiBYKaSkGXD50Hrnkpy2an6lYyEIKZ19aJoTVMYNNI';
  function run(){
    var links=document.querySelector('.site-aside__links');
    if(links&&!links.classList.contains('rd-soc')){
      links.classList.add('rd-soc');
      if(!links.querySelector('.site-aside__max')){
        var m=document.createElement('div');m.className='site-aside__max';
        m.innerHTML='<a href="'+MAXU+'" target="_blank" rel="nofollow"><span>MAX</span></a>';
        var tg=links.querySelector('.site-aside__telegram'); if(tg&&tg.nextSibling) links.insertBefore(m,tg.nextSibling); else links.appendChild(m);
      }
      [['telegram','tg','Telegram'],['max','max','MAX'],['vk','vk','ВКонтакте'],['dzen','dzen','Дзен'],['rutube','rutube','Rutube']].forEach(function(k){
        var d=links.querySelector('.site-aside__'+k[0]); if(!d) return;
        var a=d.querySelector('a'); if(!a) return;
        [].slice.call(d.querySelectorAll(':scope>svg,:scope>img')).forEach(function(x){x.remove()});
        a.innerHTML=I[k[1]]+'<span>'+k[2]+'</span>'; a.className='rd-soc__a rd-soc--'+k[1];
      });
    }
    document.querySelectorAll('.call-button-fixed').forEach(function(b){ if(!b.querySelector('.rdi')) b.innerHTML=I.call; });
    // подвал: строка соцсетей под адресом
    var fa=document.querySelector('.site-footer .footer-address');
    if(fa&&!document.querySelector('.rd-fsoc')){
      var r=document.createElement('div'); r.className='rd-fsoc';
      [['https://t.me/kvadro93','tg','Telegram'],[MAXU,'max','MAX'],['https://vk.com/kvadrogelendzhik','vk','ВКонтакте'],['https://dzen.ru/parkkvadro93','dzen','Дзен']].forEach(function(x){
        var a=document.createElement('a'); a.href=x[0]; a.target='_blank'; a.rel='nofollow noopener'; a.title=x[2]; a.setAttribute('aria-label',x[2]); a.className='rdb--'+x[1]; a.innerHTML=I[x[1]]; r.appendChild(a);
      });
      fa.parentNode.insertBefore(r,fa.nextSibling);
    }
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',run); else run();
})();
// r44: если вариант картинки слайдера битый (на kvadro93.ru 72fec0a7250ac93c-1600.webp пустой) — берём исходный jpg
(function(){
  document.addEventListener('error',function(e){
    var i=e.target; if(!i||i.tagName!=='IMG'||i.dataset.rdFix) return;
    var ss=i.getAttribute('srcset')||''; var m=ss.match(/(https:[^\s,]+\.jpe?g)/i); if(!m) return;
    i.dataset.rdFix=1; i.removeAttribute('srcset'); i.src=m[1];
  },true);
})();
// r46: картинки из админки (/storage/...) на копии берём с kvadro93.ru (QR программы лояльности и т.п.)
(function(){
  function fix(){document.querySelectorAll('img[src^="/storage/"],img[data-normal^="/storage/"]').forEach(function(i){
    ['src','data-normal'].forEach(function(a){var v=i.getAttribute(a); if(v&&v.indexOf('/storage/')===0) i.setAttribute(a,'https://kvadro93.ru'+v);});
  });}
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',fix); else fix();
  setTimeout(fix,1200);
})();
// r47: полоска быстрых переходов на главном баннере
(function(){
  function add(){
    var s=document.querySelector('.main-slider'); if(!s||s.querySelector('.rd-hero-strip')) return;
    var B='/kvadro93-redesign3';
    var items=[['Квадро-ГИГАНТЫ',B+'/vezdehod-amfibiya-sokol/'],['Квадроциклы',B+'/routes/'],['Эндуро',B+'/enduro-prokat/'],['Конные прогулки',B+'/konnye-progulki/'],['Гид по квадроциклам',B+'/kvadrocikly-v-gelendzhike-gid/'],['Гид по эндуро',B+'/enduro-v-gelendzhike-gid/']];
    var d=document.createElement('div'); d.className='rd-hero-strip';
    d.innerHTML='<div class="rd-hero-strip__in">'+items.map(function(i){return '<a href="'+i[1]+'">'+i[0]+'</a>'}).join('')+'</div>';
    s.appendChild(d);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',add); else add();
})();
