// /llms.txt: resumen de la web en texto plano para los buscadores con IA y los asistentes
// (formato de llmstxt.org). Sale de las mismas páginas, del mismo SEO (con lo que la
// Fase 4 rellena en src/lib/seo.ts) y de site.json: nada escrito a mano que se desactualice.
// Todas las páginas que van a Google, agrupadas por servicio, cada una con su descripción.
import type { APIRoute } from 'astro';
import site from '../data/site.json';
import paises from '../data/paises.json';
import { GRUPOS, LEGALES } from '../lib/grupos';
import { paginas as todas } from '../lib/paginas';
import { seoDe } from '../lib/seo';
import { sinIndexar } from '../lib/indexar';

const D = `https://${site.dominio}`;
const grupos: [string, (s: string) => boolean][] = GRUPOS.map((g) => [g.titulo, g.es]);

export const GET: APIRoute = () => {
  const paginas = todas.filter((p: any) => !p.redirige_a && p.tipo !== 'archivo' && !sinIndexar.has(p.slug));
  const linea = (p: any) => {
    const s = seoDe(p.slug, p);
    const nombre = String(p.title || s.titulo || p.slug).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    return `- [${nombre}](${p.url})${s.descripcion ? `: ${s.descripcion.replace(/\s+/g, ' ').trim()}` : ''}`;
  };
  const usadas = new Set<string>(['index', ...LEGALES]);
  const l: string[] = [`# ${site.nombre}`, ''];
  if (site.descripcion) l.push(`> ${site.descripcion}`, '');
  l.push(
    `Web de servicios para el hogar en Valencia (España): electricistas y boletines eléctricos, aire acondicionado, termos, contenedores de escombros, casas prefabricadas, pintores, piscinas, reformas y limpieza, con páginas por pueblo y barrio. También tiene páginas para Argentina (${paises.argentina.length}).`,
    '',
    'Contacto:',
    ...(site.telefono ? [`- Teléfono: ${site.telefono}`] : []),
    ...(site.whatsapp ? [`- WhatsApp: https://wa.me/${site.whatsapp}`] : []),
    ...(site.correo ? [`- Correo: ${site.correo}`] : []),
    ...(site.horario === 'Mo-Su 00:00-23:59' ? ['- Horario: de lunes a domingo, 24 horas'] : []),
    `- Formulario: ${D}/contacto/`,
    '',
  );
  const inicio = paginas.find((p: any) => p.slug === 'index');
  if (inicio) l.push('## Inicio', '', linea(inicio), '');
  for (const [titulo, f] of grupos) {
    const lista = paginas.filter((p: any) => !usadas.has(p.slug) && f(p.slug)).sort((a: any, b: any) => a.slug.localeCompare(b.slug));
    if (!lista.length) continue;
    l.push(`## ${titulo}`, '', ...lista.map(linea), '');
    lista.forEach((p: any) => usadas.add(p.slug));
  }
  const resto = paginas.filter((p: any) => !usadas.has(p.slug)).sort((a: any, b: any) => a.slug.localeCompare(b.slug));
  if (resto.length) l.push('## Otras páginas', '', ...resto.map(linea), '');
  l.push('## Opcional', '', ...paginas.filter((p: any) => LEGALES.has(p.slug)).map(linea), `- [Mapa del sitio](${D}/sitemap.xml)`, '');
  return new Response(l.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
