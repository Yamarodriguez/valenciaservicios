# Auditoría SEO completa (04-12-2026)

Pedido por Yama: «utiliza las skills de SEO y analiza todo en profundidad nuevamente».
Estado: informe en commit 819416d; los 7 arreglos de plantilla, publicados (ver el final).

Skills usadas: seo-master (método del máster BIGSEO, puesto al día a 2026), revisión de datos de Search Console, auditoría técnica del código, SEO local y búsqueda con IA (AEO/GEO).
Cada parte la hizo un agente por separado, sin escribir en el proyecto. Luego comprobé a mano los hallazgos más importantes, y todos se confirmaron.

Detalle completo, con tablas y ejemplos, en `informes/seo-auditoria/`:

- `search-console.md`: datos de 16 meses.
- `tecnico.md`: rastreo de las 516 páginas de la copia con Google encendido.
- `competencia.md`: palabras clave y competencia por grupos.
- `local-confianza-ia-velocidad.md`: SEO local, confianza, IA y velocidad.

## Lo esencial, en 6 puntos

1. **La web vieja está perdiendo visitas desde Google.**
   - Clics de agosto a noviembre: 1.132 en 2025 y 289 en 2026, un 74 % menos.
   - Por meses: unos 300 al mes en otoño de 2025, y 50–110 al mes en otoño de 2026.
   - Las caídas fueron en diciembre de 2025, abril de 2026 y agosto–septiembre de 2026.
   - La primera coincide con una actualización de Google, pero que coincida no prueba que sea la causa.
2. **Los contenedores de escombros son la mitad del negocio en Google:** 1.271 de 2.521 clics (50 %). Las páginas de pueblo funcionan: 48 páginas, 966 clics.
3. **El mayor riesgo es tener muchas páginas casi iguales.**
   - 243 de 516 páginas tienen otra gemela parecida en un 80 % o más.
   - Hay páginas de ciudades donde no se trabaja: 40 de boletín eléctrico por toda España, con 24 clics en 16 meses, y 26 de casas de contenedores.
   - Desde 2024 Google castiga eso como «páginas puerta» o «contenido masivo de poco valor». Puede pesar sobre toda la web, no solo sobre esas páginas.
4. **Para cada búsqueda importante compiten varias páginas nuestras, y ninguna gana.**
   - «Aire acondicionado Valencia»: 10 a 13 páginas, todas entre las posiciones 80 y 85.
   - También pasa con pintores (8 páginas), el precio del contenedor (4), el boletín y limpieza.
5. **Faltan señales de confianza y de negocio local.**
   - No hay empresa ni CIF visibles: el titular legal es una persona («Creador web - Marketing digital»).
   - La web dice «instaladores autorizados», pero no enseña el número de empresa instaladora.
   - La dirección no cuadra: Finestrat con código postal 46004.
   - No hay reseñas ni he encontrado Perfil de Empresa en Google.
   - El nombre cambia según el sitio: «Servicios valencia» o «Valencia Servicios».
   - En búsquedas como «electricista cerca de mí» (3.665 impresiones) manda el mapa de Google, y sin perfil no se sale en él.
6. **La parte técnica nueva está bien hecha:**
   - Las 516 canónicas son correctas y el mapa del sitio está limpio.
   - Los datos estructurados son válidos en todas.
   - No hay fotos sin texto alternativo.
   - Las páginas son ligeras y no se mueven al cargar (CLS 0).
   - Lo que falla viene casi todo del contenido original de WordPress.

## 1. Lo que ya está bien (no tocar)

- 516 páginas con canónica correcta; mapa del sitio solo con páginas que existen e indexables.
- Datos estructurados válidos en todas; las 386 preguntas frecuentes marcadas se ven en la página.
- 0 fotos sin texto alternativo o sin medidas; páginas de 95 a 286 KB; casi nada de JavaScript.
- La página 404 da 404; Netlify ya pasa a minúsculas y añade la barra final.
- Las páginas de termo y gas contestan arriba del todo a las preguntas clave (precio, plazo, quién lo instala), que es lo que buscan Google y las IA.

## 2. Arreglos que puedo hacer ya (solo plantillas, sin tocar textos originales)

