/* كاتاكيتو — طبقة البيانات: بترسم نصوص وأسعار الصفحة من البيانات المحفوظة */
(function () {
  'use strict';
  var KEY = 'katakito_store_v1';
  var DEFAULTS = {
    settings: {
      brand: 'كاتاكيتو',
      tagline: 'شوكولاتة بالحكاية · إسكندرية',
      phonePretty: '',
      whatsapp: '',
      delivery: 'توصيل في إسكندرية في نفس اليوم، والقاهرة في ٢٤ ساعة.',
    },
    products: [
      { name: 'كاتاكيتو كلاسيك', desc: 'بار شوكولاتة بالحليب مع بسكويت مقرمش. وزن ٤٠ جرام.', price: '٤٥ ج' },
      { name: 'كاتاكيتو بندق', desc: 'شوكولاتة بالحليب مع بندق محمص وقطع كرملة. وزن ٦٠ جرام.', price: '٦٥ ج' },
      { name: 'علبة كاتاكيتو هدايا', desc: 'تسع كور شوكولاتة مغلفة بالدهبي في علبة كرتون. مناسبة للهدايا.', price: '١٤٠ ج' }
    ]
  };
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function load() {
    var s = null;
    try { s = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
    var d = clone(DEFAULTS);
    if (s && typeof s === 'object') {
      d.settings = Object.assign(d.settings, s.settings || {});
      if (Array.isArray(s.products) && s.products.length) d.products = s.products;
    }
    return d;
  }
  window.KATAKITO = { KEY: KEY, DEFAULTS: DEFAULTS, load: load };

  var data = load();
  window.KATAKITO_WA = String(data.settings.whatsapp || '').replace(/\D/g, '');

  function setK(k, v) {
    Array.prototype.forEach.call(document.querySelectorAll('[data-k="' + k + '"]'), function (el) {
      if (v == null || v === '') return;
      if (el.tagName === 'A') {
        el.setAttribute('data-order', v);
        var num = window.KATAKITO_WA;
        el.setAttribute('href', '#order');
      } else el.textContent = v;
    });
  }

  function apply() {
    var s = data.settings;
    setK('brand', s.brand);
    setK('phonePretty', s.phonePretty);
    setK('delivery', s.delivery);
    (data.products || []).forEach(function (p, i) {
      setK('p' + i + '.name', p.name);
      setK('p' + i + '.desc', p.desc);
      setK('p' + i + '.price', p.price);
      setK('p' + i + '.order', p.name);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(apply, 0); });
  else apply();
  setTimeout(apply, 300);
})();
