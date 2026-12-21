// Fase 1: saca del export de WordPress (Elementor) la estructura y el contenido
// de cada página. Repetible: si llega un export nuevo, se vuelve a ejecutar.
//   node scripts/extraer-xml.mjs [ficheros o carpetas…]   (por defecto: todos los .xml de origen/)
// Lee varios XML a la vez (WordPress exporta en trozos: páginas, medios, formularios…)
// y quita lo repetido por su ID de WordPress, quedándose con la versión modificada más tarde.
// Escribe:
//   src/content/pages/<slug>.json  (una por página, con bloques en orden)
//   estructura-viva.json           (secuencia de encabezados por página)
//   contenido-vivo.json            (bloques por página)
//   legales-vivos.json             (páginas sin Elementor: legales)
//   informes/extraccion.md         (resumen)
// Integra desde el principio lo que en contenedoresmaritimos se hizo después:
// HTML de los textos (negritas, listas, enlaces) y enlaces de titulares,
// imágenes y botones (settings.link.url).
import fs from 'node:fs';
import path from 'node:path';

const DOMINIO = /^https?:\/\/(www\.)?valenciaservicios.com/i;
const entradas = process.argv.slice(2).length ? process.argv.slice(2) : ['origen'];
const XMLS = [...new Set(entradas.flatMap((e) => (fs.statSync(e).isDirectory()
  ? fs.readdirSync(e).filter((f) => /\.xml$/i.test(f)).sort().map((f) => path.join(e, f))
  : [e])))];
if (!XMLS.length) { console.error(`No hay ningún .xml en ${entradas.join(', ')}`); process.exit(1); }

const cd = (s = '') => s.replace(/^<!\[CDATA\[/, '').replace(/\]\]>$/, '');
const tag = (s, t) => { const m = s.match(new RegExp(`<${t}>([\\s\\S]*?)</${t}>`)); return m ? cd(m[1]) : ''; };
const metas = (s) => {
  const o = {};
  for (const m of s.matchAll(/<wp:postmeta>\s*<wp:meta_key>([\s\S]*?)<\/wp:meta_key>\s*<wp:meta_value>([\s\S]*?)<\/wp:meta_value>/g)) o[cd(m[1])] = cd(m[2]);
  return o;
};
const ent = (s = '') => s.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;|&#8217;/g, '’').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const plano = (s = '') => ent(s.replace(/<br\s*\/?>/gi, ' ').replace(/<\/(p|li|h\d|div)>/gi, ' ').replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
// Fotos: /wp-content/uploads/... -> /img/... (D8, con 301 en la Fase 7)
const foto = (u = '') => u.replace(DOMINIO, '').replace(/^\/wp-content\/uploads\//, '/img/');
// Enlaces internos relativos; los externos tal cual
const enlace = (u = '') => { const r = u.trim(); if (!r) return undefined; return DOMINIO.test(r) ? (r.replace(DOMINIO, '') || '/') : r; };

// Todos los trozos juntos. Un mismo ID de WordPress en varios ficheros (exportado dos veces)
// cuenta una sola vez: se queda la versión con la fecha de modificación más reciente.
const porId = new Map(), menuPorId = {}, leidos = [];
let repetidos = 0;
for (const f of XMLS) {
  const xml = fs.readFileSync(f, 'utf8');
  const trozo = xml.split('<item>').slice(1).map((r) => r.slice(0, r.indexOf('</item>')));
  const tipos = {};
  for (const it of trozo) {
    const id = tag(it, 'wp:post_id'), tipo = tag(it, 'wp:post_type');
    tipos[tipo] = (tipos[tipo] || 0) + 1;
    const ya = porId.get(id);
    if (ya) { repetidos++; if (tag(it, 'wp:post_modified') <= tag(ya, 'wp:post_modified')) continue; }
    porId.set(id, it);
  }
  for (const m of xml.matchAll(/<wp:term><wp:term_id>(\d+)<\/wp:term_id><wp:term_taxonomy>nav_menu<\/wp:term_taxonomy><wp:term_slug><!\[CDATA\[([^\]]*)\]\]>/g)) menuPorId[m[1]] = m[2];
  leidos.push(`${path.basename(f)}: ${Object.entries(tipos).map(([k, v]) => `${k} ${v}`).join(' · ') || 'vacío'}`);
}
const items = [...porId.values()];
const adjuntos = {};
// El alt que pinta WordPress es el de la biblioteca de medios (_wp_attachment_image_alt),
// no el que guarda el bloque de Elementor (casi siempre vacío).
const altDe = {}, leyendaDe = {}, tituloDe = {};
for (const it of items) if (tag(it, 'wp:post_type') === 'attachment') {
  const id = tag(it, 'wp:post_id');
  adjuntos[id] = tag(it, 'wp:attachment_url');
  altDe[id] = ent(metas(it)._wp_attachment_image_alt || '');
  leyendaDe[id] = ent(tag(it, 'excerpt:encoded'));
  tituloDe[id] = ent(tag(it, 'title'));
}
const alt = (img = {}) => (img.id && altDe[img.id] !== undefined ? altDe[img.id] : ent(img.alt || ''));

