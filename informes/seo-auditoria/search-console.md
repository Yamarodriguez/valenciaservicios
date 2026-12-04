# Auditoría SEO · Datos de Search Console (web viva en WordPress)

valenciaservicios.com · exportación «Últimos 16 meses», tipo de búsqueda Web · datos del 30-07-2025 al 29-11-2026 (488 días, sin huecos) · análisis del 04-12-2026.
Archivos: `origen/search-console/` (consultas.csv, paginas.csv, paises.csv, dispositivos.csv, grafico.csv, apariciones.csv, filtros.csv). Solo lectura.
Scripts y salidas completas en esta misma carpeta: `comun.py`, `a1_grupos.py` → `a1_salida.txt`, `a2_tendencia.py` → `a2_salida.txt`, `a3_consultas.py` → `a3_salida.txt` (+ `a3_huecos.json`), `a4_temas.py` → `a4_salida.txt`.

## Resumen en tres frases

1. **Los clics han caído un 74,5 %** (agosto–29 de noviembre: 1.132 en 2025 frente a 289 en 2026). La caída va por escalones: mediados de diciembre de 2025 (de unos 9,4 a 5,1 clics al día), mediados de abril de 2026 y agosto–septiembre de 2026. En noviembre de 2026 hay un repunte (46 clics la última semana).
2. **La mitad del negocio en Google son los contenedores de escombros**: 1.271 de 2.521 clics (50,4 %), casi todo en páginas de pueblos que están en posiciones 10–30. La página que más clics trae (312, 12,4 %) es de **Argentina** (/instalacion/aire-acondicionado-santa-fe/). Argentina se lleva el 17,9 % de los clics con solo el 3,5 % de las impresiones.
3. **La mayoría de las impresiones son ruido**: el 85 % de las impresiones de las consultas están en posición > 50 (página 6 o más) y dan un CTR del 0,05 %. El ordenador tiene el 76,7 % de las impresiones pero solo el 29,7 % de los clics. Las oportunidades reales son pocas y concretas: contenedores por pueblo (Cullera, Oliva, Gandía, Alzira, Sagunto) y termos por pueblo (reparación e instalación en Algemesí, Alzira y Carcaixent).

## Avisos sobre los datos (leer antes de las tablas)

- **Fallo de Google con las impresiones** (Search Console Help, «Data anomalies», entrada del 03-04-2026): del 13-05-2025 al 27-04-2026 las impresiones de la Búsqueda no se contaron bien. **Las impresiones, el CTR y la posición de 272 de los 488 días (hasta el 27-04-2026) no son fiables; los clics sí.** Por eso las tendencias se leen con **clics**. No se compara ninguna impresión antes y después del 27-04-2026.
- **No hay pares consulta→página.** La exportación de la interfaz da tablas separadas. La canibalización **no se puede medir**; el apartado 6 solo marca casos **probables, no demostrados**, por patrones de URL y de consulta.
- **consultas.csv solo cubre parte del total**: 1.000 consultas = 483 clics (19,3 % de 2.498) y 483.399 impresiones (65,7 % de 735.975). El resto son consultas anónimas o de cola larga. Lo que se dice de consultas se refiere a esa parte.
- **La posición de una consulta es una media de todos los países y dispositivos.** Una consulta que sale en el puesto 7 en Argentina y en el 70 en España puede tener una media de 40.
- **Por página, Google cuenta una impresión por cada URL de la web que aparece.** Por eso paginas.csv suma 980.553 impresiones y el total de la web es de 735.975 (ver el apartado 6).
- Umbrales: todos son **heurísticos de cribado** (fijos y escritos para poder repetirlos), no reglas de Google. Se dicen en cada apartado.

---

## 1. Clics e impresiones por grupo de negocio

Asignación por el texto de la URL (reglas en `comun.py → grupo()`). 480 filas de paginas.csv: 2.521 clics y 980.553 impresiones por página. «Pos. ponderada» = media de la posición de cada URL ponderada por sus impresiones: **es orientativa** y no es la posición de la web.

| Grupo | URL | URL con clic | Clics | % clics | Impresiones | % impr. | CTR | Pos. ponderada* | Pos. mediana de las URL |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Contenedores de escombros | 52 | 50 | **1.271** | **50,4 %** | 154.921 | 15,8 % | 0,82 % | 59,4 | 33,1 |
| Casas prefabricadas / contenedores marítimos | 48 | 41 | 478 | 19,0 % | 272.749 | 27,8 % | 0,18 % | 69,5 | 61,3 |
| Aire acondicionado | 78 | 45 | 467 | 18,5 % | 267.535 | 27,3 % | 0,17 % | 69,0 | 65,0 |
| Termos / calentadores | 70 | 32 | 97 | 3,8 % | 28.133 | 2,9 % | 0,34 % | 60,1 | 52,8 |
| Otras (portada, contacto, fotógrafo, legales) | 8 | 3 | 93 | 3,7 % | 4.797 | 0,5 % | 1,94 % | 51,3 | 43,0 |
| Electricistas / boletines | 100 | 25 | 63 | 2,5 % | 107.253 | 10,9 % | 0,06 % | 60,9 | 52,6 |
| Pintores | 60 | 23 | 39 | 1,5 % | 105.065 | 10,7 % | 0,04 % | 65,9 | 47,2 |
| Reformas / fontanería (incl. pladur, escayola) | 18 | 4 | 9 | 0,4 % | 33.453 | 3,4 % | 0,03 % | 71,9 | 54,1 |
| Piscinas | 18 | 2 | 3 | 0,1 % | 6.269 | 0,6 % | 0,05 % | 74,3 | 57,3 |
| Imágenes (wp-content) | 24 | 1 | 1 | 0,0 % | 44 | 0,0 % | — | — | — |
| Limpieza | 4 | 0 | 0 | 0,0 % | 334 | 0,0 % | 0,00 % | 70,1 | 60,0 |
| **Total** | **480** | **226** | **2.521** | 100 % | **980.553** | 100 % | 0,26 % | 66,2 | 52,7 |

Lectura:
- **Contenedores de escombros** saca la mitad de los clics con el 15,8 % de las impresiones y es el único grupo con muchas URL en posiciones de 10 a 30 (mediana 33,1).
- **Electricistas/boletines** (100 URL) y **pintores** (60 URL) suman el 21,6 % de las impresiones y solo el 4,0 % de los clics (102 de 2.521). Están casi siempre más allá del puesto 50.
- **«Blog»**: en WordPress, las 140 «entradas» son en realidad páginas de servicio por categorías (/electricista/…, /instalacion/…, /reformas/…), no artículos. Por tipo: páginas 2.029 clics (80,5 %) / 659.672 impr.; entradas 491 clics (19,5 %) / 320.837 impr. (`a1_salida.txt`). No hay un grupo de blog informativo propiamente dicho.

### España frente a Argentina

Por país (paises.csv, total de la web: 2.498 clics, 735.975 impresiones):

| País | Clics | % clics | Impresiones | % impr. | CTR | Posición |
|---|---:|---:|---:|---:|---:|---:|
| España | 1.943 | 77,8 % | 687.359 | 93,4 % | 0,28 % | 63,62 |
| Argentina | **446** | **17,9 %** | 25.644 | 3,5 % | **1,74 %** | **13,78** |
| Resto (176 países) | 109 | 4,4 % | 22.972 | 3,1 % | — | — |

