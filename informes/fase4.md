# Fase 4: SEO y datos (02-12-2026)

Yama pidió «haz el seo y aeo de todo». Le hice 10 preguntas y contestó «sigue», así que he aplicado mi recomendación en cada una. La lista de abajo dice qué se decidió así: se puede cambiar cualquiera.

## Resultado
- `npm run todo`: a 0 (validador 516 páginas · encabezados, contenido y maquetación 507 · SEO 515 · 528 URL de Google).
- `npm run todo:visual`: a 0 (0 404, 0 contraste, 0 desbordes).
- `npm run auditar` (nuevo): **0 fallos**. Compila aparte, en `dist-auditoria/`, una copia con el interruptor de Google encendido. Esa copia no se sube y `site.json` no se toca.
  - 515 páginas, todas indexables.
  - 0 sin título, descripción, canónica u `og:image`; 0 con más de un H1; 0 sin H1.
  - 0 páginas a las que no llega ningún enlace (antes, 208).
  - Datos para Google: Organization, WebSite y WebPage en 515 · migas en 514 · preguntas frecuentes (FAQPage) en 46 · artículo (BlogPosting) en las 140 entradas.
  - Mapa: 504 URL, todas existen y ninguna lleva noindex. `llms.txt`: 505 páginas, todas con descripción.
  - Avisos (no son fallos): 0 títulos repetidos; 2 descripciones repetidas.
    - La de la portada en 3 páginas vacías del original (/lamparas/, /pdrgpd-politica-privacidad/, /reformas/cambio-de-banera-por-plato-de-ducha/).
    - Una que ya se repetía en vivo (/limpieza/ y /limpieza-valencia/).

## Qué se ha hecho
1. **Datos de la empresa** (`src/data/site.json`, cada dato con su fuente al lado):
   - teléfono +34 666 171 391, WhatsApp, correo administracion@valenciaservicios.com (el de las legales);
   - horario 24 horas (el del pie);
   - descripción (la de Google de la portada);
   - zona de trabajo: provincia de Valencia y Argentina.

   Sin dirección y sin redes sociales.
2. **Datos estructurados** (`src/layouts/Base.astro`, `src/pages/[...slug].astro`):
   - Organization con teléfono, correo, zona y horario de atención;
   - WebPage con su foto y su país (Argentina en las 15 páginas de `src/data/paises.json`);
   - BlogPosting en las entradas;
   - FAQPage con los desplegables que ya son preguntas (`src/lib/faq.ts`). No se añade ningún texto.
3. **Descripciones que faltaban (27)** (`src/lib/seo.ts`):
   - el principio del primer párrafo de la propia página;
   - en los listados, «Categoría: artículos de Servicios valencia (página N)»;
   - si la página no tiene texto, la de la portada.

   Las 488 que ya tenían descripción siguen igual. `comparar-seo.mjs` lo comprueba.
4. **Foto para compartir (`og:image`) en todas**: la del original si la había; si no, la foto destacada o la primera foto de la página; si no hay ninguna, el logo. Lleva sus medidas, y las entradas van como artículo (`og:type article` con fechas).
5. **llms.txt** (`/llms.txt`, nuevo): resumen para los buscadores con IA.
   - Contacto arriba.
   - Todas las páginas que van a Google, agrupadas por servicio (`src/lib/grupos.ts`), cada una con su descripción.
6. **robots.txt**: como el de la web viva, deja entrar a todos los buscadores, también a los de IA. Quitado el bloqueo de AdsBot que traía el kit de otra web. El mapa se anuncia solo con el interruptor encendido.
7. **Mapa del sitio**: ya llevaba fechas y fotos desde la Fase 2. Sin cambios.
8. **Bing**: la web vieja no tenía verificación (ni en la portada ni en los DNS), así que no hay nada que copiar. En la Fase 7 se puede dar de alta importando Search Console.
9. **Legales**: se publican con el texto de la web viva, que ya trae titular, NIE, correo y dirección. La dirección no cuadra («finestrat, código postal 46004 de valencia») y está pendiente de Yama.
10. **Consentimiento de Google para Europa**: no hace falta código. Lo pone la etiqueta de AdSense (que se enciende en la Fase 7) cuando Yama activa en AdSense el mensaje de **Privacidad y mensajes → RGPD**.