// Cambios del original aprobados por Yama (src/data/cambios-aprobados.json): se aplican
// al contenido que se publica (src/content/pages). estructura-viva.json y
// contenido-vivo.json siguen siendo el original, para poder comparar.
const CAMBIOS = fs.existsSync('src/data/cambios-aprobados.json') ? JSON.parse(fs.readFileSync('src/data/cambios-aprobados.json', 'utf8')) : null;
// Códigos de plugins que se veían escritos en la página (quitar_codigos): se quitan, y con
// ellos el título que iba justo encima y se quedaría sin nada debajo.
const CODIGO = /\[(?:pt_view|raptienda|rap|wpas_products|amazon)\b[^\]]*\]\u200b?/g;
const sinCodigos = (slug, html) => (CAMBIOS?.quitar_codigos?.paginas?.[slug] ? html.replace(CODIGO, '') : html);
// Los listados de categoría (/reformas/…) llevan también las frases cambiadas (cambiar_textos) en sus resúmenes
const listadoCambiado = (slug, html) => (CAMBIOS?.cambiar_textos?.cambios ?? []).filter((c) => !c.paginas || c.paginas.includes(slug)).reduce((s, c) => s.split(c.de).join(c.a), sinCodigos(slug, html));
const quitarCodigos = (slug, lista) => {
  const titulos = CAMBIOS?.quitar_codigos?.paginas?.[slug];
  if (!titulos) return lista;
  const solo = (b) => { const t = (b.html || b.text || '').replace(/<[^>]+>/g, '').trim(); return t.startsWith('[') && !t.replace(CODIGO, '').trim(); };
  const ocultar = (b) => { b.oculto = true; b.vivo_html = ''; b.cambio = 'codigo_quitado'; };
  lista.forEach((b, i) => {
    if (b.no_vivo || b.oculto || !['heading', 'text', 'html', 'shortcode'].includes(b.type) || !solo(b)) return;
    const antes = lista.slice(0, i).reverse().find((x) => !x.no_vivo && x.type !== 'image');
    ocultar(b);
    if (antes?.type === 'heading' && titulos.includes(antes.text)) ocultar(antes);
  });
  return lista;
};
const aplicarCambios = (slug, lista) => {
  if (!CAMBIOS) return lista;
  const rotos = CAMBIOS.enlaces_rotos?.cambios ?? {};
  const porTexto = CAMBIOS.botones_sin_destino?.por_texto ?? {};
  const quitar = (CAMBIOS.quitar_textos?.bloques ?? []).filter((q) => q.pagina === slug);
  // Frases cambiadas (cambiar_textos): la frase exacta, en el texto y en el HTML del bloque
  const frases = (CAMBIOS.cambiar_textos?.cambios ?? []).filter((c) => !c.paginas || c.paginas.includes(slug));
  const cambiar = (t) => frases.reduce((s, c) => s.split(c.de).join(c.a), t);
  // Títulos cambiados (cambiar_titulos): el texto exacto del título de esta página → el nuevo
  const titulos = CAMBIOS.cambiar_titulos?.paginas?.[slug] ?? {};
  // Solo el enlace exacto (con la comilla de cierre): «/arquitectos» no debe cambiar «/arquitectos-famosos/»
  // Enlaces a otras webs (WhatsApp sin el 34): se cambia el principio de la dirección
  const externos = Object.entries(CAMBIOS.enlaces_externos?.cambios ?? {});
  const enHtml = (h = '') => externos.reduce((t, [de, a]) => t.split(`"${de}`).join(`"${a}`), Object.entries(rotos).reduce((t, [de, a]) => t.split(`valenciaservicios.com${de}"`).join(`valenciaservicios.com${a}"`), h));
  // Enlaces y botones arreglados en un grupo de páginas (arreglos_enlaces)
  const arreglos = (CAMBIOS.arreglos_enlaces?.grupos ?? []).filter((g) => g.paginas.includes(slug));
  const nuevas = (CAMBIOS.cambiar_fotos?.cambios ?? []).filter((f) => f.pagina === slug);
  return quitarBloques(slug, quitarCodigos(slug, lista.map((b0) => {
    const b = structuredClone(b0);
    // Fotos cambiadas por otra (cambiar_fotos)
    const nueva = b.type === 'image' && nuevas.find((f) => f.de === b.src);
    if (nueva) { b.src = nueva.a; b.alt = nueva.alt; b.cambio = 'foto_cambiada'; }
    for (const g of arreglos) {
      if (b.href && g.enlaces?.[b.href]) { b.href_original = b.href; b.href = g.enlaces[b.href]; b.cambio = 'enlace_arreglado'; }
      if (b.type === 'button' && !b.href && g.botones?.[b.text]) { b.href = g.botones[b.text]; b.cambio = 'boton_sin_destino'; }
      if (b.type === 'heading' && g.emergente && b.text === g.emergente.codigo) { b.text = g.emergente.texto; b.href = g.emergente.href; delete b.html; delete b.vivo_html; b.cambio = 'emergente'; }
    }
    if (b.href && rotos[b.href]) { b.href_original = b.href; b.href = rotos[b.href]; b.cambio = 'enlace_roto'; }
    const ext = b.href && externos.find(([de]) => b.href === de || b.href.startsWith(`${de}?`) || b.href.startsWith(`${de}/`));
    if (ext) { b.href_original = b.href; b.href = ext[1] + b.href.slice(ext[0].length); b.cambio = 'enlace_externo'; }
    if (b.type === 'button' && !b.href && porTexto[b.text]) { b.href = porTexto[b.text]; b.cambio = 'boton_sin_destino'; }
    if (b.html) b.html = cambiar(enHtml(b.html));
    if (b.items) b.items.forEach((it) => { it.html = cambiar(enHtml(it.html)); });
    if (b.type === 'heading' && !b.href && titulos[(b.text || '').trim()]) { b.text = titulos[b.text.trim()]; delete b.html; b.cambio = 'titulo_cambiado'; } // sin el HTML viejo (estilos en línea), que pintaría el título de antes
    if (b.text && cambiar(b.text) !== b.text) { b.text = cambiar(b.text); b.cambio = 'texto_cambiado'; }
    if (b.type === 'text' && quitar.some((q) => (b.text || '').startsWith(q.empieza))) { b.oculto = true; b.vivo_html = ''; b.cambio = 'texto_quitado'; }
    return b;
  })));
};
// Bloques enteros que se quitan (quitar_bloques): títulos y textos por cómo empiezan (un texto, si lleva
// «despues», solo el que va debajo de ese título) y fotos por su dirección.
const quitarBloques = (slug, lista) => {
  const reglas = (CAMBIOS?.quitar_bloques?.grupos ?? []).filter((g) => g.paginas.includes(slug)).flatMap((g) => g.bloques);
  if (!reglas.length) return lista;
  let titulo = '';
  for (const b of lista) {
    const t = (b.text || '').trim();
    const quita = reglas.some((q) => (q.tipo === 'image' ? b.type === 'image' && b.src === q.src
      : b.type === q.tipo && t.startsWith(q.empieza) && (!q.despues || titulo === q.despues)));
    if (b.type === 'heading') titulo = t;
    if (quita) { b.oculto = true; b.vivo_html = ''; b.cambio = 'bloque_quitado'; }
  }
  return lista;
};

