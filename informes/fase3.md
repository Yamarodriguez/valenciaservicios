# Fase 3 — Diseño B (02-12-2026)

Yama pidió «rediseño por favor profesional» (sin webs de referencia) y aprobó la propuesta en 3 páginas
tipo («Apruebo el diseño», 02-12-2026). Capturas de la propuesta: `capturas/propuesta/` (fuera de git).

## Qué es el diseño
- Una sola hoja, `public/diseno/base.css`, para toda la web. La colocación de cada página sigue en
  `public/diseno/post-<id>.css` (solo columnas, anchos, alineación y fotos de fondo).
- Colores del logo (verde #58A078, turquesa #50A8B0), oscurecidos para que el texto se lea:
  tinta #14323a (barra del menú, pie, bandas), turquesa #0e6e78 (enlaces y botones), verde #2e7a50
  (botón «Contacto»), fondo claro #eef5f5. Letra Manrope (`public/diseno/fuentes/manrope.woff2`, del kit).
- Cabecera (`src/components/Header.astro`): logo, lema y botón «Contacto»; debajo, barra oscura con el
  menú de cada apartado (`menus.json`, hasta 4 niveles, `MenuLista.astro`). El menú más largo (11
  apartados) ocupa 2 filas como mucho. Por debajo de 1024 px: botón «Menú» que abre el menú a pantalla
  completa con los apartados plegados (`public/diseno/web.js`).
- Banda clara encima de cada página con las migas y el H1 (en la portada, el H1 solo para Google y
  lectores de pantalla, como en vivo).
- Pie (`Footer.astro`): los mismos textos que en vivo, en 4 columnas, con el logo en blanco.
- Tarjetas: columnas de una fila interior con foto + titular; los listados de categoría, en rejilla
  de tarjetas (sin el autor, la hora ni los comentarios).

## Cambios en `scripts/estilos-diseno.mjs` (colocación por página)
- `text-align: justify` fuera (dejaba huecos grandes entre palabras): el texto va a la izquierda.
- Las columnas con foto de fondo y texto encima también llevan la capa oscura (antes solo las secciones).
- La textura de cemento gris (`Diseño-sin-título-5.png`, 309 usos) y los degradados se cambian por
  colores de la marca: oscuro (texto en blanco) o claro.

## Decisiones (src/data/diseno.json, se cambian ahí)
Yama no contestó a los puntos 4-8 por separado; la propuesta aprobada los lleva así:
4. Las 18 páginas «lienzo» (sin cabecera en vivo; 14 tampoco pie) llevan cabecera y pie
   (`cabecera_en_todas`). Incluye las de Argentina (Santa Fe, Rosario…), con el menú de Valencia.
5. Migas visibles (`migas_visibles`).
6. Menú del móvil: botón «Menú», apartados plegados.
7. Listados sin el autor: el enlace a /author/aire/ se quita como cambio aprobado
   (`cambios-aprobados.json` → `quitar_enlaces`, que también aplica `erratas.mjs` al comparar) y el CSS
   oculta la línea.
8. Anuncios de Google: igual que en vivo (automáticos), se activan en la Fase 7.
Sin contestar: teléfono 666 171 391 en la cabecera (no se pone sin confirmar).

## Comprobaciones (02-12-2026)
- `scripts/visual.mjs` copiado del kit, con 11 páginas tipo de esta web y la vista de 1100 px.
- `npm run todo`: TODO A 0 (validador 0 fallos y 135 avisos, los del original; encabezados, contenido,
  SEO y maquetación 0 diferencias; 528 URL de Google, 0 fallos).
- `npm run todo:visual`: 0 404, 0 de contraste, 0 desbordes (422 grupos de texto, a 1400, 1100 y 390 px).
- Arreglado por el camino:
  - el validador buscaba «contenedores marítimos» (resto de otra migración) también en el menú; ahora
    mira fuera de la cabecera, porque es un apartado del menú de esta web;
  - palabras largas que se salían en columnas estrechas del móvil: se parten (`overflow-wrap`).

## Estado
Main publicado (02-12-2026): commit 6c501d2 subido con el visto bueno de Yama («Sí, súbelo»); el hook pasó
`npm run todo` a 0. valenciaservicios.netlify.app sirve el diseño nuevo, con noindex, a los 90 s.
