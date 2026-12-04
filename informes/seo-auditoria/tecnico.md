# Auditoría SEO técnica — valenciaservicios.com (Astro 4.16, Netlify)

Fecha: 04-12-2026. Estado: **solo lectura**; no se ha tocado nada del proyecto (ni local, ni commit, ni main).

**Alcance.** Se rastreó `dist-auditoria/` (la compilación con el interruptor de Google encendido) como si fuera `https://www.valenciaservicios.com`: 516 páginas HTML + `404.html`, `sitemap.xml`, `robots.txt` y `llms.txt`. Además se revisó el código (`Base.astro`, `[...slug].astro`, `seo.ts`, `faq.ts`, `grupos.ts`, `migas.ts`, `Relacionadas.astro`, `Header/Footer.astro`, `robots.txt.ts`, `sitemap.xml.ts`, `404.astro`, `llms.txt.ts`, `netlify.toml`, `astro.config.mjs`, `site.json`, `diseno.json`, `seo-aprobado.json`, `fallos-original.json`). También se hicieron unas pocas peticiones de solo lectura a `valenciaservicios.netlify.app` (códigos de estado y cabeceras) y se cruzaron los datos con `origen/search-console/paginas.csv` (16 meses).

**Scripts y datos** (en esta misma carpeta): `rastrear.mjs` → `paginas.json`; `analizar.mjs` → `resultados.json`, `prof4.json`; `familias-gsc.mjs`.

**Cómo leer cada punto.** «Original» = viene del contenido de WordPress que se conserva tal cual: hace falta el visto bueno de Yama (se apunta en `cambios-aprobados.json` o `seo-aprobado.json`). «Plantilla» = código o datos nuevos de la migración: se puede cambiar sin tocar textos.

Los cortes de longitud (títulos de 30 a 60 caracteres, descripciones de 120 a 155, contenido pobre por debajo de 300 palabras y parecido igual o mayor que el 80 %) son **heurísticos de esta auditoría, no reglas de Google**.

---

## 0. Interruptor de Google y riesgo de fuga al lanzar

Lo que se ve en el código (**Observado**):

- Hay un solo interruptor: `src/data/site.json:30` `"indexar": false`. De él salen:
  - el noindex (`src/lib/indexar.ts:12` → `src/layouts/Base.astro:42` `const noindex = !indexar || !indexarSitio;` y `:76` `<meta name="robots" content="noindex, follow" />`);
  - la línea `Sitemap:` de robots (`src/pages/robots.txt.ts:12`).
- En `dist/` (la compilación normal), las 516 páginas llevan noindex y `robots.txt` no tiene `Sitemap:`. En `dist-auditoria/` solo la 404 lleva noindex y robots anuncia el mapa. Es correcto.
- No hay `X-Robots-Tag` en `netlify.toml` ni `Disallow` en robots. Ninguna canónica, `og:url`, miga ni enlace apunta a `netlify.app`: todas salen de `site.dominio` (`www`).
- **Encender Google no es un único cambio.** En `netlify.toml:18-23`, la redirección `https://valenciaservicios.netlify.app/*` → `https://www.valenciaservicios.com/:splat` está **comentada**. Si se pone `indexar: true` sin descomentarla, la copia de netlify.app queda indexable. El daño es pequeño, porque su canónica ya apunta a `www`, pero es una copia duplicada.
  - **Arreglo (plantilla):** en la Fase 7 hacer los dos cambios en el mismo commit (`site.json` + `netlify.toml`).
  - **Comprobar en Netlify (Necesita verificación):** dominio principal `www`; la versión sin `www` y `http` mandan con 301 a `https://www`; los «deploy previews» y «branch deploys» llevan `X-Robots-Tag: noindex`.
- Fallo latente (**Observado**, hoy sin efecto): `src/pages/sitemap.xml.ts:25` no quita del mapa las páginas cuyo Yoast original decía noindex (`seo.noindex`), mientras que `[...slug].astro:90` sí les pone noindex. Hoy no hay ninguna. El filtro `!p.legal` no hace nada (ninguna página tiene `legal`) y el comentario «las legales llevan noindex» no es cierto: las legales se indexan, como en vivo. Lo mismo pasa en `llms.txt.ts:17` y en `Relacionadas.astro:15`.
  - **Arreglo (plantilla):** sacar a `src/lib/indexar.ts` una función `enGoogle(p)` que incluya `seoDe(p.slug).noindex` y usarla en los cuatro sitios.

