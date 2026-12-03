# Portada nueva (02-12-2026)

Pedido de Yama: «por favor analiza todos los servicios y haz una portada mucho más profesional y bonita tomando como referencia la de Leroy Merlin».

**Estado:** main publicado (commit 7f6a5a1, con el visto bueno de Yama: «Sí, súbela»). En valenciaservicios.netlify.app, todavía con noindex; comprobado allí: la portada nueva, el H1, /buscar.json y portada.css. Interruptor: `src/data/diseno.json` → `portada_nueva` (false = la portada de Elementor, como en vivo).

## Análisis de los servicios

507 páginas (sin legales ni listados), agrupadas por servicio (`src/lib/grupos.ts`), con los clics de Google de 16 meses (`origen/search-console/paginas.csv`):

| Servicio | Páginas | Clics | Las que más traen |
|---|---:|---:|---|
| Contenedores de escombros | 51 | 1.243 | precio contenedor escombros Valencia (260), Puçol, Alzira, Sagunto, Torrent… |
| Argentina | 15 | 445 | aire acondicionado Santa Fe (312), casas prefabricadas Argentina, Mendoza, Rosario |
| Casas prefabricadas y contenedores marítimos | 41 | 384 | casas prefabricadas Valencia, contenedores marítimos Murcia y Valencia |
| Aire acondicionado e instalaciones | 83 | 142 | instalación aire acondicionado Valencia, precios, Alginet |
| Termos eléctricos | 72 | 89 | termo eléctrico Sueca (39) |
| Portada | 1 | 83 | |
| Electricistas y boletines | 112 | 64 | boletín eléctrico Valencia, reformas eléctricas, precio boletín |
| Pintores | 63 | 39 | pintor Palma de Mallorca, precio pintar metro cuadrado |
| Otras (contacto, tiendas, fotógrafo…) | 15 | 18 | |
| Reformas, fontanería y construcción | 24 | 10 | pladur Valencia, escayolistas |
| Piscinas | 18 | 3 | |
| Limpieza | 4 | 0 | |

Conclusión: lo que trae gente son los contenedores de escombros, las casas prefabricadas y de contenedores y el aire acondicionado; la portada vieja casi no los enseñaba (empezaba por construcción, reformas, proyectos y diseño 3D, y repetía bloques).

## Referencia: Leroy Merlin

Su web no deja leerla con herramientas automáticas (responde «prohibido»), así que se ha seguido el esquema conocido de las portadas de las grandes tiendas del hogar, sin copiar nada suyo (ni colores, ni textos, ni fotos):
buscador grande arriba → ventajas → categorías con foto → tarjetas destacadas → todo el catálogo → inspiración → guías → contacto.

## Qué lleva la portada (de arriba abajo)

1. **Arriba**: «Valencia servicios / Los servicios para tu hogar» (el H1), el primer párrafo de la portada en vivo, un **buscador** de los 483 servicios («termo gandía» → Termo eléctrico Gandía), botones de presupuesto, teléfono y WhatsApp, y 3 fotos.
2. **Ventajas**: visitas y presupuestos gratis, 12 meses de garantía, financiación, «llave en mano» (eran 4 fotos con texto del carrusel en vivo; ahora son texto).
3. **¿Qué necesitas?**: 15 servicios con foto, cada uno a su página principal.
4. **Lo más pedido**: casas prefabricadas, precio de contenedor de escombros, aire acondicionado y boletín eléctrico desde 140 € (las de más clics).
5. **Todos los servicios, por zonas**: 9 tarjetas con las 6 páginas de más clics de cada servicio (en el móvil, 3) y cuántas páginas tiene.
6. **Apasionados del hogar**: el texto de los 20 años y los 4 valores de la portada en vivo.
7. **Diseño 3D**: el bloque de la portada en vivo con 4 de sus fotos.
8. **Precios y guías** (8 páginas de precios y medidas) y **claves para contratar un buen servicio** (el desplegable de la portada en vivo).
9. **También en Argentina**: las 15 páginas.
10. **¿Quieres un presupuesto?**: presupuesto, WhatsApp y teléfono.

Textos: todos de la portada en vivo o del título de la página enlazada (`src/data/portada.json` dice de dónde sale cada uno). Solo se han puesto tildes que faltaban («Además», «más de 20 años») y, en las listas, los nombres que iban en mayúsculas se escriben normal («AIRE ACONDICIONADO ALGINET» → «Aire Acondicionado Alginet»; `src/lib/nombre.ts`, solo en la lista, no en la página).
Fotos: todas de la propia web (`public/img`), elegidas sin letras encima.

## Para Google

- Mismo título, descripción, dirección (canónica), og:image y datos estructurados que antes; un solo H1.
- La portada pasa a enlazar 87 páginas distintas de la web (antes, 15).
- Sigue con noindex hasta la Fase 7, como toda la web.

