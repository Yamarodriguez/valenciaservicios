// Lista para el buscador de la portada nueva (public/diseno/portada.js): las páginas que van a
// Google, con su nombre y el servicio al que pertenecen. Se carga solo cuando alguien empieza
// a escribir en el buscador.
import { paginas } from '../lib/paginas';
import { sinIndexar } from '../lib/indexar';
import { GRUPOS, grupoDe } from '../lib/grupos';
import { nombreDe } from '../lib/nombre';

export async function GET() {
  const lista = paginas
    .filter((p: any) => !p.redirige_a && p.tipo !== 'archivo' && !sinIndexar.has(p.slug) && grupoDe(p.slug) !== -2 && grupoDe(p.slug) !== -3)
    .map((p: any) => {
      const g = grupoDe(p.slug);
      return { n: nombreDe(p), u: new URL(p.url).pathname, g: g >= 0 ? GRUPOS[g].corto : '' };
    })
    .sort((a, b) => a.n.localeCompare(b.n, 'es'));
  return new Response(JSON.stringify(lista), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
