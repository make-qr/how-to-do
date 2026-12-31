// A small studio for lessons that are drawn from ready-made paths instead of a live simulation.
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { Player } from "./engine/playback/player";
import type { Events } from "./knot-3d";

export const ease = (u: number) => { const v = Math.min(1, Math.max(0, u)); return v * v * (3 - 2 * v); };

/** `height` is how many units must fit from top to bottom; `draw(time)` shapes the model. */
export function mountScene(canvas: HTMLCanvasElement, times: number[], duration: number, height: number, on: Events, build: (world: THREE.Group) => { draw(time: number): void; setColor?(name: string): void }) {
  const gl = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  gl.setClearColor(0, 0);
  gl.shadowMap.enabled = true;
  gl.shadowMap.type = THREE.PCFShadowMap;
  gl.toneMapping = THREE.NeutralToneMapping;
  const scene = new THREE.Scene(), world = new THREE.Group(), pmrem = new THREE.PMREMGenerator(gl);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.75;
  const sun = new THREE.DirectionalLight("#ffffff", 2.4);
  sun.position.set(-4, 7, 9);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.radius = 4;
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.02;
  Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 30 });
  scene.add(world, sun);
  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 200), controls = new OrbitControls(camera, canvas);
  const far = height / 2 / Math.tan((13 * Math.PI) / 180);
  camera.position.set(-far * 0.2, far * 0.12, far * 0.97);
  controls.enableDamping = true;
  controls.enablePan = false;
  controls.minDistance = far * 0.35;
  controls.maxDistance = far * 1.6;
  controls.update();
  controls.saveState();
  const model = build(world), player = new Player(times.map((t) => ({ t, title: "" })), duration);
  let dirty = true;
  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    gl.setPixelRatio(Math.min(devicePixelRatio, 2));
    gl.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    dirty = true;
  };
  const watch = new ResizeObserver(resize);
  watch.observe(canvas);
  resize();
  controls.addEventListener("change", () => (dirty = true));
  let last = performance.now(), shown = NaN, first = true;
  gl.setAnimationLoop((now) => {
    player.tick(Math.min((now - last) / 1000, 0.15));
    last = now;
    controls.update();
    const time = Math.min(player.getSnapshot().time, duration);
    if (time !== shown) { model.draw(time); shown = time; dirty = true; }
    if (!dirty) return;
    dirty = false;
    gl.render(scene, camera);
    if (first) { first = false; on.draw(); }
  });
  player.setReady(duration);
  const stop = player.subscribe(on.change);
  return {
    player,
    zoom(factor: number) {
      const out = camera.position.clone().sub(controls.target);
      out.setLength(Math.min(controls.maxDistance, Math.max(controls.minDistance, out.length() / factor)));
      camera.position.copy(controls.target).add(out);
      controls.update();
    },
    reset: () => controls.reset(),
    setColor(name: string) { model.setColor?.(name); dirty = true; },
    dispose() {
      stop();
      gl.setAnimationLoop(null);
      watch.disconnect();
      controls.dispose();
      scene.traverse((o) => { if (o instanceof THREE.Mesh) { o.geometry.dispose(); o.material.map?.dispose(); o.material.dispose(); } });
      scene.environment?.dispose();
      pmrem.dispose();
      gl.dispose();
    }
  };
}