---

## A. Arreglos rápidos (poco trabajo)

### A1. Enlaces internos que pasan por una redirección o no llevan barra final — Original
- **Afectadas:**
  - 74 enlaces en 67 páginas pasan por 17 redirecciones de `netlify.toml`. El destino más repetido es `/electricista/urgente-valencia/` → `/electricista-valencia/` (49 enlaces, desde las páginas de boletín). Ejemplo: `/boletin-electrico-albacete/` → `/electricista/urgente-valencia/`.
  - 306 enlaces en 163 páginas no llevan barra final y Netlify los manda con 301. Por ejemplo, `/tienda/termo-electrico-valencia` aparece 152 veces, `/recogida-escombros` 45 y `/contenedor-escombro-precio` 45. Ejemplo: `/calentador-de-agua-valencia/` → `/tienda/termo-electrico-valencia`.
  - 18 enlaces llevan mayúsculas, como `/instalacion/aire-acondicionado-ALZIRA/`.
- **Impacto:** medio-bajo. Cada salto 301 gasta rastreo y diluye un poco la señal. Es fácil de arreglar.
- **Arreglo:** reescribir el `href` al destino final al compilar (el texto visible no cambia), por ejemplo con una tabla en `cambios-aprobados.json` como la de `quitar_enlaces`. Hace falta el OK de Yama porque toca enlaces del original.

### A2. Enlaces rotos — Original (ya catalogados en `fallos-original.json`)
- **Afectadas:** 67 enlaces en 66 páginas van a 7 destinos que no existen:
  - `/medidas-de-contenedor` (26 enlaces);
  - `/presupuesto/de-pintura/`;
  - `/casas-de-contenedores-argentina/`;
  - `/construccion-piscinas-Xàtiva-jativa/`;
  - `/construccion-piscinas-chirivella/`;
  - `/empresa/reformas-valencia/`.

  Ejemplo: `/contenedores-escombros-betera/` → `/medidas-de-contenedor`.
- **Impacto:** medio. Son enlaces a 404 dentro de páginas que traen clics, como las de contenedores.
- **Arreglo:** 301 en `netlify.toml` hacia páginas que sí existen:
  - `/medidas-de-contenedor` → `/medidas-de-contenedores-escombros/`;
  - `/casas-de-contenedores-argentina/` → `/casas-contenedores-argentina/`;
  - `/construccion-piscinas-Xàtiva-jativa/` → `/construccion-piscinas-xativa-jativa/`;
  - `/presupuesto/de-pintura/` → `/presupuesto-pintores/`;
  - el resto, a su página de servicio.

  Es solo configuración, pero hace falta el OK de Yama porque el fichero dice «hasta que Yama decida».

### A3. Redirecciones que mandan «Valencia» a Picassent — Original (copiadas del vivo)
- **Dónde:** `netlify.toml:116-130`. `/electricista/valencia`, `/electricista/VALENCIA/` y `/empresa/reformas/valencia/` mandan a `/electricista/picassent/`. Comprobado en vivo en netlify.app: 301 → `/electricista/picassent/`. Hay 5 enlaces internos que lo usan.
- **Impacto:** bajo-medio. Quien busca un electricista en Valencia acaba en la página de Picassent.
- **Arreglo:** cambiar el destino a `/electricista-valencia/`. Hace falta el OK de Yama.

### A4. Páginas vacías o rotas que Google puede tomar por «404 blando» — Original
- **Afectadas:**
  - `/interruptores-electricos/`: categoría vacía que dice «Actualmente no hay publicaciones en esta categoría». Sale en el menú de 296 páginas.
  - `/lamparas/` (3 palabras).
  - `/reformas/cambio-de-banera-por-plato-de-ducha/` (solo el título).
  - `/instalacion-aire-acondicionado/equipos/`: se ve el shortcode en crudo `[amazon bestseller=»aire acondicionado» …]`.
  - `/pdrgpd-politica-privacidad/` (7 palabras).

  Las cinco están en el mapa del sitio.
