// Fase 2: lo mínimo para que funcione el contenido de Elementor sin jQuery:
// desplegables (toggle) que se abren y cierran. El resto (menú móvil…) es de la Fase 3.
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
