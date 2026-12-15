// C3: el validador sobre dist/: un H1, canonical, imágenes que existen y con
// medidas (también los webp), sin shortcodes publicados como texto, datos
// estructurados válidos, noindex donde toca y sin restos del kit.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { variosH1Permitidos, rediseñadas, fusionadas } from './erratas.mjs';

const site = JSON.parse(fs.readFileSync('src/data/site.json', 'utf8'));
const DOMINIO = `https://${site.dominio}`;
const sinIndexar = new Set((JSON.parse(fs.readFileSync('src/data/cambios-aprobados.json', 'utf8')).paginas_sin_indexar?.paginas ?? []).map((s) => `/${s}/`));
const legales = new Set(fs.readdirSync('src/content/pages').map((f) => JSON.parse(fs.readFileSync(path.join('src/content/pages', f), 'utf8'))).filter((p) => p.legal).map((p) => new URL(p.url).pathname));
const fallos = [], avisos = [];
const enlacesRotos = new Map();
const paginas = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? paginas(path.join(dir, e.name)) : e.name.endsWith('.html') ? [path.join(dir, e.name)] : []);

const config = fs.readFileSync('astro.config.mjs', 'utf8');
if (!/trailingSlash:\s*'always'/.test(config)) fallos.push('astro.config.mjs sin trailingSlash: always');
if (!/format:\s*'directory'/.test(config)) fallos.push("astro.config.mjs sin build.format: 'directory'");
const existe = (u) => fs.existsSync(path.join('dist', decodeURI(u.split('?')[0])));

