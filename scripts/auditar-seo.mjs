// npm run auditar (Fase 4): compila aparte, en dist-auditoria/, una copia de la web con el
// interruptor de Google ENCENDIDO (AUDITORIA_INDEXAR=1; site.json no se toca y esa copia no
// se sube) y la revisa como la vería Google el día del lanzamiento. Cuenta como fallo:
// - página indexable sin título, descripción, canónica u og:image, o con más de un H1;
// - página indexable a la que no llega ningún enlace de otra página;
// - datos estructurados rotos o sin Organization, WebSite, WebPage y BreadcrumbList;
// - robots.txt sin el mapa; páginas del mapa que no existen o llevan noindex;
// - páginas del mapa que no están en llms.txt o están sin descripción.
// Avisa (no es fallo) de títulos y descripciones repetidos, páginas sin H1 y descripciones largas.
// Resultado: informes/auditoria-seo.json. Si se pasa --sin-compilar, usa la copia que ya hay.
import fs from 'node:fs';
import path from 'node:path';

const SALIDA = 'dist-auditoria';
const site = JSON.parse(fs.readFileSync('src/data/site.json', 'utf8'));
const D = `https://${site.dominio}`;

if (!process.argv.includes('--sin-compilar')) {
  process.env.AUDITORIA_INDEXAR = '1';
  const { build } = await import('astro');
  await build({ outDir: `./${SALIDA}`, logLevel: 'warn' });
}

const decode = (s = '') => s
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
  .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
const meta = (h, re) => decode((h.match(re) || [])[1] || '');

// Redirecciones de netlify.toml: un enlace a /ELECTRICISTA-VALENCIA/ llega a /electricista-valencia/
const toml = fs.readFileSync('netlify.toml', 'utf8');
const redir = new Map([...toml.matchAll(/from = "(\/[^"*]*)"\s*\n\s*to = "([^"]+)"/g)].map((m) => [m[1], m[2].replace(/^https?:\/\/[^/]+/, '')]));
const normal = (u) => {
  let r = u.replace(/^https?:\/\/(www\.)?valenciaservicios\.com/i, '').split(/[?#]/)[0];
  try { r = decodeURI(r); } catch {}
  if (!r.startsWith('/')) return null;
  if (!/\.\w{2,4}$/.test(r) && !r.endsWith('/')) r += '/';
  for (let i = 0; i < 3 && redir.has(r); i++) r = redir.get(r);
  if (!/\.\w{2,4}$/.test(r) && !r.endsWith('/')) r += '/';
  return r;
};

const ficheros = [];
const recorrer = (dir) => { for (const e of fs.readdirSync(dir, { withFileTypes: true })) { const p = path.join(dir, e.name); if (e.isDirectory()) recorrer(p); else if (e.name === 'index.html') ficheros.push(p); } };
recorrer(SALIDA);

const paginas = new Map();
const entrantes = new Map();
for (const f of ficheros) {
  const url = '/' + path.relative(SALIDA, path.dirname(f)).split(path.sep).join('/') + '/';
  const ruta = url === '//' ? '/' : url;
  const h = fs.readFileSync(f, 'utf8');
  const cabeza = h.split('</head>')[0];
  const cuerpo = h.slice(cabeza.length);
  const tipos = [];
  let jsonRoto = false;
  for (const m of cabeza.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { const j = JSON.parse(m[1]); for (const n of j['@graph'] ?? [j]) tipos.push(...[].concat(n['@type'])); } catch { jsonRoto = true; }
  }
  paginas.set(ruta, {
    titulo: meta(cabeza, /<title>([^<]*)<\/title>/),
    descripcion: meta(cabeza, /<meta name="description" content="([^"]*)"/),
    canonica: meta(cabeza, /<link rel="canonical" href="([^"]*)"/),
    ogImagen: meta(cabeza, /<meta property="og:image" content="([^"]*)"/),
    noindex: /<meta name="robots" content="noindex/.test(cabeza),
    h1: (cuerpo.match(/<h1\b/gi) || []).length,
    tipos, jsonRoto,
  });
  for (const m of cuerpo.matchAll(/<a\b[^>]*href="([^"]+)"/g)) {
    const destino = normal(decode(m[1]));
    if (!destino || destino === ruta) continue;
    if (!entrantes.has(destino)) entrantes.set(destino, new Set());
    entrantes.get(destino).add(ruta);
  }
}