// Tarjetas sin enlace (pedido por Yama el 20-11-2026: «arreglar en todas las páginas esto»):
// en la rejilla «Otros tipos de arquitectura y estilos» y en la de servicios, muchas tarjetas
// (título H3 + foto) no llevaban a ningún sitio en WordPress. Se enlazan, por su título, a la
// página de ese estilo o servicio, igual que las tarjetas que ya tenían enlace.
const tarjetas = CAMBIOS?.tarjetas_sin_enlace?.por_titulo ?? {};
const enlazarTarjetas = (slug, blocks, arbol) => {
  const walk = (n) => {
    if (n.t !== 'c') return;
    const hs = n.hijos ?? [];
    const h = hs.find((x) => x.wt === 'heading' && blocks[x.b]?.tag === 'h3');
    const im = hs.find((x) => x.wt === 'image');
    if (h && im && hs.length <= 3) {
      const bh = blocks[h.b], bi = blocks[im.b];
      const destino = tarjetas[(bh.text || '').trim()];
      if (destino && !bh.href && !bi.href) {
        bh.href = destino; bi.href = destino; bh.cambio = bi.cambio = 'tarjeta_sin_enlace';
      }
    }
    hs.forEach(walk);
  };
  arbol.forEach(walk);
  return blocks;
};

// La entrada de la piscina: el XML dice /empresa/reformas-valencia/de-piscina-valencia/,
// pero la web viva, el mapa del sitio y Google la tienen en /reformas/de-piscina-valencia/.
const URL_VIVA = {
  'https://www.valenciaservicios.com/empresa/reformas-valencia/de-piscina-valencia/': 'https://www.valenciaservicios.com/reformas/de-piscina-valencia/',
};

