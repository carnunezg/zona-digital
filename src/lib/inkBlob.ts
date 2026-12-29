/**
 * Mancha de tinta aleatoria en SVG (data URL) para la transición de tema.
 * El dibujo ocupa una caja de 200 x 200 con centro en (100, 100); el borde nunca entra
 * más allá del radio MIN_R, así se puede calcular cuánto agrandarla para cubrir la pantalla.
 */
export const BLOB_BOX = 200;
export const MIN_R = 62;

const rand = (a: number, b: number) => a + Math.random() * (b - a);

export function inkBlob() {
  // Contorno: puntos alrededor del centro con radios irregulares, unidos con curvas suaves
  const n = 26;
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 + rand(-0.08, 0.08);
    const r = i % 2 ? rand(MIN_R + 2, 80) : rand(76, 94);
    return [100 + Math.cos(a) * r, 100 + Math.sin(a) * r];
  });
  const p = (i: number) => pts[(i + n) % n];
  let d = `M${p(0)[0].toFixed(1)} ${p(0)[1].toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const [p0, p1, p2, p3] = [p(i - 1), p(i), p(i + 1), p(i + 2)];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  // Gotitas sueltas alrededor del borde
  const drops = Array.from({ length: 14 }, () => {
    const a = rand(0, Math.PI * 2);
    const r = rand(84, 99);
    return `<circle cx="${(100 + Math.cos(a) * r).toFixed(1)}" cy="${(100 + Math.sin(a) * r).toFixed(1)}" r="${rand(1.2, 4).toFixed(1)}"/>`;
  }).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${BLOB_BOX} ${BLOB_BOX}"><path d="${d}Z"/>${drops}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}
