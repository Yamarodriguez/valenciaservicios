# Auditoría SEO: local, confianza, buscadores con IA y velocidad

Web: valenciaservicios.com (copia nueva en https://valenciaservicios.netlify.app, con noindex a propósito hasta el lanzamiento: no se cuenta como fallo).
Fecha: 04-12-2026. Estado de lo revisado: la copia publicada en netlify.app (commit b910fbc en main) y el código en local. No he cambiado nada del proyecto.

Cómo leer cada punto:
- **Se puede hacer ya**: lo puede hacer Claude con lo que ya hay en la web o en fuentes abiertas (algunos tocan el texto original y necesitan el «sí» de Yama en cambios-aprobados.json, como siempre).
- **Necesita datos del dueño**: sin un dato real de la empresa no se puede hacer bien, y no se inventa.

Nada de esto garantiza posiciones en Google ni en el mapa: son cosas que hoy restan confianza o claridad, con su prueba.

Métodos usados: skills `seo-local` y `seo-geo` (con lo de `seo-aeo` para las respuestas directas). No he montado el paquete formal de esas skills (research pack, seo-findings.json): el encargo era este informe. Cada hallazgo lleva su prueba (URL + cita o número).

Archivos de apoyo (en esta misma carpeta): `html/` (páginas bajadas de netlify.app y su texto), `similitud.py` y `similitud.txt` (parecido entre páginas de pueblo), `lab.mjs` y `lab.json` (medición de velocidad), `psi/` (respuestas de PageSpeed).

---

## 1. SEO local

### 1.1 NAP (nombre, dirección, teléfono): qué dice cada sitio

| Dónde | Nombre | Dirección | Teléfono | Correo | Horario |
|---|---|---|---|---|---|
| `src/data/site.json` | «Servicios valencia» | ninguna (a propósito: «la de las legales no cuadra») | +34 666 171 391 | administracion@… | Mo-Su 00:00-23:59 |
| Datos de Google (JSON-LD de `src/layouts/Base.astro`, línea 49) | «Servicios valencia» | ninguna | +34 666 171 391 | sí | 24 h (en `contactPoint`) |
| Cabecera (todas las páginas) | logo «VALENCIA SERVICIOS» (imagen), alt «Servicios valencia» | — | «666 171 391» (`tel:+34666171391`, 1.126 enlaces en el sitio) | — | «De lunes a domingo, 24 horas» |
| Pie (todas) | ninguno en texto (logo sin `alt`) | ninguna | **ninguno** | **ninguno** | «De lunes a domingo las 24 Horas» |
| /contacto/ | — | ninguna | «Telefono: 666171391» | «administracion@valenciaservicios.com» | solo el del pie |
| /aviso-legal/ | «en adelante Valencia Servicios» | «con domicilio en finestrat, código postal 46004 de valencia» | ninguno | sí | — |
| /privacidad/ | (persona física) | «correo postal a finestrat, código postal 46004 de valencia» | ninguno | sí | — |
| /pdrgpd-politica-privacidad/ | — | — | — | — | página vacía: solo 4 enlaces a otras legales |
| /cookies/ | sin titular | — | — | — | — |
| Portada (H1 y preguntas) | «Valencia Servicios» | «en Valencia» | 666 171 391 | — | 24 h |
| WordPress en vivo (Yoast) | Organization «valencia servicios»; título «VALENCIA SERVICIOS - … - Servicios valencia» | — | — | — | — |

Hallazgos:

1. **La dirección legal no cuadra** (confirmado). /aviso-legal/ y /privacidad/ dicen «finestrat, código postal 46004 de valencia». Finestrat es un pueblo de Alicante (su código es el 03509); el 46004 es de la ciudad de Valencia. No hay ninguna otra dirección en las 504 páginas: busqué «finestrat» y «46004» en todo `dist/` y solo salen esas 2 páginas. **Necesita datos del dueño** (dirección real del titular).
2. **El titular legal no parece la empresa que hace los trabajos.** /aviso-legal/ dice que el titular es una persona física, con NIE, descrita como «(Creador web - Marketing digital)». En toda la web no aparece el nombre de una empresa instaladora, ni un CIF. Esto pesa en confianza (punto 2) y en lo que se puede poner en los datos de Google. **Necesita datos del dueño.**
3. **El nombre de la empresa cambia según dónde mires.** «Servicios valencia» en site.json, en los datos de Google (Organization, WebSite), en og:site_name y al final de 75 títulos; «Valencia Servicios» en el H1 de la portada, en las preguntas frecuentes y en las legales; el logo pone «VALENCIA SERVICIOS»; el WordPress en vivo le dice a Google «valencia servicios» (o sea, **la web nueva le da la vuelta al nombre que Google ya conoce**); y 16 páginas de listado firman como «Servicio valencia electricista». En Search Console, «valencia servicios» tiene posición media 1,1 (6 clics, 20 impresiones) y «servicios valencia» posición 9,27 (6 clics, 77 impresiones): Google ya asocia la marca a «Valencia Servicios». Propuesta: nombre «Valencia Servicios» en site.json y `alternateName: "Servicios Valencia"`. **Se puede hacer ya** (confirmar con Yama, porque es el nombre de la marca).
4. **Hay otros dos teléfonos en la web:**
   - +54 342 568 86 11 (Argentina) en /instalacion/aire-acondicionado-santa-fe/: «[H3] +54 342 568 86 11 · Tu aire en en menos de 24 hs». Es la página con más clics de toda la web (312 de 2.521 en 16 meses).
   - WhatsApp 34 632 72 04 49 en 4 páginas: /electricista/campanar/, /electricista/en-torrente/, /electricista/gandia/ (`whatsapp://send/?phone=34632720449`) y /empresa/reformas-valencia/boletin-electrico-ruzafa/ («Contacta con nosotros por teléfono 632 72 04 49»).
   Para Google y para los asistentes con IA, varios teléfonos sin explicación son una señal de que el negocio no está claro. **Necesita datos del dueño** (¿el 632 sigue siendo vuestro? ¿quién contesta el +54?). Si el 632 ya no se usa, cambiarlo por el 666 es **se puede hacer ya** con su «sí».
5. **El pie no tiene ni teléfono ni correo ni zona de trabajo**, y /contacto/ no tiene horario, zona ni WhatsApp. Es el sitio donde la gente (y los buscadores) buscan el NAP. **Se puede hacer ya** (los datos ya están en site.json).
6. El formato del mismo teléfono cambia (+34 666 171 391 / 666 171 391 / 666171391): no es grave, es el mismo número. Poner «+34 666 171 391» en /contacto/ es **se puede hacer ya**.

### 1.2 Datos de Google para negocio local (LocalBusiness / HomeAndConstructionBusiness)

Hoy (JSON-LD de la portada, comprobado en netlify.app): `Organization` con `name`, `logo`, `telephone`, `email`, `areaServed` = [«Provincia de Valencia» (AdministrativeArea), «Argentina» (Country)] y `contactPoint` con horario 24 h. **No hay `LocalBusiness` ni `HomeAndConstructionBusiness`, ni `address`, ni `geo`, ni `openingHoursSpecification` en la empresa** (el horario está solo dentro de `contactPoint`). En la página de gas hay además un `Service` con `areaServed: City Valencia`.

7. **Pasar a `HomeAndConstructionBusiness` necesita una dirección real.** Para Google, en los datos de negocio local la dirección es obligatoria (https://developers.google.com/search/docs/appearance/structured-data/local-business). Sin dirección que cuadre, dejar `Organization` es lo honesto: el código actual hace bien en no poner la de Finestrat. Cuando haya dirección: tipo `HomeAndConstructionBusiness` (o `Electrician`/`Plumber` en las páginas de servicio), `address`, `geo` si es un local real, `openingHoursSpecification` 24 h, `areaServed` con los municipios reales y `sameAs` con la ficha de Google. **Necesita datos del dueño.**
8. **`areaServed: Argentina` en la empresa no es verdad** si no trabajáis en Argentina (el teléfono, el correo y los precios en euros son de España). Hoy va en las 504 páginas. Propuesta: quitar «Argentina» de `site.json → zonas` (las 15 páginas ya llevan `contentLocation: Argentina` cada una). **Se puede hacer ya.**
9. `areaServed` dice «Provincia de Valencia», pero la web tiene páginas de pueblo de Madrid, Barcelona, Sevilla, Málaga, Ibiza, Canadá… (ver 1.4). Lo que se ponga en los datos tiene que coincidir con la zona donde de verdad vais. **Necesita datos del dueño** (lista de municipios reales).

### 1.3 Ficha de Google y directorios (búsqueda en abierto, 04-12-2026)

Busqué el nombre, el teléfono (con y sin espacios), el correo y el dominio. Resultado:

10. **No he encontrado ninguna ficha de este negocio** en Google Business Profile, Páginas Amarillas, Habitissimo ni Cronoshare con el teléfono 666 171 391, el correo o el dominio. El buscador solo devuelve páginas de la propia web (/contacto/, portada, /electricista-valencia/…).
    - Habitissimo tiene «Reformas Valencia 24» (Cardenal Benlloch 31, 46012 Valencia, 0 opiniones, sin teléfono ni web) con un texto parecido («empresa Valenciana de servicios para hogar y empresas»), pero **nada la une a este teléfono o dominio**: no la cuento como vuestra.
    - En el BORME sale una sociedad «VALENCIA SERVICIOS» en liquidación (concurso de 2011). No he podido ver si tiene relación; si no la tiene, es otro motivo para dar a Google datos claros (nombre + teléfono + web iguales en todas partes) y no confundirse con ella.
    - Límite: una búsqueda web no ve Google Maps por dentro. Que no la encuentre no prueba que no exista. **Necesita datos del dueño**: ¿hay ficha de Google? ¿con qué nombre, dirección (o zona de servicio) y teléfono? Sin ficha, la web casi no puede salir en el mapa de Google para «electricista cerca de mí» y similares. No he creado ninguna cuenta.
11. Con la ficha (si existe o se crea): tipo «negocio de zona de servicio» con la dirección oculta, mismo nombre, mismo teléfono y la web; y lo mismo en Bing Places (se puede importar desde la de Google). **Necesita datos del dueño.**

### 1.4 Páginas de pueblo y barrio: ¿útiles o «puerta» (doorway)?

Google considera spam las páginas casi iguales hechas para posicionar en muchas ciudades y llevar a la misma oferta (política «doorway», https://developers.google.com/search/docs/essentials/spam-policies#doorways). Medí cuánto se parecen entre sí (texto de `<main>`, con el nombre del pueblo tapado; parecido de frases de 5 palabras, 1,00 = idénticas) y crucé con los clics de Search Console (16 meses):

| Grupo | Páginas | Parecido medio | Pares ≥ 0,8 | Clics 16 meses | Con algún clic |
|---|---|---|---|---|---|
| contenedores-escombros-&lt;pueblo&gt; | 43 | 0,80 | 460 de 903 | **983** | 41 de 43 |
| /instalacion/aire-acondicionado-&lt;pueblo&gt;/ | 64 | 0,80 (varias en 1,00) | 1.034 de 2.016 | 447 (312 son de Santa Fe, Argentina) | 38 |
| termo-electrico-&lt;pueblo&gt; (sin rehacer) | 51 | 0,62 (varias en 1,00) | 476 de 1.275 | 87 (Sueca 39) | 27 de 54 |
| termo-electrico-&lt;pueblo&gt; **rehechas** (03-12-2026) | 8 | **0,87** (Alzira, Carcaixent, Carlet, Sueca: 0,99) | 15 de 28 | — | — |
| /electricista/&lt;barrio o pueblo&gt;/ | 42 | 0,61 (Ayora = Patraix: 1,00) | 89 de 861 | **20** (de 31.438 impresiones) | 10 |
| pintor-&lt;pueblo&gt; | 49 | 0,29 | 69 de 1.176 | 28 | 18 |

Pruebas de que muchas son «puerta» y no páginas locales de verdad:
- /electricista/en-ruzafa/: el texto es una plantilla («¿Necesitas un electricista en ruzafa? Nosotros se lo solucionamos…»), un código sin procesar visible «[pt_view id=»66df471wyj»]» (también en vivo; 36 páginas lo enseñan), un título «DONE ESTAMOS» con un mapa del barrio, no de la empresa, y «Electricista valencia y en toda España» (esa frase está en 234 páginas). La foto destacada del bloque es «electricista-en-alfafar.png».
- /termo-electrico-madrid/: «Somos una empresa que se dedica a la venta e instalación de Termo eléctricos en Madrid», con el teléfono de Valencia. Igual con Barcelona, Sevilla, Málaga, Zaragoza, Murcia, Ibiza, Albacete, Cartagena, Hellín y «canada». Hay 41 páginas boletin-electrico-&lt;ciudad&gt;, unas 30 fuera de la Comunidad Valenciana (Ponferrada, Gijón, Vigo, Santander, Cádiz…).
- 436 páginas llevan un mapa de Google del pueblo («maps.google.com/maps?q=valencia», «…q=alboraya»…), no del negocio: no aporta nada local y pesa (ver 4).

Valoración:
12. **Las de contenedores de escombros funcionan** (983 clics, 41 de 43 con clics): son las que más merece la pena mejorar con datos reales por pueblo (permiso municipal para dejar el contenedor en la calle, plazos, precio orientativo con fuente), como se hizo en gas. **Se puede hacer ya** (con fuentes abiertas, por ejemplo las ordenanzas de cada ayuntamiento); mejor aún con los precios y plazos reales del dueño.
13. **Las 8 de termo rehechas el 03-12-2026 son casi copias entre sí** (0,87 de media, 0,99 entre Alzira, Carcaixent, Carlet y Sueca). Son mejores que las antiguas (unas 2.150 palabras), pero entre ellas solo cambia el nombre del pueblo. Hay que darles algo propio de cada pueblo: tiempo de llegada real, si hay coste de desplazamiento, la dureza del agua del municipio (dato público de la empresa de aguas, afecta a la vida del termo) o un trabajo hecho allí. **Se puede hacer ya** lo de las fuentes abiertas; los tiempos, costes y trabajos son **necesita datos del dueño**.
14. **Las de electricista por barrio (42) y las de fuera de Valencia son de riesgo y casi no traen nada** (20 clics en 16 meses de 31.438 impresiones). Las decisiones de la Fase 4 dicen «Repetido: se deja» y «Sin clics: se quedan», y está bien no tocarlo antes del lanzamiento. Después, recomiendo revisarlo: juntar los barrios de Valencia ciudad en una página de electricista en Valencia que tenga contenido real, y quitar o dejar en noindex las de ciudades donde no trabajáis (Madrid, Ibiza, Gijón…), con redirección a la página general. **Necesita datos del dueño** (¿en qué pueblos trabajáis de verdad?) y una nueva decisión de Yama.

### 1.5 Las 15 páginas para Argentina

Datos (Search Console, 16 meses): España 1.943 clics (posición media 63,6), Argentina 446 (posición 13,8). De esos 446, **312 son de una sola página**, /instalacion/aire-acondicionado-santa-fe/ (posición 6,66), que es la que más clics tiene de toda la web (12,4 % del total). Las otras 14 páginas de Argentina juntas traen unos 135.

Lo que cuentan las páginas: «INSTALACIÓN AIRE ACONDICIONADO EN SANTA FE - ARGENTINA… Somos una empresa que se dedica a la venta e instalación…», «desde los 120000 Pesos», teléfono +54. Y también hay un «Fotógrafo Santa Fe».

15. **Valor**: no traen clientes al negocio de Valencia (no podéis instalar en Santa Fe). El único valor posible es lo que paga AdSense por esas visitas. **Riesgos**: (a) le dicen a Google y a los asistentes con IA que la empresa trabaja en Argentina (hoy está en `areaServed` de las 504 páginas, punto 8); (b) en /llms.txt la sección de Argentina va **la segunda**, justo después de la portada, antes que electricistas o termos; (c) la página de Santa Fe promete un servicio con otro teléfono y en pesos, que no es el vuestro según la web; (d) mezcla de temas (Argentina, fotógrafo, «agencia de marketing digital») en una web de servicios del hogar de Valencia, que resta claridad sobre qué es la empresa.
    - **Se puede hacer ya**: quitar «Argentina» del `areaServed` de la empresa y pasar la sección de Argentina de /llms.txt al final (o a «Opcional»).
    - **Necesita datos del dueño**: cuánto dinero da AdSense en esas 15 páginas, y quién atiende el +54. Si no da casi nada, lo más limpio es sacarlas a otro dominio o quitarlas; si da, dejarlas pero sin que hablen en nombre de la empresa de Valencia.

---

## 2. Confianza (E-E-A-T)

Lo que hay:
- Teléfono, WhatsApp y correo en cabecera, portada y /contacto/; formulario (pendiente de la Fase 5).
- Promesas en la portada: «12 meses de garantía · Trabajos asegurados y garantizados», «Financiación… 0 % de interés», «más de 20 años de experiencia», «equipo de urgencias… 24 horas».
- Termos: «Garantía de 2 y 5 años en los equipos»; gas: «Somos instaladores de gas autorizados, te lo instalamos en el mismo día y te dejamos el certificado».
- Páginas /proyectos/ (diseño 3D) y /trabaja-con-nosotros/.

Lo que falta (comprobado en las 504 páginas de `dist/`):
16. **No hay página «Quiénes somos»** (ni /nosotros/ ni /quienes-somos/; /empresa/ es un listado de entradas de reformas por pueblo).
17. **No hay número de empresa instaladora** en ninguna página, y 128 páginas dicen «instaladores autorizados» (49 dicen también «ingenieros eléctricos»). Para gas, la instalación solo la puede hacer una empresa instaladora habilitada (RD 919/2006), inscrita en el Registro Integrado Industrial; para la electricidad, igual con baja tensión. Como el titular legal es una persona dedicada al diseño web y marketing (punto 2), **hoy nada en la web demuestra quién es el instalador autorizado**. Es el punto de confianza más importante, y también un riesgo legal si el trabajo lo hace otra empresa. **Necesita datos del dueño**: nombre y CIF de la empresa instaladora y su número de registro (gas y electricidad). Si el trabajo lo hacen colaboradores, el texto debería decir «trabajamos con instaladores autorizados» y nombrarlos.
18. **No hay ni una opinión de cliente** en la web (ni testimonios ni enlace a reseñas de Google). **Necesita datos del dueño** (ficha de Google con reseñas reales; nunca inventadas).
19. **No hay fotos que se vean de trabajos reales.** Las de las páginas son de catálogo, diseños 3D o de licencia libre (por ejemplo las 6 de gas, con sus créditos en gas.json). **Necesita datos del dueño** (fotos de trabajos propios, con permiso del cliente).
20. **Promesas sin respaldo**: «más de 20 años» (52 páginas), «trabajos asegurados» (sin aseguradora), «financiación al 0 %» (sin entidad ni condiciones), «12 meses de garantía» en la portada frente a «2 y 5 años» en termos (son cosas distintas, trabajo y aparato, pero no se explica). **Necesita datos del dueño**: año en que empezó, seguro de responsabilidad civil, quién financia, condiciones de la garantía por escrito.
21. **Autoría del blog (140 entradas)**: no son artículos, son páginas de pueblo (74 de aire acondicionado por pueblo, 42 de electricista). En los datos de Google el autor es la empresa (`author: #empresa`), que es lo correcto si no hay una persona real; en los listados se ve «Autor de la entrada: Servicio valencia electricista» (16 páginas), otro nombre más. **Se puede hacer ya**: quitar ese «autor» visible o poner el nombre de la marca. Poner una persona como autor **necesita datos del dueño** (nombre, oficio y experiencia reales).
22. /pdrgpd-politica-privacidad/ está vacía (solo enlaces) y /cookies/ no dice quién es el responsable. Son textos legales del original: corregirlos **necesita datos del dueño** (y que Yama lo apruebe).

Lista de lo que solo el dueño puede dar (en orden de importancia):
1. Empresa que hace los trabajos: nombre, CIF, y si es la misma que el titular de la web.
2. Número de empresa instaladora de gas y de electricidad (Registro Integrado Industrial).
3. Dirección real (o al menos municipio y código postal) que arregle lo de Finestrat / 46004.
4. Si existe ficha de Google: nombre, teléfono, zona; y acceso para enlazarla y pedir reseñas.
5. Lista de municipios donde de verdad trabajáis y tiempos de llegada.
6. Si el 632 72 04 49 sigue siendo vuestro y quién contesta el +54 342 568 86 11.
7. Pruebas de las promesas: año de inicio, seguro, financiación, garantía por escrito.
8. Fotos de trabajos reales y, si se quiere, nombre y foto del responsable técnico.
9. Lo que da AdSense en las páginas de Argentina.

---

## 3. Buscadores con IA (AEO / GEO)

### 3.1 /robots.txt y /llms.txt (netlify.app, 04-12-2026)

23. **/robots.txt**: «User-agent: * / Disallow:». Deja entrar a todos, también a los robots de IA (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended, Bingbot): no hay bloqueos. **No tiene la línea `Sitemap:`**, pero es a propósito: `src/pages/robots.txt.ts` la añade sola cuando se encienda el interruptor de Google (Fase 7). Además, /sitemap_index.xml (el que anuncia el WordPress en vivo) redirige con 301 a /sitemap.xml. Bien. **Se puede hacer ya** solo comprobarlo el día del lanzamiento.
24. **/llms.txt**: existe, 120 KB y 506 enlaces, por grupos, con el contacto arriba (teléfono, WhatsApp, correo, 24 h, formulario). Problemas:
    - La sección «Páginas para Argentina» va la segunda (punto 15). **Se puede hacer ya** moverla al final.
    - Usa el nombre «Servicios valencia» y la descripción de Yoast «…reformas integrales, construccion, baños, cocinas, diseño 3d, piscinas, instalaciones, limpieza» (sin tildes, y sin electricidad, termos ni gas, que es lo que más se trabaja ahora). **Se puede hacer ya**.
    - No dice nada de la empresa que pueda citar un asistente (quién es, desde cuándo, si es instalador autorizado). **Necesita datos del dueño.**
    - Aviso: no hay pruebas de que los buscadores grandes usen llms.txt hoy; es barato tenerlo, pero no hay que esperar resultados de él.

### 3.2 ¿Responden las páginas clave a su pregunta principal arriba del todo?

| Página | Precio | Cuánto tarda | Quién lo puede hacer | Valoración |
|---|---|---|---|---|
| /termo-electrico-valencia/ | Sí, primer párrafo: «Instalación desde 70 €, en el mismo día»; tabla de 30 a 100 l (125–199 € el termo) | «Mismo día» | «somos instaladores de gas autorizados» (en el cambio de gas), sin número | Buena |
| /calentador-de-gas-valencia/ | Sí: bloque «Lo esencial en 30 segundos»: «de 650 a 1.175 €», con fuentes | «en el mismo día» | «Solo lo puede instalar una empresa instaladora de gas autorizada» | La mejor de la web; le falta el número de registro (punto 17) |
| /precio-contenedor-escombros-valencia/ (260 clics, la 2.ª de la web) | A medias: el precio está en el 3.er párrafo, «entre aproximadamente 80 y 170 euros… 5m³ y 6m³ por una semana», y «podria tener un precio final de 250 euros»; los títulos «Precio Contenedor de escombro 3 m3», «5 m3», «9 m3»… **no tienen precio** | No dice | No dice (permiso municipal) | Floja para lo que trae |
| /electricista-valencia/ | No | No | «nuestro equipo de profesionales» | Floja |
| /electricista/en-ruzafa/ (barrio) | No | No | «Instaladores autorizados, ingenieros eléctricos» sin prueba | Mala (código visible, «DONE ESTAMOS») |
| Portada | «Boletín eléctrico desde 140 €» | — | — | Correcta: 8 preguntas frecuentes claras |

25. **Contenedores de escombros: poner arriba una tabla de precio por tamaño** (3, 5, 8, 12… m³), qué incluye (días, transporte, tasa municipal) y si hace falta permiso del ayuntamiento, como se hizo en gas. Es la segunda página con más clics y la búsqueda «alquiler contenedor escombros precio» es la primera de Search Console (24 clics, posición 25). **Se puede hacer ya** con precios de mercado con fuente; mejor con los precios reales del dueño.
26. **Electricista en Valencia**: lo mismo (precio de salida, urgencia 24 h, tiempo de llegada, boletín desde 140 €, que ya sale en la portada). **Se puede hacer ya** con lo que ya dice la web; tiempos y precios de salida **necesitan datos del dueño**.

### 3.3 Que la empresa se nombre igual en todas partes

27. Tres formas del nombre más una firma distinta (punto 3), tres teléfonos (punto 4), dos «ciudades» (Valencia en la web, Finestrat en las legales) y un `areaServed` que incluye Argentina. Un asistente que junta datos de la web puede describir mal la empresa. Arreglando 3, 4 y 8 queda: «Valencia Servicios · +34 666 171 391 · Valencia (provincia)». **Se puede hacer ya** (lo del nombre y Argentina); lo de la dirección y el 632 **necesita datos del dueño**.

### 3.4 Bing Webmaster Tools

28. **Sí importa.** Copilot sale del índice de Bing, y ChatGPT también usa resultados de búsqueda de fuentes externas además de su propio robot. Hoy no hay ninguna verificación de Bing (site.json → `"bing": ""`). No he podido comprobar de forma fiable cuántas páginas tiene Bing (su buscador no me devolvió resultados del dominio). En la Fase 7: darse de alta en Bing Webmaster importando desde Search Console, enviar /sitemap.xml y, si se quiere, avisar de los cambios con IndexNow (Netlify lo permite con un archivo de clave). **Necesita datos del dueño** (acceso a su Search Console).

---

## 4. Velocidad

### 4.1 PageSpeed Insights: no ha funcionado

29. La API pública sin clave devolvió **error 429 en todas las llamadas** (16:26–16:33): «Quota exceeded for quota metric 'Queries' and limit 'Queries per day'». Es el cupo diario compartido de todos los que la usan sin clave, no un fallo de la web. Reintenté 4 veces con esperas de 30 a 120 s y una vez más al final: igual. Las respuestas están en `psi/`. Para tener la nota oficial: repetirlo mañana o con una clave gratuita de Google Cloud (**necesita datos del dueño**, una cuenta de Google), o abrir https://pagespeed.web.dev a mano.

### 4.2 Medición propia (aproximada)

Para no quedarme sin datos, medí con Chrome (Playwright del proyecto) simulando un móvil (412×823), red 4G lenta (150 ms, 1,6 Mbit/s) y procesador 4 veces más lento, sin caché, 2 pasadas por página (`lab.mjs`, resultados en `lab.json`). **No es la nota de PageSpeed** (Lighthouse calcula distinto y suele dar tiempos más altos): sirve para comparar páginas y encontrar problemas, no como cifra oficial. No doy nota de 0 a 100 porque no la puedo calcular igual.

| Página | LCP (lo más grande en pantalla) | CLS (saltos) | TBT (bloqueo) | Peso | Qué es el LCP |
|---|---|---|---|---|---|
| / | 1,0 s (4,0 s la 1.ª vez: el servidor tardó 3,1 s en responder en frío) | 0 | 72–87 ms | 219 KB, 17 peticiones | foto «reformas-1…webp» |
| /termo-electrico-valencia/ | 1,1–1,3 s | 0 | 0–131 ms | 115 KB | foto webp |
| /calentador-de-gas-valencia/ | 1,2 s | 0 | 0–167 ms | 115 KB | texto de la entrada |
| /electricista/ (listado) | **2,2 s** | 0 | 0 | 286 KB | **ELECTRICISTA-ibiza.jpg** (1350×500, JPG, con `loading="lazy"`) |
| /electricista/en-ruzafa/ (entrada de barrio) | 0,8–0,9 s | 0 | 86–162 ms | **561 KB, de ellos 441 KB de JavaScript** del mapa de Google; carga completa 2,8–3,1 s | texto |
| /instalacion/aire-acondicionado-alboraya/ | 0,9 s | 0 | 0–27 ms | 95 KB; 1.143 elementos, 73 imágenes | texto |
| /precio-contenedor-escombros-valencia/ | 0,85–0,96 s | 0 | 0–30 ms | 122 KB | foto webp |

Datos reales de usuarios (CrUX): **no hay** para netlify.app (es nueva y con noindex) y no los he podido consultar del dominio en vivo sin clave. Después del lanzamiento salen en Search Console → Métricas web principales, cuando haya visitas suficientes. Importa: el 69 % de los clics vienen del móvil (1.726 de 2.498).

Conclusión: **la web nueva es ligera y estable** (CLS 0 en todas, 95–286 KB). Las mejoras que se ven:
30. **Listados de categoría** (/electricista/, /instalacion/, /reformas/… y sus /page/N/, 16 páginas): la primera foto, que es lo más grande de la pantalla, lleva `loading="lazy"` y es un JPG de 1350 px. Ponerle `loading="eager"` y `fetchpriority="high"`, y servirla en webp con tamaños (como ya se hace en las demás páginas). Es la página más lenta de las medidas (2,2 s). **Se puede hacer ya.**
31. **Mapas de Google en 436 páginas**: cada uno carga unos 440 KB de JavaScript en el móvil y enseña el pueblo («q=valencia», «q=alboraya»), no la empresa. Cambiarlos por un enlace o una imagen fija que abra el mapa al tocar. **Se puede hacer ya** (toca el original: con el «sí» de Yama).
32. La primera visita a la portada tardó 3,1 s en responder (servidor de Netlify en frío); en la segunda, 0,24 s. Es normal en Netlify y no se repite; no hace falta hacer nada, solo no asustarse si PageSpeed lo pilla en frío.

---

## 5. Resumen por prioridad

| # | Qué | Tipo |
|---|---|---|
| 1 | Número de empresa instaladora (gas y electricidad) y quién hace los trabajos; ahora 128 páginas dicen «instaladores autorizados» sin prueba y el titular legal es una persona de diseño web | Necesita datos del dueño |
| 2 | Dirección del titular (Finestrat con 46004) y una dirección o zona real para la ficha de Google y los datos de negocio local | Necesita datos del dueño |
| 3 | Ficha de Google (no la he encontrado) y reseñas reales | Necesita datos del dueño |
| 4 | Un solo nombre: «Valencia Servicios» (+ alternateName) en site.json, datos de Google, llms.txt y firmas | Se puede hacer ya (confirmar) |
| 5 | Quitar «Argentina» del areaServed de la empresa y bajar Argentina al final de /llms.txt | Se puede hacer ya |
| 6 | Otros teléfonos: +54 en la página de Santa Fe y 632 72 04 49 en 4 páginas | Necesita datos del dueño |
| 7 | Teléfono, correo y zona en el pie; horario y zona en /contacto/ | Se puede hacer ya |
| 8 | Precio arriba en /precio-contenedor-escombros-valencia/ (2.ª página en clics) | Se puede hacer ya (mejor con precios del dueño) |
| 9 | Las 8 páginas de termo rehechas son casi iguales (0,87–0,99): darles datos propios de cada pueblo | Se puede hacer ya en parte |
| 10 | Revisar después del lanzamiento las páginas de barrio y de fuera de Valencia (riesgo de «puerta», casi sin clics) | Necesita datos del dueño + decisión |
| 11 | Velocidad: primera foto de los listados sin lazy; mapas de Google cambiados por enlace | Se puede hacer ya |
| 12 | Bing Webmaster (Copilot/ChatGPT) en la Fase 7 | Necesita datos del dueño (acceso) |

## Límites de esta auditoría
- PageSpeed no respondió (cupo diario agotado): las cifras de velocidad son una medición propia aproximada.
- La búsqueda web no ve Google Maps por dentro: lo de la ficha de Google hay que confirmarlo con el dueño.
- No he podido comprobar de forma fiable lo que tiene Bing en su índice.
- No he preguntado a ningún asistente con IA cómo describe la empresa (no hay observaciones con fecha), así que no digo nada de si os citan o no.
- Fuentes de la web: Search Console (origen/search-console/, 16 meses, exportado el 01-12-2026), `dist/` (build local de la copia publicada) y las páginas bajadas de netlify.app el 04-12-2026.
