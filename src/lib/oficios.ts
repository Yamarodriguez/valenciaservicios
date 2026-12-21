// Páginas de oficio rehechas (Yama, 04-12-2026), todas con src/components/Oficio.astro:
// - pintor: /pintor-valencia/ («Sí, empieza») y 32 pueblos («lo mismo para todas las poblaciones y
//   ciudades»), src/data/pintor.json;
// - electricista: «ahora hazlo para electricista», src/data/electricista.json;
// - aire (07-12-2026): «ahora para instalación de aire acondicionado y todo lo que tenga que ver con eso
//   y todas las ciudades», src/data/aire.json (principal, 6 variantes y 49 barrios y pueblos).
// - pintor, servicios (07-12-2026): «ahora para el servicio de pintor o pintores», 10 variantes de
//   /pintor-valencia/ (baratos, precio por m², gotelé, fachadas, lacado, decorativa, estuco, papel
//   pintado y antihumedad), con su interruptor pintor_servicios.
// - escombros (11-12-2026): «Sí, empieza», la página de precios de contenedores de escombros,
//   src/data/escombros.json, con dos bloques propios: tablas y cajas (Oficio.astro).
// - escayola y pladur (17-12-2026): «Sí, empieza», /escayolistas-valencia/ y /pladur-valencia/,
//   src/data/escayola.json y pladur.json, cada una con su interruptor (sin páginas de pueblo).
// Cada fichero de datos dice en «oficio» sus interruptores de diseno.json (principal: la página
// principal y sus variantes; variantes, si lo trae: además, el de sus variantes; pueblos: las de
// pueblo) y su grupo de fechas-cambios.json. Aquí se arma
// el contenido de cada página: la principal tal cual; una variante (p. ej. la de 24 horas), la
// principal con lo que cambia; un pueblo, la plantilla (plantilla_pueblo) con su nombre y comarca.
import pintor from '../data/pintor.json';
import electricista from '../data/electricista.json';
import aire from '../data/aire.json';
import escombros from '../data/escombros.json';
import escayola from '../data/escayola.json';
import pladur from '../data/pladur.json';
import diseno from '../data/diseno.json';

const OFICIOS: any[] = [pintor, electricista, aire, escombros, escayola, pladur];

// alt: texto de la foto si no es la de siempre; dato: un dato del propio pueblo con su fuente.
type Pueblo = { lugar: string; zona: string; cerca: string[]; foto: string; alt?: string; dato?: { texto: string; fuente: string } };
export type Contenido = any;

// «en Paterna y en toda l'Horta Oest», «en Sagunto y en todo el Camp de Morvedre», «en Benimaclet (Valencia)»
const dondeDe = (p: Pueblo) => p.zona === 'ciudad' ? `en ${p.lugar} (Valencia)`
  : `en ${p.lugar} y en ${p.zona.startsWith('el ') ? 'todo' : 'toda'} ${p.zona}`;

const principal = (O: any) => ({ ...O, zonas: { ...O.zonas, todas: undefined } });

// Variante de la principal: cada bloque que trae sustituye sus campos, el resto queda igual.
function variante(O: any, v: any) {
  const base: any = principal(O);
  for (const [k, val] of Object.entries(v)) {
    if (k.startsWith('_')) continue;
    base[k] = val && typeof val === 'object' && !Array.isArray(val) ? { ...base[k], ...(val as object) } : val;
  }
  return base;
}

function pueblo(O: any, p: Pueblo) {
  const T = O.plantilla_pueblo;
  const PUEBLOS = O.pueblos;
  const poner = (t: string) => t.replace(/\{L\}/g, p.lugar).replace(/\{donde\}/g, dondeDe(p));
  const v: any = principal(O);
  return {
    ...v,
    hero: { ...v.hero, h1: poner(T.h1), entrada: poner(T.entrada), foto: p.foto, alt: poner(p.alt ?? T.alt) },
    resumen: {
      ...v.resumen,
      titulo: poner(T.resumen_titulo),
      puntos: p.dato ? [poner(T.resumen_puntos[0]), p.dato.texto, ...T.resumen_puntos.slice(1).map(poner)] : T.resumen_puntos.map(poner),
      nota: poner(T.resumen_nota),
      fuentes: p.dato ? [...v.resumen.fuentes, p.dato.fuente] : v.resumen.fuentes,
    },
    precios: { ...v.precios, titulo: poner(T.precios_titulo), intro: poner(T.precios_intro) },
    ...(v.consejo ? { consejo: { ...v.consejo, titulo: poner(T.consejo_titulo ?? v.consejo.titulo) } } : {}),
    servicios: { ...v.servicios, titulo: poner(T.servicios_titulo), items: v.servicios.items.map((s: any) => ({ ...s, titulo: s.titulo.replace(/ en Valencia$/, ` en ${p.lugar}`) })) },
    ...(v.clientes ? { clientes: { ...v.clientes, titulo: poner(T.clientes_titulo) } } : {}),
    pasos: { ...v.pasos, titulo: poner(T.pasos_titulo), lista: v.pasos.lista.map((x: any, i: number) => (i === 1 && T.pasos_visita ? { ...x, texto: poner(T.pasos_visita) } : x)) },
    zonas: {
      titulo: poner(T.zonas_titulo),
      intro: poner(T.zonas_intro),
      grupos: [{ titulo: poner(T.zonas_cercanos), paginas: [...p.cerca.map((s: string) => ({ slug: s, nombre: PUEBLOS[s].lugar })), { slug: O.slug, nombre: 'Valencia' }] }],
      todas: { texto: T.zonas_todas, url: `/${O.slug}/#zonas` },
    },
    preguntas_titulo: poner(T.preguntas_titulo),
    preguntas: T.preguntas.map((q: any) => ({ pregunta: poner(q.pregunta), respuesta: poner(q.respuesta) })),
    presupuesto: { ...v.presupuesto, titulo: poner(T.presupuesto_titulo) },
  };
}

// slug de WordPress → ruta sin barras («electricista__en-paterna» → «electricista/en-paterna»)
const ruta = (slug: string) => slug.replace(/__/g, '/');

// Contenido de una página de oficio rehecha, con su oficio y su lugar; undefined si la página no es
// una de ellas (o su interruptor está apagado).
export function oficioDe(slug: string): { c: Contenido; oficio: any; lugar: string } | undefined {
  const d = diseno as any;
  const r = ruta(slug);
  for (const O of OFICIOS) {
    const { principal: ip, pueblos: iq, variantes: iv = ip } = O.oficio.interruptores;
    if (r === O.slug) return d[ip] ? { c: principal(O), oficio: O.oficio, lugar: 'Valencia' } : undefined;
    const v = O.variantes?.[r];
    if (v) return d[ip] && d[iv] ? { c: variante(O, v), oficio: O.oficio, lugar: 'Valencia' } : undefined;
    const p = r !== '_nota' ? O.pueblos?.[r] : undefined;
    if (p) return d[iq] ? { c: pueblo(O, p), oficio: O.oficio, lugar: p.lugar } : undefined;
  }
  return undefined;
}
