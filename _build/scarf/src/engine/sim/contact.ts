// The warp threads form overlapping capsule chains. The diameter covers both
// face relief and the gaps between the seven threads across the width.
export const SEPARATION = 0.228;

function segmentContact(
  x: Float32Array,
  old: Float32Array,
  i: number,
  j: number,
  stride: number,
  gap: number,
  friction: number,
) {
  const a = i + stride,
    b = j + stride;
  const dx = x[i] - x[j],
    dy = x[i + 1] - x[j + 1],
    dz = x[i + 2] - x[j + 2];
  const ux = x[a] - x[i],
    uy = x[a + 1] - x[i + 1],
    uz = x[a + 2] - x[i + 2];
  const vx = x[b] - x[j],
    vy = x[b + 1] - x[j + 1],
    vz = x[b + 2] - x[j + 2];
  // Reject disjoint segment bounds before solving the closest-points system.
  if (
    Math.abs(2 * dx + ux - vx) > 2 * gap + Math.abs(ux) + Math.abs(vx) ||
    Math.abs(2 * dy + uy - vy) > 2 * gap + Math.abs(uy) + Math.abs(vy) ||
    Math.abs(2 * dz + uz - vz) > 2 * gap + Math.abs(uz) + Math.abs(vz)
  )
    return;
  const uu = ux * ux + uy * uy + uz * uz + 1e-12,
    vv = vx * vx + vy * vy + vz * vz + 1e-12;
  const uv = ux * vx + uy * vy + uz * vz,
    du = dx * ux + dy * uy + dz * uz,
    dv = dx * vx + dy * vy + dz * vz;
  const det = uu * vv - uv * uv;
  let s = det > 1e-12 ? Math.min(1, Math.max(0, (uv * dv - vv * du) / det)) : 0;
  let t = (dv + uv * s) / vv;
  if (t < 0 || t > 1) {
    t = t < 0 ? 0 : 1;
    s = Math.min(1, Math.max(0, (uv * t - du) / uu));
  }
  let nx = dx + ux * s - vx * t,
    ny = dy + uy * s - vy * t,
    nz = dz + uz * s - vz * t;
  const d2 = nx * nx + ny * ny + nz * nz;
  if (d2 >= gap * gap) return;
  // Preserve which side the *same material points* approached from.
  // Reversing the normal on a crossing would push the layers through.
  const p = 1 - s,
    q = 1 - t;
  const ox = old[i] * p + old[a] * s - old[j] * q - old[b] * t;
  const oy = old[i + 1] * p + old[a + 1] * s - old[j + 1] * q - old[b + 1] * t;
  const oz = old[i + 2] * p + old[a + 2] * s - old[j + 2] * q - old[b + 2] * t;
  let dist = Math.sqrt(d2);
  if (nx * ox + ny * oy + nz * oz <= 0 || dist < 1e-8) {
    const norm = Math.hypot(ox, oy, oz);
    if (norm < 1e-8) {
      // A newly initialized exact coincidence has no temporal normal.
      // Use the two edge directions or a perpendicular for parallel edges.
      nx = uy * vz - uz * vy;
      ny = uz * vx - ux * vz;
      nz = ux * vy - uy * vx;
      if (nx * nx + ny * ny + nz * nz < 1e-16) {
        if (Math.abs(ux) > Math.abs(uz)) {
          nx = -uy;
          ny = ux;
          nz = 0;
        } else {
          nx = 0;
          ny = -uz;
          nz = uy;
        }
      }
      const n = Math.hypot(nx, ny, nz);
      if (n === 0) nx = 1;
      else {
        nx /= n;
        ny /= n;
        nz /= n;
      }
      dist = 0;
    } else {
      const signed = (nx * ox + ny * oy + nz * oz) / norm;
      nx = ox / norm;
      ny = oy / norm;
      nz = oz / norm;
      dist = signed;
    }
  } else {
    nx /= dist;
    ny /= dist;
    nz /= dist;
  }
  const penetration = gap - dist;
  const scale = penetration / (p * p + s * s + q * q + t * t);
  nx *= scale;
  ny *= scale;
  nz *= scale;
  if (friction > 0 && penetration > 1e-9) {
    // Coulomb friction on the two material points. Cancel the relative
    // tangential motion up to the limit set by their normal load.
    const normal = (nx * ox + ny * oy + nz * oz) / (scale * scale);
    const tx = ox - normal * nx,
      ty = oy - normal * ny,
      tz = oz - normal * nz;
    const slip = Math.hypot(tx, ty, tz);
    const k =
      slip < friction * penetration ? scale / penetration : (0.75 * friction * scale) / slip;
    nx += tx * k;
    ny += ty * k;
    nz += tz * k;
  }
  x[i] += p * nx;
  x[i + 1] += p * ny;
  x[i + 2] += p * nz;
  x[a] += s * nx;
  x[a + 1] += s * ny;
  x[a + 2] += s * nz;
  x[j] -= q * nx;
  x[j + 1] -= q * ny;
  x[j + 2] -= q * nz;
  x[b] -= t * nx;
  x[b + 1] -= t * ny;
  x[b + 2] -= t * nz;
}

