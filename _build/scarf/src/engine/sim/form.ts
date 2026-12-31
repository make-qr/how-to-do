// Horizontal cross sections of the dress form shared by contact and rendering.
// y, shoulder half-width, depth, centre z
const profile = [
  [-5, 2.05, 1.12, 0],
  [-3.3, 1.62, 0.98, 0],
  [-2.85, 1.59, 0.95, 0],
  [-2.42, 1.66, 0.99, 0],
  [-1.78, 1.87, 1.12, 0.02],
  [-1.14, 2.12, 1.19, 0.05],
  [-0.65, 2.24, 1.16, 0.04],
  [-0.28, 2.3, 1.04, 0.02],
  [0.1, 2.32, 0.85, 0],
  [0.32, 2.24, 0.72, 0],
  [0.5, 2.04, 0.68, 0],
  [0.69, 1.52, 0.65, 0],
  [0.86, 1.08, 0.64, 0],
  [1.06, 0.8, 0.64, 0],
  [1.3, 0.68, 0.63, 0],
  [1.63, 0.65, 0.62, 0],
  [2.23, 0.65, 0.62, 0],
];
export function cubic(a: number, b: number, c: number, d: number, t: number) {
  return b + 0.5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * b - a - 3 * c + d)));
}
export function section(y: number) {
  let i = 0;
  while (i < profile.length - 2 && y > profile[i + 1][0]) i++;
  const b = profile[i],
    c = profile[i + 1],
    a = profile[Math.max(0, i - 1)],
    d = profile[Math.min(i + 2, profile.length - 1)];
  const t = Math.max(0, Math.min(1, (y - b[0]) / (c[0] - b[0])));
  const at = (k: number) => cubic(a[k], b[k], c[k], d[k], t);
  return [at(1), at(2), at(3)];
}

// Shared with the shell so the front of the scarf clears the contoured chest.
export function chest(x: number, y: number) {
  return 0.132 * Math.exp(-(((y + 1.18) / 0.7) ** 2) - ((Math.abs(x) - 0.82) / 0.69) ** 2);
}

// Cache signed ellipse radii at small height intervals for the solver's inner loop.
const sections = Array.from({ length: 761 }, (_, i) => section(i / 100 - 5));
export function contact(x: Float32Array, i: number) {
  const y = x[i + 1];
  if (y > 2.57 || y < -5) return;
  const [rx, rz, z0] = sections[Math.round((Math.max(-5, y - 0.092) + 5) * 100)];
  const a = rx + 0.102,
    b = rz + 0.112 + (x[i + 2] > z0 && y < 0.3 ? chest(x[i], y) : 0),
    dx = x[i],
    dz = x[i + 2] - z0;
  const r = Math.sqrt((dx * dx) / (a * a) + (dz * dz) / (b * b));
  if (r >= 1) return;
  // Project along the surface normal, with a vertical component over the shoulders.
  const slope = y > 0.18 && y < 1.23 ? Math.min(1, Math.abs(dx) * 0.64) : 0;
  const nx = dx / (a * a),
    nz = dz / (b * b),
    n = Math.sqrt(nx * nx + nz * nz);
  if (n < 0.001) {
    x[i + 2] = z0 + b;
    return;
  }
  const push = ((1 - r) * r) / (n * n * (1 + slope * slope));
  x[i] += push * nx;
  x[i + 1] += push * slope * n;
  x[i + 2] += push * nz;
}
