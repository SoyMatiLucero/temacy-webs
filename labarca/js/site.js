// La Barca · propuesta temacy. Mejora progresiva: sin JavaScript el sitio se lee entero.
document.documentElement.classList.add('js');
var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Menú del celular
(function () {
  var b = document.querySelector('.menu-btn'), nav = document.getElementById('nav');
  if (!b || !nav) return;
  function set(o) { nav.classList.toggle('open', o); b.setAttribute('aria-expanded', o); b.setAttribute('aria-label', o ? 'Cerrar menú' : 'Abrir menú'); }
  b.addEventListener('click', function () { set(!nav.classList.contains('open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
})();

// Encabezado sólido al bajar
(function () {
  var top = document.getElementById('top');
  function f() { top.classList.toggle('solid', window.scrollY > 40); }
  f(); window.addEventListener('scroll', f, { passive: true });
})();

// Próximos inicios: la cuenta regresiva salta sola al siguiente curso, y las fechas vencidas dicen "Consultar"
var INICIOS = [
  { curso: 'Timonel de Yate', fecha: '2027-01-26T20:00:00-03:00' },
  { curso: 'Patrón de Yate', fecha: '2027-01-27T20:00:00-03:00' },
  { curso: 'Curso de Regata', fecha: '2027-02-11T16:30:00-03:00' }
];
(function () {
  var hoy = Date.now();
  document.querySelectorAll('[data-inicio]').forEach(function (dd) {
    var f = new Date(dd.getAttribute('data-inicio') + 'T23:59:00-03:00').getTime();
    if (f < hoy) dd.textContent = 'Consultar fecha';
  });
  var el = document.querySelector('[data-countdown]'), box = el && el.closest('.next-start');
  if (!el) return;
  var prox = INICIOS.filter(function (i) { return new Date(i.fecha).getTime() > hoy; })[0];
  if (!prox) { box.hidden = true; return; }
  document.querySelector('[data-cd-label]').textContent = 'Próximo inicio · ' + prox.curso;
  var t = new Date(prox.fecha).getTime();
  function tick() {
    var s = Math.max(0, t - Date.now()) / 1000;
    el.querySelector('[data-u=d]').textContent = Math.floor(s / 86400);
    el.querySelector('[data-u=h]').textContent = String(Math.floor(s % 86400 / 3600)).padStart(2, '0');
    el.querySelector('[data-u=m]').textContent = String(Math.floor(s % 3600 / 60)).padStart(2, '0');
  }
  tick(); setInterval(tick, 30000);
})();

// Filtro de cursos
(function () {
  var bs = document.querySelectorAll('.filters button'), cs = document.querySelectorAll('.course');
  bs.forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.getAttribute('data-f');
      bs.forEach(function (x) { x.setAttribute('aria-selected', x === b); });
      cs.forEach(function (c) { c.classList.toggle('hide', f !== 'all' && c.getAttribute('data-k') !== f); });
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    });
  });
})();

// Habilitaciones: hasta dónde llegás
(function () {
  var bs = document.querySelectorAll('.rlist button'), ch = document.querySelector('.chart');
  if (!ch) return;
  bs.forEach(function (b) {
    b.addEventListener('click', function () {
      bs.forEach(function (x) { x.setAttribute('aria-selected', x === b); });
      ch.setAttribute('data-level', b.getAttribute('data-r'));
    });
  });
})();

