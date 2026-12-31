import { StaticFriction } from "./friction";
import { LayerContacts } from "./contact";
import type { Path, StyleDef } from "../styles/types";
import { contact, cubic } from "./form";

export const FPS = 30;
export const ROWS = 89,
  COLS = 7,
  STRIDE = ROWS * COLS * 3;
const DT = 1 / FPS / 2;
// Resolve static friction with shorter steps once the load transfers
// from the hands to the fabric.
const RELEASE_SUBSTEPS = 3;
// Grip strength across a row. A diagonal fold needs guidance along
// the exposed hem as well as along the inner fold.
const foldedGrip = [0.24, 0.08, 0.08, 0.32, 0.08, 0.08, 0.24];
const oblongGrip = [0.06, 0.22, 0.06, 0.42, 0.06, 0.22, 0.06];

// Resample a sparse spline by arc length. A guide with material rows
// already assigned keeps its indexing through twists and tight turns.
export function samplePath(path: Path, folded = false, aligned = false) {
  const points = path.map(([x, y, z, a, w]) => [x, y, z, ...a, w]);
  if (aligned && points.length !== ROWS) throw new Error("Expected one station per cloth row");
  const curve = [points[0]],
    distances = [0];
  let length = 0;
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[Math.max(i - 1, 0)],
      b = points[i],
      c = points[i + 1],
      d = points[Math.min(i + 2, points.length - 1)];
    if (aligned) {
      length += Math.hypot(c[0] - b[0], c[1] - b[1], c[2] - b[2]);
      distances.push(i + 1);
      curve.push(c);
      continue;
    }
    for (let j = 1; j <= 10; j++) {
      const q = b.map((v, k) => cubic(a[k], v, c[k], d[k], j / 10));
      const prev = curve[curve.length - 1];
      let span = Math.hypot(q[0] - prev[0], q[1] - prev[1], q[2] - prev[2]);
      if (folded) {
        // Sample along the longer hem in a turn. The centre alone misses
        // the extra distance travelled by the outer edge of the triangle.
        const half = (v: number[]) => (0.5 * v[6]) / (Math.hypot(v[3], v[4], v[5]) || 1);
        const a = half(q),
          b = half(prev);
        for (const s of [-1, 1]) {
          const delta = (j: number) => q[j] - prev[j] + s * (q[j + 3] * a - prev[j + 3] * b);
          span = Math.max(span, Math.hypot(delta(0), delta(1), delta(2)));
        }
      }
      length += span;
      distances.push(length);
      curve.push(q);
    }
  }
  const grid = new Float32Array(STRIDE);
  let k = 1;
  for (let i = 0; i < ROWS; i++) {
    const dist = aligned ? i : (length * i) / (ROWS - 1);
    while (k < curve.length - 1 && distances[k] < dist) k++;
    const t = (dist - distances[k - 1]) / (distances[k] - distances[k - 1] || 1);
    const [x, y, z, ax, ay, az, width] = curve[k - 1].map((v, j) => v * (1 - t) + curve[k][j] * t);
    const scale = width / (Math.hypot(ax, ay, az) || 1);
    for (let j = 0; j < COLS; j++) {
      const f = (j / (COLS - 1) - 0.5) * scale;
      grid.set([x + ax * f, y + ay * f, z + az * f], (i * COLS + j) * 3);
    }
  }
  return { grid, length };
}

// Distance projection for structural, shear and bending constraints.
// Both ends have equal mass. Contact constraints are unilateral.
function solve(x: Float32Array, a: number, b: number, len: number, stiffness: number) {
  const dx = x[b] - x[a],
    dy = x[b + 1] - x[a + 1],
    dz = x[b + 2] - x[a + 2];
  const d = dx * dx + dy * dy + dz * dz;
  if (d < 1e-12) return;
  const f = 0.5 * stiffness * (1 - len / Math.sqrt(d));
  x[a] += dx * f;
  x[a + 1] += dy * f;
  x[a + 2] += dz * f;
  x[b] -= dx * f;
  x[b + 1] -= dy * f;
  x[b + 2] -= dz * f;
}

export class ClothSim {
  readonly x = new Float32Array(STRIDE);
  private prev = new Float32Array(STRIDE);
  private target = new Float32Array(STRIDE);
  private keys;
  private warp: number;
  private frame = 0;
  private contacts: LayerContacts;
  private fine: boolean;
  private aligned: boolean;
  private collar?: [number, number];
  private bends: number[] = [];
  private friction?: StaticFriction;

