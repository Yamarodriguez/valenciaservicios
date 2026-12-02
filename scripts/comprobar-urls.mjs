// Fase 2: cada URL que Google conoce de la web vieja existe en dist/ o redirige (301) a una
// que existe. Sin servidor: mira los ficheros de dist/ y las reglas de netlify.toml.
// Fuentes: los mapas del sitio de Yoast (origen/vivo/page-sitemap.xml y post-sitemap.xml),
// las páginas de Search Console de 16 meses (origen/search-console/paginas.csv) y las
// redirecciones que ya hacía la web viva (informes/redirecciones-vivas.json).
// Las fotos (/wp-content/uploads/…) se comprueban contra /img/.
// Informe en informes/urls.json.
import fs from 'node:fs';
import path from 'node:path';

const site = JSON.parse(fs.readFileSync('src/data/site.json', 'utf8'));
const deDominio = (u) => { try { const x = new URL(u); return /(^|\.)valenciaservicios\.com$/.test(x.hostname) && !x.search && !x.hash ? x.pathname : null; } catch { return null; } };
const leer = (f) => (fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '');

const fuentes = {};
const anadir = (ruta, fuente) => { if (ruta) (fuentes[ruta] ??= new Set()).add(fuente); };
for (const f of ['page-sitemap.xml', 'post-sitemap.xml']) {
  const xml = leer(path.join('origen/vivo', f));
  if (!xml) { console.error(`Falta origen/vivo/${f}`); process.exit(1); }
  for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) anadir(deDominio(m[1].trim()), 'mapa');
}
const csv = leer('origen/search-console/paginas.csv');
if (!csv) { console.error('Falta origen/search-console/paginas.csv'); process.exit(1); }
for (const l of csv.trim().split(/\r?\n/).slice(1)) anadir(deDominio(l.split(',')[0]), 'search-console');
const vivas = fs.existsSync('informes/redirecciones-vivas.json') ? JSON.parse(leer('informes/redirecciones-vivas.json')) : {};
for (const de of Object.keys(vivas).filter((k) => k.startsWith('/'))) anadir(de, 'redireccion-viva');

// Reglas de netlify.toml (from → to), en orden: la primera que encaja manda, como en Netlify
const reglas = [...leer('netlify.toml').matchAll(/^\[\[redirects\]\]\s*\n\s*from = "([^"]+)"\s*\n\s*to = "([^"]+)"\s*\n\s*status = (\d+)/gm)]
  .filter((m) => m[1].startsWith('/')).map((m) => ({ de: m[1], a: m[2], status: +m[3] }));
const existe = (ruta) => {
  let r; try { r = decodeURI(ruta); } catch { r = ruta; }
  const f = path.join('dist', r);
  return /\.\w{2,5}$/.test(r) ? fs.existsSync(f) && fs.statSync(f).isFile() : fs.existsSync(path.join(f, 'index.html'));
};
const redirige = (ruta) => {
  for (const { de, a, status } of reglas) {
    if (de.endsWith('*')) { const base = de.slice(0, -1); if (ruta.startsWith(base)) return { a: a.replace(':splat', ruta.slice(base.length)), status }; }
    else if (de === ruta) return { a, status };
  }
  return null;
};

const fallos = []; const cuenta = { existen: 0, redirigen: 0, fotos: 0 };
for (const [ruta, de] of Object.entries(fuentes)) {
  const origen = [...de].join('+');
  if (existe(ruta)) {
    if (vivas[ruta]) fallos.push(`${ruta}: la web viva la redirige a ${vivas[ruta]}, pero en la nueva existe (la 301 no funcionaría sin force)`);
    else { cuenta.existen++; continue; }
  }
  const r = redirige(ruta);
  if (!r) { fallos.push(`${ruta} (${origen}): no existe ni redirige`); continue; }
  if (r.status !== 301) { fallos.push(`${ruta}: redirige con ${r.status} (debe ser 301)`); continue; }
  if (vivas[ruta] && r.a !== vivas[ruta]) { fallos.push(`${ruta}: redirige a ${r.a} y la web viva a ${vivas[ruta]}`); continue; }
  if (!existe(r.a)) { fallos.push(`${ruta}: redirige a ${r.a}, que no existe`); continue; }
  if (ruta.startsWith('/wp-content/uploads/')) cuenta.fotos++; else cuenta.redirigen++;
}
// Cada destino de netlify.toml existe (salvo los comodines)
for (const { de, a } of reglas) if (!a.includes(':splat') && !existe(a)) fallos.push(`netlify.toml: ${de} → ${a}, que no existe`);

const total = Object.keys(fuentes).length;
fs.mkdirSync('informes', { recursive: true });
fs.writeFileSync('informes/urls.json', JSON.stringify({ dominio: site.dominio, total, ...cuenta, reglas: reglas.length, fallos }, null, 1));
console.log(`URL conocidas por Google: ${total} · existen ${cuenta.existen} · redirigen ${cuenta.redirigen} · fotos ${cuenta.fotos} · ${fallos.length} fallos`);
fallos.slice(0, 15).forEach((x) => console.log('  ' + x));
process.exit(fallos.length ? 1 : 0);
