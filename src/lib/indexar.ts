// Páginas que no deben salir en Google aunque existan (cambios-aprobados.json →
// paginas_sin_indexar; en esta web, ninguna: formulario, punto 15, «se quedan»).
// Llevan noindex y no van al sitemap.
import cambios from '../data/cambios-aprobados.json';
import site from '../data/site.json';

export const sinIndexar = new Set<string>(cambios.paginas_sin_indexar?.paginas ?? []);

// Interruptor de Google (site.json → indexar, apagado hasta la Fase 7). La auditoría de la
// Fase 4 (npm run auditar) compila aparte, en dist-auditoria/, una copia con él encendido:
// se enciende solo para esa compilación con AUDITORIA_INDEXAR=1, sin tocar site.json.
export const indexarSitio: boolean = site.indexar || process.env.AUDITORIA_INDEXAR === '1';