Por página (las 15 de Argentina de `src/data/paises.json`): **445 clics (17,7 %)** y 29.440 impresiones (3,0 %). Las 465 restantes: 2.076 clics y 951.113 impresiones.

| Página para Argentina | Clics | Impr. | CTR | Pos. |
|---|---:|---:|---:|---:|
| /instalacion/aire-acondicionado-santa-fe/ | **312** | 19.039 | 1,64 % | 6,66 |
| /casas-prefabricadas-argentina/ | 29 | 1.024 | 2,83 % | 50,63 |
| /casas-prefabricadas-mendoza/ | 27 | 562 | 4,80 % | 41,59 |
| /casas-prefabricadas-rosario/ | 21 | 435 | 4,83 % | 30,17 |
| /contenedores-escombros-santa-fe/ | 16 | 2.026 | 0,79 % | 16,18 |
| /contenedores-obra-santa-fe/ | 10 | 1.094 | 0,91 % | 15,59 |
| /casas-prefabricadas-cordoba/ | 8 | 2.069 | 0,39 % | 68,21 |
| /instalacion/aire-acondicionado-rosario/ | 6 | 610 | 0,98 % | 32,02 |
| /casas-contenedores-argentina/ | 5 | 616 | 0,81 % | 57,77 |
| /instalacion/aire-acondicionado-santo-tome/ | 4 | 205 | 1,95 % | 13,2 |
| /casas-prefabricadas-santa-fe/ | 4 | 78 | 5,13 % | 44,94 |
| /instalacion/aire-acondicionado-san-nicolas-de-los-arroyos/ | 2 | 231 | 0,87 % | 9,92 |
| /termo-electrico-santa-fe/ | 1 | 29 | 3,45 % | 11,03 |
| /fotografo-santa-fe/ | 0 | 1.421 | 0,00 % | 40,58 |
| /pintor-santa-fe/ | 0 | 1 | 0,00 % | 8 |

Lectura: **una sola página argentina trae el 12,4 % de todos los clics de la web** y es la única que está en el top 10 de Google de forma continuada. Esos clics vienen de Argentina, donde el negocio no trabaja. Valen para AdSense y no para pedir presupuestos (eso es una deducción del contexto, no un dato). Lo que se decida sobre esas páginas cambia el total de clics en torno a un 18 %.

### Otras zonas de España (fuera de Valencia)

- 80 URL tienen en el nombre una ciudad de fuera de la provincia (Madrid, Barcelona, Alicante, Elche, Murcia, Tarragona, Mallorca, Málaga…): **279 clics (11,1 %) y 252.704 impresiones (25,8 %)**. La que más impresiones tiene de toda la web es /contenedores-maritimos-madrid/: 68.170 impresiones, 3 clics, posición 70,45.
- En las consultas: 237 consultas con una zona de fuera de Valencia suman 103.215 impresiones (21,4 %) y 73 clics (15,1 %). Las de la provincia de Valencia suman 119.181 (24,7 %) y 96 clics (19,9 %). Las que no nombran ningún lugar suman 255.235 (52,8 %) y 250 clics (`a4_salida.txt`, «Consultas por zona»).

## 2. Tendencia (grafico.csv)

### Mes a mes

Los meses de 2025-07 (2 días) y 2026-11 (29 días) están incompletos: compárense por **clics al día**.

| Mes | Días | Clics | Clics/día | Impresiones | Impr./día | CTR | Pos. media pond. | Δ clics/día |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 2025-07 | 2 | 23 | 11,5 | 4.202 | 2.101 | 0,55 % | 57,8 | |
| 2025-08 | 31 | 277 | 8,9 | 68.230 | 2.201 | 0,41 % | 60,4 | −22 % |
| 2025-09 | 30 | 254 | 8,5 | 44.066 | 1.469 | 0,58 % | 56,5 | −5 % |
| 2025-10 | 31 | 305 | 9,8 | 44.643 | 1.440 | 0,68 % | 51,8 | +16 % |
| 2025-11 | 30 | 299 | 10,0 | 50.044 | 1.668 | 0,60 % | 53,4 | +1 % |
| **2025-12** | 31 | 169 | **5,5** | 38.084 | 1.229 | 0,44 % | 57,6 | **−45 %** |
| 2026-01 | 31 | 165 | 5,3 | 32.861 | 1.060 | 0,50 % | 58,3 | −2 % |
| 2026-02 | 28 | 151 | 5,4 | 28.464 | 1.017 | 0,53 % | 54,5 | +1 % |
| 2026-03 | 31 | 147 | 4,7 | 53.819 | 1.736 | 0,27 % | 61,8 | −12 % |
| **2026-04** | 30 | 96 | **3,2** | 42.912 | 1.430 | 0,22 % | 61,1 | **−33 %** |
| 2026-05 | 31 | 109 | 3,5 | 42.351 | 1.366 | 0,26 % | 65,5 | +10 % |
| 2026-06 | 30 | 84 | 2,8 | 57.718 | 1.924 | 0,15 % | 69,7 | −20 % |
| 2026-07 | 31 | 130 | 4,2 | 59.011 | 1.904 | 0,22 % | 67,3 | +50 % |
| **2026-08** | 31 | 75 | **2,4** | 54.769 | 1.767 | 0,14 % | 71,9 | **−42 %** |
| **2026-09** | 30 | 47 | **1,6** | 30.771 | 1.026 | 0,15 % | 65,3 | **−35 %** |
| 2026-10 | 31 | 54 | 1,7 | 31.623 | 1.020 | 0,17 % | 67,4 | +11 % |
| 2026-11 | 29 | 113 | 3,9 | 52.407 | 1.807 | 0,22 % | 57,7 | +124 % |

Comparaciones de igual duración (solo clics):
- **Agosto–29 de noviembre, 2025 frente a 2026 (mismos meses, sin efecto de temporada): 1.132 → 289 clics = −74,5 %** (289 / 1.132 − 1).
- Octubre–noviembre de 2025 (61 días, 604 clics) frente a septiembre–octubre de 2026 (61 días, 101 clics): −83,3 % (de lo más alto a lo más bajo; aquí la temporada no está controlada).
- Repunte: del 16 al 29-11-2026, 78 clics en 14 días (5,6 al día); la semana del 23-11, 46 clics (6,6 al día), la mejor semana desde la del 23-02-2026 (53 clics). No se puede saber qué páginas lo traen (no hay serie por página).

### Escalones de la caída y actualizaciones de Google

Método: clics al día en los 28 días anteriores al inicio y en los 28 posteriores al final de cada ventana (`a2_tendencia.py`). **Que una fecha coincida no prueba que la actualización sea la causa**: en las mismas semanas cambian la temporada, la demanda, la competencia y la propia web.