- **Impacto:** medio. Google gasta rastreo en ellas y bajan la calidad media del sitio; la de interruptores además recibe el enlace del menú.
- **Arreglo:** dos opciones, a decidir por Yama:
  - redirigir con 301 a la página de servicio más cercana (interruptores → `/electricista-valencia/`; equipos → `/tienda/aire-acondicionado-en-valencia/`; baño → `/reformas/de-bano-valencia/`) y quitarlas del menú;
  - o darles noindex y sacarlas del mapa.

### A5. Dos imágenes con prioridad alta por página — Plantilla
- **Dónde:** `src/components/Header.astro:20`: el logo lleva `fetchpriority="high"` en todas las páginas. Es un PNG de 36 KB a 626×152.
- **Afectadas:** en 486 páginas compite con la foto principal, que también lleva `fetchpriority="high"`.
- **Impacto:** bajo-medio en LCP (lo que tarda en verse lo principal).
- **Arreglo:** quitar `fetchpriority` del logo (dejar `loading="eager"`). Opcional: logo en WebP o SVG.

### A6. Foto principal con carga diferida — Plantilla (listados) / Original (resto)
- **Afectadas:** 19 páginas. La primera foto grande del contenido lleva `loading="lazy"`: los 11 listados (`/electricista/`, `/electricista/page/2/`…, `/instalacion/…`) y algunas sin Elementor, como `/fontanero-en-valencia/` y `/empresa-pintores-valencia/`.
- **Impacto:** bajo-medio en LCP en esas páginas.
- **Arreglo:** en `htmlVivo()` (`src/lib/elementor.ts`), cambiar a `eager` la primera `<img>` de `archivo_html` y `html_vivo`. Es plantilla: no cambia el texto.

### A7. Fecha de última modificación (lastmod) poco fiable — Plantilla
- **Dónde:** `src/pages/sitemap.xml.ts:28` usa `p.modificada_gmt` de WordPress. `Base.astro:62` hace lo mismo con `dateModified`.
- **Afectadas:** 467 de 505 URL tienen fecha de 2020 o 2021. Las páginas que han cambiado de verdad en diciembre de 2026 dicen otra cosa:
  - la portada nueva dice `2023-08-07`;
  - `/termo-electrico-valencia/` (rehecha) dice `2021-01-31`;
  - en total, 81 páginas con la guía de termos añadida y 10 rehechas siguen con fechas de 2021.
- **Impacto:** medio. Google usa `lastmod` solo si es coherente; aquí no avisa de los cambios importantes.
- **Arreglo:** si la página se ha rehecho o ampliado (portada, `termos.json`, `termos-guia.json`, `gas.json`), usar la fecha de ese cambio, guardada en el JSON, en el mapa y en `dateModified`. No poner la fecha de compilación a todas.

### A8. Descripciones de relleno repetidas — Plantilla (fallback) + Original
- **Afectadas:**
  - 4 páginas (`/lamparas/`, `/proyectos/`, `/pdrgpd-politica-privacidad/`, `/reformas/cambio-de-banera-por-plato-de-ducha/`) llevan la descripción de la portada. La pone `src/lib/seo.ts:58` (`return t ? recortar(t) : site.descripcion;`).
  - `/limpieza/` y `/limpieza-valencia/` tienen la misma descripción (original).
  - 43 descripciones tienen menos de 120 caracteres. Son 11 listados automáticos (como «REFORMAS: artículos de Servicios valencia.», 42 caracteres) y 25 páginas `instalacion/aire-acondicionado-<pueblo>` del original.
  - 3 tienen 156 caracteres (despreciable).
- **Arreglo:** el fallback no debería copiar la de la portada; mejor una frase con el nombre de la página. Las originales, con OK de Yama.

### A9. Página 404 con canónica a una URL que no existe — Plantilla
- **Dónde:** `src/pages/404.astro:5`, `canonical={\`https://${site.dominio}/404/\`}`. `/404/` no existe. La 404 sí devuelve 404 (comprobado en netlify.app) y lleva noindex.
- **Arreglo:** que `Base` acepte la canónica opcional y no ponerla en la 404. Impacto mínimo.

