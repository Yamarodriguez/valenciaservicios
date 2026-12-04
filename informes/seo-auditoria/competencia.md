# Competencia y demanda por grupos de negocio: valenciaservicios.com (04-12-2026)

Parte de la auditoría SEO profunda. Solo lectura: no se ha tocado nada del proyecto.

## Método y límites (leer primero)

- **Demanda:** Search Console de 16 meses (`origen/search-console/`). `consultas.csv` solo recoge 483 de los 2.521 clics (el resto son consultas anónimas), así que el orden de los grupos se mide con `paginas.csv`, que es más completo. No hay volúmenes de búsqueda: donde Search Console no da impresiones, pongo «pendiente de volumen».
- **SERP:** Google España **no se ha podido ver directamente**: el navegador integrado tiene google.es bloqueado y la herramienta de búsqueda no es Google España. Los resultados son, por tanto, una aproximación. **El mapa (Local Pack) no se ha podido comprobar en ningún grupo.** Hay que mirarlo en incógnito desde Valencia antes de decidir lo que dependa de él.
- **Nuestras páginas:** títulos y encabezados sacados del `dist/` local (es la misma copia que netlify.app). Las palabras son aproximadas y cuentan todo el contenido principal.
- **Competencia leída (14 páginas):** Habitissimo (retirar escombros, boletines, cambiar bañera por ducha, casas prefabricadas, empresas de reformas de baño y de piscinas en Valencia), Cronoshare (contenedores en Torrent, aire acondicionado en Valencia, electricista en Valencia, pintar piso en Valencia, fontaneros urgentes en Valencia) y Trustlocal (instaladores de aire y empresas de limpieza en Valencia). Certicalia devolvió un error 403 y Páginas Amarillas daba un bucle de redirecciones, así que de esas dos solo se usa lo que mostraba el buscador.

## Orden real de los grupos (clics de páginas, 16 meses)

| # | Grupo | URL con datos | Clics | Impresiones | Comentario |
|---|---|---|---|---|---|
| 1 | Contenedores | 109 | 1.600 | 403.768 | Escombros 1.271 · casas contenedor 213 · marítimos 116 |
| 2 | Aire acondicionado | 78 | 467 | 267.535 | **324 son de páginas de Argentina** (solo Santa Fe: 312). España: unos 143 |
| 3 | Casas prefabricadas | 10 | 149 | 22.965 | 89 de Argentina |
| 4 | Termo eléctrico | 68 | 97 | 26.773 | 86 de páginas de pueblos (ya estudiado) |
| 5 | Electricista + boletín | 89 | 62 | 105.641 | |
| 6 | Pintores | 56 | 36 | 99.465 | |
| 7 | Piscinas | 17 | 3 | 3.671 | |
| 8 | Reformas + fontanero | 15 | 2 | 21.398 | |
| 9 | Limpieza | 4 | 0 | 334 | |
| 10 | Gas | 3 | 0 | 1.463 | La página nueva aún no tiene datos |

El orden del encargo se confirma en lo grande (contenedores y aire, muy por delante), con dos matices. Prefabricadas y termo traen más clics que electricista y pintores. Reformas, limpieza y piscinas apenas tienen demanda captada.

## Patrón común (afecta a casi todos los grupos)

1. **Las páginas «de Valencia» rinden poco:** posición media entre 60 y 90 y casi ningún clic. Las de pueblo, en cambio, sí funcionan: en contenedores, 48 páginas de pueblo suman 966 clics (posiciones 12–47) y 12 páginas generales suman 295 clics con 97.520 impresiones. Con el termo pasa lo mismo: 50 páginas de pueblo, 86 clics.
2. **Plantilla repetida:** en cada grupo hay de 5 a 12 páginas con los mismos H2 («Alquiler de…», «Precio…», «Medidas…», «Presupuesto…», «¿Quieres un presupuesto?», «Donde estamos…»), cambiando solo la palabra clave. Son unas 800 palabras cada una, sin preguntas frecuentes y sin precio claro. Es una canibalización de libro: varias URL para la misma intención.
3. **Quién sale en la SERP (aproximada):** casi siempre directorios y comparadores (Cronoshare, Habitissimo, Trustlocal, Certicalia, Páginas Amarillas). Ganan con tres cosas:
   - **Tablas de precios** por tamaño, tipo o trámite, con «cómo obtenemos los precios».
   - **Señales de confianza en cifras:** número de opiniones, nota, número de profesionales y sellos (Confianza Online).
   - **Preguntas frecuentes.**

   Lo que no tienen es lo que solo puede dar una empresa real: fotos propias, garantía propia, carnés de instalador y reseñas de clientes propios.
4. **Mapa local:** no comprobado (ver límites). En búsquedas como «electricista cerca de mí» (3.665 impresiones, posición 48,7) la intención es de mapa. Ninguna página la gana sin Perfil de Empresa en Google y reseñas.

---

## 1. Contenedores de escombros

**a) Consultas principales (Search Console)**

