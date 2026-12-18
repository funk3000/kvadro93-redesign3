/* Цели Метрики: бронь через /api/booking/ и клики в мессенджеры (добавлено 2026-12-13) */
(function(){
function g(n){try{if(window.ym){ym(110573738,'reachGoal',n);ym(54255589,'reachGoal',n);}}catch(e){}}
var X=XMLHttpRequest.prototype,op=X.open,sd=X.send;
X.open=function(m,u){this._bk=/post/i.test(m)&&/^(https?:\/\/[^\/]*kvadro93\.ru)?\/api\/booking\/?$/.test(String(u));return op.apply(this,arguments)};
X.send=function(b){if(this._bk){var x=this;x.addEventListener('load',function(){try{if(x.status==200&&String(x.responseText).indexOf('Ok')>-1){g('booking_sent');g('send-form');g('form_sent');}}catch(e){}});}return sd.apply(this,arguments)};
document.addEventListener('click',function(e){var a=e.target&&e.target.closest?e.target.closest('a[href]'):null;var h=a?a.getAttribute('href')||'':'';if(/t\.me\/|wa\.me\/|whatsapp|api\.whatsapp|max\.ru|vk\.me\/|viber:/i.test(h)){g('messenger_click');}else if(e.target&&e.target.closest&&e.target.closest('.wappi-widget-container, [class*="wappi"]')){g('messenger_click');}},true);
})();