const ficheros = paginas('dist');
const rutasPublicadas = new Set(ficheros.map((f) => { const r = path.relative('dist', f).replace(/\\/g, '/'); return r === 'index.html' ? '/' : '/' + r.replace(/index\.html$/, ''); }));
for (const f of ficheros) {
  const rel = path.relative('dist', f).replace(/\\/g, '/');
  const url = rel === 'index.html' ? '/' : '/' + rel.replace(/index\.html$/, '');
  const html = fs.readFileSync(f, 'utf8');
  const es404 = rel === '404.html';
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (!es404 && h1 !== 1 && !(h1 > 1 && variosH1Permitidos.has(url))) fallos.push(`${rel}: ${h1} H1 (debe haber 1)`);
  const texto = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ');
  const sc = texto.match(/\[[a-z_-]+(?: [^\]]*)?\]/i);
  if (sc) avisos.push(`${rel}: posible shortcode literal ${sc[0].slice(0, 60)}`);
  if (!es404) {
    const m = html.match(/<link rel="canonical" href="([^"]+)"/);
    if (!m) fallos.push(`${rel}: sin canonical`);
    else if (m[1] !== `${DOMINIO}${url}`) fallos.push(`${rel}: canonical ${m[1]} (esperado ${DOMINIO}${url})`);
  }
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/ width="\d+"/.test(m[0]) || !/ height="\d+"/.test(m[0])) fallos.push(`${rel}: imagen sin medidas ${m[0].slice(0, 100)}`);
    const src = (m[0].match(/ src="([^"]+)"/) || [])[1] || '';
    if (/^https?:\/\//.test(src)) fallos.push(`${rel}: imagen externa ${src}`);
    else if (src && !existe(src)) fallos.push(`${rel}: falta imagen ${src}`);
  }
  for (const m of html.matchAll(/srcset="([^"]+)"/g)) for (const parte of m[1].split(',')) {
    const u = parte.trim().split(/\s+/)[0];
    if (u && !existe(u)) fallos.push(`${rel}: falta imagen webp ${u}`);
  }
  if (!es404) {
    const bloques = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
    if (!bloques.length) fallos.push(`${rel}: sin datos estructurados`);
    for (const b of bloques) {
      try {
        const tipos = (JSON.parse(b)['@graph'] ?? []).map((n) => n['@type']);
        for (const t of ['Organization', 'WebSite', 'WebPage']) if (!tipos.includes(t)) fallos.push(`${rel}: falta ${t} en los datos estructurados`);
        if (rel !== 'index.html' && !tipos.includes('BreadcrumbList')) fallos.push(`${rel}: faltan las migas en los datos estructurados`);
      } catch { fallos.push(`${rel}: datos estructurados con JSON roto`); }
    }
  }
  // Enlaces internos: cada página enlazada tiene que existir (17-11-2026: había 17 destinos
  // rotos en las tarjetas, copiados del original, en unas 270 páginas cada uno)
  for (const m of html.matchAll(/<a\b[^>]*href="(\/[^"#?]*)/g)) {
    const u = m[1];
    if (/^\/(img|diseno|estilos)\//.test(u) || /\.\w{2,4}$/.test(u)) { if (!existe(u)) fallos.push(`${rel}: enlace a un fichero que no existe ${u}`); continue; }
    // Distinguiendo mayúsculas (en Windows /arquitectura-Barroca/ «existe»; en Netlify, no)
    let ruta; try { ruta = decodeURI(u); } catch { ruta = u; }
    if (!rutasPublicadas.has(ruta)) enlacesRotos.set(u, (enlacesRotos.get(u) ?? 0) + 1);
  }
  // Hasta la Fase 7 (site.indexar = false), todo con noindex. Después, solo legales, gracias y 404.
  const sinIndice =/<meta name="robots" content="noindex/.test(html);
  const debeIndexarse = site.indexar && !es404 && url !== '/gracias/' && !legales.has(url) && !sinIndexar.has(url);
  if (debeIndexarse && sinIndice) fallos.push(`${rel}: lleva noindex y debería indexarse`);
  if (!debeIndexarse && !sinIndice) fallos.push(`${rel}: debería llevar noindex`);
  // Fase 3: la cabecera y el menú móvil son de esta web (y, desde la Fase 4, el bloque «Más páginas de…», con los nombres de sus páginas) (menus.json tiene «Contenedores Marítimos»):
  // el resto de otra web se busca fuera de ellos
  const sinMenus = texto === '' ? '' : html.replace(/<header id="site-header"[\s\S]*?<\/header>|<nav id="menu-movil"[\s\S]*?<\/nav>\s*(?=<main)|<nav class="relacionadas"[\s\S]*?<\/nav>/g, '').replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ');
  // Las páginas rehechas a petición de Yama (la portada nueva) enlazan a las páginas de esta web
  // con su nombre («Contenedores Marítimos Valencia»): no son restos de otra web.
  if (!rediseñadas.has(url.replace(/^\/|\/$/g, '')) && /dearquitectura|contenedores ?mar[ií]timos|casascontenedores/i.test(sinMenus)) {
    const ref = path.join('referencia', (url.replace(/^\/|\/$/g, '') || 'index').replace(/\//g, '__') + '.html');
    if (!(fs.existsSync(ref) && /dearquitectura|contenedores ?mar[ií]timos|casascontenedores/i.test(fs.readFileSync(ref, 'utf8')))) fallos.push(`${rel}: resto de otra web (contenedores) que no estaba en el original`);
  }
}
// Fotos de fondo y tipografías que piden los estilos: tienen que existir.
const hojas = ['dist/diseno/base.css', ...fs.readdirSync('dist/diseno').filter((f) => /^post-\d+\.css$/.test(f)).map((f) => `dist/diseno/${f}`)];
const pedidas = new Set();
for (const h of hojas) for (const m of fs.readFileSync(h, 'utf8').matchAll(/url\(\s*['"]?(\/(?:img|estilos|diseno)\/[^'")?#]+)/g)) pedidas.add(m[1]);
for (const u of pedidas) if (!existe(u)) fallos.push(`estilos: falta ${u}`);

// Lanzamiento (Fase 7): robots.txt con el mapa solo cuando se indexa; y nunca indexar
// sin analítica ni anuncios (en contenedoresmaritimos se lanzó sin analítica).
const robots = fs.existsSync('dist/robots.txt') ? fs.readFileSync('dist/robots.txt', 'utf8') : '';
if (!robots) fallos.push('falta robots.txt');
if (/^Disallow:\s*\/\s*$/m.test(robots.split(/User-agent: AdsBot/)[0])) fallos.push('robots.txt bloquea toda la web');
const conMapa = robots.includes(`Sitemap: ${DOMINIO}/sitemap.xml`);
if (site.indexar && !conMapa) fallos.push('robots.txt sin la línea del sitemap');
if (!site.indexar && conMapa) fallos.push('robots.txt anuncia el sitemap antes del lanzamiento');
const portada = fs.readFileSync('dist/index.html', 'utf8');
if (site.indexar) {
  // lanzar_sin_ga4: excepción aprobada y escrita en site.json (la web vieja tampoco medía nada)
  if (!site.analytics.lanzar_sin_ga4 && !portada.includes(`gtag/js?id=${site.analytics.confirmados.ga4}`)) fallos.push('se indexa sin GA4 (pasar analytics.confirmados.ga4 a analytics.ga4)');
  if (!portada.includes(`client=${site.analytics.confirmados.adsense}`)) fallos.push('se indexa sin AdSense (pasar analytics.confirmados.adsense a analytics.adsense)');
}
const adsTxt = fs.existsSync('dist/ads.txt') ? fs.readFileSync('dist/ads.txt', 'utf8') : '';
if (!adsTxt.includes(site.analytics.confirmados.adsense.replace(/^ca-/, ''))) fallos.push('ads.txt no tiene la cuenta de AdSense');

// Enlaces a páginas que no existen. No cuentan como fallo de la migración:
// - los que Netlify lleva a su sitio igual que hacía WordPress: sin la barra final (Netlify la
//   añade) o con una redirección en netlify.toml (mayúsculas, /electricista/urgente-valencia/…);
// - los que ya daban 404 en la web viva (fallos del original, src/data/fallos-original.json):
//   se avisan, hasta que Yama decida.
const toml = fs.readFileSync('netlify.toml', 'utf8');
const redirigidas = new Set([...toml.matchAll(/^\s*from = "(\/[^"*]*)"/gm)].map((m) => m[1]));
const fallosOriginal = JSON.parse(fs.readFileSync('src/data/fallos-original.json', 'utf8'));
const conocidos = new Set(fallosOriginal.enlaces_a_paginas_que_no_existen?.destinos ?? []);
const sinMigrar = new Set(fallosOriginal.paginas_automaticas_de_wordpress_sin_migrar?.paginas ?? []);
let porRedireccion = 0;
// Páginas juntadas en otra (cambios-aprobados.json → paginas_fusionadas): la 301 tiene que estar en
// netlify.toml, con force (para que gane aunque quede el fichero de una compilación vieja).
for (const [de, a] of fusionadas) {
  const bloques = toml.split('[[redirects]]').map((b) => b.replace(/^\s*#.*$/gm, '').replace(/\s+/g, ' ').trim());
  if (!bloques.includes(`from = "/${de}/" to = "/${a}/" status = 301 force = true`)) fallos.push(`/${de}/ está juntada en /${a}/ pero falta su 301 (con force) en netlify.toml`);
  if (existe(`/${de}/index.html`)) fallos.push(`/${de}/ está juntada en /${a}/ pero se sigue publicando`);
}
for (const [u, n] of enlacesRotos) {
  let d; try { d = decodeURI(u); } catch { d = u; }
  if (rutasPublicadas.has(d + '/') || redirigidas.has(u) || redirigidas.has(d)) { porRedireccion += n; continue; }
  if (conocidos.has(u) || conocidos.has(d)) { avisos.push(`enlace a una página que ya no existía en la web viva: ${u} (en ${n} páginas)`); continue; }
  if (sinMigrar.has(u)) { avisos.push(`enlace a una página automática de WordPress que no se migra (pendiente de Yama): ${u} (en ${n} páginas)`); continue; }
  fallos.push(`enlace a una página que no existe: ${u} (en ${n} páginas)`);
}
if (porRedireccion) console.log(`  (${porRedireccion} enlaces llegan a su página por la barra final o una redirección, como en WordPress)`);
// Páginas nuevas (src/data/nuevas): título de 60 letras como mucho y descripción de 160, para que Google no los corte
if (fs.existsSync('src/data/nuevas')) for (const f of fs.readdirSync('src/data/nuevas').filter((x) => x.endsWith('.json'))) {
  const d = JSON.parse(fs.readFileSync(path.join('src/data/nuevas', f), 'utf8'));
  if ((d.titulo_seo || '').length > 60) fallos.push(`${f}: título de ${d.titulo_seo.length} letras (máximo 60)`);
  if ((d.descripcion || '').length > 160) fallos.push(`${f}: descripción de ${d.descripcion.length} letras (máximo 160)`);
}
// Fecha de las páginas rehechas (src/data/fechas-cambios.json, auditoría SEO 04-12-2026): si un
// fichero vigilado ha cambiado (en git o sin commit) después de la fecha guardada, el mapa del
// sitio diría una fecha vieja.
{
  const hoy = new Date().toLocaleDateString('sv-SE'); // AAAA-MM-DD, hora de aquí
  const git = (args) => { const r = spawnSync('git', args, { encoding: 'utf8' }); return r.status === 0 ? r.stdout.trim() : null; };
  const fc = JSON.parse(fs.readFileSync('src/data/fechas-cambios.json', 'utf8'));
  const cambios = fc.grupos;
  // sin_efecto: cambios de un fichero común que no cambian lo que pintan esos grupos (grupo → fichero → fecha)
  for (const [grupo, { fecha, vigila }] of Object.entries(cambios)) {
    const deFichero = vigila.map((v) => {
      const u = git(['status', '--porcelain', '--', v]) ? hoy : git(['log', '-1', '--format=%cs', '--', v]);
      return u && u <= (fc.sin_efecto?.[grupo]?.[v] ?? '') ? '' : u;
    });
    const ultimo = deFichero.includes(null) ? null : deFichero.sort().at(-1);
    if (ultimo == null) { avisos.push('fechas-cambios: no se ha podido preguntar a git'); break; }
    if (ultimo && ultimo > fecha) fallos.push(`src/data/fechas-cambios.json → ${grupo}: dice ${fecha} pero sus ficheros cambiaron el ${ultimo}: pon esa fecha`);
  }
}
fs.mkdirSync('informes', { recursive: true });
fs.writeFileSync('informes/validador.json', JSON.stringify({ paginas: ficheros.length, fallos, avisos }, null, 1));
console.log(`Validador: ${ficheros.length} páginas, ${fallos.length} fallos, ${avisos.length} avisos`);
fallos.slice(0, 15).forEach((x) => console.log('  FALLO ' + x));
avisos.slice(0, 5).forEach((x) => console.log('  AVISO ' + x));
process.exit(fallos.length ? 1 : 0);
