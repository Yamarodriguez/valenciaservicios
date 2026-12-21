// C1: la secuencia de H1/H2/H3 de cada página en dist/ contra estructura-viva.json.
// Avanza con un puntero (hay títulos repetidos). Regla del H1 (D7): sin H1 en
// Elementor, el H1 es el título de la página.
import fs from 'node:fs';
import path from 'node:path';
import { rediseñadas, fusionadas, titulosCambiados, titulosDeCodigo, titulosQuitados } from './erratas.mjs';
let rehechas = 0;

const viva = JSON.parse(fs.readFileSync('estructura-viva.json', 'utf8'));
const limpia = (s) =>
  s.replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '').replace(/&nbsp;|&#160;/g, ' ').replace(/&amp;/g, '&').replace(/&#39;|&#x27;|&#039;/g, "'")
    .replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();

const diferencias = [];
let comparadas = 0;
for (const p of Object.values(viva)) {
  const ruta = new URL(p.url).pathname.replace(/^\/|\/$/g, '');
  if (fusionadas.has(ruta)) continue; // juntada en otra con una 301 (cambios-aprobados.json → paginas_fusionadas)
  if (rediseñadas.has(ruta)) { rehechas++; continue; } // rehecha a petición de Yama (cambios-aprobados.json → paginas_rediseñadas)
  const f = path.join('dist', ruta, 'index.html');
  if (!fs.existsSync(f)) { diferencias.push(`${p.url}: no existe en dist`); continue; }
  const html = fs.readFileSync(f, 'utf8');
  const nuevos = [...html.matchAll(/<(h[1-3])\b[^>]*>([\s\S]*?)<\/\1>/g)].map((m) => [m[1], limpia(m[2])]);
  // Títulos cambiados a petición de Yama (cambios-aprobados.json → cambiar_titulos): se espera el nuevo
  const tc = Object.fromEntries(Object.entries(titulosCambiados(ruta)).map(([de, a]) => [limpia(de), limpia(a)]));
  // Títulos quitados con el código que tenían debajo (quitar_codigos): uno por código
  const fuera = titulosDeCodigo(ruta);
  const quitados = titulosQuitados(ruta);
  const quedan = p.headings.filter((h) => { const i = fuera.indexOf(h.text); if (i >= 0) fuera.splice(i, 1); return i < 0; }).filter((h) => !quitados.some((q) => limpia(h.text).startsWith(q)));
  let originales = quedan.filter((h) => /^h[1-3]$/.test(h.tag)).map((h) => [h.tag, tc[limpia(h.text)] ?? limpia(h.text)]);
  if (!originales.some(([t]) => t === 'h1')) originales = [['h1', limpia(p.title)], ...originales];
  comparadas++;
  let k = 0;
  for (const [tag, texto] of originales) {
    while (k < nuevos.length && !(nuevos[k][0] === tag && nuevos[k][1] === texto)) k++;
    if (k >= nuevos.length) { diferencias.push(`${p.url}: falta ${tag} «${texto}»`); break; }
    k++;
  }
}
fs.mkdirSync('informes', { recursive: true });
fs.writeFileSync('informes/encabezados.json', JSON.stringify({ comparadas, diferencias }, null, 1));
console.log(`Encabezados: ${comparadas} páginas comparadas, ${diferencias.length} diferencias${rehechas ? ` (${rehechas} rehecha a petición de Yama, sin comparar)` : ''}`);
diferencias.slice(0, 15).forEach((x) => console.log('  ' + x));
process.exit(diferencias.length ? 1 : 0);