| Suceso | Fechas | Clics/día (28 d antes → 28 d después) | ¿Coincide con una caída? |
|---|---|---|---|
| Core update de marzo de 2025 | 13–27-03-2025 | — | **No se puede ver**: es anterior a los datos (empiezan el 30-07-2025). |
| Core update de junio de 2025 | 30-06 al 17-07-2025 | — | **No se puede ver**: termina antes de los datos. |
| Cambio del parámetro de 100 resultados (no figura como anomalía de Google) | ~10–14-09-2025 | 8,4 → 8,2 (−3 %) | No en clics. Impresiones al día −55 % (2.313 → 1.029) dentro de la ventana del fallo; ver el apartado «Ordenador». |
| Core update de diciembre de 2025 (fechas **a confirmar**: 11 al 29-12-2025, de memoria) | 11–29-12-2025 | **9,4 → 5,1 (−46 %)** | **Sí, por fechas.** La bajada se ve en la semana del 15-12 (de 7,0 a 3,6 clics al día). En diciembre también hay efecto Navidad, pero enero y febrero se quedan en 5,3–5,4, sin volver al nivel anterior. |
| Core update de marzo de 2026 (fechas exactas **no comprobadas**; se usa el mes entero) | 03-2026 | 5,4 → 3,4 (−37 %) | **Posible.** La bajada fuerte es en la semana del 13-04 (de 5,6 a 2,6 al día). Coincidiría solo si el despliegue llegó a abril. |
| Fin del fallo de impresiones | 27-04-2026 | 3,6 → 3,1 (−12 %) | Afecta a las impresiones, no a los clics. |
| Core update de mayo de 2026 | 21-05 al 02-06-2026 | 2,8 → 2,8 (−1 %) | **No.** |
| Spam update de septiembre de 2026 | 24-09 al 08-10-2026 | 1,4 → 1,7 (+24 %) | **No.** La bajada de agosto y septiembre es anterior (semana del 31-08: 4 clics en 7 días). |

Lectura: los dos escalones grandes son **mediados de diciembre de 2025** (≈ −46 %) y **mediados de abril de 2026** (≈ −50 % semanal). El primero coincide en fechas con una core update. Del segundo no hay fechas comprobadas. La bajada de agosto y septiembre de 2026 no coincide con ninguna actualización de la lista: encaja con el final del verano en las consultas de aire acondicionado, **pero eso es una hipótesis**. No se puede decir qué grupos o páginas cayeron: para eso hace falta exportar las páginas de dos periodos iguales (p. ej., ago–nov de 2025 frente a ago–nov de 2026) y aplicar la regla de páginas perdedoras (≥ 50 clics antes y una caída ≥ 30 %).

### Ordenador: 564.549 impresiones en la posición 62,83 (¿ruido?)

| Dispositivo | Clics | % clics | Impresiones | % impr. | CTR | Posición |
|---|---:|---:|---:|---:|---:|---:|
| Móviles | 1.726 | 69,1 % | 163.585 | 22,2 % | 1,06 % | 56,73 |
| **Ordenador** | 743 | 29,7 % | **564.549** | **76,7 %** | **0,13 %** | 62,83 |
| Tablet | 29 | 1,2 % | 7.841 | 1,1 % | 0,37 % | 72,79 |

Datos que apuntan a que es sobre todo ruido (posiciones muy profundas o búsquedas que no son de clientes):
- **Por tramo de posición** (consultas): las de posición > 50 son 745 de 1.000 y suman **410.724 impresiones (85,0 %) con un CTR del 0,05 %**. Las de posición ≤ 20 son solo 8.884 impresiones (1,8 %), pero traen el 19,0 % de los clics de consultas (92 de 483).
- Por página: las 262 URL con posición media > 50 tienen 871.108 impresiones (88,8 % de 980.553) y 988 clics.
- **Semana del 15-09-2025**: las impresiones bajan de 2.431 a 871 al día (−64 %) y los clics se quedan igual (9,0 → 9,4 al día). Es el patrón que se vio en muchas webs cuando Google dejó de aceptar el parámetro de 100 resultados por página, que usan las herramientas de seguimiento de posiciones. **Google no lo ha publicado como anomalía, y la exportación no separa los dispositivos por fecha**, así que no se puede demostrar que fuera el ordenador.
- Mucha demanda es de **fuera de la zona del negocio** (25,8 % de las impresiones por página son de URL de otras ciudades; 21,4 % de las de consultas).

Conclusión: es **compatible con ruido** (impresiones en las páginas 6 a 9 de Google, rastreadores y consultas de otras ciudades), **no está demostrado**. Para seguir la evolución conviene usar los clics y las impresiones en posición ≤ 20, no el total de impresiones.

## 3. Consultas a distancia de ataque

Criterio (lo pidió el encargo; cambia el valor por defecto de 8–20): **posición media de 4,0 a 20,0, ambos incluidos, y ≥ 100 impresiones**. Las de 50–99 impresiones se muestran como casi. Además, una «segunda línea» de 20,01–30 con ≥ 200 impresiones. Ordenadas por impresiones. La página probable sale de comparar las palabras de la consulta con las URL y de una posición parecida: **probable, no comprobado** (no hay pares consulta→página).

| Consulta | Pos. | Impr. | Clics | CTR | Pasa | Intención | Mercado probable | Página que probablemente sale |
|---|---:|---:|---:|---:|---|---|---|---|
| aire acondicionado | 8,05 | 3.579 | 1 | 0,03 % | sí | Producto / genérica | Argentina (hipótesis) | /instalacion/aire-acondicionado-santa-fe/ (6,66) |
| aires acondicionados | 6,38 | 587 | 0 | 0,00 % | sí | Producto / genérica | Argentina | /instalacion/aire-acondicionado-santa-fe/ |
| alquiler de contenedores para escombros precio | 14,63 | 450 | 5 | 1,11 % | sí | Precio | España | /precio-contenedor-escombros-valencia/ |
| contenedores en cullera | 18,72 | 448 | 0 | 0,00 % | sí | Servicio local | España | /contenedores-escombros-cullera/ (21,52) |
| alquiler de contenedor en oliva | 18,44 | 438 | 0 | 0,00 % | sí | Servicio local | España | /contenedores-escombros-oliva/ (30,68) |
| alquiler de contenedor en gandia | 19,78 | 411 | 0 | 0,00 % | sí | Servicio local | España | /contenedores-escombros-gandia/ (32,69) |
| venta de contenedores marítimos usados baratos murcia | 14,19 | 339 | 5 | 1,47 % | sí | Compra | España (Murcia) | /contenedores-maritimos-murcia/ o /contenedores-maritimos-segunda-mano/ |
| alquilar contenedores oliva | 16,15 | 290 | 0 | 0,00 % | sí | Servicio local | España | /contenedores-escombros-oliva/ |
| contenedores sagunto | 14,96 | 231 | 6 | 2,60 % | sí | Servicio local | España | /contenedores-escombros-sagunto/ o /…-puerto-de-sagunto/ |
| aire acondicionado santa fe | 8,03 | 197 | 1 | 0,51 % | sí | Servicio local | Argentina | /instalacion/aire-acondicionado-santa-fe/ |
| contenedores en alzira | 15,36 | 183 | 0 | 0,00 % | sí | Servicio local | España | /contenedores-escombros-alzira/ (20,02) |
| colocacion de aire acondicionado | 6,83 | 180 | 0 | 0,00 % | sí | Servicio | Argentina | /instalacion/aire-acondicionado-santa-fe/ |
| aire acondicionado inverter | 11,39 | 172 | 0 | 0,00 % | sí | Producto | Argentina (hipótesis) | /instalacion/aire-acondicionado-santa-fe/ |
| precio contenedor escombros 5m3 | 19,3 | 161 | 2 | 1,24 % | sí | Precio | España | /precio-contenedor-escombros-valencia/ |
| aclimatecnic | 5,4 | 115 | 5 | 4,35 % | sí | Marca de otra empresa | España | desconocida: no es una oportunidad |
| precio alquiler contenedor poda valencia | 7,13 | 107 | 4 | 3,74 % | sí | Precio | España | /precio-contenedor-escombros-valencia/ (no hay página de poda) |
| servicios valencia | 9,27 | 77 | 6 | 7,79 % | casi | Casi marca | España | / (portada) |
| contenedor para escombros precio | 14,68 | 65 | 5 | 7,69 % | casi | Precio | España | /precio-contenedor-escombros-valencia/ |
| precio de contenedores para escombros | 18,51 | 55 | 1 | 1,82 % | casi | Precio | España | /precio-contenedor-escombros-valencia/ |