| Consulta | Clics | Impresiones | Posición | Página probable |
|---|---|---|---|---|
| precio contenedor escombros | 13 | 4.117 | 61,4 | /precio-contenedor-escombros-valencia/ |
| alquiler contenedor escombros precio | 24 | 964 | 25,1 | /precio-contenedor-escombros-valencia/ |
| alquiler de contenedores para escombros precio | 5 | 450 | 14,6 | ídem o una de pueblo |
| precio contenedor escombros valencia | 8 | 378 | 40,0 | /precio-contenedor-escombros-valencia/ |
| precio contenedor de obra / precio contenedor obra | 2 + 2 | 1.165 + 670 | 51 | /contenedores-de-obra-valencia/ o la de precio |
| contenedores para escombro | 2 | 877 | 82,6 | /contenedores-escombros-valencia/ |
| precio alquiler contenedor poda (valencia) | 4 + 0 | 107 + 434 | 7,1 / 38,7 | **sin página propia** |
| sacos de escombros con recogida (3 variantes) | 0 | 604 + 354 + 193 | 80–96 | /sacos-escombros/ |

Páginas: /precio-contenedor-escombros-valencia/ (260 clics, 34.537 impresiones, posición 53,8), /contenedores-escombros-valencia/ (17, 30.579, 82,0) y /recogida-escombros/ (8, 18.529, 74,7). Las de pueblo que más traen: Pucol 71, Alzira 69, Sagunto 67, Torrent 65 y Llíria 62.

**b) SERP (aproximada).** Dominan las páginas de pueblo de Cronoshare («Pide presupuesto de alquiler de contenedores de obra en Torrent / Paterna / Llíria / Bétera»), la guía de precios de Habitissimo y los listados de Páginas Amarillas con empresas de la provincia (Conteco, Contenedores Requeni, Todo Contenedores). No aparecen webs de empresas locales en los primeros resultados de la herramienta. Intención: **transaccional con precio** (alquilar o pedir precio).

**c) Competencia**

- **Habitissimo, retirar escombros:**
  - Estructura: un H1, 7 H2 (precios, cómo obtenemos los precios, cuestiones importantes, cuánto cuesta, preguntas frecuentes, fotos) y H3 por tipo de residuo, permisos y uralita.
  - Precios: unos 250 € por 5 m³ una semana; 250–300 € en vía pública con transporte y canon; 93–120 € por 7 m³; saca de 1 m³ a 35–40 €; canon por tipo de residuo; tasa de vía pública.
  - Confianza: más de 11.000 opiniones verificadas, sello Confianza Online y fotos.
  - 4 preguntas frecuentes. Cuerpo de unas 1.800–2.000 palabras. No habla de Valencia.
- **Cronoshare, Torrent:**
  - Estructura: H1 «Pide presupuesto…»; listado de profesionales con valoraciones y número de contrataciones.
  - Unas 550 palabras, sin precios en la página (enlaza a una guía), sin preguntas frecuentes, sin fotos reales.
  - Gana por la marca y por tener una página por pueblo.
- **Ordenanza municipal:** la licencia y la tasa de vía pública son las del Ayuntamiento (ordenanza de Valencia y de Sagunto, en el buscador). Es un tema que nadie explica bien por municipio.

**d) Nuestra página frente a ellos**

- Tenemos página para cada intención, pero **repetida**: precio, contenedores Valencia, contenedor-escombro-precio, alquiler-contenedores-escombros, contenedores-de-obra-valencia, recogida, sacos, medidas y habilitación. Son 9 páginas con los mismos 12 H2.
- Precios: solo una frase («entre 80 y 170 euros», «podría tener un precio final de 250 euros»). No hay tabla por tamaño (3, 5 o 7 m³), ni qué incluye (días, transporte, canon, licencia), ni qué residuos se admiten.
- Faltan: preguntas frecuentes, «cómo pedir la licencia de vía pública en Valencia», fotos reales de los camiones y contenedores, opiniones, años, zona de servicio real.
- **Sin página:** contenedor de poda (posición 7 con 107 impresiones sin tener página).

**e) Arquitectura**

- Una sola URL para «precio / alquiler de contenedor de escombros en Valencia» (/precio-contenedor-escombros-valencia/, la que mejor posiciona). Las otras 4 de la misma intención (/contenedores-escombros-valencia/, /contenedor-escombro-precio/, /alquiler-contenedores-escombros/, /contenedores-de-obra-valencia/) se fusionan en ella con 301, o se diferencian de verdad.
- /recogida-escombros/ y /sacos-escombros/ son otra intención (sacas con recogida, sin contenedor). Pueden seguir, pero con contenido propio.
- Las 48 de pueblo funcionan: mejorarlas, no quitarlas.
- Contenedores marítimos y casas contenedor son otro negocio, con demanda sobre todo fuera de Valencia (Madrid, con 68.170 impresiones y 3 clics; Barcelona; Murcia…). Ver el punto 11 de Oportunidades.
- **Ojo:** CLAUDE.md dice «Repetido: se deja». Fusionar es revisar esa decisión: hace falta el visto bueno de Yama.