const fallos = [];
const avisos = { titulos_repetidos: [], descripciones_repetidas: [], sin_h1: [], descripcion_larga: [] };
const indexables = [...paginas].filter(([, p]) => !p.noindex);
const repetidos = (campo) => {
  const m = new Map();
  for (const [r, p] of indexables) if (p[campo]) m.set(p[campo], [...(m.get(p[campo]) ?? []), r]);
  return [...m].filter(([, l]) => l.length > 1).map(([valor, urls]) => ({ valor, urls }));
};
for (const [r, p] of indexables) {
  if (!p.titulo) fallos.push(`${r}: sin título`);
  if (!p.descripcion) fallos.push(`${r}: sin descripción`);
  if (!p.canonica) fallos.push(`${r}: sin canónica`);
  else if (p.canonica !== D + encodeURI(r) && p.canonica !== D + r) fallos.push(`${r}: canónica a otra página (${p.canonica})`);
  if (!p.ogImagen) fallos.push(`${r}: sin og:image`);
  if (p.h1 > 1) fallos.push(`${r}: ${p.h1} H1`);
  if (p.h1 === 0) avisos.sin_h1.push(r);
  if (p.descripcion.length > 160) avisos.descripcion_larga.push(r);
  if (p.jsonRoto) fallos.push(`${r}: datos estructurados con JSON roto`);
  for (const t of ['Organization', 'WebSite', 'WebPage']) if (!p.tipos.includes(t)) fallos.push(`${r}: faltan datos estructurados ${t}`);
  if (r !== '/' && !p.tipos.includes('BreadcrumbList')) fallos.push(`${r}: faltan las migas en los datos estructurados`);
  if (r !== '/' && !(entrantes.get(r)?.size)) fallos.push(`${r}: ninguna página enlaza aquí`);
}
avisos.titulos_repetidos = repetidos('titulo');
avisos.descripciones_repetidas = repetidos('descripcion');

const robots = fs.readFileSync(path.join(SALIDA, 'robots.txt'), 'utf8');
if (!robots.includes(`Sitemap: ${D}/sitemap.xml`)) fallos.push('robots.txt sin la línea del sitemap');
if (/^Disallow:\s*\/\s*$/m.test(robots)) fallos.push('robots.txt bloquea algo entero');
const mapa = [...fs.readFileSync(path.join(SALIDA, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).filter((u) => !u.includes('/img/'));
const llms = fs.readFileSync(path.join(SALIDA, 'llms.txt'), 'utf8');
const enLlms = new Map([...llms.matchAll(/^- \[[^\]]*\]\(([^)]+)\)(: .+)?$/gm)].map((m) => [m[1], !!m[2]]));
for (const u of mapa) {
  const r = normal(u);
  const p = paginas.get(r);
  if (!p) fallos.push(`sitemap: ${u} no existe`);
  else if (p.noindex) fallos.push(`sitemap: ${u} lleva noindex`);
  if (!enLlms.has(u)) fallos.push(`llms.txt: falta ${u}`);
  else if (!enLlms.get(u)) fallos.push(`llms.txt: ${u} sin descripción`);
}

const tipos = {};
for (const [, p] of indexables) for (const t of new Set(p.tipos)) tipos[t] = (tipos[t] ?? 0) + 1;
const resumen = {
  fecha: new Date().toISOString().slice(0, 10),
  paginas: paginas.size, indexables: indexables.length, en_el_mapa: mapa.length, en_llms: enLlms.size,
  datos_estructurados: tipos,
  fallos: fallos.length,
  avisos: Object.fromEntries(Object.entries(avisos).map(([k, v]) => [k, v.length])),
};
fs.mkdirSync('informes', { recursive: true });
fs.writeFileSync('informes/auditoria-seo.json', JSON.stringify({ resumen, fallos, avisos }, null, 1));
console.log(`Auditoría SEO (copia con el interruptor encendido, en ${SALIDA}/): ${paginas.size} páginas, ${indexables.length} indexables, ${mapa.length} en el mapa, ${enLlms.size} en llms.txt`);
console.log(`Datos estructurados: ${Object.entries(tipos).map(([t, n]) => `${t} ${n}`).join(' · ')}`);
console.log(`Avisos: ${Object.entries(resumen.avisos).map(([k, n]) => `${k} ${n}`).join(' · ')}`);
console.log(`${fallos.length} fallos`);
fallos.slice(0, 15).forEach((x) => console.log('  ' + x));
process.exit(fallos.length ? 1 : 0);
