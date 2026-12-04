// SEO: título y descripción de cada página nueva iguales a los de la web viva
// (o a los nuevos aprobados en src/data/seo-aprobado.json)
// (src/data/seo.json, sacado de referencia/; para las 17 con error 500, los de
// Yoast), etiquetas para compartir presentes y todas las URL en sitemap.xml.
import fs from 'node:fs';
import path from 'node:path';
import { fusionadas } from './erratas.mjs';

const decode = (s = '') => s
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
  .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
const titulo = (h) => decode((h.match(/<title>([^<]*)<\/title>/i) || [])[1]);
const descripcion = (h) => decode((h.match(/<meta name="description" content="([^"]*)"/i) || [])[1]);

const seo = JSON.parse(fs.readFileSync('src/data/seo.json', 'utf8'));
// Títulos y descripciones nuevos aprobados por Yama (parte B, 18-11-2026): se comparan con esos
const aprobado = JSON.parse(fs.readFileSync('src/data/seo-aprobado.json', 'utf8')).paginas;
// Las 3 páginas que la web viva redirige (pintor-elche…) no se publican: van con 301
const paginas = fs.readdirSync('src/content/pages').map((f) => JSON.parse(fs.readFileSync(path.join('src/content/pages', f), 'utf8'))).filter((p) => !p.redirige_a && !fusionadas.has(new URL(p.url).pathname.replace(/^\/|\/$/g, ''))); // ni las juntadas en otra (cambios-aprobados.json → paginas_fusionadas)
const dif = [];
let comparadas = 0;
let rellenadas = 0;
for (const p of paginas) {
  const ruta = new URL(p.url).pathname.replace(/^\/|\/$/g, '');
  const nueva = path.join('dist', ruta, 'index.html');
  if (!fs.existsSync(nueva)) { dif.push(`${p.url}: falta en dist`); continue; }
  const s = aprobado[p.slug] ? { ...seo[p.slug], ...aprobado[p.slug] } : seo[p.slug];
  if (!s) { dif.push(`${p.url}: sin datos en seo.json`); continue; }
  comparadas++;
  const b = fs.readFileSync(nueva, 'utf8');
  if (s.titulo !== titulo(b)) dif.push(`${p.url}: título «${titulo(b)}» (original «${s.titulo}»)`);
  // Fase 4: donde el original no tenía descripción, la web nueva la saca del texto de la
  // página (src/lib/seo.ts). Ahí solo se exige que haya una; donde sí la tenía, la misma.
  if (!s.descripcion) { if (descripcion(b)) rellenadas++; else dif.push(`${p.url}: sin descripción`); }
  else if (s.descripcion !== descripcion(b)) dif.push(`${p.url}: descripción distinta`);
  for (const t of ['og:title', 'og:url', 'og:type', 'og:image']) if (!b.includes(`property="${t}"`)) dif.push(`${p.url}: falta ${t}`);
}
const sinIndexar = new Set(JSON.parse(fs.readFileSync('src/data/cambios-aprobados.json', 'utf8')).paginas_sin_indexar?.paginas ?? []);
const mapa = fs.readFileSync('dist/sitemap.xml', 'utf8');
const enMapa = new Set([...mapa.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
for (const p of paginas) {
  const debe = !p.legal && !sinIndexar.has(p.slug) && p.tipo !== 'archivo'; // las páginas siguientes de los listados (/instalacion/page/2/) no estaban en el mapa de Yoast // legales (noindex en el original) y las aprobadas sin indexar no van al mapa
  if (debe && !enMapa.has(p.url)) dif.push(`${p.url}: no está en sitemap.xml`);
  if (!debe && enMapa.has(p.url)) dif.push(`${p.url}: está en sitemap.xml y lleva noindex`);
}
fs.mkdirSync('informes', { recursive: true });
fs.writeFileSync('informes/seo.json', JSON.stringify({ comparadas, rellenadas, enMapa: enMapa.size, diferencias: dif }, null, 1));
console.log(`SEO: ${comparadas} páginas comparadas (${rellenadas} descripciones sacadas del texto), ${enMapa.size} en el mapa, ${dif.length} diferencias`);
dif.slice(0, 12).forEach((x) => console.log('  ' + x));
process.exit(dif.length ? 1 : 0);