## 2. Instalación de aire acondicionado en Valencia

**a) Consultas principales**

| Consulta | Clics | Impresiones | Posición |
|---|---|---|---|
| instalador aire acondicionado | 2 | 5.224 | 60,6 |
| instalacion aire acondicionado | 16 | 3.261 | 58,5 |
| instaladores de aire acondicionado en valencia | 1 | 2.671 | 59,8 |
| aire acondicionado en valencia | 0 | 2.200 | 77,6 |
| aire acondicionado barato valencia | 0 | 2.013 | 66,2 |
| instalador (de) aire acondicionado (en) valencia (2 variantes) | 0 | 1.944 + 1.924 | 59–62 |

Páginas que compiten entre sí:

| Página | Clics | Impresiones | Posición |
|---|---|---|---|
| /instalacion/aire-acondicionado-valencia/ | 31 | 31.965 | 79,8 |
| /instalacion/aire-acondicionado-precios-valencia/ | 17 | 28.842 | 61,3 |
| /instalacion/aire-acondicionado-split-valencia/ | 10 | 16.319 | 76,8 |
| /instalador/de-aires-acondicionados/ | 2 | 14.192 | 79,9 |
| /aire-acondicionado-en-valencia/ | 5 | 13.477 | 82,7 |
| /servicio-tecnico/de-aire-acondicionado-valencia/ | 3 | 9.764 | 84,6 |
| /tienda/aire-acondicionado-en-valencia/ | 1 | 6.694 | 83,4 |
| /servicios-electricos/instalador-aire-acondicionado/ | 0 | 2.724 | 82,4 |
| /instalacion/aire-acondicionado-ofertas/ | 0 | 2.375 | 75,5 |
| /presupuesto/aire-acondicionado/ | 0 | 1.954 | 76,7 |

**b) SERP (aproximada).** Para «precio» sale la guía de Cronoshare de Valencia y sus páginas de pueblo. Para «instalador» salen el Top 10 de Trustlocal y el listado de Habitissimo (112 profesionales). Son **dos intenciones distintas**: guía de precio y elegir instalador. Las dos son transaccionales.

**c) Competencia**

- **Cronoshare, Valencia:**
  - H1 de precio con el año; H3 por tipo: preinstalación, split, conductos, cassette, portátil y factores.
  - Precios: split 200–320 €, multisplit 320–450 €, conductos 1.000–2.000 €, cassette 500–565 €, preinstalación desde 200 €.
  - Confianza: fichas con nota y número de opiniones, galerías de fotos, autora identificada y normativa citada (CTE, RD 1027/2007).
  - Bloque de acreditaciones: carné RITE y gases fluorados. Unas 1.200 palabras.
- **Trustlocal, Valencia:**
  - 11 H2, 9 preguntas frecuentes y un ranking de 10 empresas con reseñas (ARM Instalaciones 560, Climatron 278, ElectroClima 141, Tecnifrical 107).
  - Sellos: RITE, gases fluorados y carné de electricista. Precios: split 400–1.000 € con equipo.

**d) Nuestra página frente a ellos**

- La de precios tiene cifras concretas: multisplit 2×1 a 370 €, 3×1 a 555 €, 4×1 a 740 €, 5×1 a 925 €, conductos 350 € más extras. Es la mejor baza, pero los precios hay que confirmarlos con Yama (son antiguos).
- Faltan:
  - Preguntas frecuentes, que ahora no hay en ninguna.
  - Qué incluye y qué no, en la principal (sí está en la de split).
  - Extras con precio: metros de línea, soporte, bomba de condensados.
  - Acreditaciones: carné RITE y gases fluorados, solo si los tienen.
  - Marcas.
  - Fotos reales y opiniones.
- Los H2 repiten «en valencia» casi siempre: sobreoptimización.

**e) Arquitectura.** Dos URL:

- **Servicio:** /instalacion/aire-acondicionado-valencia/, para «instalador / instalación aire acondicionado Valencia».
- **Precio:** /instalacion/aire-acondicionado-precios-valencia/.

Se fusionan en ellas /aire-acondicionado-en-valencia/, /instalador/de-aires-acondicionados/, /servicios-electricos/instalador-aire-acondicionado/, /presupuesto/aire-acondicionado/ y /instalacion/aire-acondicionado-ofertas/. Las de tipo (split, multisplit, conductos, cassette) pueden quedarse si cada una tiene contenido propio. Las de Argentina (Santa Fe, Rosario…) quedan fuera por decisión ya tomada, pero no cuentan como demanda de Valencia.

## 3. Electricista en Valencia y boletín / certificado eléctrico

**a) Consultas principales**

| Consulta | Clics | Impresiones | Posición | Página probable |
|---|---|---|---|---|
| electricista cerca de mi | 0 | 3.665 | 48,7 | /electricista/cerca-de-mi/ (intención de mapa) |
| electricista 24 horas | 4 | 1.176 | 78,7 | /electricista/24-horas(-valencia)/ |
| electricista urgente | 0 | 1.156 | 68,6 | ídem |
| electricista valencia / en valencia / electricistas en valencia | 1 | 1.007 + 834 + 675 | 75–79 | /electricista-valencia/ |
| boletin electrico valencia | 2 | 450 | 37,1 | /boletin-electrico-valencia/ |
| electricista boletin electrico | 0 | 657 | 57,8 | |
| precio hora electricista valencia | 0 | 465 | 51,0 | /precio-electricista-valencia/ |

