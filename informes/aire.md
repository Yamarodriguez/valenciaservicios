# Páginas de aire acondicionado (07-12-2026)

Pedido por Yama: «ahora para instalación de aire acondicionado y todo lo que tenga que ver con eso y todas las ciudades; utiliza la skill master seo y luego las otras».
**Estado: commit 9e94fb9 en main, publicado en netlify.app (noindex) el 07-12-2026** (Yama: «Sí, súbelo»).

Método: el de la skill SEO Master. Primero, qué busca la gente y qué página lo recoge. Después, una página por intención: si dos páginas dicen lo mismo, se juntan. Luego los títulos, el contenido y los enlaces entre páginas.

## 1. Lo que había

- **79 páginas de aire acondicionado.** En 16 meses tuvieron 467 clics y 267.535 impresiones en Google.
- **Casi todas eran copias de la misma plantilla.** Tenían unas 950 palabras, la misma lista de «incluye / no incluye» y el mismo cartel.
- **La principal (/instalacion/aire-acondicionado-valencia/)** tuvo 31.965 impresiones y 31 clics. Sale en la posición 80 de media, en la página 8 de Google.
- **Lo que más busca la gente** (Search Console, 192 búsquedas de aire):
  - «instalación» (34.044 impresiones);
  - «instalador» o «empresa» (33.001);
  - «reparación» o «mantenimiento» (11.726);
  - «precio» (11.455).
  - Las búsquedas más vistas son «instalador aire acondicionado», «instalacion aire acondicionado» e «instaladores de aire acondicionado en valencia».
- **Había páginas que competían entre sí:**
  - 4 decían lo mismo que la principal;
  - la de ofertas copiaba la de precios;
  - había dos de split;
  - Torrente, Gandia, Alzira, Sagunto y Paterna tenían dos páginas cada uno.

## 2. La competencia

El estudio completo está en [aire/competencia.md](aire/competencia.md).

Lo más importante:

- **En Google mandan los directorios** (Cronoshare, Habitissimo, Trustlocal), con una página por pueblo. Hay pocas empresas locales con páginas trabajadas.
- **Lo que más se repite en la competencia:**
  - el precio por tipo de aparato;
  - qué incluye la instalación (los metros de tubería);
  - cuánto se tarda;
  - qué potencia hace falta;
  - los permisos de la comunidad y del ayuntamiento;
  - quién puede instalar (RITE y gases fluorados);
  - la garantía;
  - el mantenimiento;
  - la carga de gas.
- **Casi nadie publica su número de empresa habilitada.** Si lo tienes, sería una forma fácil de destacar.

## 3. Lo que se ha hecho

Todas las páginas usan la misma plantilla que las de pintor y electricista ([src/components/Oficio.astro](../src/components/Oficio.astro)). Los textos están en [src/data/aire.json](../src/data/aire.json).

### La principal: /instalacion/aire-acondicionado-valencia/

- **Título principal (H1):** «Instalación de aire acondicionado en Valencia: split, multisplit y conductos».
- **Resumen de lo esencial**, con precios.
- **Tabla de precios de instalación:**
  - a un lado, el precio medio de mercado en Valencia, con su fuente y su fecha;
  - al otro, **tus precios «desde», con IVA incluido**, los de siempre de tu web: split 200 €, 2x1 380 €, 3x1 550 €, conductos 400 €, suelo o techo 240 €, cassette 320 €.
- **Tres listas de precios de mercado:**
  - aparato más instalación;
  - extras que se cobran aparte;
  - servicio técnico.
- **Qué incluye y qué no tu instalación**, con tu lista de siempre (3 m de tubería, canaleta, puesta en marcha…).
- **Otros bloques:**
  - qué influye en el precio;
  - cuánto se tarda.
- **Antes de instalar:**
  - qué potencia hace falta (OCU);
  - quién puede instalar (RITE y el nuevo decreto de gases fluorados, en vigor desde el 2 de enero de 2027);
  - el aviso a la comunidad de propietarios;
  - las normas del Ayuntamiento de Valencia para la unidad exterior.
- **8 tarjetas de servicios**, con sus fotos de siempre:
  - split;
  - multisplit;
  - conductos;
  - cassette;
  - servicio técnico;
  - carga de gas y mantenimiento;
  - cortinas de aire;
  - tienda.
- **Cómo trabajamos**, en 4 pasos.
- **Zonas:** 49 barrios y pueblos, por comarcas.
- **9 preguntas frecuentes**, también como datos para Google.

### 6 variantes

Usan la misma página, con su propio enfoque:

| Página | Título principal (H1) | Lo propio |
|---|---|---|
| /instalacion/aire-acondicionado-precios-valencia/ | Precios de instalación de aire acondicionado en Valencia | Todos tus precios y los de mercado; preguntas sobre IVA y extras |
| /instalacion/aire-acondicionado-split-valencia/ | Instalación de aire acondicionado split en Valencia, desde 200 € | Precio por habitación y salón; frigorías |
| /instalacion/aire-acondicionado-multisplit-valencia/ | Instalación de aire acondicionado multisplit en Valencia | Precios 2x1 a 5x1; ventajas |
| /instalacion/aire-acondicionado-por-conducto-valencia/ | Instalación de aire acondicionado por conductos en Valencia | Con o sin preinstalación; memoria técnica |
| /instalacion/aire-acondicionado-cassettes-valencia/ | Instalación de aire acondicionado cassette en Valencia | Locales y oficinas |
| /servicio-tecnico/de-aire-acondicionado-valencia/ | Servicio técnico de aire acondicionado en Valencia: reparación, mantenimiento y gas | Precios de averías, gas, mantenimiento y desmontaje; quién puede cargar el gas |

