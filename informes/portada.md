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
