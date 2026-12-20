/* КВАДРО93 · Редизайн 3 · k3.js — поведение слоя k3 (без библиотек)
 * 1) бургер новой шапки открывает старое боковое меню #aside
 * 2) тень шапки при прокрутке
 * 3) нумерация заголовков секций «01, 02…» как в магазине
 * 4) плавное появление блоков при прокрутке (IntersectionObserver)
 * Обработчики форм, цели, счётчики и forms-relay не трогает. */
(function () {
  var d = document, root = d.documentElement;
  root.classList.add('k3-js');
  function ready(f) { d.readyState !== 'loading' ? f() : d.addEventListener('DOMContentLoaded', f); }

  ready(function () {
    /* 1. бургер */
    var aside = d.getElementById('aside'), kb = d.getElementById('k3-burger');
    if (kb && aside) {
      kb.addEventListener('click', function (e) {
        e.preventDefault();
        aside.classList.add('site-aside--active');
        kb.setAttribute('aria-expanded', 'true');
      });
      new MutationObserver(function () {
        kb.setAttribute('aria-expanded', aside.classList.contains('site-aside--active') ? 'true' : 'false');
      }).observe(aside, { attributes: true, attributeFilter: ['class'] });
    }

    /* 2. шапка */
    var head = d.getElementById('k3-head');
    if (head) {
      var upd = function () { head.classList.toggle('is-scrolled', window.scrollY > 30); };
      upd(); window.addEventListener('scroll', upd, { passive: true });
    }

    /* 3. заголовки секций: h2 перед сеткой карточек / командой / услугами / галереей */
    var GRID = /(^|\s)(page__grid|pages-slider__grid|team|grid--service|rd-gal|mfaq|faq)(\s|$)/;
    var heads = [];
    d.querySelectorAll('.pages-slider__title, .page > h2, .page__main > h2').forEach(function (h) {
      if (h.closest('.zip-text, .k3-sechead')) return;
      var n = h.nextElementSibling;
      while (n && n.tagName === 'P' && !n.textContent.trim()) n = n.nextElementSibling;
      if (!h.classList.contains('pages-slider__title') && !(n && GRID.test(n.className || ''))) return;
      var w = d.createElement('div'); w.className = 'k3-sechead';
      var num = d.createElement('span'); num.className = 'k3-num'; num.setAttribute('aria-hidden', 'true');
      h.parentNode.insertBefore(w, h); w.appendChild(num);
      var box = d.createElement('div'); w.appendChild(box); box.appendChild(h);
      heads.push(w);
    });
    var i = 0;
    d.querySelectorAll('.k3-sechead').forEach(function (w) {
      var num = w.querySelector('.k3-num'); if (!num) return;
      i++; num.textContent = (i < 10 ? '0' : '') + i;
    });

    /* 4. появление при прокрутке */
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var sel = ['.k3-sechead', '.pages-slider__grid > .card', '.page__grid > .card--news', '.team__item', '.grid--service > .card',
      '.zip-text', '.k3-faq__list details', '.k3-faq__side', '.feedback__wrapper', '.booking', '.rd-gal', '.rd-loyal',
      '.site-footer__widget', '.k3-fcontact', '.page__main > p', '.page__main > ul', '.page__main > h2', '.page--blog > p'];
    var els = [].slice.call(d.querySelectorAll(sel.join(',')));
    var vh = window.innerHeight;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target, sib = el.parentNode ? [].indexOf.call(el.parentNode.children, el) : 0;
        el.style.transitionDelay = Math.min(sib % 4, 3) * 70 + 'ms';
        el.classList.add('is-in'); io.unobserve(el);
        setTimeout(function () { el.style.transitionDelay = ''; }, 1200);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    els.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < vh * 0.92 && r.bottom > 0) return; // уже на экране — без анимации
      el.classList.add('k3-rv'); io.observe(el);
    });
    /* страховка: если что-то не попало в наблюдение — показать через 4 с после прокрутки до конца */
    window.addEventListener('load', function () {
      setTimeout(function () {
        d.querySelectorAll('.k3-rv:not(.is-in)').forEach(function (el) {
          if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('is-in');
        });
      }, 1500);
    });
  });
})();
