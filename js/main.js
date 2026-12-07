  /* =========================================================
   HF Joias & Alianças — main.js
   Edite aqui: número do WhatsApp, produtos e frases.

   MAPA DAS IMAGENS (conferido):
   img-card-1, 2, 3  -> PRATA
   img-card-4, 5, 6  -> OURO
   slider-1, 2       -> OURO
   slider-3, 4       -> PRATA
   ========================================================= */
(function () {
  'use strict';

  var WHATSAPP = '5598984455448';
  var AUTOPLAY_MS = 6500;

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var wa = function (msg) { return 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(msg); };

  /* ---------- frases (edite à vontade) ---------- */
  // índice = número do slide (0 e 1 = ouro, 2 e 3 = prata)
  var SLIDE_PHRASES = [
    ['O ouro 18k acompanha a promessa de vocês por toda a vida.', 'Polimento espelhado: brilha no primeiro dia e no décimo ano.', 'Conforto anatômico para usar todos os dias.'],
    ['Ouro 18k feito para a sua medida, não para a medida de todo mundo.', 'Você escolhe a largura e o acabamento.', 'Um par único, fabricado com atenção a cada detalhe.'],
    ['Prata 950: elegância que cabe no orçamento e no dia a dia.', 'Perfeita para começar o namoro ou selar o noivado.', 'Brilho intenso, sem abrir mão da qualidade.'],
    ['Seu nome e a data, para sempre por dentro da aliança.', 'Cada letra nítida, no lugar certo, sem erro.', 'Veja a prévia agora e peça pelo WhatsApp.']
  ];
  var CAT_PHRASES = {
    'Todas': ['Seis modelos, uma escolha para a vida toda.', 'Toque em Surpreenda-me e deixe a sorte sugerir.'],
    'Ouro': ['Ouro 18k mantém o valor e o brilho com os anos.', 'A aliança que passa de geração em geração.'],
    'Prata': ['Prata 950 com brilho intenso e preço leve.', 'Ótima para quem está começando a história.']
  };
  var STEP_MORE = [
    'Mostre uma foto ou escolha da coleção: indicamos o que combina com vocês.',
    'Medida errada é a maior dor de cabeça. Aqui ela é conferida duas vezes.',
    'Cada par é fabricado e gravado com atenção, sem produção em massa.',
    'Você só leva quando estiver 100% satisfeito com o acabamento.'
  ];

  /* ---------- produtos ----------
     O número do arquivo da imagem é o "id": img-card-<id>.webp
     ids 1, 2, 3 = prata | ids 4, 5, 6 = ouro                    */
  var PRODUCTS = [
    { id: 1, cat: 'Prata', name: 'Aliança Prata 950 Abaulada', tint: '#dfe6ee', pos: '50% 50%', desc: 'Prata 950 com brilho intenso. Ótima opção para namoro e noivado.', tags: ['Prata 950', 'Abaulada', 'Gravação inclusa'] },
    { id: 2, cat: 'Prata', name: 'Aliança Prata Reta Fosca', tint: '#e3e8ee', pos: '50% 50%', desc: 'Linhas retas e acabamento fosco. Minimalismo para quem prefere discrição.', tags: ['Prata 950', 'Fosca', 'Gravação inclusa'] },
    { id: 3, cat: 'Prata', name: 'Aliança Prata Clássica Anatômica', tint: '#e6e9f0', pos: '50% 50%', desc: 'Interior abaulado para conforto no uso diário. Polimento espelhado.', tags: ['Prata 950', 'Anatômica', 'Gravação inclusa'] },
    { id: 4, cat: 'Ouro', name: 'Aliança Ouro Clássica Anatômica', tint: '#efe3d6', pos: '50% 50%', desc: 'Interior abaulado para conforto no uso diário. Polimento espelhado.', tags: ['Ouro 18k', 'Anatômica', 'Gravação inclusa'] },
    { id: 5, cat: 'Ouro', name: 'Aliança Ouro Reta Fosca', tint: '#e8e2da', pos: '50% 50%', desc: 'Linhas retas e acabamento fosco. Minimalismo para quem prefere discrição.', tags: ['Ouro 18k', 'Fosca', 'Sob medida'] },
    { id: 6, cat: 'Ouro', name: 'Aliança Ouro Abaulada', tint: '#f1e6d3', pos: '50% 50%', desc: 'Ouro 18k com brilho intenso e acabamento feito sob medida para vocês.', tags: ['Ouro 18k', 'Abaulada', 'Sob medida'] }
  ];
  var CATS = ['Todas', 'Ouro', 'Prata'];

  /* ---------- utilitários: frases uma por uma ---------- */
  // cada palavra é um bloco inline-block: a linha só quebra ENTRE palavras
  function words(t) {
    return t.split(' ').map(function (w, i) { return '<span class="wd" style="--i:' + i + '">' + w + '</span>'; }).join(' ');
  }
  function lines(box, arr, gap) {
    (box._t || []).forEach(clearTimeout); box._t = []; box.innerHTML = '';
    arr.forEach(function (t, k) {
      var li = document.createElement('li');
      li.innerHTML = words(t);
      box.appendChild(li);
      if (reduce) { li.classList.add('is-in'); return; }
      box._t.push(setTimeout(function () { li.classList.add('is-in'); }, k * gap + 80));
    });
  }
  function burst(x, y) {
    if (reduce) return;
    for (var k = 0; k < 9; k++) {
      var s = document.createElement('i'), a = Math.PI * 2 * k / 9, d = 28 + Math.random() * 26;
      s.className = 'spark'; s.style.left = x + 'px'; s.style.top = y + 'px';
      s.style.setProperty('--dx', Math.cos(a) * d + 'px'); s.style.setProperty('--dy', Math.sin(a) * d + 'px');
      document.body.appendChild(s);
      setTimeout(function (n) { n.remove(); }, 750, s);
    }
  }
  document.addEventListener('pointerdown', function (e) {
    if (e.target.closest('.btn,.chip,.round,.tab,.swatch,.qz__opt')) burst(e.clientX, e.clientY);
  });

  /* ---------- cabeçalho / menu ---------- */
  var header = $('.header'), burger = $('#burger'), nav = $('#nav'), sp = $('#sp');
  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  }
  burger.addEventListener('click', function () { setMenu(!nav.classList.contains('is-open')); });
  $$('a', nav).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  window.addEventListener('resize', function () { if (window.innerWidth >= 960) setMenu(false); });
  window.addEventListener('scroll', function () {
    header.classList.toggle('is-stuck', window.scrollY > 8);
    var h = document.documentElement.scrollHeight - window.innerHeight;
    sp.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, window.scrollY / h) : 0) + ')';
  }, { passive: true });

  // secção atual no menu
  if ('IntersectionObserver' in window) {
    var navIo = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        $$('a', nav).forEach(function (a) { a.classList.toggle('is-current', a.getAttribute('href') === '#' + en.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach(function (s) { navIo.observe(s); });
  }

  /* ---------- revelar ao rolar ---------- */
  var splits = $$('[data-split]');
  splits.forEach(function (el) {
    var ws = el.textContent.trim().split(/\s+/);
    el.setAttribute('aria-label', el.textContent.trim());
    el.innerHTML = ws.map(function (w, i) { return '<span class="w" aria-hidden="true"><span style="--i:' + i + '">' + w + '</span></span>'; }).join(' ');
  });
  var reveals = $$('[data-reveal]');
  reveals.forEach(function (el, n) {
    var sib = $$('[data-reveal]', el.parentNode).indexOf(el);
    el.style.setProperty('--d', (Math.max(sib, 0) % 6) * 90 + 'ms');
  });
  var counted = false;
  function countUp(el) {
    var end = +el.dataset.count, start = end - 60, t0 = null;
    if (reduce) { el.textContent = end; return; }
    (function f(t) {
      if (!t0) t0 = t;
      var p = Math.min(1, (t - t0) / 1400);
      el.textContent = Math.round(start + (end - start) * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(f);
    })(performance.now());
  }
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('is-in'); io.unobserve(en.target);
        var c = $('[data-count]', en.target);
        if (c && !counted) { counted = true; countUp(c); }
      });
    }, { threshold: .25 });
    splits.concat(reveals).forEach(function (el) { io.observe(el); });
  } else {
    splits.concat(reveals).forEach(function (el) { el.classList.add('is-in'); });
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

  /* ---------- hero: slides + frases uma por uma + faixa ---------- */
  (function () {
    var slides = $$('.slide'), tabs = $$('.tab'), frame = $('.stage__frame');
    var capT = $('[data-cap-title]'), capX = $('[data-cap-text]'), cur = $('#cur');
    var pitch = $('#pitch'), marq = $('#marqIn');
    var i = 0, timer = null, paused = false;
    if (!slides.length) return;
    tabs.forEach(function (t) { t.style.setProperty('--dur', AUTOPLAY_MS + 'ms'); if (reduce) t.classList.add('is-static'); });

    function buildMarquee(k) {
      var half = SLIDE_PHRASES[k].concat(SLIDE_PHRASES[k]).concat(SLIDE_PHRASES[k]);
      var one = half.map(function (t) { return '<span class="marq__i">' + t + '</span>'; }).join('');
      marq.classList.remove('is-in');
      marq.innerHTML = one + one;
      void marq.offsetWidth;
      marq.classList.add('is-in');
    }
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
      lines(pitch, SLIDE_PHRASES[i], 1000);
      buildMarquee(i);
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
    frame.addEventListener('mouseleave', function () { paused = false; frame.style.setProperty('--rx', '0deg'); frame.style.setProperty('--ry', '0deg'); restart(); });
    frame.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse' || reduce) return;
      var r = frame.getBoundingClientRect();
      frame.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 7 + 'deg');
      frame.style.setProperty('--rx', (.5 - (e.clientY - r.top) / r.height) * 7 + 'deg');
    });
    document.addEventListener('visibilitychange', function () { if (document.hidden) clearTimeout(timer); else restart(); });

    var x0 = null;
    frame.addEventListener('pointerdown', function (e) { x0 = e.clientX; });
    frame.addEventListener('pointerup', function (e) {
      if (x0 === null) return;
      var dx = e.clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) go(dx < 0 ? i + 1 : i - 1);
    });
    frame.addEventListener('pointercancel', function () { x0 = null; });
    go(0);
  })();

  /* ---------- coleção: cards + filtros ---------- */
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

  // inclinação 3D dos cards (só com rato)
  cards().forEach(function (c) {
    c.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse' || reduce) return;
      var r = c.getBoundingClientRect();
      c.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 8 + 'deg');
      c.style.setProperty('--rx', (.5 - (e.clientY - r.top) / r.height) * 8 + 'deg');
    });
    c.addEventListener('pointerleave', function () { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); });
  });

  function applyFilter(cat, silent) {
    filter = cat;
    $$('.chip', chips).forEach(function (b) {
      var on = b.dataset.cat === cat;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', String(on));
    });
    cards().forEach(function (c) { c.hidden = !(cat === 'Todas' || c.dataset.cat === cat); c.classList.remove('is-picked'); });
    track.scrollTo({ left: 0, behavior: 'auto' });
    if (!silent) lines(pick, CAT_PHRASES[cat], 900); else pick.innerHTML = '';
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

  // destaca um card e leva a pessoa até ele
  function focusCard(idx, message) {
    if (filter !== 'Todas') applyFilter('Todas', true);
    var list = cards();
    list.forEach(function (c) { c.classList.remove('is-picked'); });
    var c = list[idx];
    c.classList.add('is-picked');
    var left = c.offsetLeft - track.offsetLeft - (track.clientWidth - c.offsetWidth) / 2;
    track.scrollTo({ left: Math.max(0, left), behavior: reduce ? 'auto' : 'smooth' });
    if (message) lines(pick, message, 900);
    var sec = $('#colecao'), top = sec.getBoundingClientRect().top;
    if (top < 0 || top > window.innerHeight * .5) sec.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }

  $('#surprise').addEventListener('click', function () {
    var idx;
    do { idx = Math.floor(Math.random() * PRODUCTS.length); } while (idx === lastPick && PRODUCTS.length > 1);
    lastPick = idx;
    focusCard(idx, ['Sugestão para vocês: ' + PRODUCTS[idx].name + '.', 'Gostou? Toque em Pedir no WhatsApp.']);
  });

  /* ---------- quiz: descubra a aliança ---------- */
  (function () {
    var q = $('#qzQ'), opts = $('#qzOpts'), res = $('#qzRes'), out = $('#qzOut'), dots = $$('#qzDots i'), box = $('#qz');
    // números = id do produto (1-3 prata, 4-6 ouro)
    var MAP = {
      'Clássico':    { ouro: 4, prata: 3 },
      'Minimalista': { ouro: 5, prata: 2 },
      'Brilhante':   { ouro: 4, prata: 1 },
      'Diferente':   { ouro: 6, prata: 3 }
    };
    var style = '', found = 0;
    function dot(n) { dots.forEach(function (d, k) { d.classList.toggle('is-on', k <= n); }); }
    function render(list, cb) {
      opts.innerHTML = list.map(function (t) { return '<button class="qz__opt" type="button">' + t + '</button>'; }).join('');
      $$('.qz__opt', opts).forEach(function (b) { b.addEventListener('click', function () { cb(b.textContent); }); });
    }
    function start() {
      res.hidden = true; opts.hidden = false; q.hidden = false; box.classList.remove('qz--2'); dot(0);
      q.textContent = 'Como é o estilo de vocês?';
      render(['Clássico', 'Minimalista', 'Brilhante', 'Diferente'], function (s) { style = s; step2(); });
    }
    function step2() {
      dot(1); box.classList.add('qz--2');
      q.textContent = 'E qual metal combina mais?';
      render(['Ouro 18k', 'Prata 950'], function (m) { finish(m.indexOf('Ouro') === 0 ? 'ouro' : 'prata'); });
    }
    function finish(metal) {
      dot(2); found = MAP[style][metal] - 1;
      var p = PRODUCTS[found];
      q.hidden = true; opts.hidden = true; res.hidden = false;
      lines(out, ['Para vocês: ' + p.name + '.', p.desc, 'Fabricada sob medida e com atendimento individual.'], 1000);
      $('#qzWa').href = wa('Olá! Fiz o teste no site e gostei da ' + p.name + '. Pode me passar mais detalhes?');
    }
    $('#qzSee').addEventListener('click', function () { focusCard(found, ['Esta é a sua indicação: ' + PRODUCTS[found].name + '.']); });
    $('#qzAgain').addEventListener('click', start);
    start();
  })();

  /* ---------- gravação ---------- */
  var inName = $('#inName'), inDate = $('#inDate'), ringText = $('#ringText'), cta = $('#engraveCta');
  function engrave() {
    var n = inName.value.trim(), d = inDate.value.trim();
    var txt = [n, d].filter(Boolean).join(' · ') || 'Seu nome aqui';
    ringText.textContent = txt;
    var len = txt.length;
    ringText.parentNode.setAttribute('font-size', len > 26 ? 15 : len > 20 ? 18 : 21);
    cta.href = wa('Olá! Quero um par de alianças com a gravação: "' + txt + '".');
  }
  inName.addEventListener('input', engrave);
  inDate.addEventListener('input', engrave);
  engrave();

  var METALS = { ouro: ['#f3e2b8', '#c9a15e', '#8f6a2f'], prata: ['#f4f6f9', '#b9c2cf', '#7d8795'], rose: ['#f8dcd0', '#d9a08c', '#a56a58'] };
  $('#swatches').addEventListener('click', function (e) {
    var b = e.target.closest('.swatch');
    if (!b) return;
    var m = METALS[b.dataset.metal];
    ['s1', 's2', 's3'].forEach(function (id, k) { $('#' + id).setAttribute('stop-color', m[k]); });
    $$('.swatch').forEach(function (s) { s.classList.toggle('is-active', s === b); });
  });
  $('#ringbox').addEventListener('click', function () { $('#ring').classList.toggle('is-fast'); });

  /* ---------- processo: passos clicáveis ---------- */
  $$('#steps li').forEach(function (li, k) {
    var p = document.createElement('p');
    p.className = 'more'; p.textContent = STEP_MORE[k];
    li.appendChild(p);
    li.tabIndex = 0; li.setAttribute('role', 'button'); li.setAttribute('aria-expanded', 'false');
    function toggle() {
      var on = !li.classList.contains('is-open');
      li.classList.toggle('is-open', on);
      li.setAttribute('aria-expanded', String(on));
    }
    li.addEventListener('click', toggle);
    li.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
  });

  /* ---------- FAQ: uma aberta de cada vez ---------- */
  var dets = $$('#faq details');
  dets.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) dets.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });

  /* ---------- rodapé ---------- */
  var y = $('#year'); if (y) y.textContent = new Date().getFullYear();

  applyFilter('Todas', true);
})();