Hay además decenas de consultas de boletín en **Alicante** (300–450 impresiones cada una, posiciones 50–60), Ibiza, Málaga y Castellón. Las 30 páginas de boletín de fuera de la provincia suman 9 clics y 23.709 impresiones.

**b) SERP (aproximada).**

- «Electricista Valencia»: listados de Habitissimo (228 profesionales), guía de precios de Cronoshare y Trustlocal.
- «Boletín eléctrico Valencia precio»: Certicalia (70–650 € en Valencia, con 667 presupuestos), la guía de Habitissimo, la CNMC, Endesa y Repsol.

Intención transaccional. En «cerca de mí», de mapa.

**c) Competencia**

- **Cronoshare, electricista en Valencia:**
  - Precios: rango de 80 a 600 €; hora de 35 a 60 €; desplazamiento de 20 a 40 €; urgencias de 110 a más de 130 €; boletín (CIE) de 220 a 380 €; reforma de la instalación de 800 a más de 1.600 €.
  - Confianza: profesionales con 56, 47 y 34 opiniones, y la lista de acreditaciones obligatorias. Unas 1.100 palabras.
- **Habitissimo, boletines:**
  - 11 H2: el boletín en un minuto, cuándo hace falta, plazos, precios por ciudad (Valencia 90–240 €), tramitación paso a paso.
  - Precio por trámite: alta 250 €, tras reforma 300 €, aumento de potencia 200 €, cambio de titular 150 €.
  - 5 preguntas frecuentes, entre ellas «¿qué pasa si sale desfavorable?» y «¿qué es el boletín azul?». Unas 2.000 palabras.

**d) Nuestra página frente a ellos**

- /electricista-valencia/: 10.419 impresiones, posición 71,9, 0 clics. No tiene ningún precio y repite H2 de la plantilla.
- Hay 7 páginas de unas 270 palabras con la misma plantilla: 24-horas, 24-horas-valencia, emergencia-valencia, economico-valencia, barato (con H1 «barato»), cerca-de-mi…
- /precio-electricista-valencia/ tiene precios, pero solo unas 300 palabras.
- **El boletín se contradice:**
  - /boletin-electrico-valencia/ dice en el título «140 € Oferta».
  - /precio-boletin-electrico/ dice «desde los 80 €» y en el texto «entre 80 y 150».
  - Además hay /boletin-de-electricidad/, /boletin-electrico-vivienda/ y /boletin-electrico-comunidad-valenciana/ con los mismos 9 H2.
- Faltan: tabla por tipo de trámite, qué pasa si sale desfavorable, validez, número de instalador autorizado y opiniones.

**e) Arquitectura**

- Electricista: un hub (/electricista-valencia/) y una de urgencias (/electricista/24-horas-valencia/). Se fusionan en ellas emergencia, urgente, 24-horas, barato y economico.
- Boletín: una URL de servicio con precio (/boletin-electrico-valencia/), más /quien-puede-firmar-un-boletin-electrico/ como informativa. Se fusionan las otras 4.
- Las páginas de boletín de otras provincias solo tienen sentido si de verdad se da ese servicio allí (dato de Yama). Si no, son páginas puerta (doorway).

## 4. Pintores en Valencia

**a) Consultas principales**

| Consulta | Clics | Impresiones | Posición |
|---|---|---|---|
| pintor en valencia | 0 | 2.208 | 63,0 |
| pintores valencia | 0 | 1.651 | 72,1 |
| pintores en valencia | 0 | 1.489 | 75,5 |
| pintor valencia | 1 | 1.303 | 65,9 |
| pintores de pisos en valencia | 0 | 644 | 59,3 |
| pintores economicos valencia | 1 | 390 | 36,0 |

Páginas que compiten entre sí:

| Página | Clics | Impresiones | Posición |
|---|---|---|---|
| /pintores-baratos-en-valencia/ | 2 | 13.151 | 63,6 |
| /pintor-valencia/ | 1 | 12.382 | 68,4 |
| /pintores-casas-valencia/ | 0 | 6.750 | 76,9 |
| /casas-de-pinturas-en-valencia/ | 0 | 2.302 | 71,4 |
| /empresa-pintores-valencia/ | 0 | 647 | 73,7 |
| /pintor-de-pisos-valencia/ | 0 | 614 | 64,1 |
| /presupuesto-pintores/ | 0 | 395 | 64,6 |
| /pintores-valencia/ | sin datos | | |

Guía de precio: /precio-pintar-metro-cuadrado/ (5 clics, 4.055 impresiones, posición 77,9).

