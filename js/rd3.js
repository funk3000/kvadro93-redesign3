/* Квадро93 · редизайн 3: шапка/лента/док/появление в стиле магазина */
(function(){
  var D=document,H=D.documentElement;H.classList.add('rd3','rd-theme-1');
  try{localStorage.setItem('rdTheme','1')}catch(e){}
  var TEL='+79892930093',TELT='+7 989 293-00-93',TG='https://t.me/kvadro93',
      MAX='https://max.ru/u/f9LHodD0cOKVnJrbNaiBYKaSkGXD50Hrnkpy2an6lYyEIKZ19aJoTVMYNNI';
  var I={
    tel:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
    tg:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.9 4.3 18.7 19.5c-.2 1-.9 1.3-1.8.8l-4.9-3.6-2.4 2.3c-.3.3-.5.5-1 .5l.3-5 9.1-8.2c.4-.4-.1-.6-.6-.2L6.2 13.2l-4.8-1.5c-1-.3-1.1-1 .2-1.5L20.5 3c.9-.3 1.6.2 1.4 1.3z"/></svg>',
    max:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M8 15V9l4 4 4-4v6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    pen:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>'
  };
  var BASE=(location.pathname.match(/^\/[^\/]+/)||[''])[0];
  function el(t,c,h){var e=D.createElement(t);if(c)e.className=c;if(h)e.innerHTML=h;return e}
  function init(){
    var hd=D.querySelector('.site-header');
    if(hd&&!D.querySelector('.r3-ticker')){
      var w=['Квадроциклы','Квадро-гиганты','Эндуро','Конные прогулки','Джиппинг','Электробайки Surron','Кафе','Драйв-парк Квадро93 · Геленджик','Подарочные сертификаты'];
      var s=w.concat(w).map(function(x){return '<span>'+x+'</span>'}).join('');
      var tk=el('div','r3-ticker','<div class="r3-ticker__track">'+s+s+'</div>');tk.setAttribute('aria-hidden','true');
      hd.parentNode.insertBefore(tk,hd);
      var wr=hd.querySelector('.site-header__wrapper'),bg=hd.querySelector('.site-header__burger');
      var a=el('div','r3-acts',
        '<a class="r3-ib" href="tel:'+TEL+'" aria-label="Позвонить '+TELT+'">'+I.tel+'</a>'+
        '<a class="r3-ib r3-ib--tg" href="'+TG+'" target="_blank" rel="noopener" aria-label="Telegram">'+I.tg+'</a>'+
        '<a class="r3-ib r3-ib--max" href="'+MAX+'" target="_blank" rel="noopener" aria-label="MAX">'+I.max+'</a>'+
        '<a class="r3-cta" href="#booking">'+I.pen+'<span>Оставить заявку</span></a>');
      if(wr){bg?wr.insertBefore(a,bg):wr.appendChild(a)}
      if(!D.getElementById('booking')){var c=a.querySelector('.r3-cta');c.href=BASE+'/#booking'}
    }
    // лента-марки и подсказка под первым экраном (главная)
    var sl=D.querySelector('.main-slider');
    if(sl&&!D.querySelector('.r3-band')){
      var b=['Квадроциклы','Эндуро','Квадро-гиганты','Конные прогулки','Джиппинг','Surron'];
      var t=b.map(function(x){return '<b>'+x+'</b><i>✕</i>'}).join('');
      var band=el('div','r3-band','<div class="r3-band__row"><div class="r3-band__track">'+t+t+'</div><div class="r3-band__track" aria-hidden="true">'+t+t+'</div></div>');
      band.setAttribute('aria-hidden','true');
      sl.parentNode.insertBefore(band,sl.nextSibling);
      var st=el('div','r3-strip','<div class="r3-strip__in"><span>Выберите поездку — подскажем маршрут под ваш уровень и компанию</span><a href="#booking">Забронировать →</a></div>');
      band.parentNode.insertBefore(st,band.nextSibling);
    }
    // моно-кикеры с номерами над заголовками секций
    var n=0;D.querySelectorAll('.site-main h2, .pages-slider__title').forEach(function(h){
      if(h.closest('.r3-faq')||h.closest('.booking')||h.previousElementSibling&&h.previousElementSibling.classList.contains('r3-kick'))return;
      n++;var k=el('div','r3-kick','<b>'+(n<10?'0':'')+n+'</b> Квадро93 · Геленджик');h.parentNode.insertBefore(k,h);
    });
    // FAQ на главной — вопросы и ответы из гида по квадроциклам
    var fq=D.getElementById('r3-faq-src');
    if(fq){var f=D.querySelector('.r3-faq');if(f){} }
    // большой контурный логотип в подвале
    var ft=D.querySelector('.site-footer');
    if(ft&&!ft.querySelector('.r3-bigword')){ft.insertBefore(el('div','r3-bigword','Квадро93'),ft.firstChild)}
    // мобильный док
    if(!D.querySelector('.r3-dock')){
      var dk=el('nav','r3-dock','<a href="tel:'+TEL+'">'+I.tel.replace('<svg','<svg width="16" height="16"')+'Звонок</a><a href="'+TG+'" target="_blank" rel="noopener">'+I.tg.replace('<svg','<svg width="16" height="16"')+'TG</a><a class="r3-dock__lead" href="'+(D.getElementById('booking')?'#booking':BASE+'/#booking')+'">Заявка</a>');
      dk.setAttribute('aria-label','Быстрая связь');D.body.appendChild(dk);
      var on=function(){dk.classList.toggle('on',scrollY>480)};addEventListener('scroll',on,{passive:true});on();
    }
    // появление при скролле
    if('IntersectionObserver' in window){
      var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
      D.querySelectorAll('.site-main .card, .worker__image, .wp-block-kvadro93-service-item, .r3-faq details, .site-main h2').forEach(function(x,i){
        if(x.getBoundingClientRect().top<innerHeight)return;x.classList.add('r3-rv');x.style.transitionDelay=(i%4)*60+'ms';io.observe(x)});
    }
  }
  if(D.readyState!=='loading')init();else D.addEventListener('DOMContentLoaded',init);
})();
