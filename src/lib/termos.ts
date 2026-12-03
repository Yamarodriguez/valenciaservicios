// Páginas de termo eléctrico rehechas para Google (Yama, 03-12-2026: «Sí, hazlas»; informes/termo.md).
// Datos en src/data/termos.json; las pinta src/components/Termo.astro y se encienden con
// diseno.json → termos_nuevos. Aquí, lo que comparten la página y sus datos para Google:
// el título de la página (H1) y las preguntas frecuentes (FAQPage).
import T from '../data/termos.json';
import diseno from '../data/diseno.json';
import site from '../data/site.json';

export type Enfoque = 'pueblo' | 'instalacion' | 'tienda';
export interface PaginaTermo { pueblo: string; enfoque: Enfoque; foto: string; cerca: string[]; h1?: string }

const paginas = T.paginas as unknown as Record<string, PaginaTermo>;

export const termoDe = (slug: string): PaginaTermo | undefined =>
  (diseno as any).termos_nuevos && slug !== '_nota' ? paginas[slug] : undefined;

export const euros = (n: number) => `${n} €`;
const filas = T.precios.filas;
const minInstalacion = Math.min(...filas.map((f) => f.instalacion));
export const desde = euros(minInstalacion);

export function h1De(p: PaginaTermo) {
  if (p.h1) return p.h1;
  if (p.enfoque === 'tienda') return `Tienda de termos eléctricos en ${p.pueblo}`;
  return `Instalación de termo eléctrico en ${p.pueblo}`;
}

const lista = (xs: string[]) => xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} y ${xs[xs.length - 1]}`;
const sinPunto = (t: string) => t.replace(/\.$/, '');
const minus = (t: string) => t.charAt(0).toLowerCase() + t.slice(1);

// Las tres páginas de Valencia no repiten las mismas preguntas: cada una, las de su papel.
const DE: Record<Enfoque, number[]> = { pueblo: [0, 1, 2, 3, 4, 5], instalacion: [0, 2, 3], tienda: [1, 4, 5] };

export function preguntasDe(p: PaginaTermo): { pregunta: string; respuesta: string }[] {
  const P = p.pueblo;
  const tel = site.telefono.replace(/^\+34\s*/, '');
  const todas = [
    {
      pregunta: `¿Cuánto cuesta instalar un termo eléctrico en ${P}?`,
      respuesta: `La instalación cuesta desde ${lista(filas.map((f) => `${euros(f.instalacion)} (${f.litros} litros)`))}. Para darte un precio final cerrado, uno de nuestros instaladores visita antes tu casa y comprueba que el termo se puede instalar en el sitio que quieres.`,
    },
    {
      pregunta: `¿Cuánto cuesta un termo eléctrico en ${P}?`,
      respuesta: `El termo de ${lista(filas.map((f, i) => i === 0 ? `${f.litros} litros cuesta ${euros(f.termo)}` : `el de ${f.litros} litros ${euros(f.termo)}`))}, todos con ${minus(T.precios.garantia)}.`,
    },
    {
      pregunta: `¿En cuánto tiempo instaláis el termo en ${P}?`,
      respuesta: `Tienes tu termo instalado en ${T.precios.plazo}. Atendemos de lunes a domingo, las 24 horas.`,
    },
    {
      pregunta: `¿Qué incluye la instalación del termo eléctrico en ${P}?`,
      respuesta: `Incluye: ${lista(T.incluye.si.map((t) => minus(sinPunto(t))))}. No incluye: ${lista(T.incluye.no.map((t) => minus(sinPunto(t))))}.`,
    },
    {
      pregunta: '¿Qué termo eléctrico necesito: de 30, 50, 80 o 100 litros?',
      respuesta: `Cada persona gasta de media entre 30 y 40 litros de agua caliente al día. ${filas.map((f) => `El de ${f.litros} litros sirve para ${f.personas}`).join('; ')}.`,
    },
    {
      pregunta: `¿Reparáis termos eléctricos en ${P}?`,
      respuesta: `Sí. ${T.reparacion.texto} Pide presupuesto gratis y sin compromiso en el ${tel} o por WhatsApp.`,
    },
  ];
  return DE[p.enfoque].map((i) => todas[i]);
}

export const faqTermoJsonLd = (slug: string, url: string) => {
  const p = termoDe(slug);
  if (!p) return [];
  return [{
    '@type': 'FAQPage', '@id': `${url}#preguntas`,
    mainEntity: preguntasDe(p).map((f) => ({ '@type': 'Question', name: f.pregunta, acceptedAnswer: { '@type': 'Answer', text: f.respuesta } })),
  }];
};