## Archivos

- `src/components/Portada.astro` (la portada; si un enlace no lleva a una página publicada, la compilación se para), `src/data/portada.json` (textos y fotos), `public/diseno/portada.css` y `public/diseno/portada.js` (buscador; sin JavaScript no se enseña).
- `src/pages/buscar.json.ts` → `/buscar.json` (la lista del buscador; se pide solo al escribir).
- `src/data/cambios-aprobados.json` → `paginas_rediseñadas`: los comprobadores de encabezados, contenido y maquetación no comparan la portada con la web vieja mientras el interruptor esté encendido (todo lo demás, sí).

## Comprobaciones

- `npm run todo`: TODO A 0 (506 páginas comparadas, 1 rehecha a petición de Yama sin comparar).
- `npm run todo:visual`: 0 404, 0 de contraste, 0 desbordes.
- `npm run auditar`: 0 fallos (515 páginas indexables con el interruptor encendido; títulos, descripciones, canónicas, og:image, un H1, enlaces que llegan).
- Buscador probado en la copia compilada: «termo gandia» + Intro → /termo-electrico-gandia/.
- Capturas: `capturas/portada-nueva-ordenador.png` y `capturas/portada-nueva-movil.png`.

## Después: títulos (H1, H2, H3) pensados para Google (02-12-2026)

Pedido de Yama: «el h1 es valencia servicios y los h2 tienen servicios en valencia servicios etc etc, analizarlos y hacerlos seoptimizados».

**Estado:** main publicado (commit eb051ab, con el visto bueno de Yama: «Sí, súbelos»). Comprobado en valenciaservicios.netlify.app: el H1 y los 9 H2 nuevos, y sigue con noindex.

Se han usado las búsquedas de Search Console (`origen/search-console/consultas.csv`, 16 meses). Las que más clics traen son estas, y entre paréntesis las veces que se enseñó la web:
- alquiler/precio de contenedor de escombros (24 + 13 + 8 clics);
- instalación de aire acondicionado (16 clics; 3.261 veces);
- casas prefabricadas y casas de contenedores;
- electricista 24 horas;
- pintor en Valencia (2.208 veces);
- la marca: «valencia servicios» sale la 1.ª, pero «servicios valencia» sale la 9.ª.

Los títulos de antes eran solo de adorno («¿Qué necesitas?», «Lo más pedido»…). Ahora cada título dice el servicio y el sitio, y el nombre corto queda encima como antetítulo pequeño (no es un título para Google). Solo dicen lo que ya dice la web.

| Antes | Ahora |
|---|---|
| H1 Valencia servicios / Los servicios para tu hogar | H1 **Servicios para el hogar y empresas en Valencia** (la marca va encima: «Valencia Servicios · Más de 20 años en el sector») |
| H2 ¿Qué necesitas? | H2 Nuestros servicios en Valencia |
| H2 Lo más pedido | H2 Los servicios más solicitados en Valencia, con 4 H3 (casas prefabricadas, precio de contenedor de escombros en Valencia, instalación de aire acondicionado, boletín eléctrico desde 140 €) |
| H2 Todos los servicios, por zonas | H2 Todos los servicios por zonas en Valencia (Yama, 02-12-2026: «dejar solo Valencia»; commit e281de1, publicado; antes «…: Valencia, Alicante, Murcia, Madrid…») (H3: alquiler de contenedores de escombros; casas prefabricadas, de contenedores y contenedores marítimos; aire acondicionado: instalación, tienda y servicio técnico; termos eléctricos: venta e instalación; electricistas y boletines eléctricos; pintores en Valencia; reformas, fontanería y construcción; construcción de piscinas; servicios de limpieza) |
| H2 Apasionados del hogar | H2 Empresa de reformas y servicios en Valencia con más de 20 años de experiencia |
| H2 Diseñamos en 3D para que sepas… | H2 Proyectos de reformas en 3D (la frase pasa al texto) |
| H2 Precios y guías | H2 Precios de contenedores, boletín eléctrico, aire acondicionado y pintura |
| H2 Claves para contratar un buen servicio… | H2 Claves para contratar una reforma con éxito (con sus 3 pasos como H3) |
| H2 También en Argentina | H2 Servicios en Argentina: Santa Fe, Rosario, Córdoba y Mendoza |
| H2 ¿Quieres un presupuesto? | H2 Pide presupuesto gratis y sin compromiso |

Un solo H1, ningún título repetido. El título de la pestaña y de Google (`<title>`: «VALENCIA SERVICIOS - Los servicios para tu hogar - Servicios valencia») sigue siendo el de ahora, como se decidió en la Fase 4.

Comprobaciones: `npm run todo` a 0, `npm run todo:visual` a 0 (un antetítulo con poco contraste, ya arreglado) y `npm run auditar` a 0.