**b) SERP (aproximada).** Guía de Cronoshare «¿Cuánto cuesta pintar un piso en Valencia?» y fichas y listados de Habitissimo (Pinta tu piso, con 114 opiniones; Ayuste, con 48 años). Transaccional.

**c) Competencia (Cronoshare, pintar piso en Valencia)**

- Precio por piso: de 500 a 1.500 €.
- Precio por m²: de 4–5 € (básico) a 6–8 € (con más preparación).
- Por tamaño: 70 m², de 500 a 1.100 €; 90 m², de 800 a 1.500 €.
- Extras: gotelé de 12 a 20 €/m²; techos de 4 a 6 €/m²; antihumedad de 1 a 3 €/m² más; puertas de 60 a 200 €.
- Precio por estancia.
- 5 preguntas frecuentes: manos de pintura, gotelé, plazo, humedad en Valencia…
- Fotos de antes y después. Unas 1.200 palabras.

**d) Nuestra página frente a ellos.** Precio por m² de 4,50 a 9 € y «precio pintar piso 90 m²» como H2, pero sin tabla por tamaño ni extras, sin preguntas frecuentes y con 8 páginas casi iguales. /alisar-gotele-valencia/ existe (1.949 impresiones, posición 55,5) y es un buen complemento.

**e) Arquitectura.** Una sola URL de servicio (/pintor-valencia/) más la guía de precio (/precio-pintar-metro-cuadrado/) y la de gotelé. Se fusionan las otras 7. Las de pueblo (34 páginas, 15 clics) y las de Mallorca, Ibiza y Alicante (7 páginas, 10 clics, 25.828 impresiones) dependen de si de verdad se trabaja allí.

## 5. Reformas (baño, cocina, cambio de bañera por plato de ducha) y fontanero

**a) Consultas principales** (todas con 0 clics)

| Consulta | Impresiones | Posición |
|---|---|---|
| reformas baños valencia | 1.426 | 86,8 |
| reformas de baños valencia | 940 | 85,8 |
| reformas de baños en valencia | 653 | 87,5 |
| reforma baño valencia | 615 | 84,5 |
| empresas de reformas de baños en valencia | 565 | 81,9 |
| reformas integrales valencia | 613 | 91,8 |

- Página: /reformas/de-bano-valencia/ (8.147 impresiones, posición 84,4).
- Cambio de bañera, cocina y fontanero: **ninguna consulta en el top 1000**, así que pendiente de volumen. /fontanero-en-valencia/ tiene 153 impresiones.

**b) SERP (aproximada).**

- Reforma de baño: listado de Habitissimo (281 empresas; precio medio 1.976 €, de 850 a 3.700 €) y Cronoshare (de 2.000 a 5.000 € con materiales básicos).
- Cambio de bañera: páginas de pueblo de Cronoshare en Valencia (Gandía 876 €, Llíria 847 €), guía de Habitissimo, OCU y Leroy Merlin.
- Fontanero urgente: Cronoshare Valencia (de 143 a 196 €/hora), Habitissimo (más de 160 profesionales) y Trustlocal.

Todas transaccionales.

**c) Competencia**

- **Habitissimo, cambiar bañera por ducha:**
  - 11 H2: sin obras, factores, por ciudades, plazo, consejos.
  - Precio medio 1.200 € (de 900 a 2.300 €), por tipo de plato, mampara y mano de obra.
  - 5 preguntas frecuentes: fontanería, baño adaptado, comunidad de vecinos… Unas 2.000 palabras y fotos.
- **Habitissimo, empresas de reformas de baño en Valencia:** listado con nota y fotos de obras (Platos y Mamparas, 61 opiniones).
- **Cronoshare, fontaneros urgentes en Valencia:** precio por hora (143 / 175 / 196 €), nota de 4,8 sobre más de 60.000 opiniones y barrios. Sin preguntas frecuentes.

**d) Nuestra página frente a ellos**

- /reformas/de-bano-valencia/: unas 250 palabras, sin precios, sin preguntas frecuentes y sin fotos de obras propias.
- **/reformas/cambio-de-banera-por-plato-de-ducha/ está vacía:** es una entrada con solo el título, unas 20 palabras.
- No hay página de reforma de cocina (solo un H2 en /reformas-valencia/).
- /fontanero-en-valencia/: 292 palabras, una lista de servicios, sin precio de urgencia ni preguntas frecuentes.

**e) Arquitectura**

- Hay demanda probada para «reforma de baño Valencia», que ya tiene URL: hay que hacerla útil.
- Cambio de bañera: la URL existe pero está vacía. Escribirla solo si de verdad se hace ese trabajo.
- Cocina y fontanero: pendiente de volumen. No crear nada sin dato de demanda y sin saber si se ofrece.
- /reformas/de-bano/ y /reformas/de-bano-valencia/ son casi iguales: fusionar.

## 6. Limpieza en Valencia

**a) Consultas principales.** Ninguna consulta de limpieza en el top 1000. Las páginas suman 334 impresiones y 0 clics (/limpieza-sagunto/ 280, /limpieza-ibiza/ 43, /limpieza/ 9, /limpieza-valencia/ 2). **Pendiente de volumen.**