// ---------------------------------------------------------------------------
// Guía ampliada (Yama, 03-12-2026: «agregando más h2 optimizados y agrandar (no modificar) la
// información»): src/data/termos-guia.json, pintada por src/components/TermoGuia.astro.
// - En las páginas de termo de siempre va DEBAJO de su texto, que no se toca (fuera de <main>,
//   como el bloque «Más páginas de…»), con precios e instalación si la página es de Valencia.
// - En las 10 rehechas va dentro, antes de sus preguntas frecuentes.
// Se enciende con diseno.json → termos_guia. Fuera: las de Argentina (Santa Fe).
import G from '../data/termos-guia.json';
import paises from '../data/paises.json';

const argentina = new Set(paises.argentina);
// Páginas de ciudades fuera de la provincia de Valencia: sin precios ni «qué incluye»
// (son de Valencia: «Transporte en la ciudad de Valencia»).
const FUERA = new Set(['malaga', 'murcia', 'barcelona', 'sevilla', 'alicante', 'ibiza', 'zaragoza', 'hellin', 'albacete', 'cartagena', 'madrid']);
// Páginas de termo que no son de un pueblo
const TEMA = /^(\d+-litros|horizontal|instalacion-incluida(-valencia)?|barato-valencia|online)$/;
// Nombres que el título trae mal escritos
const NOMBRES: Record<string, string> = { lliria: 'Llíria', alaquas: 'Alaquàs', 'pobla-de-vallbona': 'La Pobla de Vallbona', 'tavernes-blanques': 'Tavernes Blanques', 'puebla-de-farnals': 'Puebla de Farnals', 'el-puig': 'El Puig', canada: 'La Cañada', jativa: 'Xàtiva', 'quart-de-poblet': 'Quart de Poblet', 'ribarroja-de-turia': 'Riba-roja de Túria' };

export interface GuiaTermo { lugar?: string; enValencia: boolean }

export function guiaDe(data: any): GuiaTermo | undefined {
  const slug: string = data.slug;
  if (!(diseno as any).termos_guia || data.redirige_a || data.tipo === 'archivo') return undefined;
  if (!/termo|calentador/.test(slug) || argentina.has(slug)) return undefined;
  const m = slug.match(/^termo-electrico-(.+)$/);
  if (m && !TEMA.test(m[1]) && m[1] !== 'valencia') {
    const titulo = String(data.title || '').replace(/<[^>]+>/g, '').replace(/^\s*termo el[eé]ctrico\s+/i, '').trim();
    const lugar = NOMBRES[m[1]] ?? titulo.toLowerCase().replace(/(^|\s)(\p{L})/gu, (_, a, b) => a + b.toUpperCase()).replace(/ (De|Del|La|El|Los|Las) /g, (x) => x.toLowerCase());
    return { lugar, enValencia: !FUERA.has(m[1]) };
  }
  return { lugar: /valencia/.test(slug) ? 'Valencia' : undefined, enValencia: true };
}

export const guia = G;
const en = (lugar?: string) => (lugar ? ` en ${lugar}` : '');

// Preguntas de la guía. Las que no llevan el pueblo son iguales en todas las páginas: se
// enseñan, pero no se marcan para Google (como en src/lib/faq.ts, una respuesta copiada por
// toda la web no se marca). Las del pueblo, sí.
export function preguntasGuia(g: GuiaTermo) {
  const propias = g.enValencia && g.lugar ? [
    { pregunta: `¿Cuánto cuesta instalar un termo eléctrico${en(g.lugar)}?`, respuesta: `La instalación cuesta desde ${lista(filas.map((f) => `${euros(f.instalacion)} (${f.litros} litros)`))}, y el termo, desde ${euros(Math.min(...filas.map((f) => f.termo)))}. Para darte un precio final cerrado, un instalador visita antes tu casa.` },
    { pregunta: `¿En cuánto tiempo instaláis el termo${en(g.lugar)}?`, respuesta: `En ${T.precios.plazo}, retirando el termo antiguo si lo hay. Atendemos de lunes a domingo, las 24 horas.` },
  ] : [];
  const generales = G.preguntas.map(({ pregunta, respuesta }) => ({ pregunta, respuesta }));
  return { propias, generales };
}

export const faqGuiaJsonLd = (data: any, url: string, otras: { pregunta: string; respuesta: string }[]) => {
  const g = guiaDe(data);
  const todas = [...otras, ...(g ? preguntasGuia(g).propias : [])];
  return todas.length ? [{
    '@type': 'FAQPage', '@id': `${url}#preguntas`,
    mainEntity: todas.map((f) => ({ '@type': 'Question', name: f.pregunta, acceptedAnswer: { '@type': 'Answer', text: f.respuesta } })),
  }] : [];
};
