// La Barca · páginas internas (paseos, viajes, ventas). Sin dependencias.
document.documentElement.classList.add('js');
(function () {
  var b = document.querySelector('.menu-btn'), nav = document.getElementById('nav'), top = document.getElementById('top');
  if (b && nav) {
    var set = function (o) { nav.classList.toggle('open', o); b.setAttribute('aria-expanded', o); b.setAttribute('aria-label', o ? 'Cerrar menú' : 'Abrir menú'); };
    b.addEventListener('click', function () { set(!nav.classList.contains('open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
  }
  var f = function () { top.classList.toggle('solid', window.scrollY > 40); };
  f(); window.addEventListener('scroll', f, { passive: true });

  // Aparición suave al entrar en pantalla
  var rv = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    rv.forEach(function (el) { io.observe(el); });
  } else rv.forEach(function (el) { el.classList.add('in'); });

  // Filtros de veleros
  var fs = document.querySelectorAll('.filters button');
  fs.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var k = btn.getAttribute('data-f');
      fs.forEach(function (x) { x.setAttribute('aria-selected', x === btn); });
      document.querySelectorAll('.boat').forEach(function (c) { c.hidden = !(k === 'all' || c.getAttribute('data-k') === k); });
    });
  });

  // Foto que no carga (hotlink): se reemplaza por un fondo con el nombre
  document.querySelectorAll('.boat-img img').forEach(function (im) {
    im.addEventListener('error', function () { im.parentNode.classList.add('noimg'); im.remove(); });
  });
})();