export class LayerContacts {
  private bounds: Float32Array;
  private stride: number;
  readonly separation: number;
  private readonly fine: boolean;
  constructor(rows: number, cols: number, folded = false, skinny = false) {
    this.fine = folded || skinny;
    this.separation = skinny ? 0.104 : folded ? 0.156 : SEPARATION;
    this.bounds = new Float32Array((rows - 1) * 6);
    this.stride = cols * 3;
  }
  project(x: Float32Array, old: Float32Array, friction = 0) {
    const r = this.stride,
      b = this.bounds;
    // Bound free travel to less than half the layer separation. In
    // particular a fast guide cannot put a thread all the way through
    // another between narrow phase tests, even at coincident endpoints.
    const limit = Math.min(this.separation * 0.47, this.fine ? 0.06 : 0.078);
    for (let i = 0; i < x.length; i += 3) {
      const dx = x[i] - old[i],
        dy = x[i + 1] - old[i + 1],
        dz = x[i + 2] - old[i + 2];
      const d2 = dx * dx + dy * dy + dz * dz;
      if (d2 > limit * limit) {
        const f = limit / Math.sqrt(d2);
        x[i] = old[i] + dx * f;
        x[i + 1] = old[i + 1] + dy * f;
        x[i + 2] = old[i + 2] + dz * f;
      }
    }
    // One bounding box per pair of rows. A folded strip need not be
    // centered at its middle particle, so include every edge in its bounds.
    for (let i = 0, k = 0; i < b.length; i += 6, k += r) {
      let x0 = Infinity,
        y0 = Infinity,
        z0 = Infinity,
        x1 = -Infinity,
        y1 = -Infinity,
        z1 = -Infinity;
      for (let j = k; j < k + r * 2; j += 3) {
        x0 = Math.min(x0, x[j]);
        x1 = Math.max(x1, x[j]);
        y0 = Math.min(y0, x[j + 1]);
        y1 = Math.max(y1, x[j + 1]);
        z0 = Math.min(z0, x[j + 2]);
        z1 = Math.max(z1, x[j + 2]);
      }
      b[i] = x0;
      b[i + 1] = y0;
      b[i + 2] = z0;
      b[i + 3] = x1;
      b[i + 4] = y1;
      b[i + 5] = z1;
    }
    for (let i = 0, a = 0; i < b.length; i += 6, a += r) {
      for (let j = i, c = a; j < b.length; j += 6, c += r) {
        if (
          b[i] > b[j + 3] + this.separation ||
          b[i + 3] + this.separation < b[j] ||
          b[i + 1] > b[j + 4] + this.separation ||
          b[i + 4] + this.separation < b[j + 1] ||
          b[i + 2] > b[j + 5] + this.separation ||
          b[i + 5] + this.separation < b[j + 2]
        )
          continue;
        const local = j - i <= 18;
        // Allow tight turns in narrow silk and the tapered corners of a square.
        const tip = Math.min(i, b.length - 6 - j) / 6;
        const gap = local
          ? this.fine
            ? Math.min(0.09, 0.012 + 0.025 * tip, this.separation * 0.6)
            : 0.16
          : this.separation;
        for (let u = 0; u < r; u += 3)
          for (let v = i === j ? u + 9 : 0; v < r; v += 3) {
            if (local && Math.abs(u - v) < 9) continue;
            segmentContact(x, old, a + u, c + v, r, gap, local ? 0 : friction);
          }
      }
    }
  }
}