### A10. Caché de estilos de 7 días sin versión en el nombre — Plantilla
- **Dónde:** `netlify.toml:10-12` pone `/diseno/*` con `max-age=604800`, y `base.css`, `termo.css` y `post-*.css` no cambian de nombre al cambiar de contenido. Comprobado: netlify.app sirve `base.css` con `public,max-age=604800`.
- **Impacto:** tras cada cambio de diseño, un visitante que vuelve puede ver el HTML nuevo con el CSS viejo durante una semana, lo que puede romper la maquetación.
- **Arreglo:** añadir `?v=<hash>` a las hojas en `Base.astro:91-93`, o usar `max-age=0, must-revalidate` (o un plazo corto) para `/diseno/*`.

### A11. Vídeos sin imagen de portada — Plantilla (widget de vídeo)
- **Afectadas:** 125 vídeos en 122 páginas, todos sin `poster` y con `preload="metadata"`. Suman 269 MB distintos; el mayor, `/img/2021/08/electricista-valencia.mp4`, pesa 32,6 MB y está en `/electricista-valencia/`.
- **Arreglo:** `poster` (un fotograma en WebP) y `preload="none"`. No cambia el contenido.

### A12. Detalles menores — Plantilla
- Los enlaces legales del pie llevan `rel="nofollow"` (`Footer.astro:24`), 1.548 enlaces. No hace falta, pero no hace daño.
- Faltan `X-Content-Type-Options`, `Referrer-Policy` y `frame-ancestors`. Netlify ya envía HSTS. No influye en el SEO.

---

## B. Asuntos de fondo (estratégicos)

### B1. Páginas casi iguales por pueblo y riesgo de «páginas puerta» — Original
Se comparó el texto de `<main>` por trozos de 5 palabras (Jaccard). En todo el sitio, 243 de 516 páginas tienen una gemela con un parecido igual o mayor que el 80 %. Clics de Search Console en 16 meses:

| Familia | Págs. | Parecido mediano | Págs. con gemela ≥80 % | Palabras (mediana) | Clics 16 m |
|---|---|---|---|---|---|
| boletin-electrico-<ciudad> (Ponferrada, Vigo, Gijón, Cádiz…) | 41 | 83 % | 40 | 862 | 24 |
| electricista/<barrio> | 42 | 69 % | 19 | **265** | 20 |
| instalacion/aire-acondicionado-<pueblo> | 64 | 72 % | 45 | 954 | 447 |
| termo-electrico-<pueblo> | 64 | 63 % | 42 | 537 | 87 |
| contenedor(es)-<pueblo> | 52 | 75 % | 33 | 886 | **1.105** |
| casas-prefabricadas-<zona> | 8 | 90 % | 8 | 1.128 | 145 |
| pintor(es)-<pueblo> | 49 | 38 % | 0 | 729 | 28 |

Ejemplos: `/casas-prefabricadas-cordoba/` ≈ `/casas-prefabricadas-mendoza/` 94 %; `/termo-electrico-algemesi/` ≈ `/termo-electrico-carlet/` 91 %; `/boletin-electrico-alicante/` ≈ `/boletin-electrico-canarias/` 87 %.

- **Impacto:** alto a medio plazo. Las normas de Google contra el contenido a escala y las páginas puerta afectan a la valoración de **todo el sitio**, no solo de esas páginas. Lo más claro son los boletines de ciudades fuera de la zona de trabajo (Galicia, Asturias, Canarias…), con texto casi idéntico, y los barrios de electricista: pocas palabras, casi iguales y casi sin clics.
- **Arreglo, a decidir por Yama después del lanzamiento:**
  1. Las de contenedores traen el 44 % de los clics del sitio: conservarlas y diferenciarlas con datos locales de verdad (permiso municipal, ocupación de vía, plazos y precios por zona).
  2. Juntar los 41 boletines en `/boletin-electrico-valencia/` y `/precio-boletin-electrico/`, con 301 desde las ciudades fuera de la Comunidad Valenciana.
  3. Juntar los barrios de `electricista/` en `/electricista-valencia/` (con una sección «zonas»), o ampliarlos uno a uno.
  4. Casas prefabricadas de Argentina: dejarlas para más adelante (ya traen clics).