  constructor(style: StyleDef, preview = false) {
    this.collar = style.collar;
    const folded = style.category === "Square";
    this.fine = folded || !!style.skinny;
    this.aligned = style.sampling === "rows";
    this.contacts = new LayerContacts(ROWS, COLS, folded, style.skinny);
    // Settle over the last three guides by default. For a dense sequence
    // start before the final fold so the preview preserves layer order.
    const { previewFrom } = style;
    let guides = style.guides;
    if (preview) {
      guides =
        previewFrom === undefined
          ? guides.slice(-3)
          : guides.filter(([time]) => time >= previewFrom);
    }
    this.keys = guides.map(([time, path]) => ({ time, ...samplePath(path, folded, this.aligned) }));
    const end = this.keys[this.keys.length - 1];
    this.warp = end.length / (ROWS - 1);

    const start = this.keys[0];
    this.target.set(start.grid);
    this.x.set(this.target);
    this.prev.set(this.target);
    for (let i = 0; i < 14; i++) this.integrate();
    if (preview) {
      for (let k = 0; k < this.keys.length - 1; k++) {
        // Give the narrower folded corners enough substeps to reach the
        // next pose without exceeding their smaller travel limit.
        const count = this.aligned
          ? Math.ceil((this.keys[k + 1].time - this.keys[k].time) * FPS * 2)
          : this.fine
            ? 64
            : 32;
        for (let i = 1; i <= count; i++)
          this.advance(this.keys[k].grid, this.keys[k + 1].grid, i / count);
      }
      if (this.collar) {
        this.frame = Math.round(end.time * FPS);
        while (this.frame < Math.round(style.duration * FPS)) this.step();
      } else for (let i = 0; i < 18; i++) this.integrate();
    }
  }

  private release() {
    // Once the twist is cinched, resist bending and shear over a few
    // consecutive rows of the same piece of cloth. These rest lengths
    // are invariant under motion of the whole scarf.
    const x = this.x;
    this.friction = new StaticFriction(x, COLS, this.contacts.separation);
    this.target.set(x);
    const row = COLS * 3;
    for (let i = 0; i < ROWS; i++) {
      for (let n = 2; n <= 4 && i + n < ROWS; n++) {
        for (let j = 0; j < COLS; j += 2) {
          for (const l of [j, COLS - j - 1]) {
            const a = i * row + 3 * j,
              b = (i + n) * row + 3 * l;
            this.bends.push(
              a,
              b,
              Math.hypot(x[a] - x[b], x[a + 1] - x[b + 1], x[a + 2] - x[b + 2]),
            );
          }
        }
      }
    }
  }

  step() {
    if (this.collar && this.frame >= this.keys[this.keys.length - 1].time * FPS) {
      if (!this.friction) this.release();
      for (let k = 0; k < 2 * RELEASE_SUBSTEPS; k++) this.integrate();
      this.frame++;
      return;
    }
    for (let i = 0; i < 2; i++) {
      const t = (this.frame + (i + 1) * 0.5) / FPS;
      let k = 1;
      while (k < this.keys.length - 1 && this.keys[k].time < t) k++;
      const a = this.keys[k - 1],
        b = this.keys[k];
      const u = Math.min(1, (t - a.time) / (b.time - a.time));
      this.advance(a.grid, b.grid, u);
    }
    this.frame++;
  }

  private advance(a: Float32Array, b: Float32Array, u: number) {
    // Procedural guides have already been eased along the full movement.
    const s = this.aligned ? u : u * u * (3 - 2 * u);
    for (let j = 0; j < STRIDE; j++) this.target[j] = a[j] + (b[j] - a[j]) * s;
    this.integrate();
  }

