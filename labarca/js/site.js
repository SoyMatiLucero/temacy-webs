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
  var MES = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
  document.querySelectorAll('[data-cd]').forEach(function (pill) {
    var iso = pill.getAttribute('data-cd'), f = new Date(iso + 'T23:59:00-03:00').getTime();
    if (f < hoy) { pill.remove(); return; }
    if (pill.hasAttribute('data-aprox')) { pill.textContent = 'Arranca en ' + MES[+iso.slice(5, 7) - 1]; return; }
    var d = Math.ceil((new Date(iso + 'T00:00:00-03:00').getTime() - hoy) / 864e5);
    pill.textContent = d <= 0 ? 'Arranca hoy' : d === 1 ? 'Arranca mañana' : 'Arranca en ' + d + ' días';
    if (d <= 21) pill.classList.add('hot');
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

// Mini simulador: preguntas de práctica de Timonel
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
        tx.textContent = ok === Q.length ? '¡Todas bien!' : 'Seguí practicando en el simulador completo.';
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

// ===== Derrota: recorrer la web es navegar =====
// Carta con waypoints (una por sección), barco que avanza con el scroll, estela en el encabezado
// e instrumento con rumbo, velocidad (en nudos, según lo rápido que bajás) y millas navegadas.
(function () {
  var WPS = [
    { id: 'inicio', n: 'Zarpada', r: 40 },
    { id: 'cursos', n: 'Cursos', r: 65 },
    { id: 'hasta-donde', n: 'Habilitaciones', r: 90 },
    { id: 'online', n: 'Campus online', r: 120 },
    { id: 'lagos', n: 'Tres lagos', r: 150 },
    { id: 'resenas', n: 'Reseñas', r: 185 },
    { id: 'mas', n: 'Después del curso', r: 215 },
    { id: 'preguntas', n: 'Preguntas', r: 250 },
    { id: 'puerto', n: 'Puerto', r: 275 }
  ].filter(function (w) { return document.getElementById(w.id); });
  var NS = 'http://www.w3.org/2000/svg';

  // estela en el encabezado
  var top = document.getElementById('top');
  var bar = document.createElement('div'); bar.className = 'wake-bar'; bar.innerHTML = '<i></i>';
  top.appendChild(bar); var barI = bar.firstChild;

  // carta lateral
  var route = document.createElement('nav'); route.className = 'route'; route.setAttribute('aria-label', 'Derrota de la página');
  var H = 600, d = 'M35 0';
  for (var y = 0; y < H; y += 75) d += ' C' + (y % 150 ? 60 : 10) + ' ' + (y + 25) + ' ' + (y % 150 ? 10 : 60) + ' ' + (y + 50) + ' 35 ' + (y + 75);
  route.innerHTML = '<svg viewBox="0 0 70 600" aria-hidden="false"><defs><linearGradient id="rg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFC46B"/><stop offset=".6" stop-color="#FF8A4C"/><stop offset="1" stop-color="#F5576C"/></linearGradient></defs>' +
    '<path class="trail" d="' + d + '"/><path class="done" d="' + d + '"/><g class="wps"></g>' +
    '<g class="boat2"><path d="M-9 4 L9 4 L6 9 L-6 9 Z" fill="#F3EFE6"/><path d="M0 -14 L0 4 L8 3 Z" fill="#FFB547"/><path d="M-1.5 -11 L-1.5 3 L-8 3 Z" fill="#F3EFE6"/></g></svg>';
  document.body.appendChild(route);
  var path = route.querySelector('.done'), L = path.getTotalLength();
  path.style.strokeDasharray = L; path.style.strokeDashoffset = L;
  var boat = route.querySelector('.boat2'), g = route.querySelector('.wps');

  // instrumento
  var hud = document.createElement('div'); hud.className = 'hud off'; hud.setAttribute('aria-hidden', 'true');
  hud.innerHTML = '<svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24" fill="rgba(13,34,51,.9)" stroke="rgba(243,239,230,.25)"/>' +
    '<g class="card"><g font-family="JetBrains Mono,monospace" font-size="7" fill="rgba(243,239,230,.8)" text-anchor="middle"><text x="26" y="10">N</text><text x="26" y="47">S</text><text x="44" y="28.5">E</text><text x="8" y="28.5">O</text></g>' +
    '<g stroke="rgba(243,239,230,.3)">' + (function () { var s = ''; for (var a = 0; a < 360; a += 30) s += '<line x1="26" y1="3" x2="26" y2="' + (a % 90 ? 5 : 6.5) + '" transform="rotate(' + a + ' 26 26)"/>'; return s; })() + '</g></g>' +
    '<path d="M26 12 L29 26 L26 23 L23 26 Z" fill="#FF8A4C"/><circle cx="26" cy="26" r="2" fill="#F3EFE6"/></svg>' +
    '<dl><dt>Rumbo</dt><dd class="v-r">040°</dd><dt>Vel.</dt><dd class="v-v">0,0 kn</dd><dt class="hide-m">Navegado</dt><dd class="v-d hide-m">0,0 mn</dd><dd class="st">Amarrado</dd></dl>';
  document.body.appendChild(hud);
  var card = hud.querySelector('.card'), vR = hud.querySelector('.v-r'), vV = hud.querySelector('.v-v'), vD = hud.querySelector('.v-d'), st = hud.querySelector('.st');

  var max = 1, marks = [];
  function layout() {
    max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    g.innerHTML = '';
    marks = WPS.map(function (w, i) {
      var el = document.getElementById(w.id);
      var p = Math.min(1, Math.max(0, (el.getBoundingClientRect().top + scrollY - innerHeight * .3) / max));
      if (i === 0) p = 0;
      if (i === WPS.length - 1) p = 1;
      var pt = path.getPointAtLength(p * L);
      var a = document.createElementNS(NS, 'a');
      a.setAttribute('href', '#' + w.id); a.setAttribute('class', 'wp'); a.setAttribute('aria-label', 'Ir a ' + w.n);
      a.innerHTML = '<circle cx="' + pt.x + '" cy="' + pt.y + '" r="4.5"/><text x="' + (pt.x + 14) + '" y="' + (pt.y + 3.5) + '">' + (i ? 'WP ' + String(i).padStart(2, '0') + ' · ' : '') + w.n + '</text>';
      g.appendChild(a);
      return { p: p, r: w.r, el: a };
    });
    update(true);
  }
  function headingAt(p) {
    for (var i = 0; i < marks.length - 1; i++) {
      var a = marks[i], b = marks[i + 1];
      if (p <= b.p) { var k = (p - a.p) / Math.max(1e-6, b.p - a.p); return { h: a.r + (b.r - a.r) * k, i: k > .5 ? i + 1 : i }; }
    }
    return { h: marks[marks.length - 1].r, i: marks.length - 1 };
  }
  var lastY = scrollY, lastT = performance.now(), vel = 0, dist = 0, ticking = false, idle;
  function update(force) {
    var p = Math.min(1, Math.max(0, scrollY / max));
    barI.style.width = (p * 100) + '%';
    path.style.strokeDashoffset = L * (1 - p);
    var pt = path.getPointAtLength(p * L), pt2 = path.getPointAtLength(Math.min(L, p * L + 2));
    var ang = Math.atan2(pt2.y - pt.y, pt2.x - pt.x) * 180 / Math.PI - 90;
    boat.setAttribute('transform', 'translate(' + pt.x + ' ' + pt.y + ') rotate(' + (ang * .35) + ')');
    var hd = headingAt(p);
    marks.forEach(function (m, i) { m.el.classList.toggle('on', i === hd.i); m.el.classList.toggle('passed', m.p < p - .002 && i !== hd.i); });
    var h = Math.round(hd.h);
    vR.textContent = String(h).padStart(3, '0') + '°';
    card.style.transform = 'rotate(' + (-h) + 'deg)';
    vD.textContent = dist.toFixed(1).replace('.', ',') + ' mn';
    hud.classList.toggle('off', scrollY < 80);
    st.classList.toggle('port', p > .985);
    var wpn = WPS[hd.i] ? (hd.i ? 'WP ' + String(hd.i).padStart(2, '0') + ' · ' : '') + WPS[hd.i].n : '';
    st.textContent = p > .985 ? 'En puerto' : wpn;
  }
  function onScroll() {
    var now = performance.now(), dy = Math.abs(scrollY - lastY), dt = Math.max(16, now - lastT);
    dist += dy / 3000; lastY = scrollY; lastT = now;
    vel = vel * .7 + Math.min(14, dy / dt * 1000 / 220) * .3;
    vV.textContent = vel.toFixed(1).replace('.', ',') + ' kn';
    hud.classList.remove('idle'); clearTimeout(hud.t); hud.t = setTimeout(function () { hud.classList.add('idle'); }, 1800);
    clearTimeout(idle);
    idle = setTimeout(function decay() {
      vel *= .8; vV.textContent = vel.toFixed(1).replace('.', ',') + ' kn';
      if (vel > .05) idle = setTimeout(decay, 120); else { vel = 0; vV.textContent = '0,0 kn'; update(); }
    }, 150);
    if (!ticking) { ticking = true; requestAnimationFrame(function () { ticking = false; update(); }); }
  }
  layout();
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', function () { clearTimeout(layout.t); layout.t = setTimeout(layout, 200); });
  addEventListener('load', layout);
  if (window.ScrollTrigger) ScrollTrigger.addEventListener('refresh', layout);
  var nav = document.getElementById('nav');
  if (nav) new MutationObserver(function () { hud.style.visibility = nav.classList.contains('open') ? 'hidden' : ''; }).observe(nav, { attributes: true, attributeFilter: ['class'] });
})();

// Videos de fondo: se elige vertical u horizontal según la pantalla, se cargan cuando están por verse,
// aparecen recién cuando ya reproducen (debajo queda la foto) y no se cargan con "ahorro de datos" o sin animaciones.
(function () {
  var vs = document.querySelectorAll('video.bgv');
  var save = navigator.connection && navigator.connection.saveData;
  if (!vs.length || reduce || save || !('IntersectionObserver' in window)) return;
  var vertical = matchMedia('(max-width: 700px) and (orientation: portrait)').matches;
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting) {
        if (!v.src) {
          v.src = v.getAttribute(vertical ? 'data-m' : 'data-d');
          v.addEventListener('playing', function () { v.classList.add('on'); }, { once: true });
        }
        v.play().catch(function () {});
      } else if (v.src) v.pause();
    });
  }, { rootMargin: '300px' });
  vs.forEach(function (v) { io.observe(v); });
})();
