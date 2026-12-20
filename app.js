/* كاتاكيتو — حركة الصفحة */
(function () {
  'use strict';

  var WA = (window.KATAKITO_WA || '201000000000'); // رقم الواتساب — بيتغير من لوحة الإدارة
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- روابط الطلب ---------- */
  function orderToast(item) {
    var t = document.getElementById('kataToast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'kataToast';
      t.setAttribute('role','status');
      t.style.cssText = 'position:fixed;inset-inline:16px;bottom:20px;z-index:9999;background:#2A1B12;color:#FFF7EA;font:600 15px/1.5 "El Messiri",system-ui,sans-serif;padding:14px 18px;border-radius:14px;box-shadow:0 18px 40px -18px rgba(0,0,0,.6);text-align:center;transition:opacity .3s,transform .3s;opacity:0;transform:translateY(14px);pointer-events:none';
      document.body.appendChild(t);
    }
    t.textContent = 'طلبك اتسجل: ' + item + ' — هنكلمك نأكده.';
    requestAnimationFrame(function(){ t.style.opacity='1'; t.style.transform='translateY(0)'; });
    clearTimeout(window.__kataT);
    window.__kataT = setTimeout(function(){ t.style.opacity='0'; t.style.transform='translateY(14px)'; }, 3200);
  }
  Array.prototype.forEach.call(document.querySelectorAll('[data-order]'), function (a) {
    a.setAttribute('href', '#order');
    a.removeAttribute('target');
    a.addEventListener('click', function () { orderToast(a.getAttribute('data-order') || 'كاتاكيتو'); });
  });

  /* ---------- ظهور العناصر ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
    Array.prototype.forEach.call(revealEls, function (el) { io.observe(el); });
  } else {
    Array.prototype.forEach.call(revealEls, function (el) { el.classList.add('in'); });
  }

  /* ---------- حساب التقدّم ---------- */
  var hero = document.querySelector('.hero');
  var curtainL = document.querySelector('.curtain__l');
  var curtainR = document.querySelector('.curtain__r');
  var heroCopy = document.querySelector('.hero__copy');
  var heroHint = document.querySelector('.hero__hint');
  var heroCandle = document.querySelector('.hero__candle');

  var layers = document.querySelector('.layers');
  var lc1 = document.querySelector('.lc1');
  var lc2 = document.querySelector('.lc2');
  var lc3 = document.querySelector('.lc3');

  var kiosk = document.querySelector('.kiosk');
  var kioskScene = document.querySelector('.kiosk__scene');
  var roomCandle = document.querySelector('.room__candle');
  var room = document.querySelector('.room');

  var ticking = false;

  function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }

  function update() {
    ticking = false;
    var vh = window.innerHeight;

    /* الستارة: بتتفتح مع السكرول جوه الهيرو */
    if (hero && curtainL && !reduce) {
      var hr = hero.getBoundingClientRect();
      var hp = clamp01(-hr.top / (hr.height - vh || 1));
      var open = clamp01(hp * 1.25);
      var shift = open * 62;
      curtainL.style.transform = 'translateX(' + (-shift) + '%) skewY(' + (open * 1.5) + 'deg)';
      curtainR.style.transform = 'translateX(' + shift + '%) skewY(' + (-open * 1.5) + 'deg)';
      if (heroCopy) {
        heroCopy.style.opacity = String(1 - open * 1.35);
        heroCopy.style.transform = 'translateY(' + (-open * 40) + 'px) scale(' + (1 + open * 0.06) + ')';
      }
      if (heroHint) heroHint.style.opacity = String(clamp01(1 - open * 2.4));
      if (heroCandle) heroCandle.style.transform = 'translateY(' + (open * 30) + 'px) scale(' + (1 + open * 0.12) + ')';
    }

    /* الطبقات: بتفصل مع السكرول */
    if (layers && lc1) {
      var lr = layers.getBoundingClientRect();
      var lp = clamp01(-lr.top / (lr.height - vh || 1));
      var sp = clamp01((lp - 0.12) / 0.6);
      var wide = window.innerWidth >= 760;
      var up = wide ? 74 : 52, dn = wide ? 86 : 58;
      lc1.style.transform = 'translateY(' + (-sp * up) + 'px)';
      lc2.style.transform = 'translateY(' + (sp * 6) + 'px)';
      lc3.style.transform = 'translateY(' + (sp * dn) + 'px)';
      layers.classList.toggle('is-open', sp > 0.45);
    }

    /* الكشك: بارالاكس (ديسكتوب بس) */
    if (kiosk && kioskScene && window.innerWidth >= 760) {
      var kr = kiosk.getBoundingClientRect();
      var kp = clamp01((vh - kr.top) / (vh + kr.height));
      kioskScene.style.transform = 'scale(1.09) translateX(' + ((kp - 0.5) * -3) + '%) translateY(' + ((kp - 0.5) * 3) + '%)';
    }

    /* الغرفة: القنديل بيتحرك أبطأ */
    if (room && roomCandle) {
      var rr = room.getBoundingClientRect();
      var rp = clamp01((vh - rr.top) / (vh + rr.height));
      roomCandle.style.transform = 'translateX(-50%) translateY(' + ((rp - 0.5) * -26) + 'px)';
    }
  }

  function onScroll() {
    if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();

  /* ---------- التلفزيون ---------- */
  var tv = document.querySelector('.tv');
  var tvBtn = document.getElementById('tvBtn');
  if (tv && tvBtn) {
    tvBtn.addEventListener('click', function () {
      var on = tv.classList.toggle('is-on');
      tvBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
      tvBtn.textContent = on ? 'اقفل التلفزيون' : 'شغّل التلفزيون';
    });
  }
})();
