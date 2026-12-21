// Migas de pan para los datos estructurados (BreadcrumbList): Inicio › apartado › página.
// El apartado sale del menú real de la página: el elemento de arriba del que cuelga, si
// tiene página propia. (Fase 2: solo en los datos; las migas visibles son de la Fase 3.)
import menus from '../data/menus.json';
import site from '../data/site.json';
import { sinFusion } from './paginas';
import cambios from '../data/cambios-aprobados.json';

export type Miga = { nombre: string; url: string };
const DOMINIO = `https://${site.dominio}`;
const rel = (u: string) => u.replace(/^https?:\/\/[^/]+/, '') || '/';

function seccionDe(ruta: string, menu?: string): Miga | undefined {
  const arbol = (menus as Record<string, any[]>)[menu || 'principal'] ?? (menus as any).principal;
  const contiene = (i: any): boolean => (i.children ?? []).some((c: any) => rel(c.url) === ruta || contiene(c));
  for (const top of arbol) {
    if (!contiene(top)) continue;
    const u = rel(sinFusion(top.url)); // si el apartado es una página juntada, su destino
    if (u === '#' || u === ruta || u === '/' || !u.startsWith('/')) return undefined;
    return { nombre: top.label, url: `${DOMINIO}${u}` };
  }
  return undefined;
}

export function migasDe(url: string, nombre: string, menu?: string): Miga[] {
  const inicio = { nombre: 'Inicio', url: `${DOMINIO}/` };
  const ruta = rel(url);
  if (ruta === '/') return [inicio];
  // Migas cambiadas a mano (cambios-aprobados.json → migas): ruta → paso intermedio, o null para ninguno
  const aMano = (cambios as any).migas?.paginas ?? {};
  const seccion = ruta in aMano
    ? (aMano[ruta] ? { nombre: aMano[ruta].nombre, url: `${DOMINIO}${aMano[ruta].url}` } : undefined)
    : seccionDe(ruta, menu);
  return seccion ? [inicio, seccion, { nombre, url }] : [inicio, { nombre, url }];
}
