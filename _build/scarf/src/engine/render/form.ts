import * as T from "three";
import { chest, section } from "../sim/form";
import { textile } from "./materials";
import { COLS } from "../sim/cloth";

// A turned hardwood neck block and a continuous linen shell.
export class DressForm extends T.Group {
  private surface: T.BufferGeometry;
  private base: number[] = [];
  constructor() {
    super();
    const pts: number[] = [],
      uv: number[] = [],
      idx: number[] = [];
    const n = 112,
      m = 104;
    for (let i = 0; i <= m; i++) {
      const y = -5 + (i / m) * 7.23;
      const [a, b, z] = section(y);
      for (let j = 0; j <= n; j++) {
        const t = (j / n) * 2 * Math.PI;
        const x = a * Math.sin(t),
          front = Math.cos(t);
        const seam = Math.exp(-Math.pow(x / 0.019, 2));
        const panel =
          Math.exp(-Math.pow((Math.abs(x) - a * 0.72) / 0.022, 2)) *
          Math.min(1, Math.max(0, 1 - y));
        const bust = chest(x, y);
        pts.push(x, y, z + (b + (front > 0 ? bust : 0) + 0.009 * (seam + panel)) * front);
        this.base.push((1 - 0.26 * seam - 0.12 * panel) * (0.91 + 0.09 * Math.cos(t * 2)));
        uv.push(t * 1.4, y * 0.83);
        if (i < m && j < n) {
          const v = i * (n + 1) + j;
          idx.push(v, v + 1, v + n + 1, v + 1, v + n + 2, v + n + 1);
        }
      }
    }
    const geo = (this.surface = new T.BufferGeometry());
    geo.setAttribute("position", new T.Float32BufferAttribute(pts, 3));
    geo.setAttribute("color", new T.BufferAttribute(new Float32Array(pts.length), 3));
    geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    const map = textile("linen");
    const shell = new T.Mesh(
      geo,
      new T.MeshStandardMaterial({
        color: "#eee2cc",
        roughness: 1,
        map,
        bumpMap: map,
        bumpScale: 0.009,
        vertexColors: true,
      }),
    );
    this.add(shell);
    const wood = textile("wood");
    const walnut = new T.MeshStandardMaterial({ color: "#975c37", map: wood, roughness: 0.46 });
    const brass = new T.MeshStandardMaterial({
      color: "#b98844",
      roughness: 0.32,
      metalness: 0.32,
    });
    const turn = (pairs: number[][], mat: T.Material) => {
      const mesh = new T.Mesh(
        new T.LatheGeometry(
          pairs.map(([x, y]) => new T.Vector2(x, y)),
          96,
        ),
        mat,
      );
      mesh.scale.z = 0.96;
      this.add(mesh);
    };
    turn(
      [
        [0, 2.185],
        [0.65, 2.185],
        [0.68, 2.2],
        [0.695, 2.23],
        [0.695, 2.27],
        [0.68, 2.3],
        [0.66, 2.305],
        [0.66, 2.315],
        [0.68, 2.33],
        [0.67, 2.35],
        [0.6, 2.38],
        [0.32, 2.41],
        [0, 2.41],
      ],
      walnut,
    );
    turn(
      [
        [0, 2.4],
        [0.29, 2.4],
        [0.29, 2.43],
        [0.24, 2.45],
        [0.19, 2.46],
        [0, 2.46],
      ],
      brass,
    );
    turn(
      [
        [0, 2.45],
        [0.21, 2.45],
        [0.19, 2.49],
        [0.135, 2.51],
        [0.13, 2.56],
        [0.17, 2.61],
        [0.21, 2.65],
        [0.234, 2.72],
        [0.23, 2.79],
        [0.2, 2.85],
        [0.14, 2.89],
        [0.08, 2.91],
        [0, 2.916],
      ],
      walnut,
    );
    // Visible when a long working end hangs below the dress form.
    const base = new T.Mesh(new T.CylinderGeometry(2.055, 2.02, 0.15, 96), walnut);
    base.scale.z = 1.12 / 2.05;
    base.position.y = -5.06;
    this.add(base);
    turn(
      [
        [0.13, -18],
        [0.13, -5.55],
        [0.19, -5.5],
        [0.22, -5.4],
        [0.22, -5.29],
        [0.33, -5.23],
        [0.33, -5.1],
      ],
      walnut,
    );
    turn(
      [
        [0.144, -5.64],
        [0.144, -5.55],
        [0.174, -5.53],
      ],
      brass,
    );
    this.traverse((o) => {
      o.castShadow = true;
      o.receiveShadow = true;
    });
  }

  // Soft contact shading between the moving cloth and the dress form.
  shade(grid: Float32Array) {
    const col = this.surface.getAttribute("color"),
      pos = this.surface.getAttribute("position");
    for (let i = 0; i < col.count; i++) {
      const x = pos.getX(i),
        y = pos.getY(i),
        z = pos.getZ(i);
      let d = 1;
      for (let j = 0; j < grid.length; j += COLS * 6) {
        const dy = grid[j + 1] - y;
        if (dy * dy > d) continue;
        for (let k = j; k < j + COLS * 3; k += 9) {
          const dx = grid[k] - x,
            dz = grid[k + 2] - z,
            h = grid[k + 1] - y;
          d = Math.min(d, dx * dx + h * h + dz * dz);
        }
      }
      const f =
        this.base[i] *
        (1 - 0.68 * Math.exp(-d * 7)) *
        (1 - 0.38 * Math.exp(-Math.abs(y - 2.2) * 11));
      col.setXYZ(i, f, f, f);
    }
    col.needsUpdate = true;
  }
}
