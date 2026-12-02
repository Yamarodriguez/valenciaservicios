// Nombre de una página para enseñarlo en un enlace (portada nueva y buscador): su título de
// WordPress sin etiquetas, con las palabras que van en mayúsculas («AIRE ACONDICIONADO
// ALGINET», «Termo eléctrico MISLATA») pasadas a mayúscula solo la primera letra. No cambia
// el título de la página, solo cómo se lee en la lista.
const PEQUENAS = new Set(['de', 'del', 'en', 'y', 'la', 'las', 'los', 'el', 'por', 'para', 'a', 'con']);
export function nombreDe(p: any): string {
  const t = String(p?.title || p?.slug || '').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
  const palabras = t.split(' ').map((w, i) => {
    const letras = w.replace(/[^\p{L}]/gu, '');
    if (letras.length < 2 || letras !== letras.toUpperCase()) return w;
    const l = w.toLowerCase();
    return i > 0 && PEQUENAS.has(l) ? l : l.replace(/\p{L}/u, (c) => c.toUpperCase());
  });
  const r = palabras.join(' ');
  return r.charAt(0).toUpperCase() + r.slice(1);
}