Segunda línea (posición 20,01–30, ≥ 200 impresiones):

| Consulta | Pos. | Impr. | Clics | Página probable |
|---|---:|---:|---:|---|
| alquiler contenedor escombros precio | 25,07 | 964 | **24** | /precio-contenedor-escombros-valencia/ (la consulta con más clics de toda la web) |
| contenedores en gandia | 23,99 | 838 | 1 | /contenedores-escombros-gandia/ |
| contenedores gandia | 22,25 | 735 | 1 | /contenedores-escombros-gandia/ |
| venta instalacion termos electricos castellon | 25,7 | 544 | 0 | /termo-electrico-castellon-de-la-plana/ (37,13) |
| instalación de termo eléctrico en alzira | 27,07 | 419 | 0 | /termo-electrico-alzira/ (23,24) |
| instalación de termo eléctrico en algemesí | 24,17 | 412 | 0 | /termo-electrico-algemesi/ (20,24) |
| reparación de termo eléctrico en algemesí | 24,65 | 364 | 0 | /termo-electrico-algemesi/ |
| reparación de termo eléctrico en alzira | 23,2 | 351 | 0 | /termo-electrico-alzira/ |
| reparación de termo eléctrico en carcaixent | 28,71 | 341 | 0 | /termo-electrico-carcaixent/ (29,68) |
| contenedores en oliva | 24,64 | 308 | 0 | /contenedores-escombros-oliva/ |
| alquiler de contenedores en gandia | 21,27 | 298 | 0 | /contenedores-escombros-gandia/ |
| alquilar contenedores gandia | 21,53 | 293 | 0 | /contenedores-escombros-gandia/ |
| boletín eléctrico industria ibiza | 28,79 | 290 | 0 | /boletin-electrico-ibiza/ (37,11) |
| boletin de instalacion ibiza | 22,89 | 206 | 0 | /boletin-electrico-ibiza/ |

Agrupado por intención y página (sumas de las filas de arriba):

| Grupo | Consultas | Impr. | Clics | Página | Valor para el negocio |
|---|---:|---:|---:|---|---|
| Contenedores por pueblo, 4–20 (Cullera, Oliva ×2, Gandía, Sagunto, Alzira) | 6 | 2.001 | 6 | páginas de pueblo de contenedores | **Alto**: el servicio principal, en su zona |
| Contenedores por pueblo, 20–30 (Gandía ×4, Oliva) | 5 | 2.472 | 2 | /contenedores-escombros-gandia/, /…-oliva/ | **Alto**. Gandía: 5.697 impresiones de página y solo 11 clics |
| Precio de contenedor (escombros, 5 m³, poda) | 3 (+2 casi, +1 en 25,07) | 718 (+120, +964) | 11 (+6, +24) | /precio-contenedor-escombros-valencia/ | **Alto**: es la página del dinero (apartado 5) |
| Termo eléctrico por pueblo: instalación y reparación (Alzira, Algemesí, Carcaixent, Castellón) | 6 | 2.431 | 0 | /termo-electrico-<pueblo>/ | **Alto**: servicio de la zona; hoy 0 clics |
| Aire acondicionado en Argentina | 5 | 4.715 | 2 | /instalacion/aire-acondicionado-santa-fe/ | Bajo para el negocio (no trabaja allí); solo AdSense |
| Contenedores marítimos en Murcia | 1 | 339 | 5 | /contenedores-maritimos-murcia/ | Depende de si se venden contenedores en Murcia |
| Boletín en Ibiza | 2 | 496 | 0 | /boletin-electrico-ibiza/ | Bajo (fuera de zona, salvo que se dé servicio allí) |

## 4. CTR anormalmente bajo

### Cribado por bandas (consultas)

Regla: consultas con ≥ 200 impresiones y posición ≤ 20. Bandas 1–3 / >3–7 / >7–10 / >10–20. Se marca la consulta cuyo CTR es menor que la mitad de la mediana de su banda. Se excluye la marca («valencia servicios»).

| Consulta | Pos. | Banda | Filas en la banda | Mediana | Corte (½) | CTR (clics/impr.) | Resultado |
|---|---:|---|---:|---:|---:|---:|---|
| instalación y mantenimiento de aires acondicionado | 1,43 | 1–3 | 1 | 0,00 % | 0,00 % | 0,00 % (0/261) | una sola fila: sin pares, no se puede marcar |
| aires acondicionados | 6,38 | >3–7 | 1 | 0,00 % | 0,00 % | 0,00 % (0/587) | una sola fila |
| aire acondicionado | 8,05 | >7–10 | 1 | 0,03 % | 0,01 % | 0,03 % (1/3.579) | una sola fila |
| contenedores sagunto | 14,96 | >10–20 | 7 | 0,00 % | 0,00 % | 2,60 % (6/231) | no marcada |
| alquiler de contenedores para escombros precio | 14,63 | >10–20 | 7 | 0,00 % | 0,00 % | 1,11 % (5/450) | no marcada |
| venta de contenedores marítimos usados baratos murcia | 14,19 | >10–20 | 7 | 0,00 % | 0,00 % | 1,47 % (5/339) | no marcada |
| contenedores en cullera | 18,72 | >10–20 | 7 | 0,00 % | 0,00 % | 0,00 % (0/448) | no marcada (la mediana es 0) |
| alquiler de contenedor en oliva | 18,44 | >10–20 | 7 | 0,00 % | 0,00 % | 0,00 % (0/438) | no marcada |
| alquiler de contenedor en gandia | 19,78 | >10–20 | 7 | 0,00 % | 0,00 % | 0,00 % (0/411) | no marcada |
| alquilar contenedores oliva | 16,15 | >10–20 | 7 | 0,00 % | 0,00 % | 0,00 % (0/290) | no marcada |

Resultado del cribado: **ninguna fila marcada**. Hay muy pocas consultas en posiciones buenas (solo 10 con ≥ 200 impresiones). En la banda 10–20, la mediana es 0 % y nada puede quedar por debajo. Un CTR de 0 en la posición 18–20 es normal (segunda página).

