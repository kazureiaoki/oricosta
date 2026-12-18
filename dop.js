/* Дополнительные блоки поверх шаблона: что входит в цену, сезонные цены,
   календарь сезонов, долгосрочная аренда, условия, подвал и выбор языка.
   Все тексты и цифры берутся из sajt.js. Файлы шаблона не меняются. */
(function () {
  var S = window.SAJT, I = S.info, L = S.lang;
  var path = location.pathname;
  var page = /[\\/]car[\\/]/.test(path) ? 'car' : /[\\/]park[\\/]/.test(path) ? 'park' : /[\\/]terms[\\/]/.test(path) ? 'terms' : /[\\/]photos[\\/]/.test(path) ? 'photos' : 'home';
  document.documentElement.classList.add('dop-' + page);
  var locale = { en: 'en-GB', da: 'da-DK', es: 'es-ES' }[L];
  var KLASSY = ['small', 'medium', 'family', 'automatic'];

  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var eur = function (n) { return L === 'en' ? '€' + n.toLocaleString(locale) : n.toLocaleString(locale) + ' €'; };
  var day = function (iso) { return new Date(iso + 'T12:00:00'); };
  var fmt = function (iso, withYear) {
    return day(iso).toLocaleDateString(locale, withYear ? { day: 'numeric', month: 'long', year: 'numeric' } : { day: 'numeric', month: 'long' });
  };
  var today = new Date(); today.setHours(12, 0, 0, 0);
  var CHECK = '<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M13.85 3.65a.5.5 0 0 1 0 .7l-7 7a.5.5 0 0 1-.7 0l-3.5-3.5a.5.5 0 1 1 .7-.7L6.5 10.29l6.65-6.64a.5.5 0 0 1 .7 0z"/></svg>';

  /* корень сайта относительно текущей страницы */
  var root = document.querySelector('script[src*="dop.js"]').getAttribute('src').replace(/dop\.js.*$/, '');
  var langRoot = L === 'en' ? root : root + L + '/';

  /* ---------- блоки ---------- */

  function vklyucheno() {
    return '<section class="dop-sec" id="included"><div class="dop-wrap">' +
      '<h2 class="t-display dop-h">' + esc(I.vkl.h) + '</h2><p class="t-body dop-lead">' + esc(I.vkl.lead) + '</p>' +
      '<ul class="dop-incl">' + I.vklSpisok.map(function (t) { return '<li class="t-body-sm">' + CHECK + '<span>' + esc(t) + '</span></li>'; }).join('') + '</ul>' +
      '</div></section>';
  }

  function tekushiy() {
    for (var i = 0; i < S.periody.length; i++) {
      var p = S.periody[i];
      if (day(p[0]) <= today && today <= day(p[1])) return p[2];
    }
    return null;
  }

  function ceny(tolko) {
    var spisok = tolko ? [tolko] : KLASSY;
    var now = tekushiy();
    var head = '<div class="dop-prices__row dop-prices__row--head t-caption"><span>' + esc(I.ceny.klass) + '</span>' +
      ['red', 'green', 'blue'].map(function (s) {
        return '<span><i class="dop-dot dop-dot--' + s + '"></i>' + esc(I.sezony[s]) + (s === now ? ' <b class="dop-now">' + esc(I.kalendar.seychas) + '</b>' : '') + '</span>';
      }).join('') + '</div>';
    var rows = spisok.map(function (id) {
      var c = S.ceny[id];
      return '<div class="dop-prices__row"><span class="t-ui dop-prices__name">' + esc(S.park.filter(function (k) { return k.id === id; })[0].name) + '</span>' +
        ['red', 'green', 'blue'].map(function (s) {
          return '<span class="dop-prices__cell' + (s === now ? ' is-now' : '') + '" data-season="' + esc(I.sezony[s]) + '">' +
            '<span><b class="t-price">' + eur(c[s][0]) + '</b><small class="t-caption is-dim"> / ' + esc(I.ceny.den) + '</small></span>' +
            '<span class="t-caption">' + eur(c[s][1]) + ' / ' + esc(I.ceny.nedelya) + '</span>' +
            '<span class="t-caption is-dim">' + esc(I.ceny.min) + ': ' + eur(c[s][2]) + '</span></span>';
        }).join('') + '</div>';
    }).join('');
    return '<section class="dop-sec" id="prices"><div class="dop-wrap">' +
      '<h2 class="t-display dop-h">' + esc(I.ceny.h) + '</h2><p class="t-body dop-lead">' + esc(I.ceny.lead) + '</p>' +
      '<div class="dop-prices' + (tolko ? ' dop-prices--one' : '') + '">' + head + rows + '</div>' +
      kalendar() + '</div></section>';
  }

  function kalendar() {
    var items = S.periody.filter(function (p) { return day(p[1]) >= today; }).map(function (p) {
      var now = day(p[0]) <= today && today <= day(p[1]);
      var sameYear = p[0].slice(0, 4) === p[1].slice(0, 4);
      return '<li class="dop-cal__item' + (now ? ' is-now' : '') + '"><i class="dop-dot dop-dot--' + p[2] + '"></i>' +
        '<span class="t-body-sm">' + esc(fmt(p[0], !sameYear)) + ' – ' + esc(fmt(p[1], true)) + '</span>' +
        '<span class="t-caption is-dim">' + esc(I.sezony[p[2]]) + (now ? ' · ' + esc(I.kalendar.seychas) : '') + '</span></li>';
    }).join('');
    return '<h3 class="t-statement dop-h3">' + esc(I.kalendar.h) + '</h3><ul class="dop-cal">' + items + '</ul>';
  }

  function dolgo() {
    var D = S.dolgo, T = I.dolgo;
    if (day(D.po) < today) return '';
    var tabl = function (title, data) {
      return '<div class="dop-lt__table"><h3 class="t-ui dop-lt__title">' + esc(title) + '</h3><div class="dop-scroll"><table class="t-body-sm"><thead><tr><th></th>' +
        T.mes.map(function (m) { return '<th class="t-caption">' + esc(m) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        ['small', 'medium', 'family'].map(function (id) {
          return '<tr><th>' + esc(T.klassy[id]) + '</th>' + data[id].map(function (v) { return '<td>' + eur(v) + '</td>'; }).join('') + '</tr>';
        }).join('') + '</tbody></table></div></div>';
    };
    var msg = encodeURIComponent(T.zapros);
    return '<section class="dop-sec" id="long-term"><div class="dop-wrap">' +
      '<h2 class="t-display dop-h">' + esc(T.h) + '</h2><p class="t-body dop-lead">' + esc(T.period.replace('{s}', fmt(D.s, true)).replace('{po}', fmt(D.po, true))) + '</p>' +
      tabl(T.srazu, D.srazu) + tabl(T.pomesyachno, D.pomesyachno) +
      '<ul class="dop-notes t-body-sm">' + T.prim.map(function (t) { return '<li>' + CHECK + '<span>' + esc(t.replace('{d}', D.depozit)) + '</span></li>'; }).join('') + '</ul>' +
      '<a class="btn btn--ink dop-btn" href="https://wa.me/' + S.kontakty.whatsapp + '?text=' + msg + '" target="_blank" rel="noopener">' + esc(T.knopka) + '</a>' +
      '</div></section>';
  }

  function znat() {
    return '<section class="dop-sec" id="info"><div class="dop-wrap">' +
      '<h2 class="t-display dop-h">' + esc(I.znat.h) + '</h2><div class="dop-acc">' +
      I.razdely.map(function (r) {
        return '<details class="dop-acc__item"><summary class="t-statement">' + esc(r.h) + '<i aria-hidden="true"></i></summary><div class="dop-acc__body">' +
          r.p.map(function (t) { return '<p class="t-body">' + esc(t) + '</p>'; }).join('') +
          (r.tabl ? '<dl class="dop-fees">' + r.tabl.map(function (f) { return '<div><dt class="t-body-sm">' + esc(f[0]) + '</dt><dd class="t-ui">' + esc(f[1]) + '</dd></div>'; }).join('') + '</dl>' : '') +
          '</div></details>';
      }).join('') + '</div></div></section>';
  }

  function podval() {
    var K = S.kontakty, P = I.podval;
    var tel = function (t) { return 'tel:' + t.replace(/[^\d+]/g, ''); };
    return '<footer class="dop-footer"><div class="dop-footer__grid">' +
      '<div><p class="t-statement">' + esc(S.nazvanie) + '</p><p class="t-body-sm is-dim">' + esc(S.chto) + '</p>' + yazyki() + '</div>' +
      '<div class="t-body-sm"><p class="t-caption is-dim">' + esc(P.kontakt) + '</p>' +
      '<a href="' + tel(K.telefon) + '">' + esc(K.telefon) + '</a><a href="mailto:' + esc(K.pochta) + '">' + esc(K.pochta) + '</a>' +
      '<a href="https://wa.me/' + K.whatsapp + '" target="_blank" rel="noopener">WhatsApp</a>' + fbLink() + '<span>' + esc(K.adres) + '</span><span class="is-dim">' + esc(K.chasy) + '</span></div>' +
      '<div class="t-body-sm"><p class="t-caption is-dim">' + esc(P.pomosh) + '</p><a href="' + tel(S.pomosh) + '">' + esc(S.pomosh) + '</a>' +
      '<p class="t-caption is-dim dop-footer__gap">' + esc(P.avariya) + '</p><a href="tel:112">112</a>' + uslLink('dop-footer__gap') + fotoLink() + '</div>' +
      '</div><p class="t-caption is-dim dop-footer__copy">© ' + today.getFullYear() + ' ' + esc(S.nazvanie) + '</p></footer>';
  }

  function fbLink() { return S.facebook ? '<a href="' + S.facebook + '" target="_blank" rel="noopener">' + esc(I.usl.fb) + '</a>' : ''; }
  function uslLink(cls) { return '<a class="' + (cls || '') + '" href="' + langRoot + 'terms/index.html">' + esc(I.usl.nav) + '</a>'; }
  function fotoLink() { return '<a class="is-dim" href="' + langRoot + 'photos/index.html">' + esc(I.foto.nav) + '</a>'; }

  /* страница условий аренды: все условия с оригинального сайта */
  function usloviya() {
    var R = I.razdely, U = I.usl;
    var blok = function (r) {
      return '<section class="dop-terms__sec"><h2 class="t-statement">' + esc(r.h) + '</h2>' +
        (r.p.length > 3 ? '<ol class="dop-terms__list">' + r.p.map(function (t) { return '<li class="t-body">' + esc(t) + '</li>'; }).join('') + '</ol>'
          : r.p.map(function (t) { return '<p class="t-body">' + esc(t) + '</p>'; }).join('')) +
        (r.tabl ? '<h3 class="t-ui dop-terms__sub">' + esc(U.ceny) + '</h3><dl class="dop-fees">' + r.tabl.map(function (f) { return '<div><dt class="t-body-sm">' + esc(f[0]) + '</dt><dd class="t-ui">' + esc(f[1]) + '</dd></div>'; }).join('') + '</dl>' : '') +
        '</section>';
    };
    return '<section class="dop-sec dop-terms" id="terms"><div class="dop-wrap">' +
      '<h1 class="t-display dop-h">' + esc(U.h) + '</h1><p class="t-body dop-lead">' + esc(U.lead) + '</p>' +
      [R[2], R[0], R[1], R[3]].map(blok).join('') +
      '</div></section>';
  }

  /* ---------- авторы фотографий ---------- */

  function avtorstvo() {
    var F = I.foto;
    var rows = S.avtory.map(function (a) {
      var lic = a[4] ? '<a href="' + a[4] + '" target="_blank" rel="noopener license">' + esc(a[3]) + '</a>' : esc(a[3]);
      return '<li class="dop-credits__item">' +
        '<img src="' + root + 'media/park/' + a[0] + '.webp?v=6" alt="' + esc(a[1]) + '" loading="lazy" width="180" height="120">' +
        '<div><p class="t-ui">' + esc(a[1]) + '</p>' +
        '<p class="t-body-sm is-dim">' + esc(F.avtor) + ': ' + esc(a[2]) + ' · ' + esc(F.lic) + ': ' + lic + ' · ' +
        '<a href="' + a[5] + '" target="_blank" rel="noopener">' + esc(F.ist) + ': Wikimedia Commons</a></p></div></li>';
    }).join('');
    return '<section class="dop-sec dop-terms" id="photos"><div class="dop-wrap">' +
      '<h1 class="t-display dop-h">' + esc(F.h) + '</h1><p class="t-body dop-lead">' + esc(F.lead) + '</p>' +
      '<p class="t-body-sm is-dim dop-credits__note">' + esc(F.izm) + '</p>' +
      '<ul class="dop-credits">' + rows + '</ul></div></section>';
  }

  /* ---------- выбор языка ---------- */

  function adresNa(l) {
    var m = path.match(/\/(park|car|terms|photos)\/[^/]*$/);
    var tail = m ? m[1] + '/index.html' : 'index.html';
    return (l === 'en' ? root : root + l + '/') + tail + location.search;
  }
  function yazyki() {
    return '<nav class="dop-lang" aria-label="' + esc(I.yazyk) + '">' + ['en', 'da', 'es'].map(function (l) {
      return '<a class="t-caption' + (l === L ? ' is-on' : '') + '" href="' + adresNa(l) + '" hreflang="' + l + '" lang="' + l + '">' + l.toUpperCase() + '</a>';
    }).join('') + '</nav>';
  }

  /* ---------- вставка на страницу ---------- */

  function zhdat(sel, cb) {
    var el = document.querySelector(sel);
    if (el) return cb(el);
    var mo = new MutationObserver(function () {
      var e = document.querySelector(sel);
      if (e) { mo.disconnect(); cb(e); }
    });
    mo.observe(document.body, { childList: true, subtree: true });
  }
  function vstavit(html, ref, before) {
    var box = document.createElement('div');
    box.className = 'dop';
    box.innerHTML = html;
    if (before) ref.parentNode.insertBefore(box, ref); else ref.parentNode.insertBefore(box, ref.nextSibling);
    /* шаблон пересчитывает анимации при изменении размера */
    setTimeout(function () { window.dispatchEvent(new Event('resize')); }, 60);
  }

  document.documentElement.lang = L;

  /* переключатель языка в шапке и пункт «Цены» в меню */
  zhdat('.header__bar', function (bar) {
    var lang = document.createElement('div');
    lang.innerHTML = yazyki();
    lang.firstChild.classList.add('dop-lang--head');
    bar.insertBefore(lang.firstChild, bar.querySelector('.header__cta'));
    var nav = document.querySelector('.header__nav');
    var link = document.createElement('a');
    link.className = 'link-dim';
    link.href = page === 'home' ? '#prices' : langRoot + 'index.html#prices';
    link.textContent = I.menu;
    if (nav && nav.children[2]) nav.insertBefore(link, nav.children[2]);
    var menu = document.getElementById('menu');
    if (menu && menu.children[1]) {
      var m = link.cloneNode(true);
      m.className = 'menu__link t-statement';
      menu.insertBefore(m, menu.children[1]);
    }
  });

  if (page === 'home') {
    zhdat('#root main', function () {
      vstavit(vklyucheno() + ceny() + dolgo() + znat() + podval(), document.getElementById('root'), false);
      /* над нашими блоками шапке нужен фон, как на страницах каталога */
      var blok = document.querySelector('.dop');
      var proverit = function () { document.body.classList.toggle('dop-in', blok.getBoundingClientRect().top < 80); };
      /* когда тёмный кадр машины закрывает шапку целиком, текст шапки делаем белым */
      var temno = function () {
        var w = window.innerWidth, on = false;
        document.querySelectorAll('.stage .car.media').forEach(function (m) {
          var r = m.getBoundingClientRect();
          if (r.top <= 4 && r.bottom >= 90 && r.left <= w * 0.08 && r.right >= w * 0.92) on = true;
        });
        var wd = document.querySelector('.catalog .widgets');
        if (wd && wd.getBoundingClientRect().top < 100) on = false;
        document.body.classList.toggle('dop-dark', on && !document.body.classList.contains('dop-in'));
      };
      var tik = false;
      window.addEventListener('scroll', function () {
        proverit();
        if (!tik) { tik = true; requestAnimationFrame(function () { tik = false; temno(); }); }
      }, { passive: true });
      window.addEventListener('resize', temno);
      proverit(); temno();
      if (location.hash) {
        var t = document.querySelector(location.hash);
        if (t) setTimeout(function () { t.scrollIntoView(); }, 300);
      }
    });
  } else {
    zhdat('footer.footer', function (f) {
      var id = new URLSearchParams(location.search).get('c');
      var html = page === 'terms' ? usloviya() : page === 'photos' ? avtorstvo() : page === 'car' && S.ceny[id] ? ceny(id) + znat() : vklyucheno() + ceny() + znat();
      vstavit(html, f, true);
      if (page === 'terms') document.title = I.usl.h + ' · ' + S.nazvanie;
      if (page === 'photos') document.title = I.foto.h + ' · ' + S.nazvanie;
      var cols = f.querySelectorAll('.footer__col');
      if (cols[0]) cols[0].insertAdjacentHTML('beforeend', yazyki());
      var last = cols[cols.length - 1];
      if (last) last.insertAdjacentHTML('beforeend', fbLink() + uslLink() + fotoLink());
    });
  }
})();
