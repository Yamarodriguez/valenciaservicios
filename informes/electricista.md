# Páginas de electricista (04-12-2026)

Pedido por Yama: «ahora hazlo para electricista» (lo mismo que con las de pintor).
**Estado: en local, sin commit ni publicar.** Para subirlo hace falta tu «Sí, súbelo».

## 1. Lo que había

- **48 páginas de electricista**: la principal (/electricista-valencia/), la de 24 horas, 33 de barrios y pueblos y 13 más (precio, barato, trabajo, reformas, Ibiza, el listado /electricista/…).
- **Casi todas eran copias de la misma plantilla**: unas 260 palabras, la misma foto-cartel y ningún precio.
- **La principal tiene 10.419 impresiones y ningún clic en 16 meses.** Sale en la posición 72 de media, o sea, en la página 8 de Google.
- **La de 24 horas tiene 9.830 impresiones y 4 clics.**
- **7 páginas decían lo mismo que otra y competían con ella:**
  - con la principal: cerca-de-mi, economico-valencia, valenciano, en-valenciano y reparaciones-electricas;
  - con la de 24 horas: 24-horas y emergencia-valencia.

## 2. La competencia

El estudio completo está en [electricista/competencia.md](electricista/competencia.md).

Lo más importante:

- **Lo que más se repite en la competencia:**
  - el precio por hora y de cada trabajo;
  - las urgencias 24 horas;
  - el boletín eléctrico;
  - las averías (el diferencial que salta);
  - las reformas;
  - las zonas.
- **Casi nadie tiene páginas propias de barrios.** En Benimaclet, Ruzafa o Campanar apenas hay competencia.
- **Ninguna empresa enseña su número de registro de empresa instaladora.** Si lo tienes, sería una forma fácil de destacar.

## 3. Lo que se ha hecho

Todas usan la misma plantilla que las de pintor ([src/components/Oficio.astro](../src/components/Oficio.astro)). Los textos están en [src/data/electricista.json](../src/data/electricista.json).

### La principal: /electricista-valencia/

- **Título principal (H1):** «Electricista en Valencia: averías, instalaciones y urgencias 24 horas».
- **Resumen de lo esencial**, con precios.
- **Tabla de precios de mercado en Valencia**, con su fuente y su fecha:
  - hora de electricista;
  - desplazamiento;
  - avería;
  - urgencia;
  - diferencial;
  - cuadro;
  - boletín.
- **Tres listas de precios:**
  - pequeños trabajos;
  - urgencias;
  - boletín, revisión y reformas.
- **Otros bloques:**
  - qué incluye el precio y qué se cobra aparte;
  - qué influye en el precio;
  - plazos.
- **Consejos para elegir electricista.** Son los de tu página de siempre, más lo que dice la ley:
  - las instalaciones las tiene que hacer una empresa instaladora (Reglamento de Baja Tensión, BOE);
  - el boletín es obligatorio para contratar la luz (Generalitat);
  - el registro de tu instalación se consulta en portalindustria.gva.es.
- **8 tarjetas de servicios**, cada una con su foto de siempre:
  - averías;
  - instalaciones;
  - cuadro;
  - boletín;
  - LED;
  - enchufes;
  - cocina;
  - alarmas y placas solares.
- **Para quién trabajamos:** particulares, empresas e industria.
- **Cómo trabajamos**, en 4 pasos.
- **Zonas:** 14 barrios, 14 pueblos del área metropolitana y 5 de la provincia.
- **8 preguntas frecuentes**, también como datos para Google.

**Lo que se dice de la empresa sale de tus páginas y carteles de siempre:**

- urgencias a domicilio las 24 horas, los 365 días;
- el mismo presupuesto a cualquier hora;
- desplazamiento y presupuesto gratis;
- foto o vídeo por WhatsApp;
- instalaciones certificadas cuando hace falta, con garantía;
- boletín y aumentos de potencia;
- particulares, empresas, industria y obra.

**Lo que no se dice porque no tenemos de dónde sacarlo:**

- años de experiencia;
- opiniones;
- número de registro;
- precios propios;
- tiempo de llegada (tu página dice «en menos de 15 minutos», pero no lo he puesto).

### La de 24 horas: /electricista/24-horas-valencia/

- **Es la misma página con otro enfoque:**
  - otro título principal: «Electricista 24 horas en Valencia: urgencias y averías»;
  - su foto de siempre;
  - un resumen centrado en las urgencias;
  - las preguntas de urgencias primero;
  - su propio bloque final: «¿Una urgencia eléctrica? Llámanos».

