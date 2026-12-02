// Diseño B (Fase 3): menú del móvil y desplegables de Elementor (toggle), sin jQuery.
(function () {
  // Menú del móvil: a pantalla completa, con los apartados plegados
  var boton = document.querySelector('.boton-menu');
  var menu = document.getElementById('menu-movil');
  var cabecera = document.getElementById('site-header');
  if (boton && menu) {
    var cambiar = function (abrir) {
      if (cabecera) document.documentElement.style.setProperty('--alto-cabecera', Math.max(0, cabecera.getBoundingClientRect().bottom) + 'px');
      menu.classList.toggle('abierto', abrir);
      document.body.classList.toggle('menu-abierto', abrir);
      boton.setAttribute('aria-expanded', abrir ? 'true' : 'false');
      boton.querySelector('span').textContent = abrir ? 'Cerrar' : 'Menú';
    };
    boton.addEventListener('click', function () { cambiar(!menu.classList.contains('abierto')); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.classList.contains('abierto')) { cambiar(false); boton.focus(); } });
    window.addEventListener('resize', function () { if (window.innerWidth > 1024 && menu.classList.contains('abierto')) cambiar(false); });
    menu.querySelectorAll('.abrir').forEach(function (b) {
      b.addEventListener('click', function () {
        var li = b.closest('li');
        var abierto = li.classList.toggle('abierto');
        b.setAttribute('aria-expanded', abierto ? 'true' : 'false');
      });
    });
  }

  // Desplegables (toggle) de Elementor
  document.querySelectorAll('.elementor-tab-title').forEach(function (t) {
    function abrir() {
      var c = document.getElementById(t.getAttribute('aria-controls'));
      var abierto = t.classList.toggle('elementor-active');
      t.setAttribute('aria-expanded', abierto ? 'true' : 'false');
      if (c) c.classList.toggle('elementor-active', abierto);
    }
    t.addEventListener('click', abrir);
    t.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abrir(); } });
  });
})();
