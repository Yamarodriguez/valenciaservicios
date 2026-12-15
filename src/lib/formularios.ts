// Fase 5: los formularios de Contact Form 7 copiados de la web viva envían con Netlify Forms.
// Se conserva su marcado (mismo aspecto y campos) y solo se cambia lo necesario:
// - <form name="…"> con el nombre de su Contact Form 7 (src/data/formularios.json, por el id
//   del campo oculto _wpcf7), data-netlify y campo trampa contra el spam (netlify-honeypot);
//   sin JavaScript va a /gracias/ (noindex).
// - Fuera los campos ocultos de WordPress (_wpcf7…); dentro form-name y la página de envío.
// - Los obligatorios llevan «required» para el navegador sin JavaScript; con JavaScript,
//   public/diseno/web.js valida y envía sin salir de la página, con los avisos de Contact Form 7.
// Vale también para el formulario pegado a mano en el texto de /electricista-valencia/promocion-interruptores/
// (sin la caja de Contact Form 7): se le añade la caja del aviso de enviado.
import datos from '../data/formularios.json';

const formularios = datos.formularios as Record<string, { nombre: string }>;

export function formularioNetlify(html: string): string {
  if (!/<form\b/i.test(html)) return html;
  return html.replace(/<form\b[^>]*>([\s\S]*?)<\/form>/gi, (todo, cuerpo: string) => {
    const id = (cuerpo.match(/name="_wpcf7" value="(\d+)"/) || [])[1];
    if (!id) return todo;
    const f = formularios[id];
    if (!f) throw new Error(`Formulario de Contact Form 7 sin nombre en src/data/formularios.json: ${id}`);
    const ocultos = `<input type="hidden" name="form-name" value="${f.nombre}" /><input type="hidden" name="pagina" value="" data-pagina /><p class="campo-trampa" hidden aria-hidden="true"><input name="campo-trampa" tabindex="-1" autocomplete="off" /></p>`;
    let dentro = /<fieldset class="hidden-fields-container">/i.test(cuerpo)
      ? cuerpo.replace(/<fieldset class="hidden-fields-container">[\s\S]*?<\/fieldset>/i, ocultos)
      : ocultos + cuerpo.replace(/<input type="hidden" name="_wpcf7[^"]*"[^>]*>(\s*<br \/>)?/gi, '');
    dentro = dentro
      .replace(/<input\b([^>]*class="[^"]*wpcf7-validates-as-required[^"]*"[^>]*?)\s*\/?>/gi, '<input$1 required />')
      .replace(/<textarea\b([^>]*class="[^"]*wpcf7-validates-as-required[^"]*"[^>]*)>/gi, '<textarea$1 required>')
      .replace(/(<span class="wpcf7-form-control wpcf7-acceptance[\s\S]*?<input type="checkbox"[^>]*?)\s*\/?>/i, '$1 required />');
    if (!dentro.includes('wpcf7-response-output')) dentro += '<div class="wpcf7-response-output" aria-hidden="true"></div>';
    if (/name="_wpcf7/.test(dentro)) throw new Error(`Formulario ${id} con campos ocultos de WordPress: revisar formularioNetlify`);
    return `<form name="${f.nombre}" method="post" action="/gracias/" class="wpcf7-form init" aria-label="Formulario de contacto" data-status="init" data-netlify="true" netlify-honeypot="campo-trampa" data-formulario>${dentro}</form>`;
  });
}
