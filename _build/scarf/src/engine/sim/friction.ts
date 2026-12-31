// A cinched fold has a finite contact patch. The hard capsule constraint
// handles penetration. Here compressed fibres can resist lateral motion
// until they slip. All corrections are relative and equal and opposite.
export class StaticFriction {
  private readonly pairs: number[] = [];
  private readonly radius: number;

  constructor(x: Float32Array, cols: number, gap: number) {
    const stride = cols * 3,
      rows = x.length / stride;
    // Allow for the surface relief on the coarse simulation lattice. Only
    // build a patch around a pair of rows pressed together at release.
    const touching = (gap + 0.009) ** 2;
    this.radius = gap + 0.061;
    const pressed = new Uint8Array(rows * rows);
    for (let i = 0; i < x.length; i += 3) {
      const a = Math.floor(i / stride);
      for (let j = (a + 4) * stride; j < x.length; j += 3) {
        const b = Math.floor(j / stride);
        const d2 = (x[i] - x[j]) ** 2 + (x[i + 1] - x[j + 1]) ** 2 + (x[i + 2] - x[j + 2]) ** 2;
        if (d2 >= touching) continue;
        // Include both cells incident on each sample of the surface.
        for (let u = Math.max(a - 1, 0); u <= a + 1; u++)
          for (let v = b - 1; v <= Math.min(b + 1, rows - 1); v++) pressed[u * rows + v] = 1;
      }
    }

    for (let i = 0; i < x.length; i += 3) {
      const row = Math.floor(i / stride);
      for (let j = (row + 4) * stride; j < x.length; j += 3) {
        if (!pressed[row * rows + Math.floor(j / stride)]) continue;
        const dx = x[i] - x[j],
          dy = x[i + 1] - x[j + 1],
          dz = x[i + 2] - x[j + 2];
        if (dx * dx + dy * dy + dz * dz < this.radius * this.radius)
          this.pairs.push(i, j, dx, dy, dz);
      }
    }
  }

  project(x: Float32Array) {
    const p = this.pairs;
    for (let i = 0; i < p.length; i += 5) {
      const a = p[i],
        b = p[i + 1];
      if (a < 0) continue;
      const dx = x[a] - x[b],
        dy = x[a + 1] - x[b + 1],
        dz = x[a + 2] - x[b + 2];
      const d = Math.sqrt(dx * dx + dy * dy + dz * dz);
      if (d >= this.radius || d < 1e-7) {
        // Once separated, this pair cannot pull the layers back together.
        p[i] = -1;
        continue;
      }
      // Project the stored offset onto the current tangent plane. The
      // normal component is free to change as the layers separate.
      const along = (dx * p[i + 2] + dy * p[i + 3] + dz * p[i + 4]) / (d * d);
      const tx = p[i + 2] - dx * along,
        ty = p[i + 3] - dy * along,
        tz = p[i + 4] - dz * along;
      const shear = Math.sqrt(tx * tx + ty * ty + tz * tz);
      const limit = (this.radius - d) * 0.9;
      const f = shear > limit ? limit / shear : 1;
      if (f < 1) {
        // Slip beyond the limit must not accumulate as elastic energy.
        p[i + 2] = dx + tx * f;
        p[i + 3] = dy + ty * f;
        p[i + 4] = dz + tz * f;
      }
      const w = f * 0.25;
      x[a] += tx * w;
      x[b] -= tx * w;
      x[a + 1] += ty * w;
      x[b + 1] -= ty * w;
      x[a + 2] += tz * w;
      x[b + 2] -= tz * w;
    }
  }
}