### 49 barrios y pueblos

- **Usan la plantilla de la principal**, con el nombre del barrio o pueblo y su comarca.
- **Los precios de mercado son los de Valencia** y se dice que son de referencia. Tus precios «desde» son los mismos en toda la provincia.
- **Cada página enlaza a las 4 zonas más cercanas.**
- **Las fotos son las de siempre:** el técnico con casco amarillo. Carlet tiene el cartel de ofertas, con su propio texto alternativo.

### Páginas juntadas (301)

| Página | Va a | Impresiones | Clics |
|---|---|---|---|
| /instalador/de-aires-acondicionados/ | la principal | 14.192 | 2 |
| /aire-acondicionado-en-valencia/ | la principal | 13.477 | 5 |
| /servicios-electricos/instalador-aire-acondicionado/ | la principal | 2.724 | 0 |
| /presupuesto/aire-acondicionado/ | la principal | 1.954 | 0 |
| /instalacion/aire-acondicionado-ofertas/ | la de precios | 2.375 | 0 |
| /aire-acondicionado-split/ | la de split | 207 | 1 |
| /aire-acondicionado-en-torrente/ | /instalacion/aire-acondicionado-torrente/ | 1.441 | 0 |
| /aire-acondicionado-en-gandia/ | /instalacion/aire-acondicionado-gandia/ | 1.152 | 0 |
| /aire-acondicionado-en-alzira/ | /instalacion/aire-acondicionado-alzira/ | 966 | 0 |
| /aire-acondicionado-en-sagunto/ | /instalacion/aire-acondicionado-sagunto/ | 300 | 0 |
| /aire-acondicionado-en-paterna/ | /instalacion/aire-acondicionado-paterna/ | 130 | 0 |

**El menú:** /aire-acondicionado-en-valencia/ («AIRE ACONDICIONADO») y /presupuesto/aire-acondicionado/ salen en los menús de la web. Ahora esos enlaces del menú (y de las migas) van directos a la principal, sin pasar por la redirección. Los textos del menú no cambian.

**Interruptores en src/data/diseno.json:**

- `aire_nuevo`: la principal, las 6 variantes y las 6 juntadas en ellas;
- `aires_pueblos`: los 49 barrios y pueblos y las 5 juntadas en ellos.

Si se apagan, todo vuelve a ser como en la web de ahora.

### Sin tocar

- **Títulos y descripciones de Google:** se quedan como estaban en todas.
- **Páginas que no se han tocado:**
  - la tienda;
  - cortinas de aire;
  - /instalacion-aire-acondicionado/equipos/ (solo tiene 10 palabras);
  - las de fuera de la provincia: Barcelona (27.176 impresiones), Elche, Benidorm y las dos de Ibiza. Esperan tu decisión, como las de pintor y electricista de fuera;
  - las 4 de Argentina (Santa Fe, Rosario, San Nicolás y Santo Tomé).

## 4. Lo que necesito de ti (cuando puedas)

- **Tus precios no cuadran entre sí en la web de siempre.** He puesto los de la lista con «IVA incluido» de la principal. Dime cuáles son los buenos:
  - la principal dice «350 €» en grande y, en la lista, split desde 200 €;
  - multisplit: la lista dice 2x1 desde 380 € y 3x1 desde 550 €; la página de multisplit dice 370 € y 555 €. Las de 4x1 (740 €) y 5x1 (925 €) solo salen en la de multisplit;
  - conductos: la lista dice desde 400 €; la página de precios y ofertas dice 350 € con preinstalación.
- **¿Eres empresa instaladora habilitada (RITE) y tienes el certificado de gases fluorados?** Si es así, dime los números de registro y lo ponemos: casi nadie los enseña.
- **Garantía:** tus ofertas dicen «garantías de 2 y 5 años» en los aparatos. ¿Y en la instalación? ¿Cuánto dura?
- **«Tu aire en menos de 24 horas»:** lo he dejado como en tu web. ¿Sigue siendo así?
- **Financiación:** ¿la ofreces?
- **¿Qué hacemos con las páginas de fuera de la provincia?** Barcelona, Elche, Benidorm e Ibiza.

## 5. Comprobaciones

Todas a 0 (07-12-2026), en local:

- `npm run todo` (las 8 comprobaciones):
  - validador: 491 páginas, 0 fallos;
  - comparaciones con la web viva: 0 diferencias en encabezados, contenido, SEO y maquetación (las 135 páginas rehechas no se comparan);
  - direcciones de Google: 528, 0 fallos.
- `npm run todo:visual`: 0 errores 404, 0 problemas de contraste, 0 desbordes.
- `npm run auditar`: 0 fallos.
  - 231 páginas con preguntas frecuentes y 125 con «Servicio» para Google (56 más cada una).
- **Revisado a ojo en ordenador y en móvil:** la principal, la de servicio técnico, la de multisplit, Carlet y Ruzafa. Las 9 fotos de cada página cargan, y la tabla de precios cabe entera en el móvil.

**Otros cambios pequeños:**

- **Portada:** en la lista de aire acondicionado había un enlace a /aire-acondicionado-en-valencia/, que ahora se junta con la principal. En su sitio he puesto la siguiente página de aire de Valencia con más clics: el servicio técnico.
- **Menú:** el enlace «electricista emergencia» iba a una página ya juntada en la de 24 horas. Ahora va directo, como los de aire.
- **Comprobador de contenido** (scripts/comparar-contenido.mjs): ahora sabe que un enlace del menú a una página juntada va a la de destino.
- **Pintor y electricista:** comparten plantilla con las de aire, así que su fecha de cambio pasa al 07-12-2026. Sus textos no cambian.