### B2. Varias páginas compiten por la misma búsqueda principal — Original
| Búsqueda | Páginas que compiten (impresiones, posición media en Search Console) |
|---|---|
| aire acondicionado Valencia | `/instalacion/aire-acondicionado-valencia/` (31.965, 79,8) · `/aire-acondicionado-en-valencia/` (13.477, 82,7) · `/servicio-tecnico/de-aire-acondicionado-valencia/` (9.764, 84,6) · `/tienda/aire-acondicionado-en-valencia/` (6.694, 83,4). Las cuatro, en el menú de unas 318 páginas |
| termo eléctrico Valencia | `/termo-electrico-valencia/` · `/instalacion/termo-electrico-en-valencia/` · `/tienda/termo-electrico-valencia/` · `/comprar/termo-electrico-valencia-2/` · `/termo-electrico-barato-valencia/` · `/termo-electrico-instalacion-incluida-valencia/` |
| pintores Valencia | `/pintor-valencia/` (304 enlaces entrantes, 12.382 impr.) frente a `/pintores-valencia/` (7 enlaces, fuera del menú) y `/empresa-pintores-valencia/` |
| limpieza Valencia | `/limpieza/` y `/limpieza-valencia/` (misma descripción) y `/servicio-de-limpieza-valencia/` |
| reformas Valencia | `/reformas-valencia/` (345 enlaces, pero solo 1 desde el texto) frente a `/reformas/integrales-valencia/` |

- **Impacto:** alto para las búsquedas más valiosas: posiciones 70-85 con muchas impresiones.
- **Arreglo:** elegir una página principal por servicio:
  - aire acondicionado: la de `/instalacion/…`;
  - termo: `/termo-electrico-valencia/`;
  - pintores: `/pintor-valencia/`.

  Después, separar bien la intención de las demás (tienda = producto; servicio técnico = reparación) y que todas enlacen a la principal con el mismo texto. Donde la intención sea la misma, unir con 301 (por ejemplo, `/comprar/termo-electrico-valencia-2/` → `/tienda/termo-electrico-valencia/`, y `/limpieza/` → `/limpieza-valencia/`). Las 12 de termo ya tienen títulos aprobados que las diferencian; falta hacer lo mismo con aire acondicionado, pintores y limpieza.

### B3. El enlazado interno depende del bloque «Más páginas de…» — Plantilla
- **Afectadas:**
  - 175 páginas solo reciben enlaces de ese bloque. Ejemplos: `/aire-acondicionado-en-alzira/` y `/contenedores-escombros-pucol/` (71 clics, solo 1 enlace desde texto).
  - Sin el bloque, 228 páginas no se podrían alcanzar desde la portada.
  - El bloque es un anillo alfabético de 6 vecinas, sin una página «central» por servicio.
- **Profundidad desde la portada** (con el bloque):

  | Clics desde la portada | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
  |---|---|---|---|---|---|---|---|---|---|
  | Páginas | 1 | 94 | 280 | 94 | 32 | 10 | 2 | 2 | 1 |

  47 páginas están a más de 3 clics: 11 son páginas de listado `/page/N/` y 38 son normales. Ejemplos: `/electricista/en-torrente/` (5), `/boletin-electrico-cordoba/` (5), `/instalacion/aire-acondicionado-mislata/` (4).
- **Arreglo (solo plantilla, sin tocar textos):** que `Relacionadas.astro` enlace primero a la página principal del grupo y después a las vecinas, y crear (o usar las existentes) páginas «Zonas» por servicio que enlacen a todos los pueblos. Así todo queda a 2 o 3 clics, con una jerarquía clara.

