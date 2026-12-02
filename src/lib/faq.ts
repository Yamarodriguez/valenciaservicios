// Preguntas frecuentes para los datos estructurados (FAQPage): salen de los
// desplegables que ya tiene cada página y cuyo título es una pregunta (214 preguntas
// en 46 páginas, sobre todo los boletines eléctricos). No se añade ni se cambia texto:
// solo se marca lo que ya se ve, para Google y los buscadores con IA.
// Una pregunta que se repitiera en muchas páginas sería la misma respuesta copiada por
// toda la web: con más de MAX_PAGINAS no se marca (hoy ninguna pasa de 2).
import { paginas } from './paginas';

const MAX_PAGINAS = 3;

const plano = (h = '') => h
  .replace(/<(script|style|form)\b[\s\S]*?<\/\1>/gi, ' ')
  .replace(/<br\s*\/?>|<\/(p|li|h\d|div)>/gi, ' ')
  .replace(/<[^>]+>/g, '')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;|&#8217;/g, '’')
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
  .replace(/\s+/g, ' ').trim();

const esPregunta = (t: string) => /^¿|\?$/.test(t);

const enCuantas = new Map<string, number>();
for (const p of paginas) {
  const suyas = new Set<string>((p.blocks ?? []).filter((b: any) => b.type === 'toggle').flatMap((b: any) => b.items.map((it: any) => (it.title || '').trim())));
  for (const t of suyas) enCuantas.set(t, (enCuantas.get(t) ?? 0) + 1);
}

export function faqDe(blocks: any[] = []): { pregunta: string; respuesta: string }[] {
  const vistas = new Set<string>();
  const salida: { pregunta: string; respuesta: string }[] = [];
  for (const b of blocks) {
    if (b.type !== 'toggle' || b.oculto) continue;
    for (const it of b.items ?? []) {
      const pregunta = plano(it.title || '');
      const respuesta = plano(it.html);
      if (!esPregunta(pregunta) || respuesta.length < 20 || vistas.has(pregunta)) continue;
      if ((enCuantas.get((it.title || '').trim()) ?? 0) > MAX_PAGINAS) continue;
      vistas.add(pregunta);
      salida.push({ pregunta, respuesta });
    }
  }
  return salida;
}

export const faqJsonLd = (lista: { pregunta: string; respuesta: string }[], url: string) => lista.length
  ? [{ '@type': 'FAQPage', '@id': `${url}#preguntas`, mainEntity: lista.map((f) => ({ '@type': 'Question', name: f.pregunta, acceptedAnswer: { '@type': 'Answer', text: f.respuesta } })) }]
  : [];