### Comparación con pares (aire acondicionado, posición ≤ 10)

Pares: las otras consultas de aire acondicionado con posición ≤ 10 (21 filas; casi todas con palabras de Argentina: «colocación», «service», «matriculado», «caba»). CTR de los pares = clics de los pares / impresiones de los pares. Diferencia = 1 − CTR de la consulta / CTR de los pares. Es una diferencia descriptiva y no prueba que el título esté mal.

| Consulta | Pos. | CTR consulta | CTR de los pares | Diferencia |
|---|---:|---:|---:|---:|
| aire acondicionado | 8,05 | 1/3.579 = 0,03 % | 21/1.595 = 1,32 % | **−98 %** |
| aires acondicionados | 6,38 | 0/587 = 0,00 % | 22/4.587 = 0,48 % | −100 % |
| instalación y mantenimiento de aires acondicionado | 1,43 | 0/261 = 0,00 % | 22/4.913 = 0,45 % | −100 % |
| colocacion de aire acondicionado | 6,83 | 0/180 = 0,00 % | 22/4.994 = 0,44 % | −100 % |
| aire acondicionado santa fe | 8,03 | 1/197 = 0,51 % | 21/4.977 = 0,42 % | +21 % (por encima) |

Lectura: **«aire acondicionado» es la consulta con más impresiones en una posición buena (3.579 en la posición 8) y tiene 1 clic**. Lo más probable es que la intención no encaje: quien busca «aire acondicionado» suele querer comprar un aparato, y la página es de instalación en Santa Fe (Argentina). **Hipótesis**: falta mirar la página de resultados de Google. «instalación y mantenimiento de aires acondicionado», en la posición 1,43 con 261 impresiones y 0 clics, es raro: conviene mirar el resultado (puede que salga como enlace secundario o debajo de otros bloques). Los pares son pocos y de bajo volumen: no es una conclusión firme.

### Cribado por bandas (páginas, ≥ 200 impresiones, posición ≤ 20)

| Página | Pos. | Banda | Filas | Mediana | Corte | CTR | Mercado | Resultado |
|---|---:|---|---:|---:|---:|---:|---|---|
| /instalacion/aire-acondicionado-santa-fe/ | 6,66 | >3–7 | 1 | 1,64 % | 0,82 % | 1,64 % (312/19.039) | Argentina | una sola fila |
| /instalacion/aire-acondicionado-san-nicolas-de-los-arroyos/ | 9,92 | >7–10 | 1 | 0,87 % | 0,43 % | 0,87 % (2/231) | Argentina | una sola fila |
| /contenedores-escombros-ontinyent/ | 10,47 | >10–20 | 10 | 5,92 % | 2,96 % | 5,58 % (27/484) | España | no |
| /contenedores-escombros-requena/ | 11,99 | >10–20 | 10 | 5,92 % | 2,96 % | 9,03 % (44/487) | España | no |
| /contenedores-escombros-burjassot/ | 12,1 | >10–20 | 10 | 5,92 % | 2,96 % | 6,25 % (14/224) | España | no |
| /contenedores-escombros-sueca/ | 12,18 | >10–20 | 10 | 5,92 % | 2,96 % | 5,05 % (31/614) | España | no |
| /instalacion/aire-acondicionado-santo-tome/ | 13,2 | >10–20 | 10 | 5,92 % | 2,96 % | 1,95 % (4/205) | Argentina | **MARCADA** |
| /contenedores-escombros-manises/ | 14,68 | >10–20 | 10 | 5,92 % | 2,96 % | 6,39 % (20/313) | España | no |
| /contenedores-escombros-xativa/ | 15,22 | >10–20 | 10 | 5,92 % | 2,96 % | 6,77 % (58/857) | España | no |
| /contenedores-obra-santa-fe/ | 15,59 | >10–20 | 10 | 5,92 % | 2,96 % | 0,91 % (10/1.094) | Argentina | **MARCADA** |
| /contenedores-escombros-santa-fe/ | 16,18 | >10–20 | 10 | 5,92 % | 2,96 % | 0,79 % (16/2.026) | Argentina | **MARCADA** |
| /contenedores-escombros-carcaixent/ | 18,9 | >10–20 | 10 | 5,92 % | 2,96 % | 6,79 % (40/589) | España | no |

Lectura: las tres páginas marcadas son de Argentina. Las páginas de contenedores de pueblos valencianos, en posiciones parecidas, tienen entre un 5 % y un 9 % de CTR. Las de Santa Fe tienen un 0,8–0,9 %. Hipótesis (sin comprobar): que salgan para consultas genéricas de España, como «contenedores de obra» o «contenedor obras» (461 impresiones, posición 39,99), y en España nadie haga clic en un resultado de Santa Fe. Una página agrupa muchas consultas, así que esta comparación es más débil que la de consultas.

## 5. Páginas que más importan y páginas con muchas impresiones y mala posición

### Las páginas del dinero (top 25 por clics)

Concentración: las 10 primeras = 1.104 clics (43,8 %); las 20 primeras = 57,5 %; las 50 primeras = 80,0 %. **231 de 456 URL (sin contar imágenes) tienen 0 clics en 16 meses.**

