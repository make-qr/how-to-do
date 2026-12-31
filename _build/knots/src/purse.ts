// A silk scarf folded into a band and wrapped around a purse handle. Our own model.
import * as THREE from "three";
import { ease, mountScene } from "./scene";
import type { Events } from "./knot-3d";

const V = THREE.Vector3, TIMES = [0, 5, 8, 13], END_TIME = 17;
const colors: Record<string, [string, string]> = { Wine: ["#8d2f47", "#f0d9b5"], Denim: ["#2f5590", "#f3e6cf"], Honey: ["#cf8a24", "#fff3dc"], Pine: ["#1f5c4a", "#f0dfb8"], Cinnamon: ["#b8482a", "#f8e2c4"], Oat: ["#b99870", "#fff6e6"] };

function silk(name: string, square = false) {
  const [base, trim] = colors[name] ?? colors.Wine, c = document.createElement("canvas");
  c.width = 512; c.height = square ? 512 : 128;
  const x = c.getContext("2d")!;
  x.fillStyle = base; x.fillRect(0, 0, 512, c.height);
  x.fillStyle = x.strokeStyle = trim;
  if (square) {
    x.lineWidth = 16; x.strokeRect(26, 26, 460, 460);
    x.lineWidth = 4; x.strokeRect(48, 48, 416, 416);
    for (let i = 0; i < 7; i++) for (let j = 0; j < 7; j++) { x.beginPath(); x.arc(88 + i * 56, 88 + j * 56, 9, 0, 7); x.fill(); }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }
  x.fillRect(0, 8, 512, 11); x.fillRect(0, 109, 512, 11); x.fillRect(0, 25, 512, 3); x.fillRect(0, 100, 512, 3);
  for (let i = 0; i < 8; i++) { x.beginPath(); x.ellipse(32 + i * 64, 64, 11, 17, 0, 0, 7); x.fill(); }
  x.fillStyle = base; for (let i = 0; i < 8; i++) { x.beginPath(); x.ellipse(32 + i * 64, 64, 5, 9, 0, 0, 7); x.fill(); }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = THREE.RepeatWrapping;
  t.anisotropy = 8;
  return t;
}

/** A strip of cloth: `at(u)` gives the middle, the direction across it, and its half width. */
type Row = { p: THREE.Vector3; across: THREE.Vector3; half: number; puff?: THREE.Vector3 };
class Strip {
  readonly mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshPhysicalMaterial>;
  constructor(world: THREE.Group, material: THREE.MeshPhysicalMaterial, private rows: number, private repeat: number, private cols = 10) {
    const g = new THREE.BufferGeometry(), n = (rows + 1) * (cols + 1), index: number[] = [];
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    g.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(n * 2), 2));
    for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) { const a = i * (cols + 1) + j, b = a + cols + 1; index.push(a, b, a + 1, b, b + 1, a + 1); }
    g.setIndex(index);
    this.mesh = new THREE.Mesh(g, material);
    this.mesh.castShadow = this.mesh.receiveShadow = true;
    this.mesh.frustumCulled = false;
    world.add(this.mesh);
  }
  set(at: (u: number) => Row, upTo = 1) {
    const { position, uv } = this.mesh.geometry.attributes;
    for (let i = 0; i <= this.rows; i++) {
      const u = (i / this.rows) * upTo, { p, across, half, puff } = at(u);
      for (let j = 0; j <= this.cols; j++) {
        const v = (j / this.cols) * 2 - 1, k = i * (this.cols + 1) + j, lift = puff ? Math.sin(v * 7) * 0.5 + (1 - v * v) : 0;
        position.setXYZ(k, p.x + across.x * v * half + (puff ? puff.x * lift : 0), p.y + across.y * v * half + (puff ? puff.y * lift : 0), p.z + across.z * v * half + (puff ? puff.z * lift : 0));
        uv.setXY(k, u * this.repeat, (v + 1) / 2);
      }
    }
    position.needsUpdate = uv.needsUpdate = true;
    this.mesh.geometry.computeVertexNormals();
  }
}

