// SEO que ya tenía cada página en la web viva (src/data/seo.json, sacado de
// referencia/ con scripts/seo-desde-referencia.mjs). La imagen para compartir
// apuntaba a wp-content: se cambia por la copia propia si existe.
// Fase 4 (02-12-2026): ninguna página se queda sin descripción ni sin imagen para compartir.
// Lo que falta en el original se saca de la propia página, sin escribir nada nuevo:
// - descripción: el principio de su primer párrafo (o, si la página no tiene texto,
//   la descripción de la portada; en los listados, el nombre de la categoría);
// - imagen: la foto destacada, la primera foto de la página o, si no tiene, el logo.
import seo from '../data/seo.json';
import aprobado from '../data/seo-aprobado.json';
import imagenes from '../data/imagenes.json';
import site from '../data/site.json';

// Títulos y descripciones nuevos aprobados por Yama: mandan sobre los de la web vieja,
// también al compartir en redes. Puede haber solo la descripción.
const nuevos = aprobado.paginas as Record<string, { titulo?: string; descripcion?: string }>;
const fotos = imagenes as Record<string, { w: number; h: number }>;

export const MAX_DESCRIPCION = 155;

const plano = (h = '') => h
  .replace(/<(script|style|form|figure|noscript)\b[\s\S]*?<\/\1>/gi, ' ')
  .replace(/<br\s*\/?>|<\/(p|li|h\d|div|td)>/gi, ' ')
  .replace(/<[^>]+>/g, '')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;|&#8217;/g, '’')
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
  .replace(/\s+/g, ' ').trim();

// Corta en la última palabra entera antes del máximo
export function recortar(t: string, max = MAX_DESCRIPCION) {
  if (t.length <= max) return t;
  const corte = t.slice(0, max - 1);
  return corte.slice(0, corte.lastIndexOf(' ')).replace(/[\s,;:.·–-]+$/, '') + '…';
}

// Primer párrafo de al menos 60 letras (sin los títulos que van delante)
const primerParrafo = (h = '') => {
  for (const m of h.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)) { const t = plano(m[1]); if (t.length >= 60) return t; }
  return '';
};
const textoDe = (data: any): string => {
  if (!data) return '';
  if (data.sin_elementor && data.html_vivo) return primerParrafo(data.html_vivo) || plano(data.html_vivo);
  const visibles = (data.blocks ?? []).filter((b: any) => !b.oculto);
  for (const b of visibles) {
    if (b.type === 'text') { const t = primerParrafo(b.html) || plano(b.html || b.text); if (t.length >= 60) return t; }
    if (b.type === 'shortcode' && b.vivo_html) { const t = primerParrafo(b.vivo_html); if (t) return t; }
  }
  return ''; // sin un párrafo largo: la descripción de la portada (descripcionDeTexto)
};

export function descripcionDeTexto(data: any): string {
  if (data?.tipo === 'archivo' || data?.archivo) {
    const n = (String(data.url).match(/\/page\/(\d+)\/$/) || [])[1];
    return `${String(data.title).trim()}: artículos de ${site.nombre}${n ? ` (página ${n})` : ''}.`;
  }
  const t = textoDe(data);
  return t ? recortar(t) : site.descripcion;
}

const deUploads = (u = '') => u.replace(/^https?:\/\/[^/]+\/wp-content\/uploads\//, '/img/');
const existe = (r?: string) => !!r && !!fotos[r];

export function imagenDe(data: any): string {
  if (!data) return site.logo.src;
  if (existe(data.foto_destacada)) return data.foto_destacada;
  const b = (data.blocks ?? []).find((x: any) => x.type === 'image' && !x.no_vivo && existe(x.src));
  if (b) return b.src;
  for (const m of String(data.archivo_html || data.html_vivo || '').matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)) {
    const r = deUploads(m[1]);
    if (existe(r)) return r;
  }
  return site.logo.src;
}

export function medidasDe(ruta: string) {
  return fotos[ruta] ?? (ruta === site.logo.src ? { w: site.logo.w, h: site.logo.h } : undefined);
}

export function seoDe(slug: string, data?: any) {
  const s = (seo as Record<string, any>)[slug] ?? {};
  const base = seoBase(s, data);
  const n = nuevos[slug];
  if (n) {
    const titulo = n.titulo || base.titulo;
    const descripcion = n.descripcion || base.descripcion;
    return { ...base, titulo, descripcion, ogTitulo: titulo, ogDescripcion: descripcion };
  }
  return base;
}

function seoBase(s: any, data?: any) {
  let imagen = '';
  const og = s.og?.imagen as string | undefined;
  if (og) {
    const ruta = deUploads(og);
    if (existe(ruta)) imagen = ruta;
  }
  const descripcion = (s.descripcion as string | undefined) || (data ? descripcionDeTexto(data) : undefined);
  return {
    titulo: s.titulo as string | undefined,
    descripcion,
    descripcionOriginal: (s.descripcion as string | undefined) || '',
    noindex: /noindex/.test(s.robots || ''),
    ogTitulo: (s.og?.titulo as string) || undefined,
    ogDescripcion: (s.og?.descripcion as string) || undefined,
    imagen: imagen || imagenDe(data),
  };
}
