# valenciaservicios.com — migración de WordPress a Astro
Yama, no técnico: castellano de España, de tú, sin jerga. Lo hace Claude.
Cada informe dice el estado (local / commit / main publicado).

## Decisiones
Diseño B (nuevo, «más profesional») decidido el 01-12-2026 y APROBADO el 02-12-2026 (sin referencias: «rediseño profesional»). El resto del formulario, más adelante.
Interruptores del diseño en src/data/diseno.json: cabecera y pie en las 18 páginas «lienzo», migas visibles, listados sin autor,
teléfono en la cabecera y bloque «Más páginas de…» (los dos de la Fase 4), encajonado (Yama, 02-12-2026: caja de 1280 px)
y portada_nueva (Yama, 02-12-2026: «como la de Leroy Merlin»; textos en src/data/portada.json, informes/portada.md). termos_nuevos (Yama, 03-12-2026: 10 páginas de termo rehechas; src/data/termos.json, informes/termo.md).
Diseño B · DNS en OVH (se quedan, por defecto). Por recomendación (Yama: «sigue», 02-12-2026; se pueden cambiar, ver informes/fase4.md):
Países: todo en la raíz (15 de Argentina en src/data/paises.json) · Títulos: los de ahora (salvo la portada y 12 de termos: seo-aprobado.json, Yama 02/03-12-2026) · Repetido: se deja · Sin clics: se quedan ·
AEO: llms.txt + datos + robots, sin reescribir textos (eso, después del lanzamiento) · WhatsApp sin el 34 arreglado (cambios-aprobados.json)

## Datos
GA4 [? hoy GTM-PRRF4KT + UA-146268786-1] · AdSense ca-pub-7333712322602518 (ads.txt ya lo tiene) · mensaje de privacidad UE: lo activa Yama en AdSense
Verificación Google: meta zdP9y3TGjCzD-JXGiS8LiMLhERF7dDiIiGcl48r0n1A · Bing: no tenía (en la Fase 7, importar de Search Console)
Formulario avisa a: el Hotmail de Yama (Yama, 09-12-2026; se pone en Netlify; la dirección no se escribe aquí: repositorio público)
Titular: el de las legales vivas, que se publican tal cual (la dirección no cuadra: Finestrat con CP 46004, pendiente de Yama)
Teléfono +34 666 171 391 · WhatsApp el mismo · correo administracion@valenciaservicios.com · 24 h (site.json, con su fuente)
Servicios sí: gas (instaladores autorizados), cambiar gas por termo eléctrico, instalación en el mismo día; marcas Junkers/Bosch, Cointra, Ariston/Fleck (Yama, 04-12-2026) / no [?] · Palabras prohibidas [?] · Con clics en 16 meses: 225 de 507 URL (2.521 clics)
Repositorio https://github.com/Yamarodriguez/valenciaservicios (público; rama main) · Netlify https://valenciaservicios.netlify.app (se publica solo al subir a main) · DNS y correo en OVH

## Origen
origen/: 9 XML (extraer-xml.mjs los lee todos juntos; saca páginas Y entradas), search-console/ (16 meses), dns-antes.json.
367 páginas + 140 entradas. La entrada de-piscina-valencia vive en /reformas/de-piscina-valencia/ (el XML dice otra): usar la viva.
WordPress tiene redirecciones propias (pintor-elche → pintores-en-elche…) y acepta mayúsculas/sin barra: falta la lista del plugin.
Dominio con www en todo (site.json, astro.config). La web viva no tiene Open Graph (el kit añade el básico).

## Reglas
Método: skill migrar-wordpress (reglas.md siempre; de fases.md solo la fase que toque).
Original intocable salvo petición; cambios en src/data/cambios-aprobados.json.
Nada inventado: solo fuentes abiertas. Todo a 0 antes de subir.
Agentes: no escriben en el proyecto. Una sola sesión por carpeta.