export function mountPurse(canvas: HTMLCanvasElement, color: string, on: Events) {
  return mountScene(canvas, TIMES, END_TIME, 5.4, on, (outer) => {
    const world = new THREE.Group();
    world.position.y = -0.75;
    outer.add(world);
    const cloth = new THREE.MeshPhysicalMaterial({ map: silk(color), side: THREE.DoubleSide, roughness: 0.42, sheen: 0.7, sheenRoughness: 0.4, clearcoat: 0.12 });
    const leather = new THREE.MeshStandardMaterial({ color: "#a06a3c", roughness: 0.62 }), brass = new THREE.MeshStandardMaterial({ color: "#d2a64c", metalness: 0.9, roughness: 0.3 });
    const add = (g: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; world.add(o); return o; };

    // The bag: a soft box, wider at the bottom, with a flap line and two rings.
    const outline = new THREE.Shape();
    outline.moveTo(-1.75, -2.1); outline.quadraticCurveTo(-1.95, -2.1, -1.93, -1.85); outline.lineTo(-1.62, -0.25); outline.quadraticCurveTo(-1.58, -0.05, -1.38, -0.05);
    outline.lineTo(1.38, -0.05); outline.quadraticCurveTo(1.58, -0.05, 1.62, -0.25); outline.lineTo(1.93, -1.85); outline.quadraticCurveTo(1.95, -2.1, 1.75, -2.1); outline.closePath();
    const body = new THREE.ExtrudeGeometry(outline, { depth: 0.8, bevelEnabled: true, bevelSize: 0.09, bevelThickness: 0.12, bevelSegments: 6, curveSegments: 16 });
    add(body, leather, 0, 0, -0.4);
    add(new THREE.BoxGeometry(3.24, 0.05, 1.06), new THREE.MeshStandardMaterial({ color: "#7d4f2a", roughness: 0.6 }), 0, -0.62, 0);
    add(new THREE.CylinderGeometry(0.13, 0.13, 0.08, 32), brass, 0, -0.62, 0.56).rotation.x = Math.PI / 2;

    // The handle: an arch, stood in the middle of the bag.
    const A = 1.12, H = 1.95, R = 0.085, arch = (u: number) => new V(-A * Math.cos(Math.PI * u), 0.2 + H * Math.sin(Math.PI * u) ** 0.8, 0);
    const curve = new THREE.CatmullRomCurve3(Array.from({ length: 60 }, (_, i) => arch(i / 59)));
    add(new THREE.TubeGeometry(curve, 160, R, 16), leather);
    for (const x of [-A, A]) { add(new THREE.TorusGeometry(0.13, 0.032, 14, 40), brass, x, 0.13, 0); add(new THREE.BoxGeometry(0.3, 0.2, 0.16), leather, x, -0.03, 0); }

    // The scarf before it goes on: a square turned on its corner, folded in from both corners three times.
    const S = 1.75, N = 64, sheet = add(new THREE.PlaneGeometry(1, 1, N, N), new THREE.MeshPhysicalMaterial({ map: silk(color, true), side: THREE.DoubleSide, roughness: 0.42, sheen: 0.7 }), 0, 0.75, 1.5);
    const fold = (time: number) => {
      const pos = sheet.geometry.attributes.position, uv = sheet.geometry.attributes.uv;
      for (let i = 0; i <= N; i++) for (let j = 0; j <= N; j++) {
        const a = i / N, b = 1 - j / N, k = i * (N + 1) + j, x = (a + b - 1) * S;
        let y = (a - b) * S, z = 0;
        [0.5, 0.25, 0.125].forEach((f, n) => {
          const line = S * f, turn = Math.PI * ease((time - 0.5 - n * 1.3) / 1.2), over = Math.abs(y) - line;
          if (over > 0) { const up = z; y = Math.sign(y) * (line + over * Math.cos(turn) - up * Math.sin(turn)); z = over * Math.sin(turn) + up * Math.cos(turn) + (turn / Math.PI) * 0.012 * (n + 1); }
        });
        pos.setXYZ(k, x, y, z);
        uv.setXY(k, a, b);
      }
      pos.needsUpdate = uv.needsUpdate = true;
      sheet.geometry.computeVertexNormals();
    };

    // The wrap: the band winds up the handle, each turn a little over the one before.
    const from = 0.075, to = 0.925, turns = 13, wrap = new Strip(world, cloth, 900, 9);
    const wind = (u: number): Row => {
      const s = from + (to - from) * u, c = curve.getPointAt(s), t = curve.getTangentAt(s), out = new V(0, 0, 1), side = new V().crossVectors(t, out), w = 2 * Math.PI * turns * u;
      const n = out.clone().multiplyScalar(Math.cos(w)).addScaledVector(side, Math.sin(w));
      return { p: c.addScaledVector(n, R + 0.032), across: t.clone().multiplyScalar(0.97).addScaledVector(n, 0.13).normalize(), half: 0.17 };
    };

    // Knots, tails and bow, each gathered where it leaves the knot.
    const base = curve.getPointAt(from), end = curve.getPointAt(to);
    const knot = (at: THREE.Vector3) => { const g = new THREE.SphereGeometry(0.165, 28, 20); g.scale(1, 0.86, 0.8); return add(g, cloth, at.x, at.y, 0.17); };
    const knotA = knot(base), knotB = knot(end);
    const ribbon = (points: number[][], root: THREE.Vector3, wide: number, loop: boolean) => {
      const c = new THREE.CatmullRomCurve3(points.map(([x, y, z]) => new V(root.x + x, root.y + y, 0.2 + z)), false, "centripetal"), strip = new Strip(world, cloth, 90, loop ? 1.6 : 1.1);
      return (grow: number) => {
        strip.mesh.visible = grow > 0.02;
        if (!strip.mesh.visible) return;
        strip.set((u) => {
          const p = c.getPointAt(Math.min(1, u)), t = c.getTangentAt(Math.min(1, u)), gather = loop ? Math.sin(Math.PI * u) ** 0.55 : Math.min(1, u * 2.6) ** 0.7, across = loop ? new V(0.1 * Math.sign(points[1][0]), 0.85, 0.75).normalize() : new V().crossVectors(t, new V(0.25, 0, 1)).normalize();
          return { p, across, half: 0.045 + wide * gather, puff: new V(0, 0, 1).multiplyScalar(loop ? 0 : 0.035 * gather) };
        }, Math.max(0.03, grow));
      };
    };
    const tailA = ribbon([[0, 0, 0], [-0.22, -0.12, 0.2], [-0.42, -0.5, 0.32], [-0.5, -0.95, 0.4]], base, 0.17, false);
    const tailA2 = ribbon([[0, 0, 0], [0.12, -0.2, 0.22], [0.1, -0.55, 0.38], [0.16, -0.85, 0.44]], base, 0.15, false);
    const bow = [
      ribbon([[0, 0, 0], [-0.3, 0.3, 0.12], [-0.74, 0.34, 0.2], [-0.9, 0.06, 0.1], [-0.6, -0.12, 0], [0, 0, 0.02]], end, 0.21, true),
      ribbon([[0, 0, 0], [0.3, 0.3, 0.12], [0.74, 0.34, 0.2], [0.9, 0.06, 0.1], [0.6, -0.12, 0], [0, 0, 0.02]], end, 0.21, true),
      ribbon([[0, 0, 0], [-0.14, -0.2, 0.2], [-0.3, -0.62, 0.36], [-0.28, -1.12, 0.42]], end, 0.17, false),
      ribbon([[0, 0, 0], [0.16, -0.2, 0.2], [0.34, -0.55, 0.34], [0.42, -0.98, 0.4]], end, 0.17, false)
    ];
    return {
      draw(time) {
        const band = time < 5;
        sheet.visible = band;
        if (band) fold(time);
        const tie = ease((time - 5) / 1.8), round = ease((time - 8) / 4.4), done = ease((time - 13) / 2.6);
        knotA.visible = tie > 0; knotA.scale.setScalar(Math.max(0.01, ease(tie * 2)));
        tailA(tie); tailA2(tie * (1 - ease((time - 8) / 0.8)));
        wrap.mesh.visible = round > 0.002;
        if (wrap.mesh.visible) wrap.set(wind, round);
        knotB.visible = done > 0; knotB.scale.setScalar(Math.max(0.01, ease(done * 3)));
        bow.forEach((r) => r(done));
        world.position.y = -0.75;
      },
      setColor(name) {
        const map = silk(name);
        cloth.map?.dispose();
        cloth.map = map;
        const square = sheet.material as THREE.MeshPhysicalMaterial;
        square.map?.dispose();
        square.map = silk(name, true);
      }
    };
  });
}
