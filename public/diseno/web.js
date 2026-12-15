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

  // Mapas de Google (auditoría SEO, 04-12-2026): se cargan cuando quedan a 300 px de verse.
  var mapas = document.querySelectorAll('iframe.mapa-diferido[data-src]');
  var cargar = function (f) { if (f.dataset.src) { f.src = f.dataset.src; f.removeAttribute('data-src'); } };
  if (mapas.length) {
    if ('IntersectionObserver' in window) {
      var vigia = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { cargar(e.target); vigia.unobserve(e.target); } }); }, { rootMargin: '300px 0px' });
      mapas.forEach(function (f) { vigia.observe(f); });
    } else mapas.forEach(cargar);
  }

  // Formularios (Fase 5): Netlify Forms sin salir de la página, con los avisos de Contact Form 7.
  // Sin JavaScript, el navegador comprueba los obligatorios y el envío lleva a /gracias/.
  var TXT = {
    obligatorio: 'Por favor, rellena este campo.',
    correo: 'Por favor, introduce una dirección de correo electrónico.',
    telefono: 'Por favor, introduce un número de teléfono.',
    aceptar: 'Debes aceptar los términos y condiciones antes de enviar tu mensaje.',
    invalido: 'Uno o más campos tienen un error. Por favor, revisa e inténtalo de nuevo.',
    enviado: 'Gracias por tu mensaje. Ha sido enviado.',
    fallo: 'Hubo un error intentando enviar tu mensaje. Por favor, inténtalo de nuevo más tarde.'
  };
  document.querySelectorAll('form[data-formulario]').forEach(function (form) {
    form.noValidate = true;
    if (form.parentElement) form.parentElement.classList.replace('no-js', 'js');
    var salida = form.querySelector('.wpcf7-response-output');
    var pagina = form.querySelector('[data-pagina]');
    var boton = form.querySelector('[type="submit"]');
    if (pagina) pagina.value = location.href;
    var estado = function (e, texto) {
      form.className = form.className.replace(/\b(init|submitting|sent|failed|invalid|unaccepted|spam)\b/g, '').trim() + ' ' + e;
      form.setAttribute('data-status', e);
      if (!salida) return;
      salida.textContent = texto || '';
      salida.setAttribute('aria-hidden', texto ? 'false' : 'true');
      if (texto) salida.setAttribute('role', 'alert');
    };
    var limpiar = function () {
      form.querySelectorAll('.wpcf7-not-valid-tip').forEach(function (t) { t.remove(); });
      form.querySelectorAll('.wpcf7-not-valid').forEach(function (c) { c.classList.remove('wpcf7-not-valid'); c.setAttribute('aria-invalid', 'false'); });
    };
    var marcar = function (campo, texto) {
      campo.classList.add('wpcf7-not-valid');
      campo.setAttribute('aria-invalid', 'true');
      var tip = document.createElement('span');
      tip.className = 'wpcf7-not-valid-tip';
      tip.textContent = texto;
      var caja = campo.closest('.wpcf7-form-control-wrap');
      if (caja) caja.appendChild(tip);
    };
    var validar = function () {
      limpiar();
      var mal = false;
      form.querySelectorAll('input.wpcf7-form-control, textarea.wpcf7-form-control').forEach(function (c) {
        if (c.type === 'submit') return;
        var v = c.value.trim();
        if (!v) { if (c.classList.contains('wpcf7-validates-as-required')) { marcar(c, TXT.obligatorio); mal = true; } }
        else if (c.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { marcar(c, TXT.correo); mal = true; }
        else if (c.type === 'tel' && !/^[+()\d\s.-]{6,}$/.test(v)) { marcar(c, TXT.telefono); mal = true; }
      });
      if (mal) return 'invalid';
      var acepta = form.querySelector('.wpcf7-acceptance input[type="checkbox"]');
      return acepta && !acepta.checked ? 'unaccepted' : 'ok';
    };
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = validar();
      if (v === 'invalid') { estado('invalid', TXT.invalido); var primero = form.querySelector('.wpcf7-not-valid'); if (primero) primero.focus(); return; }
      if (v === 'unaccepted') { estado('unaccepted', TXT.aceptar); return; }
      estado('submitting', '');
      if (boton) boton.disabled = true;
      var datos = new URLSearchParams(new FormData(form)).toString();
      fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: datos })
        .then(function (r) {
          if (!r.ok) throw new Error(String(r.status));
          form.reset();
          if (pagina) pagina.value = location.href;
          estado('sent', TXT.enviado);
        })
        .catch(function () { estado('failed', TXT.fallo); })
        .then(function () { if (boton) boton.disabled = false; });
    });
  });
})();
