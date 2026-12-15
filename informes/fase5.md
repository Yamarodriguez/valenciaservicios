# Fase 5 — Formulario (09-12-2026)

## Decisiones (Yama, 09-12-2026: «Sí, todas»)
1. Los avisos llegan al **Hotmail de Yama**, el de los 8 formularios en WordPress (no se escribe en git: el
   repositorio es público). El correo de
   @valenciaservicios.com no recibe nada mientras falten los registros de correo en Netlify
   (comprobado el 09-12-2026: sin MX). El aviso lo manda Netlify, así que al Hotmail llega igual.
   Cuando el correo del dominio funcione, se puede añadir administracion@.
2. Los formularios se quedan **como estaban** (mismos campos y aspecto), cada uno con el nombre de su Contact Form 7.
3. «casas contenedores descargar pdf» solo avisa, como los demás; Yama manda el PDF al contestar.
4. Lo activa Yama en Netlify: «Form detection» antes de publicar y el aviso por correo («Any form») después.
5. Envío de prueba real con permiso de Yama.

## Qué se ha hecho
- `src/lib/formularios.ts` cambia cada formulario copiado de la web viva: nombre de su Contact Form 7
  (`src/data/formularios.json`, por el id del campo oculto `_wpcf7`), Netlify Forms, campo trampa contra
  el spam, la página desde la que se envía y `required` en los obligatorios. Sin JavaScript va a `/gracias/`.
- Lo usan `src/components/elementor/Widget.astro` (44 páginas) y `src/pages/[...slug].astro` (el formulario
  pegado a mano en el texto de /electricista-valencia/promocion-interruptores/).
- `public/diseno/web.js`: valida y envía sin salir de la página, con los mismos avisos de Contact Form 7.
  `public/diseno/base.css`: colores de los avisos (enviado, error, falta un campo).
- `src/pages/gracias.astro`: «Mensaje enviado», con noindex y fuera del mapa del sitio.

## Formularios que recibirá Netlify (45 en 45 páginas)
| Nombre en Netlify | Contact Form 7 | Páginas |
|---|---|---|
| contenedores-maritimos | Contenedores maritimos | 19 |
| casas-contenedores-descargar-pdf | casas contendores descargar pdf | 13 |
| argentina-casas-prefabricadas | Argentina-casas-prefabricadas | 5 |
| cupon | cupon | 4 |
| formulario-de-contacto-1 | Formulario de contacto 1 | 2 (/contacto/ y /trabaja-con-nosotros/) |
| formularooooo | FORMULAROOOOO | 2 |
«presupuesto» y «casas contendores llamar» no salen en ninguna página de la web.

## Comprobado en local
- `npm run todo` a 0. Ningún formulario queda sin convertir (0 con `data-pendiente`).
- En el navegador (/contacto/ y /electricista-valencia/promocion-interruptores/, ordenador y móvil):
  avisos de campo obligatorio, aviso de aceptar la privacidad y «Gracias por tu mensaje» al enviar; los datos
  van con el nombre del formulario y la página. El envío de verdad solo se puede probar ya publicado.

## Estado (15-12-2026)
Commit a87742a en main, **publicado en valenciaservicios.com**. Yama dijo que ya había activado «Form detection», y se nota en la
web: Netlify ha procesado los formularios (mirado en 3 páginas: les ha quitado `data-netlify`, cosa que solo hace al reconocerlos).
Falta: Yama pone el aviso por correo (Forms → Form notifications → Any form) → envío de prueba real, con su permiso.
