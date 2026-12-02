// Fase 2: los enlaces del contenido que en la web nueva no llevan a ninguna página
// (informes/validador.json) se preguntan a la web viva, uno a uno y despacio:
// - si WordPress los redirige (mayúsculas, /electricista/urgente-valencia/, «adivinanzas»…),
//   se copia la misma redirección (301) en netlify.toml, al destino final;
// - si dan 404 también en vivo, son fallos del original y se anotan en
//   src/data/fallos-original.json (enlaces_a_paginas_que_no_existen).
// No arregla nada: copia lo que hace hoy la web viva. Informe: informes/redirecciones-comprobadas.json.
import fs from 'node:fs';

const DOMINIO = 'https://www.valenciaservicios.com';
const MARCA = '# --- Enlaces del contenido que solo funcionaban porque WordPress redirige (generado) ---';
const pausa = (ms) => new Promise((r) => setTimeout(r, ms));
const validador = JSON.parse(fs.readFileSync('informes/validador.json', 'utf8'));
const rutas = [...new Set(validador.fallos.map((f) => f.match(/^enlace a una página que no existe: (\S+)/)?.[1]).filter(Boolean))];
const previas = fs.existsSync('informes/redirecciones-comprobadas.json') ? JSON.parse(fs.readFileSync('informes/redirecciones-comprobadas.json', 'utf8')) : {};

async function pedir(url) {
  for (let i = 1; i <= 3; i++) {
    try { return await fetch(url, { method: 'GET', redirect: 'manual', headers: { 'user-agent': 'Mozilla/5.0 (migracion)' } }); }
    catch { await pausa(1500 * i); }
  }
  return null;
}
// Sigue la cadena de redirecciones hasta una respuesta final (máximo 6 saltos)
async function destino(ruta) {
  let url = DOMINIO + ruta; const saltos = [];
  for (let i = 0; i < 6; i++) {
    const r = await pedir(url);
    if (!r) return { estado: 0, saltos };
    if (r.status >= 300 && r.status < 400 && r.headers.get('location')) {
      const sig = new URL(r.headers.get('location'), url);
      saltos.push({ estado: r.status, a: sig.pathname });
      if (!/(^|\.)valenciaservicios\.com$/.test(sig.hostname)) return { estado: r.status, externo: sig.href, saltos };
      url = sig.href; await pausa(300); continue;
    }
    return { estado: r.status, final: new URL(url).pathname, saltos };
  }
  return { estado: 'bucle', saltos };
}

const resultado = { ...previas };
for (const ruta of rutas) {
  if (resultado[ruta]) continue;
  resultado[ruta] = await destino(ruta);
  await pausa(400);
}
fs.writeFileSync('informes/redirecciones-comprobadas.json', JSON.stringify(resultado, null, 1));

// WordPress no distingue mayúsculas: /instalacion/aire-acondicionado-ALZIRA/ enseña (200) la
// página de /instalacion/aire-acondicionado-alzira/. Netlify sí las distingue, así que esas
// direcciones van con 301 a la página en minúsculas (la misma que enseñaba WordPress).
// (con la lista real de dist/: Windows no distingue mayúsculas en los nombres de fichero)
const rutasDist = new Set();
const recorrer = (d, ruta) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { if (e.isDirectory()) recorrer(`${d}/${e.name}`, `${ruta}${e.name}/`); else if (e.name === 'index.html') rutasDist.add(ruta); } };
recorrer('dist', '/');
const publicada = (r) => { try { return rutasDist.has(decodeURI(r)); } catch { return rutasDist.has(r); } };
for (const r of Object.values(resultado)) {
  if (r.estado !== 200 || !r.final) continue;
  const conBarra = r.final.endsWith('/') ? r.final : r.final + '/';
  if (!publicada(r.final) && publicada(conBarra.toLowerCase())) { r.final = conBarra.toLowerCase(); r.mayusculas = true; }
}
// netlify.toml: todo lo que hay tras la marca se rehace con las redirecciones comprobadas
const reglas = Object.entries(resultado)
  .filter(([de, r]) => r.estado === 200 && (r.saltos.length || r.mayusculas) && r.final !== de && publicada(r.final))
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([de, r]) => `[[redirects]]\n  from = "${de}"\n  to = "${r.final}"\n  status = 301\n`);
const toml = fs.readFileSync('netlify.toml', 'utf8');
const i = toml.indexOf(MARCA);
if (i < 0) { console.error('netlify.toml sin la marca de la sección generada'); process.exit(1); }
fs.writeFileSync('netlify.toml', toml.slice(0, i) + MARCA + '\n' + reglas.join(''));

// Los que dan 404 también en vivo: fallos del original
const no = Object.entries(resultado).filter(([, r]) => r.estado === 404).map(([de]) => de).sort();
const fo = JSON.parse(fs.readFileSync('src/data/fallos-original.json', 'utf8'));
fo.enlaces_a_paginas_que_no_existen.destinos = [...new Set([...(fo.enlaces_a_paginas_que_no_existen.destinos ?? []), ...no])].sort();
fs.writeFileSync('src/data/fallos-original.json', JSON.stringify(fo, null, 1) + '\n');

const raros = Object.entries(resultado).filter(([, r]) => r.estado !== 404 && !(r.estado === 200 && r.saltos.length));
console.log(`Enlaces preguntados a la web viva: ${Object.keys(resultado).length} · redirigen: ${reglas.length} · 404 también en vivo: ${no.length} · otros: ${raros.length}`);
raros.slice(0, 10).forEach(([de, r]) => console.log(`  ${de}: ${JSON.stringify(r)}`));