**b) SERP (aproximada).** Trustlocal (Top 10, 117 empresas), páginas de pueblo de Cronoshare (de 11 a 12 €/hora en Aldaia, Turís y Paiporta) y la guía de Habitissimo. Transaccional.

**c) Competencia (Trustlocal, Valencia)**

- 12 H2 y 6 preguntas frecuentes.
- Precio de 18 a 25 €/hora; de 12 a 30 €/hora en las preguntas frecuentes.
- Distingue tipos de limpieza: hogar, oficinas, comunidades, **fin de obra**, cristales…
- Reseñas agregadas: 3.739 de 5 fuentes. Unas 2.000 palabras.

**d) Nuestra página frente a ellos.** Hay 3 páginas iguales (/limpieza/, /limpieza-valencia/, /servicio-de-limpieza-valencia/), de 470 a 520 palabras, sin precios, sin preguntas frecuentes y sin tipos claros.

**e) Arquitectura.** Fusionar las 3 en /limpieza-valencia/. «Limpieza de fin de obra» encaja con contenedores y reformas: solo si se ofrece.

## 7. Casas prefabricadas y casas contenedor

**a) Consultas principales**

| Consulta | Clics | Impresiones | Posición |
|---|---|---|---|
| casas prefabricadas alicante | 0 | 1.621 | 82,5 |
| casas prefabricadas valencia | 5 | 834 | 93,4 |
| casas modulares alicante (variantes) | 1 | 464–563 | 81–84 |
| casas modulares valencia | 1 | 367 | 85,9 |
| casas prefabricadas | 10 | 164 | 39,5 |
| casas contenedores (y por ciudad) | 2–6 | 120–277 | 45–77 |

Páginas:

| Página | Clics | Impresiones | Posición |
|---|---|---|---|
| /casas-prefabricadas-valencia/ | 40 | 8.639 | 82,2 |
| /casas-prefabricadas-alicante/ | 10 | 7.191 | 77,9 |
| /catalogo-casas-prefabricadas/ | 4 | 1.883 | 75,2 |
| Casas contenedor (26 páginas, sobre todo fuera de Valencia: Madrid 29 clics, Murcia 19, Barcelona 19…) | 213 | 35.848 | |

**b) SERP (aproximada).** Guía de Habitissimo, páginas de pueblo de Cronoshare, OCU y noticias (Idealista, El Español: casa contenedor de 20.000 a 60.000 €, Bauhaus en Paterna desde 12.499 €). Es mixta: guía de precio y empresa que construye.

**c) Competencia (Habitissimo, casas prefabricadas)**

- 11 H2, entre ellos «Normativa y licencias», «Qué saber antes» y «Precio por ciudades».
- Precio medio 95.000 € (de 35.000 a 200.000 €), por material y por m², y llave en mano con un 20 % más.
- 4 preguntas frecuentes (prefabricada o modular, financiación…). Unas 3.000 palabras.

**d) Nuestra página frente a ellos.** /casas-prefabricadas-valencia/ tiene unas 1.165 palabras y H2 de precios, ofertas y llave en mano, **pero ninguna cifra**. Faltan normativa y licencias, preguntas frecuentes y modelos reales con fotos y medidas. /catalogo-casas-prefabricadas/ repite los mismos 8 H2: canibalización.

**e) Arquitectura.** Antes de nada, hay que saber de Yama si se construyen o venden casas prefabricadas y contenedor, y dónde. Con eso: una página de Valencia, una de catálogo distinta (solo con modelos reales) y la de Alicante si se sirve allí. Las 26 de casas contenedor por ciudades de toda España tienen riesgo de páginas puerta.

## 8. Piscinas

**a) Consultas principales** (todas con 0 clics)

| Consulta | Impresiones | Posición |
|---|---|---|
| tienda piscinas cerca de mi | 353 | 62,9 |
| construcción de piscinas valencia | 247 | 75,0 |
| reparacion de piscinas valencia | 236 | 83,0 |
| construccion de piscinas valencia | 227 | 79,3 |

17 páginas con 3 clics en total. /construccion-piscinas-valencia/ tiene 1.354 impresiones (posición 79,2).

**b) SERP (aproximada).** Listado de Habitissimo (58 empresas, precio medio 13.262 €, de 9.500 a 19.000 €), Cronoshare por pueblos, Certicalia (proyecto de piscina: de 450 a 1.000 €) e Idealista. Transaccional. «Tienda de piscinas cerca de mí» es de mapa y de tienda física.

**c) Competencia (Habitissimo, Valencia).** Listado con nota, fotos de proyectos y rango de precios. Unas 450 palabras propias.

**d) Nuestra página frente a ellos.** Sin precios y con plantilla repetida. /tienda-piscinas-valencia/ dice en un H2 «En estos momentos estamos realizando cambios en nuestra tienda…»: promete una tienda que no se ve.

**e) Arquitectura.** Poca demanda captada. No invertir hasta saber si es un servicio real. Revisar con Yama el texto de la tienda.

