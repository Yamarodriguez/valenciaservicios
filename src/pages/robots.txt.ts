// robots.txt: como el de la web viva (Yoast), que deja entrar a todos los buscadores,
// también a los de IA (GPTBot, ClaudeBot, PerplexityBot, Google-Extended…): no hay
// ningún bloqueo. Lo de /wp-admin/ ya no existe. (Fase 4: quitado el bloqueo de AdsBot
// que traía el kit de otra web; aquí no estaba.)
// Mientras el interruptor de Google esté apagado (hasta la Fase 7) no se anuncia el mapa:
// las páginas llevan noindex y Google tiene que poder leerlas para verlo.
import site from '../data/site.json';
import { indexarSitio } from '../lib/indexar';

export function GET() {
  const lineas = ['User-agent: *', 'Disallow:'];
  if (indexarSitio) lineas.push('', `Sitemap: https://${site.dominio}/sitemap.xml`);
  return new Response(lineas.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