| # | Página | Grupo | Clics | % | % acum. | Impr. | CTR | Pos. |
|---:|---|---|---:|---:|---:|---:|---:|---:|
| 1 | /instalacion/aire-acondicionado-santa-fe/ | Aire (Argentina) | 312 | 12,4 % | 12,4 % | 19.039 | 1,64 % | 6,66 |
| 2 | /precio-contenedor-escombros-valencia/ | Contenedores | 260 | 10,3 % | 22,7 % | 34.537 | 0,75 % | 53,82 |
| 3 | / (portada) | Otras | 83 | 3,3 % | 26,0 % | 1.572 | 5,28 % | 45,39 |
| 4 | /contenedores-escombros-pucol/ | Contenedores | 71 | 2,8 % | 28,8 % | 1.151 | 6,17 % | 42,91 |
| 5 | /contenedores-escombros-alzira/ | Contenedores | 69 | 2,7 % | 31,5 % | 1.429 | 4,83 % | 20,02 |
| 6 | /contenedores-escombros-sagunto/ | Contenedores | 67 | 2,7 % | 34,2 % | 1.992 | 3,36 % | 30,72 |
| 7 | /contenedores-escombros-torrent/ | Contenedores | 65 | 2,6 % | 36,8 % | 2.748 | 2,37 % | 47,07 |
| 8 | /contenedores-escombros-lliria/ | Contenedores | 62 | 2,5 % | 39,2 % | 1.611 | 3,85 % | 27,92 |
| 9 | /contenedores-escombros-xativa/ | Contenedores | 58 | 2,3 % | 41,5 % | 857 | 6,77 % | 15,22 |
| 10 | /contenedores-escombros-ribarroja-del-turia/ | Contenedores | 57 | 2,3 % | 43,8 % | 672 | 8,48 % | 28,27 |
| 11 | /contenedores-escombros-requena/ | Contenedores | 44 | 1,7 % | 45,6 % | 487 | 9,03 % | 11,99 |
| 12 | /casas-prefabricadas-valencia/ | Prefabricadas | 40 | 1,6 % | 47,1 % | 8.639 | 0,46 % | 82,22 |
| 13 | /contenedores-escombros-carcaixent/ | Contenedores | 40 | 1,6 % | 48,7 % | 589 | 6,79 % | 18,9 |
| 14 | /termo-electrico-sueca/ | Termos | 39 | 1,5 % | 50,3 % | 810 | 4,81 % | 22,05 |
| 15 | /contenedores-escombros-algemesi/ | Contenedores | 32 | 1,3 % | 51,5 % | 707 | 4,53 % | 23,45 |
| 16 | /instalacion/aire-acondicionado-valencia/ | Aire | 31 | 1,2 % | 52,8 % | 31.965 | 0,10 % | 79,81 |
| 17 | /contenedores-escombros-sueca/ | Contenedores | 31 | 1,2 % | 54,0 % | 614 | 5,05 % | 12,18 |
| 18 | /contenedores-maritimos-valencia/ | Marítimos | 30 | 1,2 % | 55,2 % | 19.075 | 0,16 % | 73,15 |
| 19 | /contenedores-maritimos-murcia/ | Marítimos | 30 | 1,2 % | 56,4 % | 9.151 | 0,33 % | 61,3 |
| 20 | /casas-de-contenedores-madrid/ | Prefabricadas | 29 | 1,2 % | 57,5 % | 5.543 | 0,52 % | 74,28 |
| 21 | /casas-prefabricadas-argentina/ | Prefabricadas (AR) | 29 | 1,2 % | 58,7 % | 1.024 | 2,83 % | 50,63 |
| 22 | /contenedores-escombros-cullera/ | Contenedores | 28 | 1,1 % | 59,8 % | 1.215 | 2,30 % | 21,52 |
| 23 | /contenedores-escombros-picassent/ | Contenedores | 28 | 1,1 % | 60,9 % | 710 | 3,94 % | 38,91 |
| 24 | /casas-prefabricadas-mendoza/ | Prefabricadas (AR) | 27 | 1,1 % | 62,0 % | 562 | 4,80 % | 41,59 |
| 25 | /contenedores-escombros-ontinyent/ | Contenedores | 27 | 1,1 % | 63,1 % | 484 | 5,58 % | 10,47 |

Lectura: **15 de las 25 son páginas de contenedores de escombros** (14 de pueblos más /precio-contenedor-escombros-valencia/). Son las que hay que migrar con más cuidado: misma URL, mismo título, mismo texto y mismos enlaces internos. Termo-electrico-sueca (39 clics) es la única de termos entre las 25 primeras.

### ≥ 5.000 impresiones y posición > 50 (muchas impresiones, mala posición)

42 páginas cumplen el criterio. Suman **641.027 impresiones (65,4 % de las 980.509 de páginas sin imágenes) y 608 clics**; sin /precio-contenedor-escombros-valencia/ (260), son **348 clics**. Las 20 primeras:

| Página | Grupo | Impr. | Clics | CTR | Pos. |
|---|---|---:|---:|---:|---:|
| /contenedores-maritimos-madrid/ | Marítimos (Madrid) | **68.170** | 3 | 0,00 % | 70,45 |
| /precio-contenedor-escombros-valencia/ | Contenedores | 34.537 | 260 | 0,75 % | 53,82 |
| /instalacion/aire-acondicionado-valencia/ | Aire | 31.965 | 31 | 0,10 % | 79,81 |
| /contenedores-escombros-valencia/ | Contenedores | 30.579 | 17 | 0,06 % | 82,03 |
| /precios-contenedores-maritimos/ | Marítimos | 29.511 | 1 | 0,00 % | 70,13 |
| /instalacion/aire-acondicionado-precios-valencia/ | Aire | 28.842 | 17 | 0,06 % | 61,32 |
| /instalacion/aire-acondicionado-barcelona/ | Aire (Barcelona) | 27.176 | 1 | 0,00 % | 78,24 |
| /contenedores-maritimos-segunda-mano/ | Marítimos | 21.235 | 14 | 0,07 % | 59,19 |
| /contenedores-escombros-alicante/ | Contenedores (Alicante) | 20.035 | 2 | 0,01 % | 60,76 |
| /venta-contenedores-maritimos/ | Marítimos | 19.489 | 4 | 0,02 % | 70,81 |
| /contenedores-maritimos-valencia/ | Marítimos | 19.075 | 30 | 0,16 % | 73,15 |
| /recogida-escombros/ | Contenedores | 18.529 | 8 | 0,04 % | 74,69 |
| /pintor-palma-de-mallorca/ | Pintores (Mallorca) | 17.514 | 6 | 0,03 % | 73,71 |
| /instalacion/aire-acondicionado-split-valencia/ | Aire | 16.319 | 10 | 0,06 % | 76,75 |
| /instalador/de-aires-acondicionados/ | Aire | 14.192 | 2 | 0,01 % | 79,87 |
| /aire-acondicionado-en-valencia/ | Aire | 13.477 | 5 | 0,04 % | 82,69 |
| /pintores-baratos-en-valencia/ | Pintores | 13.151 | 2 | 0,02 % | 63,63 |
| /contenedores-maritimos-barcelona/ | Marítimos (Barcelona) | 12.917 | 12 | 0,09 % | 70,75 |
| /alquiler-contenedores-maritimos/ | Marítimos | 12.415 | 0 | 0,00 % | 77,6 |
| /pintor-valencia/ | Pintores | 12.382 | 1 | 0,01 % | 68,38 |

(Lista completa de las 42 en `a3_salida.txt`, apartado 5b.)

Lectura: son las páginas «cabeza» de cada servicio en Valencia (aire acondicionado, electricista, pintor, reforma de baño) y las de otras ciudades. Google las enseña para búsquedas generales y competidas, pero en las páginas 6 a 9 de resultados. **En las búsquedas principales de Valencia la web no compite hoy**: el dinero lo traen las páginas de pueblo.

## 6. Canibalización probable y grupos de consultas con varias páginas candidatas

**No se puede medir** (no hay tabla consulta × página). Lo que sí está en los datos:
- **Prueba de conjunto**: las impresiones por página suman **980.553** y las de la web **735.975** (países, dispositivos y gráfico coinciden). Como Google cuenta una impresión por cada URL de la web que aparece en un resultado, **hay unas 244.578 impresiones de más (un 33,2 %)**. Eso indica que a menudo salen **dos o más URL de la web en la misma búsqueda**. No dice en cuáles.
- **Grupos probables, no demostrados**. Se cuentan las consultas del top 1.000 que encajan con el patrón y las URL que podrían responderlas. Criterio de interés: grupo con ≥ 300 impresiones y ≥ 2 URL candidatas.

