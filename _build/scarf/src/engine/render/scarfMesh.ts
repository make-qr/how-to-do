import * as T from "three";
import { COLS, ROWS } from "../sim/cloth";
import { cubic } from "../sim/form";
import type { Category } from "../styles/types";
import { silk, wool } from "./materials";

const W = (COLS - 1) * 8 + 1,
  H = (ROWS - 1) * 3 + 1,
  N = W * H;
const locks = 19,
  ring = 6,
  rings = 10;
export const scarfLayout = { W, H, N, locks, ring, rings };
const clamp = (x: number, n: number) => Math.max(0, Math.min(x, n - 1));

// Separable cubic subdivision smooths the coarse simulation lattice before
// adding small folds. Both faces and the fringe share one dynamic mesh.
function interpolate(
  src: Float32Array,
  dst: Float32Array,
  n: number,
  stride: number,
  outN: number,
  start: number,
  out: number,
) {
  for (let i = 0; i < outN; i++) {
    const x = (i * (n - 1)) / (outN - 1),
      k = Math.floor(x),
      t = x - k;
    const a = start + clamp(k - 1, n) * stride,
      b = start + k * stride,
      c = start + clamp(k + 1, n) * stride,
      d = start + clamp(k + 2, n) * stride;
    for (let j = 0; j < 3; j++)
      dst[out + i * 3 + j] = cubic(src[a + j], src[b + j], src[c + j], src[d + j], t);
  }
}

export class ScarfMesh extends T.Mesh<T.BufferGeometry, T.MeshStandardMaterial> {
  private rows = new Float32Array(ROWS * W * 3);
  private surface = new Float32Array(N * 3);
  private readonly folded: boolean;
  private readonly skinny: boolean;
  constructor(color: string, category: Category = "Oblong", skinny = false) {
    const g = new T.BufferGeometry();
    const folded = category === "Square";
    super(g, folded || skinny ? silk(color, skinny) : wool(color));
    this.skinny = skinny;
    this.folded = folded;
    const n = 2 * N + (folded || skinny ? 0 : 2 * locks * ring * rings);
    const uv = new T.BufferAttribute(new Float32Array(n * 2), 2);
    const idx: number[] = [];
    function quad(a: number, b: number, c: number, d: number) {
      idx.push(a, b, c, a, c, d);
    }
    for (let i = 0; i < H; i++)
      for (let j = 0; j < W; j++) {
        const k = i * W + j;
        uv.setXY(k, j / (W - 1), (14 * i) / (H - 1));
        uv.setXY(k + N, j / (W - 1), (14 * i) / (H - 1));
        if (i < H - 1 && j < W - 1) {
          quad(k, k + 1, k + W + 1, k + W);
          quad(N + k, N + k + W, N + k + W + 1, N + k + 1);
        }
        if (i < H - 1 && j === 0) quad(k, k + W, N + k + W, N + k);
        if (i < H - 1 && j === W - 1) quad(k, N + k, N + k + W, k + W);
        if (i === 0 && j < W - 1) quad(k, N + k, N + k + 1, k + 1);
        if (i === H - 1 && j < W - 1) quad(k, k + 1, N + k + 1, N + k);
      }
    for (let lock = 0; !folded && !skinny && lock < locks * 2; lock++) {
      for (let j = 0; j < rings; j++)
        for (let a = 0; a < ring; a++) {
          const k = 2 * N + (lock * rings + j) * ring + a,
            b = k - a + ((a + 1) % ring);
          uv.setXY(k, 0.5 + a * 0.01, 1 + j * 0.03);
          if (j < rings - 1) quad(k, k + ring, b + ring, b);
        }
    }
    g.setIndex(idx);
    g.setAttribute("uv", uv);
    for (const key of ["position", "color", "normal"])
      g.setAttribute(
        key,
        new T.BufferAttribute(new Float32Array(n * 3), 3).setUsage(T.DynamicDrawUsage),
      );
    this.frustumCulled = false;
    this.castShadow = this.receiveShadow = true;
  }

