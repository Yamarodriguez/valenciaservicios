# Inventario de www.valenciaservicios.com (Fase 0, 01-12-2026)

Fuentes: los 9 XML de `origen/` (unidos con `extraer-xml.mjs`), Search Console de 16 meses (`origen/search-console/`), la web en vivo (`informes/vivo/`) y los DNS (`origen/dns-antes.json`). Datos completos: `informes/inventario-datos.json`.

## Entorno
- Node 24.18 (la skill pide 22; Astro 4 funciona con 24, se comprueba en la Fase 1) · git 2.54 · Chrome instalado.
- **gh (GitHub) no está instalado.**
- La web en vivo responde bien desde aquí (curl). Tarda entre 1,5 y 2,5 s por página.

## Qué hay en los XML
- Ficheros:
  - `entradas` = 140 entradas + 223 fotos;
  - (2) = 372 páginas + 1.010 fotos;
  - (1), (6) y (7) = las mismas 2.432 fotos;
  - (4) = 8 formularios;
  - (5) y el sin número = 1 plantilla de OceanWP;
  - (3) = vacío.
- Publicadas: **367 páginas + 140 entradas = 507 URL**. 499 están hechas con Elementor y 8 no. Hay 5 páginas sin publicar (2 borradores y 3 privadas).
- Entradas por categoría: instalación 74 · electricista 42 · reformas 9 · empresa 5 · tienda 2 · otras 8. Las 140 coinciden con el mapa del sitio. Solo hay una URL distinta: el XML pone /empresa/reformas-valencia/de-piscina-valencia/, pero en vivo (y para Google) es **/reformas/de-piscina-valencia/**. En la Fase 1 se usa la de la web en vivo.
- Las entradas tienen 42 barras laterales («sidebar») de Elementor.

## Constructor y plugins (deducidos de los datos)
- Tema **OceanWP** + **Elementor** + Elementor Header & Footer + **ElementsKit** (megamenú) + **Essential Addons** (formularios).
- SEO: **Yoast**. Datos estructurados: All In One Schema Rich Snippets (10 cajas «Resumen») y otro plugin de schema (`_schema_json`).
- Formularios: **Contact Form 7** (+ CF7 PDF). Ventanas emergentes: **Popup Anything** (624 usos del shortcode).
- Imágenes: Imagify y Smush. Velocidad: WP-Optimize y Asset CleanUp. AMP for WP instalado, pero sin AMP activo (/amp/ da 404).
- Otros shortcodes: `rap`/`raptienda` (44, parecen de una tienda o de productos de afiliado), `pt_view` (14, Content Views), `wpas_products` (2) y los legales de `pdrgpd` (4).
- Redirecciones que ya hace WordPress (hay un plugin o reglas):
  - /pintor-elche/, /pintor-gandia/ y /pintor-paterna/ → /pintores-en-…/;
  - /electricista/urgente-valencia/ → /electricista-valencia/;
  - /electricista-valencia/precio-electricista-valencia/ → /precio-electricista-valencia/;
  - /electricista-valencia/emergencia-valencia/ → /electricista/emergencia-valencia/.

  **Hace falta la lista completa.** Además, WordPress «adivina» direcciones: acepta mayúsculas y añade la barra final. Por ejemplo, /electricista/valencia acaba en /electricista/picassent/. Netlify no hace nada de eso.

## Formularios (Contact Form 7): 8, todos avisan al mismo correo de Hotmail
| Formulario | Campos (* obligatorio) |
|---|---|
| Formulario de contacto 1 | nombre*, email*, teléfono, mensaje |
| FORMULAROOOOO | nombre*, teléfono*, mensaje |
| cupon | nombre*, email*, teléfono |
| presupuesto | nombre*, email*, teléfono, BONO (desplegable), mensaje |
| casas contendores llamar | nombre*, teléfono, mensaje* |
| casas contendores descargar pdf | nombre*, teléfono*, mensaje*, asunto* |
| Contenedores maritimos | nombre*, email*, teléfono, mensaje |
| Argentina-casas-prefabricadas | nombre*, teléfono*, mensaje*, asunto* |
Se usan en 95 sitios de páginas y entradas.

## Search Console (últimos 16 meses: de julio de 2025 a noviembre de 2026)
- **2.521 clics** y 480 URL con impresiones. Por países: España 1.943 clics y Argentina 446. Por dispositivo: móvil 1.726 y ordenador 743.
- Las páginas se llevan 2.029 clics (166 páginas con clics). Las entradas, 491 clics (59 de 140 con clics).
- Las URL con más clics:

| URL | Clics |
|---|---|
| /instalacion/aire-acondicionado-santa-fe/ (entrada) | 312 |
| /precio-contenedor-escombros-valencia/ | 260 |
| / (portada) | 83 |
| /contenedores-escombros-pucol/ | 71 |
| /contenedores-escombros-alzira/ | 69 |
| /contenedores-escombros-sagunto/ | 67 |
| /contenedores-escombros-torrent/ | 65 |
| /contenedores-escombros-lliria/ | 62 |
| /contenedores-escombros-xativa/ | 58 |

- **De las 507 URL, 282 no tienen ningún clic en 16 meses y 52 ni siquiera impresiones.**
- Todas las URL de Search Console están en los XML. Las que no, son fotos de /wp-content/uploads/, que se redirigen.

## En vivo
- 504 URL comprobadas (mapas de páginas y entradas + Search Console): 501 dan 200 y 3 son redirecciones. **Ninguna da error 500 ni 404.**
- robots.txt normal. ads.txt con `pub-7333712322602518`.
- Mapa del sitio de Yoast: `sitemap_index.xml` (post, page, elementskit_content y oceanwp_library). /feed/ y /wp-json/ están vivos, y /category/instalacion/ redirige a /instalacion/.
- Analytics: **Google Tag Manager GTM-PRRF4KT** y el antiguo **UA-146268786-1**, que ya no recoge datos desde 2023. No se ve ningún G- directamente; puede estar dentro de GTM.
- AdSense: `ca-pub-7333712322602518`. No se ve el mensaje de privacidad de Google (Funding Choices).
- Verificación de Google: **etiqueta meta** en la portada. De Bing no se ve ninguna, ni en la portada ni en los DNS.
- H1:
  - En las páginas lo pinta el tema (cabecera de OceanWP con el título). Por eso dentro de Elementor no tienen H1, y no es un fallo.
  - **Las entradas y la portada no tienen ningún H1 en vivo:** la cabecera está apagada.
- Teléfono visible en la portada: 666 171 391.

## DNS y correo (OVH)
Servidores dns11/ns11.ovh.net · correo de OVH (mx1/mx2/mx3, SPF de OVH, mail/smtp/imap/pop3/autodiscover/autoconfig) · TXT de verificación de OpenAI · A 37.59.203.111 y AAAA. No hay DKIM ni DMARC.

## Fallos del original (se dejan igual hasta que decidas)
1. **Enlaces a páginas que no existen (404):**
   - /presupuesto/de-pintura/ desde 34 URL;
   - /medidas-de-contenedor(/) desde 28;
   - /casas-de-contenedores-argentina/, /construccion-piscinas-Xàtiva-jativa/ y /construccion-piscinas-chirivella/ desde 1 cada una.
2. **Enlaces que solo funcionan porque WordPress redirige:**
   - /electricista/urgente-valencia/ (**50 URL**) → /electricista-valencia/;
   - /electricista/valencia, /electricista/VALENCIA/ y /empresa/reformas/valencia/ (6) → /electricista/picassent/. **Seguramente es un error: WordPress «adivina» mal el destino;**
   - /electricista-valencia/emergencia-valencia/, /electricista-valencia/precio-electricista-valencia/ y /empresa/reformas/de-bano-tavernes-blanques/ (1 cada una).
3. **Enlaces en mayúsculas o sin barra final**, que WordPress acepta igual:
   - /instalacion/aire-acondicionado-ALZIRA/, IBIZA, PATERNA, SAGUNTO, JATIVA-XATIVA, ALCASSER y ALGINET;
   - /construccion-piscinas-Ontinyent/, Aldaia-aldaya y Mislata;
   - /ELECTRICISTA-VALENCIA/.

   Son unos 20 enlaces. En Netlify hay que pasarlos a la dirección exacta.
4. **Botones sin destino:** 580 en 207 URL («Haz clic aquí», «Consultas», «Ver más proyectos», «Reparación Contactar» …).
5. **Tarjetas sin enlace** (titular H3 + foto, sin enlace en ninguno de los dos): unas 1.837 en 254 URL. Es una cuenta aproximada.
6. **Títulos repetidos:** 3 títulos de página y 13 títulos de Google (Yoast) repetidos. Hay 10 URL sin descripción de Google.
7. **Vacías:** /lamparas/, /pdrgpd-politica-privacidad/ (sale de un shortcode de plugin; en la web nueva se escribe con tus datos) y /reformas/cambio-de-banera-por-plato-de-ducha/.
8. **Piezas de Elementor que el kit aún no pinta:** 107 carruseles de fotos, 42 barras laterales, 19 anclas y 1 bloque HTML.

## Texto repetido entre páginas
De media, **casi la mitad del texto (48 %) está repetido** en otras URL (frases idénticas de 40 caracteres o más).
| Repetido | URL |
|---|---|
| menos del 25 % | 87 |
| 25–50 % | 217 |
| 50–75 % | 148 |
| más del 75 % | 55 |
Las que más: /piscinas-valencia/ (100 %), /electricista/24-horas/ (95 %), /curso-electricista/ (94 %), /casas-prefabricadas-valencia/ (92 %) y /catalogo-casas-prefabricadas/ (89 %). La lista entera está en `inventario-datos.json`.
