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
