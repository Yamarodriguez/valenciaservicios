// Grupos de páginas por servicio (Fase 4). Los usan llms.txt (para ordenarlo) y el bloque
// «Más páginas de…» al final de cada página (src/components/Relacionadas.astro).
// Se decide por la dirección de la página; el primer grupo que encaja manda.
import paises from '../data/paises.json';

const argentina = new Set(paises.argentina);
export const LEGALES = new Set(['aviso-legal', 'privacidad', 'cookies', 'mas-informacion-sobre-las-cookies', 'pdrgpd-politica-privacidad']);

export const GRUPOS: { titulo: string; corto: string; es: (s: string) => boolean }[] = [
  { titulo: 'Páginas para Argentina (Santa Fe, Rosario, Córdoba, Mendoza…)', corto: 'Argentina', es: (s) => argentina.has(s) },
  { titulo: 'Electricistas y boletines eléctricos', corto: 'electricistas y boletines', es: (s) => /^(electricista|boletin|precio-boletin|quien-puede|cuadro-electrico|instalar-|alta-luz|suministro|reformas-electricas|servicios-electricos|interruptores|trabajo-electricista|curso-electricista|habilitacion|herramientas-electricas|tienda-electricidad|placas-solares|precio-electricista|lamparas|instalador)/.test(s) },
  { titulo: 'Aire acondicionado e instalaciones', corto: 'aire acondicionado e instalaciones', es: (s) => /^(instalacion|aire-acondicionado)/.test(s) },
  { titulo: 'Termos eléctricos y calentadores', corto: 'termos eléctricos', es: (s) => /^(termo-electrico|cambiar-termo|calentador)/.test(s) },
  { titulo: 'Contenedores de escombros y de obra', corto: 'contenedores de escombros', es: (s) => /^(contenedor|alquiler-contenedores|recogida-escombros|sacos-escombros|transporte-|medidas-|precio-contenedor|precios-contenedores|venta-contenedores|comprar-contenedores|comprar__)/.test(s) && !/maritimos/.test(s) },
  { titulo: 'Casas prefabricadas, de contenedores y contenedores marítimos', corto: 'casas prefabricadas y de contenedores', es: (s) => /^(casas-(?!de-pinturas)|catalogo-casas)|maritimos/.test(s) },
  { titulo: 'Pintores', corto: 'pintores', es: (s) => /^(pint|casas-de-pinturas|lacadores|papel-pintado|estuco|alisar-gotele|presupuesto-pintores|precio-pintar|fotos-pintura|empresa-pintores)/.test(s) },
  { titulo: 'Piscinas', corto: 'piscinas', es: (s) => /piscinas/.test(s) },
  { titulo: 'Reformas, fontanería y construcción', corto: 'reformas', es: (s) => /^(reformas|pladur|escayolistas|impermeabilizaciones|construccion-valencia|fontanero|presupuesto-cambiar|empresa__)/.test(s) },
  { titulo: 'Limpieza', corto: 'limpieza', es: (s) => /^limpieza/.test(s) },
];

// Índice del grupo de una página (-1: otras páginas; -2: legales; la portada no tiene)
export function grupoDe(slug: string): number {
  if (slug === 'index') return -3;
  if (LEGALES.has(slug)) return -2;
  const i = GRUPOS.findIndex((g) => g.es(slug));
  return i;
}