### B4. Páginas de negocio con pocos enlaces — Plantilla (portada, bloques) / Original (menús)
| Página | Clics desde la portada | Enlaces entrantes (total / desde texto / menú) |
|---|---|---|
| /electricista-valencia/ | 1 | 324 / 108 / 312 |
| /boletin-electrico-valencia/ | 1 | 237 / 109 / 237 |
| /instalacion/aire-acondicionado-valencia/ | 1 | 390 / 106 / 378 |
| /termo-electrico-valencia/ | 1 | 318 / 135 / 318 |
| /contenedores-escombros-valencia/ | 1 | 226 / 62 / 214 |
| **/precio-contenedor-escombros-valencia/** (260 clics, 34.537 impr., pos. 53,8) | 1 | **53 / 4 / 52** |
| /pintor-valencia/ | 1 | 304 / 51 / 292 |
| **/pintores-valencia/** | **2** | **7 / 2 / 0** |
| /reformas-valencia/ | 1 | 345 / **1** / 345 |
| /limpieza-valencia/ | 1 | 125 / 50 / 75 |
| **/calentador-de-gas-valencia/** (nueva) | **2** | **80 / 80 / 0** (no sale en ningún menú) |

Las más enlazadas son las legales, `/contacto/` y `/` (515 cada una, por el menú y el pie). Después vienen las de aire acondicionado y termo (318-390). Solo 11 páginas tienen 1 o 2 enlaces entrantes, todas de listado `/page/N/`. La mediana es 7.

- **Arreglo:**
  - Enlazar `/calentador-de-gas-valencia/` y `/precio-contenedor-escombros-valencia/` desde la portada nueva (plantilla) y desde los menús (`menus.json`, sacado del vivo, con OK de Yama).
  - Decidir si `/pintores-valencia/` se une a `/pintor-valencia/` (B2).

### B5. Títulos largos y con emojis — Original (salvo 14 aprobados)
- **Datos:**
  - 352 de 516 títulos superan los 60 caracteres (68 %; mediana 64) y 87 superan los 70. Ejemplo: `/pintor-chirivella/`, 79 caracteres.
  - 149 llevan símbolos (✅ 🥇 ᐉ).
  - 118 acaban en «- Servicios valencia».
  - 25 van enteros en mayúsculas (`/instalacion/aire-acondicionado-albal/`…) y 77 llevan palabras en mayúsculas.
  - Solo 3 tienen menos de 30 caracteres (`/contacto/`, `/lamparas/`, `/instalacion-aire-acondicionado/equipos/`).
  - 6 listados se titulan «X archivos - Servicios valencia».
  - Hay 0 títulos duplicados.
  - 3 títulos son iguales al H1, lo cual está bien.
  - En 11, la palabra clave no va al principio. Ejemplo: `/electricista/en-torrente/` → «Electricista valencia- Servicios valencia - Urgencias 24 Hs», sin «Torrente».
- **Impacto:** medio. Google corta los títulos largos y suele reescribirlos; los de mayúsculas y emojis dan peor CTR.
- **Arreglo:** después del lanzamiento, por tandas en `seo-aprobado.json`, empezando por las páginas con más impresiones (las cuatro de aire acondicionado y `/precio-contenedor-escombros-valencia/`).

### B6. Nombre de marca incoherente — Plantilla (`site.json`), con decisión de Yama
- `site.json` `nombre: "Servicios valencia"` sale en Organization, WebSite, `og:site_name` y 118 títulos. La portada (aprobada) dice «Valencia Servicios», igual que el dominio.
- **Arreglo:** WebSite `name: "Valencia Servicios"` con `alternateName: "Servicios valencia"`, y lo mismo en `og:site_name`. Así Google muestra un nombre de sitio coherente.

### B7. Falta el tipo de negocio local en los datos estructurados — Plantilla + dato pendiente
- No hay ningún LocalBusiness ni HomeAndConstructionBusiness; solo Organization con teléfono, horario 24 h y `areaServed` = «Provincia de Valencia» y «Argentina».
- Google pide dirección para LocalBusiness, y la dirección del titular sigue pendiente (Finestrat / 46004).
- **Arreglo:** cuando Yama confirme la dirección (o la ficha de Google Business Profile), cambiar `empresa` en `Base.astro:48` a `['Organization','HomeAndConstructionBusiness']` con `address`, `geo` y `priceRange`. Mientras tanto, dejarlo así.
- Valorar quitar «Argentina» de `areaServed` del negocio: mezcla señales en una empresa de Valencia. Lo decide Yama.

### B8. Contenido pobre — Original
- 59 páginas tienen menos de 300 palabras en `<main>` y 13 menos de 150; las 59 están en el mapa. 37 son de `electricista/…` y 6 de `reformas/…`. La mediana del sitio es 788 palabras.
- Se trata junto con B1 y A4.

### B9. Encabezados — Original (impacto bajo)
- 28 páginas se saltan un nivel. Ejemplo: `/electricista-valencia/` pasa de H1 a H3 («¿QUE SERVICIOS DE ELECTRICIDAD BUSCAS?»); 27 pasan de H2 a H4 («Si necesitas un trabajo de pintura…»).
- 9 encabezados están vacíos, en 6 páginas; 4 de ellos en `/reformas/de-piscina-valencia/`, que solo contienen una imagen.
- En 11 páginas el H1 no lleva la palabra clave: las 10 `/page/N/` y `/electricista/electricista-en-alaquas/`, cuyo H1 es «en-alaquas».
- Todas las páginas tienen exactamente un H1.

### B10. Al encender GA4 y AdSense (Fase 7) — Plantilla
- `Base.astro:94-95` ya los carga con `async`.
- Con AdSense, reservar el alto de los anuncios para que la página no salte (CLS) y medir de nuevo LCP y CLS en las 10 plantillas de abajo.

---

## C. Datos por apartado

1. **Títulos y descripciones.**
   - Títulos: mediana de 64 caracteres; 352 superan los 60, 3 bajan de 30 y 0 están duplicados.
   - Descripciones: 470 entre 120 y 155; 43 por debajo, 3 por encima; 2 grupos repetidos (6 URL).
2. **Encabezados:** 28 páginas con saltos de nivel, 9 encabezados vacíos y 0 páginas sin H1 o con varios.
3. **Canónicas:** las 516 son absolutas, `https`, con `www`, con barra final y apuntan a sí mismas; `og:url` coincide en todas.
   - **Mapa del sitio:** 505 URL, todas existen, son indexables y canónicas de sí mismas. Faltan las 11 `/page/N/`, que son indexables; es aceptable, pero conviene decidir.
   - Lleva 6.820 fotos y pesa 963 KB.
   - Fechas (lastmod): 2020: 64 · 2021: 403 · 2022: 2 · 2023: 33 · 2024: 1 · 2025: 1 · 2026: 1.
4. **Enlaces internos:** 44.161 en total.
   - 74 pasan por una redirección, 306 no llevan barra, 18 llevan mayúsculas y 67 están rotos.
   - 0 con `target=_blank`; 1.548 con nofollow (solo los legales del pie).
   - 0 absolutos con `http`, sin `www` o a `netlify.app`.
5. **Profundidad:** ver B3. Todas las páginas de negocio están a 1 clic, salvo `/pintores-valencia/` y `/calentador-de-gas-valencia/` (2).
6. **Enlaces entrantes:** ver B4.
7. **Imágenes:**
   - Total: 14.860 `<img>`; 0 sin `alt`; 0 sin `width`/`height`.
   - 8.085 llevan `alt=""`: 517 son el logo del pie (decorativo) y unas 239 páginas repiten iconos de `lamparas-*.png`.
   - 4.670 `alt` son el nombre del archivo, como «electricista-valencia» (original).
   - Solo 1 foto de más de 100 KB se sirve sin WebP: `/img/2020/02/instalaciones-electricas-1.png`, 106 KB, en `/instalacion/page/8/`.
   - 91 originales de más de 100 KB tienen versión WebP. 15 variantes WebP pasan de 100 KB; la mayor es `importacion-de-contenedores-1024x1024-1024.webp`, de 217 KB, en 26 páginas.
   - 19 páginas cargan la foto principal en diferido (A6).
   - 499 iframes (442 de Google Maps y 57 de YouTube sin cookies), todos con `loading="lazy"`.
8. **Contenido:** mediana de 788 palabras; 59 páginas por debajo de 300; casi duplicados en B1.
9. **Datos estructurados:**
   - Hay 516 bloques JSON-LD y los 516 son JSON válido. Tipos: Organization, WebSite, WebPage (516), BreadcrumbList (515), BlogPosting (140), FAQPage (107 páginas, 386 preguntas) y Service (1, gas).
   - Las 386 preguntas y sus respuestas **se ven en la página**.
   - FAQPage ya no da resultado enriquecido; no hace daño.
   - Todos los elementos de las migas existen; todas las imágenes del JSON-LD existen.
   - No hay LocalBusiness (B7).
   - 3 preguntas de termo se repiten en 9-12 páginas (`faqGuiaJsonLd`). Es aceptable, porque se ven, pero es texto repetido.
10. **Robots, llms, 404 y redirecciones:**
    - robots permite todo y anuncia el mapa (con el interruptor encendido).
    - `llms.txt` tiene 506 entradas y 120 KB.
    - La 404 da 404.
    - Netlify ya manda con 301 de sin barra a con barra y de mayúsculas a minúsculas (comprobado en netlify.app). `/index.html` y `/x/index.html` dan 200, pero su canónica es la buena.
    - Las 29 redirecciones de `netlify.toml` funcionan; las de WordPress (`/wp-content/uploads/*` y los mapas de Yoast) también.
    - Lo de `www` y el dominio sin `www` se configura en Netlify, no en el código: hay que comprobarlo en la Fase 7.
11. **Rendimiento (por el HTML):**
    - HTML: mediana de 79 KB, máximo de 147 KB (`/instalacion/aire-acondicionado-barcelona/`); muy lejos del límite de 2 MB.
    - CSS que bloquea el pintado: de 1 a 3 hojas y de 30 a 62 KB por página (`base.css` 30 KB + `post-<id>.css` o `termo.css` 17 KB o `portada.css` 15 KB).
    - JS: `web.js`, 2 KB, con `defer`, más `portada.js`, 3 KB, solo en la portada.
    - Letra: Manrope woff2 propia de 24 KB con `font-display: swap`, sin precarga (se podría añadir `<link rel="preload">`, ganancia pequeña).
    - Peso aproximado por plantilla (HTML + CSS + JS + fotos en WebP de unos 800 px + letra):

| Plantilla | HTML | CSS | Fotos | Total aprox. |
|---|---|---|---|---|
| / (portada nueva) | 51 KB | 45 KB | 29 fotos, unos 682 KB | unos 806 KB |
| /electricista-valencia/ | 130 KB | 54 KB | 35 fotos, unos 760 KB + 1 vídeo + 1 mapa | unos 970 KB |
| /termo-electrico-valencia/ (rehecha) | 43 KB | 46 KB | 12 fotos, unos 192 KB | unos 307 KB |
| /calentador-de-gas-valencia/ | 48 KB | 46 KB | 9 fotos, unos 321 KB | unos 440 KB |
| /boletin-electrico-valencia/ | 72 KB | 40 KB | 9 fotos, unos 210 KB | unos 347 KB |
| /contenedores-escombros-valencia/ | 92 KB | 47 KB | 27 fotos, unos 595 KB | unos 760 KB |
| /casas-prefabricadas-alicante/ | 101 KB | 48 KB | 23 fotos, unos 971 KB + vídeo | unos 1,1 MB |
| /instalacion/ (listado) | 53 KB | 30 KB | 12 fotos, unos 462 KB | unos 569 KB |

Casi todas las fotos se cargan en diferido; lo que se carga al principio va de 36 a 128 KB por página.

---

## D. Lo que ya está bien (no tocar)
- Las canónicas, el mapa del sitio, los enlaces absolutos, el JSON-LD, los `alt` y las medidas de las fotos, el tamaño del HTML, el poco JS y la letra propia, iframes en diferido y la 404 con código 404.
- El interruptor de Google funciona como se esperaba, salvo lo de netlify.app (punto 0).

## E. Supuestos y cosas que hay que comprobar en el sitio publicado
- La profundidad y los enlaces entrantes cuentan los menús del HTML, incluido el menú del móvil. Google tiene en cuenta todos esos enlaces, pero da menos peso a los de menú y pie que a los del texto.
- El peso de las fotos es aproximado: se ha tomado la variante WebP de unos 800 px. El peso real depende de la pantalla.
- Que Netlify ponga `X-Robots-Tag` en los «deploy previews» y que `www` sea el dominio principal: comprobarlo en el panel de Netlify en la Fase 7.
- Los clics por familia salen de `paginas.csv`, que es una exportación con el límite de filas de Search Console: sirven para comparar, no son totales exactos.