## Estado
Fase 0 hecha (01-12-2026): informes/inventario.md. Interruptor de Google: apagado.
Fase 1 hecha (01-12-2026), solo en local: informes/fase1.md. 504 HTML en referencia/, fotos en public/img/, estilos-wordpress/.
Fase 2 hecha en local (01-12-2026): informes/fase2.md. `npm run generar` y `npm run todo` a 0 (8 pasos, con
comprobar-urls: 528 URL de Google existen o redirigen). Sin commit ni publicar. Lo esencial:
- Elementor antiguo (sección › columna › widget): clases, recortes de foto y shortcodes salen de referencia/.
- 6 URL (/instalacion/, /electricista/, /reformas/, /presupuesto/, /servicios-electricos/, /interruptores-electricos/)
  enseñan en vivo el listado de su categoría: se copia, con /page/N/ (scripts/bajar-archivos.mjs).
- 18 páginas sin cabecera en vivo y 14 sin pie: en la Fase 3 llevan las de la web (diseno.json).
- 29 redirecciones en netlify.toml; las de enlaces internos, preguntadas a la web viva (redirecciones-desde-vivo.mjs).
- Fallos del original intactos: src/data/fallos-original.json (avisos del validador).
- rollup va como @rollup/wasm-node: Windows bloquea el binario nativo.
Vídeos comprimidos con el mismo nombre (Yama, 01-12-2026): public/img pasa de 1,2 GB a 498 MB y va a git; originales en origen/videos-originales/.
02-12-2026: primer commit en main (f495d70) y subido a GitHub; hook pre-push instalado (npm run todo).
Fuera de git (solo local): referencia/, origen/, estilos-wordpress/, kit/, JSON derivados de la raíz.
Fase 2 CERRADA (02-12-2026): publicada en netlify.app con noindex; comprobar-web contra netlify.app a 0 (456 páginas
y 24 fotos de Google, 504 del sitemap, 29 redirecciones, 404). Fase 3 CERRADA (02-12-2026): commit 6c501d2 en main, publicada en netlify.app (noindex); todo y todo:visual a 0. informes/fase3.md. Diseño B en public/diseno/base.css (colores del logo, letra Manrope),
cabecera/pie/menú móvil nuevos, migas visibles; estilos-diseno.mjs quita el justificado y cambia la textura gris y los
degradados por colores de la marca. todo:visual (scripts/visual.mjs) mira 11 páginas tipo a 1400, 1100 y 390 px.
Fase 4 CERRADA (02-12-2026): commit 43f4ac8 en main, publicada en netlify.app (noindex): informes/fase4.md. todo, todo:visual y `npm run auditar` a 0 (copia con el
interruptor encendido en dist-auditoria/: 0 sin título/descripción/canónica/og:image, 0 con varios H1, 0 sin enlaces que lleguen).
Datos estructurados en Base.astro y [...slug].astro (FAQPage 46, BlogPosting 140); descripciones y og:image que faltan, de la propia
página (src/lib/seo.ts); /llms.txt por grupos (src/lib/grupos.ts); robots como el vivo.
Diseño encajonado + arreglos de huecos y tarjetas (informes/fase4.md, al final): commit 319b0da, publicado en netlify.app (noindex).
Portada nueva (02-12-2026): buscador, servicios con foto, lo más pedido, todos los servicios; no se compara con la vieja
(cambios-aprobados.json → paginas_rediseñadas). Commit 7f6a5a1, publicada en netlify.app (noindex); todo, visual y auditar a 0.
Títulos H1/H2/H3 de la portada para Google (Yama, 02-12-2026), con las búsquedas de Search Console: commit eb051ab, publicados en netlify.app (noindex). informes/portada.md.
Título y descripción de Google de la portada nuevos (seo-aprobado.json, Yama 02-12-2026): commit 9ba53ba, publicados en netlify.app.
Luego (Yama): listas por zonas solo de Valencia y H2/H3 con búsquedas de Valencia, sin título de Argentina: commit 8e3dafb, publicado.
Termo eléctrico (Yama, 03-12-2026): competencia analizada; grupo A (10 páginas, 12 títulos) commit d0c5875, publicado en netlify.app (informes/termo.md); guía ampliada con más H2 en todas (diseno.json → termos_guia, src/data/termos-guia.json) commit b5ce0b6, publicada; las 4 tarjetas de servicios otra vez en las 10 rehechas, mejoradas (termos.json → servicios) commit e7f306d, rediseñadas y antes de las preguntas commit b6eef0b, publicadas; estudio de las 81 páginas y de la competencia en informes/termo.md; grupo B espera datos de Yama.
Portada (Yama, 03-12-2026): H1 «Valencia Servicios: …», H2 «Servicios en Valencia» y «Servicios Valencia: …», sin Argentina, 8 preguntas frecuentes (FAQPage) y 4 H2 con búsquedas: commit 4e983f6, publicado.
Calentador y termo de gas (Yama, 04-12-2026): página nueva /calentador-de-gas-valencia/ (src/data/gas.json, precios de mercado con fuente): commit 110f7c6, publicada en netlify.app; informes/gas.md.
Commit 670aa19, publicado en netlify.app (04-12-2026): termos con marcas, cambio gas→eléctrico y «mismo día»; títulos de las tarjetas de servicios en H2 (termo y gas); 6 fotos de licencia libre en la de gas (public/img/2026/12/, créditos en gas.json → fotos). informes/termo.md y gas.md.
Auditoría SEO completa (04-12-2026, Yama: «analiza todo en profundidad»): informes/seo-auditoria.md + informes/seo-auditoria/ (4 partes). Los 7 arreglos de plantilla: commit 819416d, publicados en netlify.app (fechas reales con src/data/fechas-cambios.json, comprobadas por validar; mapas diferidos; pie con contacto; gas en el menú con src/data/menu-extra.json; ?v= en los estilos); el resto espera decisiones de Yama.
Pintor y electricista (Yama, 04-12-2026): /pintor-valencia/ + 32 pueblos y /electricista-valencia/ + /electricista/24-horas-valencia/ + 33 barrios y pueblos, rehechas con src/components/Oficio.astro (src/lib/oficios.ts; datos en src/data/pintor.json y electricista.json; interruptores pintor_nuevo, pintores_pueblos, electricista_nuevo, electricistas_pueblos); 15 copias juntadas con 301 (cambios-aprobados.json → paginas_fusionadas, validar las comprueba). Commit 426bb82, publicado en netlify.app (noindex). informes/pintores.md y electricista.md.
Aire acondicionado (Yama, 07-12-2026, con la skill seo-master): /instalacion/aire-acondicionado-valencia/ + 6 variantes (precios, split, multisplit, conductos, cassette, servicio técnico) + 49 barrios y pueblos con Oficio.astro (src/data/aire.json; interruptores aire_nuevo y aires_pueblos); 11 copias juntadas con 301; los enlaces del menú y las migas a una juntada van a su destino (src/lib/paginas.ts → sinFusion). todo, visual y auditar a 0. Commit 9e94fb9, publicado en netlify.app (noindex). informes/aire.md (precios propios que no cuadran: espera a Yama).
Servicios de pintor (Yama, 07-12-2026: «ahora para el servicio de pintor o pintores», skill seo-master): 10 variantes de /pintor-valencia/ (baratos, precio m², gotelé, fachadas con permisos del Ayuntamiento, lacado de puertas y de muebles, decorativa, estuco, papel pintado, antihumedad) en src/data/pintor.json → variantes, interruptor pintor_servicios (oficio.interruptores.variantes); /pintores-de-pisos/ y /pintar-paredes/ → /pintor-valencia/ y /pintura-exteriores/ → /pintores-fachadas/ (301); tarjetas de servicios de la principal y los pueblos cambiadas. todo, visual y auditar a 0. Commit 7c267a5, publicado en valenciaservicios.com (subió con el lanzamiento, c12ec84). informes/pintores.md § 10.
Casas contenedor (Yama, 08-12-2026: «el mismo estudio con casas contendores»): estudio en informes/casas-contenedores.md (47 páginas; competencia en informes/casas-contenedores/). Hecho A1 («Sí, empieza por ahí»): la frase falsa de que no necesitan permisos, cambiada en las 26 páginas con src/data/cambios-aprobados.json → cambiar_textos (lo aplican extraer-xml.mjs y erratas.mjs). H2 para Google («agreguemos h2 seoptimizados»): 282 títulos en 29 páginas (sin Argentina) con cambios-aprobados.json → cambiar_titulos (extraer-xml, erratas y comparar-encabezados), informe § 10. Commit f51f447, publicado en valenciaservicios.com (Yama: «Sí, súbelo», 08-12-2026). Lo demás espera a Yama (apartado 8 C: quién fabrica, zona, precios, fotos, casacontainer.info).
LANZADA (Fase 7 adelantada, 07-12-2026, Yama: «Lanzar la nueva ya»): los DNS pasaron a Netlify el 04-12 sin el correo.
AdSense (31b6a62) y Google encendido + netlify.app → dominio (c12ec84), publicados en valenciaservicios.com; sin GA4 (no había).
URGENTE, lo hace Yama en Netlify: los registros de correo y www como principal (lista en informes/lanzamiento.md); luego
comprobar-lanzamiento a 0, comprobar:web, correo de prueba, Search Console.
Fase 5 (formulario, 09-12-2026, Yama: «Sí, todas»): los 45 formularios envían con Netlify Forms, cada uno con el nombre de su CF7
(src/lib/formularios.ts, src/data/formularios.json, web.js), /gracias/ con noindex; todo a 0. Commit a87742a,
publicado en valenciaservicios.com (15-12-2026); Netlify ya los reconoce. Falta: Yama pone el aviso por correo en Netlify y, con su
permiso, envío de prueba real. El 15-12-2026 seguían sin estar los MX, y www manda a la dirección sin www (al revés). informes/fase5.md.
Estudio de todos los servicios (Yama, 16-12-2026): informes/servicios.md, con el orden recomendado (sigue: pladur y escayola). Botones sin destino, huecos de presupuesto,
whatsapp://, teléfonos y códigos de plugins arreglados en 249 páginas de España (cambios-aprobados.json → arreglos_enlaces y quitar_codigos; las de Argentina, igual):
commit 3d2e965, publicado en valenciaservicios.com (17-12-2026).
Pladur y escayola rehechas con Oficio.astro (src/data/pladur.json, escayola.json; informes/pladur-escayola.md); boletín: la frase de los 20 años cambiada por el RD 88/2026 en 44 páginas (informes/boletin-electrico.md);
reformas: frase de la tasación quitada, miga «Reformas» (cambios-aprobados.json → migas) y 3 juntadas con 301 (informes/reformas.md); botón de pintura en 7 páginas y /instalacion-aire-acondicionado/equipos/ con 301.
Commit 5bb17bd, publicado en valenciaservicios.com (21-12-2026, Yama: «Sube todo»); páginas y 301 comprobadas en vivo. Boletín y reformas B esperan datos de Yama.
Termos de Bétera, Mislata, Burjassot, Torrent y Gandia con el formato de las rehechas (termos.json → paginas): commit c63ca66, publicado (21-12-2026, Yama: «Sí, súbelos»), comprobado en vivo.
Piscinas (Yama, 21-12-2026): estudio en informes/piscinas.md; apartado A (logos de cocina fuera con cambios-aprobados.json → quitar_bloques, textos equivocados, Paterna/Sagunto/Chirivella, /piscinas-valencia/ y /excavaciones-piscinas-valencia/ juntadas con 301): commit 891a2cd, publicado y comprobado en vivo. B y C esperan datos de Yama.
Espera a Yama: GA4 (el tema solo lleva el UA antiguo, muerto desde 2023), lista de redirecciones del plugin, captura DNS, logo,
dirección del titular, mensaje de privacidad UE en AdSense.
