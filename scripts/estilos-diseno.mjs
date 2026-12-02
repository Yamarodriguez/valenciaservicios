// Rediseño: de cada post-<id>.css de Elementor se queda SOLO la colocación
// (columnas, anchos, cuadrículas, alineación, separaciones entre elementos y fotos
// de fondo). Colores, letras, bordes, sombras y márgenes los pone el diseño nuevo
// (public/diseno/base.css), igual en toda la web.
// Entrada: estilos-wordpress/uploads/elementor/css/post-*.css · Salida: public/diseno/post-*.css
import fs from 'node:fs';
import path from 'node:path';

const ORIGEN = 'estilos-wordpress/uploads/elementor/css';
const DESTINO = 'public/diseno';
const VARS = /^--(display|flex-direction|container-widget-(width|height|flex-grow|align-self)|flex-wrap(-mobile)?|gap|row-gap|column-gap|width|content-width|flex-grow|flex-shrink|flex-basis|justify-content|justify-items|align-items|align-self|align-content|e-con-grid-template-(columns|rows)|grid-auto-flow|video-aspect-ratio|min-height|spacer-size)$/;
const TEXTURA = /^background-image:\s*url\("?[^)]*sin-t[^)]*-5\.png/i;
const PROPS = /^(width|max-width|display|grid-template-columns|text-align|background-(image|position|size|repeat))$/;

// Trocea una hoja en reglas { media, sel, decl } (Elementor solo anida un nivel: @media)
function reglas(css) {
  const out = [];
  let i = 0;
  const leerBloque = (desde) => { let d = 0; for (let j = desde; j < css.length; j++) { if (css[j] === '{') d++; else if (css[j] === '}') { d--; if (d === 0) return j; } } return css.length; };
  while (i < css.length) {
    const a = css.indexOf('{', i);
    if (a < 0) break;
    const cabeza = css.slice(i, a).trim();
    const fin = leerBloque(a);
    const cuerpo = css.slice(a + 1, fin);
    if (cabeza.startsWith('@media')) {
      for (const r of reglas(cuerpo)) out.push({ media: cabeza, sel: r.sel, decl: r.decl });
    } else if (!cabeza.startsWith('@')) out.push({ media: '', sel: cabeza, decl: cuerpo });
    i = fin + 1;
  }
  return out;
}

// .elementor-123 .elementor-element.elementor-element-abc → .elementor-123 .elementor-element-abc (misma prioridad sobre base.css)
const corto = (sel) => sel.replace(/\.elementor-element\.elementor-element-/g, '.elementor-element-');

fs.mkdirSync(DESTINO, { recursive: true });
let antes = 0, despues = 0, conFondo = 0;
// valenciaservicios (Fase 2): algunas páginas no tienen post-<id>.css porque Asset CleanUp
// juntó sus estilos en estilos-wordpress/cache/: de ahí se sacan sus reglas (.elementor-<id> …).
const fuentes = fs.readdirSync(ORIGEN).filter((x) => /^post-\d+\.css$/.test(x)).map((f) => [f, fs.readFileSync(path.join(ORIGEN, f), 'utf8')]);
const hojasCache = [];
const recorrer = (d) => { if (!fs.existsSync(d)) return; for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) recorrer(p); else if (p.endsWith('.css')) hojasCache.push(fs.readFileSync(p, 'utf8')); } };
recorrer('estilos-wordpress/cache');
const conHoja = new Set(fuentes.map(([f]) => f));
const ids = new Set(fs.readdirSync('src/content/pages').map((f) => JSON.parse(fs.readFileSync(path.join('src/content/pages', f), 'utf8'))).filter((p) => p.elementor?.length).map((p) => p.id));
let deCache = 0;
for (const id of ids) {
  if (conHoja.has(`post-${id}.css`)) continue;
  const propias = new Set();
  for (const css of hojasCache) for (const r of reglas(css)) if (r.sel.includes(`.elementor-${id} `)) propias.add(r.media ? `${r.media}{${r.sel}{${r.decl}}}` : `${r.sel}{${r.decl}}`);
  if (propias.size) { fuentes.push([`post-${id}.css`, [...propias].join('\n')]); deCache++; }
}
console.log(`Hojas sacadas de la caché de Asset CleanUp: ${deCache}`);
for (const [f, css] of fuentes) {
  antes += css.length;
  const porMedia = new Map();
  const fondos = new Set();
  const bandas = new Set();
  for (const { media, sel, decl } of reglas(css)) {
    if (!sel.includes('.elementor-element-')) continue;
    // La raya separadora: solo interesa hacia dónde va (izquierda, centro, derecha)
    // Rayas largas del original (más del 60 % de ancho): línea fina a todo lo ancho
    const larga = sel.match(/^(.*\.elementor-element-[0-9a-f]+)\s+\.elementor-divider-separator\s*$/);
    if (larga) {
      const ancho = +(decl.match(/width:\s*(\d+)%/)?.[1] ?? 0);
      if (ancho >= 60) {
        const lista = porMedia.get(media) ?? [];
        lista.push(`${corto(larga[1])} .elementor-divider-separator{width:100%;border-top:1px solid var(--linea)}`);
        porMedia.set(media, lista);
      }
      continue;
    }
    const raya = sel.match(/^(.*\.elementor-element-[0-9a-f]+)\s+\.elementor-divider\s*$/);
    if (raya) {
      const al = decl.match(/text-align:\s*(center|right|end|left|start)/)?.[1];
      if (al) {
        const lista = porMedia.get(media) ?? [];
        lista.push(`${corto(raya[1])}{--divider-align:${al === 'center' ? 'center' : /right|end/.test(al) ? 'flex-end' : 'flex-start'}}`);
        porMedia.set(media, lista);
      }
      continue;
    }
    // Los estados (:hover, ::before…) y los textos interiores son decoración
    if (/:hover|:focus|::?before|::?after|\.elementor-button|\.elementor-heading-title|\.elementor-divider|\.elementor-toggle|\.elementor-tab|\.elementor-icon|svg|\.elementor-image-gallery|\.gallery/.test(sel)) continue;
    const ok = decl.split(';').map((d) => d.trim()).filter((d) => {
      const p = d.slice(0, d.indexOf(':')).trim();
      return p && (VARS.test(p) || PROPS.test(p));
    }).filter((d) => !/^background-image:\s*none/.test(d))
      // Diseño B (Fase 3): el texto justificado deja huecos grandes entre palabras; va a la izquierda
      .filter((d) => !/^text-align:\s*justify/.test(d));
    // Fuera de @media, lo que ya es el valor por defecto de un contenedor sobra
    const sobra = new Set(['--display:flex', '--flex-direction:column', '--container-widget-width:100%', '--container-widget-height:initial', '--container-widget-flex-grow:0', '--container-widget-align-self:initial', '--flex-wrap-mobile:wrap']);
    let final = media ? ok : ok.filter((d) => !sobra.has(d.replace(/\s+/g, '')));
    if (!final.length) continue;
    // Diseño B (Fase 3): la textura de cemento gris (Diseño-sin-título-5.png, en 309 sitios) es solo
    // decoración: se cambia por una banda del color oscuro de la marca, con el texto en blanco.
    // Degradados del original (grises claros y uno azul y rosa): fondo claro o banda oscura de la marca
    const degradado = final.find((d) => /^background-image:\s*linear-gradient/.test(d));
    if (degradado && !final.some((d) => /url\(/.test(d))) {
      const hex = degradado.match(/#[0-9a-f]{6}/i)?.[0] ?? '#ffffff';
      const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
      const oscuro = 0.2126 * r + 0.7152 * g + 0.0722 * b < 110;
      final = final.filter((d) => !/^background-(image|position|size|repeat)/.test(d)).concat(oscuro ? 'background-color:var(--tinta)' : 'background-color:var(--claro)');
      if (oscuro) bandas.add(corto(sel.split(',')[0].trim().replace(/:not\(\.elementor-motion-effects-element-type-background\)/g, '')));
      const lista = porMedia.get(media) ?? [];
      lista.push(`${corto(sel)}{${final.join(';')}}`);
      porMedia.set(media, lista);
      continue;
    }
    if (final.some((d) => TEXTURA.test(d))) {
      final = final.filter((d) => !/^background-(image|position|size|repeat)/.test(d)).concat('background-color:var(--tinta)');
      bandas.add(corto(sel.split(',')[0].trim().replace(/:not\(\.elementor-motion-effects-element-type-background\)/g, '')));
      const lista = porMedia.get(media) ?? [];
      lista.push(`${corto(sel)}{${final.join(';')}}`);
      porMedia.set(media, lista);
      continue;
    }
    // Contenedores con foto de fondo: se oscurecen y el texto va en blanco
    // (Fase 3: también las columnas, cuya foto va en .elementor-widget-wrap)
    if (ok.some((d) => d.startsWith('background-image')) && !/\.elementor-widget(?!-wrap)|img/.test(sel)) {
      const base = sel.split(',')[0].trim().replace(/:not\(\.e-lazyloaded\)|\.e-lazyloaded|:not\(\.elementor-motion-effects-element-type-background\)/g, '');
      fondos.add(corto(base).replace(/\s*>\s*\.e-con-inner$/, ''));
    }
    const lista = porMedia.get(media) ?? [];
    lista.push(`${corto(sel)}{${final.join(';')}}`);
    // Textos y separadores centrados: la columna de lectura (76ch) y la raya, también al centro
    const alineado = final.find((d) => /^text-align:\s*(center|right|end)/.test(d));
    if (alineado && /\.elementor-element-[0-9a-f]+$/.test(sel.trim())) {
      const centro = /center/.test(alineado);
      lista.push(`${corto(sel)}{--divider-align:${centro ? 'center' : 'flex-end'}}${corto(sel)}>.elementor-widget-container{margin-inline:${centro ? 'auto' : 'auto 0'}}`);
    }
    porMedia.set(media, lista);
  }
  let salida = '';
  for (const [media, lista] of porMedia) salida += media ? `${media}{${lista.join('')}}` : lista.join('');
  for (const s of fondos) {
    conFondo++;
    // Fotos de fondo cuya altura la dan espaciadores (franjas de foto sin texto): el tope de 32 px de los
    // espaciadores y el «no pintar secciones solo con espaciadores» de base.css no se les aplican
    const pag = (s.match(/\.elementor-\d+/) || [])[0];
    const el = (s.match(/\.elementor-element-[0-9a-f]+/) || [])[0];
    if (pag && el) salida += `${pag}>.elementor-section:has(${el}){display:block}${pag} ${el} .elementor-spacer-inner{height:min(var(--spacer-size,50px),160px)}`;
    // Solo si encima hay texto: entonces la foto se oscurece y el texto va en blanco
    const t = `${s}:has(.elementor-widget-heading,.elementor-widget-text-editor)`;
    salida += `${s}{position:relative;background-size:cover;background-position:center}${t}{color:#fff}${t}::before{content:"";position:absolute;inset:0;background:rgba(10,34,40,.66);z-index:0}${t}>*{position:relative;z-index:1}${t} :is(h1,h2,h3,h4,h5,h6,p,li,strong,b,em,span,a:not(.elementor-button)){color:#fff}`;
    // Tarjetas (foto + titular) encima de la foto: su texto es blanco, así que la tarjeta no puede ser
    // blanca (02-12-2026: «PROFESIONALES» de la portada salía con las tarjetas vacías). Va translúcida.
    salida += `${t} .elementor-inner-section .elementor-column:has(.elementor-widget-image):has(.elementor-widget-heading)>.elementor-widget-wrap{background:rgba(255,255,255,.1)!important;border-color:rgba(255,255,255,.28)!important;box-shadow:none!important}${t} .elementor-inner-section .elementor-column:has(.elementor-widget-image):has(.elementor-widget-heading) :is(.elementor-widget-text-editor,.elementor-heading-title a){color:#fff}`;
  }
  for (const b of bandas) salida += `${b}{color:#fff}${b} :is(h1,h2,h3,h4,h5,h6,p,li,strong,b,em,span,a:not(.elementor-button)){color:#fff}`;
  despues += salida.length;
  fs.writeFileSync(path.join(DESTINO, f), salida);
}
console.log(`Colocación por página: ${Math.round(antes / 1024)} KB → ${Math.round(despues / 1024)} KB · ${conFondo} contenedores con foto de fondo`);
