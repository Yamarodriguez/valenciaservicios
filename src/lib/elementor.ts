// Ayudas para pintar el contenido de Elementor igual que WordPress.

const DOMINIO = /https?:\/\/(?:www\.)?valenciaservicios\.com(?=\/|["'\s]|$)/gi;

// Enlaces y fotos del propio dominio → rutas de la web nueva (fotos en /img/, D8).
export function rutasNuevas(html = ''): string {
  return html
    .replace(/https?:\/\/(?:www\.)?valenciaservicios\.com\/wp-content\/uploads\//gi, '/img/')
    .replace(/(href=["'])https?:\/\/(?:www\.)?valenciaservicios\.com(["'])/gi, '$1/$2')
    .replace(DOMINIO, '');
}

// Igual que hace WordPress con el texto de los widgets (wpautop, simplificado):
// si el texto no trae párrafos ni bloques, las líneas en blanco separan párrafos
// y los saltos sueltos son <br />.
const BLOQUES = /<(p|div|ul|ol|h[1-6]|table|blockquote|figure|pre|section|form|hr)\b/i;
export function autop(html = ''): string {
  const t = html.trim();
  if (!t || BLOQUES.test(t)) return t;
  return t.split(/\n\s*\n/).map((p) => `<p>${p.trim().replace(/\n/g, '<br />\n')}</p>`).join('\n');
}

// HTML de un widget de texto o de un desplegable: se conserva tal cual (clases y
// estilos incluidos, para que se vea igual), quitando solo lo que no debe
// publicarse: scripts, estilos, formularios pegados (restos de ChatGPT en 2
// páginas) y la etiqueta del plugin de resaltado.
export function htmlElementor(html = ''): string {
  const limpio = html
    .replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, '')
    .replace(/<form\b[\s\S]*?<\/form>/gi, '')
    .replace(/<\/?elsnr-highlight[^>]*>/gi, '')
    .replace(/<a\b([^>]*)target=["']_blank["']([^>]*)>/gi, (m, a, b) => (/rel=/.test(m) ? m : `<a${a}target="_blank" rel="noopener"${b}>`));
  return fotosDeHtml(medidasX(autop(rutasNuevas(limpio))));
}

// Como hace WordPress al pintar los textos (wptexturize): «2x1» → «2×1». Solo en el texto,
// nunca dentro de las etiquetas (enlaces, fotos de 300x200…).
function medidasX(html: string): string {
  return html.split(/(<[^>]*>)/).map((t) => (t.startsWith('<') ? t : t.replace(/\b(\d[\d.,]*)x(-?\d[\d.,]*)\b/g, '$1&#215;$2'))).join('');
}

// Titular: se permite el marcado en línea que trae (negritas, saltos, spans con estilo).
export function htmlTitular(html = ''): string {
  return rutasNuevas(html.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, ''));
}

// Como WordPress (esc_url), los espacios del enlace van como %20 («tel: 666…» → «tel:%20666…»)
// y también como esc_url: el protocolo en minúsculas («TEL:» → «tel:») y, si el enlace no
// empieza por /, # o ? ni lleva protocolo, se le pone «http://» delante (fallo del original
// en /electricista-valencia/: «electricistas-barato-valencia» → http://electricistas-barato-valencia).
export const enlaceInterno = (u = '') => {
  let r = (rutasNuevas(u.trim()) || '/').replace(/ /g, '%20');
  const protocolo = r.match(/^([a-z][a-z0-9+.-]*):/i)?.[1];
  if (protocolo) r = protocolo.toLowerCase() + r.slice(protocolo.length);
  else if (!/^[/#?]/.test(r)) r = 'http://' + r;
  return r;
};

// Fase 2 (valenciaservicios): fotos dentro de un HTML (textos de WordPress y lo que pintan
// los shortcodes en vivo). Cada <img> apunta a la copia en /img/ (si la versión recortada
// de WordPress, foto-300x200.jpg, no se bajó, se usa la original), lleva sus medidas y se
// carga en diferido. Si la foto no existe ni en el original (rota en la web viva), no se pinta.
import { M, fotoDisponible } from './fotos';
const attr = (tag: string, a: string) => tag.match(new RegExp(`\\s${a}=["']([^"']*)["']`, 'i'))?.[1];
export function fotosDeHtml(html = ''): string {
  return html.replace(/<img\b[^>]*>/gi, (tag) => {
    let src = rutasNuevas(attr(tag, 'src') || '').split('?')[0];
    try { src = decodeURI(src); } catch {}
    const disponible = fotoDisponible(src);
    if (!disponible) return '';
    src = disponible;
    // El tamaño en pantalla es el que pone el HTML (si lo pone); si no, el de la foto
    const w = attr(tag, 'width'), h = attr(tag, 'height');
    const [ancho, alto] = w && h && /^\d+$/.test(w) && /^\d+$/.test(h) ? [w, h] : [String(M[src].w), String(M[src].h)];
    const resto = tag.replace(/^<img\b|\/?>$/gi, '').replace(/\s(src|srcset|sizes|width|height|loading|decoding|fetchpriority|data-[\w-]+)=("[^"]*"|'[^']*')/gi, '');
    return `<img src="${encodeURI(src)}"${resto.replace(/\s+$/, '')} width="${ancho}" height="${alto}" loading="lazy" decoding="async" />`;
  });
}

// HTML que pinta la web viva (shortcodes, páginas sin Elementor, listados de categoría):
// sin scripts ni estilos, enlaces del propio dominio relativos y fotos en /img/.
// primera = true: la primera foto es la principal de la página (listados y páginas sin Elementor):
// se carga enseguida, no en diferido (auditoría SEO, 04-12-2026: tardaba 2,2 s en salir).
export function htmlVivo(html = '', primera = false): string {
  const h = fotosDeHtml(rutasNuevas(html
    .replace(/<(script|style|noscript)\b[\s\S]*?<\/\1>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '')));
  return primera ? h.replace(/(<img\s[^>]*?) loading="lazy"/i, '$1 loading="eager" fetchpriority="high"') : h;
}