### 33 barrios y pueblos

- **Usan la plantilla de la principal**, con el nombre del barrio o pueblo y su comarca.
- **Los precios son los de Valencia** y se dice que son de referencia.
- **Cada página enlaza a las zonas de al lado.**
- **Paterna y Burjassot tienen su propio precio por hora** (Cronoshare): 32 € y 25 € de media.
- **Moncada tiene otra foto**, una casa iluminada de noche, y por eso lleva otro texto alternativo.
- **En los barrios** se escribe «en Benimaclet (Valencia)»; Ayora, Albors y Favareta se tratan como barrios de Valencia.

### Páginas juntadas (301)

| Página | Va a | Impresiones | Clics |
|---|---|---|---|
| /electricista/cerca-de-mi/ | /electricista-valencia/ | 3.936 | 1 |
| /electricista/en-valenciano/ | /electricista-valencia/ | 666 | 0 |
| /electricista/reparaciones-electricas/ | /electricista-valencia/ | 258 | 0 |
| /electricista/economico-valencia/ | /electricista-valencia/ | 219 | 0 |
| /electricista/valenciano/ | /electricista-valencia/ | 26 | 0 |
| /electricista/24-horas/ | /electricista/24-horas-valencia/ | 1.921 | 6 |
| /electricista/emergencia-valencia/ | /electricista/24-horas-valencia/ | 693 | 3 |

**Ojo:** /electricista/24-horas/ tiene algún clic más que la de destino (6 frente a 4). Aun así, juntarlas es lo correcto: la 301 le pasa a la de destino lo que ha ganado. Si prefieres que se queden separadas, se apaga el interruptor y se quita su regla.

**Portada:** en la lista de electricistas había un enlace a /electricista/emergencia-valencia/. Como esa página ahora se junta con la de 24 horas, y la de 24 horas ya estaba en la lista, en su sitio he puesto la siguiente página de Valencia con más clics: /empresa/reformas-valencia/boletin-electrico-ruzafa/.

**Interruptores en src/data/diseno.json:**

- `electricista_nuevo`: la principal, la de 24 horas y las 7 juntadas;
- `electricistas_pueblos`: los 33 barrios y pueblos.

Si se apagan, todo vuelve a ser como en la web de ahora.

### Sin tocar

- **Títulos y descripciones de Google:** se quedan como estaban en todas.
- **Páginas que no se han tocado:**
  - /electricista/barato/;
  - /precio-electricista-valencia/;
  - /trabajo-electricista/;
  - /reformas-electricas/;
  - el listado /electricista/;
  - la promoción de interruptores;
  - las de boletín.
- **/electricista/electricista-ibiza/** está fuera de la provincia: espera tu decisión, como las de pintor de fuera.

## 4. Lo que necesito de ti (cuando puedas)

- **¿Eres empresa instaladora habilitada en baja tensión?** Si lo eres, dime tu número de registro. Si no lo tienes, habría que quitar lo de firmar boletines.
- **¿Tienes precios propios?** Por ejemplo: la hora, la urgencia o precios «desde».
- **Garantía:** cuánto tiempo dura y si la das por escrito.
- **Seguro de responsabilidad civil.**
- **Formas de pago.**
- **Años de experiencia y opiniones de Google**, si quieres que se vean.
- **¿Qué hacemos con /electricista/electricista-ibiza/?**

## 5. Comprobaciones

Todas a 0 (04-12-2026), en local:

- `npm run todo` (las 8 comprobaciones):
  - validador: 502 páginas, 0 fallos;
  - comparaciones con la web viva: 0 diferencias en encabezados, contenido, SEO y maquetación (las 79 páginas rehechas no se comparan);
  - direcciones de Google: 528, 0 fallos.
- `npm run todo:visual`: 0 errores 404, 0 problemas de contraste, 0 desbordes.
- `npm run auditar`: 0 fallos.
  - 175 páginas con preguntas frecuentes y 69 con «Servicio» para Google (35 más cada una).
  - 133 entradas del blog (7 menos: las juntadas).
- Revisado a ojo en ordenador y móvil: la principal, la de 24 horas, Paterna y Moncada. Las 12 fotos de cada página cargan.
- En el móvil, la tabla de precios se salía. Ahora cabe entera en las páginas de electricista y de pintor (public/diseno/termo.css).
- Una redirección antigua (/electricista-valencia/emergencia-valencia/) ahora va directa a la de 24 horas, sin pasar por dos redirecciones seguidas.