| Grupo de consultas | Consultas | Impr. | Clics | Pos. media pond. | URL candidatas (clics / impr. / pos.) |
|---|---:|---:|---:|---:|---|
| **Aire acondicionado en Valencia** (instalar, instalador, precio, barato) | 57 | 38.470 | 12 | 62,9 | **13 URL**: /instalacion/aire-acondicionado-valencia/ (31/31.965/79,8); /instalacion/aire-acondicionado-precios-valencia/ (17/28.842/61,3); /instalacion/aire-acondicionado-split-valencia/ (10/16.319/76,8); /instalador/de-aires-acondicionados/ (2/14.192/79,9); /aire-acondicionado-en-valencia/ (5/13.477/82,7); /servicio-tecnico/de-aire-acondicionado-valencia/ (3/9.764/84,6); /instalacion/aire-acondicionado-por-conducto-valencia/ (2/8.456/84,2); /tienda/aire-acondicionado-en-valencia/ (1/6.694/83,4); /instalacion/aire-acondicionado-multisplit-valencia/ (0/4.119/80,8); /servicios-electricos/instalador-aire-acondicionado/ (0/2.724/82,4); /instalacion/aire-acondicionado-ofertas/ (0/2.375/75,5); /presupuesto/aire-acondicionado/ (0/1.954/76,7); /instalacion/aire-acondicionado-cassettes-valencia/ (0/1.532/80,2) |
| **Contenedores marítimos: venta, precio, segunda mano** (sin ciudad) | 96 | 71.737 | 19 | 62,8 | /precios-contenedores-maritimos/ (1/29.511/70,1); /contenedores-maritimos-segunda-mano/ (14/21.235/59,2); /venta-contenedores-maritimos/ (4/19.489/70,8); /alquiler-contenedores-maritimos/ (0/12.415/77,6); /medidas-contenedores-maritimos/ (0/8.134/83,5); /comprar-contenedores-maritimos/ (0/2/94,5) |
| **Contenedor de escombros: precio y alquiler** (sin pueblo) | 84 | 47.843 | 84 | 67,7 | /precio-contenedor-escombros-valencia/ (260/34.537/53,8); /contenedores-escombros-valencia/ (17/30.579/82,0); /contenedores-de-obra-valencia/ (3/4.131/72,5); /contenedor-escombro-precio/ (1/2.944/78,0); /medidas-de-contenedores-escombros/ (2/1.712/61,3); /alquiler-contenedores-escombros/ (1/341/71,6) |
| **Pintores en Valencia** | 36 | 16.802 | 3 | 65,2 | /pintores-baratos-en-valencia/ (2/13.151/63,6); /pintor-valencia/ (1/12.382/68,4); /pintores-casas-valencia/ (0/6.750/76,9); /pintores-de-pisos/ (0/1.277/70,0); /empresa-pintores-valencia/ (0/647/73,7); /pintor-de-pisos-valencia/ (0/614/64,1); /presupuesto-pintores/ (0/395/64,6) |
| **Recogida o retirada de escombros** | 18 | 16.009 | 2 | 68,6 | /recogida-escombros/ (8/18.529/74,7); /precio-contenedor-escombros-valencia/; /sacos-escombros/ (1/3.618/81,3) |
| **Alicante: contenedores y casas** | 25 | 13.694 | 6 | 68,0 | /contenedores-escombros-alicante/ (2/20.035/60,8); /casas-prefabricadas-alicante/ (10/7.191/77,9); /casas-contenedores-alicante/ (9/5.100/62,0). «container alicante» o «contenedores alicante» no dicen si se busca escombros, marítimo o casa. |
| **Reforma de baño en Valencia** | 9 | 5.516 | 0 | 84,5 | /reformas/de-bano-valencia/ (0/8.147/84,4); /reformas/de-bano/ (0/284/66,7) |
| **Contenedor de escombros en Valencia (ciudad)** | 16 | 5.194 | 26 | 52,6 | /precio-contenedor-escombros-valencia/; /contenedores-escombros-valencia/; /recogida-escombros/; /contenedores-de-obra-valencia/; /habilitacion-de-contenedores-…-valencia/ (2/1.122/45,7) |
| **Electricista en Valencia** | 8 | 4.307 | 1 | 71,0 | 9 URL: /electricista-valencia/ (0/10.419/71,9); /electricista/24-horas-valencia/ (4/9.830/73,8); /electricista/cerca-de-mi/ (1/3.936/50,6); /instalacion/electrica-valencia/ (0/2.824/81,1); /precio-electricista-valencia/ (0/2.168/70,3); /electricista/24-horas/ (6/1.921/65,9); /electricista/emergencia-valencia/ (3/693/72,0); /electricista/economico-valencia/; /electricista/barato/ |
| Pintor en Sagunto | 1 | 1.150 | 0 | 55,6 | /pintor-sagunto/ (1/1.460/56,9) y /pintor-puerto-sagunto/ (0/1.475/58,6): casi iguales en impresiones y posición |
| Aire acondicionado en Gandía | 2 | 1.126 | 0 | 55,0 | /instalacion/aire-acondicionado-gandia/ (2/2.253/57,0) y /aire-acondicionado-en-gandia/ (0/1.152/64,2) |
| Boletín eléctrico en Valencia | 2 | 731 | 2 | 43,7 | /boletin-electrico-valencia/ (9/8.768/62,4); /precio-boletin-electrico/ (7/4.005/74,6); /boletin-electrico-comunidad-valenciana/ (0/862/70,9); …/boletin-electrico-ruzafa/ |
| Contenedores en Sagunto | 1 | 231 | 6 | 15,0 | /contenedores-escombros-sagunto/ (67/1.992/30,7) y /…-puerto-de-sagunto/ (25/881/33,5): **las dos traen clics**. Probablemente sea intencionado (dos núcleos distintos); no fusionar sin mirar. |

Pares con el mismo pueblo y el mismo servicio en dos URL (de los nombres de las URL): Torrent (aire: /instalacion/aire-acondicionado-torrente/ 1/3.557 y /aire-acondicionado-en-torrente/ 0/1.441), Ibiza (aire: 0/1.280 y 1/629), Alzira (aire: 2/1.987 y 0/966), Sagunto (aire: 1/544 y 0/300), Paterna (aire: 0/498 y 0/130), Benifaió/Benifayó, Castellón (boletín: /boletin-electrico-castellon/ y /boletin-electrico-catellon-de-la-plana/), Alcàsser (/empresa/reformas-alcasser/ y /empresa/reformas-alcacer/), cambiar termo (/cambiar-termo-electrico-por-otro/ y /…-valencia/), termo con instalación incluida (/termo-electrico-instalacion-incluida/ y /…-valencia/), termos por litros (4 URL /instalacion/termo-electrico-NN-litros-valencia/ y 4 URL /termo-electrico-NN-litros/).

Lectura: el patrón más claro es **aire acondicionado en Valencia: 13 URL candidatas, 38.470 impresiones y 12 clics, con posición media de 62,9**. Los marítimos (6 URL, 71.737 impresiones, 19 clics) y los pintores (7 URL, 16.802 impresiones, 3 clics) siguen el mismo patrón. En la migración **no se fusiona nada** (CLAUDE.md: «Repetido: se deja»). Para confirmarlo después hace falta la tabla consulta × página (API de Search Console o exportación masiva). Con ella se aplica la regla: consulta con ≥ 50 impresiones y 2 o más URL con ≥ 20 % de los clics cada una (o de las impresiones si hay < 10 clics).

## 7. Demanda sin página (o sin página que use esas palabras)

Método: consultas del top 1.000 con ≥ 100 impresiones en las que ninguna URL contiene todas sus palabras clave (476 consultas, 211.648 impresiones; lista completa en `a3_huecos.json`). Después se agruparon a mano por tema. «URL que ya lo nombran» es una búsqueda en las URL: **no se ha mirado el texto de las páginas**.

