# Lanzamiento (Fase 7, adelantada) — 07-12-2026

Cómo empezó: Yama, «no aparecen los anuncios». Al mirarlo, se vio que el 04-12-2026 (hacia las 17:38 UTC, según el
número de serie de la zona) los servidores DNS del dominio se pasaron de OVH (dns11.ovh.net, ns11.ovh.net) a Netlify
(dns1…4.p03.nsone.net). Desde entonces valenciaservicios.com servía la web nueva **con noindex, sin AdSense, sin www y sin
registros de correo**. El WordPress (37.59.203.111) y la zona de OVH seguían intactos.
Yama eligió «Lanzar la nueva ya» en vez de volver al WordPress.

## Los siete pasos

| Paso | Estado (07-12-2026) |
|---|---|
| 1. DNS de antes comparados | Hecho: origen/dns-antes.json + consulta directa a dns11.ovh.net (sin DKIM ni DMARC; aparecen 2 SRV más: _imaps y _submission) |
| 2. Interruptor, GA4 y AdSense | AdSense: commit 31b6a62. Google encendido + netlify.app → dominio: commit c12ec84. Publicado y comprobado en el dominio: sin noindex (solo la 404), robots con el mapa, netlify.app 301 a www. **Sin GA4**: no hay que copiar (GTM-PRRF4KT solo lleva el UA-146268786-1, apagado en 2023); excepción en site.json → analytics.lanzar_sin_ga4 |
| 3. Dominio | Los DNS ya estaban en Netlify **sin el correo**. Faltan los registros de abajo y poner www como dominio principal: **lo hace Yama en Netlify** (el panel está bloqueado para el navegador de Claude) |
| 4. comprobar-lanzamiento | 476 páginas del mapa bien; 14 fallos, todos de DNS (correo). Repetir cuando Yama añada los registros, y a las 2 y 24 h |
| 5. comprobar:web en el dominio | Pendiente (después del www) |
| 6. Correo de prueba | Pendiente |
| 7. Search Console y Bing | Pendiente. El hosting viejo de OVH se mantiene un mes |

**Falta la Fase 5:** 44 páginas tienen un formulario que hoy no envía nada (`data-pendiente="fase-5"`). Yama lanzó sabiéndolo.

## Registros que hay que añadir en Netlify (Domains → valenciaservicios.com → DNS settings → Add new record)

| Tipo | Nombre | Valor | Prioridad |
|---|---|---|---|
| MX | @ | mx1.mail.ovh.net | 1 |
| MX | @ | mx2.mail.ovh.net | 5 |
| MX | @ | mx3.mail.ovh.net | 100 |
| TXT | @ | v=spf1 include:mx.ovh.com ~all | |
| TXT | @ | openai-domain-verification=dv-mnIMm2BOAVvfFF8ITvk8S5QM | |
| TXT | @ | 1\|www.valenciaservicios.com | |
| CNAME | mail | ssl0.ovh.net | |
| CNAME | smtp | ssl0.ovh.net | |
| CNAME | imap | ssl0.ovh.net | |
| CNAME | pop3 | ssl0.ovh.net | |
| CNAME | autodiscover | mailconfig.ovh.net | |
| CNAME | autoconfig | mailconfig.ovh.net | |
| CNAME | ftp | valenciaservicios.com | |
| SRV | _autodiscover._tcp | mailconfig.ovh.net, puerto 443, peso 0 | 0 |

Los 3 MX son los que hacen que llegue el correo; el SPF, que lo que se envía no acabe en spam. El resto ayuda a los
programas de correo y deja la zona igual que en OVH.

**www como principal:** Domain management → en www.valenciaservicios.com, «Options» → «Set as primary domain». Así
valenciaservicios.com manda a www (como las canónicas, el mapa y lo que Google conoce), y no al revés como ahora.

Estado: commits 31b6a62 y c12ec84 en main, **publicados en valenciaservicios.com**. Los pasos de Netlify, pendientes de Yama.