  update(grid: Float32Array) {
    const { surface, rows, geometry } = this;
    for (let i = 0; i < ROWS; i++) interpolate(grid, rows, COLS, 3, W, i * COLS * 3, i * W * 3);
    // Round the ridges at the guide contacts before interpolating the warp.
    for (let k = 3 * W; k < rows.length - 3 * W; k++)
      rows[k] = 0.5 * rows[k] + 0.25 * (rows[k - 3 * W] + rows[k + 3 * W]);
    const col = new Float32Array(3 * H);
    for (let j = 0; j < W; j++) {
      interpolate(rows, col, ROWS, W * 3, H, j * 3, 0);
      for (let i = 0; i < H; i++) {
        const a = (i * W + j) * 3;
        surface[a] = col[i * 3];
        surface[a + 1] = col[i * 3 + 1];
        surface[a + 2] = col[i * 3 + 2];
      }
    }
    const pos = geometry.getAttribute("position"),
      color = geometry.getAttribute("color");
    const u = new T.Vector3(),
      v = new T.Vector3(),
      tmp = new T.Vector3();
    for (let i = 0; i < H; i++)
      for (let j = 0; j < W; j++) {
        const k = i * W + j,
          x = j / (W - 1),
          y = i / (H - 1);
        u.fromArray(surface, 3 * (j < W - 1 ? k + 1 : k)).sub(
          tmp.fromArray(surface, 3 * (j > 0 ? k - 1 : k)),
        );
        v.fromArray(surface, 3 * (i < H - 1 ? k + W : k)).sub(
          tmp.fromArray(surface, 3 * (i > 0 ? k - W : k)),
        );
        // In the tight turn from the collar to the coil the weft can
        // run nearly along the warp. Scale the relief and thickness to
        // the remaining width perpendicular to that turn.
        const samples = j === 0 || j === W - 1 ? 1 : 2;
        u.cross(v);
        const width = this.skinny ? ((W - 1) * u.length()) / (samples * v.length() + 1e-9) : 1;
        const taperWidth = Math.min(1, width / 0.16);
        u.normalize();
        const px = surface[3 * k],
          py = surface[3 * k + 1],
          pz = surface[3 * k + 2];
        const gather = 0.5 + 0.5 * Math.tanh(2 * py);
        const phase = x * 17.3 + 0.8 * Math.sin(y * 26 + x * 4) + 0.47 * Math.cos(y * 45 + x * 2.8);
        const fold =
          0.047 * Math.cos(phase) +
          0.022 * Math.sin(phase * 1.73 + y * 29) +
          0.008 * Math.cos(phase * 2.7 - y * 18);
        const taper = this.folded ? Math.min(1, 15 * Math.min(y, 1 - y) + 0.035) : 1;
        const h =
          (this.skinny ? 0.014 * taperWidth : this.folded ? 0.028 * taper : 0.049) *
          Math.tanh(fold * (15 + 4 * gather));
        const edge = Math.min(x, 1 - x);
        const depth = this.skinny
          ? 0.009 * taperWidth
          : this.folded
            ? 0.009 * taper
            : (0.027 + 0.006 * gather + 0.002 * Math.sin(phase)) *
              (0.38 + 0.62 * Math.min(1, edge * 32));
        const shade = 0.88 + 0.085 * Math.cos(phase) + 0.037 * Math.sin(phase * 1.73 + y * 29);
        for (let side = 0; side < 2; side++) {
          const d = h + (side === 0 ? depth : -depth);
          const a = k + side * N;
          pos.setXYZ(a, px + u.x * d, py + u.y * d, pz + u.z * d);
          const s = side === 0 ? shade : 1.76 - shade;
          color.setXYZ(a, s, s, s);
        }
      }

    for (let l = 0; !this.folded && !this.skinny && l < locks * 2; l++) {
      const top = l < locks,
        sign = top ? -1 : 1,
        f = (l % locks) / (locks - 1);
      const k = (top ? 0 : N - W) + Math.round((0.02 + 0.96 * f) * (W - 1));
      const x = surface[3 * k],
        y = surface[3 * k + 1],
        z = surface[3 * k + 2];
      v.fromArray(surface, 3 * k)
        .sub(tmp.fromArray(surface, 3 * (k - 3 * sign * W)))
        .normalize();
      for (let j = 0; j < rings; j++) {
        const a = j / (rings - 1),
          length = a * (0.32 + 0.037 * Math.cos(l * 8.6));
        const ox =
          length * (v.x * 0.64 + (f - 0.5) * 0.3 + 0.067 * Math.cos(l * 3)) +
          0.007 * Math.sin(j * 1.1 + l);
        const oy = length * (v.y * 0.51 - 0.52);
        const oz = length * (v.z * 0.67 + 0.08 * Math.sin(l * 5)) + 0.008 * Math.cos(l + j * 0.9);
        const r = 0.017 * (j === 1 ? 1.48 : 1) * (1 - 0.34 * a);
        for (let b = 0; b < ring; b++) {
          const t = (b * Math.PI * 2) / ring + j * 0.29;
          const index = 2 * N + (l * rings + j) * ring + b;
          pos.setXYZ(index, x + ox + r * Math.cos(t), y + oy, z + oz + r * Math.sin(t));
          const s = 0.82 + 0.11 * Math.cos(j + l + b);
          color.setXYZ(index, s, s, s);
        }
      }
    }
    pos.needsUpdate = true;
    color.needsUpdate = true;
    geometry.computeVertexNormals();
  }
}
