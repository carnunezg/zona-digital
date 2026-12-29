/**
 * Mancha de tinta para la transición de tema, como trazos de clip-path (vectoriales:
 * sin imagen que decodificar ni texturas gigantes, que es lo que causaba parpadeo).
 *
 * Todos los cuadros tienen los mismos comandos, así el navegador interpola entre ellos:
 * la mancha crece desde (x, y) y su borde cambia de forma mientras se expande.
 */
const N = 24; // puntos del contorno
const DROPS = 12; // gotitas alrededor
const MIN_R = 0.72; // el borde nunca entra más que esto (radio 1 = tamaño nominal)

const rand = (a: number, b: number) => a + Math.random() * (b - a);

type Shape = { radii: number[]; angles: number[]; drops: [number, number, number][] };

function randomShape(): Shape {
  return {
    angles: Array.from({ length: N }, (_, i) => (i / N) * Math.PI * 2 + rand(-0.07, 0.07)),
    radii: Array.from({ length: N }, (_, i) => (i % 2 ? rand(MIN_R, 0.88) : rand(0.86, 1.04))),
    // ángulo, distancia, tamaño
    drops: Array.from({ length: DROPS }, () => [rand(0, Math.PI * 2), rand(1.02, 1.16), rand(0.008, 0.03)]),
  };
}

const f = (n: number) => n.toFixed(1);

function toPath(s: Shape, x: number, y: number, size: number) {
  const pts = s.angles.map((a, i) => [x + Math.cos(a) * s.radii[i] * size, y + Math.sin(a) * s.radii[i] * size]);
  const p = (i: number) => pts[(i + N) % N];
  let d = `M${f(p(0)[0])} ${f(p(0)[1])}`;
  for (let i = 0; i < N; i++) {
    const [p0, p1, p2, p3] = [p(i - 1), p(i), p(i + 1), p(i + 2)];
    d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
  }
  d += "Z";
  for (const [a, dist, r] of s.drops) {
    const rr = Math.max(r * size, 0.01);
    const cx = x + Math.cos(a) * dist * size;
    const cy = y + Math.sin(a) * dist * size;
    d += `M${f(cx - rr)} ${f(cy)}A${f(rr)} ${f(rr)} 0 1 0 ${f(cx + rr)} ${f(cy)}A${f(rr)} ${f(rr)} 0 1 0 ${f(cx - rr)} ${f(cy)}Z`;
  }
  return `path("${d}")`;
}

/** Cuadros de clip-path para una mancha que nace en (x, y) y cubre un círculo de `radius`. */
export function inkFrames(x: number, y: number, radius: number) {
  const end = (radius / MIN_R) * 1.04; // el borde más hundido pasa la esquina más lejana
  const steps = [0, 0.12, 0.35, 0.65, 1];
  return steps.map((t) => toPath(randomShape(), x, y, end * t));
}
