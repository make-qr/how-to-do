import type { StyleDef } from "../styles/types";
import * as T from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

export function createStage(canvas: HTMLCanvasElement) {
  const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(Math.max(devicePixelRatio, 1.25), 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  const scene = new T.Scene();
  const key = new T.DirectionalLight(0xfff3e5, 2.22);
  key.position.set(-4, 7, 5);
  key.castShadow = true;
  Object.assign(key.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 0.1, far: 20 });
  key.shadow.camera.updateProjectionMatrix();
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.normalBias = 0.017;
  key.shadow.bias = -0.00027;
  key.shadow.radius = 5;
  const rim = new T.DirectionalLight(0xfff7ec, 2.1);
  rim.position.set(4, 5, -4);
  const fill = new T.DirectionalLight(0xf0f5ff, 0.47);
  fill.position.set(3, 0, 3);
  scene.add(key, rim, fill, new T.HemisphereLight(0xfffaf5, 0xfce4d3, 1.68));
  const camera = new T.OrthographicCamera(-5, 5, 3, -3, 0.1, 100);
  const controls = new OrbitControls(camera, canvas);
  controls.enablePan = false;
  controls.enableDamping = true;
  controls.dampingFactor = 0.14;
  controls.minZoom = 0.61;
  controls.maxZoom = 3;
  controls.rotateSpeed = 0.63;
  controls.minPolarAngle = 0.23;
  controls.maxPolarAngle = Math.PI * 0.75;
  let dirty = true;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const front = Math.atan2(2.75, 15);
  let manual = false,
    azimuth = front,
    drop = 0,
    focus = 0,
    headroom = 0;
  function orbit() {
    const radius = Math.hypot(15, 2.75);
    camera.position.set(Math.sin(azimuth) * radius, 2.5 - drop, Math.cos(azimuth) * radius);
  }
  controls.addEventListener("start", () => {
    manual = true;
  });
  function reset() {
    manual = false;
    controls.target.set(0, -0.31 - drop, 0);
    orbit();
    camera.zoom = 1;
    camera.updateProjectionMatrix();
    controls.update();
    dirty = true;
  }
  reset();
  controls.addEventListener("change", () => {
    dirty = true;
  });

  let aspect = 1;
  function project() {
    // Keep the opening and the returning hems in view during a close-up,
    // including the profile where the fold projects farthest sideways.
    const half = Math.max(3.58 + drop - 0.55 * focus, (3.15 - 1.2 * focus) / aspect);
    camera.top = half + headroom;
    camera.bottom = -half;
    camera.left = -(half + headroom / 2) * aspect;
    camera.right = -camera.left;
    camera.updateProjectionMatrix();
    dirty = true;
  }
  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    aspect = w / h;
    project();
    renderer.setSize(w, h, false);
    dirty = true;
  }
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();
  return {
    scene,
    renderer,
    reset,
    frame(
      grid: Float32Array,
      time: number,
      style: Pick<StyleDef, "sideView" | "closeUp">,
      angle?: number,
    ) {
      // Fit the hanging and raised corners independently. Account for the
      // camera tilt as the viewer orbits behind the raised corner.
      let low = 0,
        high = 0;
      for (let i = 1; i < grid.length; i += 3) {
        low = Math.min(low, grid[i] - 0.18 * grid[i + 1]);
        if (grid[i] > 1.8)
          high = Math.max(high, grid[i] + 0.18 * Math.hypot(grid[i - 1], grid[i + 1]));
      }
      const { closeUp, sideView: side } = style;
      const zoom = closeUp
        ? time < 0
          ? 1
          : reduce
            ? 0
            : T.MathUtils.smoothstep(time, ...closeUp)
        : 0;
      const next = Math.max(0, -low - 3) * 0.52 - zoom * 1.25;
      const above = Math.max(0, high - 3);
      if (Math.abs(next - drop) > 0.002 || Math.abs(above - headroom) > 0.002 || zoom !== focus) {
        headroom = above;
        focus = zoom;
        camera.position.y += drop - next;
        drop = next;
        controls.target.y = -0.31 - drop;
        project();
      }
      if (angle !== undefined) {
        azimuth = T.MathUtils.degToRad(angle);
        orbit();
      } else if (side) {
        const [a, b, c, d] = side.times;
        const turn = reduce
          ? 0
          : T.MathUtils.smoothstep(time, a, b) - T.MathUtils.smoothstep(time, c, d);
        azimuth = T.MathUtils.lerp(
          side.front === undefined ? front : T.MathUtils.degToRad(side.front),
          T.MathUtils.degToRad(side.degrees),
          turn,
        );
        if (!manual) orbit();
      }
    },
    zoom(factor: number) {
      camera.zoom = T.MathUtils.clamp(camera.zoom * factor, controls.minZoom, controls.maxZoom);
      camera.updateProjectionMatrix();
      dirty = true;
    },
    render(changed: boolean) {
      controls.update();
      if (!dirty && !changed) return;
      renderer.render(scene, camera);
      dirty = false;
    },
    dispose() {
      observer.disconnect();
      controls.dispose();
      scene.traverse((obj) => {
        if (obj instanceof T.Mesh) {
          obj.geometry.dispose();
          obj.material.map?.dispose();
          obj.material.dispose();
        }
      });
      key.shadow.dispose();
      renderer.dispose();
    },
  };
}