## 9. Calentador de gas en Valencia (página nueva /calentador-de-gas-valencia/)

**a)** Una sola consulta en el top 1000: «instalación de calentador valencia», con 409 impresiones y posición 81,5. Seguramente la recoge /calentador-de-agua-valencia/ (459 impresiones, posición 77,8). La página nueva aún no tiene datos.

**b) SERP (aproximada).** Páginas de pueblo de Cronoshare («instalar o cambiar calentador»: Sagunto, Gandía, Torrent…) y la guía de Habitissimo (de 300 a 500 € de instalación y unos 100 € de certificado de gas). Transaccional.

**c y d)** Ya estudiado en `informes/gas.md`. La página nueva (2.779 palabras, 21 precios con fuente, preguntas frecuentes) ya supera en estructura a lo que sale. Le falta lo de siempre: opiniones, fotos de trabajos propios y número de instalador de gas.

**e) Arquitectura.** Riesgo de solape con /calentador-de-agua-valencia/ (H2 genéricos de calentador). /calentador-electrico-valencia/ es otra intención (termo). Enlazar la de agua hacia la de gas y, cuando haya datos de Search Console de la nueva, decidir si se fusionan.

## Termo eléctrico (breve)

Ya estudiado en `informes/termo.md`. Lo que confirma este estudio es que las 50 páginas de pueblo traen 86 de los 97 clics del grupo, el mismo patrón que en contenedores. Lo pendiente sigue siendo del grupo B, con datos de Yama: extras con precio y opiniones reales.

---

## Arquitectura: resumen de canibalizaciones (misma intención, varias URL)

| Intención | URL que compiten | Propuesta (con visto bueno de Yama) |
|---|---|---|
| Precio / alquiler contenedor escombros Valencia | precio-contenedor-escombros-valencia, contenedores-escombros-valencia, contenedor-escombro-precio, alquiler-contenedores-escombros, contenedores-de-obra-valencia | Quedarse con precio-contenedor-escombros-valencia |
| Instalación / instalador de aire Valencia | instalacion/aire-acondicionado-valencia, aire-acondicionado-en-valencia, instalador/de-aires-acondicionados, servicios-electricos/instalador-aire-acondicionado, presupuesto/aire-acondicionado, instalacion/aire-acondicionado-ofertas, tienda/aire-acondicionado-en-valencia | 2 URL: servicio y precio |
| Electricista urgente | electricista/24-horas, 24-horas-valencia, emergencia-valencia | Una URL |
| Electricista Valencia | electricista-valencia, electricista/barato, electricista/economico-valencia | Una URL |
| Boletín Valencia | boletin-electrico-valencia, precio-boletin-electrico, boletin-de-electricidad, boletin-electrico-vivienda, boletin-electrico-comunidad-valenciana | Una URL (y un solo precio) |
| Pintor Valencia | pintor-valencia, pintores-valencia, pintores-baratos-en-valencia, empresa-pintores-valencia, pintores-casas-valencia, casas-de-pinturas-en-valencia, pintor-de-pisos-valencia, presupuesto-pintores | Una URL más la guía de precio |
| Reforma de baño | reformas/de-bano-valencia, reformas/de-bano | Una URL |
| Limpieza Valencia | limpieza, limpieza-valencia, servicio-de-limpieza-valencia | Una URL |
| Casas prefabricadas Valencia | casas-prefabricadas-valencia, catalogo-casas-prefabricadas | Diferenciar o fusionar |

Esto choca con la decisión «Repetido: se deja» de CLAUDE.md. Las fusiones serían 301 dentro de netlify.toml, sin tocar el original más que en lo aprobado (cambios-aprobados.json).

**Páginas que faltan con demanda probada:** contenedor de poda (posición 7 sin página). Cambio de bañera por plato de ducha: la URL existe vacía, falta el contenido.

---

## Oportunidades (priorizadas, 15)