// Fase 2 (01-12-2026): esta web usa las secciones y columnas antiguas de Elementor
// (no contenedores). De la web viva (referencia/<slug>.html) se toman, por su data-id,
// las clases exactas de cada sección, columna y widget, el hueco entre columnas y
// lo que pintan los shortcodes (formularios emergentes, listas de Content Views,
// textos legales del plugin…): así la copia tiene la misma estructura que la viva.
// Lo que Elementor tiene guardado pero la web viva no pinta (barras laterales,
// titulares vacíos…) no se publica.
const referencia = (slug) => { const f = path.join('referencia', slug + '.html'); return fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : null; };
const elementosVivos = (html) => {
  const m = new Map();
  for (const x of html.matchAll(/<(section|div)\b[^>]*?class="([^"]*)"[^>]*?data-id="([0-9a-f]+)"[^>]*?data-element_type="([\w-]+)"[^>]*>/g)) {
    if (m.has(x[3])) continue; // el primero: el del contenido (no el de una plantilla repetida)
    const v = { cls: x[2].replace(/\s+/g, ' ').trim(), tipo: x[4], ini: x.index, fin: x.index + x[0].length };
    if (x[4] === 'section') v.gap = html.slice(v.fin, v.fin + 300).match(/<div class="elementor-container elementor-column-gap-([\w-]+)"/)?.[1];
    m.set(x[3], v);
  }
  return m;
};
// HTML interior de un elemento (desde su etiqueta de apertura hasta la de cierre que le corresponde)
const interiorDe = (html, desde) => {
  const re = /<(\/?)(div|section)\b[^>]*>/g; re.lastIndex = desde; let d = 1, m, ini = desde;
  while ((m = re.exec(html))) { if (m[0].endsWith('/>')) continue; d += m[1] ? -1 : 1; if (d === 0) return html.slice(ini, m.index); }
  return html.slice(ini);
};
// Lo que pinta la web viva dentro de un widget (sin su caja elementor-widget-container)
const pintadoVivo = (html, v) => {
  const dentro = interiorDe(html, v.fin).trim();
  const c = dentro.match(/^<div class="elementor-widget-container">/);
  return (c ? interiorDe(dentro, c[0].length) : dentro).trim();
};
// Listado de entradas de una categoría (OceanWP): las entradas y el enlace a la página siguiente
const listadoVivo = (html) => {
  if (!/<body[^>]*class="[^"]*\barchive\b/.test(html)) return undefined;
  const ini = html.match(/<div id="blog-entries"[^>]*>/);
  const entradas = ini ? html.slice(ini.index, ini.index + ini[0].length) + interiorDe(html, ini.index + ini[0].length) + '</div>' : '';
  const nav = html.match(/<div class="infinite-scroll-nav clr">[\s\S]*?<\/div><\/div>/)?.[0] ?? '';
  // Categoría sin entradas: «Actualemente no hay publicaciones en esta categoría.» (sic)
  const vacio = ini ? '' : (html.match(/<div class="page-content">[\s\S]*?<\/div><!-- \.page-content -->/)?.[0] ?? '');
  return (entradas + nav + vacio).trim();
};
const archivos = [];
// Páginas publicadas que la web viva redirige (301): no se publican, la 301 va en netlify.toml
const REDIRIGIDAS = fs.existsSync('informes/redirecciones-vivas.json') ? JSON.parse(fs.readFileSync('informes/redirecciones-vivas.json', 'utf8')) : {};
const SHORTCODE = /\[[a-z][\w-]*(?:\s[^\]]*)?\]/i;

const outDir = 'src/content/pages';
fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync('informes', { recursive: true });

const estructura = {}, contenido = {}, legales = {};
const resumen_otros = {};
const desconocidos = {}, fotos = new Set(), resumen = { paginas: 0, tipos: {}, bloques: {}, sinH1: [], variosH1: [], vacias: [] };

