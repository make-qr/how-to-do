// The Palomar knot. Rope shapes, tube and hook adapted from EmircanKartal/knotsofast (MIT).
import * as THREE from "three";
import { ease, mountScene } from "./scene";
import type { Events } from "./knot-3d";

type P = number[];
const RAD = 0.11, SIDES = 14, RINGS = 560, V = THREE.Vector3;
const MAIN = new THREE.Color("#1f5fbf"), END = new THREE.Color("#e0522f");

/** A round tube whose path can change on every frame. Points are [x, y, z, k]; k blends the two colors. */
class Tube {
  private g = new THREE.BufferGeometry();
  readonly mesh: THREE.Mesh;
  constructor(world: THREE.Group) {
    const n = RINGS * SIDES, index: number[] = [];
    for (const a of ["position", "normal", "color"]) this.g.setAttribute(a, new THREE.BufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage));
    for (let i = 0; i < RINGS - 1; i++) for (let j = 0; j < SIDES; j++) {
      const a = i * SIDES + j, b = i * SIDES + ((j + 1) % SIDES);
      index.push(a, b, a + SIDES, b, b + SIDES, a + SIDES);
    }
    this.g.setIndex(index);
    this.mesh = new THREE.Mesh(this.g, new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.4, clearcoat: 0.6, clearcoatRoughness: 0.3 }));
    this.mesh.castShadow = this.mesh.receiveShadow = true;
    this.mesh.frustumCulled = false;
    world.add(this.mesh);
  }
  set(path: P[]) {
    this.mesh.visible = path.length > 2;
    if (!this.mesh.visible) return;
    const s = [0];
    for (let i = 1; i < path.length; i++) s.push(s[i - 1] + Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1], path[i][2] - path[i - 1][2]));
    const L = s[s.length - 1], rows: P[] = [];
    for (let i = 0, j = 0; i < RINGS; i++) {
      const tip = (k: number) => RAD * (1 - Math.cos(((k / 6) * Math.PI) / 2));
      const t = i < 6 ? tip(i) : i > RINGS - 7 ? L - tip(RINGS - 1 - i) : RAD + ((i - 6) / (RINGS - 13)) * (L - 2 * RAD);
      while (j < path.length - 2 && s[j + 1] < t) j++;
      const u = Math.min(1, (t - s[j]) / (s[j + 1] - s[j] || 1));
      rows.push(path[j].map((v, k) => v + (path[j + 1][k] - v) * u));
    }
    const pos = this.g.attributes.position.array, nor = this.g.attributes.normal.array, col = this.g.attributes.color.array;
    const T = new V(), N = new V(1, 0.13, 0.07), B = new V(), c = new THREE.Color();
    for (let i = 0; i < RINGS; i++) {
      const a = rows[Math.max(0, i - 2)], b = rows[Math.min(RINGS - 1, i + 2)], p = rows[i];
      T.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize();
      N.addScaledVector(T, -N.dot(T)).normalize();
      B.crossVectors(T, N);
      const e = Math.min(i, RINGS - 1 - i), r = RAD * (e < 6 ? Math.sin(((e / 6) * Math.PI) / 2) : 1), cap = e < 6 ? (i < 6 ? -1 : 1) * Math.cos(((e / 6) * Math.PI) / 2) : 0;
      c.copy(MAIN).lerp(END, p[3]);
      for (let k = 0; k < SIDES; k++) {
        const w = (k / SIDES) * Math.PI * 2, x = Math.cos(w), y = Math.sin(w), o = (i * SIDES + k) * 3;
        (["x", "y", "z"] as const).forEach((q, m) => {
          const d = N[q] * x + B[q] * y;
          pos[o + m] = p[m] + d * r;
          nor[o + m] = d * Math.sqrt(1 - cap * cap) + T[q] * cap;
        });
        col[o] = c.r; col[o + 1] = c.g; col[o + 2] = c.b;
      }
    }
    for (const a of ["position", "normal", "color"]) this.g.attributes[a].needsUpdate = true;
  }
}

function addHook(world: THREE.Group) {
  const steel = () => new THREE.MeshStandardMaterial({ color: "#aeb6c2", roughness: 0.25, metalness: 0.9 });
  const bend = new THREE.CatmullRomCurve3([[0, -0.44, 0], [0, -1.2, 0], [0, -2.3, 0], [0.05, -2.75, 0], [0.3, -3.15, 0], [0.68, -3.28, 0], [1.06, -3.12, 0], [1.28, -2.75, 0], [1.3, -2.3, 0], [1.24, -1.95, 0]].map(([x, y, z]) => new V(x, y, z)));
  const barb = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.5, 20), steel()), spur = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.36, 12), steel());
  barb.position.set(1.185, -1.72, 0); barb.rotation.z = 0.2;
  spur.position.set(1.12, -2.14, 0); spur.rotation.z = 2.65;
  for (const m of [new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.1, 20, 60), steel()), new THREE.Mesh(new THREE.TubeGeometry(bend, 90, 0.1, 18), steel()), barb, spur]) { m.castShadow = m.receiveShadow = true; world.add(m); }
}

