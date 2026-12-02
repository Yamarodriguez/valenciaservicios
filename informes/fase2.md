# Fase 2 — Motor (01-12-2026)

Estado: **main publicado en netlify.app** (https://valenciaservicios.netlify.app, con `noindex`), 02-12-2026.
`npm run generar` y `npm run todo` dan 0. `npm run comprobar:web -- https://valenciaservicios.netlify.app`
da 0 fallos: 456 páginas y 24 fotos de Search Console, 504 URL del sitemap, las 29 redirecciones (301),
robots.txt sin mapa y una página inexistente da 404. Repositorio: https://github.com/Yamarodriguez/valenciaservicios.

## Resultado
| Comprobación (`npm run todo`) | Resultado |
|---|---|
| Compilar | 516 páginas (504 + 11 páginas siguientes de los listados + 404) |
| Validar | 0 fallos · 136 avisos (fallos del original, abajo) |
| Encabezados | 507 páginas, 0 diferencias |
| Contenido (texto, fotos, enlaces, formularios, mapas, menú) | 507 páginas, 0 diferencias |
| SEO (título, descripción, mapa) | 515 páginas, 0 diferencias · 504 en sitemap.xml |
| Maquetación | 65.880 elementos de Elementor con las mismas clases y orden, 0 diferencias |
| URL de Google (nuevo, `scripts/comprobar-urls.mjs`) | 528 URL (mapa viejo + Search Console + 301 vivas): 501 existen, 3 redirigen, 24 fotos → /img/, 0 fallos |

Todas las páginas llevan `noindex` (interruptor de Google apagado) y robots.txt no anuncia el mapa.
Captura a 1400 y 375 px de portada, /electricista/en-alfafar/ y /precio-contenedor-escombros-valencia/:
se lee bien, sin desbordes, un H1 y ninguna foto rota.

## Lo que se encontró (y cómo se resolvió sin tocar el original)
1. **La web usa las secciones y columnas antiguas de Elementor**, no los contenedores del kit. El extractor
   guarda ahora sección › columna › widget, y toma de `referencia/` las clases exactas y el hueco entre
   columnas de cada elemento. Lo que Elementor guarda pero la web viva no pinta (42 barras laterales,
   titulares vacíos…) no se publica.
2. **6 URL no enseñan su página en vivo, sino el listado de la categoría** del mismo nombre
   (WordPress quita «/category/»): /instalacion/, /electricista/, /reformas/, /presupuesto/,
   /servicios-electricos/ (está en el menú) y /interruptores-electricos/ (vacía: «Actualemente no hay
   publicaciones…»). Se publica el listado tal cual, con sus páginas siguientes (/instalacion/page/2/
   a /8/, /electricista/page/2/ a /5/), bajadas con `scripts/bajar-archivos.mjs`. El contenido de
   Elementor de esas 6 páginas, que nadie ve hoy, queda guardado (`elementor_sin_pintar`). Por eso
   /interruptores-electricos/ enseña el menú principal.
3. **18 páginas no tienen cabecera ni menú en vivo** (plantilla «lienzo»: Argentina, Santa Fe, Rosario,
   Moncada, Alfafar, Almàssera…) y **14 de ellas tampoco pie**. Se copian igual. (CLAUDE.md decía «otro
   pie»: en realidad no tienen ninguno.)
4. **Shortcodes**: 800 widgets con shortcode (formulario emergente vacío en 501, Content Views, textos
   legales del plugin…) y los 95 formularios se pintan con el HTML de la web viva. Los formularios aún
   no envían a ningún sitio (`data-pendiente="fase-5"`).
5. **Fotos**: 3.744 fotos usan el mismo recorte que sirve la web viva (foto-240x300.jpg, miniaturas de
   elementor/thumbs/); si solo se bajó un recorte, se usa el más grande. 1.670 medidas y 4.224 webp.
6. Lo que hace WordPress al pintar, copiado: «2x1» → «2×1», `TEL:` → `tel:`, espacios de enlace → %20,
   `http://` delante de enlaces sin protocolo, alt de los carruseles desde el título de la foto.
7. **Asset CleanUp**: de las páginas con Elementor, solo 2 no tienen `post-<id>.css`. /contenedores-maritimos-valencia/
   sale de la caché (`estilos-diseno.mjs` ya la lee); /aviso-legal/ no tiene reglas propias en ningún sitio.
8. Windows bloquea el binario nativo de rollup («Control de aplicaciones»): se usa `@rollup/wasm-node`
   (en package.json). Netlify compila igual.

## Redirecciones (netlify.toml, 29 reglas)
- Fotos /wp-content/uploads/* → /img/*, mapas de Yoast → /sitemap.xml, /feed/ → /, /category/* → /*.
- Las 3 de `redirecciones-vivas.json` (pintor-elche/gandia/paterna → pintores-en-…), con `force`.
- 17 comprobadas una a una en la web viva (`scripts/redirecciones-desde-vivo.mjs`,
  `informes/redirecciones-comprobadas.json`): enlaces del contenido que solo funcionan porque WordPress
  redirige o no distingue mayúsculas (/electricista/urgente-valencia/ → /electricista-valencia/,
  /instalacion/aire-acondicionado-ALZIRA/ → …-alzira/, /electricista/valencia → /electricista/picassent/…).
  Se copia el destino que da hoy WordPress, aunque sea raro (picassent).
- Netlify añade la barra final sola: 400 enlaces sin barra llegan igual que en WordPress.
- **Falta la lista completa del plugin de redirecciones** (pendiente de Yama).

## Fallos del original que se dejan igual (avisos del validador)
- Shortcodes que se ven como texto en vivo: `[pt_view …]` en 117 páginas, `[raptienda …]` en 9,
  `[amazon …]` y `[wpas_products …]` en 1 cada uno.
- Enlaces a páginas que dan 404 ya en vivo: /presupuesto/de-pintura/ (34), /medidas-de-contenedor(/) (28),
  /casas-de-contenedores-argentina/ (2), /construccion-piscinas-Xàtiva-jativa/ y -chirivella/ (1).
- «Lorem ipsum» por defecto de Elementor visible en /fotografo-modelo-valencia/.
- Páginas automáticas de WordPress que no se migran: /author/aire/ (enlazada en la línea de autor de
  los listados, 127 veces) y /empresa/reformas-valencia/ (1). No están en el mapa ni en Search Console.

## Añadido por el kit (no estaba en vivo)
- H1 = título de la página donde no había H1 (494 páginas; en vivo la cabecera del tema estaba apagada).
- canonical en las 9 URL que no lo tenían, Open Graph básico (título, URL) y datos estructurados
  (Organización, Web, Página y migas). Las migas visibles son de la Fase 3.
- Fuera del pie: «Copyright - WordPress Theme by OceanWP» (la web ya no es WordPress).

## Ficheros
- Nuevos: `scripts/bajar-archivos.mjs`, `redirecciones-desde-vivo.mjs`, `comprobar-urls.mjs`;
  `src/lib/fotos.ts`, `src/components/MenuLista.astro`; `src/data/site.json`, `cambios-aprobados.json` (vacío),
  `fallos-original.json`, `seo-aprobado.json` (vacío), `imagenes.json`.
- Adaptados del kit: extractor, plantilla, cabecera, pie, Nodo/Widget, Foto, comprobadores, netlify.toml.
- `public/diseno/base.css` es **provisional** (solo colocación y lectura): el diseño B es de la Fase 3.

## Vídeos comprimidos (decidido por Yama el 01-12-2026)
- Los 16 vídeos de `public/img` (942 MB) se han comprimido con el mismo nombre y la misma dirección:
  ahora ocupan **269 MB** (H.264 a 720p, CRF 26, audio AAC 96k, preparados para empezar a verse antes de
  bajarse enteros). Si alguno no bajaba al menos un 20 %, se quedaba el original: no ha hecho falta con ninguno.
  Los más pesados (32 MB) son los 3 de 2 min 18 s (electricista-ibiza, electricista-valencia, reformas-electricas).
- Comparado un fotograma original/comprimido: no se nota la diferencia.
- Originales guardados en `origen/videos-originales/` (no va a git) por si hay que volver atrás.
- Herramienta: FFmpeg 9.0.2 de Gyan, instalado con winget con el visto bueno de Yama.
- `public/img` pasa de 1,2 GB a **498 MB**. `npm run todo` sigue a 0.

## Pendiente para publicar en netlify.app
- GitHub y Netlify sin decidir. Con los vídeos comprimidos, `public/img` (498 MB) puede ir a git:
  ningún fichero pasa de 50 MB.