for (const it of items) {
  // Páginas y entradas del blog (las entradas tienen URL propia y visitas: se migran igual)
  const tipo = tag(it, 'wp:post_type');
  if (!['page', 'post'].includes(tipo) || tag(it, 'wp:status') !== 'publish') continue;
  resumen.tipos[tipo] = (resumen.tipos[tipo] || 0) + 1;
  const meta = metas(it);
  const slugWp = tag(it, 'wp:post_name');
  // URL que de verdad sirve la web (y conoce Google) cuando el XML dice otra
  const url = URL_VIVA[tag(it, 'link')] || tag(it, 'link');
  const ruta = url.replace(DOMINIO, '') || '/';
  const slug = ruta === '/' ? 'index' : ruta.replace(/^\/|\/$/g, '').replace(/\//g, '__');
  const title = ent(tag(it, 'title'));
  const base = {
    slug, slug_wp: slugWp, id: tag(it, 'wp:post_id'), tipo, title, url,
    ...(tipo === 'post' ? { categorias: [...it.matchAll(/<category domain="category" nicename="([^"]*)"><!\[CDATA\[([\s\S]*?)\]\]><\/category>/g)].map((m) => ({ slug: m[1], nombre: ent(m[2]) })) } : {}),
    meta_title_yoast: meta._yoast_wpseo_title || '', meta_description: ent(meta._yoast_wpseo_metadesc || ''),
    palabra_clave: meta._yoast_wpseo_focuskw || '',
    // Estos XML no traen los nombres de los menús (nav_menu): se agrupan por su número
    menu: menuPorId[meta.ocean_header_custom_menu] || (meta.ocean_header_custom_menu && meta.ocean_header_custom_menu !== '0' ? `menu-${meta.ocean_header_custom_menu}` : ''),
    logo: meta.ocean_custom_logo && adjuntos[meta.ocean_custom_logo] ? foto(adjuntos[meta.ocean_custom_logo]) : '',
    foto_destacada: meta._thumbnail_id && adjuntos[meta._thumbnail_id] ? foto(adjuntos[meta._thumbnail_id]) : '',
    fecha: tag(it, 'wp:post_date'), modificada: tag(it, 'wp:post_modified'),
    fecha_gmt: tag(it, 'wp:post_date_gmt'), modificada_gmt: tag(it, 'wp:post_modified_gmt'), // en hora UTC, para los datos estructurados
  };
  const otraDestacada = (CAMBIOS?.cambiar_fotos?.cambios ?? []).find((f) => f.pagina === slug && f.de === base.foto_destacada)?.destacada;
  if (otraDestacada) base.foto_destacada = otraDestacada;
  if (base.foto_destacada) fotos.add(base.foto_destacada);
  if (base.logo) fotos.add(base.logo);

  let arbol = [];
  try { arbol = JSON.parse(meta._elementor_data || '[]'); } catch { arbol = []; }
  if (REDIRIGIDAS[ruta]) {
    fs.writeFileSync(path.join(outDir, slug + '.json'), JSON.stringify({ ...base, redirige_a: REDIRIGIDAS[ruta], blocks: [] }, null, 1) + '\n');
    continue;
  }
  const vivoHtml = referencia(slug);
  // Plantilla de la web viva: 18 páginas (Argentina, Santa Fe, Moncada, Alfafar, Almàssera…) se
  // pintan sin la cabecera del tema (sin logo ni menú) y 14 de ellas también sin el pie.
  const plantilla = vivoHtml ? { ...(/id="site-header"/.test(vivoHtml) ? {} : { cabecera: false }), ...(/<footer[^>]*id="footer"/.test(vivoHtml) ? {} : { pie: false }) } : {};
  if (!arbol.length) {
    const html = tag(it, 'content:encoded');
    legales[slug] = { title, url, html };
    if (!plano(html)) resumen.vacias.push(ruta);
    // Páginas sin Elementor: lo que pinta WordPress (párrafos automáticos y shortcodes
    // de los textos legales) sale de la web viva; si no hay copia viva, del XML.
    const entry = vivoHtml?.match(/<article class="single-page-article[^"]*">\s*<div class="entry[^"]*">/);
    const html_vivo = entry ? interiorDe(vivoHtml, entry.index + entry[0].length).trim() : undefined;
    fs.writeFileSync(path.join(outDir, slug + '.json'), JSON.stringify({ ...base, ...plantilla, sin_elementor: true, h1_es_titulo: !/<h1\b/i.test(html_vivo ?? html), blocks: [], html, ...(html_vivo !== undefined ? { html_vivo } : {}) }, null, 1) + '\n');
    continue;
  }

  // Fase 3 («cópiala igual»): además de la lista de bloques, se guarda el árbol de
  // Elementor (contenedores y widgets con su id y sus clases exactas), para pintar
  // la copia con la misma estructura y los mismos estilos (post-<id>.css).
  const blocks = [], fondos = [];
  const add = (b, s) => { b.s = s; blocks.push(b); resumen.bloques[b.type] = (resumen.bloques[b.type] || 0) + 1; return blocks.length - 1; };
  const ocultos = (st) => ['desktop', 'tablet', 'mobile'].filter((d) => st[`hide_${d}`] === `hidden-${d}`).map((d) => `elementor-hidden-${d}`);
  const clasesContenedor = (e) => {
    const st = e.settings || {};
    const ancho = st.content_width || 'boxed'; // por defecto, encajado (también los interiores)
    const tipo = st.container_type === 'grid' ? 'e-grid' : 'e-flex';
    const extra = [st.css_classes].filter(Boolean);
    return [...extra, ...ocultos(st), ...(ancho === 'full' ? ['e-con-full', tipo] : [tipo, 'e-con-boxed']), 'e-con', e.isInner ? 'e-child' : 'e-parent'].join(' ');
  };
  // Clases completas de secciones y columnas (solo si no hay copia viva de la que tomarlas)
  const clasesSeccion = (e) => {
    const st = e.settings || {};
    return [`elementor-section ${e.isInner ? 'elementor-inner-section' : 'elementor-top-section'} elementor-element elementor-element-${e.id}`, st.css_classes, ...ocultos(st),
      `elementor-section-${st.layout === 'full_width' ? 'full_width' : 'boxed'}`, `elementor-section-height-${st.height || 'default'}`, 'elementor-section-height-default'].filter(Boolean).join(' ');
  };
  const clasesColumna = (e) => {
    const st = e.settings || {};
    return [`elementor-column elementor-col-${Math.round(st._column_size || 100)} ${e.isInner ? 'elementor-inner-column' : 'elementor-top-column'} elementor-element elementor-element-${e.id}`, st.css_classes, ...ocultos(st)].filter(Boolean).join(' ');
  };
  const clasesWidget = (e) => {
    const st = e.settings || {}; const t = e.widgetType; const c = [];
    if (st._css_classes) c.push(st._css_classes);
    if (st._element_width) c.push(`elementor-widget__width-${st._element_width}`);
    if (st._element_width_tablet) c.push(`elementor-widget-tablet__width-${st._element_width_tablet}`);
    if (st._element_width_mobile) c.push(`elementor-widget-mobile__width-${st._element_width_mobile}`);
    c.push(...ocultos(st));
    if (t === 'button' && st.align) c.push(`elementor-align-${st.align}`);
    if (t === 'divider') c.push(`elementor-widget-divider--view-${st.look || 'line'}`);
    if (t === 'eael-contact-form-7') { // clases de Essential Addons (alineación y ancho del botón)
      if (st.button_align_mobile) c.push(`eael-contact-form-7-button-align-${st.button_align_mobile}`);
      c.push(`eael-contact-form-7-button-align-${st.button_align || 'left'}`, `eael-contact-form-7-button-${st.button_width_type || 'custom'}`);
    }
    if (t === 'image-gallery') c.push(`gallery-spacing-${st.image_spacing || ''}`.replace(/-$/, ''));
    c.push('elementor-widget', `elementor-widget-${t}`);
    return c.join(' ');
  };
  const walk = (e, s) => {
    const st = e.settings || {};
    if (e.elType !== 'widget') {
      const bg = st.background_image?.url;
      if (bg) { fondos.push(foto(bg)); fotos.add(foto(bg)); }
      const hijos = (e.elements || []).map((h) => walk(h, s));
      // Secciones y columnas (Elementor antiguo): t 's' y 'k'; contenedores: 'c'
      if (e.elType === 'section') return { t: 's', id: e.id, cls: clasesSeccion(e), gap: st.gap || 'default', hijos };
      if (e.elType === 'column') return { t: 'k', id: e.id, cls: clasesColumna(e), hijos };
      return { t: 'c', id: e.id, cls: clasesContenedor(e), hijos };
    }
    const nodo = { t: 'w', id: e.id, wt: e.widgetType, cls: clasesWidget(e) };
    switch (e.widgetType) {
      case 'heading': {
        const html = st.title || '';
        nodo.tag = st.header_size || 'h2'; nodo.size = st.size || 'default';
        if (!plano(html)) break;
        const b = { type: 'heading', tag: nodo.tag, text: plano(html) };
        if (/<[a-z]/i.test(html)) b.html = html;
        const href = enlace(st.link?.url); if (href) b.href = href;
        nodo.b = add(b, s); break;
      }
      case 'text-editor': {
        const html = st.editor || '';
        if (!plano(html)) break;
        nodo.b = add({ type: 'text', text: plano(html), html }, s); break;
      }
      case 'image': {
        const u = st.image?.url; if (!u) break;
        const b = { type: 'image', src: foto(u), alt: alt(st.image), size: st.image_size || 'large', wpid: st.image.id || '' };
        fotos.add(b.src);
        if (st.link_to === 'custom') { const href = enlace(st.link?.url); if (href) b.href = href; }
        else if (st.link_to === 'file') b.href = foto(u);
        if (st.caption_source === 'custom' && st.caption) b.caption = st.caption;
        nodo.b = add(b, s); break;
      }
      case 'button': {
        const b = { type: 'button', text: plano(st.text || 'Click here'), size: st.size || 'sm' };
        const href = enlace(st.link?.url); if (href && href !== '#') b.href = href;
        nodo.b = add(b, s); break;
      }
      case 'toggle': case 'accordion': {
        const items = (st.tabs || []).map((t) => ({ title: plano(t.tab_title || ''), html: t.tab_content || '' }));
        nodo.tag = st.title_html_tag || 'div';
        if (items.length) nodo.b = add({ type: 'toggle', items }, s); break;
      }
      case 'google_maps': nodo.b = add({ type: 'map', address: st.address || '' }, s); break;
      case 'video': {
        const tipo = st.video_type || 'youtube';
        if (tipo === 'hosted') { // vídeo subido a la propia web (mp4): se copia como las fotos
          const u = foto(st.hosted_url?.url || ''); if (u) fotos.add(u);
          nodo.b = add({ type: 'video', proveedor: 'hosted', url: u }, s); break;
        }
        const u = st[`${tipo}_url`] || st.youtube_url || '';
        nodo.b = add({ type: 'video', proveedor: tipo, url: typeof u === 'string' ? u : '' }, s); break;
      }
      case 'image-gallery': {
        const imgs = (st.wp_gallery || []).map((g) => ({ src: foto(g.url), alt: alt(g), pie: leyendaDe[g.id] || '', wpid: g.id }));
        imgs.forEach((g) => fotos.add(g.src));
        nodo.cols = st.gallery_columns || '4'; nodo.size = st.thumbnail_size || 'thumbnail'; nodo.enlace = st.gallery_link || 'file';
        if (imgs.length) nodo.b = add({ type: 'gallery', images: imgs }, s); break;
      }
      case 'eael-contact-form-7': nodo.b = add({ type: 'contact_form', cf7: st.contact_form_list || '' }, s); break;
      case 'shortcode': nodo.b = add({ type: 'shortcode', code: st.shortcode || '' }, s); break;
      case 'contentviews_widget_list1': nodo.b = add({ type: 'lista_paginas', widget: e.widgetType }, s); break;
      case 'image-carousel': {
        const imgs = (st.carousel || []).filter((g) => g.url).map((g) => ({ src: foto(g.url), alt: alt(g) || leyendaDe[g.id] || tituloDe[g.id] || '', wpid: g.id })); // como Elementor: sin alt, la leyenda o el título
        imgs.forEach((g) => fotos.add(g.src));
        if (imgs.length) nodo.b = add({ type: 'carousel', images: imgs }, s); break;
      }
      case 'menu-anchor': nodo.ancla = st.anchor || ''; break;
      case 'html': nodo.b = add({ type: 'html', html: st.html || '' }, s); break;
      case 'sidebar': nodo.b = add({ type: 'sidebar', sidebar: st.sidebar || '' }, s); break;
      case 'spacer': // con altura 0 Elementor no lo pinta
        if (st.space && (st.space.size === 0 || st.space.size === '')) nodo.nada = true; break;
      case 'divider': break; // solo decoración: la pinta el árbol
      default:
        desconocidos[e.widgetType] = (desconocidos[e.widgetType] || 0) + 1;
        nodo.b = add({ type: 'desconocido', widget: e.widgetType }, s);
    }
    return nodo;
  };
  // Elementor no pinta un titular o texto vacío, una foto sin fichero ni un espaciador de altura 0: esos nodos se quitan
  const vacio = (n) => n.t === 'w' && ((['heading', 'image', 'text-editor', 'image-gallery'].includes(n.wt) && n.b === undefined) || n.nada);
  const podar = (n) => (n.t === 'c' ? { ...n, hijos: n.hijos.filter((h) => !vacio(h)).map(podar) } : n);
  // Con copia viva, lo que se pinta lo decide la web viva (más abajo); sin ella, se quitan los vacíos
  let elementor = vivoHtml ? arbol.map((e, i) => walk(e, i)) : arbol.map((e, i) => walk(e, i)).filter((n) => !vacio(n)).map(podar);
  // La URL enseña en vivo el listado de entradas de la categoría del mismo nombre (no la página):
  // se publica ese listado tal cual, y el contenido de Elementor se guarda sin pintar.
  const listado = vivoHtml ? listadoVivo(vivoHtml) : undefined;
  const archivo_html = listado === undefined ? undefined : listadoCambiado(slug, listado);
  if (archivo_html !== undefined) {
    archivos.push(slug);
    const pag = { ...base, ...plantilla, menu: '', archivo: true, h1_es_titulo: true, archivo_html, fondos: [], blocks, elementor: [], elementor_sin_pintar: elementor };
    fs.writeFileSync(path.join(outDir, slug + '.json'), JSON.stringify(pag, null, 1) + '\n');
    estructura[slug] = { title, url, headings: [] };
    contenido[slug] = { title, url, blocks: [] };
    resumen.paginas++;
    continue;
  }
  // Con la copia viva: solo lo que la web pinta, con sus clases exactas y lo que pintan sus shortcodes
  if (vivoHtml) {
    const vivos = elementosVivos(vivoHtml);
    const ajustar = (n) => {
      const v = vivos.get(n.id);
      if (!v) { if (n.b !== undefined) blocks[n.b].no_vivo = true; (n.hijos ?? []).forEach(function quitar(h) { if (h.b !== undefined) blocks[h.b].no_vivo = true; (h.hijos ?? []).forEach(quitar); }); return null; }
      n.clase = v.cls;
      if (v.gap) n.gap = v.gap;
      if (n.t === 'w' && n.b === undefined && ['heading', 'text-editor', 'image', 'image-gallery'].includes(n.wt)) {
        const pintado = pintadoVivo(vivoHtml, v);
        if (plano(pintado) || /<img\b/i.test(pintado)) n.b = add({ type: 'vivo', widget: n.wt, vivo_html: pintado }, -1);
      }
      if (n.t === 'w' && n.b !== undefined) {
        const b = blocks[n.b];
        const fuente = [b.text, b.html, b.code, ...(b.items ?? []).flatMap((x) => [x.title, x.html])].join(' ');
        // Fotos: el mismo fichero que sirve la web viva (el recorte elegido en Elementor, p. ej.
        // foto-240x300.jpg o una miniatura de elementor/thumbs/), si se bajó en la Fase 1
        if (b.type === 'image') {
          const vivo = pintadoVivo(vivoHtml, v).match(/<img\b[^>]*?\ssrc="([^"]+)"/)?.[1];
          const ruta = vivo && /\/wp-content\/uploads\//.test(vivo) ? foto(decodeURI(vivo.split('?')[0])) : '';
          if (ruta && ruta !== b.src && fs.existsSync(path.join('public', ruta))) { b.src_original = b.src; b.src = ruta; fotos.add(ruta); }
          // El texto alternativo que pinta la web viva (con recortes de Elementor, si la foto no tiene, pone su título)
          const altVivo = pintadoVivo(vivoHtml, v).match(/<img\b[^>]*?\salt="([^"]*)"/)?.[1];
          if (altVivo !== undefined && ent(altVivo) !== b.alt) { b.alt_original = b.alt; b.alt = ent(altVivo).replace(/&#0?38;/g, '&'); }
        }
        if (b.type === 'gallery') {
          const srcs = [...pintadoVivo(vivoHtml, v).matchAll(/<img\b[^>]*?\ssrc="([^"]+)"/g)].map((m) => m[1]);
          b.images.forEach((g, i) => {
            const r = srcs[i] && /\/wp-content\/uploads\//.test(srcs[i]) ? foto(decodeURI(srcs[i].split('?')[0])) : '';
            if (r && r !== g.src && fs.existsSync(path.join('public', r))) { g.src_original = g.src; g.src = r; fotos.add(r); }
          });
        }
        if (['shortcode', 'html', 'sidebar', 'desconocido', 'contact_form'].includes(b.type) || SHORTCODE.test(fuente)) b.vivo_html = pintadoVivo(vivoHtml, v);
      }
      if (n.hijos) n.hijos = n.hijos.map(ajustar).filter(Boolean);
      return n;
    };
    elementor = elementor.map(ajustar).filter(Boolean);
    if (!elementor.length) resumen.vacias.push(ruta + ' (sin nada de Elementor en vivo)');
  }

  const pintado = (b) => !b.no_vivo && b.vivo_html === undefined;
  const h1 = blocks.filter((b) => b.type === 'heading' && b.tag === 'h1' && pintado(b)).length;
  if (!h1) resumen.sinH1.push(ruta);
  if (h1 > 1) resumen.variosH1.push(ruta);
  // Caja «Resumen» del plugin de fichas (All In One Schema, tipo 11 = servicio):
  // en la web viva sale al final del contenido en 7 páginas de estudio por ciudad.
  let ficha;
  if (meta._bsf_post_type === '11' && meta._bsf_service_type) {
    ficha = { imagen: foto(meta._bsf_service_image || ''), tipo: ent(meta._bsf_service_type), proveedor: ent(meta._bsf_service_provider || ''), area: ent(meta._bsf_service_area || ''), descripcion: ent(meta._bsf_service_desc || '') };
    if (ficha.imagen) fotos.add(ficha.imagen);
  } else if (meta._bsf_post_type && meta._bsf_post_type !== '0') resumen_otros[meta._bsf_post_type] = (resumen_otros[meta._bsf_post_type] || 0) + 1;
  const pag = { ...base, ...plantilla, h1_es_titulo: !h1, fondos, ...(ficha ? { resumen: ficha } : {}), blocks: enlazarTarjetas(slug, aplicarCambios(slug, blocks), elementor), elementor };
  fs.writeFileSync(path.join(outDir, slug + '.json'), JSON.stringify(pag, null, 1) + '\n');
  estructura[slug] = { title, url, headings: blocks.filter((b) => b.type === 'heading' && pintado(b)).map((b) => ({ tag: b.tag, text: b.text })) };
  contenido[slug] = { title, url, blocks };
  resumen.paginas++;
}

// Páginas siguientes de esos listados (/instalacion/page/2/…, bajadas con scripts/bajar-archivos.mjs)
for (const slug of archivos) {
  const p1 = JSON.parse(fs.readFileSync(path.join(outDir, slug + '.json'), 'utf8'));
  for (const f of fs.readdirSync('referencia').filter((x) => x.startsWith(slug + '__page__'))) {
    const n = f.match(/__page__(\d+)\.html$/)[1];
    const s2 = `${slug}__page__${n}`;
    const url = p1.url + `page/${n}/`;
    const pag = { slug: s2, id: p1.id, tipo: 'archivo', title: p1.title, url, menu: p1.menu, archivo: true, pagina_de: slug, h1_es_titulo: true, archivo_html: listadoCambiado(s2, listadoVivo(fs.readFileSync(path.join('referencia', f), 'utf8'))), fondos: [], blocks: [], elementor: [] };
    fs.writeFileSync(path.join(outDir, s2 + '.json'), JSON.stringify(pag, null, 1) + '\n');
    estructura[s2] = { title: p1.title, url, headings: [] };
    contenido[s2] = { title: p1.title, url, blocks: [] };
  }
}
fs.writeFileSync('estructura-viva.json', JSON.stringify(estructura, null, 1) + '\n');
fs.writeFileSync('contenido-vivo.json', JSON.stringify(contenido, null, 1) + '\n');
fs.writeFileSync('legales-vivos.json', JSON.stringify(legales, null, 1) + '\n');
fs.writeFileSync('informes/fotos-usadas.json', JSON.stringify([...fotos].sort(), null, 1));

const md = `# Extracción del XML (Fase 1)

Ficheros (${XMLS.length}; ${repetidos} elementos repetidos entre ellos, contados una vez):
${leidos.map((l) => `- ${l}`).join('\n')}

- Elementos distintos: ${items.length} (${Object.entries(items.reduce((o, it) => { const t = tag(it, 'wp:post_type'); o[t] = (o[t] || 0) + 1; return o; }, {})).map(([k, v]) => `${k} ${v}`).join(' · ')})
- Publicadas: ${Object.entries(resumen.tipos).map(([k, v]) => `${k === 'post' ? 'entradas' : 'páginas'} ${v}`).join(' · ')}
- Con Elementor: ${resumen.paginas} · sin Elementor (legales): ${Object.keys(legales).length} (vacías: ${resumen.vacias.join(', ') || 'ninguna'})
- Bloques: ${Object.entries(resumen.bloques).map(([k, v]) => `${k} ${v}`).join(' · ')}
- Sin H1 (D7, el H1 será el título): ${resumen.sinH1.length} → ${resumen.sinH1.join(' ')}
- Con más de un H1: ${resumen.variosH1.join(' ') || 'ninguna'}
- Widgets desconocidos: ${JSON.stringify(desconocidos)}
- Cajas «Resumen» (servicio): ${Object.values(contenido).length ? fs.readdirSync(outDir).filter((f) => JSON.parse(fs.readFileSync(path.join(outDir, f), 'utf8')).resumen).length : 0} · otros tipos de ficha sin pintar: ${JSON.stringify(resumen_otros)}
- Fotos distintas usadas: ${fotos.size}
`;
fs.writeFileSync('informes/extraccion.md', md);
console.log(md);
