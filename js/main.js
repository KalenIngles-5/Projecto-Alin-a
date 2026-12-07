/* =========================================================
   HF Joias & Alianças — main.js
   Edite aqui: número do WhatsApp e os produtos.
   ========================================================= */
(function () {
  'use strict';

  var WHATSAPP = '5598984455448';
  var LOCALE = 'pt-BR';
  var AUTOPLAY_MS = 6000;

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var wa = function (msg) { return 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(msg); };

  /* ---------- produtos (img/img-card-1..6.webp) ---------- */
  var PRODUCTS = [
    { id: 1, cat: 'Ouro', name: 'Aliança Clássica Anatômica', tint: '#efe3d6', pos: '50% 50%',
      desc: 'Interior abaulado para conforto no uso diário. Polimento espelhado.',
      tags: ['Ouro 18k', 'Anatômica', 'Gravação inclusa'] },
    { id: 2, cat: 'Ouro', name: 'Aliança Reta Fosca', tint: '#e8e2da', pos: '50% 50%',
      desc: 'Linhas retas e acabamento fosco. Minimalismo para quem prefere discrição.',
      tags: ['Ouro 18k', 'Fosca', 'Gravação inclusa'] },
    { id: 3, cat: 'Cravejadas', name: 'Aliança Solitário Delicada', tint: '#f1e1e4', pos: '50% 50%',
      desc: 'Pedra central com fixação à mão. Fina e elegante para o dia a dia.',
      tags: ['Ouro 18k', 'Zircônia', 'Feminina'] },
    { id: 4, cat: 'Prata', name: 'Aliança Prata 950 Abaulada', tint: '#dfe6ee', pos: '50% 50%',
      desc: 'Prata 950 com brilho intenso. Ótima opção para namoro e noivado.',
      tags: ['Prata 950', 'Abaulada', 'Gravação inclusa'] },
    { id: 5, cat: 'Bicolor', name: 'Aliança Bicolor Dupla', tint: '#e6e3ea', pos: '50% 50%',
      desc: 'Duas cores em um só par: ouro amarelo com friso em ouro branco.',
      tags: ['Ouro 18k', 'Bicolor', 'Sob medida'] },
    { id: 6, cat: 'Cravejadas', name: 'Aliança Cravejada Fileira', tint: '#e3eaf0', pos: '50% 50%',
      desc: 'Fileira de pedras ao longo da peça, com brilho em todos os ângulos.',
      tags: ['Ouro 18k', 'Cravejada', 'Sob medida'] }
  ];
  var CATS = ['Todas', 'Ouro', 'Prata', 'Cravejadas', 'Bicolor'];

  /* ---------- cabeçalho / menu ---------- */
  var header = $('.header'), burger = $('#burger'), nav = $('#nav');
  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  }
  burger.addEventListener('click', function () { setMenu(!nav.classList.contains('is-open')); });
  $$('a', nav).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  window.addEventListener('resize', function () { if (window.innerWidth >= 960) setMenu(false); });
  window.addEventListener('scroll', function () { header.classList.toggle('is-stuck', window.scrollY > 8); }, { passive: true });

  /* ---------- texto palavra por palavra ---------- */
  var splits = $$('[data-split]');
  splits.forEach(function (el) {
    var words = el.textContent.trim().split(/\s+/);
    el.setAttribute('aria-label', el.textContent.trim());
    el.innerHTML = words.map(function (w, i) {
      return '<span class="w" aria-hidden="true"><span style="--i:' + i + '">' + w + '</span></span>';
    }).join(' ');
  });
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { threshold: .3 });
    splits.forEach(function (el) { io.observe(el); });
  } else {
    splits.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- palavra que gira ---------- */
  var rot = $$('#rotator > span'), ri = 0;
  if (rot.length && !reduce) {
    setInterval(function () {
      var cur = rot[ri];
      ri = (ri + 1) % rot.length;
      cur.classList.remove('is-on'); cur.classList.add('is-off');
      rot[ri].classList.remove('is-off'); rot[ri].classList.add('is-on');
      setTimeout(function () { cur.classList.remove('is-off'); }, 650);
    }, 2400);
  }

  /* ---------- slides do hero ---------- */
  (function () {
    var slides = $$('.slide'), tabs = $$('.tab'), frame = $('.stage__frame');
    var capT = $('[data-cap-title]'), capX = $('[data-cap-text]'), cur = $('#cur');
    var i = 0, timer = null, paused = false;
    if (!slides.length) return;
    $('#tabs').style.setProperty('--dur', AUTOPLAY_MS + 'ms');
    tabs.forEach(function (t) { t.style.setProperty('--dur', AUTOPLAY_MS + 'ms'); if (reduce) t.classList.add('is-static'); });

    function go(n) {
      i = (n + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.classList.toggle('is-active', k === i); });
      tabs.forEach(function (t, k) {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', String(k === i));
        if (k === i) { void t.offsetWidth; t.classList.add('is-active'); }
      });
      capT.textContent = slides[i].dataset.title;
      capX.textContent = slides[i].dataset.text;
      cur.textContent = String(i + 1).padStart(2, '0');
      restart();
    }
    function restart() {
      clearTimeout(timer);
      if (reduce || paused) return;
      timer = setTimeout(function () { go(i + 1); }, AUTOPLAY_MS);
    }
    $('#prev').addEventListener('click', function () { go(i - 1); });
    $('#next').addEventListener('click', function () { go(i + 1); });
    tabs.forEach(function (t, k) { t.addEventListener('click', function () { go(k); }); });

    frame.addEventListener('mouseenter', function () { paused = true; clearTimeout(timer); });
    frame.addEventListener('mouseleave', function () { paused = false; restart(); });
    document.addEventListener('visibilitychange', function () { if (document.hidden) clearTimeout(timer); else restart(); });

    // arrastar / deslizar
    var x0 = null;
    frame.addEventListener('pointerdown', function (e) { x0 = e.clientX; });
    frame.addEventListener('pointerup', function (e) {
      if (x0 === null) return;
      var dx = e.clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) go(dx < 0 ? i + 1 : i - 1);
    });
    frame.addEventListener('pointercancel', function () { x0 = null; });

    // marca já o tab 1 e inicia
    tabs[0].classList.remove('is-active'); void tabs[0].offsetWidth; tabs[0].classList.add('is-active');
    restart();
  })();

  /* ---------- cards + filtros ---------- */
  var track = $('#track'), chips = $('#chips'), bar = $('#bar'), pick = $('#pick');
  var cPrev = $('#cPrev'), cNext = $('#cNext');
  var filter = 'Todas', lastPick = -1;

  track.innerHTML = PRODUCTS.map(function (p) {
    var n = String(p.id);
    return '' +
      '<article class="card" data-id="' + p.id + '" data-cat="' + p.cat + '">' +
        '<div class="card__img" style="--tint:' + p.tint + ';--pos:' + p.pos + '">' +
          '<img src="img/img-card-' + n + '.webp" alt="' + p.name + '" width="600" height="630" loading="lazy" onerror="this.style.visibility=\'hidden\'">' +
        '</div>' +
        '<div class="card__body">' +
          '<span class="card__cat">' + p.cat + '</span>' +
          '<h3 class="card__name">' + p.name + '</h3>' +
          '<p class="card__price">(preço do produto)</p>' +
          '<p class="card__desc">' + p.desc + '</p>' +
          '<ul class="tags">' + p.tags.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>' +
          '<a class="card__cta" target="_blank" rel="noopener" href="' + wa('Olá! Tenho interesse na ' + p.name + '. Pode me passar mais detalhes?') + '">Pedir no WhatsApp</a>' +
        '</div>' +
      '</article>';
  }).join('');

  chips.innerHTML = CATS.map(function (c) {
    var count = c === 'Todas' ? PRODUCTS.length : PRODUCTS.filter(function (p) { return p.cat === c; }).length;
    return '<button class="chip' + (c === 'Todas' ? ' is-active' : '') + '" role="tab" aria-selected="' + (c === 'Todas') + '" data-cat="' + c + '">' + c + '<em>' + count + '</em></button>';
  }).join('');

  function cards() { return $$('.card', track); }
  function visible() { return cards().filter(function (c) { return !c.hidden; }); }

  function applyFilter(cat) {
    filter = cat;
    $$('.chip', chips).forEach(function (b) {
      var on = b.dataset.cat === cat;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', String(on));
    });
    cards().forEach(function (c) { c.hidden = !(cat === 'Todas' || c.dataset.cat === cat); c.classList.remove('is-picked'); });
    track.scrollTo({ left: 0, behavior: 'auto' });
    pick.textContent = '';
    updateBar();
  }
  chips.addEventListener('click', function (e) {
    var b = e.target.closest('.chip');
    if (b) applyFilter(b.dataset.cat);
  });

  function step() {
    var v = visible();
    if (v.length < 2) return track.clientWidth;
    return v[1].offsetLeft - v[0].offsetLeft;
  }
  cPrev.addEventListener('click', function () { track.scrollBy({ left: -step(), behavior: 'smooth' }); });
  cNext.addEventListener('click', function () { track.scrollBy({ left: step(), behavior: 'smooth' }); });
  track.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); cNext.click(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); cPrev.click(); }
  });

  function updateBar() {
    var max = track.scrollWidth - track.clientWidth;
    var ratio = track.clientWidth / Math.max(track.scrollWidth, 1);
    var pos = max > 1 ? track.scrollLeft / max : 0;
    var w = Math.min(100, Math.max(12, ratio * 100));
    bar.style.width = w + '%';
    bar.style.transform = 'translateX(' + (pos * (100 / w - 1) * 100) + '%)';
    cPrev.disabled = track.scrollLeft <= 2;
    cNext.disabled = max <= 2 || track.scrollLeft >= max - 2;
  }
  track.addEventListener('scroll', function () { window.requestAnimationFrame(updateBar); }, { passive: true });
  window.addEventListener('resize', updateBar);
  window.addEventListener('load', updateBar);

  /* ---------- Surpreenda-me ---------- */
  $('#surprise').addEventListener('click', function () {
    if (filter !== 'Todas') applyFilter('Todas');
    var list = cards(), idx;
    do { idx = Math.floor(Math.random() * list.length); } while (idx === lastPick && list.length > 1);
    lastPick = idx;
    list.forEach(function (c) { c.classList.remove('is-picked'); });
    var c = list[idx];
    c.classList.add('is-picked');
    var left = c.offsetLeft - track.offsetLeft - (track.clientWidth - c.offsetWidth) / 2;
    track.scrollTo({ left: Math.max(0, left), behavior: reduce ? 'auto' : 'smooth' });
    var p = PRODUCTS[idx];
    pick.textContent = 'Sugestão para vocês: ' + p.name + '.';
    var sec = $('#colecao');
    var top = sec.getBoundingClientRect().top;
    if (top < 0 || top > window.innerHeight * .5) sec.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  });

  /* ---------- gravação (prévia no anel) ---------- */
  var inName = $('#inName'), inDate = $('#inDate'), ringText = $('#ringText'), cta = $('#engraveCta');
  function engrave() {
    var n = inName.value.trim(), d = inDate.value.trim();
    var txt = [n, d].filter(Boolean).join(' · ') || 'Seu nome aqui';
    ringText.textContent = txt;
    // ajusta o tamanho para o texto caber no arco
    var len = txt.length;
    ringText.parentNode.setAttribute('font-size', len > 26 ? 15 : len > 20 ? 18 : 21);
    cta.href = wa('Olá! Quero um par de alianças com a gravação: "' + txt + '".');
  }
  inName.addEventListener('input', engrave);
  inDate.addEventListener('input', engrave);
  engrave();

  /* ---------- rodapé ---------- */
  var y = $('#year'); if (y) y.textContent = new Date().getFullYear();

  applyFilter('Todas');
})();