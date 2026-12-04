// Fecha de la última modificación de una página (auditoría SEO, 04-12-2026). La de WordPress
// (modificada_gmt), salvo en las páginas rehechas o ampliadas después: ahí manda la fecha de ese
// cambio, guardada en src/data/fechas-cambios.json. La usan el mapa del sitio y los datos para
// Google (dateModified), para que digan lo mismo.
import cambios from '../data/fechas-cambios.json';
import diseno from '../data/diseno.json';
import gas from '../data/gas.json';
import { oficioDe } from './oficios';
import { termoDe, guiaDe } from './termos';

const G = cambios.grupos;

function grupoDe(p: any): string | undefined {
  if (p.slug === 'index' && (diseno as any).portada_nueva) return G.portada.fecha;
  if (p.slug === gas.slug) return G.gas.fecha;
  const o = oficioDe(p.slug);
  if (o) return (G as any)[o.oficio.fecha].fecha;
  if (termoDe(p.slug)) return G.termos_rehechos.fecha;
  if (guiaDe(p)) return G.termos_guia.fecha;
  return undefined;
}

// Devuelve «AAAA-MM-DD hh:mm:ss» (el formato de WordPress), o undefined si no hay fecha.
export function fechaModificada(p: any): string | undefined {
  const original: string | undefined = p.modificada_gmt || p.modificada || undefined;
  const cambio = grupoDe(p);
  if (!cambio) return original;
  return !original || original.slice(0, 10) < cambio ? `${cambio} 00:00:00` : original;
}
