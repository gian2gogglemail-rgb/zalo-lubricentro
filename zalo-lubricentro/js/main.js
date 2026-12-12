/* ZALO LUBRICENTRO — interacciones */
(function () {
  document.documentElement.classList.add('js');

  // Navbar: fondo sólido al hacer scroll
  var nav = document.getElementById('nav');
  var onScroll = function () { nav.classList.toggle('solid', window.scrollY > 40); };
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

  // Menú móvil
  var burger = document.getElementById('burger'), menu = document.getElementById('menu');
  function setMenu(open) {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  }
  burger.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  // Animaciones al hacer scroll
  var items = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    items.forEach(function (el, i) { el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });
  } else { items.forEach(function (el) { el.classList.add('in'); }); }

  // Estado "Abierto / Cerrado" según horario de Argentina (UTC-3)
  var HOURS = { 0: [], 6: [[8, 0, 14, 0]], 1: null }; // lun-vie se completa abajo
  var weekday = [[8, 0, 13, 0], [14, 30, 19, 0]];
  [1, 2, 3, 4, 5].forEach(function (d) { HOURS[d] = weekday; });
  var now = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Argentina/Buenos_Aires' }));
  var d = now.getDay(), m = now.getHours() * 60 + now.getMinutes();
  var open = (HOURS[d] || []).some(function (r) { return m >= r[0] * 60 + r[1] && m < r[2] * 60 + r[3]; });
  var st = document.getElementById('status');
  st.textContent = open ? 'Abierto ahora' : 'Cerrado ahora';
  st.classList.add(open ? 'open' : 'closed');
  document.querySelectorAll('#horarios tr').forEach(function (tr) {
    if (tr.dataset.d.split(',').indexOf(String(d)) > -1) tr.classList.add('today');
  });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