| # | Arreglo | Por qué | Esfuerzo |
|---|---|---|---|
| 1 | **Fecha de última modificación real** en el mapa del sitio y en las páginas rehechas o nuevas. Hoy la portada dice 2023 y el termo de Valencia, rehecho ayer, dice 2021. | Google usa esa fecha para saber qué volver a mirar. | Bajo |
| 2 | **Foto principal sin carga diferida** en los 19 listados, y el logo sin «prioridad alta» (compite con la foto principal en 486 páginas). | Velocidad: la foto grande tarda 2,2 s en salir. | Bajo |
| 3 | **Mapa de Google que se carga al pulsarlo**, no al abrir la página: hoy son unos 440 KB de más en 436 páginas. | Velocidad en móvil. Se ve igual. | Medio |
| 4 | **Teléfono, correo, «24 horas» y zona en el pie**, y horario y zona en /contacto/. | Confianza y SEO local. Son datos que ya tenemos (site.json). | Bajo |
| 5 | **Más enlaces a las páginas que traen dinero**: /precio-contenedor-escombros-valencia/ (260 clics, solo 4 enlaces en el texto) y la de gas (no está en ningún menú). | Google da más fuerza a lo que más se enlaza. | Bajo |
| 6 | **Caché de estilos con versión** en el nombre del fichero. | Que tras subir un cambio nadie vea el diseño viejo durante días. | Bajo |
| 7 | **Página 404** sin canónica a una dirección que no existe. | Limpieza. | Bajo |

## 3. Decisiones tuyas (tocan el contenido original)

1. **Páginas de ciudades donde no trabajáis.** Opciones: dejarlas, quitarlas de Google (noindex) o quitarlas y redirigirlas a la de Valencia.
   - 40 de boletín eléctrico (Vigo, Gijón, Canarias…): 24 clics en 16 meses.
   - 26 de casas de contenedores (Madrid, Bilbao…): 213 clics.
   - Pintores en Mallorca y otras sueltas.
   - Mi recomendación: quitar las de boletín y valorar las de casas según lo que den en AdSense.
2. **Las 15 páginas para Argentina.**
   - Traen 446 clics (el 18 %), 312 de ellos de una sola página.
   - Llevan un teléfono +54 y ponen «Argentina» como zona de servicio en los datos de las 516 páginas.
   - Esas visitas no pueden ser clientes. Solo tienen sentido si dan dinero en AdSense, y eso solo lo sabes tú.
   - Como mínimo, quitaría «Argentina» de la zona de servicio de la empresa.
3. **Juntar las páginas repetidas** (cada grupo, con 301 a la que se queda):
   - aire acondicionado en Valencia: de 10–13 páginas a 2 (servicio y precio);
   - pintores: de 8 a 1;
   - precio del contenedor: de 4 copias a 1;
   - boletín: de 4 a 1;
   - limpieza: de 3 a 1.

   Hoy la regla es «Repetido: se deja», así que esto necesita tu sí. Es lo que más puede mover las posiciones.
4. **Páginas vacías o rotas:**
   - /interruptores-electricos/ dice «no hay publicaciones» y sale en el menú de 296 páginas.
   - «Cambio de bañera por plato de ducha» solo tiene el título (15 palabras).
   - /instalacion-aire-acondicionado/equipos/ enseña un código de Amazon roto.
   - /lamparas/.

   Opciones: escribirlas, si hacéis ese trabajo, o quitarlas.
5. **Redirecciones copiadas de la web vieja que mandan «electricista Valencia» a Picassent.** Las cambiaría a la página de electricista de Valencia.
6. **Enlaces dentro de los textos originales:**
   - 74 pasan por una redirección;
   - 67 están rotos, por ejemplo /medidas-de-contenedor;
   - 306 no llevan la barra final.

   Arreglarlos no cambia nada que se vea; solo apunta cada enlace a su página buena.
7. **Títulos:** 352 de 516 pasan de 60 caracteres, 149 llevan emojis y 25 van en mayúsculas. Hoy la regla es «los de ahora». Los iría arreglando por grupos, empezando por los que más impresiones tienen.
8. **El nombre de la marca:** «Valencia Servicios» o «Servicios valencia». Google ya os encuentra por «valencia servicios» (posición 1). Propongo **Valencia Servicios** en todas partes.

## 4. Datos que solo tienes tú

- **Empresa y CIF**, y el **número de empresa instaladora** de gas y de electricidad. Es lo que más confianza da y lo pide la propia profesión.
- **Dirección real** (la de Finestrat con 46004 no cuadra).
- **Perfil de Empresa en Google** (¿existe?) y **reseñas** reales. Sin perfil no se sale en el mapa.
- **Fotos de vuestros trabajos**, años de experiencia y garantía.
- **Precios**: contenedores por m³, aire acondicionado, boletín (hoy se contradice: 140 € en un sitio y «desde 80 €» en otro), electricista y pintores.
- **Qué servicios sí hacéis**: contenedor de poda, reparación y mantenimiento de aire, limpieza, casas prefabricadas, piscinas, fontanería.