## Después: título y descripción de Google de la portada (02-12-2026)

Pedido de Yama: «Sí, mejóralo». **Estado:** main publicado (commit 9ba53ba, con el visto bueno de Yama: «Sí, súbelo»). Comprobado en valenciaservicios.netlify.app: título, descripción y og:title nuevos, y sigue con noindex.

| | Antes (web vieja) | Ahora |
|---|---|---|
| Título (Google y pestaña) | VALENCIA SERVICIOS - Los servicios para tu hogar - Servicios valencia | **Servicios para el hogar en Valencia \| Valencia Servicios** (56 letras) |
| Descripción | Valencia servicios, servicios para el hogar: reformas integrales, construccion, baños, cocinas, diseño 3d, piscinas, instalaciones, limpieza | **Reformas, electricistas, aire acondicionado, termos, contenedores de escombros y casas prefabricadas en Valencia. Presupuesto gratis y atención 24 horas.** (153 letras) |

- **El título:** empieza por lo que se busca («servicios … Valencia», hoy en la 9.ª posición) y acaba con la marca, que ya sale la 1.ª. Cabe entero en Google, que corta hacia las 60 letras.
- **La descripción:** nombra los servicios que más clics traen. Solo dice lo que ya dice la web (presupuesto gratis, atención 24 horas).
- **Dónde está:** en `src/data/seo-aprobado.json` (el sitio previsto para los títulos aprobados). También cambian el og:title y el og:description, que es lo que se ve al compartir la portada por WhatsApp o en redes.
- **Lo que no cambia:** las demás páginas siguen con su título de siempre (decisión de la Fase 4).

Comprobaciones: `npm run todo` a 0 (SEO: 0 diferencias) y `npm run auditar` a 0 fallos.

## Después: listas por zonas solo con Valencia (02-12-2026)

Pedido de Yama («Sí», a cambiar las listas). **Estado:** main publicado (commit 9407ab9; Yama: «Sí, súbelos»), comprobado en valenciaservicios.netlify.app. En «Todos los servicios por zonas en Valencia» se quitan las páginas de otras ciudades y entran otras de la provincia de Valencia o sin lugar:

- **Casas prefabricadas y contenedores marítimos.** Salen Murcia, Madrid, Barcelona y Tarragona. Entran casas de contenedores Valencia, contenedores marítimos de segunda mano, venta de contenedores marítimos, el catálogo de casas prefabricadas y casas de contenedores.
- **Electricistas.** Sale Islas Baleares. Entran electricista de emergencia en Valencia y el boletín eléctrico de Sagunto.
- **Pintores.** Salen Palma de Mallorca, Alicante y lacadores de muebles. Entran pintor en Algemesí, en Buñol y en Sagunto.
- **Limpieza.** Sale Ibiza.

Las páginas de fuera siguen existiendo y en Google, enlazadas desde el bloque «Más páginas de…» de sus vecinas. El bloque «También en Argentina» se queda aparte, como estaba.

## Después: H2 y H3 más centrados en Valencia, sin título de Argentina (02-12-2026)

Pedido de Yama: «Servicios en Argentina: Santa Fe, Rosario, Córdoba y Mendoza: esto no, por favor pensar más H2 seoptimizados». **Estado:** main publicado (commit 8e3dafb; Yama: «Sí, súbelos»), comprobado en valenciaservicios.netlify.app.

Se han usado las búsquedas con «Valencia» que más veces enseñaron la web en Google (16 meses):
- instaladores de aire acondicionado en Valencia (2.671);
- pintor en Valencia (2.208);
- escayolista Valencia (1.668);
- reformas de baños Valencia (1.426);
- recogida de escombros Valencia (1.408);
- electricista Valencia (1.007);
- casas prefabricadas Valencia (834).

| Bloque | Antes | Ahora |
|---|---|---|
| Servicios | Nuestros servicios en Valencia | Reformas, electricistas, pintores e instaladores en Valencia |
| Lo más pedido | Los servicios más solicitados en Valencia | Contenedores de escombros, aire acondicionado y casas prefabricadas en Valencia |
| Por zonas | Todos los servicios por zonas en Valencia | (igual, ya aprobado) |
| Nosotros | Empresa de reformas y servicios en Valencia con más de 20 años de experiencia | (igual) |
| 3D | Proyectos de reformas en 3D | Diseño 3D de reformas de baños, cocinas y viviendas |
| Precios | Precios de contenedores, boletín eléctrico, aire acondicionado y pintura | Precios en Valencia: contenedores de escombros, boletín eléctrico, aire acondicionado y pintores |
| Consejos | Claves para contratar una reforma con éxito | Cómo elegir una empresa de reformas en Valencia |
| Argentina | Servicios en Argentina: Santa Fe, Rosario, Córdoba y Mendoza | **sin título**: solo «También en Argentina» en pequeño y los enlaces |
| Presupuesto | Pide presupuesto gratis y sin compromiso | Presupuesto gratis y sin compromiso en Valencia |