// Mini simulador: preguntas reales del examen de Timonel
(function () {
  var box = document.getElementById('quiz');
  if (!box) return;
  var Q = [
    { q: 'ESLORA es:', o: ['La medida del largo del barco', 'La medida del largo del mástil', 'La medida del ancho del barco'], a: 0 },
    { q: 'La velocidad y dirección del viento se mide con:', o: ['Heliógrafo', 'Vientómetro', 'Anemómetro'], a: 2 },
    { q: 'La limitación de potencia de Conductor Náutico es:', o: ['250 HP', '150 HP', '50 HP'], a: 1 },
    { q: 'Timonel de Yate a Motor está INHABILITADO para navegar en:', o: ['Ríos interiores y lagos', 'Río de la Plata interior y costera limitada por PNA', 'Zona oceánica'], a: 2 }
  ];
  var i = 0, ok = 0;
  var tx = box.querySelector('.q-text'), op = box.querySelector('.q-opts'), ct = box.querySelector('.q-count'), bar = box.querySelector('.q-bar span'), end = box.querySelector('.q-end');
  function show() {
    var p = Q[i];
    ct.textContent = (i + 1) + ' / ' + Q.length;
    bar.style.width = ((i + 1) / Q.length * 100) + '%';
    tx.textContent = p.q;
    op.innerHTML = '';
    p.o.forEach(function (t, k) {
      var b = document.createElement('button');
      b.type = 'button';
      b.innerHTML = '<i>' + 'ABC'[k] + '</i><span></span>';
      b.querySelector('span').textContent = t;
      b.addEventListener('click', function () { pick(k); });
      op.appendChild(b);
    });
  }
  function pick(k) {
    var bs = op.querySelectorAll('button');
    bs.forEach(function (b) { b.disabled = true; });
    bs[Q[i].a].classList.add('ok');
    if (k === Q[i].a) ok++; else bs[k].classList.add('bad');
    setTimeout(function () {
      i++;
      if (i < Q.length) show();
      else {
        tx.textContent = ok === Q.length ? '¡Perfecto! Estás para rendir.' : 'Vas bien. Con práctica, sale.';
        op.innerHTML = '';
        end.hidden = false;
        end.querySelector('.q-score').innerHTML = '<span class="gt">' + ok + '</span> / ' + Q.length;
      }
    }, 1100);
  }
  show();
})();

// Video: se carga recién cuando se ve
(function () {
  var v = document.querySelector('video[data-src]');
  if (!v || !('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) {
        if (!v.src) { v.src = v.getAttribute('data-src'); }
        if (!reduce) v.play().catch(function () {});
      } else if (v.src) v.pause();
    });
  }, { rootMargin: '200px' });
  io.observe(v);
})();

// Animaciones con GSAP
window.addEventListener('DOMContentLoaded', function () {
  // contador de cifras
  var nums = document.querySelectorAll('[data-count]');
  function countUp(el) {
    var end = +el.getAttribute('data-count'), suf = el.textContent.replace(/[0-9]/g, '');
    if (reduce || !window.gsap) return;
    var o = { v: 0 };
    gsap.to(o, { v: end, duration: 1.6, ease: 'power2.out', onUpdate: function () { el.textContent = Math.round(o.v) + suf; } });
  }

  if (!window.gsap || !window.ScrollTrigger || reduce) {
    document.querySelectorAll('.rv').forEach(function (e) { e.style.opacity = 1; e.style.transform = 'none'; });
    return;
  }
  gsap.registerPlugin(ScrollTrigger);

  // hero
  gsap.from('.h-hero .ln', { yPercent: 60, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .09, delay: .15 });
  gsap.from('.coord, .hero .lead, .hero .ctas, .hero-badges, .next-start', { y: 24, opacity: 0, duration: 1, ease: 'power3.out', stagger: .08, delay: .55 });
  gsap.fromTo('.hero-media img', { scale: 1.12 }, { scale: 1, duration: 2.4, ease: 'power2.out' });
  gsap.to('.hero-media', { yPercent: 15, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  // cifras
  ScrollTrigger.create({ trigger: '.stats', start: 'top 85%', once: true, onEnter: function () { nums.forEach(countUp); } });

  // revelados
  var sel = '.rev-head, .rv-card, .sec-head, .filters, .course, .range-copy, .chart, .b, .path, .lake, .fleet-img, .fleet-in > div:last-child, .m, .faq-in > div:first-child, .acc details, .final-in';
  gsap.utils.toArray(sel).forEach(function (el) {
    gsap.fromTo(el, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
  });

  // marquee según el scroll
  gsap.to('.marquee .mq-row:first-child', { x: -160, ease: 'none', scrollTrigger: { trigger: '.marquee', scrub: true } });

  // parallax de lagos y cierre
  gsap.utils.toArray('.lake img').forEach(function (img) {
    gsap.fromTo(img, { yPercent: -10 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: img.parentNode, scrub: true } });
  });
  gsap.fromTo('.final-media img', { yPercent: -12 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.final', scrub: true } });
  gsap.from('.h-final', { scale: .86, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.final', start: 'top 65%', once: true } });
});