  private integrate() {
    const { x, prev, target, friction } = this;
    const dt = friction ? DT / RELEASE_SUBSTEPS : DT;
    // Allow a gathered scarf to concertina along its length while it is
    // being passed from hand to hand. Limit extension to the full length.
    let distance = 0;
    for (let i = COLS * 3 + 9; i < STRIDE; i += COLS * 3) {
      const a = i - COLS * 3;
      distance += Math.hypot(
        target[i] - target[a],
        target[i + 1] - target[a + 1],
        target[i + 2] - target[a + 2],
      );
    }
    const warp = Math.min(this.warp, Math.max(0.68 * this.warp, distance / (ROWS - 1)));
    for (let k = 0; k < STRIDE; k += 3) {
      for (let j = k; j < k + 3; j++) {
        const v = Math.max(-0.06, Math.min(0.06, (x[j] - prev[j]) * 0.78));
        prev[j] = x[j];
        x[j] += v;
      }
      x[k + 1] -= 19.6 * dt * dt;
    }
    const row = COLS * 3,
      mid = 3 * (COLS - 1);
    for (let pass = 0; pass < 3; pass++) {
      for (let i = 0; i < ROWS; i++) {
        const k = i * row;
        const width = Math.hypot(
          target[k] - target[k + mid],
          target[k + 1] - target[k + mid + 1],
          target[k + 2] - target[k + mid + 2],
        );
        const weft = Math.max(this.fine ? 0.036 : 0.45, width) / (COLS - 1),
          diagonal = Math.hypot(warp, weft);
        // Shape matching keeps a row from buckling back through itself
        // when a hand turns. Fit the weft direction to all seven particles.
        let ux = 0,
          uy = 0,
          uz = 0,
          cx = 0,
          cy = 0,
          cz = 0;
        for (let j = 0; j < COLS; j++) {
          const a = k + j * 3,
            m = j - (COLS - 1) / 2;
          ux += m * x[a];
          uy += m * x[a + 1];
          uz += m * x[a + 2];
          cx += x[a];
          cy += x[a + 1];
          cz += x[a + 2];
        }
        const length = Math.sqrt(ux * ux + uy * uy + uz * uz) || 1;
        const span =
          Math.min(weft, Math.max(weft * 0.73, length / ((COLS * (COLS * COLS - 1)) / 12))) /
          length;
        for (let j = 0; j < COLS; j++) {
          const a = k + j * 3,
            m = (j - (COLS - 1) / 2) * span;
          x[a] += 0.44 * (cx / COLS + ux * m - x[a]);
          x[a + 1] += 0.44 * (cy / COLS + uy * m - x[a + 1]);
          x[a + 2] += 0.44 * (cz / COLS + uz * m - x[a + 2]);
        }
        // After release only the collar is supported. The free fabric
        // still has warp and weft rest lengths, but no position targets.
        const supported = !friction || !this.collar || (i >= this.collar[0] && i <= this.collar[1]);
        for (let j = 0; j < COLS; j++) {
          const a = i * row + 3 * j;
          if (supported) {
            const strength = this.fine ? foldedGrip[j] : i % 4 === 0 ? oblongGrip[j] : 0.025;
            const grip = Math.min(
              strength,
              0.036 /
                (Math.abs(x[a] - target[a]) +
                  Math.abs(x[a + 1] - target[a + 1]) +
                  Math.abs(x[a + 2] - target[a + 2]) +
                  1e-8),
            );
            for (let k = a; k < a + 3; k++) x[k] += (target[k] - x[k]) * grip;
          }
          if (j > 0) solve(x, a - 3, a, weft, 0.72);
          if (j > 1) solve(x, a - 6, a, 2 * weft, 0.18);
          if (i > 0) {
            // In a diagonal fold or tight twist each hem travels a
            // different distance. Follow the warp along this column.
            const along = this.fine
              ? Math.min(
                  0.31,
                  Math.hypot(
                    target[a] - target[a - row],
                    target[a + 1] - target[a + 1 - row],
                    target[a + 2] - target[a + 2 - row],
                  ),
                )
              : warp;
            solve(x, a - row, a, along, 0.84);
            if (j > 0) {
              const bias = this.fine ? Math.hypot(along, weft) : diagonal;
              solve(x, a - row - 3, a, bias, 0.26);
              solve(x, a - 3, a - row, bias, 0.26);
            }
          }
          if (!friction && i > 1) {
            solve(x, a - 2 * row, a, warp * 2, this.fine ? 0.012 : 0.16);
            // Resist sharp creases along the warp with a discrete curvature spring.
            for (let k = a; k < a + 3; k++) {
              const bend = 0.12 * (x[k] + x[k - row * 2] - 2 * x[k - row]);
              x[k - row] += bend;
              x[k] -= bend * 0.5;
              x[k - row * 2] -= bend * 0.5;
            }
          }
        }
      }
      if (friction) {
        friction.project(x);
        const bends = this.bends;
        for (let h = 0; h < bends.length; h += 3)
          solve(x, bends[h], bends[h + 1], bends[h + 2], 0.65);
      }
      this.contacts.project(x, prev, friction ? 1.1 : 0);
      for (let a = 0; a < STRIDE; a += 3) contact(x, a);
    }
    this.contacts.project(x, prev);
  }
}