// Start of each step, then where the line is (0 to 1 threading, 1 to 2 tightening) and the framing: middle, height, turn.
const TIMES = [0, 4, 9, 14.5, 18.5], END_TIME = 20.5;

export async function mountPalomar(canvas: HTMLCanvasElement, on: Events) {
  const raw = await (await fetch("/assets/knots/palomar.json?v=1")).json();
  const list = (a: number[]) => { const o: P[] = []; for (let i = 0; i < a.length; i += 3) o.push([a[i] / 1000, a[i + 1] / 1000, a[i + 2] / 1000]); return o; };
  const [G, side] = raw.grow.map(list) as [P[], P[]], frames = raw.frames.map((f: number[][]) => list(f[0])) as P[][];
  const passed = 1 + raw.marks.passed / (frames.length - 1);
  const keys: [number, number, number, number, number, number][] = [ // time, place, cut, middle, height, turn
    [0, 0.05, 0, 0.9, 7.4, -0.5], [3.7, raw.marks.eye, 0, 0.9, 7.4, -0.5], [4, raw.marks.eye, 0, 1.2, 7.4, -0.35], [8.7, 1, 0, 1.2, 7.4, -0.2],
    [9, 1, 0, 1, 7.6, -0.2], [14.2, passed, 0, -0.5, 9.4, -0.6], [14.5, passed, 0, -0.5, 9.4, -0.6], [18.2, 2, 0, 0.3, 6.4, -0.45], [18.5, 2, 0, 0.3, 6.4, -0.45], [20, 2, 1, 0.3, 6, -0.45]
  ];
  return mountScene(canvas, TIMES, END_TIME, 7, on, (outer) => {
    const world = new THREE.Group();
    outer.add(world);
    addHook(world);
    const rope = new Tube(world), bit = new Tube(world);
    const shape = (T: number): P[] => {
      if (T >= 1) {
        const f = Math.min(1, T - 1) * (frames.length - 1), i = Math.min(frames.length - 2, Math.floor(f));
        return frames[i].map((q, j) => q.map((v, k) => v + (frames[i + 1][j][k] - v) * (f - i)));
      }
      const last = G.length - 1, e = Math.max(4, T * last), k = Math.floor(e), a: P[] = [], b: P[] = [], w = (i: number) => 0.125 + 0.11 * Math.exp(-(((e - i - 13) / 9) ** 2));
      for (let i = 0; i <= k; i++) { a.push(G[i].map((v, q) => v - side[i][q] * w(i))); b.push(G[i].map((v, q) => v + side[i][q] * w(i))); }
      const t = G[k].map((v, q) => v - G[k - 2][q]), l = Math.hypot(...t), o = w(k);
      const tip = Array.from({ length: 9 }, (_, i) => { const g = (Math.PI * (i + 1)) / 10; return G[k].map((v, q) => v - side[k][q] * o * Math.cos(g) + (t[q] / l) * o * Math.sin(g)); });
      return [...a, ...tip, ...b.reverse()];
    };
    return {
      draw(time) {
        let i = 0;
        while (i < keys.length - 2 && time >= keys[i + 1][0]) i++;
        const u = ease((time - keys[i][0]) / (keys[i + 1][0] - keys[i][0])), [, T, cut, mid, high, turn] = keys[i].map((v, k) => v + (keys[i + 1][k] - v) * u);
        const p = shape(T), n = p.length;
        const q = p.map((v, j) => [...v, Math.min(1, Math.max(0, (j / (n - 1) - 0.5) / 0.012 + 0.5))]);
        const topOf = (y: number) => { let j = q.length - 1; while (j > 4 && q[j][1] > y) j--; return j; };
        let stop = topOf(4.6);
        bit.mesh.visible = false;
        if (cut > 0) {
          const c = topOf(1.7);
          if (cut < 0.98) bit.set(q.slice(c, stop + 1).map((v) => [v[0] + cut * 0.5, v[1] - cut ** 2 * 9, v[2] + cut * 1.2, v[3]]));
          stop = c;
        }
        const top = q[0], next = q[3], d = [0, 1, 2].map((k) => top[k] - next[k]), l = Math.hypot(...d);
        rope.set([[...[0, 1, 2].map((k) => top[k] + (d[k] / l) * 12), top[3]], ...q.slice(0, stop + 1)]);
        const s = 7 / high;
        world.scale.setScalar(s);
        world.position.y = -mid * s;
        world.rotation.y = turn + 0.2;
      }
    };
  });
}
