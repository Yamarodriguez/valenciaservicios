# Calentador y termo de gas en Valencia: página nueva (04-12-2026)

Pedido por Yama: «crear una página de termo de gas igual a termo eléctrico pero de gas, misma estructura y seoptimizada y aeo».
Estado: **commit 110f7c6 en main, publicada en netlify.app (noindex)**. Dirección: /calentador-de-gas-valencia/.

## Lo que dijo Yama (04-12-2026)

- Sois instaladores de gas autorizados: instaláis y reparáis calentadores de gas.
- Cambiáis calentadores de gas por termos eléctricos.
- Instaláis en el mismo día.
- Marcas: Junkers/Bosch, Cointra y Ariston/Fleck.
- Precios: «analízalo tú en otras webs y hazlo».
- Nombre: «Calentador y termo de gas».

## Por qué «calentador y termo de gas»

En las búsquedas manda «calentador de gas». «Termo de gas» casi no tiene páginas propias, y las que lo usan hablan en realidad de calentadores, que no tienen depósito. Por eso la página lleva las dos palabras en el título, el H1 y la dirección, y explica la diferencia.

## Qué tiene la página

1. **Arriba:** H1 «Calentador y termo de gas en Valencia: instalación, cambio y reparación», botones y un dibujo de un calentador (no hay fotos de gas en la web).
2. **Sellos:** instaladores autorizados, mismo día, 24 h, presupuesto gratis.
3. **Lo esencial en 30 segundos:** resumen corto, pensado para los buscadores con IA (AEO).
4. **17 H2 más:**
   - termo o calentador;
   - precio con instalación;
   - qué incluye;
   - qué litros (11, 14 o 17);
   - estanco o atmosférico: la norma;
   - gas natural, butano o propano;
   - quién puede instalarlo;
   - paso a paso;
   - revisiones obligatorias;
   - averías;
   - qué hacer si huele a gas;
   - cuánto dura;
   - gas, termo eléctrico o aerotermia;
   - marcas;
   - servicios (4 tarjetas);
   - 9 preguntas frecuentes;
   - presupuesto.
5. **Para Google:** título y descripción propios, preguntas frecuentes (FAQPage) y el servicio (Service), las migas y la empresa. Sale en el mapa del sitio y en llms.txt.
6. **Cada apartado dice su fuente:** BOE (RITE y reglamento de gas), Reglamento europeo de bajo NOx, Repsol, OCU, Endesa, Junkers, Cronoshare, Habitissimo y Climelectric.

## Precios

Yama pidió sacarlos de otras webs, así que son **precios de mercado en Valencia con su fuente**, no una tarifa cerrada. La página lo dice: el precio final se da gratis después de ver la casa.

- Con instalación, con IVA (Climelectric):
  - 11 l: 650–799 €;
  - 12–14 l: 750–850 €;
  - 15–17 l: 950–1.175 €.
- Solo el aparato (Cronoshare): 200–380, 300–550 y 450–750 €.
- Extras (Cronoshare):
  - mano de obra para cambiar uno por otro: 100–180 €;
  - salida de humos nueva: 250–600 €;
  - cambio de sitio: 650–1.150 €;
  - certificado: 60–150 €;
  - acometida: 700–1.200 €.

Cuando quieras poner vuestros precios, se cambian en src/data/gas.json.

## Lo que no se ha puesto, por no tener fuente

- Garantía de vuestros calentadores o de la instalación de gas.
- Que se vendan «termos de gas» con depósito para viviendas.
- Distancias de la salida de humos según la norma UNE, que es de pago.

## Para llegar a la página

Se enlaza desde el apartado «Termo eléctrico o calentador de gas» de la guía, que sale en las 80 páginas de termo. La página aún no está en el menú.

## Archivos

- src/data/gas.json: textos, precios, preguntas y fuentes.
- src/components/Gas.astro.
- src/content/nuevas/calentador-de-gas-valencia.json: la página.
- public/diseno/termo.css (al final).
- src/data/seo-aprobado.json.
- El enlace en src/components/TermoGuia.astro.
- scripts/visual.mjs: ya mira esta página.

Comprobaciones: todo, todo:visual y auditar a 0.
