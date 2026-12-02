# Fase 1 — Bajar todo (01-12-2026)

Estado: **local** (sin commit).

## Recuentos
| Qué | Inventario | Fase 1 |
|---|---|---|
| Páginas publicadas | 367 | 367 |
| Entradas publicadas | 140 | 140 |
| Con Elementor / sin Elementor | 499 / 8 | 499 / 8 |
| HTML de referencia (`referencia/`) | 507 | 504 + 3 que redirigen (ver abajo) |
| SEO real (`src/data/seo.json`) | — | 507 |
| Fotos (`public/img/`, misma ruta que `/wp-content/uploads/`) | — | 1.686 bajadas (1,1 GB) de 1.696; 10 rotas en el original |
| Estilos (`estilos-wordpress/`) | — | 1.091 hojas + 198 tipografías e iconos; 20 no existen en vivo |

## Cada falta explicada
1. **3 páginas sin HTML propio:** /pintor-elche/, /pintor-gandia/ y /pintor-paterna/ están publicadas en el XML, pero la web viva las redirige (301) a /pintores-en-elche/, -gandia/ y -paterna/. Su HTML (que era el del destino) está apartado en `origen/vivo/redirigidas/`. Lista en `informes/redirecciones-vivas.json`: en la Fase 2 se mantiene la 301. Su SEO sale de Yoast.
2. **10 fotos dan 404 ya en la web de hoy** (rotas en el original, `informes/fallos-fotos.json`): cuadro-electrico (.jpg y .jpeg), electricista-en-valencia, en-alboraya, pintor-Alboraya y 5 de casas prefabricadas (en 6–8 páginas cada una). Ninguna tiene visitas en Search Console.
3. **20 hojas `post-<id>.css` no existen** (`informes/fallos-estilos.json`): 8 son las páginas sin Elementor, 3 las que redirigen y 9 (post-7, /electricista/, /instalacion/, /reformas/, /presupuesto/…) no las pide la web viva: Asset CleanUp junta los estilos en `wp-content/cache/asset-cleanup/` (ya bajado) o los mete en el HTML (sin comprobar página a página). **Fase 2:** `estilos-diseno.mjs` tendrá que leer también esos ficheros de caché y los `<style>` del HTML.

## Cambios en las herramientas del kit
- Dominio con **www** (`https://www.valenciaservicios.com`) en `astro.config.mjs`, `bajar-fotos`, `bajar-estilos` y `seo-desde-referencia`: la web sin www redirige a www y los enlaces de las hojas de estilo usan www. El resto de `kit/` sigue sin www: cambiarlo al copiar cada fichero.
- `extraer-xml.mjs`:
  - la entrada de piscina usa la URL viva **/reformas/de-piscina-valencia/** (el XML dice /empresa/reformas-valencia/de-piscina-valencia/);
  - los XML no traen los nombres de los menús, así que se agrupan por número (`menu-427`…).
- `bajar-fotos.mjs` lee Search Console de `origen/search-console/`; `bajar-estilos.mjs` toma los estilos en línea de la portada; `seo-desde-referencia.mjs` usa «Servicios valencia» como nombre del sitio (así acaban los títulos por defecto).

## Menús (`src/data/menus.json`)
- 9 menús según la página: principal (48 enlaces; los menús 17 y 426 son el mismo), 427 (22), 429 (17), 434 (9), 435 (24), 436 (9), 438 (8) y 439 (29). Más el pie: cookies, privacidad y aviso legal.
- Excepción: **/interruptores-electricos/** tiene elegido el menú 439, pero en vivo enseña el principal. En la Fase 2 se usa el que se ve.
- 14 páginas (las de Argentina/Santa Fe, más /termo-electrico-murcia/, /electricista/electricista-moncada/, /electricista/en-alfafar/ y /electricista/en-almassera/) tienen otro pie, de Elementor Header & Footer, en lugar del pie de OceanWP.

## SEO
- Título y descripción reales de las 507. Ninguna tiene `noindex`.
- 16 sin descripción: aviso-legal, cookies, más información sobre las cookies, privacidad, pdrgpd, lamparas, /electricista/, /instalacion/, /reformas/, /presupuesto/, /proyectos/, /servicios-electricos/, /interruptores-electricos/, /electricista-valencia/promocion-interruptores/, /instalacion-aire-acondicionado/equipos/ y cambio de bañera por plato de ducha.
- **La web viva no tiene ninguna etiqueta Open Graph** (`og:title`, `og:image`…): Yoast las tiene apagadas. En la Fase 4 se decide si se ponen.
- 9 URL sin `canonical` en vivo (aviso legal, cookies, /electricista/, /instalacion/, /interruptores-electricos/…).

## robots.txt, ads.txt y mapas (`origen/vivo/`)
- robots.txt: solo bloquea /wp-admin/ y apunta a `sitemap_index.xml`.
- ads.txt: `google.com, pub-7333712322602518, DIRECT, f08c47fec0942fa0`, ya copiado a `public/ads.txt`.
- Mapas: page (364) + post (140). Coinciden con lo extraído salvo /aviso-legal/, /cookies/ y /mas-informacion-sobre-las-cookies/, que no están en el mapa. Los mapas elementskit_content y oceanwp_library traen 1 pieza de plantilla cada uno (sin visitas): no son páginas y no se migran.
- No hay llms.txt (404).

## Entorno
- Astro 4.16.7 funciona con Node 24. sharp carga bien, aunque npm avisó de que no ejecutó su script de instalación.
- **Tamaño:** `public/img/` ocupa 1,1 GB y `estilos-wordpress/` 179 MB. Antes del primer commit hay que decidir qué se sube (`.gitignore`).