| # | Grupo | Acción | Evidencia | Esfuerzo | ¿Datos de Yama? |
|---|---|---|---|---|---|
| 1 | Contenedores | Dejar /precio-contenedor-escombros-valencia/ como única página de precio y alquiler en Valencia; fusionar con 301 las 4 repetidas (revisa «Repetido: se deja») | 260 clics, 34.537 impresiones, posición 53,8, frente a 4 copias en posiciones 72–82; «precio contenedor escombros» 4.117 impresiones, posición 61 | Medio | Sí: aprobar la fusión |
| 2 | Contenedores | Tabla de precios por tamaño (m³), qué incluye (días, transporte, canon, licencia), residuos admitidos, preguntas frecuentes, licencia de vía pública en Valencia | Habitissimo da tabla y preguntas frecuentes; nosotros, una frase «80–170 €» | Medio | Sí: precios, tamaños y condiciones |
| 3 | Contenedores | Mejorar las 48 páginas de pueblo (licencia de ese ayuntamiento, fotos reales) y crear «contenedor de poda» si se ofrece | Las de pueblo: 966 clics, posiciones 12–47; «precio alquiler contenedor poda valencia» posición 7 sin página | Medio | Sí: fotos; poda, si se hace |
| 4 | Todos | Perfil de Empresa en Google y reseñas reales; bloque de confianza (años, garantía, carnés RITE, gas y gases fluorados, fotos propias) | SERP dominada por directorios con nota y número de opiniones; «electricista cerca de mí» 3.665 impresiones (mapa) | Medio | Sí: todo |
| 5 | Aire | Dejar 2 URL (servicio y precio); fusionar 5; añadir preguntas frecuentes, qué incluye, extras y acreditaciones | 10 páginas en posiciones 61–85; «instalador aire acondicionado» 5.224 impresiones, posición 61 | Medio | Sí: confirmar precios de 2020, carnés y marcas |
| 6 | Boletín | Un solo precio (hoy dice 140 € y «desde 80 €»); fusionar 4 páginas; tabla por trámite y qué pasa si sale desfavorable | /boletin-electrico-valencia/ 8.768 impresiones, posición 62; Habitissimo: tabla por trámite | Bajo-medio | Sí: precio real |
| 7 | Electricista | Fusionar urgencias (3 páginas) y barato/económico en el hub; precios de hora, desplazamiento y urgencia | Hub 10.419 impresiones, 0 clics, sin precios; Cronoshare da la tabla completa | Medio | Sí: tarifas |
| 8 | Reformas | Escribir /reformas/cambio-de-banera-por-plato-de-ducha/ (hoy vacía) | Cronoshare tiene páginas por pueblo de Valencia; guía de Habitissimo de unas 2.000 palabras | Medio | Sí: si se hace, precio y fotos |
| 9 | Reformas | Ampliar /reformas/de-bano-valencia/ (precio, proceso, plazos, preguntas frecuentes) y fusionar /reformas/de-bano/ | 8.147 impresiones, posición 84, unas 250 palabras | Medio | Sí: precios y obras reales |
| 10 | Pintores | Una URL de servicio (/pintor-valencia/) y fusionar 7; tabla por tamaño de piso y extras en /precio-pintar-metro-cuadrado/ | 8 páginas en posiciones 63–77; «pintor en valencia» 2.208 impresiones, posición 63 | Medio | Sí: precios |
| 11 | Varios | Decidir si se sirve fuera de Valencia (boletín en Alicante y Málaga, pintores en Mallorca, casas contenedor en Madrid…); si no, páginas puerta | Boletín fuera: 30 páginas, 9 clics; casas contenedor: 26 páginas | Bajo (decidir) | Sí |
| 12 | Prefabricadas | Confirmar si se construyen o venden; si sí, precios, modelos, licencias y preguntas frecuentes, y diferenciar el catálogo | /casas-prefabricadas-valencia/ 8.639 impresiones, posición 82, 0 cifras | Alto | Sí |
| 13 | Gas | Enlazar /calentador-de-agua-valencia/ con la de gas y decidir la fusión cuando haya datos | «instalación de calentador valencia» 409 impresiones, posición 81 | Bajo | No |
| 14 | Limpieza | Fusionar las 3 páginas en /limpieza-valencia/; precios y tipos solo si se ofrece | 334 impresiones, 0 clics; pendiente de volumen | Bajo | Sí |
| 15 | Piscinas y fontanero | No invertir; quitar el «estamos realizando cambios en nuestra tienda»; fontanero solo si es real | Piscinas: 17 páginas, 3 clics; fontanero: 153 impresiones | Bajo | Sí |

No se propone inventar ningún precio, garantía, reseña ni foto. Todo lo marcado con «Sí» depende de Yama.

## Fuentes de la SERP y de la competencia

- https://www.habitissimo.es/presupuestos/retirar-escombros
- https://www.cronoshare.com/servicios/alquiler-contenedores-obra/valencia/torrent
- https://www.cronoshare.com/cuanto-cuesta/instalar-aire-acondicionado/valencia
- https://trustlocal.es/valencia/valencia/instalador-aire-acondicionado/
- https://www.cronoshare.com/cuanto-cuesta/electricista/valencia
- https://www.habitissimo.es/presupuestos/boletines-instalaciones-electricas
- https://www.certicalia.com/boletin-electrico/valencia (solo lo que mostraba el buscador; la página dio 403)
- https://www.cronoshare.com/cuanto-cuesta/pintar-piso/valencia
- https://www.habitissimo.es/presupuestos/cambiar-banera-por-ducha
- https://www.habitissimo.es/empresas/reformas-banos/valencia
- https://www.cronoshare.com/servicios/fontaneros-urgentes/valencia/valencia
- https://trustlocal.es/valencia/valencia/empresa-de-limpieza/
- https://www.habitissimo.es/presupuestos/construccion-casas-prefabricadas
- https://www.habitissimo.es/empresas/construccion-piscinas/valencia
- https://www.habitissimo.es/presupuestos/instalar-o-cambiar-calentador-gas (solo lo que mostraba el buscador)
- https://www.paginasamarillas.es/a/servicio-de-contenedor/valencia/ (solo lo que mostraba el buscador; bucle de redirecciones)