## Decidido por recomendación (Yama: «sigue», 02-12-2026). Para cambiarlo
| Pregunta | Qué se ha hecho | Dónde se cambia |
|---|---|---|
| 1 Titular | Legales tal cual; ninguna dirección en los datos de Google | Dirección buena → texto de las legales (cambio aprobado) |
| 2 Teléfono | En los datos y **en la cabecera** (en el móvil, botón de llamar) | `diseno.json` → `telefono_cabecera` |
| 3 WhatsApp | **119 botones `wa.me/666171391` arreglados a `wa.me/34666171391`** (sin el 34 no abrían el chat; otros 43 ya lo llevaban). Correo de las legales y horario 24 h | `cambios-aprobados.json` → `enlaces_externos` |
| 4 GA4 | Vacío: no hay ningún G- a la vista | `site.json` → `analytics.confirmados.ga4` |
| 5 Aviso de Europa | Lo activa Yama en AdSense | — |
| 6 Países | A: todo en la raíz, mismas URL; Argentina marcada en los datos | `paises.json` |
| 7 Títulos | A: los de ahora. En la web nueva no hay títulos repetidos; 27 descripciones sacadas del texto | `seo-aprobado.json` |
| 8 Repetido | A: se deja | — |
| 9 Sin clics | A: siguen en Google | `cambios-aprobados.json` → `paginas_sin_indexar` |
| 10 AEO | A: llms.txt, datos, robots. Sin reescribir textos (después del lanzamiento, con visto bueno) | — |
| Nuevo | **Bloque «Más páginas de…»** debajo del contenido: 6 enlaces a páginas del mismo servicio. Arregla las 208 páginas sin enlaces y no toca el texto | `diseno.json` → `relacionadas` |

## Ficheros
- Nuevos:
  - `scripts/auditar-seo.mjs` (`npm run auditar`);
  - `src/lib/faq.ts` y `src/lib/grupos.ts`;
  - `src/pages/llms.txt.ts`;
  - `src/components/Relacionadas.astro`;
  - `src/data/paises.json`.
- Cambiados:
  - `site.json`, `diseno.json`, `cambios-aprobados.json`;
  - `seo.ts`, `indexar.ts`, `Base.astro`, `Header.astro`, `[...slug].astro`, `robots.txt.ts`, `base.css`;
  - `extraer-xml.mjs` y `erratas.mjs` (enlaces externos), `comparar-seo.mjs` (descripciones rellenadas y `og:image`), `validar.mjs` (no mira el bloque nuevo);
  - 97 páginas en `src/content/pages/` (solo el enlace de WhatsApp).

## Sin comprobar
- Los datos estructurados no se han pasado por la prueba de resultados enriquecidos de Google: se comprueba con la web publicada.
- Teléfono y WhatsApp: no se ha llamado ni escrito al número.

## Estado
Main publicado: commit 43f4ac8 con el visto bueno de Yama («Sí, súbela», 02-12-2026). En valenciaservicios.netlify.app ya están /llms.txt, el robots nuevo, el teléfono en la cabecera, el bloque «Más páginas de…» y la og:image, y todo sigue con noindex.

## Después: diseño encajonado (02-12-2026, pedido por Yama: «se ve feo el diseño, lo quiero encajonado y analízalo bien»)
Análisis de las capturas a 1400, 1100 y 390 px, con medidas en el navegador:
1. **Anchos sin orden.** La cabecera medía 1224 px. Las secciones de Elementor, unas 1385 (hasta el borde), otras 1224 y otras 1160, así que cada bloque empezaba en un sitio distinto.
   - **Ahora:** la web va en una caja blanca centrada de 1280 px como mucho, con sombra, sobre fondo gris claro.
   - Todas las secciones tienen el mismo margen lateral que la cabecera; sus fondos y fotos llenan la caja.
   - Interruptor: `diseno.json` → `encajonado`.
2. **Huecos blancos de 100 a 280 px.**
   - Los espaciadores de Elementor (hasta 155 px) se quedan en 32 px como mucho.
   - Las secciones que solo llevan espaciadores (2.548 en toda la web) ya no se pintan; siguen en el HTML.
   - Excepción: las 3 franjas de foto de las páginas de fotógrafo, cuya altura la dan los espaciadores, se quedan como estaban (`estilos-diseno.mjs`).
3. **Tarjetas invisibles en «PROFESIONALES» (portada) y en cualquier tarjeta sobre foto.** Su texto es blanco y el diseño les ponía fondo blanco. Ahora son translúcidas (`estilos-diseno.mjs`).
4. **Títulos partidos a mitad de palabra** en filas de 7 u 8 tarjetas («acondicionad / os»). Ahora tienen letra más pequeña en columnas estrechas y se parten con guion.
5. **Barra de desplazamiento gris** bajo la fila de iconos de la portada (4 fotos que no cabían por 58 px). Con 4 o menos caben en la fila; con más, la barra es fina.

Comprobado: `npm run todo`, `npm run todo:visual` y `npm run auditar` a 0. Capturas: `capturas/antes-ahora-portada.png`, `capturas/ahora-santa-fe.png` y `capturas/ahora-portada-movil.png`.

Estado: main publicado. Commit 319b0da con el visto bueno de Yama («Sí, súbelo», 02-12-2026). Comprobado en valenciaservicios.netlify.app: la caja y su estilo están, y todo sigue con noindex.