## 5. Búsquedas con demanda y sin página buena

Hay que confirmar antes que hacéis el servicio.

| Búsqueda | Impresiones (16 meses) | Hoy |
|---|---|---|
| Reparación y mantenimiento de aire acondicionado | 11.333 | La página que hay está en la posición 85 |
| Contenedor de poda | 3.655 | Una búsqueda ya está en la posición 7, sin página propia |
| Reparación de termo eléctrico | 2.449 | Sin página propia |
| Contenedores por pueblo (Cullera, Oliva, Gandía, Alzira, Sagunto) | 4.473 | Posiciones 14 a 25: mejorando esas páginas pueden subir a la primera página |

## 6. Orden recomendado

1. **Ya:** los arreglos del punto 2 (plantillas).
2. **Con tu sí:**
   - quitar las páginas de fuera de la zona;
   - arreglar las páginas vacías, las redirecciones a Picassent y los enlaces rotos;
   - quitar «Argentina» de la zona de servicio.
3. **Con tus datos:** el bloque de confianza (empresa, número de instalador, garantía, fotos), el Perfil de Empresa en Google y los precios de contenedores.
4. **Después:**
   - juntar las páginas repetidas, grupo a grupo, empezando por los contenedores, que es lo que más trae;
   - mejorar las páginas de pueblo de contenedores;
   - las páginas nuevas del punto 5.
5. **Fase 7 (lanzamiento):** encender Google con dos cambios a la vez (`site.json → indexar` y la redirección de netlify.app a www en netlify.toml), la línea del mapa en robots.txt, y dar de alta la web en Bing Webmaster Tools (alimenta a ChatGPT y a Copilot).

## Lo que no se ha podido medir

- **Google España no se ha visto directamente:** la herramienta de búsqueda no es Google España y el navegador lo tiene bloqueado, así que el mapa local no está comprobado.
- **PageSpeed de Google no respondió** (límite diario). La velocidad se midió a mano, simulando un móvil con 4G lento.
- **No hay volúmenes de búsqueda:** se usan las impresiones de Search Console, que no es lo mismo.
- **Search Console:** la exportación no dice qué página sale para cada búsqueda, así que las páginas que compiten entre sí son «probables», no seguras. Las impresiones de mayo de 2025 a abril de 2026 tienen un fallo de Google, por eso las tendencias se leen solo con los clics.

## Hecho: los 7 arreglos de plantilla (04-12-2026)

Yama: «Sí, hazlos». Estado: **commit 819416d en main, publicado en netlify.app** (noindex hasta la Fase 7). todo, todo:visual y auditar a 0. No cambia ningún texto original.

1. **Fechas reales.** Las páginas rehechas o ampliadas llevan la fecha de su último cambio en el mapa del sitio y en los datos para Google:
   - portada: 03-12-2026;
   - 81 páginas de termo y la de gas: 04-12-2026.

   Antes decían 2021 o 2023. Las fechas están en `src/data/fechas-cambios.json`, y el validador se para si alguien cambia esas páginas y no pone la fecha nueva. Probado: con una fecha vieja, da fallo.
2. **Velocidad:**
   - El logo ya no compite con la foto principal.
   - En los 11 listados y en las páginas sin Elementor, la primera foto se carga enseguida.
3. **Mapas de Google:** se cargan cuando el visitante se acerca a ellos, no al abrir la página. En ordenador bajaban 1,7 MB aunque estuvieran muy abajo. Se ven igual (comprobado con capturas, antes y después). Sin JavaScript sale el de siempre.
4. **Pie:** teléfono, WhatsApp, correo y «Valencia y provincia», debajo de «De lunes a domingo las 24 Horas». Como el pie sale también en /contacto/, ahí ya están el horario y la zona sin tocar su texto.
5. **Más enlaces:**
   - **«Calentador de gas»** en el menú, dentro de «Termo eléctrico». Va en `src/data/menu-extra.json`, para que no se pierda si se vuelven a copiar los menús de WordPress.
   - **/precio-contenedor-escombros-valencia/** sale la primera en «Más páginas de contenedores de escombros», en todas las páginas de ese grupo.
6. **Caché de estilos:** las hojas de estilo y el script llevan una huella en la dirección (`?v=…`) que cambia con el fichero, así que un cambio de diseño se ve enseguida. Falta el script de la portada (`portada.js`), que se queda como estaba.
7. **Página 404** sin canónica a una dirección que no existe.

Para comprobar el mapa diferido, el comparador de contenido no cuenta dos veces el mapa de `<noscript>` (`scripts/comparar-contenido.mjs`).
