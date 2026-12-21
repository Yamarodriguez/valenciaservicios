// Cambios del original aprobados por Yama (src/data/fallos-original.json).
// Los comprobadores los aplican al original antes de comparar, para que un
// cambio pedido no cuente como fallo. De momento no hay ninguno aprobado.
import fs from 'node:fs';

export const fallos = JSON.parse(fs.readFileSync('src/data/fallos-original.json', 'utf8'));

// HTML del original con los cambios ya aplicados.
// Las fotos que ya no existen en el servidor no se pintan en la nueva (ver fotos_que_no_existen).
const fotosRotas = new Set((fallos.fotos_que_no_existen?.fotos ?? []).map((f) => f.split('/').pop()));
const nombre = (src) => decodeURI(src.split('?')[0].split('/').pop()).replace(/-\d+x\d+(?=\.\w+$)/, '');
export const aplicarErratas = (html) => html.replace(/<img\b[^>]*>/gi, (m) => (fotosRotas.has(nombre((m.match(/\ssrc="([^"]+)"/i) || [])[1] || '')) ? '' : m));

// Cambios aprobados por Yama (src/data/cambios-aprobados.json), aplicados al original
// para comparar: los botones rotos llevan a su nueva página y los textos quitados
// (código pegado por error) desaparecen también del original.
const CAMBIOS = JSON.parse(fs.readFileSync('src/data/cambios-aprobados.json', 'utf8'));
const rotos = Object.entries(CAMBIOS.enlaces_rotos?.cambios ?? {});
const quitados = CAMBIOS.quitar_textos?.bloques ?? [];
const escapar = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// Las páginas se nombran como sus ficheros de src/content/pages: /reformas/de-bano/ → reformas__de-bano
const fichero = (ruta) => ruta.replace(/\//g, '__') || 'index';
export const aplicarCambios = (html, ruta) => {
  const slug = fichero(ruta);
  let h = html;
  for (const [de, a] of rotos) h = h.split(`valenciaservicios.com${de}"`).join(`valenciaservicios.com${a}"`);
  for (const [de, a] of Object.entries(CAMBIOS.enlaces_externos?.cambios ?? {})) h = h.split(`"${de}`).join(`"${a}`);
  for (const e of CAMBIOS.quitar_enlaces?.enlaces ?? []) h = h.replace(new RegExp(`<a\\b[^>]*href="(?:https?://[^/"]+)?${escapar(e)}"[^>]*>([\\s\\S]*?)</a>`, 'g'), '<span>$1</span>');
  for (const c of (CAMBIOS.cambiar_textos?.cambios ?? []).filter((x) => !x.paginas || x.paginas.includes(slug))) h = h.split(c.de).join(c.a);
  const titulos = CAMBIOS.cambiar_titulos?.paginas?.[slug];
  // (el título puede llevar etiquetas dentro, como <span> o <br>: se compara su texto)
  if (titulos) h = h.replace(/(<h[1-6]\b[^>]*>)([\s\S]*?)(<\/h[1-6]>)/g, (m, i, dentro, f) => {
    const t = dentro.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    return titulos[t] ? i + titulos[t] + f : m;
  });
  // (el menú no: arreglos_enlaces solo cambia los enlaces del contenido de la página)
  for (const g of (CAMBIOS.arreglos_enlaces?.grupos ?? []).filter((x) => x.paginas.includes(slug))) for (const [de, a] of Object.entries(g.enlaces ?? {})) {
    h = h.split(/(<nav\b[\s\S]*?<\/nav>)/).map((s, i) => (i % 2 ? s : s.split(`valenciaservicios.com${de}"`).join(`valenciaservicios.com${a}"`))).join('');
    // teléfonos y otros enlaces que no son páginas: la dirección entera (WordPress escribe el espacio como %20)
    if (!de.startsWith('/')) h = h.split(`href="${de.replace(/ /g, '%20')}"`).join(`href="${a}"`);
  }
  // fotos cambiadas por otra (cambiar_fotos)
  for (const f of (CAMBIOS.cambiar_fotos?.cambios ?? []).filter((x) => x.pagina === slug)) h = h.replace(/<img\b[^>]*>/gi, (m) => (nombre((m.match(/\ssrc="([^"]+)"/i) || [])[1] || '') === nombre(f.de) ? `<img src="${f.a}" alt="${f.alt}">` : m));
  // códigos de plugins a la vista (quitar_codigos), con el título que iba justo encima
  const deCodigo = CAMBIOS.quitar_codigos?.paginas?.[slug];
  if (deCodigo) {
    for (const t of new Set(deCodigo)) h = h.replace(new RegExp(`<(h[1-6]|p)\\b[^>]*>\\s*(?:<span\\b[^>]*>)?\\s*${escapar(t)}\\s*(?:</span>)?\\s*</\\1>(?=(?:\\s*</?(?:div|section)\\b[^>]*>)*\\s*(?:<(?:p|h[1-6])\\b[^>]*>)?\\s*\\[pt_view)`, 'g'), '');
    h = h.replace(/\[(?:pt_view|raptienda|rap|wpas_products|amazon)\b[^\]]*\]\u200b?/g, '');
  }
  // bloques quitados (quitar_bloques): títulos, fotos y textos (el párrafo y los que le siguen en el mismo bloque)
  for (const q of (CAMBIOS.quitar_bloques?.grupos ?? []).filter((g) => g.paginas.includes(slug)).flatMap((g) => g.bloques)) h = quitarDelOriginal(h, q);
  // párrafos quitados (quitar_textos con «vivo»): de su principio hasta el final del párrafo
  for (const q of quitados.filter((x) => x.pagina === slug && x.vivo)) h = h.replace(new RegExp(`${escapar(q.vivo)}[\\s\\S]*?</p>`, 'g'), '');
  for (const q of quitados.filter((x) => x.pagina === slug)) h = h.replace(new RegExp(`<h1>\\s*${escapar(q.empieza)}\\s*</h1>`, 'g'), '');
  return h;
};

const textoDe = (s) => s.replace(/<[^>]+>/g, '').replace(/&nbsp;|&#160;/g, ' ').replace(/\s+/g, ' ').trim();
const quitarDelOriginal = (h, q) => {
  if (q.tipo === 'image') return h.replace(/<img\b[^>]*>/gi, (m) => (nombre((m.match(/\ssrc="([^"]+)"/i) || [])[1] || '') === nombre(q.src) ? '' : m));
  if (q.tipo === 'heading') return h.replace(/<(h[1-6])\b[^>]*>([\s\S]*?)<\/\1>/g, (m, _t, d) => (textoDe(d).startsWith(q.empieza) ? '' : m));
  let desde = 0;
  if (q.despues) { const t = [...h.matchAll(/<(h[1-6])\b[^>]*>([\s\S]*?)<\/\1>/g)].find((m) => textoDe(m[2]) === q.despues); if (!t) return h; desde = t.index; }
  const re = /<p\b[^>]*>([\s\S]*?)<\/p>/g; re.lastIndex = desde; let m;
  while ((m = re.exec(h)) && !textoDe(m[1]).startsWith(q.empieza));
  if (!m) return h;
  let fin = m.index + m[0].length; const sig = /^\s*<(p|ul|ol)\b[^>]*>[\s\S]*?<\/\1>/;
  for (let s; (s = h.slice(fin).match(sig)); ) fin += s[0].length;
  return h.slice(0, m.index) + h.slice(fin);
};
// Títulos quitados (quitar_bloques): ruta → cómo empiezan.
export const titulosQuitados = (ruta) => (CAMBIOS.quitar_bloques?.grupos ?? []).filter((g) => g.paginas.includes(fichero(ruta))).flatMap((g) => g.bloques).filter((q) => q.tipo === 'heading').map((q) => q.empieza);

// Páginas que en el original tienen más de un H1 y se dejan así hasta que Yama decida.
// Títulos cambiados a petición de Yama (cambios-aprobados.json → cambiar_titulos): ruta → {viejo: nuevo}.
export const titulosCambiados = (ruta) => CAMBIOS.cambiar_titulos?.paginas?.[fichero(ruta)] ?? {};

// Títulos que iban encima de un código quitado (quitar_codigos): ruta → [títulos].
export const titulosDeCodigo = (ruta) => [...(CAMBIOS.quitar_codigos?.paginas?.[fichero(ruta)] ?? [])];

export const variosH1Permitidos = new Set(Object.keys(fallos.varios_h1?.paginas ?? {}));

// Páginas que dan error en la web viva: no hay HTML con el que comparar.
export const sinReferencia = new Set(fallos.paginas_con_error_500?.paginas ?? []);

// Páginas rehechas a petición de Yama (cambios-aprobados.json → paginas_rediseñadas), con su
// interruptor de diseno.json encendido: su contenido ya no se compara con la web viva (sí su
// título, descripción, dirección y datos para Google). Rutas sin barras: '' es la portada.
const DISENO = JSON.parse(fs.readFileSync('src/data/diseno.json', 'utf8'));
// Páginas juntadas en otra con una 301 (cambios-aprobados.json → paginas_fusionadas), con su
// interruptor encendido: no se publican, así que no se buscan en dist/. Rutas sin barras.
export const fusionadas = new Map((CAMBIOS.paginas_fusionadas?.grupos ?? []).filter((g) => DISENO[g.interruptor]).flatMap((g) => g.paginas.map((s) => [s, g.destino])));
export const rediseñadas = new Set((CAMBIOS.paginas_rediseñadas?.paginas ?? []).filter((p) => DISENO[p.interruptor]).map((p) => p.ruta));

// Zona de contenido de una página de la web viva (valenciaservicios, Fase 2): sin cabecera,
// menú, pie ni plantillas repetidas.
// - Elementor: el bloque data-elementor-type="wp-post|wp-page" de la propia página;
// - sin Elementor: <article class="single-page-article">;
// - listado de categoría: las entradas y el enlace a la página siguiente.
// Si no se reconoce ninguna, la página entera.
const interior = (html, desde) => {
  const re = /<(\/?)(div|section|article)\b[^>]*>/g; re.lastIndex = desde; let d = 1, m;
  while ((m = re.exec(html))) { if (m[0].endsWith('/>')) continue; d += m[1] ? -1 : 1; if (d === 0) return html.slice(desde, m.index); }
  return html.slice(desde);
};
export function zonaOriginal(html) {
  const el = html.match(/<div data-elementor-type="wp-(?:post|page)" data-elementor-id="\d+"[^>]*>/);
  if (el) return el[0] + interior(html, el.index + el[0].length) + '</div>';
  const art = html.match(/<article class="single-page-article[^"]*">/);
  if (art) return art[0] + interior(html, art.index + art[0].length) + '</article>';
  const ent = html.match(/<div id="blog-entries"[^>]*>/);
  if (ent) return ent[0] + interior(html, ent.index + ent[0].length) + '</div>' + (html.match(/<div class="infinite-scroll-nav clr">[\s\S]*?<\/div><\/div>/)?.[0] ?? '');
  const vacia = html.match(/<div class="page-content">[\s\S]*?<\/div><!-- \.page-content -->/);
  if (vacia) return vacia[0];
  return html;
}
// En la web nueva: el <main id="contenido">
export const zonaNueva = (html) => html.match(/<main id="contenido">[\s\S]*?<\/main>/)?.[0] || html;