H3 de las tarjetas por zonas, con lo que se busca:
- Recogida y alquiler de contenedores de escombros
- Casas prefabricadas y de contenedores en Valencia
- Instaladores de aire acondicionado en Valencia
- Termos eléctricos en Valencia: venta e instalación
- Electricistas en Valencia y boletines eléctricos
- Pintores en Valencia
- Reformas de baños, pladur y escayola en Valencia
- Construcción de piscinas en Valencia
- Servicios de limpieza en Valencia

El resto:
- Un solo H1, ningún título repetido.
- Ningún título de bloque habla de otro sitio que no sea Valencia.
- Los enlaces de Argentina se quedan, porque esas 15 páginas traen 445 clics.

Comprobaciones: `npm run todo`, `npm run todo:visual` y `npm run auditar` a 0.

## H1 con la marca y segundo H2 «Servicios Valencia» (03-12-2026)

Pedido por Yama: «el h1 de la home es valencia servicios y lo que quieras y el h2 segundo servicios valencia».

- H1: «Valencia Servicios: servicios para el hogar y empresas en Valencia» (antes «Servicios para el hogar y empresas en Valencia»). El aviso de encima queda en «Más de 20 años en el sector», para no repetir la marca.
- Segundo H2: «Servicios Valencia: contenedores de escombros, aire acondicionado y casas prefabricadas» (antes «Contenedores de escombros, aire acondicionado y casas prefabricadas en Valencia»).

Estado: **publicado** en netlify.app (commit 9602571 en main, noindex).

## H2 «Servicios en Valencia» (03-12-2026)

Pedido por Yama: «el segundo h2 Reformas, electricistas, pintores e instaladores en Valencia sacarlo y poner servicios en valencia».

- El H2 de las tarjetas de servicios pasa a «Servicios en Valencia» (antes «Reformas, electricistas, pintores e instaladores en Valencia»).
- El de «lo más pedido» vuelve a «Contenedores de escombros, aire acondicionado y casas prefabricadas en Valencia»: el «Servicios Valencia» del cambio anterior era para este otro H2, y así no se repite.

Estado: **publicado** en netlify.app (commit 4336667 en main, noindex).

Corrección (03-12-2026): Yama no pidió cambiar el H2 de «lo más pedido». Vuelve a «Servicios Valencia: contenedores de escombros, aire acondicionado y casas prefabricadas», como estaba publicado en el commit 9602571. Estado: publicado (commit 4e983f6).

## Sin Argentina, preguntas frecuentes y H2 para Google (03-12-2026)

Pedido por Yama: «esto de argentina quitarlo de la home, pensar en preguntas frecuentes seoptimizadas para valencia servicios y otros h2 seoptimizados».

- **Fuera el bloque «También en Argentina»** de la portada. Las 15 páginas siguen publicadas y enlazadas entre ellas (bloque «Más páginas de…»).
- **Preguntas frecuentes sobre Valencia Servicios** (nuevo H2, también para Google como FAQPage), con respuestas sacadas de la propia portada: qué servicios, presupuesto y visita gratis, urgencias 24 horas, 12 meses de garantía, pago a plazos al 0 %, «llave en mano», diseño 3D antes de empezar y más de 20 años de experiencia.
- **H2 nuevos**, con búsquedas de Search Console (los tuyos, el H1, «Servicios en Valencia» y «Servicios Valencia: …», no se tocan):

| Antes | Ahora | Búsqueda |
|---|---|---|
| Empresa de reformas y servicios en Valencia con más de 20 años de experiencia | Empresa de reformas integrales en Valencia con más de 20 años de experiencia | «reformas integrales valencia» (613) |
| Diseño 3D de reformas de baños, cocinas y viviendas | Reformas de baños y cocinas en Valencia con diseño 3D | «empresas de reformas de baños en valencia» (565) |
| Precios en Valencia: contenedores de escombros, boletín eléctrico, aire acondicionado y pintores | Precios en Valencia: contenedor de escombros, electricista, boletín eléctrico, aire acondicionado y pintor | «precio contenedor escombros» (4.117), «precio hora electricista valencia» (465), «precio boletín eléctrico» (435) |
| Presupuesto gratis y sin compromiso en Valencia | Presupuesto gratis en Valencia y urgencias 24 horas | «electricista 24 horas» (1.176), «electricista de urgencias» (604) |

Se quedan igual «Todos los servicios por zonas en Valencia» y «Cómo elegir una empresa de reformas en Valencia».

Estado: **publicado** en netlify.app (commit 4e983f6 en main, noindex).
