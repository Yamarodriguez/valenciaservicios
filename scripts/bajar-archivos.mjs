// Fase 2 (01-12-2026): 6 URL de páginas publicadas (/instalacion/, /electricista/,
// /reformas/, /presupuesto/, /servicios-electricos/ e /interruptores-electricos/)
// no enseñan la página en la web viva, sino el listado de entradas de la categoría del
// mismo nombre (WordPress quita «/category/» de las direcciones). Este script baja
// las páginas siguientes de esos listados (/instalacion/page/2/…) a referencia/,
// siguiendo el enlace «Entradas anteriores», despacio y sin sobrescribir lo ya bajado.
import fs from 'node:fs';
import path from 'node:path';

const DOMINIO = 'https://www.valenciaservicios.com';
const pausa = (ms) => new Promise((r) => setTimeout(r, ms));
const esArchivo = (h) => /<body[^>]*class="[^"]*\barchive\b/.test(h);
const slugDe = (url) => new URL(url).pathname.replace(/^\/|\/$/g, '').replace(/\//g, '__') || 'index';

async function bajar(url) {
  for (let intento = 1; intento <= 4; intento++) {
    try {
      const r = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 (migracion)' } });
      const t = await r.text();
      if (r.ok && t.length >= 5000) return t;
    } catch {}
    await pausa(1500 * intento);
  }
  return null;
}

const archivos = fs.readdirSync('referencia').filter((f) => /^[^_]+\.html$/.test(f) && esArchivo(fs.readFileSync(path.join('referencia', f), 'utf8')));
let bajadas = 0;
const fallos = [];
for (const f of archivos) {
  let html = fs.readFileSync(path.join('referencia', f), 'utf8');
  for (;;) {
    const sig = html.match(/class="alignright older-posts"><a href="([^"]+)"/)?.[1];
    if (!sig) break;
    const destino = path.join('referencia', slugDe(sig) + '.html');
    if (fs.existsSync(destino)) { html = fs.readFileSync(destino, 'utf8'); continue; }
    const t = await bajar(sig.startsWith('http') ? sig : DOMINIO + sig);
    if (!t) { fallos.push(sig); break; }
    fs.writeFileSync(destino, t);
    bajadas++;
    html = t;
    await pausa(400);
  }
}
console.log(`Listados de categoría: ${archivos.length} (${archivos.join(', ')}) · páginas siguientes bajadas: ${bajadas} · fallos: ${fallos.length}`);
fallos.forEach((u) => console.log('  ' + u));
process.exit(fallos.length ? 1 : 0);
