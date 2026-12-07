// Todas las páginas de la web:
// - src/content/pages/: las de WordPress (las rehace `npm run extraer` desde el XML; no tocar a mano);
// - src/content/nuevas/: las páginas nuevas escritas para la web nueva (19-11-2026 en adelante),
//   aparte para que regenerar desde el XML no las borre. Mismo formato (bloques + árbol de Elementor).
// Páginas juntadas en otra a petición de Yama (cambios-aprobados.json → paginas_fusionadas), con su
// interruptor de diseno.json encendido: no se publican (como las que redirige la web viva) y
// netlify.toml las manda con una 301 a la de destino.
import cambios from '../data/cambios-aprobados.json';
import diseno from '../data/diseno.json';
const fusionadas = new Map<string, string>(((cambios as any).paginas_fusionadas?.grupos ?? [])
  .filter((g: any) => (diseno as any)[g.interruptor])
  .flatMap((g: any) => g.paginas.map((s: string) => [s, `/${g.destino}/`])));
// Enlace del menú o de las migas a una página juntada: va directo a la de destino, sin pasar por la 301
// (aire acondicionado, 07-12-2026: /aire-acondicionado-en-valencia/ y /presupuesto/aire-acondicionado/
// están en los menús de WordPress).
export const sinFusion = (u: string): string => fusionadas.get(u.replace(/^https?:\/\/[^/]+/, '').replace(/^\/|\/$/g, '')) ?? u;
export const paginas: any[] =Object.values(
  import.meta.glob(['../content/pages/*.json', '../content/nuevas/*.json'], { eager: true }),
).map((m: any) => m.default).map((p: any) => { const r = new URL(p.url).pathname.replace(/^\/|\/$/g, ''); return fusionadas.has(r) ? { ...p, redirige_a: fusionadas.get(r) } : p; });
