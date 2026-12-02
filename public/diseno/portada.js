// Portada nueva: buscador de servicios. Sin JavaScript el buscador no se enseña (lleva
// «hidden»): la portada sigue teniendo todos los enlaces. La lista (/buscar.json) se pide
// la primera vez que alguien escribe.
(function () {
  var form = document.querySelector('[data-buscador]');
  if (!form) return;
  var input = form.querySelector('input');
  var lista = form.querySelector('.pn-resultados');
  var datos = null, pidiendo = null, actual = -1, vistos = [];
  form.hidden = false;

  var limpiar = function (s) { return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9ñ ]+/g, ' ').replace(/\s+/g, ' ').trim(); };
  var cargar = function () {
    if (datos || pidiendo) return pidiendo;
    pidiendo = fetch('/buscar.json').then(function (r) { return r.json(); }).then(function (l) {
      datos = l.map(function (p) { p.b = limpiar(p.n + ' ' + p.g + ' ' + p.u.replace(/[-/_]/g, ' ')); p.c = limpiar(p.n); return p; });
      return datos;
    }).catch(function () { pidiendo = null; return null; });
    return pidiendo;
  };
  var pintar = function () {
    var q = limpiar(input.value);
    lista.innerHTML = '';
    actual = -1;
    if (!q || !datos) { lista.hidden = true; input.setAttribute('aria-expanded', 'false'); return; }
    var palabras = q.split(' ');
    vistos = datos.filter(function (p) { return palabras.every(function (w) { return p.b.indexOf(w) >= 0; }); })
      .sort(function (a, b) { return (b.c.indexOf(q) === 0) - (a.c.indexOf(q) === 0) || a.n.length - b.n.length; })
      .slice(0, 8);
    if (!vistos.length) {
      var li = document.createElement('li');
      li.className = 'pn-sin';
      li.innerHTML = 'No lo encuentro. <a href="/contacto/">Pregúntanos</a> y te asesoramos.';
      lista.appendChild(li);
    }
    vistos.forEach(function (p, i) {
      var li = document.createElement('li');
      li.setAttribute('role', 'option');
      li.id = 'pn-r' + i;
      var a = document.createElement('a');
      a.href = p.u;
      a.textContent = p.n;
      if (p.g) { var s = document.createElement('span'); s.textContent = p.g; a.appendChild(s); }
      li.appendChild(a);
      lista.appendChild(li);
    });
    lista.hidden = false;
    input.setAttribute('aria-expanded', 'true');
  };
  var marcar = function (i) {
    var items = lista.querySelectorAll('[role=option]');
    if (!items.length) return;
    actual = (i + items.length) % items.length;
    items.forEach(function (li, k) { li.classList.toggle('activo', k === actual); li.setAttribute('aria-selected', k === actual ? 'true' : 'false'); });
    input.setAttribute('aria-activedescendant', 'pn-r' + actual);
  };
  input.addEventListener('focus', cargar);
  input.addEventListener('input', function () { var c = cargar(); if (c) c.then(pintar); else pintar(); });
  input.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); marcar(actual + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); marcar(actual - 1); }
    else if (e.key === 'Escape') { lista.hidden = true; }
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var p = vistos[actual >= 0 ? actual : 0];
    if (p) location.href = p.u;
  });
  document.addEventListener('click', function (e) { if (!form.contains(e.target)) lista.hidden = true; });
})();
