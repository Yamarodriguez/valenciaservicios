// Qué fichero de /img/ usar para una foto. En la Fase 1 se bajaron las fotos que pinta la
// web viva: a veces el original (foto.jpg) y a veces solo un tamaño recortado de WordPress
// (foto-150x150.jpg, foto-1024x576.jpg). Se usa:
// 1) el fichero pedido, si está; 2) el original sin el sufijo de tamaño; 3) el tamaño
// recortado más grande que haya. Si no hay ninguno (foto rota ya en la web viva), nada.
import medidas from '../data/imagenes.json';

export const M = medidas as Record<string, { w: number; h: number; ws: number[] }>;
const SUFIJO = /-\d+x\d+(?=\.\w+$)/;
const recortes = new Map<string, string[]>();
for (const k of Object.keys(M)) {
  if (!SUFIJO.test(k)) continue;
  const base = k.replace(SUFIJO, '');
  recortes.set(base, [...(recortes.get(base) ?? []), k]);
}

export function fotoDisponible(src = ''): string | undefined {
  if (M[src]) return src;
  const original = src.replace(SUFIJO, '');
  if (M[original]) return original;
  const opciones = recortes.get(original);
  return opciones?.sort((a, b) => M[b].w - M[a].w)[0];
}