**Sin página propia:**

| Tema | Consultas | Impr. | Clics | Mejor pos. | Pos. pond. | Ejemplos |
|---|---:|---:|---:|---:|---:|---|
| **Reparación de termo eléctrico** (por pueblo) | 8 | 2.449 | 0 | 23,2 | 48,6 | reparación de termo eléctrico en algemesí (364, 24,65), …en carlet (354, 58,57), …en alzira (351, 23,2), …en carcaixent (341, 28,71). Ya hay página de termo de cada pueblo: falta la palabra o la sección de reparación (sin comprobar) |
| **Reparación / mantenimiento de aire acondicionado** | 31 | 11.333 | 9 | 1 | 71,5 | mantenimiento aire acondicionado valencia (1.397, 84,02), reparaciones aire acondicionado valencia (713, 82,22), reparacion de aire acondicionado (609, 69,93). Existe /servicio-tecnico/de-aire-acondicionado-valencia/ (9.764 impr., pos. 84,56): hay página, pero muy débil |
| **Contenedor de poda / residuos / basura** | 12 | 3.655 | 6 | 7,13 | 62,4 | precio alquiler contenedor poda (434, 38,68), alquiler contenedor residuos (430, 44,1), precio alquiler contenedor poda valencia (107, **7,13**, 4 clics) |
| Certificado eléctrico (la palabra «certificado»; por ciudad) | 16 | 5.125 | 0 | 31,19 | 56,8 | certificados electricos castellon (701), …alicante (408), certificado instalacion electrica malaga (356). Hay páginas de «boletín» de esas ciudades; casi todo es de fuera de Valencia |
| Casas modulares | 16 | 3.424 | 12 | 23,5 | 79,0 | casas modulares alicante (563), casas modulares valencia (367; 1 clic) |
| Climatización (la palabra) | 7 | 2.599 | 0 | 59,03 | 78,2 | climatizacion en valencia (590), instalador climatizacion (415), climatizacion elche (412) |
| Techos de escayola / pladur | 4 | 2.170 | 0 | 58,63 | 65,9 | techos escayola valencia (1.385, 61,55). Hay /escayolistas-valencia/ y /pladur-valencia/ |
| Recogida de escombros a domicilio / sacos con recogida | 4 | 1.865 | 0 | 72,42 | 80,5 | recogida de escombros a domicilio (714), sacos de escombros con recogida (604). Hay /recogida-escombros/ y /sacos-escombros/ |
| Contenedores para reformas | 4 | 1.881 | 0 | 38,7 | 64,1 | alquiler contenedor reformas (437, 38,7), contenedores para reformas (701, 89,79) |
| Reforma / reparación de piscinas | 5 | 1.427 | 0 | 78,28 | 81,4 | reformas de piscinas (483), reparacion de piscinas valencia (236). Hay /reformas/de-piscina-valencia/ (2.598 impr., pos. 79,92) |
| Baja tensión | 5 | 1.121 | 0 | 38,15 | 58,1 | baja tension valencia (180, 66,53) |
| Calefacción | 2 | 530 | 0 | 54,99 | 57,1 | instalación de calefacción en alginet (324), …en carlet (206) |
| Instalación de calentador | 1 | 409 | 0 | 81,46 | 81,5 | instalación de calentador valencia (409). La página nueva /calentador-de-gas-valencia/ (04-12-2026) ya apunta aquí |
| Contenedores grandes / industriales | 5 | 5.764 | 1 | 55,72 | 77,1 | casi todo en Madrid y Tarragona: fuera de zona |

**Con página, pero con otras palabras** (aquí no falta una página, falta vocabulario): electricista urgente / a domicilio (7 consultas, 3.827 impresiones, 4 clics; existe /electricista/emergencia-valencia/), quitar gotelé valencia (724, pos. 52,31; existe /alisar-gotele-valencia/), tienda de piscinas cerca de mi (806 en 3 consultas; existe /tienda-piscinas-valencia/).

Lectura: los huecos que encajan con los servicios de la zona son **reparación de termo** (2.449 impresiones, ya en las posiciones 23–29 en tres pueblos), **reparación y mantenimiento de aire acondicionado** (11.333 impresiones) y **contenedor de poda o residuos verdes** (3.655 impresiones; una consulta ya en la posición 7,13 con un 3,74 % de CTR). Antes de crear o ampliar nada hay que confirmar con Yama que esos servicios se ofrecen (regla «nada inventado»).

## Otros datos

- **Apariciones**: «Fragmentos de productos», con 8.078 impresiones, 11 clics y posición 71,92. Viene de los datos de producto de las páginas de tienda de WordPress (hipótesis: /tienda/…, /comprar/…). Si la web nueva no lleva datos de producto, esta aparición desaparecerá. El efecto es mínimo (11 clics en 16 meses).
- **Imágenes en búsqueda web**: 24 URL de /wp-content/uploads/ tienen 44 impresiones y 1 clic. Para que no se pierdan, las rutas deben seguir respondiendo o redirigir (la Fase 2 ya lo comprueba con «24 fotos de Google»).
- **Marca**: «valencia servicios» (20 impresiones, 6 clics, posición 1,1) y «servicios valencia» (77 impresiones, 6 clics, posición 9,27). La marca casi no se busca.

## Supuestos (no son datos)

- Que las consultas «aire acondicionado», «aires acondicionados», «aire acondicionado inverter» y «colocación…» vengan de Argentina: se deduce de las palabras y de que la única página de aire en el top 10 es la de Santa Fe. Search Console no da la consulta por país en esta exportación.
- Que las impresiones del ordenador en posiciones > 50 sean sobre todo rastreadores o páginas profundas: es compatible con los datos, no está demostrado.
- Las fechas de la core update de diciembre de 2025 (11–29-12-2025) son de memoria, y las de marzo de 2026 no se han comprobado. Las de mayo de 2026 y del spam update de septiembre de 2026 vienen de status.search.google.com. Ver status.search.google.com antes de citarlas fuera de este informe.
- Que los clics de Argentina solo sirvan para AdSense, y que las páginas de otras ciudades no lleguen a ser clientes, se deduce del contexto del negocio, no de los datos.
- La asignación de grupos y de «página probable» se hace por el texto de la URL. Hay casos dudosos (p. ej., /pintar-coches/ va a pintores y /reformas-electricas/ a electricistas).

## Qué no se ha podido comprobar y qué datos lo resolverían

- **Canibalización real y página exacta de cada consulta**: tabla consulta × página (API de Search Console o exportación masiva a BigQuery).
- **Qué páginas perdieron los clics** en diciembre de 2025, abril de 2026 y agosto de 2026: exportación de páginas de dos periodos iguales (p. ej., ago–nov de 2025 frente a ago–nov de 2026; o 28 días antes y después de cada escalón).
- **Ordenador frente a móvil por fecha y por posición**: exportación del gráfico filtrada por dispositivo.
- **Consultas por país**: exportación de consultas filtrada por país = España.
- **Resultados de Google** para «aire acondicionado» y «instalación y mantenimiento de aires acondicionado»: mirarlos a mano.
